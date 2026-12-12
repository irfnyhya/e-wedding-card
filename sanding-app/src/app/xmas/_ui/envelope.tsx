'use client';
// A paper envelope closed with a hand-pressed wax seal. Used by the card opener and the Secret Santa reveal.
// Realism comes from texture and imperfection: paper grain, separate side and bottom flaps with soft
// fold shading, a wax puddle with an uneven edge, a raised lip, and a stamp that is pressed a little off-centre.
import type { ReactNode } from 'react';

/** Red sealing wax: uneven puddle, glossy dome, raised lip, and an engraved fir-tree stamp. */
export type SealKind = 'xmas' | 'newyear' | 'festive';
// wax colours per design: [puddle light, mid, dark, drip, inner light, inner dark, stamp dark, stamp light, stamp face, rim light, shadow]
const WAX: Record<SealKind, string[]> = {
  xmas: ['#b42a35', '#8a1822', '#560a13', '#7d1520', '#8f1c27', '#6a0f19', '#3a050b', '#e07a82', '#7a1420', '#d0606a', '#2b0a0d'],
  newyear: ['#e9cf8e', '#b98d3e', '#6f4f1a', '#a37a30', '#c9a052', '#9a7430', '#5a3f12', '#fff0c4', '#a98236', '#f3dc9c', '#1a1206'],
  festive: ['#e9cf8e', '#b98d3e', '#6f4f1a', '#a37a30', '#c9a052', '#9a7430', '#5a3f12', '#fff0c4', '#a98236', '#f3dc9c', '#1a1206'], // gold wax on the red envelope
};
// stamp motif: fir tree (Christmas), eight-point star (New Year), pine sprig (Season's Greetings)
const STAMP: Record<SealKind, string> = {
  xmas: 'M60 38L67 50H63.5L70 61H65L73 73H47L55 61H50L56.5 50H53Z',
  newyear: 'M60 36L63.4 50.6L75.6 42.4L67.4 54.6L82 58L67.4 61.4L75.6 73.6L63.4 65.4L60 80L56.6 65.4L44.4 73.6L52.6 61.4L38 58L52.6 54.6L44.4 42.4L56.6 50.6Z',
  festive: 'M59 76V40H61V76ZM60 46L50 41L51 44L60 49ZM60 46L70 41L69 44L60 49ZM60 54L48 48L49 51.5L60 57ZM60 54L72 48L71 51.5L60 57ZM60 62L47 56L48 59.5L60 65ZM60 62L73 56L72 59.5L60 65ZM60 70L49 65L50 68L60 73ZM60 70L71 65L70 68L60 73Z',
};

export function WaxSeal({ className = '', kind = 'xmas' }: { className?: string; kind?: SealKind }) {
  const tree = STAMP[kind], W = WAX[kind], id = 'xm-wax-' + kind;
  const beads = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2;
    return <circle key={i} cx={(60 + Math.cos(a) * 29.5).toFixed(2)} cy={(58 + Math.sin(a) * 29.5).toFixed(2)} r="1.15" />;
  });
  return (
    <svg className={'xm-seal ' + className} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id={id + '-in'} cx="40%" cy="35%" r="75%"><stop offset="0" stopColor={W[4]} /><stop offset="1" stopColor={W[5]} /></radialGradient>
        <radialGradient id={id} cx="42%" cy="36%" r="72%">
          <stop offset="0" stopColor={W[0]} /><stop offset=".55" stopColor={W[1]} /><stop offset="1" stopColor={W[2]} />
        </radialGradient>
        <filter id={id + '-edge'} x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="11" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="13" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id={id + '-gloss'} x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3.2" result="h" />
          <feSpecularLighting in="h" surfaceScale="5" specularConstant=".75" specularExponent="16" lightingColor={kind === 'xmas' ? '#ffe2da' : '#fff6dc'} result="s">
            <feDistantLight azimuth="225" elevation="38" />
          </feSpecularLighting>
          <feComposite in="s" in2="SourceAlpha" operator="in" result="s2" />
          <feComposite in="SourceGraphic" in2="s2" operator="arithmetic" k1="0" k2="1" k3=".32" k4="0" />
        </filter>
      </defs>
      <ellipse cx="62" cy="66" rx="46" ry="42" fill={W[10]} opacity=".35" filter={`url(#${id}-edge)`} />
      <g filter={`url(#${id}-gloss)`}>
        <g filter={`url(#${id}-edge)`}>
          <circle cx="60" cy="60" r="45" fill={`url(#${id})`} />
          <ellipse cx="97" cy="72" rx="10" ry="7" fill={W[3]} />
          <ellipse cx="30" cy="88" rx="8" ry="6" fill={W[3]} />
        </g>
      </g>
      <g>
        {/* the stamp, pressed slightly off-centre and turned */}
        <g transform="rotate(-9 60 58)">
          <circle cx="60" cy="58" r="36.5" fill="none" stroke={W[9]} strokeWidth="2.6" opacity=".6" /><circle cx="60" cy="58" r="35" fill="none" stroke={W[6]} strokeWidth="2" opacity=".55" transform="translate(1 1.2)" />
          <circle cx="60" cy="58" r="34" fill={`url(#${id}-in)`} />
          <circle cx="60" cy="58" r="34" fill="none" stroke={W[6]} strokeWidth="1.2" opacity=".7" />
          <g fill={W[6]} transform="translate(1.1 1.2)">{beads}<path d={tree} /></g>
          <g fill={W[7]} opacity=".7" transform="translate(-.8 -.9)">{beads}<path d={tree} /></g>
          <g fill={W[8]}>{beads}<path d={tree} /></g>
          {kind === 'xmas' && <path d="M60 31.5L61.6 35.2L65.5 35.4L62.4 37.7L63.5 41.4L60 39.3L56.5 41.4L57.6 37.7L54.5 35.4L58.4 35.2Z" fill={W[6]} transform="translate(.7 .8)" />}
          {kind === 'xmas' && <path d="M60 31.5L61.6 35.2L65.5 35.4L62.4 37.7L63.5 41.4L60 39.3L56.5 41.4L57.6 37.7L54.5 35.4L58.4 35.2Z" fill={W[8]} />}
          {kind === 'xmas' && <path d="M45 78H75" stroke={W[6]} strokeWidth="1.2" />}
        </g>
      </g>
    </svg>
  );
}

/** Sealed paper envelope. Tap the seal: the flap lifts with the seal on it, then the letter slides out. */
export function SealedEnvelope({ open, onOpen, label, children, className = '', seal = 'xmas' }: {
  open: boolean; onOpen?: () => void; label: string; children: ReactNode; className?: string; seal?: SealKind;
}) {
  const parts = (
    <>
      <span className="xm-env-back" aria-hidden="true" />
      <span className="xm-env-letter">{children}</span>
      <span className="xm-env-front" aria-hidden="true"><i className="xm-env-bottom" /><i className="xm-env-sidel" /><i className="xm-env-sider" /></span>
      <span className="xm-env-top" aria-hidden="true"><i /><WaxSeal kind={seal} /></span>
    </>
  );
  const cls = 'xm-env ' + className + (open ? ' is-open' : '');
  if (!onOpen) return <div className={cls + ' is-wait'} aria-label={label} role="img">{parts}</div>;
  return <button type="button" className={cls} onClick={onOpen} disabled={open} aria-expanded={open} aria-label={label}>{parts}</button>;
}
