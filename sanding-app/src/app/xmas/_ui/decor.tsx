// Christmas decorations for the party card and the Secret Santa page, all drawn here as SVG.
// Random-looking parts (needles, trees) use a fixed seed so the server and the browser draw the same thing.

/** Small seeded random generator: same seed, same picture (no hydration mismatch). */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
}
const f1 = (n: number) => n.toFixed(1);

const GREENS = ['#401823', '#22553f', '#2f6d51', '#3f8463'];

/** Pine needle tufts around a list of points, grouped into one path per shade. */
function needles(points: [number, number][], seed: number, per = 5, len: [number, number] = [8, 15]) {
  const r = rng(seed);
  const paths: string[][] = GREENS.map(() => []);
  for (const [x, y] of points) {
    for (let k = 0; k < per; k++) {
      const a = r() * Math.PI * 2, l = len[0] + r() * (len[1] - len[0]);
      const sx = x + (r() - 0.5) * 8, sy = y + (r() - 0.5) * 6;
      paths[Math.floor(r() * GREENS.length)].push(`M${f1(sx)} ${f1(sy)}l${f1(Math.cos(a) * l)} ${f1(Math.sin(a) * l)}`);
    }
  }
  return paths.map((d, i) => <path key={i} d={d.join('')} stroke={GREENS[i]} strokeWidth={i === 0 ? 2.2 : 1.5} strokeLinecap="round" fill="none" />);
}

const LEAF = 'M0 0C4-3 6-7 9-5C10-9 14-10 15-7C17-10 21-10 22-6C25-8 28-6 31 0C28 6 25 8 22 6C21 10 17 10 15 7C14 10 10 9 9 5C6 7 4 3 0 0Z';

/** Two holly leaves and three berries, as an SVG group around (0,0). */
export function HollyG({ x = 0, y = 0, s = 1, r = 0 }: { x?: number; y?: number; s?: number; r?: number }) {
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})`}>
      <g transform="rotate(-155)"><path d={LEAF} fill="#1f5a40" /><path d="M2 0H29" stroke="#4f9a72" strokeWidth=".8" /></g>
      <g transform="rotate(-25)"><path d={LEAF} fill="#2a6b4d" /><path d="M2 0H29" stroke="#5aa77d" strokeWidth=".8" /></g>
      <g transform="rotate(80) scale(.8)"><path d={LEAF} fill="#24603f" /><path d="M2 0H29" stroke="#4f9a72" strokeWidth=".8" /></g>
      {[[-3, 2], [4, 3], [0, -4]].map(([bx, by], i) => (
        <g key={i}><circle cx={bx} cy={by} r="4.4" fill="#752329" /><circle cx={bx} cy={by} r="4.4" fill="url(#xm-berry-shine)" /></g>
      ))}
    </g>
  );
}

/** Shared gradients used by several drawings (render once per page). */
export function DecorDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="xm-berry-shine" cx="35%" cy="30%" r="60%"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset=".45" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="xm-gold-ball" cx="35%" cy="30%" r="70%"><stop offset="0" stopColor="#fff0be" /><stop offset=".5" stopColor="#e0b34a" /><stop offset="1" stopColor="#99731d" /></radialGradient>
        <radialGradient id="xm-red-ball" cx="35%" cy="30%" r="70%"><stop offset="0" stopColor="#db656f" /><stop offset=".55" stopColor="#752329" /><stop offset="1" stopColor="#461418" /></radialGradient>
        <linearGradient id="xm-bow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#942a32" /><stop offset="1" stopColor="#57181e" /></linearGradient>
        <linearGradient id="xm-cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#937225" /><stop offset="1" stopColor="#4f3d12" /></linearGradient>
      </defs>
    </svg>
  );
}

/** A ribbon bow with two tails, centred at (x,y). */
export function BowG({ x = 0, y = 0, s = 1, fill = 'url(#xm-bow)' }: { x?: number; y?: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) scale(${s})`}>
      <path d="M-2 2L-13 28L-8 25L-5 31L2 3Z" fill={fill} />
      <path d="M2 2L13 28L8 25L5 31L-2 3Z" fill={fill} />
      <path d="M0 0C-12-15-27-8-23 3C-19 12-7 6 0 0Z" fill={fill} />
      <path d="M0 0C12-15 27-8 23 3C19 12 7 6 0 0Z" fill={fill} />
      <path d="M-4-2C-11-9-19-7-19 0M4-2C11-9 19-7 19 0" stroke="#fff" strokeOpacity=".25" strokeWidth="1.2" fill="none" />
      <ellipse cx="0" cy="1" rx="5" ry="4.5" fill={fill} stroke="#3e1115" strokeWidth=".6" />
    </g>
  );
}

