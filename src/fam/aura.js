/* aura: a split-fountain letterpress card. Two or three inks sit side by side in the press's ink fountain and blend
   on the rollers, so everything printed on the sheet shades from one ink into the next across its width: the solid
   block with the date knocked out of it, the names, even the hairlines. Heavy cotton stock, deep impression, the
   gradient carried onto the painted edge, and a flood-printed reply card lying beneath it. The dark colourways swap
   the inks for an iridescent foil on black stock. The guest's name is printed on a small place card that holds the
   open button. Type: Gloock (a sharp, high-contrast display serif) with Archivo caps.
   Cover: tap "Buka Jemputan" and the card and the reply card slide up off the board.
   Page: the card laid flat, names first, the date block below. Skin: cotton cards with a painted top edge. */
needFont('Gloock');needFont('Archivo:wght@400;500;600');
const AU_GRAIN=K.uri(`<svg ${NS} viewBox="0 0 180 180"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .7 -.25"/></filter><rect width="180" height="180" filter="url(#n)"/></svg>`);
const auD=o=>{const d=String(o.date||'').split('-');return d.length===3?d:null};
const auDay=o=>{if(!o.date)return'';const d=new Date(o.date+'T00:00:00');return isNaN(d)?'':DAYS[o.lang][d.getDay()]};
const auVars=c=>`--i1:${c.i1};--i2:${c.i2};--i3:${c.i3};--auk:${c.k};--aupp:${c.sheet};--aubl:${c.bl};--autb:${c.tb};--auto:${c.to};--augrain:${AU_GRAIN}`;
// the ink layer: the blend across the roller, its streaks and the salt of a solid letterpress fill
const auInk=`<i class="aur-ink" aria-hidden="true"></i><i class="aur-tooth" aria-hidden="true"></i>`;
const auNames=(o,cls,tag='p')=>{const [n1,n2]=coverNames(o);return `<${tag} class="${cls}"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tag}>`};
FAMILY({key:'aura',name:'Aura',meaning:'Split-fountain print',
  blurb:'A heavy cotton card printed letterpress with a split fountain, two inks blending across the sheet, the date knocked out of a solid block and a flood-printed reply card beneath. The card slides up off the board.',
  fonts:{d:"'Archivo', sans-serif",s:"'Gloock', serif",b:"'Archivo', sans-serif"},ms:1250,
  page(o,th,L){const en=o.lang==='en',d=auD(o),t=[fmtTime(o.start,o.lang),fmtTime(o.end,o.lang)].filter(Boolean).join(' – ');
    return `<section class="page pg-aura${th.c.dk?' aur-dk':''}" style="${auVars(th.c)}">
      <div class="aur-sheet reveal">
        <p class="aur-k kicker">${ev(o,L)}</p>
        ${auNames(o,'aur-names','h1')}
        ${d?`<div class="aur-pblock"><b>${d[2]}<i>·</i>${d[1]}</b><span>${esc(auDay(o))}<br>${d[0]}</span></div>`:''}
        <dl class="aur-list">
          <div><dt>${en?'Date':'Tarikh'}</dt><dd>${esc(fmtDate(o.date,o.lang))}${o.hijri?`<small>${esc(o.hijri)}</small>`:''}</dd></div>
          ${t?`<div><dt>${en?'Time':'Masa'}</dt><dd>${esc(t)}</dd></div>`:''}
          ${o.venue?`<div><dt>${en?'Venue':'Tempat'}</dt><dd>${esc(o.venue)}</dd></div>`:''}
        </dl>
        <a class="aur-go" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a>
        ${auInk}
      </div></section>`},
  cover(o,th,L,guest,tag,attr){const en=o.lang==='en',d=auD(o);
    return `<div class="cover cv-aura${th.c.dk?' aur-dk':''}" style="${auVars(th.c)}">
      <i class="aur-back" aria-hidden="true"><i class="aur-ink"></i></i>
      <div class="aur-stock"><i class="aur-edge" aria-hidden="true"></i>
        <div class="aur-card">
          ${d?`<div class="aur-block" aria-hidden="true"><b>${d[2]}<i>·</i>${d[1]}</b><span><em>${esc(auDay(o))}</em><em>${d[0]}</em></span></div>`:''}
          <div class="aur-txt"><p class="aur-k">${ev(o,L)}</p>${auNames(o,'aur-n')}
            <p class="aur-date">${esc(fmtDate(o.date,o.lang))}</p>${o.venue?`<p class="aur-v">${esc(o.venue)}</p>`:''}</div>
          ${auInk}
        </div></div>
      <div class="aur-tag">${guest?`<p class="aur-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}
        <${tag} class="aur-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div>
    </div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+auVars(th.c);if(th.c.dk)el.classList.add('aur-dark');const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // light: dark inks on cotton (k = black content, lightened into the ink); dark: iridescent foil on black stock (k = white, multiplied)
  themes:[
    {k:'lilac',n:'Lilac Senja',desc:'Rose into violet ink on cotton',c:{ground:'#cfc4d8',sheet:'#f6f1ea',ink:'#2c2536',accent:'#45388f',gold:'#b8405f',pagefg:'#2a2433',i1:'#b8405f',i2:'#8a3d96',i3:'#45388f',k:'#000',bl:'lighten',tb:'multiply',to:'.32'}},
    {k:'pudina',n:'Pudina',desc:'Jade into teal ink on cotton',c:{ground:'#c6dbd3',sheet:'#f3f2ec',ink:'#1d2b2a',accent:'#2b437f',gold:'#187460',pagefg:'#1d2b2a',i1:'#187460',i2:'#1f6685',i3:'#2b437f',k:'#000',bl:'lighten',tb:'multiply',to:'.32'}},
    {k:'mawar',n:'Mawar Tembaga',desc:'Copper into rose ink on cream',c:{ground:'#e3cbc2',sheet:'#f7f0e7',ink:'#36221f',accent:'#5e2440',gold:'#9c5a22',pagefg:'#36221f',i1:'#9c5a22',i2:'#a8385a',i3:'#5e2440',k:'#000',bl:'lighten',tb:'multiply',to:'.32'}},
    {k:'biru',n:'Biru Malam',desc:'Pearl foil on navy stock',c:{ground:'#0d1526',sheet:'#16223b',ink:'#e8eefa',accent:'#d6e2f8',gold:'#a9dbe8',pagefg:'#e4eaf6',dk:1,i1:'#a9dbe8',i2:'#c3cdf5',i3:'#dcc6f0',k:'#fff',bl:'multiply',tb:'soft-light',to:'.5'}},
    {k:'sage',n:'Sage',desc:'Leaf into pine ink on cotton',c:{ground:'#d2d8c2',sheet:'#f4f2e8',ink:'#232a20',accent:'#2f4a45',gold:'#4c6a2f',pagefg:'#232a20',i1:'#4c6a2f',i2:'#2e6650',i3:'#2f4a45',k:'#000',bl:'lighten',tb:'multiply',to:'.32'}},
    {k:'koral',n:'Koral',desc:'Vermilion into magenta ink on cream',c:{ground:'#efcfc2',sheet:'#f8f1e9',ink:'#36211d',accent:'#7a2a63',gold:'#b23c24',pagefg:'#36211d',i1:'#b23c24',i2:'#b42d5f',i3:'#7a2a63',k:'#000',bl:'lighten',tb:'multiply',to:'.32'}},
    {k:'malam',n:'Malam Pelangi',desc:'Iridescent foil on black stock',c:{ground:'#0c0b11',sheet:'#1a1822',ink:'#efeaf4',accent:'#f0d4e2',gold:'#f0b8cf',pagefg:'#ece8f2',dk:1,i1:'#f0b8cf',i2:'#bac3f2',i3:'#a6e2cd',k:'#fff',bl:'multiply',tb:'soft-light',to:'.5'}},
    {k:'mono',n:'Mono',desc:'Warm grey into black ink on white',c:{ground:'#d6d4cf',sheet:'#f5f4f0',ink:'#1a1a1a',accent:'#141414',gold:'#5e5a55',pagefg:'#1a1a1a',i1:'#5e5a55',i2:'#2a2a2a',i3:'#111111',k:'#000',bl:'lighten',tb:'multiply',to:'.3'}},
  ]});
