/* ============================================================
   Noyau : thème, verre, navigation, sommaire, recherche, kit UI
   ============================================================ */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
const h = (tag, attrs={}, ...kids) => {
  const el = document.createElement(tag);
  for(const [k,v] of Object.entries(attrs||{})){
    if(v==null || v===false) continue;
    if(k==='class') el.className=v;
    else if(k==='html') el.innerHTML=v;
    else if(k==='style' && typeof v==='object') Object.assign(el.style, v);
    else if(k.startsWith('on') && typeof v==='function') el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v===true?'':v);
  }
  for(const k of kids.flat()){ if(k==null||k===false) continue; el.append(k.nodeType?k:document.createTextNode(k)); }
  return el;
};
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TAU = Math.PI*2;
const clamp = (v,a,b)=>Math.max(a,Math.min(b,v));

/* ---------- formats français ---------- */
function fmt(v, sig=3){
  if(v===0 || Object.is(v,-0)) return '0';
  if(!isFinite(v)) return v>0?'∞':'−∞';
  const a=Math.abs(v);
  let d = sig-1-Math.floor(Math.log10(a));
  d = clamp(d,0,6);
  let s = v.toLocaleString('fr-FR',{minimumFractionDigits:0, maximumFractionDigits:d});
  return s.replace('-', '−');
}
function fmtd(v, d=2){ // décimales fixes max
  if(!isFinite(v)) return v>0?'∞':'−∞';
  const s=(Math.abs(v)<1e-12?0:v).toLocaleString('fr-FR',{minimumFractionDigits:0, maximumFractionDigits:d});
  return s.replace('-', '−');
}
const PREF=[[1e9,'G'],[1e6,'M'],[1e3,'k'],[1,''],[1e-3,'m'],[1e-6,'µ'],[1e-9,'n'],[1e-12,'p'],[1e-15,'f']];
function si(v, unit='', sig=3){
  if(v===0) return '0 '+unit;
  if(!isFinite(v)) return '∞ '+unit;
  const a=Math.abs(v);
  for(const [m,pf] of PREF){ if(a>=m*0.99995) return fmt(v/m,sig)+' '+pf+unit; }
  return fmt(v/1e-15,sig)+' F'+unit;
}
/* nombres prêts pour TeX (virgule décimale, espace fine des milliers) */
function tn(v,d=2){ return fmtd(v,d).replace(/ | /g,'\\,'); }
function tns(v,sig=3){ return fmt(v,sig).replace(/ | /g,'\\,'); }
function tnp(v,d=2){ const s=tn(v,d); return v<0?`(${s})`:s; }
function tsci(v,sig=3){ // 1e-7 → « 100\times 10^{-9} »
  if(!v) return '0';
  const e=Math.floor(Math.log10(Math.abs(v))/3)*3;
  return e===0 ? tns(v,sig) : tns(v/10**e,sig)+'\\times 10^{'+e+'}';
}
function parseNum(s){ if(s==null) return NaN; s=String(s).trim().replace(/\s/g,'').replace(',', '.').replace('−','-'); return s===''?NaN:Number(s); }
function radStr(r){ // affiche un angle en multiples de π si "joli"
  const k=r/Math.PI;
  const fr=[[0,'0'],[1,'π'],[-1,'−π'],[.5,'π/2'],[-.5,'−π/2'],[1/3,'π/3'],[-1/3,'−π/3'],[2/3,'2π/3'],[-2/3,'−2π/3'],[.25,'π/4'],[-.25,'−π/4'],[.75,'3π/4'],[-.75,'−3π/4'],[1/6,'π/6'],[-1/6,'−π/6'],[5/6,'5π/6'],[-5/6,'−5π/6'],[1.5,'3π/2'],[2,'2π'],[4/3,'4π/3'],[5/3,'5π/3'],[7/6,'7π/6'],[11/6,'11π/6'],[5/4,'5π/4'],[7/4,'7π/4']];
  for(const [v,s] of fr) if(Math.abs(k-v)<1e-6) return s;
  return fmt(r,3);
}