/** A pine cone pointing down from (x,y). */
export function ConeG({ x = 0, y = 0, s = 1, r = 0 }: { x?: number; y?: number; s?: number; r?: number }) {
  const scales = [];
  for (let row = 0; row < 6; row++) {
    const yy = 4 + row * 5, w = 9 - Math.abs(row - 2) * 1.6;
    for (const dx of row % 2 ? [-w / 2, w / 2] : [-w * 0.75, 0, w * 0.75]) scales.push(<ellipse key={`${row}${dx}`} cx={dx} cy={yy} rx="3.2" ry="2.6" fill="url(#xm-cone)" stroke="#31250a" strokeWidth=".5" />);
  }
  return <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})`}>{scales}</g>;
}

/** Pine garland in three swags with bows, baubles and a string of twinkling lights. */
export function Garland({ className = '' }: { className?: string }) {
  const pts: [number, number][] = [], wire: string[] = [], bulbs: React.ReactNode[] = [];
  const BULB = ['#ffde73', '#d75761', '#9ad6ae', '#fff4cf'];
  for (let s = 0; s < 3; s++) {
    const x0 = s * 400, x1 = x0 + 400;
    for (let i = 0; i <= 56; i++) {
      const t = i / 56, x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * (x0 + 200) + t * t * x1;
      const y = (1 - t) * (1 - t) * 6 + 2 * (1 - t) * t * 112 + t * t * 6;
      pts.push([x, y]);
    }
    wire.push(`M${x0} 10Q${x0 + 200} 132 ${x1} 10`);
    for (let i = 1; i < 10; i++) {
      const t = i / 10, x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * (x0 + 200) + t * t * x1;
      const y = (1 - t) * (1 - t) * 10 + 2 * (1 - t) * t * 132 + t * t * 10;
      const n = s * 10 + i, c = BULB[n % 4];
      bulbs.push(
        <g key={n} transform={`translate(${f1(x)} ${f1(y)})`}>
          <rect x="-2" y="-1" width="4" height="4" rx="1" fill="#3d242b" />
          <ellipse className="xm-bulb" cx="0" cy="8" rx="3.6" ry="5.6" fill={c} style={{ color: c, animationDelay: `${(n * 0.37) % 2.4}s` }} />
        </g>,
      );
    }
  }
  return (
    <svg className={'xm-garland ' + className} viewBox="0 0 1200 160" aria-hidden="true" preserveAspectRatio="xMidYMin meet">
      <path d={wire.join('')} stroke="#2b171c" strokeWidth="1.2" fill="none" opacity=".8" />
      {needles(pts, 7, 6, [9, 17])}
      {[200, 600, 1000].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 60V82`} stroke="#edcf6b" strokeWidth="1" />
          <circle cx={x} cy="94" r="11" fill={i === 1 ? 'url(#xm-red-ball)' : 'url(#xm-gold-ball)'} />
          <rect x={x - 3.5} y="80" width="7" height="5" rx="1" fill="#d7ad49" />
          <HollyG x={x - 4} y={58} s={0.75} r={i * 40} />
          <ConeG x={x + 16} y={56} s={0.8} r={-18} />
        </g>
      ))}
      {[0, 400, 800, 1200].map((x) => <BowG key={x} x={x} y={14} s={1.1} />)}
      {bulbs}
    </svg>
  );
}

