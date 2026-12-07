
/* ================= after all families: refresh lookups, load extra fonts, QA hook ================= */
/* the newest stationery designs lead the gallery and the family lists */
(()=>{const FIRST=['melur','kompang','muqarnas','ufuk','rotan','cap','kerawang','manggar','astrolab','mozek','kantan','sayong','limar','tanjak','khatam','bayang','bugenvil','kelip','saji','perahu','ebru','aura','diorama','pamor','rampai','bungaemas','awan','fasad','guntingan','embun','lili','satin','renda2','lanskap','lengkung','tulle','timbul','tasik','akad','kubah','tezhip','qandil','sutera','orkid','tirai','rococo','kastil','dongeng','liar','konservatori','pergola','ladang','angsa','kilau','cermin','kalkir','monoline','debos','mawarhitam','lilin','anggur','rimba','baroque','tropika','pulau','tembikar','hibiskus','pisang','warkah','kolam','lukisan'].filter(k=>FAMILIES[k]);const rank=k=>{const i=FIRST.indexOf(k);return i<0?FIRST.length:i};
  THEMES.sort((a,b)=>rank(a.fam)-rank(b.fam));
  const all=Object.entries(FAMILIES);all.forEach(([k])=>delete FAMILIES[k]);
  [...all.filter(([k])=>FIRST.includes(k)).sort((a,b)=>rank(a[0])-rank(b[0])),...all.filter(([k])=>!FIRST.includes(k))].forEach(([k,v])=>{FAMILIES[k]=v})})();
THEMES.forEach(t=>{THEME[t.id]=t});
/* the gallery cut to six families (2026-12-07, owner's call: the rest read as generated volume, not curation).
   Every other family's code stays: THEME still holds every id, so a card or draft on a hidden design still renders and checks out,
   but THEMES (the gallery, the editor's design list, the counts) only offers these six, and within them only the colourways
   marked show:1 (each family's variants, light and dark) when the family marks any. */
(()=>{const KEEP=['kompang','limar','bungatelur','kaligrafi','tipografi','debos'];
  const marks=new Set(THEMES.filter(t=>KEEP.includes(t.fam)&&t.c&&t.c.show).map(t=>t.fam));
  for(let i=THEMES.length;i--;){const t=THEMES[i];if(!KEEP.includes(t.fam)||(marks.has(t.fam)&&!(t.c&&t.c.show)))THEMES.splice(i,1)}
  THEMES.sort((a,b)=>KEEP.indexOf(a.fam)-KEEP.indexOf(b.fam));
  const all=Object.entries(FAMILIES);all.forEach(([k])=>delete FAMILIES[k]);
  [...all.filter(([k])=>KEEP.includes(k)).sort((a,b)=>KEEP.indexOf(a[0])-KEEP.indexOf(b[0])),...all.filter(([k])=>!KEEP.includes(k))].forEach(([k,v])=>{FAMILIES[k]=v})})();
if(FAM_FONTS.size){const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?'+[...FAM_FONTS].map(f=>'family='+f).join('&')+'&display=swap';document.head.appendChild(l)}
/* live counts in the marketing copy */
(()=>{const fams=new Set(THEMES.map(t=>t.fam)).size;const W=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],T10=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
  const word=n=>n===100?'one hundred':n<20?W[n]:T10[Math.floor(n/10)]+(n%10?'-'+W[n%10]:'');
  const put=()=>{$$('[data-count="designs"]').forEach(e=>e.textContent=THEMES.length);$$('[data-count="fams-word"]').forEach(e=>e.textContent=word(fams));$$('[data-count="Fams-word"]').forEach(e=>{const w=word(fams);e.textContent=w[0].toUpperCase()+w.slice(1)})};
  document.readyState==='loading'?addEventListener('DOMContentLoaded',put):put()})();
/* ?qa=<template id>&at=cover|open|<section> shows one card full screen, for screenshots */
(()=>{const q=new URLSearchParams(location.search),id=q.get('qa');if(!id)return;
  const at=q.get('at')||'cover';
  const st=document.createElement('style');st.textContent='#inv-root .inv-overlay{right:auto!important;width:390px!important;max-width:390px!important}';document.head.appendChild(st);
  addEventListener('DOMContentLoaded',()=>setTimeout(async()=>{
    openInvite({...SAMPLE,template:id,x_gallery:false,nameFont:q.get('nf')||'',coverShow:q.get('cs')||'',coverPos:q.get('cp')||'',monoSize:q.get('ms')||'',monoRing:q.get('mr')||'',monoFont:q.get('mf')||'',monoImg:q.get('mi')||'',nameOrder:q.get('no')||'',side:q.get('no')?'couple':SAMPLE.side,x_lang:q.get('xl')==='1'},{guest:'Pak Long Hashim',autoplay:false,closeLabel:'←'});
    if(at==='cover')return;
    await new Promise(r=>setTimeout(r,300));document.querySelector('#inv-root [data-open]')?.click();
    const inv=document.querySelector('#inv-root .inv');
    await new Promise(r=>setTimeout(r,(FAM2[THEME[id]?.fam]?.ms||1200)+1400));
    inv.querySelectorAll('.reveal').forEach(e=>{e.style.animation='none';e.style.opacity=1});
    if(at!=='open'){const sc=inv.querySelector('.scroller'),s=inv.querySelector(`[data-s="${at}"]`);if(sc&&s){sc.style.scrollBehavior='auto';sc.scrollTop=s.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop-8}}
  },400));
})();