/* ---------- thème ---------- */
const Theme = {
  listeners: [],
  get(){ return document.documentElement.dataset.theme || 'light'; },
  set(t, persist=true){
    document.documentElement.dataset.theme=t;
    if(persist){ try{ localStorage.setItem('ch4-theme', t); }catch(e){} }
    Pal.refresh(); this.listeners.forEach(f=>f(t));
    const b=$('#themeBtn'); if(b) b.setAttribute('aria-label', t==='dark'?'Passer en mode clair':'Passer en mode sombre');
  },
  toggle(){ this.set(this.get()==='dark'?'light':'dark'); },
  on(f){ this.listeners.push(f); }
};

/* palette lue depuis le CSS pour les canvas */
const Pal = {
  c:{},
  refresh(){
    const cs=getComputedStyle(document.documentElement);
    const g=n=>cs.getPropertyValue(n).trim();
    this.c={ text:g('--text'), text2:g('--text-2'), text3:g('--text-3'), line:g('--line'), surface:g('--surface'), surface2:g('--surface-2'), surface3:g('--surface-3'),
      blue:g('--blue'), red:g('--red'), green:g('--green'), orange:g('--orange'), purple:g('--purple'), teal:g('--teal'), pink:g('--pink'), indigo:g('--indigo'), gray:g('--gray'),
      blueF:g('--blue-f'), redF:g('--red-f'), greenF:g('--green-f'), orangeF:g('--orange-f'), purpleF:g('--purple-f'), tealF:g('--teal-f'),
      accent:g('--accent'), ch1:g('--ch1'), ch2:g('--ch2'), chm:g('--chm'), dark: this.isDark() };
  },
  isDark(){ return document.documentElement.dataset.theme==='dark'; }
};

/* ---------- reflets du verre qui suivent le pointeur ---------- */
function glassPointer(){
  document.addEventListener('pointermove', e=>{
    const el=e.target.closest && e.target.closest('.glass'); if(!el) return;
    const r=el.getBoundingClientRect();
    el.style.setProperty('--mx', ((e.clientX-r.left)/r.width*100).toFixed(1)+'%');
    el.style.setProperty('--my', ((e.clientY-r.top)/r.height*100).toFixed(1)+'%');
  }, {passive:true});
}

/* ---------- canvas ---------- */
const Canv = {
  all: new Set(),
  make(canvas, draw){
    const st={c:canvas, ctx:canvas.getContext('2d'), w:0, h:0, draw, visible:true};
    const resize=()=>{
      const r=canvas.getBoundingClientRect(); if(!r.width) return;
      const dpr=Math.min(window.devicePixelRatio||1, 2.5);
      canvas.width=Math.round(r.width*dpr); canvas.height=Math.round(r.height*dpr);
      st.ctx.setTransform(dpr,0,0,dpr,0,0); st.w=r.width; st.h=r.height; st.redraw();
    };
    st.redraw=()=>{ if(st.w && st.draw){ st.ctx.clearRect(0,0,st.w,st.h); st.draw(st.ctx, st.w, st.h, Pal.c); } };
    new ResizeObserver(resize).observe(canvas);
    const io=new IntersectionObserver(es=>es.forEach(e=>{ st.visible=e.isIntersecting; }),{rootMargin:'100px'});
    io.observe(canvas);
    this.all.add(st);
    return st;
  },
  redrawAll(){ this.all.forEach(s=>s.redraw()); }
};
Theme.on(()=>Canv.redrawAll());

/* boucle d'animation partagée : ne tourne que si visible */
function animLoop(st, step){
  let last=performance.now(), running=false, raf=0;
  const tick=(t)=>{ const dt=Math.min(0.05,(t-last)/1000); last=t; if(st.visible) step(dt); raf=requestAnimationFrame(tick); };
  return {
    start(){ if(running) return; running=true; last=performance.now(); raf=requestAnimationFrame(tick); },
    stop(){ running=false; cancelAnimationFrame(raf); },
    get running(){ return running; }
  };
}

