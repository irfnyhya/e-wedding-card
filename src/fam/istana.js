/* istana (batch 2, redrawn): the Malay palace drawn the way an architect's engraver draws it, in one ink of fine line.
   No banner, no props: the card is built out of the palace's own parts.
     tebar layar     the gable end of the balai: the steep bargeboards crossing at the peak (silang gunting), the carved
                     pendants hanging under them (lebah bergantung), the sunburst boards of the gable panel (sinar matahari),
                     the tie-beam with its kerawang band. Posts run down both edges, so the wording sits in the wall.
     balai           one bay of the balai rong seri: a lintel carved with a half-sun over a kerawang beam and its fringe,
                     two fluted columns with carved capitals, a turned balustrade along the foot; the names in the bay.
     serambi         the palace front seen whole: stilts and stair, the long hall with its windows, the long roof, the
                     porch gable and the tiered tower; the wording set flush left above it.
   Type: the event title in italic Cormorant, the names in Cinzel (an inscription, not a script), the date in roman.
   Cover: tap the plaque at the foot; the whole sheet is raised off the page like a tabir (1.2 s).
   Skin: paper cards hung with a carved eave fringe, each heading under a small gable. */
let iN=0;
const iF=v=>(+v).toFixed(1);
const iLay=th=>th.c.lay||'layar';
const iDark=c=>parseInt(c.ground.slice(1,3),16)<128;

/* one lebah bergantung: a short stem and a carved drop hanging from x,y; s = size */
const iPend=(x,y,s)=>`M${iF(x)} ${iF(y)}v${iF(2.6*s)}M${iF(x-2*s)} ${iF(y+2.6*s)}Q${iF(x)} ${iF(y+1.2*s)} ${iF(x+2*s)} ${iF(y+2.6*s)}Q${iF(x+1.5*s)} ${iF(y+7*s)} ${iF(x)} ${iF(y+9.6*s)}Q${iF(x-1.5*s)} ${iF(y+7*s)} ${iF(x-2*s)} ${iF(y+2.6*s)}Z`;

