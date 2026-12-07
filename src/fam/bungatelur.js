/* bungatelur (redrawn): the bunga telur, the egg-flower gift handed to guests, drawn as a flat illustration:
   fine ink line over a few flat fills, like a textile print. Each head is a crepe-paper flower cradling an egg,
   on a taped wire stem with paper leaves. The flowers are the composition, not a prop under the text.
   Three layouts, spread over light and dark colourways:
     pahar      a brass pahar holding a songket-wrapped core; its stems rise up both edges of the card and meet
                over the top, an arch of flowers framing the names;
     barisan    a frieze of five single bunga telur, each egg in its footed cup, standing along a songket hem
                at the foot of the card;
     setangkai  one stem drawn large up the right of the card, tied with a ribbon; the wording set flush left.
   Cover: tap the button; the wording fades and the flowers lift away into the opened page.
   Skin: paper cards, each heading under a small egg-flower, egg-and-line dividers. */
needFont('Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600');
const F=v=>(+v).toFixed(1);
const R2D=180/Math.PI,D2R=Math.PI/180;
let btUid=0;

/* a wavy (crepe) edge from x0,y0 to x1,y1: n bumps bulging to the left of the direction of travel */
function frill(x0,y0,x1,y1,n,amp){const dx=(x1-x0)/n,dy=(y1-y0)/n,l=Math.hypot(dx,dy)||1,nx=dy/l*amp,ny=-dx/l*amp;let d='';
  for(let i=0;i<n;i++){const ax=x0+dx*i,ay=y0+dy*i;d+=`Q${F(ax+dx/2+nx)} ${F(ay+dy/2+ny)} ${F(ax+dx)} ${F(ay+dy)}`}return d}
/* one crepe petal from base bx,by, leaning a degrees from upright, L long and W wide at its frilled top, with crepe creases */
function petal(bx,by,a,L,W,cls,n=4){const s=Math.sin(a*D2R),c=Math.cos(a*D2R),tx=bx+s*L,ty=by-c*L,px=c,py=s;
  const ax=tx-px*W/2,ay=ty-py*W/2,cx=tx+px*W/2,cy=ty+py*W/2;
  const q1x=bx-px*W*.55+s*L*.55,q1y=by-py*W*.55-c*L*.55,q2x=bx+px*W*.55+s*L*.55,q2y=by+py*W*.55-c*L*.55;
  let v='';for(let k=1;k<=n;k++){const t=k/(n+1),ex=ax+(cx-ax)*t,ey=ay+(cy-ay)*t;v+=`M${F(bx+(ex-bx)*.3)} ${F(by+(ey-by)*.3)}L${F(bx+(ex-bx)*.84)} ${F(by+(ey-by)*.84)}`}
  return `<path class="${cls}" d="M${F(bx)} ${F(by)}Q${F(q1x)} ${F(q1y)} ${F(ax)} ${F(ay)}${frill(ax,ay,cx,cy,Math.max(3,Math.round(W/4)),1.6)}Q${F(q2x)} ${F(q2y)} ${F(bx)} ${F(by)}Z"/><path class="b-fl" d="${v}"/>`}
const EGG='M0 -32.5C5.6 -32.5 8.6 -24.6 8.6 -19.6C8.6 -13.6 4.9 -10 0 -10C-4.9 -10 -8.6 -13.6 -8.6 -19.6C-8.6 -24.6 -5.6 -32.5 0 -32.5Z';
/* the head of a bunga telur, pointing up, the stem joining at 0,0: an egg cradled in crepe petals over a leaf calyx */
const calyx=`<path class="b-f" d="M0 -2C-4 -2 -9 1 -12 5C-7 5 -3 3 0 0C3 3 7 5 12 5C9 1 4 -2 0 -2Z"/>`;
const HEAD=(()=>[petal(0,-4,-56,22,16,'b-p2'),petal(0,-4,56,22,16,'b-p2'),petal(0,-4,-24,27,17,'b-p2'),petal(0,-4,24,27,17,'b-p2')].join('')+
  `<path class="b-e" d="${EGG}"/><path class="b-fl b-hi" d="M-4.6 -27.4Q-6.4 -23.6 -5.6 -19.4"/>`+
  [petal(0,-2.5,-38,15,15,'b-p',3),petal(0,-2.5,38,15,15,'b-p',3),petal(0,-2.5,0,14.5,17,'b-p',3)].join('')+calyx)();