/* ---------- dessin ---------- */
const D = {
  frame(w,h,pad,x0,x1,y0,y1){
    const L=pad[3], R=w-pad[1], T=pad[0], B=h-pad[2];
    return {L,R,T,B,x0,x1,y0,y1, X:x=>L+(x-x0)/(x1-x0)*(R-L), Y:y=>B-(y-y0)/(y1-y0)*(B-T),
      ix:px=>x0+(px-L)/(R-L)*(x1-x0), iy:py=>y0+(B-py)/(B-T)*(y1-y0)};
  },
  line(ctx,x1,y1,x2,y2){ ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke(); },
  arrow(ctx,x1,y1,x2,y2,hd=9,col){
    if(col){ ctx.strokeStyle=col; ctx.fillStyle=col; }
    const a=Math.atan2(y2-y1,x2-x1), len=Math.hypot(x2-x1,y2-y1);
    if(len<1) return;
    const hh=Math.min(hd, len*0.6);
    ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2-Math.cos(a)*hh*0.6,y2-Math.sin(a)*hh*0.6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x2,y2);
    ctx.lineTo(x2-hh*Math.cos(a-0.42), y2-hh*Math.sin(a-0.42));
    ctx.lineTo(x2-hh*Math.cos(a+0.42), y2-hh*Math.sin(a+0.42)); ctx.closePath(); ctx.fill();
  },
  darrow(ctx,x1,y1,x2,y2,hd=8,col){ D.arrow(ctx,(x1+x2)/2,(y1+y2)/2,x2,y2,hd,col); D.arrow(ctx,(x1+x2)/2,(y1+y2)/2,x1,y1,hd,col); },
  text(ctx,s,x,y,o={}){
    // gère les indices : « U_R », « u_{max} »
    ctx.save();
    const size=o.size||13, fam=o.family||'-apple-system,BlinkMacSystemFont,"Segoe UI Variable Text","Segoe UI",system-ui,sans-serif';
    const fB=`${o.italic?'italic ':''}${o.weight||500} ${size}px ${fam}`, fS=`${o.weight||500} ${(size*0.72).toFixed(1)}px ${fam}`;
    const parts=[];
    String(s).split(/(_\{[^}]*\}|_[A-Za-z0-9])/).forEach(p=>{ if(!p) return; if(p[0]==='_'&&p.length>1) parts.push({t:p[1]==='{'?p.slice(2,-1):p.slice(1),sub:true}); else parts.push({t:p,sub:false}); });
    let W=0; parts.forEach(p=>{ ctx.font=p.sub?fS:fB; p.w=ctx.measureText(p.t).width+(p.sub?0.5:0); W+=p.w; });
    let x0 = o.align==='center' ? x-W/2 : o.align==='right' ? x-W : x;
    ctx.textAlign='left'; ctx.textBaseline=o.base||'middle';
    if(o.bg){ const pw=W+10, ph=size+8; ctx.fillStyle=o.bg; ctx.beginPath(); ctx.roundRect(x0-5, y-ph/2, pw, ph, 6); ctx.fill(); }
    ctx.fillStyle=o.color||Pal.c.text;
    parts.forEach(p=>{ ctx.font=p.sub?fS:fB; ctx.fillText(p.t, x0+(p.sub?0.5:0), p.sub?y+size*0.3:y); x0+=p.w; });
    ctx.restore();
  },
  fn(ctx, f, fr, a, b, n=500){
    ctx.beginPath(); let started=false;
    for(let i=0;i<=n;i++){
      const x=a+(b-a)*i/n, y=f(x);
      if(!isFinite(y)){ started=false; continue; }
      const px=fr.X(x), py=fr.Y(y);
      if(!started){ ctx.moveTo(px,py); started=true; } else ctx.lineTo(px,py);
    }
    ctx.stroke();
  },
  axes(ctx, fr, o={}){
    const c=Pal.c; ctx.save(); ctx.strokeStyle=o.color||c.text2; ctx.fillStyle=o.color||c.text2; ctx.lineWidth=1.3;
    const y0 = clamp(fr.Y(0), fr.T, fr.B), x0 = clamp(fr.X(o.xAt??0), fr.L, fr.R);
    D.arrow(ctx, fr.L-4, y0, fr.R+10, y0, 8);
    if(o.yAxis!==false) D.arrow(ctx, x0, fr.B+4, x0, fr.T-10, 8);
    if(o.xl) D.text(ctx,o.xl,fr.R+8,y0+14,{align:'right',color:c.text2,size:12.5,italic:true});
    if(o.yl) D.text(ctx,o.yl,x0+8,fr.T-6,{color:c.text2,size:12.5,italic:true});
    ctx.restore();
  },
  grid(ctx, fr, dx, dy, col){
    ctx.save(); ctx.strokeStyle=col||Pal.c.line; ctx.lineWidth=1;
    for(let x=Math.ceil(fr.x0/dx)*dx; x<=fr.x1+1e-9; x+=dx) D.line(ctx, fr.X(x), fr.T, fr.X(x), fr.B);
    for(let y=Math.ceil(fr.y0/dy)*dy; y<=fr.y1+1e-9; y+=dy) D.line(ctx, fr.L, fr.Y(y), fr.R, fr.Y(y));
    ctx.restore();
  },
  dash(ctx,on=true){ ctx.setLineDash(on?[5,5]:[]); },
  dot(ctx,x,y,r=4.5,col){ ctx.save(); ctx.fillStyle=col||Pal.c.text; ctx.beginPath(); ctx.arc(x,y,r,0,TAU); ctx.fill(); ctx.restore(); }
};