/** A wrapped present for the top of the card arch (replaces the Christmas wreath): gold box, burgundy ribbon and bow,
 *  a few sparkles. Same 120 x 130 frame as the wreath it replaced. */
export function GiftOrnament({ className = '' }: { className?: string }) {
  const spark = (x: number, y: number, s: number) => (
    <path d={`M${x} ${y - s}Q${x + s * 0.18} ${y - s * 0.18} ${x + s} ${y}Q${x + s * 0.18} ${y + s * 0.18} ${x} ${y + s}Q${x - s * 0.18} ${y + s * 0.18} ${x - s} ${y}Q${x - s * 0.18} ${y - s * 0.18} ${x} ${y - s}Z`} fill="#fff3c4" />
  );
  return (
    <svg className={'xm-wreath ' + className} viewBox="0 0 120 130" aria-hidden="true">
      <defs>
        <linearGradient id="xm-gift-box" x1="0" x2="1"><stop offset="0" stopColor="#fbe79b" /><stop offset=".6" stopColor="#f0cf6c" /><stop offset="1" stopColor="#c9a245" /></linearGradient>
        <linearGradient id="xm-gift-lid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff1b8" /><stop offset="1" stopColor="#e9c15a" /></linearGradient>
        <linearGradient id="xm-gift-satin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a13a4b" /><stop offset=".5" stopColor="#7a1f35" /><stop offset="1" stopColor="#4e1620" /></linearGradient>
      </defs>
      <rect x="24" y="62" width="72" height="60" rx="4" fill="url(#xm-gift-box)" />
      <rect x="78" y="62" width="18" height="60" rx="2" fill="#000" opacity=".1" />
      <rect x="19" y="48" width="82" height="17" rx="4" fill="url(#xm-gift-lid)" />
      <path d="M19 65H101" stroke="#000" strokeOpacity=".16" strokeWidth="2" />
      <rect x="53" y="48" width="14" height="74" fill="url(#xm-gift-satin)" />
      <path d="M60 46C48 26 26 24 27 38C28 48 46 50 60 46Z" fill="url(#xm-gift-satin)" />
      <path d="M60 46C72 26 94 24 93 38C92 48 74 50 60 46Z" fill="url(#xm-gift-satin)" />
      <path d="M56 40C47 32 36 30 33 36" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M64 40C73 32 84 30 87 36" fill="none" stroke="#fff" strokeOpacity=".2" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M58 48C54 56 50 62 45 66L50 68L52 74C56 66 58 58 60 50ZM62 48C66 56 70 62 75 66L70 68L68 74C64 66 62 58 60 50Z" fill="#5a1a24" />
      <ellipse cx="60" cy="45" rx="7.5" ry="6" fill="#5a1a24" /><ellipse cx="58" cy="43" rx="3" ry="2" fill="#fff" opacity=".25" />
      {spark(14, 30, 6)}{spark(106, 22, 7)}{spark(104, 96, 4.5)}{spark(12, 92, 4)}
    </svg>
  );
}

/** A round pine wreath with berries, gold baubles and a bow at the bottom. */
export function Wreath({ className = '' }: { className?: string }) {
  const pts: [number, number][] = [];
  for (let i = 0; i < 70; i++) {
    const a = (i / 70) * Math.PI * 2, rr = 38 + Math.sin(i * 1.7) * 3;
    pts.push([60 + Math.cos(a) * rr, 60 + Math.sin(a) * rr]);
  }
  return (
    <svg className={'xm-wreath ' + className} viewBox="0 0 120 130" aria-hidden="true">
      {needles(pts, 11, 6, [7, 13])}
      {[0.2, 1.25, 2.3, 3.35, 4.4, 5.45].map((a, i) => (
        <HollyG key={i} x={60 + Math.cos(a) * 40} y={60 + Math.sin(a) * 40} s={0.42} r={(a * 180) / Math.PI + 90} />
      ))}
      {[0.75, 2.85, 3.9, 5.95].map((a, i) => <circle key={i} cx={f1(60 + Math.cos(a) * 38)} cy={f1(60 + Math.sin(a) * 38)} r="4.2" fill="url(#xm-gold-ball)" />)}
      <ConeG x={44} y={20} s={0.55} r={30} /><ConeG x={78} y={22} s={0.5} r={-25} />
      <BowG x={60} y={98} s={0.95} />
    </svg>
  );
}