/* a gable (tebar layar) with its peak at cx,ay and its foot at y=by, half-width hw. s scales boards and carving. */
function iGable(cx,ay,by,hw,s,rays,xe=40){const id='ist'+(++iN),H=by-ay,L=Math.hypot(hw,H),ux=hw/L,uy=H/L;
  // a point t along a rake from the peak (negative = beyond the peak), o out from it (positive = up, outside)
  const P=(sd,t,o)=>[cx+sd*(ux*t+uy*o),ay+uy*t-ux*o],p=a=>iF(a[0])+' '+iF(a[1]);
  const bw=7*s,ext=xe*s,e=10*s,t0=o=>-uy*o/ux;
  let roof='',hatch='',boards='',dots='',pend='';
  for(const sd of [-1,1]){
    [bw+4*s,bw+12*s].forEach(o=>roof+=`M${p(P(sd,t0(o),o))}L${p(P(sd,L+e+4*s,o))}`);
    for(let t=t0(bw+4*s)+3*s;t<L+e+3*s;t+=4.2*s)hatch+=`M${p(P(sd,t,bw+4*s))}L${p(P(sd,t+1.2*s,bw+12*s))}`;
    for(let t=8*s;t<L;t+=9*s)dots+=`M${p(P(sd,t,bw/2))}h.01`;
    for(let t=12*s;t<L-4*s;t+=11*s){const [x,y]=P(sd,t,-.4);pend+=iPend(x,y,s)}}
  const board=sd=>{const q=[P(sd,-ext,0),P(sd,L+e,0),P(sd,L+e,bw),P(sd,-ext,bw)];
    const [fx,fy]=P(sd,-ext-3.4*s,bw/2),r=4.4*s;
    return `<path class="ib il" d="M${q.map(p).join('L')}Z"/><path class="il h" d="M${p(P(sd,-ext+3*s,bw/2))}L${p(P(sd,L+e-3*s,bw/2))}"/>
      <path class="ib il" d="M${iF(fx+r)} ${iF(fy)}A${iF(r)} ${iF(r)} 0 1 1 ${iF(fx-r)} ${iF(fy)}A${iF(r)} ${iF(r)} 0 1 1 ${iF(fx+r)} ${iF(fy)}Z"/>
      <path class="il h" d="M${iF(fx+r*.45)} ${iF(fy)}A${iF(r*.45)} ${iF(r*.45)} 0 1 0 ${iF(fx)} ${iF(fy-r*.45)}"/>`};
  boards=board(-1)+board(1);
  // the gable panel inside the bargeboards
  const o=15*s,iy=ay+o/ux,tb=(by-ay-ux*o)/uy,ix=ux*tb-uy*o;
  const tri=`M${iF(cx)} ${iF(iy)}L${iF(cx+ix)} ${iF(by)}L${iF(cx-ix)} ${iF(by)}Z`;
  const r0=Math.min(hw*.2,H*.32);let ray='',fine='';
  for(let k=0;k<rays;k++){const a=Math.PI*(k+.5)/rays,d=.022;
    [a-d,a+d].forEach(b=>ray+=`M${iF(cx-Math.cos(b)*(r0+5*s))} ${iF(by-Math.sin(b)*(r0+5*s))}L${iF(cx-Math.cos(b)*hw*2)} ${iF(by-Math.sin(b)*hw*2)}`);
    if(k<rays-1){const b=Math.PI*(k+1)/rays;fine+=`M${iF(cx-Math.cos(b)*(r0+9*s))} ${iF(by-Math.sin(b)*(r0+9*s))}L${iF(cx-Math.cos(b)*hw*2)} ${iF(by-Math.sin(b)*hw*2)}`}}
  let sun='';[r0,r0*.78,r0*.45].forEach(r=>sun+=`M${iF(cx-r)} ${iF(by)}A${iF(r)} ${iF(r)} 0 0 1 ${iF(cx+r)} ${iF(by)}`);
  let pet='';const np=9;for(let k=0;k<np;k++){const a0=Math.PI*k/np,a1=Math.PI*(k+1)/np,am=(a0+a1)/2,ri=r0*.78,ro=r0*.97;
    pet+=`M${iF(cx-Math.cos(a0)*ri)} ${iF(by-Math.sin(a0)*ri)}Q${iF(cx-Math.cos(am)*ro*1.08)} ${iF(by-Math.sin(am)*ro*1.08)} ${iF(cx-Math.cos(a1)*ri)} ${iF(by-Math.sin(a1)*ri)}`}
  let sr='';for(let k=1;k<6;k++){const a=Math.PI*k/6;sr+=`M${iF(cx-Math.cos(a)*r0*.5)} ${iF(by-Math.sin(a)*r0*.5)}L${iF(cx-Math.cos(a)*r0*.74)} ${iF(by-Math.sin(a)*r0*.74)}`}
  const o2=o+3.2*s,iy2=ay+o2/ux,tb2=(by-ay-ux*o2)/uy,ix2=ux*tb2-uy*o2;
  return `<defs><clipPath id="${id}"><path d="${tri}"/></clipPath></defs>
    <path class="ig" d="${tri}"/>
    <g clip-path="url(#${id})"><path class="il" d="${ray}"/><path class="il h" d="${fine}"/></g>
    <path class="ib" d="M${iF(cx-r0)} ${iF(by)}A${iF(r0)} ${iF(r0)} 0 0 1 ${iF(cx+r0)} ${iF(by)}Z"/>
    <path class="il" d="${sun}"/><path class="il h" d="${pet}${sr}"/>
    <path class="il h" d="M${iF(cx)} ${iF(iy2)}L${iF(cx+ix2)} ${iF(by)}M${iF(cx)} ${iF(iy2)}L${iF(cx-ix2)} ${iF(by)}"/>
    <path class="il" d="${tri}"/>
    <path class="il" d="${roof}"/><path class="il h" d="${hatch}"/>
    ${boards}<path class="il dot" d="${dots}"/><path class="ip" d="${pend}"/>`}