/* ---------- kit de contrôles ---------- */
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const lab = s => esc(s).replace(/_\{([^}]*)\}|_([A-Za-z0-9])/g,(m,a,b)=>'<sub>'+(a||b)+'</sub>'); // « U_H » → U<sub>H</sub>
const plain = s => String(s).replace(/_\{([^}]*)\}|_([A-Za-z0-9])/g,'$1$2');
const UI = {
  slider(o){
    // o: {label, min, max, step, value, fmt, oninput, values (liste discrète), log}
    const inp=h('input',{type:'range', 'aria-label':plain(o.label)});
    let toVal, toPos;
    if(o.values){ inp.min=0; inp.max=o.values.length-1; inp.step=1; toVal=x=>o.values[Math.round(x)]; toPos=v=>{ let bi=0,bd=Infinity; o.values.forEach((w,i)=>{const d=Math.abs(Math.log(Math.abs(w)+1e-30)-Math.log(Math.abs(v)+1e-30)); if(d<bd){bd=d;bi=i;}}); return bi; }; }
    else if(o.log){ inp.min=0; inp.max=1000; inp.step=1; const a=Math.log(o.min), b=Math.log(o.max);
      const snap=v=>{ const p=10**(Math.floor(Math.log10(v))-1); return Number((Math.round(v/p)*p).toPrecision(2)); }; // 2 chiffres significatifs
      toVal=x=>snap(Math.exp(a+(b-a)*x/1000)); toPos=v=>Math.round((Math.log(v)-a)/(b-a)*1000); }
    else { inp.min=o.min; inp.max=o.max; inp.step=o.step??0.01; toVal=x=>Number(x); toPos=v=>v; }
    if(o.color) inp.style.setProperty('--fill', o.color);
    const out=h('output');
    const el=h('label',{class:'ctl'+(o.wide?' ctl-wide':'')}, h('div',{class:'row'}, h('span',{html:lab(o.label)}), out), inp);
    const upd=(fire)=>{
      const v=toVal(inp.value);
      const p=(inp.value-inp.min)/(inp.max-inp.min)*100; inp.style.setProperty('--p', p+'%');
      out.textContent = o.fmt?o.fmt(v):fmt(v);
      if(fire && o.oninput) o.oninput(v);
      return v;
    };
    inp.value=toPos(o.value); upd(false);
    inp.addEventListener('input',()=>upd(true));
    el.get=()=>toVal(inp.value);
    el.set=(v,fire=false)=>{ inp.value=toPos(v); upd(fire); };
    el.input=inp;
    return el;
  },
  seg(o){
    // o: {label, options:[[value,text]], value, onchange, full}
    const wrap=h('div',{class:'seg'+(o.full?' full':''), role:'radiogroup', 'aria-label':o.label||''});
    let cur=o.value;
    const btns=o.options.map(([v,t])=>{
      const b=h('button',{type:'button', role:'radio', 'aria-checked': String(v===cur), html:t});
      b.addEventListener('click',()=>{ set(v,true); });
      wrap.append(b); return [v,b];
    });
    function set(v,fire){ cur=v; btns.forEach(([w,b])=>b.setAttribute('aria-checked', String(w===v))); if(fire&&o.onchange) o.onchange(v); }
    const el = o.label ? h('div',{class:'ctl'+(o.wide?' ctl-wide':'')}, h('div',{class:'row'}, h('span',{html:lab(o.label)})), wrap) : wrap;
    el.get=()=>cur; el.set=set;
    return el;
  },
  toggle(o){
    const inp=h('input',{type:'checkbox', role:'switch'}); inp.checked=!!o.value;
    const el=h('label',{class:'switch'}, h('span',{html:lab(o.label)}), inp);
    inp.addEventListener('change',()=>o.onchange&&o.onchange(inp.checked));
    el.get=()=>inp.checked; el.set=v=>{inp.checked=v;};
    return el;
  },
  ro(label, cls=''){
    const b=h('b',{},'—'); const l=h('span',{html:lab(label)}); const el=h('div',{class:'ro '+cls}, l, b);
    el.set=(v, html)=>{ b.innerHTML = html ? v : lab(v); }; el.cls=c=>{el.className='ro '+c;};
    el.label=t=>{ l.innerHTML=lab(t); };
    return el;
  },
  btn(text, cls, onclick, icon){ const b=h('button',{type:'button', class:'btn '+(cls||''), html:(icon||'')+text}); if(onclick) b.addEventListener('click',onclick); return b; },
  stepper(label, values, idx, fmtf, onchange){
    let i=idx; const out=h('output');
    const upd=()=>{ out.textContent=fmtf(values[i]); };
    const minus=h('button',{type:'button','aria-label':label+' : diminuer'},'−');
    const plus=h('button',{type:'button','aria-label':label+' : augmenter'},'+');
    minus.onclick=()=>{ if(i>0){i--; upd(); onchange(values[i]);} };
    plus.onclick=()=>{ if(i<values.length-1){i++; upd(); onchange(values[i]);} };
    upd();
    const el=h('div',{class:'ctl'}, h('div',{class:'row'}, h('span',{},label)), h('div',{class:'stepper'}, minus, out, plus));
    el.get=()=>values[i]; el.set=v=>{ const k=values.indexOf(v); if(k>=0){ i=k; upd(); } };
    return el;
  },
  input(label, unit, attrs={}){
    const i=h('input',Object.assign({type:'text', inputmode:'decimal', autocomplete:'off', spellcheck:'false'},attrs));
    const el=h('label',{class:'inp'}, h('span',{html:lab(label)}), h('div',{class:'f'}, i, unit?h('span',{class:'u'},unit):null));
    el.inp=i; el.val=()=>parseNum(i.value); el.mark=ok=>{ el.classList.remove('ok','ko'); if(ok!=null) el.classList.add(ok?'ok':'ko'); };
    return el;
  }
};
const ICON = {
  play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12.5-7.5z"/></svg>',
  pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4" height="15" rx="1.2"/><rect x="14" y="4.5" width="4" height="15" rx="1.2"/></svg>',
  shuffle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7"/></svg>',
  eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 12S5.5 4.5 12 4.5 22.5 12 22.5 12 18.5 19.5 12 19.5 1.5 12 1.5 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  reset:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 2.6-6.4L3 8.2"/><path d="M3 3.2v5h5"/></svg>',
  sound:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  target:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/></svg>',
  next:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
};