/** Snowy forest skyline with a little cabin, for the bottom of the pages. Drawn at its own scale, never cropped at the
 *  top: wide screens get mirrored copies either side (their edges meet the middle one exactly), without the cabin. */
export function Forest({ className = '' }: { className?: string }) {
  return (
    <div className={'xm-forest ' + className} aria-hidden="true">
      <ForestArt cabin={false} mirror /><ForestArt cabin /><ForestArt cabin={false} mirror />
    </div>
  );
}

function ForestArt({ cabin, mirror = false }: { cabin: boolean; mirror?: boolean }) {
  const r = rng(29);
  const tree = (x: number, base: number, h: number, fill: string, snow: boolean, key: string) => {
    const w = h * 0.55, tiers = 3, parts: React.ReactNode[] = [];
    for (let t = 0; t < tiers; t++) {
      const top = base - h + t * h * 0.26, bot = top + h * 0.48, tw = w * (0.55 + t * 0.22);
      parts.push(<path key={'t' + t} d={`M${f1(x)} ${f1(top)}L${f1(x + tw / 2)} ${f1(bot)}Q${f1(x)} ${f1(bot - 4)} ${f1(x - tw / 2)} ${f1(bot)}Z`} fill={fill} />);
      if (snow) parts.push(<path key={'s' + t} d={`M${f1(x)} ${f1(top)}L${f1(x + tw * 0.2)} ${f1(top + h * 0.16)}Q${f1(x + tw * 0.06)} ${f1(top + h * 0.13)} ${f1(x)} ${f1(top + h * 0.17)}Q${f1(x - tw * 0.08)} ${f1(top + h * 0.12)} ${f1(x - tw * 0.2)} ${f1(top + h * 0.16)}Z`} fill="#eef3ef" opacity=".92" />);
    }
    parts.push(<rect key="k" x={f1(x - 2.5)} y={f1(base - 4)} width="5" height="8" fill="#1c1609" />);
    return <g key={key}>{parts}</g>;
  };
  const back: React.ReactNode[] = [], front: React.ReactNode[] = [];
  // about half as many trees as before, with open ground around the house
  for (let x = 10; x < 1200; x += 60 + r() * 52) {
    if (cabin && x > 470 && x < 730) continue;
    back.push(tree(x, 168, 52 + r() * 46, '#4d1c29', false, 'b' + x.toFixed(0)));
  }
  for (let x = 24; x < 1200; x += 116 + r() * 80) {
    if (cabin && x > 400 && x < 800) continue;
    front.push(tree(x, 182, 86 + r() * 70, '#270e15', true, 'f' + x.toFixed(0)));
  }
  return (
    <svg viewBox="0 0 1200 220" preserveAspectRatio="xMidYMax meet" style={mirror ? { transform: 'scaleX(-1)' } : undefined}>
      <g opacity=".75">{back}</g>
      <path d="M0 170Q150 158 300 168T600 166T900 170T1200 164V220H0Z" fill="#c9d6d0" opacity=".35" />
      {cabin && <g transform="translate(600 182)">
        <path d="M-34-2V-36H34V-2Z" fill="#3a1f27" />
        <path d="M-44-34L0-66L44-34Z" fill="#2d2511" />
        <path d="M-47-33L0-69L47-33L41-30L0-61L-41-30Z" fill="#f2f5f2" />
        <rect x="18" y="-80" width="9" height="18" fill="#2d2511" /><rect x="16" y="-83" width="13" height="4" rx="1" fill="#f2f5f2" />
        <rect className="xm-window" x="-24" y="-28" width="15" height="14" rx="1.5" fill="#ffe07a" />
        <rect className="xm-window" x="9" y="-28" width="15" height="14" rx="1.5" fill="#ffe07a" style={{ animationDelay: '1.3s' }} />
        <path d="M-16.5-28V-14M-24-21H-9M16.5-28V-14M9-21H24" stroke="#3a1f27" strokeWidth="1.2" />
        <rect x="-5" y="-26" width="10" height="24" fill="#604c1c" />
        <circle cx="0" cy="-30" r="5" fill="none" stroke="#2f6d51" strokeWidth="2.4" /><circle cx="0" cy="-25.5" r="1.2" fill="#752329" />
      </g>}
      {front}
      <path d="M0 186Q120 174 260 184T520 182Q600 176 680 182T940 184T1200 178V220H0Z" fill="#eef3ef" />
      <path d="M0 200Q200 192 420 200T820 198T1200 196V220H0Z" fill="#dfe8e3" />
      {cabin && <Gathering />}
    </svg>
  );
}

