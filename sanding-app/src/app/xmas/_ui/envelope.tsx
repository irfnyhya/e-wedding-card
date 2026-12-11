'use client';
// A paper envelope closed with a hand-pressed wax seal. Used by the card opener and the Secret Santa reveal.
// Realism comes from texture and imperfection: paper grain, separate side and bottom flaps with soft
// fold shading, a wax puddle with an uneven edge, a raised lip, and a stamp that is pressed a little off-centre.
import type { ReactNode } from 'react';

/** Red sealing wax: uneven puddle, glossy dome, raised lip, and an engraved fir-tree stamp. */
export function WaxSeal({ className = '' }: { className?: string }) {
  const tree = 'M60 38L67 50H63.5L70 61H65L73 73H47L55 61H50L56.5 50H53Z';
  const beads = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2;
    return <circle key={i} cx={(60 + Math.cos(a) * 29.5).toFixed(2)} cy={(58 + Math.sin(a) * 29.5).toFixed(2)} r="1.15" />;
  });
  return (
    <svg className={'xm-seal ' + className} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id="xm-wax-in" cx="40%" cy="35%" r="75%"><stop offset="0" stopColor="#8f1c27" /><stop offset="1" stopColor="#6a0f19" /></radialGradient>
        <radialGradient id="xm-wax" cx="42%" cy="36%" r="72%">
          <stop offset="0" stopColor="#b42a35" /><stop offset=".55" stopColor="#8a1822" /><stop offset="1" stopColor="#560a13" />
        </radialGradient>
        <filter id="xm-wax-edge" x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="11" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="13" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="xm-wax-gloss" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3.2" result="h" />
          <feSpecularLighting in="h" surfaceScale="5" specularConstant=".75" specularExponent="16" lightingColor="#ffe2da" result="s">
            <feDistantLight azimuth="225" elevation="38" />
          </feSpecularLighting>
          <feComposite in="s" in2="SourceAlpha" operator="in" result="s2" />
          <feComposite in="SourceGraphic" in2="s2" operator="arithmetic" k1="0" k2="1" k3=".32" k4="0" />
        </filter>
      </defs>
      <ellipse cx="62" cy="66" rx="46" ry="42" fill="#2b0a0d" opacity=".35" filter="url(#xm-wax-edge)" />
      <g filter="url(#xm-wax-gloss)">
        <g filter="url(#xm-wax-edge)">
          <circle cx="60" cy="60" r="45" fill="url(#xm-wax)" />
          <ellipse cx="97" cy="72" rx="10" ry="7" fill="#7d1520" />
          <ellipse cx="30" cy="88" rx="8" ry="6" fill="#7d1520" />
        </g>
      </g>
      <g>
        {/* the stamp, pressed slightly off-centre and turned */}
        <g transform="rotate(-9 60 58)">
          <circle cx="60" cy="58" r="36.5" fill="none" stroke="#d0606a" strokeWidth="2.6" opacity=".6" /><circle cx="60" cy="58" r="35" fill="none" stroke="#3c050c" strokeWidth="2" opacity=".55" transform="translate(1 1.2)" />
          <circle cx="60" cy="58" r="34" fill="url(#xm-wax-in)" />
          <circle cx="60" cy="58" r="34" fill="none" stroke="#4a0710" strokeWidth="1.2" opacity=".7" />
          <g fill="#3a050b" transform="translate(1.1 1.2)">{beads}<path d={tree} /></g>
          <g fill="#e07a82" opacity=".7" transform="translate(-.8 -.9)">{beads}<path d={tree} /></g>
          <g fill="#7a1420">{beads}<path d={tree} /></g>
          <path d="M60 31.5L61.6 35.2L65.5 35.4L62.4 37.7L63.5 41.4L60 39.3L56.5 41.4L57.6 37.7L54.5 35.4L58.4 35.2Z" fill="#4d0911" transform="translate(.7 .8)" />
          <path d="M60 31.5L61.6 35.2L65.5 35.4L62.4 37.7L63.5 41.4L60 39.3L56.5 41.4L57.6 37.7L54.5 35.4L58.4 35.2Z" fill="#7a1420" />
          <path d="M45 78H75" stroke="#4d0911" strokeWidth="1.2" />
        </g>
      </g>
    </svg>
  );
}

/** Sealed paper envelope. Tap the seal: the flap lifts with the seal on it, then the letter slides out. */
export function SealedEnvelope({ open, onOpen, label, children, className = '' }: {
  open: boolean; onOpen?: () => void; label: string; children: ReactNode; className?: string;
}) {
  const parts = (
    <>
      <span className="xm-env-back" aria-hidden="true" />
      <span className="xm-env-letter">{children}</span>
      <span className="xm-env-front" aria-hidden="true"><i className="xm-env-bottom" /><i className="xm-env-sidel" /><i className="xm-env-sider" /></span>
      <span className="xm-env-top" aria-hidden="true"><i /><WaxSeal /></span>
    </>
  );
  const cls = 'xm-env ' + className + (open ? ' is-open' : '');
  if (!onOpen) return <div className={cls + ' is-wait'} aria-label={label} role="img">{parts}</div>;
  return <button type="button" className={cls} onClick={onOpen} disabled={open} aria-expanded={open} aria-label={label}>{parts}</button>;
}