/* ---------- registres ---------- */
const FIGS={}, SIMS={};
function fig(name, draw){ FIGS[name]=draw; }
function sim(name, init){ SIMS[name]=init; }
function mountAll(){
  $$('canvas[data-fig]').forEach(c=>{
    const f=FIGS[c.dataset.fig]; if(!f) return console.warn('fig?', c.dataset.fig);
    Canv.make(c, f);
  });
  $$('[data-sim]').forEach(m=>{
    const f=SIMS[m.dataset.sim]; if(!f) return console.warn('sim?', m.dataset.sim);
    try{ f(m); }catch(e){ console.error('sim', m.dataset.sim, e); m.append(h('p',{class:'muted'},'Simulation indisponible.')); }
  });
}

/* ---------- navigation, sommaire, progression ---------- */
function setupNav(){
  const chapters=$$('section.ch, .part, #essentiel, #entrainement, #objectifs, .quiz-sec');
  const tocScroll=$('#tocScroll');
  // construction du sommaire depuis le DOM
  const groups=[
    {t:'Démarrer', c:'var(--text-3)', ids:['objectifs']},
    {t:'Partie A · Rappels maths', c:'var(--partA)', ids:['ch1','ch2','ch3','ch4','quizA']},
    {t:'Partie B · Régime sinusoïdal', c:'var(--partB)', ids:['ch5','ch6','ch7','ch8','ch9','ch10','ch11','quizB']},
    {t:'Partie C · Temps & fréquence', c:'var(--partC)', ids:['ch12','ch13','ch14','quizC']},
    {t:'Réviser', c:'var(--orange-f)', ids:['essentiel','exercices','flashcards']}
  ];
  const links={};
  groups.forEach(g=>{
    tocScroll.append(h('h6',{}, h('i',{style:{background:g.c}}), g.t));
    g.ids.forEach(id=>{
      const s=document.getElementById(id); if(!s) return;
      const a=h('a',{href:'#'+id}, h('span',{class:'n'}, s.dataset.n||'•'), h('span',{}, s.dataset.title||id));
      a.addEventListener('click',()=>{ $('#toc').classList.remove('open'); });
      tocScroll.append(a); links[id]=a;
    });
  });
  // scrollspy
  const spyTargets=Object.keys(links).map(id=>document.getElementById(id));
  const navLinks=$$('.nav .links a');
  let current=null;
  const onScroll=()=>{
    const y=window.scrollY+window.innerHeight*0.3;
    let best=null;
    for(const s of spyTargets){ if(s.offsetTop<=y) best=s; }
    if(best!==current){
      current=best;
      Object.values(links).forEach(a=>a.classList.remove('active'));
      if(best){ const a=links[best.id]; a.classList.add('active'); if($('#toc').offsetParent){ const r=a.getBoundingClientRect(), pr=tocScroll.getBoundingClientRect(); if(r.top<pr.top+40||r.bottom>pr.bottom-40) a.scrollIntoView({block:'center', behavior:REDUCED?'auto':'smooth'}); } }
      const part = best ? (best.closest('[data-part]')?.dataset.part) : null;
      navLinks.forEach(a=>a.classList.toggle('active', a.dataset.part===part));
    }
    // progression
    const max=document.documentElement.scrollHeight-window.innerHeight;
    const pr=clamp(window.scrollY/max,0,1);
    const ring=$('#ringFg'); if(ring) ring.style.strokeDashoffset = String(69.1*(1-pr));
    const pct=$('#ringPct'); if(pct) pct.textContent=Math.round(pr*100)+' %';
    $('#dock').classList.toggle('hide', window.scrollY<window.innerHeight*0.6);
  };
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
  $('#tocBtn').addEventListener('click',()=>$('#toc').classList.toggle('open'));
  $('#tocClose').addEventListener('click',()=>$('#toc').classList.remove('open'));
  document.addEventListener('click',e=>{ const t=$('#toc'); if(t.classList.contains('open') && !t.contains(e.target) && !e.target.closest('#tocBtn')) t.classList.remove('open'); });
}