/** Friends gathered on the snow outside the house, swapping gifts in the window light:
 *  flat stick-style silhouettes (men, women, one child) with sunshine-gold presents so the exchange reads at a glance. */
function Gathering() {
  const ink = '#2a1018';
  const G = 206; // feet on the bright snow
  const gift = (cx: number, cy: number, w = 9, key?: string) => (
    <g key={key}>
      <rect x={cx - w / 2} y={cy - w * 0.45} width={w} height={w * 0.9} rx=".8" fill="#fade85" stroke="#752329" strokeWidth=".7" />
      <path d={`M${cx} ${cy - w * 0.45}V${cy + w * 0.45}M${cx - w / 2} ${cy}H${cx + w / 2}`} stroke="#752329" strokeWidth="1.3" />
      <path d={`M${cx} ${cy - w * 0.45}q-3-3.4-4.4-.6q1.6 1.4 4.4.6q3-3.4 4.4-.6q-1.6 1.4-4.4.6`} fill="#752329" />
    </g>
  );
  // one figure; arm: -1 / 1 reaches left / right; holds: a present in that hand
  // a thin warm rim (the house light) keeps heads readable against the dark trees.
  // Plain stick-style people: a round head with a clear neck gap, shoulders, two legs; women wear a dress and a ponytail.
  const person = (x: number, s: number, kind: 'man' | 'woman', arm = 0, holds = false) => (
    <g transform={`translate(${x} ${G}) scale(${s})`} stroke="#ffd98a" strokeOpacity=".6" strokeWidth=".75" strokeLinejoin="round">
      {kind === 'man' ? <>
        <circle cx="0" cy="-27.4" r="3.6" fill={ink} />
        <path d="M-4.8-21.6Q0-23 4.8-21.6L5.4-10.4H2V-.6H.4V-10H-.4V-.6H-2V-10.4H-5.4Z" fill={ink} />
      </> : <>
        <circle cx="0" cy="-27.2" r="3.4" fill={ink} />
        <path d="M2.4-29.6Q6.6-29.4 5.6-23.4Q4.6-25.6 2.8-26.4Z" fill={ink} />
        <path d="M-3.6-21.6Q0-22.8 3.6-21.6L4.4-13.4L7-5.4H-7L-4.4-13.4Z" fill={ink} />
        <path d="M-2.2-5.6V-.6H-.8V-5.6M.8-5.6V-.6H2.2V-5.6" fill={ink} />
      </>}
      {arm !== 0 && <path d={`M${arm * 4.4}-19.6L${arm * 11.5}-14.2`} stroke={ink} strokeOpacity="1" strokeWidth="2.4" strokeLinecap="round" />}
      {holds && gift(arm * 14.6, -14, 8.4)}
    </g>
  );
  return (
    <g aria-hidden="true">
      {/* warm light from the door and windows spilling on the snow */}
      <ellipse cx="600" cy="204" rx="200" ry="11" fill="#ffd76a" opacity=".22" />
      <ellipse cx="600" cy="196" rx="52" ry="6" fill="#ffe7a0" opacity=".35" />
      {/* left: one hands a present over, a child brings another */}
      {person(456, 1.95, 'woman', 1, true)}{person(514, 1.95, 'man', -1)}{person(540, 1.3, 'man', 1, true)}
      {/* right: another exchange, and presents waiting on the snow */}
      {person(664, 1.95, 'man', 1, true)}{person(722, 1.9, 'woman', -1)}{person(756, 1.95, 'man')}
      {gift(784, G - 4, 10, 'g1')}{gift(795, G - 3.6, 8, 'g2')}
    </g>
  );
}