/* the tie-beam under a gable: four rules with a kerawang band of lozenges, and a fringe of pendants under it */
function iBeam(x0,x1,y,s){let dia='',pd='';for(let x=x0+6*s;x<x1;x+=12*s)dia+=`M${iF(x-4.5*s)} ${iF(y+7*s)}L${iF(x)} ${iF(y+3.6*s)}L${iF(x+4.5*s)} ${iF(y+7*s)}L${iF(x)} ${iF(y+10.4*s)}Z`;
  let dt='';for(let x=x0+12*s;x<x1;x+=12*s)dt+=`M${iF(x)} ${iF(y+7*s)}h.01`;
  let k=0;for(let x=x0+5*s;x<x1;x+=10*s)pd+=iPend(x,y+14*s,s*(k++%2?.72:1));
  return `<path class="ib" d="M${x0} ${iF(y)}H${x1}V${iF(y+14*s)}H${x0}Z"/><path class="il" d="M${x0} ${iF(y)}H${x1}M${x0} ${iF(y+14*s)}H${x1}"/>
    <path class="il h" d="M${x0} ${iF(y+2.4*s)}H${x1}M${x0} ${iF(y+11.6*s)}H${x1}${dia}"/><path class="il dot" d="${dt}"/><path class="ip" d="${pd}"/>`}

/* tebar layar: the gable end that crowns the card */
const iLayar=()=>`<svg class="ist-art ist-gab" viewBox="0 -10 400 286" preserveAspectRatio="xMidYMin meet" aria-hidden="true">
  ${iGable(200,42,238,196,1,19)}${iBeam(-4,404,238,1)}</svg>`;

/* balai: the lintel of the throne hall, a half-sun carved over a kerawang beam hung with pendants; the columns and the
   balustrade are drawn in CSS so they stretch with the card */
function iBalai(){let ray='',pet='',sr='';const cx=200,by=0;
  for(let k=0;k<23;k++){const a=Math.PI*(k+.5)/23;ray+=`M${iF(cx-Math.cos(a)*42)} ${iF(by-Math.sin(a)*42)}L${iF(cx-Math.cos(a)*(k%2?50:56))} ${iF(by-Math.sin(a)*(k%2?50:56))}`}
  for(let k=0;k<11;k++){const a0=Math.PI*k/11,a1=Math.PI*(k+1)/11,am=(a0+a1)/2;pet+=`M${iF(cx-Math.cos(a0)*30)} ${iF(by-Math.sin(a0)*30)}Q${iF(cx-Math.cos(am)*40)} ${iF(by-Math.sin(am)*40)} ${iF(cx-Math.cos(a1)*30)} ${iF(by-Math.sin(a1)*30)}`}
  for(let k=1;k<8;k++){const a=Math.PI*k/8;sr+=`M${iF(cx-Math.cos(a)*14)} ${iF(by-Math.sin(a)*14)}L${iF(cx-Math.cos(a)*26)} ${iF(by-Math.sin(a)*26)}`}
  const arc=r=>`M${cx-r} ${by}A${r} ${r} 0 0 1 ${cx+r} ${by}`;
  // the long carved board either side of the sun: a running scroll of lozenges between rules
  let run='';for(let x=10;x<150;x+=14){run+=`M${x} -9L${x+7} -14L${x+14} -9L${x+7} -4Z`;run+=`M${400-x} -9L${393-x} -14L${386-x} -9L${393-x} -4Z`}
  return `<svg class="ist-art ist-bal" viewBox="0 -62 400 112" preserveAspectRatio="xMidYMin meet" aria-hidden="true">
    <path class="ib" d="${arc(42)}Z"/><path class="il" d="${arc(42)}${arc(30)}${arc(14)}"/><path class="il h" d="${ray}${pet}${sr}${arc(46)}"/>
    <path class="il" d="M0 -18H${cx-48}M${cx+48} -18H400M0 0H400"/><path class="il h" d="M0 -15H${cx-46}M${cx+46} -15H400M0 -3H${cx-44}M${cx+44} -3H400${run}"/>
    ${iBeam(-4,404,0,1.1)}</svg>`}
