'use client';

import { useRef } from 'react';
import DraggableIdCard from './DraggableIdCard';

const RADIUS = 130;

export default function HeroSpiderReveal() {
  const revealRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<number | null>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (hideTimer.current !== null) {
      window.clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    if (revealRef.current) {
      revealRef.current.style.opacity = '1';
      revealRef.current.style.clipPath = `circle(${RADIUS}px at ${x}px ${y}px)`;
    }
    if (glowRef.current) {
      glowRef.current.style.opacity = '1';
      glowRef.current.style.transform = `translate3d(${x - RADIUS}px, ${y - RADIUS}px, 0)`;
    }
  };

  const hideReveal = () => {
    if (revealRef.current) {
      revealRef.current.style.opacity = '0';
      revealRef.current.style.clipPath = `circle(0px at 50% 50%)`;
    }
    if (glowRef.current) glowRef.current.style.opacity = '0';
  };

  const handlePointerLeave = () => {
    if (hideTimer.current !== null) window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(hideReveal, 1400);
  };

  return (
    <>
      <div
        ref={revealRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] opacity-0 transition-[clip-path,opacity] duration-200 ease-out"
        style={{ clipPath: 'circle(0px at 50% 50%)' }}
      >
        <svg
          viewBox="0 0 1085 1449"
          preserveAspectRatio="xMidYMid meet"
          className="h-full w-full"
        >
          <defs>
            <radialGradient id="maskRed" cx="45%" cy="35%" r="75%">
              <stop offset="0%" stopColor="#ff5a4d" />
              <stop offset="60%" stopColor="#d21f2c" />
              <stop offset="100%" stopColor="#8e0f1c" />
            </radialGradient>
            <linearGradient id="suitBlue" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#16327a" />
              <stop offset="100%" stopColor="#0b1a46" />
            </linearGradient>
            <linearGradient id="suitRed" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e02735" />
              <stop offset="100%" stopColor="#9d1220" />
            </linearGradient>
            <pattern id="webPattern" width="38" height="38" patternUnits="userSpaceOnUse">
              <path
                d="M0 0 L38 38 M38 0 L0 38 M19 0 L19 38 M0 19 L38 19"
                stroke="#f3eee5"
                strokeOpacity="0.22"
                strokeWidth="1.2"
                fill="none"
              />
            </pattern>
            <clipPath id="torsoClip">
              <path d="M421 228 C360 258 336 330 340 430 L350 620 C360 720 430 805 470 838 L700 838 C750 790 790 700 793 560 L788 380 C780 280 730 228 660 228 Z" />
            </clipPath>
            <clipPath id="headClip">
              <ellipse cx="542" cy="130" rx="106" ry="128" />
            </clipPath>
          </defs>

          <g clipPath="url(#torsoClip)">
            <rect x="320" y="220" width="250" height="630" fill="url(#suitBlue)" />
            <rect x="570" y="220" width="250" height="630" fill="url(#suitRed)" />
            <rect x="320" y="220" width="500" height="630" fill="url(#webPattern)" />
            <path d="M340 430 L793 430 M340 620 L790 620" stroke="#111" strokeOpacity="0.25" strokeWidth="2" />
            <g fill="#111" fillOpacity="0.75" transform="translate(566 470) scale(1.1)">
              <ellipse cx="0" cy="0" rx="7" ry="16" />
              <ellipse cx="-14" cy="6" rx="6" ry="13" transform="rotate(-25 -14 6)" />
              <ellipse cx="14" cy="6" rx="6" ry="13" transform="rotate(25 14 6)" />
              <ellipse cx="-18" cy="-8" rx="5" ry="11" transform="rotate(-45 -18 -8)" />
              <ellipse cx="18" cy="-8" rx="5" ry="11" transform="rotate(45 18 -8)" />
            </g>
          </g>

          <g clipPath="url(#headClip)">
            <ellipse cx="542" cy="130" rx="106" ry="128" fill="url(#maskRed)" />
            <g stroke="#111" strokeOpacity="0.32" strokeWidth="1.4">
              <line x1="542" y1="130" x2="542" y2="2" />
              <line x1="542" y1="130" x2="648" y2="42" />
              <line x1="542" y1="130" x2="648" y2="130" />
              <line x1="542" y1="130" x2="648" y2="218" />
              <line x1="542" y1="130" x2="542" y2="258" />
              <line x1="542" y1="130" x2="436" y2="218" />
              <line x1="542" y1="130" x2="436" y2="130" />
              <line x1="542" y1="130" x2="436" y2="42" />
              <ellipse cx="542" cy="130" rx="42" ry="52" fill="none" />
              <ellipse cx="542" cy="130" rx="78" ry="94" fill="none" />
            </g>
            <g fill="#f7f4ec" stroke="#111" strokeOpacity="0.55" strokeWidth="2">
              <ellipse cx="504" cy="126" rx="30" ry="20" transform="rotate(-8 504 126)" />
              <ellipse cx="580" cy="126" rx="30" ry="20" transform="rotate(8 580 126)" />
            </g>
          </g>
        </svg>
      </div>

      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-[3] h-[260px] w-[260px] rounded-full opacity-0 transition-opacity duration-200"
        style={{
          background: 'radial-gradient(circle, rgba(255,77,46,0.22), rgba(255,77,46,0) 70%)',
        }}
      />

      <div
        className="absolute inset-0 z-30 touch-pan-y"
        onPointerDown={handlePointerMove}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <DraggableIdCard />
      </div>
    </>
  );
}
