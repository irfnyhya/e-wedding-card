/* bauhaus (round 13): the card is a Bauhaus poster printed edge to edge in three inks and black on cotton stock.
   Geometric forms on a strict grid, the type in Jost (the Futura cut) set lowercase and asymmetric, as Bayer and the
   Dessau print shop did. Three compositions (th.c.lay), each in light and dark stock:
     bentuk  shapes: a great disc bleeding off the top right, a black bar carrying the event title, a square and a
             half disc standing on it; the names flush left below the bar, the date run down the right edge;
     jubin   tiles: the head of the poster a 4 x 4 grid of square tiles, each one geometric figure (quarter discs, half discs,
             circles, triangles), two tiles carrying the day and month; the names flush left under the grid;
     tegak   upright: a vertical rule splits the sheet; the names run up the left column, read from the foot; the right column
             holds a stack of forms, the date set large and the details.
   Cover: tap "buka jemputan"; the forms leave the sheet along their own axes and the poster fades (1.35 s).
   Page: the same poster as the first screen, the forms set back in; then a numbered spec list and links.
   Skin: cotton sheets under a heavy black rule with an ink block, each heading under a small coloured form (circle, square,
   triangle in turn) in lowercase Jost. */
needFont('Jost:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400');
const bhP=n=>String(n).padStart(2,'0');
const bhLay=th=>th.c.lay||'bentuk';
const bhD=o=>{const m=String(o.date||'').match(/^(\d{4})-(\d{2})-(\d{2})/),lg=o.lang==='en'?'en':'ms';if(!m)return null;
  const d=new Date(+m[1],m[2]-1,+m[3]);return {dd:m[3],mm:m[2],yy:m[1],day:d.getDate(),mon:MONTHS[lg][d.getMonth()],wd:DAYS[lg][d.getDay()]}};
