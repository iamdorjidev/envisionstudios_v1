import type { CSSProperties } from 'react';
import Image from 'next/image';
import Icon from './Icon';
import { PRIMARY_CTA } from '@/lib/content';
import { MARK_PARTS, MARK_SIZE } from '@/lib/mark-parts';

/* Where each piece of the mark flies in from, and when. The pieces end at
   rest in their exact positions, so the finished stack is the real logo. */
const PART_MOTION: Record<string, { x: string; y: string; r: string; s: string; d: number }> = {
  body: { x: '0', y: '8%', r: '0deg', s: '0.7', d: 0.2 },
  arc: { x: '-18%', y: '-30%', r: '-24deg', s: '1', d: 0.6 },
  keys: { x: '0', y: '0', r: '0deg', s: '1.4', d: 1.0 },
  swoosh: { x: '-30%', y: '20%', r: '-140deg', s: '0.6', d: 1.3 },
  nib: { x: '0', y: '-140%', r: '0deg', s: '1', d: 1.75 },
};

function partMotion(name: string, i: number) {
  if (PART_MOTION[name]) return PART_MOTION[name];
  // pixel squares: shoot in one by one from the top right
  return { x: `${260 + i * 30}%`, y: `${-220 - i * 25}%`, r: `${90 + i * 30}deg`, s: '0.4', d: 2.1 + (i - 5) * 0.12 };
}

export default function Hero() {
  return (
    <section className="hero" id="home">
      <svg className="hero-wave hero-wave--top" viewBox="0 0 800 260" aria-hidden="true">
        <defs>
          <linearGradient id="hw-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0a2150" />
            <stop offset="1" stopColor="#1d56a8" />
          </linearGradient>
        </defs>
        <path d="M0 0H800C650 28 520 58 400 92C260 132 130 178 0 236Z" fill="url(#hw-a)" />
        <path d="M0 258C140 196 280 146 430 104C560 68 680 36 800 8" fill="none" stroke="#2f6fd0" strokeOpacity="0.35" strokeWidth="2" />
      </svg>

      <svg className="hero-wave hero-wave--bottom" viewBox="0 0 900 640" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
        <defs>
          <linearGradient id="hw-b" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#1d56a8" />
            <stop offset="1" stopColor="#0a2150" />
          </linearGradient>
        </defs>
        <path d="M0 640C230 600 420 520 590 400C720 300 820 180 900 60V640Z" fill="url(#hw-b)" />
        <path d="M-60 640C200 590 400 500 580 380C710 290 810 160 900 20" fill="none" stroke="#2f6fd0" strokeOpacity="0.4" strokeWidth="2" />
      </svg>

      <svg className="hero-circuit" viewBox="0 0 400 260" aria-hidden="true">
        <g fill="none" stroke="#5b8fd6" strokeOpacity="0.55" strokeWidth="1.5">
          <path d="M20 250V170L70 120H170" />
          <path d="M120 250V200L160 160H260L300 120" />
          <path d="M230 250V210H330L380 160V40" />
          <path d="M300 120V60L340 20" />
        </g>
        <g fill="#6aa0e8" fillOpacity="0.8">
          <rect x="164" y="114" width="12" height="12" />
          <rect x="294" y="114" width="12" height="12" />
          <rect x="374" y="34" width="12" height="12" />
          <rect x="334" y="14" width="12" height="12" />
          <rect x="250" y="40" width="7" height="7" />
          <rect x="262" y="40" width="7" height="7" />
          <rect x="274" y="40" width="7" height="7" />
        </g>
      </svg>

      <svg className="hero-nodes" viewBox="0 0 200 110" aria-hidden="true">
        <g stroke="#2f6fd0" strokeOpacity="0.5" strokeWidth="1.5">
          <line x1="100" y1="55" x2="30" y2="30" />
          <line x1="100" y1="55" x2="170" y2="20" />
          <line x1="100" y1="55" x2="60" y2="100" />
          <line x1="100" y1="55" x2="160" y2="95" />
        </g>
        <g fill="#2f6fd0" fillOpacity="0.65">
          <rect x="90" y="45" width="20" height="20" />
          <rect x="24" y="24" width="12" height="12" />
          <rect x="164" y="14" width="12" height="12" />
          <rect x="54" y="94" width="12" height="12" />
          <rect x="154" y="89" width="12" height="12" />
        </g>
      </svg>

      <div className="container hero-inner">
        <div className="hero-copy">
          <h1 className="hero-title">
            Your Vision,
            <br />
            <span className="hero-title-red">Our Technology</span>
          </h1>

          <Image
            src="/brand/wordmark.png"
            alt="enVision Studio"
            width={594}
            height={178}
            className="hero-wordmark"
            priority
          />

          <p className="hero-sub">
            Websites, business systems, logos, banners and social media designs for Auckland businesses, made by a
            local team.
          </p>

          <div className="hero-actions">
            <a href="/contact" className="btn btn-primary btn-lg">
              {PRIMARY_CTA} <Icon name="arrowRight" size={16} />
            </a>
            <a href="#work" className="btn btn-ghost btn-lg">
              See our work
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="hero-glow-disc" />
          <div
            className="mark-build"
            style={{ aspectRatio: `${MARK_SIZE.width} / ${MARK_SIZE.height}` }}
          >
            {MARK_PARTS.map((p, i) => {
              const m = partMotion(p.name, i);
              const style = {
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: `${p.width}%`,
                '--x': m.x,
                '--y': m.y,
                '--r': m.r,
                '--s': m.s,
                animationDelay: `${m.d}s`,
              } as CSSProperties;
              return (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={p.name}
                  src={p.src}
                  alt=""
                  width={p.w}
                  height={p.h}
                  className="mark-part"
                  style={style}
                  draggable={false}
                />
              );
            })}
            <span className="mark-shine" />
          </div>
        </div>
      </div>
    </section>
  );
}