/* a paper flower on its own (no egg): back petals, a furled bud, front petals */
const BLOOM=(()=>[petal(0,-4,-58,21,15,'b-p2'),petal(0,-4,58,21,15,'b-p2'),petal(0,-4,-26,25,16,'b-p2'),petal(0,-4,26,25,16,'b-p2')].join('')+
  `<path class="b-p" d="M0 -29C6 -29 9 -22 9 -16C9 -11 5 -8 0 -8C-5 -8 -9 -11 -9 -16C-9 -22 -6 -29 0 -29Z"/><path class="b-fl" d="M-5 -21Q0 -27 5 -21M-6.5 -16Q0 -24 6.5 -16M-3 -25Q1 -28 3.5 -24"/>`+
  [petal(0,-2.5,-40,15,15,'b-p',3),petal(0,-2.5,40,15,15,'b-p',3),petal(0,-2.5,0,13,17,'b-p',3)].join('')+calyx)();
const head=(x,y,a,s,bloom,k=1)=>`<g transform="translate(${F(x)} ${F(y)}) rotate(${F(a)}) scale(${s})" style="--bs:${F(s*k*100)/100}">${bloom?BLOOM:HEAD}</g>`;
/* a paper leaf along +x, L long, with a midrib and veins */
function leaf(x,y,a,L){let v='';for(let k=1;k<=3;k++){const t=k/4.4;v+=`M${F(L*t)} 0L${F(L*(t+.13))} ${F(-L*.13)}M${F(L*t)} 0L${F(L*(t+.13))} ${F(L*.12)}`}
  return `<g transform="translate(${F(x)} ${F(y)}) rotate(${F(a)})"><path class="b-f" d="M0 0C${F(L*.25)} ${F(-L*.3)} ${F(L*.7)} ${F(-L*.27)} ${F(L)} 0C${F(L*.7)} ${F(L*.22)} ${F(L*.25)} ${F(L*.25)} 0 0Z"/><path class="b-fl" d="M${F(L*.04)} 0Q${F(L*.5)} ${F(-L*.03)} ${F(L*.9)} 0${v}"/></g>`}
/* a taped wire stem: ink outline, leaf-green tape */
const stem=(d,w)=>`<path class="b-so" d="${d}"${w?` style="--sw:${w}"`:''}/><path class="b-si" d="${d}"${w?` style="--sw:${w}"`:''}/>`;
/* point and heading (degrees from upright) at t on a cubic */
function onC(p,t){const [x0,y0,x1,y1,x2,y2,x3,y3]=p,u=1-t;
  const x=u*u*u*x0+3*u*u*t*x1+3*u*t*t*x2+t*t*t*x3,y=u*u*u*y0+3*u*u*t*y1+3*u*t*t*y2+t*t*t*y3;
  const dx=3*u*u*(x1-x0)+6*u*t*(x2-x1)+3*t*t*(x3-x2),dy=3*u*u*(y1-y0)+6*u*t*(y2-y1)+3*t*t*(y3-y2);return [x,y,Math.atan2(dx,-dy)*R2D]}