/* ---------- recherche (⌘K) ---------- */
function setupSearch(){
  const pal=$('#palette'), scrim=$('#scrim'), inp=$('#searchInp'), res=$('#searchRes');
  const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
  const idx=[];
  $$('section.ch').forEach(s=>{
    idx.push({k:'Chapitre '+(s.dataset.n||''), t:s.dataset.title, id:s.id, kw:s.dataset.kw||''});
    $$('h3.sub', s).forEach(h3=>{ if(!h3.id) h3.id=s.id+'-'+Math.random().toString(36).slice(2,7); idx.push({k:'Section', t:h3.textContent.replace(/^\d+\s*/,''), id:h3.id, kw:''}); });
    $$('.box', s).forEach(b=>{ const tg=$('.tag',b), t4=$('h4',b); if(!tg||!t4) return; if(!b.id) b.id=s.id+'-b'+Math.random().toString(36).slice(2,7); idx.push({k:tg.textContent, t:t4.textContent, id:b.id, kw:''}); });
    $$('.sim', s).forEach(b=>{ const t4=$('h4',b); if(!t4) return; if(!b.id) b.id=s.id+'-s'+Math.random().toString(36).slice(2,7); idx.push({k:'Simulation', t:t4.textContent, id:b.id, kw:''}); });
  });
  [['quizA','Quiz','Quiz — Partie A'],['quizB','Quiz','Quiz — Partie B'],['quizC','Quiz','Quiz — Partie C'],['essentiel','Révision','L’essentiel (formulaire)'],['exercices','Révision','Exercices pas à pas'],['flashcards','Révision','Flashcards']].forEach(([id,k,t])=>idx.push({k,t,id,kw:'reviser'}));
  let sel=0, items=[];
  const draw=()=>{
    const q=norm(inp.value.trim());
    items = q ? idx.filter(it=>norm(it.t+' '+it.k+' '+it.kw).includes(q)).slice(0,40) : idx.filter(it=>it.k.startsWith('Chapitre')||it.k==='Quiz'||it.k==='Révision');
    sel=0; res.innerHTML='';
    if(!items.length){ res.append(h('div',{class:'empty'},'Aucun résultat. Essaie « efficace », « Fresnel », « dBm »…')); return; }
    items.forEach((it,i)=>{
      const a=h('a',{href:'#'+it.id, class:i===0?'sel':''}, h('span',{class:'k'},it.k), h('span',{},it.t));
      a.addEventListener('click',()=>close());
      res.append(a);
    });
  };
  const open=()=>{ pal.classList.add('show'); scrim.classList.add('show'); inp.value=''; draw(); setTimeout(()=>inp.focus(),30); };
  const close=()=>{ pal.classList.remove('show'); scrim.classList.remove('show'); };
  inp.addEventListener('input',draw);
  inp.addEventListener('keydown',e=>{
    const as=$$('a',res);
    if(e.key==='ArrowDown'){ sel=Math.min(as.length-1,sel+1); e.preventDefault(); }
    else if(e.key==='ArrowUp'){ sel=Math.max(0,sel-1); e.preventDefault(); }
    else if(e.key==='Enter'){ if(as[sel]){ location.hash=as[sel].getAttribute('href'); close(); } return; }
    else return;
    as.forEach((a,i)=>a.classList.toggle('sel',i===sel)); as[sel]&&as[sel].scrollIntoView({block:'nearest'});
  });
  scrim.addEventListener('click',close);
  $('#searchBtn').addEventListener('click',open);
  document.addEventListener('keydown',e=>{
    if((e.metaKey||e.ctrlKey) && e.key.toLowerCase()==='k'){ e.preventDefault(); pal.classList.contains('show')?close():open(); }
    else if(e.key==='Escape'){ close(); $('#toc').classList.remove('open'); }
  });
}