/* serambi: the palace front, on stilts, with its long roof, porch gable and tiered tower */
function iIstana(){const W=400,G=242;let pil='',plinth='';
  for(let x=34;x<=366;x+=20.75){if(x>182&&x<218)continue;pil+=`M${iF(x-1.3)} 206V${G}M${iF(x+1.3)} 206V${G}`;plinth+=`M${iF(x-3.2)} ${G-5}H${iF(x+3.2)}V${G}H${iF(x-3.2)}Z`}
  let steps='';for(let i=1;i<7;i++){const y=G-i*5.6,k=i*1.6;steps+=`M${iF(180+k)} ${iF(y)}H${iF(220-k)}`}
  let win='';const wx=[48,80,112,144,234,266,298,330];
  wx.forEach(x=>{let bars='';for(let b=x+2.5;b<x+22;b+=2.5)bars+=`M${iF(b)} 164V170`;
    win+=`<path class="ib" d="M${x} 162H${x+22}V194H${x}Z"/><path class="il" d="M${x} 162H${x+22}V194H${x}Z"/><path class="il h" d="M${x} 170H${x+22}M${x+11} 170V194M${x} 184H${x+22}${bars}M${x+3} 187L${x+8} 191M${x+8} 187L${x+3} 191M${x+14} 187L${x+19} 191M${x+19} 187L${x+14} 191"/>`});
  let tile='';for(let y=114;y<160;y+=4.4)tile+=`M0 ${iF(y)}H${W}`;
  let tile2='';for(let y=30;y<46;y+=3.6)tile2+=`M150 ${iF(y)}H250`;
  let pd='';for(let x=20;x<=380;x+=9){if(x>138&&x<262)continue;pd+=iPend(x,160.5,.62)}
  let pd2='';for(let x=171;x<=229;x+=7.2)pd2+=iPend(x,46.5,.45);
  let bal='';for(let x=40;x<362;x+=4.4){if(x>176&&x<224)continue;bal+=`M${iF(x)} 198V204`}
  const fin=(x,y)=>`<path class="il" d="M${x} ${y}V${y-12}"/><path class="ib" d="M${x} ${y-12}C${x+3} ${y-15} ${x+3} ${y-20} ${x} ${y-26}C${x-3} ${y-20} ${x-3} ${y-15} ${x} ${y-12}Z"/><path class="il" d="M${x} ${y-12}C${x+3} ${y-15} ${x+3} ${y-20} ${x} ${y-26}C${x-3} ${y-20} ${x-3} ${y-15} ${x} ${y-12}Z"/>`;
  return `<svg class="ist-art ist-ist" viewBox="0 -6 ${W} 256" aria-hidden="true"><defs><clipPath id="istr${++iN}"><path d="M12 160L72 112H328L388 160Z"/></clipPath><clipPath id="istt${iN}"><path d="M158 46L178 30H222L242 46Z"/></clipPath></defs>
    <path class="il" d="M0 ${G}H${W}"/><path class="il h" d="M0 ${G+3.5}H${W}"/>
    <path class="il" d="${pil}"/><path class="ib" d="${plinth}"/><path class="il h" d="${plinth}"/>
    <path class="ib" d="M180 ${G}L190 206H210L220 ${G}Z"/><path class="il" d="M180 ${G}L190 206M220 ${G}L210 206"/><path class="il h" d="${steps}"/>
    <path class="ib" d="M30 196H370V206H30Z"/><path class="il" d="M30 196H370V206H30Z"/><path class="il h" d="M30 199H370${bal}"/>
    <path class="ib" d="M38 158H362V196H38Z"/><path class="il" d="M38 158H362V196H38Z"/>${win}
    <path class="ib" d="M184 196V168H216V196Z"/><path class="il" d="M184 196V168H216V196ZM200 168V196"/><path class="il h" d="M187 171H197V193H187ZM203 171H213V193H203Z"/>
    <path class="ib" d="M12 160L72 112H328L388 160Z"/><path class="il h" d="${tile}" clip-path="url(#istr${iN})"/><path class="il" d="M12 160L72 112H328L388 160ZM8 163.5H392"/>
    ${fin(72,112)}${fin(328,112)}
    <path class="ib" d="M170 112V46H230V112Z"/><path class="il" d="M170 112V46H230V112Z"/><path class="il h" d="M178 56H192V74H178ZM208 56H222V74H208ZM185 56V74M215 56V74"/>
    <path class="ib" d="M158 46L178 30H222L242 46Z"/><path class="il h" d="${tile2}" clip-path="url(#istt${iN})"/><path class="il" d="M158 46L178 30H222L242 46Z"/><path class="ip" d="${pd2}"/>
    ${iGable(200,4,30,26,.34,9)}
    ${iGable(200,76,160,66,.62,13,20)}
    <path class="ip" d="${pd}"/></svg>`}