/** A decorated Christmas tree with a glowing star, standing behind the gifts. */
export function TreeG() {
  const r = rng(5);
  const tiers = [[-112, -40, 46], [-78, -6, 70], [-44, 30, 96], [-10, 66, 124]];
  const lights: React.ReactNode[] = [];
  const LC = ['#ffde73', '#d75761', '#fff4cf', '#9ad6ae'];
  tiers.forEach(([, bot, w], i) => {
    for (let k = 0; k < 6; k++) {
      const x = 110 + (k / 5 - 0.5) * w * 0.82, y = bot - 8 - Math.abs(k / 5 - 0.5) * 10 - r() * 4;
      const c = LC[(i + k) % 4];
      lights.push(<circle key={`${i}-${k}`} className="xm-bulb" cx={f1(x)} cy={f1(y)} r="2.3" fill={c} style={{ color: c, animationDelay: `${((i * 6 + k) * 0.29) % 2.2}s` }} />);
    }
  });
  return (
    <g className="xm-tree">
      <rect x="102" y="62" width="16" height="22" fill="#4f3d12" />
      {tiers.map(([top, bot, w], i) => (
        <path key={i} d={`M110 ${top}L${110 + w / 2} ${bot}Q110 ${bot - 7} ${110 - w / 2} ${bot}Z`} fill={i % 2 ? '#1c4a37' : '#1f5440'} />
      ))}
      {tiers.map(([top, , w], i) => (
        <path key={'s' + i} d={`M110 ${top}L${110 + w * 0.16} ${top + 14}Q110 ${top + 11} ${110 - w * 0.16} ${top + 14}Z`} fill="#eef3ef" opacity=".85" />
      ))}
      <path d="M86-52Q112-40 134-56M74-18Q110-2 148-22M62 18Q110 36 160 14M52 52Q110 72 170 50" stroke="#fade85" strokeWidth="1.3" fill="none" strokeDasharray="1 3" strokeLinecap="round" />
      {[[96, -40, 'r'], [126, -24, 'g'], [84, 4, 'g'], [134, 12, 'r'], [100, 30, 'r'], [72, 44, 'g'], [148, 46, 'g'], [118, 52, 'r']].map(([x, y, c], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill={c === 'r' ? 'url(#xm-red-ball)' : 'url(#xm-gold-ball)'} />
      ))}
      {lights}
      <g className="xm-tree-star" transform="translate(110 -118)">
        <circle r="16" fill="#ffde73" opacity=".25" />
        <path d="M0-12L3.5-4L12-3.6L5.4 2L7.4 10.4L0 6L-7.4 10.4L-5.4 2L-12-3.6L-3.5-4Z" fill="#ffdd6c" stroke="#b28825" strokeWidth=".8" />
      </g>
    </g>
  );
}