const cub=p=>`M${F(p[0])} ${F(p[1])}C${p.slice(2).map(F).join(' ')}`;
/* pucuk rebung triangles between x0 and x1, base on y, h high */
const rebung=(x0,x1,y,h,n,cls)=>{const w=(x1-x0)/n;let d='';for(let i=0;i<n;i++){const x=x0+i*w;d+=`M${F(x)} ${F(y)}L${F(x+w/2)} ${F(y-h)}L${F(x+w)} ${F(y)}M${F(x+w*.27)} ${F(y)}L${F(x+w/2)} ${F(y-h*.5)}L${F(x+w*.73)} ${F(y)}`}return `<path class="${cls}" d="${d}"/>`};
/* a songket hem: two rules with a row of four-petal cengkih flowers between */
const hem=(y,x0=0,x1=300)=>{let d='';const n=Math.round((x1-x0)/14);for(let i=0;i<n;i++){const x=x0+7+i*(x1-x0)/n;d+=`M${F(x)} ${F(y-4)}Q${F(x+1.6)} ${F(y-1.6)} ${F(x)} ${F(y)}Q${F(x-1.6)} ${F(y-1.6)} ${F(x)} ${F(y-4)}M${F(x)} ${F(y+4)}Q${F(x+1.6)} ${F(y+1.6)} ${F(x)} ${F(y)}Q${F(x-1.6)} ${F(y+1.6)} ${F(x)} ${F(y+4)}M${F(x-4)} ${F(y)}Q${F(x-1.6)} ${F(y-1.6)} ${F(x)} ${F(y)}Q${F(x-1.6)} ${F(y+1.6)} ${F(x-4)} ${F(y)}M${F(x+4)} ${F(y)}Q${F(x+1.6)} ${F(y-1.6)} ${F(x)} ${F(y)}Q${F(x+1.6)} ${F(y+1.6)} ${F(x+4)} ${F(y)}`}
  return `<path class="b-l b-th" d="M${x0} ${F(y-8)}H${x1}M${x0} ${F(y+8)}H${x1}M${x0} ${F(y-10.5)}H${x1}M${x0} ${F(y+10.5)}H${x1}"/><path class="b-m b-thin" d="${d}"/>`};