/* small marks as masks: the eave fringe strip, a little gable for headings, the rule between names and date */
const iStrip=K.uri(`<svg ${NS} viewBox="0 0 12 16"><path d="M0 1H12" stroke="#000" stroke-width="1"/><path d="${iPend(6,1.5,1.2)}" fill="#000" fill-opacity=".25" stroke="#000" stroke-width=".7"/></svg>`);
const iMini=K.uri(`<svg ${NS} viewBox="-30 -26 60 40"><g fill="none" stroke="#000" stroke-linecap="round"><path d="M-25 12L5 -20M25 12L-5 -20" stroke-width="2.2"/><path d="M-19 12L0 -8 19 12Z" stroke-width="1"/>
  <path d="M0 12L-11 4M0 12L-5 0M0 12V-2M0 12L5 0M0 12L11 4" stroke-width=".7"/><path d="M-27 12H27" stroke-width="1.2"/></g></svg>`);
const iRule=K.uri(`<svg ${NS} viewBox="0 0 160 18"><g fill="none" stroke="#000" stroke-linecap="round"><path d="M0 9H60M100 9H160" stroke-width=".8"/><path d="M60 9L64 5.5 68 9 64 12.5ZM92 9L96 5.5 100 9 96 12.5Z" stroke-width=".8"/>
  <path d="M71 16L86 1M89 16L74 1" stroke-width="1.6"/></g><circle cx="80" cy="9" r="1.4"/></svg>`);

const iCap=K.uri(`<svg ${NS} viewBox="0 0 44 34"><g fill="none" stroke="#000" stroke-linejoin="round"><path d="M1 1H43V5.5H1Z" stroke-width="1.1"/><path d="M4 3.2H40" stroke-width=".5"/>
  <path d="M6 5.5L10 9H34L38 5.5" stroke-width=".8"/><path d="M10 15Q11.5 7 13 15M13 15Q14.5 7 16 15M16 15Q17.5 7 19 15M19 15Q20.5 7 22 15M22 15Q23.5 7 25 15M25 15Q26.5 7 28 15M28 15Q29.5 7 31 15M31 15Q32.5 7 34 15" stroke-width=".55"/><path d="M9 15H35" stroke-width=".9"/>
  <path d="M10 18H34M10.5 21H33.5M11 24H33" stroke-width=".8"/><path d="M10 24V34M34 24V34" stroke-width="1"/></g>
  <path d="M5 6.5v2M3.4 8.5Q5 7.6 6.6 8.5Q6 11.5 5 13Q4 11.5 3.4 8.5ZM39 6.5v2M37.4 8.5Q39 7.6 40.6 8.5Q40 11.5 39 13Q38 11.5 37.4 8.5Z" fill="#000" fill-opacity=".3" stroke="#000" stroke-width=".5"/></svg>`);