// set width (em) of a name in Jost 600, lowercase
const bhEm=t=>[...String(t).toLowerCase()].reduce((w,c)=>w+(c===' '?.26:/[mw]/.test(c)?.86:/[ijlft.,']/.test(c)?.3:.56),0);
// u: cqw for the upright names (in vertical writing cqi would follow the card's height)
const bhSz=(o,max,budget,extra=0,min=6,u='cqi')=>{const [a,b]=coverNames(o);return Math.max(min,Math.min(max,budget/Math.max(2.4,bhEm(a),bhEm(b)+extra))).toFixed(1)+u};
const bhNames=(o,tagN,size)=>{const [n1,n2]=coverNames(o);return `<${tagN} class="bh-names" style="--nfs:${size};font-size:var(--nfs)"><span>${esc(n1)}</span><span><em>&amp;</em> ${esc(n2)}</span></${tagN}>`};

/* jubin: the 4 x 4 tiles: [tile ground, figure, figure colour, quarter turns]. figures: q quarter disc, h half disc,
   c disc, r ring, t triangle, s square; D and M carry the day and the month, E the event title */
const BH_TILES=[['a','q','s',0],['s','c','g',0],['k','h','y',2],['y','q','k',1],
  ['s','t','a',0],['g','q','s',3],['k','D'],['s','E'],
  ['k','c','a',0],['a','M'],['s','q','g',2],['g','h','s',0],
  ['y','s','k',0],['s','h','k',1],['a','t','s',2],['s','q','y',0]];
const BH_C={a:'var(--accent)',g:'var(--gold)',y:'var(--c3)',k:'var(--ink)',s:'var(--sheet)'};
const bhTiles=(o,d,evt)=>`<div class="bh-grid">${BH_TILES.map(([b,f,c,r],i)=>`<i class="bh-tl" style="--i:${i};background:${BH_C[b]}">${
  f==='E'?`<b class="bh-te">${evt}</b>`:f==='D'?`<b class="bh-tn">${d?d.dd:''}</b>`:f==='M'?`<b class="bh-tn">${d?d.mm:''}<small>${d?d.yy:''}</small></b>`:`<b class="bh-f bh-${f}" style="--f:${BH_C[c]};rotate:${r*90}deg"></b>`}</i>`).join('')}</div>`;

/* the poster: forms, then the wording, then the foot (the open control on the cover, links on the page) */
function bhPoster(o,L,lay,tagN,foot,rv){const en=o.lang==='en',d=bhD(o),tm=o.start?esc(fmtTime(o.start,o.lang)):'',evt=ev(o,L);
  const det=`<div class="bh-det"><p>${d?`${esc(d.wd)}<b>${d.day} ${esc(d.mon)} ${d.yy}</b>`:esc(fmtDate(o.date,o.lang))}</p><p>${tm}${o.venue?`<b>${esc(o.venue)}</b>`:''}</p></div>`;
  if(lay==='jubin')return `<i class="bh-paper"></i>${bhTiles(o,d,evt)}
    <div class="bh-txt${rv}">${bhNames(o,tagN,bhSz(o,17,86,.9))}${det}</div>${foot}`;
  if(lay==='tegak')return `<i class="bh-paper"></i><i class="bh-rule"></i>
    <div class="bh-totem" aria-hidden="true"><i class="bh-semi"></i><i class="bh-sq"><b></b></i><i class="bh-dot"></i><i class="bh-bar"></i></div>
    <div class="bh-txt${rv}">${bhNames(o,tagN,bhSz(o,24,140,.9,9,'cqw'))}</div>
    <div class="bh-side${rv}"><p class="bh-ev">${evt}</p>${d?`<p class="bh-big">${d.dd}<i>.</i>${d.mm}</p><p class="bh-sd">${esc(d.wd)}, ${d.day} ${esc(d.mon)} ${d.yy}</p>`:`<p class="bh-sd">${esc(fmtDate(o.date,o.lang))}</p>`}
      <p class="bh-sv">${tm?`${tm}<br>`:''}${o.venue?esc(o.venue):''}</p></div>${foot}`;
  return `<i class="bh-paper"></i><div class="bh-forms" aria-hidden="true"><i class="bh-ring"></i><i class="bh-disc"></i><i class="bh-dome"></i><i class="bh-sq"></i></div>
    <p class="bh-bar"><span>${evt}</span></p>${d?`<p class="bh-vd" aria-hidden="true">${d.dd} · ${d.mm} · ${d.yy}</p>`:''}
    <div class="bh-txt${rv}">${bhNames(o,tagN,bhSz(o,19,78,.9))}${det}</div>${foot}`}

FAMILY({key:'bauhaus',name:'Bauhaus',meaning:'Modernist poster',
  blurb:'A Bauhaus poster printed edge to edge: geometric forms in three inks and black, the names in lowercase Jost.',
  fonts:{d:"'Jost', sans-serif",s:"'Jost', sans-serif",b:"'Jost', sans-serif"},ms:1350,
  page(o,th,L){const en=o.lang==='en',lay=bhLay(th),tm=timeRange(o.start,o.end,o.lang);
    const links=`<nav class="bh-foot bh-links reveal d3"><a data-go="when" href="#"><i></i>${en?'details':'butiran'}</a>${o.x_rsvp?`<a data-go="rsvp" href="#"><i></i>rsvp</a>`:''}<a data-go="loc" href="#"><i></i>${en?'map':'lokasi'}</a></nav>`;
    const rows=[[en?'date':'tarikh',esc(fmtDate(o.date,o.lang)),o.hijri?esc(o.hijri):''],[en?'time':'masa',tm,''],[en?'venue':'tempat',o.venue?esc(o.venue):'',o.address?esc(o.address):'']].filter(r=>r[1]);
    return `<section class="page pg-bauhaus bh-${lay}${th.c.dark?' bh-dk':''}" style="--c3:${th.c.c3}">
      <div class="bh-fold">${bhPoster(o,L,lay,'h1',links,' reveal d1')}</div>
      <div class="bh-more">
        ${o.bismillah?'<p class="bh-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        ${o.hosts?`<p class="bh-host"><span>${en?'hosted by':'majlis anjuran'}</span>${esc(o.hosts)}</p>`:''}
        <ol class="bh-spec">${rows.map(([k,v,x],i)=>`<li><b class="bh-no">${bhP(i+1)}</b><span>${k}</span><p>${v}${x?`<small>${x}</small>`:''}</p></li>`).join('')}</ol>
      </div></section>`},
  cover(o,th,L,guest,tag,attr){const lay=bhLay(th);
    const foot=`<div class="bh-foot">${guest?`<p class="bh-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="bh-open" ${attr}><i></i>${o.lang==='en'?'open invitation':'buka jemputan'}</${tag}></div>`;
    return `<div class="cover cv-bauhaus bh-${lay}${th.c.dark?' bh-dk':''}" style="--c3:${th.c.c3}">${bhPoster(o,L,lay,'p',foot,'')}</div>`},
  skin(el,o,th,L){K.cards(el);el.classList.toggle('bh-dk',!!th.c.dark);el.style.setProperty('--c3',th.c.c3);const sc=$('.scroller',el),pg=$('.pg-bauhaus',el);
    const ph=$('.couple-ph.front',el),more=$('.bh-more',el);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('.sheet > .sec',el).forEach((s,i)=>{const h=$('h2',s);if(h)h.insertAdjacentHTML('afterbegin',`<b class="bh-mk bh-mk${i%3}" aria-hidden="true"></b>`)});
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const k=a.dataset.go;
      if(k==='loc'){$('[data-dock="loc"]',el)?.click();return}
      const s=$(`[data-s="${k}"]`,el)||$('[data-s="when"]',el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // same keys as before so published cards keep working; lay = which of the three compositions
  themes:[
    {k:'klasik',n:'Klasik',desc:'Cream stock, the great red disc and a black bar',c:{show:1,lay:'bentuk',ground:'#d9d1bf',sheet:'#f0e9da',ink:'#1b1a18',accent:'#c63d27',gold:'#1f4b8e',c3:'#e3a71f',pagefg:'#1b1a18'}},
    {k:'kertas',n:'Kertas',desc:'White stock, a grid of tiles in cobalt, red and yellow',c:{show:1,lay:'jubin',ground:'#d9d6cf',sheet:'#f5f2eb',ink:'#1a1a1a',accent:'#22509a',gold:'#c8402b',c3:'#e5ab20',pagefg:'#1a1a1a'}},
    {k:'terakota',n:'Terakota',desc:'Dark umber stock, upright names in terracotta and teal',c:{show:1,lay:'tegak',dark:1,ground:'#1d1511',sheet:'#2c201a',ink:'#efe4d0',accent:'#d0683b',gold:'#3f8a80',c3:'#e2aa40',pagefg:'#efe4d0'}},
    {k:'lumut',n:'Lumut',desc:'Linen stock, upright names in olive and rust',c:{show:1,lay:'tegak',ground:'#d8d1bf',sheet:'#f2ecdd',ink:'#23261f',accent:'#56652f',gold:'#a8462f',c3:'#d9a93c',pagefg:'#23261f'}},
    {k:'nila',n:'Nila',desc:'Navy stock, a grid of tiles in blue, orange and yellow',c:{show:1,lay:'jubin',dark:1,ground:'#0f1729',sheet:'#17223b',ink:'#efe8d8',accent:'#4a7fd0',gold:'#e0582f',c3:'#eebf43',pagefg:'#efe8d8'}},
    {k:'jambu',n:'Jambu',desc:'Blush stock, a rose disc and a navy square',c:{lay:'bentuk',ground:'#e6d3cb',sheet:'#f8efe8',ink:'#2a1f25',accent:'#c4506a',gold:'#2b4785',c3:'#e9a23a',pagefg:'#2a1f25'}},
    {k:'hitam',n:'Hitam',desc:'Black stock, a vermilion disc and an ivory bar',c:{show:1,lay:'bentuk',dark:1,ground:'#0b0b0a',sheet:'#161614',ink:'#ece5d6',accent:'#d6492f',gold:'#3f78cc',c3:'#e3b23a',pagefg:'#ece5d6'}},
    {k:'sage',n:'Sage',desc:'Pale sage stock, a grid of tiles in coral and pine',c:{lay:'jubin',ground:'#c9cfbf',sheet:'#eef0e6',ink:'#1e2a24',accent:'#cf6a3c',gold:'#2f5a4c',c3:'#e2bb55',pagefg:'#1e2a24'}},
  ]});