/* ---------- pahar: the stand, stems rising up both edges and arching over the names ---------- */
function artPahar(){const id=++btUid;
  // one half (the left), mirrored for the right
  let back='',front='';
  const lane=i=>13+i*8.4, tipY=[0,132,198,262,324];
  for(let i=4;i>=0;i--){const th=(-62+i*12)*D2R,sx=150+58*Math.sin(th),sy=488-66*Math.cos(th),nx=Math.sin(th),ny=-Math.cos(th),x=lane(i),yb=420-10*i;
    const s1=[sx,sy,sx+nx*26,sy+ny*26,x,yb+32,x,yb];
    if(i===0){const s2=[x,yb,x,320,x-2,210,x+2,150],s3=[x+2,150,x+8,92,84,60,140,72];
      back+=stem(cub(s1)+cub(s2).replace(/^M[^C]+/,'')+cub(s3).replace(/^M[^C]+/,''));
      // two short shoots off the arch
      const [ax,ay]=onC(s3,.3),[bx,by]=onC(s3,.66);
      back+=stem(`M${F(ax)} ${F(ay)}Q${F(ax-3)} ${F(ay-9)} ${F(ax-1)} ${F(ay-17)}`)+stem(`M${F(bx)} ${F(by)}Q${F(bx-1)} ${F(by-8)} ${F(bx+2)} ${F(by-15)}`);
      front+=leaf(...onC(s3,.48).slice(0,2),-62,15);
      front+=head(ax-1,ay-17,-10,.8)+head(bx+2,by-15,6,.8);
    }else{const ty=tipY[i],tx=x+5,s2=[x,yb,x,ty+46,x,ty+16,tx,ty];
      back+=stem(cub(s1)+cub(s2).replace(/^M[^C]+/,''));
      front+=head(tx,ty,onC(s2,1)[2]+(i%2?-4:3),.8);}
  }
  // paper leaves low on the outer stems, clear of the wording
  front+=leaf(13,392,236,19)+leaf(21.4,352,232,17)+leaf(13,250,240,15);
  const half=back+front;
  const dome='M92 488C92 450 118 424 150 422C182 424 208 450 208 488Z';
  let tabur='';for(let r=0;r<5;r++)for(let c=0;c<9;c++){const x=96+c*14+(r%2)*7,y=438+r*9;tabur+=`M${x} ${y-2.6}L${x+2.2} ${y}L${x} ${y+2.6}L${x-2.2} ${y}Z`}
  let sc='';for(let i=0;i<20;i++){const x=68+i*8.2;sc+=`M${F(x)} 491q4.1 4.6 8.2 0`}
  return `<svg class="bt-art" viewBox="0 0 300 580" aria-hidden="true"><defs><clipPath id="btd${id}"><path d="${dome}"/></clipPath></defs>
    <g>${half}</g><g transform="translate(300 0) scale(-1 1)">${half}</g>
    ${head(150,74,0,1)}
    <path class="b-c" d="${dome}"/>
    <g clip-path="url(#btd${id})"><path class="b-m b-thin" d="${tabur}"/><path class="b-cd" d="M80 474H220V488H80Z"/>${rebung(86,214,486,9,14,'b-m b-thin')}<path class="b-l b-th" d="M80 474H220"/></g>
    <path class="b-l" d="${dome}"/><path class="b-l b-th" d="M118 432Q150 418 182 432"/>
    <path class="b-m" d="M66 488H234C228 500 205 512 178 516Q166 518 157 521H143Q134 518 122 516C95 512 72 500 66 488Z"/>
    ${rebung(98,202,512,7,12,'b-l b-th')}<path class="b-l b-th" d="${sc}"/>
    <path class="b-m" d="M62 488Q62 484 66 484H234Q238 484 238 488Q238 491.5 234 491.5H66Q62 491.5 62 488Z"/>
    <path class="b-m" d="M143 521H157L155 532H145Z"/><path class="b-m" d="M135 536A15 5 0 0 0 165 536A15 5 0 0 0 135 536Z"/>
    <path class="b-m" d="M141 540H159C166 552 184 556 190 566H110C116 556 134 552 141 540Z"/><path class="b-m" d="M104 566H196V571H104Z"/>
    <path class="b-l" d="M66 488H234C228 500 205 512 178 516Q166 518 157 521H143Q134 518 122 516C95 512 72 500 66 488ZM62 488Q62 484 66 484H234Q238 484 238 488Q238 491.5 234 491.5H66Q62 491.5 62 488ZM143 521H157L155 532H145ZM135 536A15 5 0 0 0 165 536A15 5 0 0 0 135 536ZM141 540H159C166 552 184 556 190 566H110C116 556 134 552 141 540ZM104 566H196V571H104Z"/>
    <path class="b-l b-th" d="M126 556H174M118 561H182M146 545V562M154 545V562"/>
  </svg>`}

/* ---------- barisan: five single bunga telur, each egg in a footed cup, along a songket hem ---------- */
function unit(H,lean,bloomLeft){
  const cup=`<path class="b-m" d="M-8 0H8L6 -3Q2 -4.5 2 -8H-2Q-2 -4.5 -6 -3Z"/><path class="b-m" d="M-15 -19Q-14 -9 -2 -8H2Q14 -9 15 -19Z"/>`;
  const rim=`<path class="b-m" d="M-16 -19.5H16V-22H-16Z"/><path class="b-l b-th" d="${Array.from({length:8},(_,i)=>`M${F(-16+i*4)} -19.5q2 3 4 0`).join('')}M-11 -14H11"/>`;
  const st=[0,-30,lean*.3,-H*.45,lean,-H*.7,lean,-H];
  const [l1x,l1y]=onC(st,.38),[l2x,l2y]=onC(st,.62);
  return `${stem(cub(st))}${leaf(l1x,l1y,bloomLeft?200:-20,19)}${leaf(l2x,l2y,bloomLeft?-24:204,16)}
    ${head(lean,-H,lean*.6,1,true,1.22)}
    <g transform="translate(0 -12) scale(.92)" style="--bs:1.12"><path class="b-e" d="${EGG}"/><path class="b-fl b-hi" d="M-4.6 -27.4Q-6.4 -23.6 -5.6 -19.4"/></g>
    ${cup}${rim}<path class="b-l" d="M-8 0H8L6 -3Q2 -4.5 2 -8H-2Q-2 -4.5 -6 -3ZM-15 -19Q-14 -9 -2 -8H2Q14 -9 15 -19ZM-16 -19.5H16V-22H-16Z"/>`}