const iBalus=K.uri(`<svg ${NS} viewBox="0 0 16 46"><g fill="none" stroke="#000" stroke-linejoin="round"><path d="M0 1H16M0 42H16" stroke-width="1"/><path d="M0 4H16M0 45H16" stroke-width=".6"/>
  <path d="M8 4V8M8 34V38M6 8H10L9 11C13 16 13 26 9.5 31L10.5 34H5.5L6.5 31C3 26 3 16 7 11Z M6 38H10V42H6Z" stroke-width=".7"/><path d="M5.6 20H10.4" stroke-width=".5"/></g></svg>`);
const iBand=c=>svgUriSq(`<svg ${NS} width="24" height="22" viewBox="0 0 24 22"><g fill="none" stroke="${c.ln}" stroke-width=".7"><path d="M0 1.5H24M0 4H24M0 18H24M0 20.5H24"/><path d="M12 6L18 11 12 16 6 11Z"/><path d="M0 11L4 7.5V14.5ZM24 11L20 7.5V14.5Z"/></g><circle cx="12" cy="11" r="1.2" fill="${c.ln}"/></svg>`);
const iV=c=>`--iln:${c.ln};--inm:${c.nm};--ilab:${c.lab};--ifill:color-mix(in srgb,${c.ln} ${iDark(c)?9:7}%,${c.ground});--pbl:${iDark(c)?'multiply':'soft-light'};--ibf:${iDark(c)?c.ground:`color-mix(in srgb,${c.ln} 6%,${c.ground})`};--istrip:${iStrip};--imini:${iMini};--irule:${iRule};--icap:${iCap};--iband:${iBand(c)};--ibalus:${iBalus}`;
const iFrame=lay=>lay==='layar'?'<i class="ist-post"></i>':lay==='balai'?'<i class="ist-col l"></i><i class="ist-col r"></i><i class="ist-balus"></i>':'<i class="ist-fr thin"></i>';
const iArt=lay=>lay==='layar'?iLayar():lay==='balai'?iBalai():iIstana();
// Cinzel capitals run wide: size the names so the longer one keeps to one line
const iNs=(n1,n2)=>iF(Math.min(9.4,74/(Math.max(String(n1).length,String(n2).length,6)*.8)));
const iTxt=(o,L,n1,n2,tagN,rv)=>{const r=(c,d)=>rv?` class="${c} reveal${d?' '+d:''}"`:` class="${c}"`;
  return `<p${r('ist-ev')}>${ev(o,L)}</p>
  <${tagN}${r('ist-names','d1')} style="--ins:${iNs(n1,n2)}cqi"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tagN}>
  <i${r('ist-rule','d1')}></i>
  <p${r('ist-date','d2')}>${esc(fmtDate(o.date,o.lang))}</p>${o.venue?`<p${r('ist-ven','d2')}>${esc(o.venue)}</p>`:''}`};