/* ---------- héros : vagues animées ---------- */
function setupHero(){
  const c=$('#heroCanvas'); if(!c) return;
  let t=0;
  const st=Canv.make(c,(ctx,w,h,P)=>{
    const waves=[
      {a:.16,f:1.0,s:.55,col:P.dark?'rgba(10,132,255,.55)':'rgba(0,113,227,.35)', lw:2.5},
      {a:.11,f:2.0,s:-.8,col:P.dark?'rgba(191,90,242,.45)':'rgba(175,82,222,.28)', lw:2},
      {a:.08,f:3.0,s:1.1,col:P.dark?'rgba(255,55,95,.38)':'rgba(255,45,85,.22)', lw:1.8},
      {a:.05,f:5.0,s:-1.4,col:P.dark?'rgba(100,210,255,.35)':'rgba(48,176,199,.22)', lw:1.5}
    ];
    const mid=h*0.5;
    ctx.lineCap='round';
    // somme (signal « riche »)
    ctx.lineWidth=3.2; ctx.strokeStyle=P.dark?'rgba(255,255,255,.18)':'rgba(29,29,31,.10)';
    ctx.beginPath();
    for(let x=0;x<=w;x+=3){ const u=x/w*TAU*2; let y=0; waves.forEach(wv=>y+=wv.a*Math.sin(wv.f*u+t*wv.s)); const py=mid-y*h*.55; x?ctx.lineTo(x,py):ctx.moveTo(x,py); }
    ctx.stroke();
    waves.forEach(wv=>{
      ctx.lineWidth=wv.lw; ctx.strokeStyle=wv.col; ctx.beginPath();
      for(let x=0;x<=w;x+=3){ const u=x/w*TAU*2; const py=mid-wv.a*h*.55*Math.sin(wv.f*u+t*wv.s); x?ctx.lineTo(x,py):ctx.moveTo(x,py); }
      ctx.stroke();
    });
  });
  if(!REDUCED){ const loop=animLoop(st, dt=>{ t+=dt; st.redraw(); }); loop.start(); }
}