function artBaris(){
  const U=[[37,92,-3],[93.5,124,3],[150,146,0],[206.5,124,-3],[263,92,3]];
  return `<svg class="bt-art" viewBox="0 0 300 580" aria-hidden="true">
    ${hem(14)}
    ${U.map(([x,h,l],i)=>`<g transform="translate(${x} 548) scale(1.22)" style="--bs:1.22">${unit(h,l,i%2===0)}</g>`).join('')}
    <path class="b-l" d="M0 549H300"/>${hem(563)}
  </svg>`}

/* ---------- setangkai: one stem, large, up the right of the card, tied with a ribbon ---------- */
function artTangkai(){
  const st=[238,600,242,470,212,330,212,196];
  const [b1x,b1y]=onC(st,.55),[r1x,r1y]=onC(st,.25);
  const bud=[b1x,b1y,b1x+14,b1y-6,b1x+32,b1y-14,b1x+40,b1y-38];
  // the ribbon: two loops and two tails, flat, with fold lines
  const rb=`<g transform="translate(${F(r1x)} ${F(r1y)}) rotate(-6)">
    <path class="b-c" d="M0 0C-8 -16 -34 -22 -38 -10C-41 0 -18 4 0 0Z"/><path class="b-c" d="M0 0C8 -18 36 -24 40 -11C43 0 18 4 0 0Z"/>
    <path class="b-c" d="M-1 1C-8 14 -16 30 -26 44L-18 42L-14 50C-6 34 -1 18 2 2Z"/><path class="b-c" d="M1 1C6 16 10 34 18 50L22 42L30 44C20 30 10 14 2 0Z"/>
    <path class="b-l" d="M0 0C-8 -16 -34 -22 -38 -10C-41 0 -18 4 0 0ZM0 0C8 -18 36 -24 40 -11C43 0 18 4 0 0ZM-1 1C-8 14 -16 30 -26 44L-18 42L-14 50C-6 34 -1 18 2 2ZM1 1C6 16 10 34 18 50L22 42L30 44C20 30 10 14 2 0Z"/>
    <path class="b-fl" d="M-6 -4Q-20 -12 -32 -10M6 -4Q22 -14 34 -11M-4 8Q-10 24 -19 38M4 8Q8 24 22 40"/>
    <path class="b-c" d="M-5 -4H5V5H-5Z"/><path class="b-l" d="M-5 -4H5V5H-5Z"/></g>`;
  return `<svg class="bt-art" viewBox="0 0 300 580" aria-hidden="true">
    <g style="--sw:3.4">${stem(cub(st),3.4)}${stem(cub(bud),2)}</g>
    ${leaf(...onC(st,.42).slice(0,2),-18,58)}${leaf(...onC(st,.7).slice(0,2),198,44)}${leaf(...onC(st,.86).slice(0,2),-34,40)}${leaf(...onC(bud,.5).slice(0,2),-70,22)}
    ${head(bud[6],bud[7],34,1.25,true)}
    ${rb}
    ${head(212,198,-12,3.3)}
  </svg>`}