FAMILY({key:'istana',name:'Istana',meaning:'Malay royal palace',
  blurb:'The Malay palace in fine line: a carved gable, a bay of the throne hall, or the palace front.',
  fonts:{d:"'Cinzel', serif",s:"'Cinzel', serif",b:"'Cormorant Garamond', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',tm=timeRange(o.start,o.end,o.lang),lay=iLay(th);
    return `<section class="page pg-istana ist-${lay}" style="${iV(th.c)}">
      <div class="ist-fold">${iFrame(lay)}${lay!=='serambi'?iArt(lay):''}
        <div class="ist-front">${iTxt(o,L,n1,n2,'h1',1)}</div>
        ${lay==='serambi'?`<div class="ist-foot-art reveal d2">${iArt(lay)}</div>`:''}</div>
      <div class="ist-more">
        ${o.bismillah?'<p class="ist-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <i class="ist-mini"></i>
        ${o.hijri?`<p class="ist-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="ist-tm">${tm}</p>`:''}
        <a class="ist-btn" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=iLay(th);
    return `<div class="cover cv-istana ist-${lay}" style="${iV(th.c)}">${iFrame(lay)}${iArt(lay)}
      <div class="ist-txt">${iTxt(o,L,n1,n2,'p',0)}</div>
      <div class="ist-foot">${guest?`<p class="ist-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="ist-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+iV(th.c);const sc=$('.scroller',el),pg=$('.pg-istana',el);
    const ph=$('.couple-ph.front',el),more=$('.ist-more',el);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // same keys as before so published cards keep working; lay = which drawing builds the card
  themes:[
    {k:'kuning',n:'Kuning Diraja',desc:'Royal yellow paper, the carved gable in green ink',c:{show:1,lay:'layar',ground:'#f1d27a',sheet:'#fffaea',ink:'#1f2a20',accent:'#14432f',gold:'#94782e',pagefg:'#18311f',ln:'#1a4630',nm:'#10392a',lab:'#3c5636'}},
    {k:'biru',n:'Biru',desc:'Royal blue, the throne-hall bay in gold',c:{show:1,lay:'balai',ground:'#15275c',sheet:'#fbf7ea',ink:'#1c2440',accent:'#1d3474',gold:'#b8954a',pagefg:'#eef0f6',ln:'#d7b562',nm:'#f2d98e',lab:'#d6bd82'}},
    {k:'marun',n:'Marun',desc:'Maroon, the carved gable in gold',c:{show:1,lay:'layar',ground:'#4c111a',sheet:'#fbf3e4',ink:'#2e1c19',accent:'#6e1824',gold:'#b38b3e',pagefg:'#f6e8d6',ln:'#d6b05e',nm:'#f3dca2',lab:'#dbb879'}},
    {k:'hitam',n:'Hitam',desc:'Black, the palace front in gold',c:{show:1,lay:'serambi',ground:'#131211',sheet:'#f8f2e4',ink:'#24201b',accent:'#5a3e14',gold:'#b8954e',pagefg:'#efe7d6',ln:'#cfa95c',nm:'#ecd49a',lab:'#cdb27a'}},
    {k:'emas',n:'Emas',desc:'Gold-cream paper, the throne-hall bay in bronze ink',c:{show:1,lay:'balai',ground:'#f3ead2',sheet:'#fffcf3',ink:'#3a2c18',accent:'#6a4a12',gold:'#a3802f',pagefg:'#3a2c18',ln:'#7f5f1e',nm:'#5e400c',lab:'#76603a'}},
    {k:'ungu',n:'Ungu',desc:'Purple, the throne-hall bay in gold',c:{lay:'balai',ground:'#2b1540',sheet:'#fbf5ea',ink:'#2a1b33',accent:'#4a2468',gold:'#b8954a',pagefg:'#f1eaf3',ln:'#d6b15c',nm:'#f0d79a',lab:'#d4b97c'}},
    {k:'hijau',n:'Hijau',desc:'Deep green, the palace front in yellow-gold',c:{lay:'serambi',ground:'#123a2a',sheet:'#fbf6e6',ink:'#1f2a20',accent:'#14432f',gold:'#a8873a',pagefg:'#eef0e2',ln:'#d8b85e',nm:'#f4dc8e',lab:'#d9c07a'}},
    {k:'gading',n:'Gading',desc:'Ivory paper, the palace front in maroon ink',c:{show:1,lay:'serambi',ground:'#f2e9d4',sheet:'#fffcf2',ink:'#33201c',accent:'#6a1622',gold:'#a5823a',pagefg:'#33201c',ln:'#6e1a26',nm:'#5e1420',lab:'#7a4a3a'}},
  ]});
