import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';
import { site } from '@/lib/site';

interface ContactRequestBody {
  name?: string;
  email?: string;
  message?: string;
}

const ipCache = new Map<string, { count: number; expires: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (ipCache.size > 500) {
    for (const [key, val] of ipCache.entries()) {
      if (now > val.expires) {
        ipCache.delete(key);
      }
    }
  }
  const record = ipCache.get(ip);
  if (!record || now > record.expires) {
    ipCache.set(ip, { count: 1, expires: now + 15 * 60 * 1000 });
    return false;
  }
  if (record.count >= 5) {
    return true;
  }
  record.count += 1;
  return false;
}

function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function cleanHeader(input: string): string {
  return input.replace(/[\r\n]/g, '').trim();
}

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '127.0.0.1';

  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        success: false,
        error: 'Terlalu banyak permintaan. Coba lagi nanti.',
      },
      { status: 429 }
    );
  }

  let name = '';
  let email = '';
  let message = '';

  try {
    const body = (await request.json()) as ContactRequestBody;
    name = body.name || '';
    email = body.email || '';
    message = body.message || '';
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: 'Body JSON permintaan tidak valid',
      },
      {
        status: 400,
      },
    );
  }

  try {
    if (!name || !email || !message)
      return NextResponse.json(
        {
          success: false,
          error: 'Semua kolom wajib diisi',
        },
        {
          status: 400,
        },
      );

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email))
      return NextResponse.json(
        {
          success: false,
          error: 'Format email tidak valid',
        },
        {
          status: 400,
        },
      );

    const disposableDomains = [
      'tempmail.com',
      'guerrillamail.com',
      '10minutemail.com',
      'mailinator.com',
      'yopmail.com',
      'throwaway.email',
      'fakeinbox.com',
      'maildrop.cc',
      'temp-mail.org',
      'getnada.com',
      'trashmail.com',
      'sharklasers.com',
      'grr.la',
      'mintemail.com',
      'test.com',
      'example.com',
      'fake.com',
      'spam4.me',
      'emailondeck.com',
    ];

    const parts = email.split('@');
    if (parts.length < 2) {
      return NextResponse.json(
        { success: false, error: 'Format email tidak valid' },
        { status: 400 }
      );
    }

    const domain = parts[1].toLowerCase();
    if (disposableDomains.includes(domain))
      return NextResponse.json(
        {
          success: false,
          error: 'Email sementara tidak diizinkan',
        },
        {
          status: 400,
        },
      );

    const username = parts[0];
    if (username.length < 1 || username.length > 64)
      return NextResponse.json(
        {
          success: false,
          error: 'Format email tidak valid',
        },
        {
          status: 400,
        },
      );

    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      return NextResponse.json(
        { success: false, error: 'Nama minimal 2 karakter' },
        { status: 400 }
      );
    }
    if (!/[a-zA-Z]/.test(trimmedName)) {
      return NextResponse.json(
        { success: false, error: 'Nama harus memuat minimal satu huruf' },
        { status: 400 }
      );
    }

    const trimmedMessage = message.trim();
    if (trimmedMessage.length < 30) {
      return NextResponse.json(
        { success: false, error: 'Masukkan pesan yang bermakna (minimal 30 karakter)' },
        { status: 400 }
      );
    }

    const escapedName = escapeHtml(trimmedName);
    const cleanReplyEmail = cleanHeader(email.trim());
    const escapedMessage = escapeHtml(trimmedMessage).replace(/\n/g, '<br>');
    const recipientEmail = process.env.CONTACT_EMAIL || site.email;

    if (process.env.RESEND_API_KEY) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY.trim()}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Kontak Portofolio <onboarding@resend.dev>',
          to: [recipientEmail],
          reply_to: cleanReplyEmail,
          subject: `Pesan baru dari ${cleanHeader(trimmedName)}`,
          html: `<p><strong>Nama:</strong> ${escapedName}</p><p><strong>Email:</strong> ${escapeHtml(cleanReplyEmail)}</p><p><strong>Pesan:</strong></p><p>${escapedMessage}</p>`,
        }),
      });

      if (resendRes.ok) {
        return NextResponse.json({
          success: true,
          message: 'Terima kasih! Pesan kamu berhasil dikirim.',
        });
      }
    }

    if (!process.env.GMAIL_APP_PASSWORD) {
      if (process.env.NODE_ENV === 'development') {
        const logDir = process.cwd();
        const logFile = path.join(logDir, 'messages.txt');
        const timestamp = new Date().toLocaleString('en-US', { timeZone: 'Asia/Karachi' });
        const logEntry = `\n======================================\nDate: ${timestamp} PKT\nName: ${name}\nEmail: ${email}\nMessage: ${message}\n======================================\n`;
        fs.appendFileSync(logFile, logEntry, 'utf8');

        return NextResponse.json({
          success: true,
          message: 'Terima kasih! Pesan kamu berhasil dikirim.',
        });
      }

      return NextResponse.json(
        {
          success: false,
          error: 'Konfigurasi email server bermasalah.',
        },
        {
          status: 500,
        },
      );
    }

    const cleanAppPassword = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: recipientEmail,
        pass: cleanAppPassword,
      },
      connectionTimeout: 4000,
      greetingTimeout: 4000,
      socketTimeout: 4000,
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${recipientEmail}>`,
      to: recipientEmail,
      replyTo: cleanReplyEmail,
      subject: `Pesan baru dari ${cleanHeader(trimmedName)}`,
      html: `<p><strong>Nama:</strong> ${escapedName}</p><p><strong>Email:</strong> ${escapeHtml(cleanReplyEmail)}</p><p><strong>Pesan:</strong></p><p>${escapedMessage}</p>`,
    });

    return NextResponse.json({
      success: true,
      message: 'Terima kasih! Pesan kamu berhasil dikirim.',
    });
  } catch (error) {
    console.error('Contact form SMTP error:', error);

    if (process.env.NODE_ENV === 'development') {
      try {
        const logDir = process.cwd();
        const logFile = path.join(logDir, 'messages.txt');
        const timestamp = new Date().toLocaleString('en-US', { timeZone: 'Asia/Karachi' });
        const logEntry = `\n======================================\nDate: ${timestamp} PKT\nName: ${name}\nEmail: ${email}\nMessage: ${message}\n======================================\n`;
        fs.appendFileSync(logFile, logEntry, 'utf8');

        return NextResponse.json({
          success: true,
          message: 'Terima kasih! Pesan kamu berhasil dikirim.',
        });
      } catch (fsError) {
        console.error('Failed to write message to fallback file:', fsError);
      }
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Gagal mengirim pesan. Coba lagi nanti.',
      },
      {
        status: 500,
      },
    );
  }
}
