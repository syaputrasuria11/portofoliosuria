'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { site, socials } from '@/lib/site';

interface DragState {
  active: boolean;
  startX: number;
  startY: number;
  originX: number;
  originY: number;
  maxX: number;
  maxY: number;
  moved: number;
}

export default function DraggableIdCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const strapARef = useRef<SVGLineElement>(null);
  const strapBRef = useRef<SVGLineElement>(null);
  const hookRef = useRef<SVGCircleElement>(null);
  const position = useRef({ x: 0, y: 78 });
  const size = useRef({ w: 210, h: 274, parentW: 0, parentH: 0 });
  const drag = useRef<DragState>({
    active: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
    maxX: 0,
    maxY: 0,
    moved: 0,
  });
  const [flipped, setFlipped] = useState(false);

  const updateStraps = useCallback(() => {
    const { w } = size.current;
    const anchorX = 24;
    const anchorY = 12;
    const topY = position.current.y + 4;
    const leftX = position.current.x + 30;
    const rightX = position.current.x + w - 30;

    for (const line of [strapARef.current, strapBRef.current]) {
      if (!line) continue;
      line.setAttribute('x1', String(anchorX));
      line.setAttribute('y1', String(anchorY));
    }
    strapARef.current?.setAttribute('x2', String(leftX));
    strapARef.current?.setAttribute('y2', String(topY));
    strapBRef.current?.setAttribute('x2', String(rightX));
    strapBRef.current?.setAttribute('y2', String(topY));
    hookRef.current?.setAttribute('cx', String(anchorX));
    hookRef.current?.setAttribute('cy', String(anchorY));
  }, []);

  const applyPosition = useCallback(() => {
    const el = cardRef.current;
    if (!el) return;
    const tilt = drag.current.active ? -4 : 2;
    el.style.transform = `translate3d(${position.current.x}px, ${position.current.y}px, 0) rotate(${tilt}deg)`;
    updateStraps();
  }, [updateStraps]);

  useEffect(() => {
    const el = cardRef.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;

    const measure = () => {
      const pr = parent.getBoundingClientRect();
      const cr = el.getBoundingClientRect();
      size.current = { w: cr.width, h: cr.height, parentW: pr.width, parentH: pr.height };
      const maxX = Math.max(0, pr.width - cr.width);
      const maxY = Math.max(0, pr.height - cr.height);
      drag.current.maxX = maxX;
      drag.current.maxY = maxY;
      position.current = {
        x: Math.min(maxX, Math.max(0, (pr.width - cr.width) / 2)),
        y: Math.min(maxY, 78),
      };
      el.style.transition = 'transform 700ms cubic-bezier(0.2, 0.8, 0.2, 1)';
      applyPosition();
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(parent);
    return () => observer.disconnect();
  }, [applyPosition]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const el = cardRef.current;
    if (!el) return;

    drag.current = {
      active: true,
      startX: event.clientX,
      startY: event.clientY,
      originX: position.current.x,
      originY: position.current.y,
      maxX: drag.current.maxX,
      maxY: drag.current.maxY,
      moved: 0,
    };
    el.setPointerCapture(event.pointerId);
    el.style.transition = 'none';
    el.style.zIndex = '50';
    applyPosition();
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    event.stopPropagation();
    const dx = event.clientX - drag.current.startX;
    const dy = event.clientY - drag.current.startY;
    drag.current.moved = Math.max(drag.current.moved, Math.hypot(dx, dy));
    position.current = {
      x: Math.min(drag.current.maxX, Math.max(0, drag.current.originX + dx)),
      y: Math.min(drag.current.maxY, Math.max(0, drag.current.originY + dy)),
    };
    applyPosition();
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    event.stopPropagation();
    drag.current.active = false;
    const el = cardRef.current;
    if (!el) return;
    if (el.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
    el.style.zIndex = '30';
    el.style.transition = 'transform 500ms cubic-bezier(0.2, 0.8, 0.2, 1)';
    applyPosition();

    if (drag.current.moved < 8) setFlipped((value) => !value);
  };

  return (
    <>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[29] h-full w-full overflow-visible"
      >
        <defs>
          <pattern
            id="strapPattern"
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <rect width="16" height="16" fill="#7A1F28" />
            <rect width="6" height="16" fill="#A8323E" />
            <rect x="11" width="2" height="16" fill="#E8C9A0" opacity="0.75" />
          </pattern>
        </defs>
        <line
          ref={strapARef}
          stroke="url(#strapPattern)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <line
          ref={strapBRef}
          stroke="url(#strapPattern)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <circle ref={hookRef} r="7" fill="#11100E" stroke="#A8323E" strokeWidth="3" />
      </svg>

      <div
        ref={cardRef}
        role="button"
        tabIndex={0}
        aria-label="Kartu identitas Suria. Geser untuk memindahkan, ketuk untuk membalik."
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="absolute left-0 top-0 z-30 h-[274px] w-[210px] touch-none select-none [perspective:1000px] cursor-grab active:cursor-grabbing"
      >
        <span className="pointer-events-none absolute left-[30px] top-[2px] z-10 h-3 w-3 rounded-full border-2 border-cream bg-ink" />
        <span className="pointer-events-none absolute right-[30px] top-[2px] z-10 h-3 w-3 rounded-full border-2 border-cream bg-ink" />
        <div
          className="relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d]"
          style={{ transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
        >
          {/* Depan kartu */}
          <div className="absolute inset-0 overflow-hidden rounded-2xl border border-white/25 bg-[#F3EEE5] text-ink shadow-[0_28px_70px_-24px_rgba(0,0,0,0.85)] [backface-visibility:hidden]">
            <div className="h-2 bg-accent" />
            <div className="relative mx-3 mt-3 h-[122px] overflow-hidden rounded-xl bg-[#E3DACA]">
              <Image
                src="/images/suria-id-photo.png"
                alt="Foto Suria Syaputra Margolang"
                fill
                sizes="210px"
                className="object-contain object-top"
              />
            </div>
            <div className="px-4 pt-3">
              <p className="font-display text-[15px] font-semibold leading-tight tracking-[-0.03em]">
                {site.name}
              </p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-ink/55">
                Pengembang Full Stack
              </p>
              <div className="mt-3 flex items-center justify-between border-t border-ink/15 pt-2.5">
                <span className="font-mono text-[9px] tracking-[0.16em] text-ink/70">ID 2026-SM</span>
                <span className="rounded-full bg-ink px-2 py-0.5 font-mono text-[8px] uppercase tracking-widest text-cream">
                  Aktif
                </span>
              </div>
            </div>
            <p className="absolute inset-x-0 bottom-2 text-center font-mono text-[8px] uppercase tracking-[0.16em] text-ink/45">
              Ketuk untuk balik
            </p>
          </div>

          {/* Belakang kartu */}
          <div className="absolute inset-0 overflow-hidden rounded-2xl border border-white/20 bg-[#11100E] text-cream shadow-[0_28px_70px_-24px_rgba(0,0,0,0.85)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <div className="h-2 bg-accent" />
            <div className="px-4 pt-4">
              <p className="font-display text-[15px] font-semibold leading-tight">{site.name}</p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-cream/50">
                Kartu Kontak
              </p>
              <div className="mt-4 space-y-2 font-mono text-[9px] leading-relaxed text-cream/80">
                <p className="break-all">{site.email}</p>
                <p>{socials.instagram.label}: {socials.instagram.href.replace('https://', '')}</p>
                <p>{socials.github.label}: {socials.github.href.replace('https://', '')}</p>
                <p>{socials.linkedin.label}: {socials.linkedin.href.replace('https://', '')}</p>
              </div>
              <div
                aria-hidden="true"
                className="mt-4 h-8 w-full opacity-70"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(90deg, #F3EEE5 0 2px, transparent 2px 5px, #F3EEE5 5px 6px, transparent 6px 10px)',
                }}
              />
            </div>
            <p className="absolute inset-x-0 bottom-3 text-center font-mono text-[8px] uppercase tracking-[0.16em] text-accent">
              Ketuk untuk kembali
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