/* ---------- révélation au défilement ---------- */
function setupReveal(){
  if(REDUCED || !('IntersectionObserver' in window)) return;
  const els=$$('.box, .call, .fig, .sim, .tbl, .key, .quiz, .ess, .ex-card, .part .letter, h2.ch-title, .obj-item, .legend .it');
  const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }),{rootMargin:'0px 0px -6% 0px', threshold:0.04});
  els.forEach(el=>{ const r=el.getBoundingClientRect(); if(r.top<window.innerHeight) return; el.classList.add('rv'); io.observe(el); });
}

/* ---------- formules en ligne trop larges (petits écrans) ---------- */
function fitInlineMath(){
  const run=()=>{
    const els=$$('.minl');
    els.forEach(e=>e.classList.remove('wide'));
    const wide=els.filter(e=>{ const p=e.parentElement; return p && e.getBoundingClientRect().width > p.clientWidth-4; });
    wide.forEach(e=>e.classList.add('wide'));
  };
  run();
  let t=0, w=innerWidth;
  addEventListener('resize',()=>{ if(innerWidth===w) return; w=innerWidth; clearTimeout(t); t=setTimeout(run,200); });
}

/* ---------- démarrage ---------- */
function boot(){
  Pal.refresh();
  $('#themeBtn').addEventListener('click',()=>Theme.toggle());
  Theme.set(Theme.get(), false);
  TeX.render(document.body);
  glassPointer();
  setupNav();
  setupSearch();
  setupHero();
  mountAll();
  if(typeof Train!=='undefined') Train.init();
  fitInlineMath();
  setupReveal();
  $('#topBtn').addEventListener('click',()=>window.scrollTo({top:0, behavior:REDUCED?'auto':'smooth'}));
  $('#cardsBtn').addEventListener('click',()=>{ document.getElementById('flashcards').scrollIntoView({behavior:REDUCED?'auto':'smooth'}); });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change',e=>{ try{ if(!localStorage.getItem('ch4-theme')) Theme.set(e.matches?'dark':'light'); }catch(_){} });
}
