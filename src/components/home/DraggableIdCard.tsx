'use client';

import { useCallback, useEffect, useRef } from 'react';
import { site } from '@/lib/site';

interface DragState {
  active: boolean;
  startX: number;
  startY: number;
  originX: number;
  originY: number;
  maxX: number;
  maxY: number;
}

export default function DraggableIdCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const position = useRef({ x: 24, y: 72 });
  const drag = useRef<DragState>({
    active: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
    maxX: 0,
    maxY: 0,
  });

  const applyPosition = useCallback(() => {
    const el = cardRef.current;
    if (!el) return;
    const tilt = drag.current.active ? -3 : 2;
    el.style.transform = `translate3d(${position.current.x}px, ${position.current.y}px, 0) rotate(${tilt}deg)`;
  }, []);

  useEffect(() => {
    const el = cardRef.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;
    const pr = parent.getBoundingClientRect();
    position.current = {
      x: 24,
      y: Math.min(72, Math.max(0, pr.height - el.offsetHeight - 16)),
    };
    el.style.transition = 'transform 700ms cubic-bezier(0.2, 0.8, 0.2, 1)';
    applyPosition();
  }, [applyPosition]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const el = cardRef.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;

    const pr = parent.getBoundingClientRect();
    const cr = el.getBoundingClientRect();
    drag.current = {
      active: true,
      startX: event.clientX,
      startY: event.clientY,
      originX: position.current.x,
      originY: position.current.y,
      maxX: Math.max(0, pr.width - cr.width),
      maxY: Math.max(0, pr.height - cr.height),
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
    const x = Math.min(drag.current.maxX, Math.max(0, drag.current.originX + dx));
    const y = Math.min(drag.current.maxY, Math.max(0, drag.current.originY + dy));
    position.current = { x, y };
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
  };

  return (
    <div
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-label="Kartu identitas Suria. Geser untuk memindahkan kartu."
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="absolute left-0 top-0 w-[192px] touch-none select-none rounded-2xl border border-white/20 bg-[#11100E]/90 p-3 text-cream shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md cursor-grab active:cursor-grabbing"
    >
      <div className="flex items-center gap-2.5">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent font-display text-sm font-bold text-ink">
          SM
        </div>
        <div className="min-w-0">
          <p className="truncate font-display text-[11px] font-semibold leading-tight">{site.name}</p>
          <p className="mt-0.5 truncate font-mono text-[8px] uppercase tracking-[0.16em] text-cream/60">
            Pengembang Full Stack
          </p>
        </div>
      </div>
      <div className="mt-3 h-px bg-white/15" />
      <div className="mt-2.5 flex items-end justify-between gap-2">
        <div>
          <p className="font-mono text-[7px] uppercase tracking-[0.22em] text-cream/45">ID Portofolio</p>
          <p className="mt-0.5 font-mono text-[11px] tracking-[0.18em] text-cream">2026-SM</p>
        </div>
        <div
          aria-hidden="true"
          className="h-6 w-14 opacity-70"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, #F3EEE5 0 1px, transparent 1px 3px, #F3EEE5 3px 5px, transparent 5px 7px)',
          }}
        />
      </div>
      <p className="mt-2.5 font-mono text-[8px] uppercase tracking-[0.16em] text-accent">
        Tarik saya ↗
      </p>
    </div>
  );
}