const ICON=K.uri(`<svg ${NS} viewBox="-22 -36 44 44"><g fill="none" stroke="#000" stroke-width="1.2" stroke-linejoin="round">${HEAD}</g></svg>`);
const ART={pahar:artPahar,barisan:artBaris,setangkai:artTangkai};
const bLay=th=>ART[th.c.lay]?th.c.lay:'pahar';
const bDark=c=>parseInt(c.ground.slice(1,3),16)<110;
const bV=c=>`--bln:${c.ln};--bbl:${c.bl};--bbl2:${c.bl2};--begg:${c.egg};--blf:${c.lf};--bcl:${c.cl||c.bl2};--bmt:${c.mt};--bnm:${c.nm};--blab:${c.lab};--pbl:${bDark(c)?'multiply':'soft-light'};--bpo:${bDark(c)?.35:.55};--begm:${ICON}`;
/* names longer than 8 letters are set smaller so each still fits on one line */
const nk=(o,lay)=>{const m=Math.max(...coverNames(o).map(s=>String(s||'').length));return (Math.min(1,(lay==='barisan'?12:8.6)/Math.max(m,1))).toFixed(2)};
const when=o=>{const d=o.date?new Date(o.date+'T00:00:00'):null;if(!d||isNaN(d))return '';
  return `<p class="bt-date"><i>${esc(DAYS[o.lang][d.getDay()])},</i> ${d.getDate()} ${esc(MONTHS[o.lang][d.getMonth()])} ${d.getFullYear()}</p>`};
const names=(o,tagN,cls='')=>{const [n1,n2]=coverNames(o);return `<${tagN} class="bt-names${cls}"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tagN}>`};
const egg='<i class="bt-egg" aria-hidden="true"></i>';
/* the wording: the event title is set in italic under the names (pahar, barisan) or above them (setangkai) */
const words=(o,L,lay,tagN,rv)=>{const r=c=>rv?` reveal ${c}`:'';
  return lay==='setangkai'
    ?`<p class="bt-ev${r('')}">${ev(o,L)}</p>${names(o,tagN,r('d1'))}<div class="bt-rule${r('d1')}">${egg}</div>${when(o)}`
    :`${names(o,tagN,r(''))}<div class="bt-rule${r('d1')}">${egg}</div><p class="bt-ev${r('d1')}">${ev(o,L)}</p>${when(o)}`};