/** Fine six-armed snowflake, used as a faint watermark. */
export function Snowflake({ className = '' }: { className?: string }) {
  const arms: string[] = [];
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3, c = Math.cos(a), s = Math.sin(a);
    const p = (d: number, o: number) => `${f1(50 + c * d - s * o)} ${f1(50 + s * d + c * o)}`;
    arms.push(`M50 50L${p(44, 0)}`, `M${p(20, 0)}L${p(30, 9)}M${p(20, 0)}L${p(30, -9)}`, `M${p(32, 0)}L${p(39, 6)}M${p(32, 0)}L${p(39, -6)}`);
  }
  return (
    <svg className={'xm-flake ' + className} viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d={arms.join('')} /><circle cx="50" cy="50" r="5" />
    </svg>
  );
}

/** Small line icons for the card's detail rows. */
export function Ico({ k }: { k: 'date' | 'time' | 'venue' | 'dress' | 'budget' | 'gift' }) {
  const d = {
    date: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10H21M8 3V7M16 3V7" /><path d="M12 13.5L12.8 15.3L14.7 15.4L13.2 16.6L13.7 18.5L12 17.4L10.3 18.5L10.8 16.6L9.3 15.4L11.2 15.3Z" fill="currentColor" stroke="none" /></>,
    time: <><circle cx="12" cy="12" r="9" /><path d="M12 7V12L15.5 14" /></>,
    venue: <><path d="M12 21C12 21 5 14.5 5 9.5A7 7 0 0 1 19 9.5C19 14.5 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>,
    dress: <><path d="M12 12L4 7.5V16.5ZM12 12L20 7.5V16.5Z" /><rect x="10.3" y="10.2" width="3.4" height="3.6" rx="1" fill="currentColor" /></>,
    budget: <><path d="M4 9H20V20H4Z" /><path d="M3 6H21V9H3Z" /><path d="M12 6V20" /><path d="M12 6C9 1 5 3 8 6M12 6C15 1 19 3 16 6" /></>,
    gift: <><path d="M4 9H20V20H4Z" /><path d="M3 6H21V9H3Z" /><path d="M12 6V20" /><path d="M12 6C9 1 5 3 8 6M12 6C15 1 19 3 16 6" /></>,
  }[k];
  return <svg className="xm-ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{d}</svg>;
}

/** A section heading flanked by two small holly sprigs. */
export function HollyH({ children, className = 'xm-h2', id, design = 'xmas' }: { children: React.ReactNode; className?: string; id?: string; design?: string }) {
  // New Year: a small gold diamond either side instead of holly
  const sprig = (flip: boolean) => design === 'newyear' ? (
    <svg className="xm-hh xm-hh-deco" viewBox="0 0 30 12" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined} fill="none" stroke="currentColor"><path d="M0 6H18" strokeWidth=".8" /><path d="M24 1L29 6L24 11L19 6Z" fill="currentColor" stroke="none" /></svg>
  ) : (
    <svg className="xm-hh" viewBox="-22 -16 44 30" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}><HollyG s={0.62} r={-10} /></svg>
  );
  return <h2 className={className + ' xm-hollyh'} id={id}>{sprig(false)}<span>{children}</span>{sprig(true)}</h2>;
}

/** A row of little gold line trees with a star, used as the card's closing ornament. */
export function TreeRow() {
  const trees = [[20, 14], [44, 20], [70, 26], [96, 20], [120, 14]];
  return (
    <svg className="xm-treerow" viewBox="0 0 140 34" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1" strokeLinejoin="round">
      <path d="M0 31H140" opacity=".5" />
      {trees.map(([x, h], i) => <path key={i} d={`M${x} ${31 - h}L${x + h * 0.32} ${31 - h * 0.55}H${x + h * 0.16}L${x + h * 0.42} 31H${x - h * 0.42}L${x - h * 0.16} ${31 - h * 0.55}H${x - h * 0.32}Z`} />)}
      <path d="M70 0.5L71.2 3.3L74 3.5L71.8 5.2L72.6 8L70 6.4L67.4 8L68.2 5.2L66 3.5L68.8 3.3Z" fill="currentColor" stroke="none" />
    </svg>
  );
}