FAMILY({key:'bungatelur',name:'Bunga Telur',meaning:'Egg-flower gift',
  blurb:'The bunga telur drawn in fine line and flat colour: an arch of stems from a pahar, a row of five in their cups, or one tall stem.',
  fonts:{d:"'Cormorant Garamond', serif",s:"'Cormorant Garamond', serif",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){const en=o.lang==='en',lay=bLay(th),tm=timeRange(o.start,o.end,o.lang);
    return `<section class="page pg-bungatelur bt-${lay}" style="${bV(th.c)};--nk:${nk(o,lay)}">
      <div class="bt-fold"><div class="bt-plate">${ART[lay]()}
        <div class="bt-txt">${words(o,L,lay,'h1',1)}${o.venue?`<p class="bt-ven reveal d2">${esc(o.venue)}</p>`:''}</div></div></div>
      <div class="bt-more">
        ${o.bismillah?'<p class="bt-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        ${egg}${o.hijri?`<p class="bt-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="bt-tm">${tm}</p>`:''}
        <a class="bt-btn" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const en=o.lang==='en',lay=bLay(th);
    return `<div class="cover cv-bungatelur bt-${lay}" style="${bV(th.c)};--nk:${nk(o,lay)}"><div class="bt-plate">${ART[lay]()}
      <div class="bt-txt">${words(o,L,lay,'p')}</div>
      <div class="bt-foot">${guest?`<p class="bt-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="bt-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div></div>`},
  skin(el,o,th){K.cards(el);el.style.cssText+=';'+bV(th.c);const sc=$('.scroller',el),pg=$('.pg-bungatelur',el);
    const ph=$('.couple-ph.front',el),more=$('.bt-more',el);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}));
    $$('.sec .rule',el).forEach(r=>r.outerHTML=`<div class="bt-rule">${egg}</div>`)},
  // same keys as before so published cards keep working; lay = which of the three layouts
  themes:[
    {k:'merah',n:'Merah',desc:'Deep red, an arch of flowers from a brass pahar.',c:{lay:'pahar',show:1,ground:'#5c1820',sheet:'#fbf3e6',ink:'#35221e',accent:'#8a2430',gold:'#b8914a',pagefg:'#f6e6d2',
      ln:'#ecd29a',bl:'#f4e3cb',bl2:'#d98a80',egg:'#fbf2e2',lf:'#a9a46a',cl:'#a8353a',mt:'#d7b36a',nm:'#f6e2bc',lab:'#e2c58c'}},
    {k:'gading',n:'Gading',desc:'Ivory paper, an arch of rose flowers from a brass pahar.',c:{lay:'pahar',show:1,ground:'#f6efe1',sheet:'#fffaf1',ink:'#3a2b20',accent:'#8a2a24',gold:'#a8844a',pagefg:'#3a2b20',
      ln:'#4e3020',bl:'#eea79c',bl2:'#c75f57',egg:'#fffaf2',lf:'#a3ad80',cl:'#a33a36',mt:'#dcbc78',nm:'#7c2620',lab:'#6e5232'}},
    {k:'hitam',n:'Hitam',desc:'Black card, the pahar and its flowers in gold line.',c:{lay:'pahar',ground:'#151413',sheet:'#f8f2e4',ink:'#24201b',accent:'#6b4a1a',gold:'#c4a05a',pagefg:'#eee6d4',
      ln:'#d8ba78',bl:'#ece0c8',bl2:'#b04a44',egg:'#f7efde',lf:'#7f8556',cl:'#7d1f26',mt:'#c9a35a',nm:'#efd9a6',lab:'#cdb072'}},
    {k:'zamrud',n:'Zamrud',desc:'Deep green, five bunga telur in their cups.',c:{lay:'barisan',show:1,ground:'#15342a',sheet:'#fbf6ea',ink:'#26302a',accent:'#1f5a44',gold:'#b9975a',pagefg:'#eef0e4',
      ln:'#e6cf98',bl:'#f3c0b6',bl2:'#d9786f',egg:'#fbf3e3',lf:'#96ad74',mt:'#dcbb70',nm:'#f2e0b2',lab:'#d6be80'}},
    {k:'sage',n:'Sage',desc:'Sage paper, five bunga telur in their cups.',c:{lay:'barisan',show:1,ground:'#e7ecdd',sheet:'#fbfcf6',ink:'#2b3329',accent:'#36543a',gold:'#9c8550',pagefg:'#2b3329',
      ln:'#2f4430',bl:'#f3c9bf',bl2:'#d98476',egg:'#fffaf0',lf:'#9aac84',mt:'#d4b97e',nm:'#2c4a32',lab:'#5b6b4b'}},
    {k:'ungu',n:'Ungu',desc:'Lilac paper, five bunga telur in violet.',c:{lay:'barisan',ground:'#f0e9f1',sheet:'#fdf9fc',ink:'#2f2433',accent:'#5e3470',gold:'#a88a56',pagefg:'#2f2433',
      ln:'#3f2a4a',bl:'#d6b6e0',bl2:'#9a68ac',egg:'#fffaf3',lf:'#a4b090',mt:'#d6bb80',nm:'#58306a',lab:'#6d5876'}},
    {k:'jambu',n:'Jambu',desc:'Blush paper, one tall stem tied with a ribbon.',c:{lay:'setangkai',show:1,ground:'#f7e6e0',sheet:'#fffaf6',ink:'#3d2b2b',accent:'#9a3348',gold:'#b08a5a',pagefg:'#3d2b2b',
      ln:'#4a2a2c',bl:'#f0a0a8',bl2:'#cc5a70',egg:'#fffaf2',lf:'#9fae86',cl:'#cc5a70',mt:'#d2ae6c',nm:'#922e44',lab:'#6e4a48'}},
    {k:'nila',n:'Nila',desc:'Midnight indigo, one tall stem in pink and gold.',c:{lay:'setangkai',show:1,ground:'#1a2140',sheet:'#fbf6ea',ink:'#252a38',accent:'#2b3f78',gold:'#c4a259',pagefg:'#eef0f5',
      ln:'#e2ca92',bl:'#f4bcc4',bl2:'#cc6f87',egg:'#fbf3e4',lf:'#8aa48f',cl:'#cc6f87',mt:'#d2aa5e',nm:'#f4ddb0',lab:'#cfb57c'}},
  ]});
