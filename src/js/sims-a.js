/* ============================================================
   Simulations — Partie A
   ============================================================ */

/* ---------- son (Web Audio) partagé ---------- */
const Snd = {
  ctx:null, cur:null,
  get(){ if(!this.ctx){ const AC=window.AudioContext||window.webkitAudioContext; if(!AC) return null; this.ctx=new AC(); } if(this.ctx.state==='suspended') this.ctx.resume(); return this.ctx; },
  stopAll(){ if(this.cur){ const c=this.cur; this.cur=null; c.stop(); } },
  play(owner, build){ // build(ctx, master) -> {update?}
    this.stopAll(); const ctx=this.get(); if(!ctx) return null;
    const master=ctx.createGain(); master.gain.value=0; master.connect(ctx.destination);
    const t=ctx.currentTime; master.gain.setTargetAtTime(1, t, 0.03);
    const nodes=build(ctx, master);
    const handle={ owner, master, nodes, stop:()=>{ const t2=ctx.currentTime; master.gain.setTargetAtTime(0,t2,0.03); setTimeout(()=>{ try{ (nodes.srcs||[]).forEach(s=>s.stop()); master.disconnect(); }catch(e){} },200); owner.onStop && owner.onStop(); } };
    this.cur=handle; return handle;
  }
};

/* nombre -> TeX « joli » (multiples de π) */
function piTex(r){
  const s=radStr(r);
  if(!/π/.test(s)) return s.replace('−','-');
  let neg=s.startsWith('−'); let t=neg?s.slice(1):s;
  let out;
  if(t.includes('/')){ const [n,d]=t.split('/'); out=`\\frac{${n.replace('π','\\pi')}}{${d}}`; }
  else out=t.replace('π','\\pi');
  return (neg?'-':'')+out;
}
function parseAngle(s){
  s=String(s).trim().replace(/\s/g,'').replace(',', '.').replace('−','-').toLowerCase();
  const m=/^(-?\d*\.?\d*)(π|pi)?(\/(\d+\.?\d*))?$/.exec(s);
  if(!m || (m[1]===''&&!m[2])) return NaN;
  let c = m[1]===''||m[1]==='-' ? (m[1]==='-'?-1:1) : Number(m[1]);
  if(m[2]) c*=Math.PI;
  if(m[4]) c/=Number(m[4]);
  return c;
}

/* ---------- convertisseur degrés / radians ---------- */
sim('degrad', m=>{
  m.className='sim';
  const deg=UI.input('Angle en degrés','°',{value:'60'});
  const rad=UI.input('Angle en radians (ex. : π/3, 2pi, 1,2)','rad',{value:'π/3'});
  const res=h('div',{class:'expr', style:{marginTop:'12px'}});
  const fromDeg=()=>{ const d=deg.val(); if(!isFinite(d)){ res.textContent='Entre un nombre de degrés.'; return; } const r=d*Math.PI/180; rad.inp.value=radStr(r).includes('π')?radStr(r):fmt(r,4); TeX.set(res, `\\theta_{\\text{rad}}=${fmtd(d,3).replace(',','{,}')}\\times\\frac{\\pi}{180}=${piTex(r)}\\approx ${fmt(r,4).replace(',','{,}')}~\\text{rad}`, true); };
  const fromRad=()=>{ const r=parseAngle(rad.inp.value); if(!isFinite(r)){ res.textContent='Format accepté : 1,2 ou π/3 ou 2pi/3.'; return; } const d=r*180/Math.PI; deg.inp.value=fmtd(d,3); TeX.set(res, `\\theta_{\\text{deg}}=${piTex(r)}\\times\\frac{180}{\\pi}=${fmtd(d,3).replace(',','{,}')}°`, true); };
  deg.inp.addEventListener('input',fromDeg); rad.inp.addEventListener('input',fromRad);
  const chips=h('div',{class:'btn-row', style:{marginTop:'10px'}}, ...[30,45,60,90,120,180,270,360].map(d=>UI.btn(d+'°','xs',()=>{ deg.inp.value=d; fromDeg(); })));
  m.append(h('div',{class:'sim-h'}, h('span',{class:'badge', html:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 20h16M4 20 16 6"/><path d="M10 20a6 6 0 0 0-1.8-4.3"/></svg>'}), h('div',{}, h('div',{class:'over'},'Outil'), h('h4',{},'Convertisseur degrés ↔ radians'))),
    h('div',{class:'sim-body'}, h('div',{class:'sim-grid half'}, deg, rad), res, chips));
  fromDeg();
});

/* ---------- cercle trigonométrique -> sinusoïde ---------- */
sim('trig', m=>{
  let th=Math.PI/3, showCos=false;
  const cv=h('canvas',{style:{aspectRatio:'2.25'}, role:'img', 'aria-label':'Cercle trigonométrique et sinusoïde'});
  const stage=h('div',{class:'stage'},cv);
  const st=Canv.make(cv,(ctx,w,hh,P)=>{
    const R=Math.min(hh*0.36, w*0.16), cx=R+38, cy=hh/2;
    const gx0=cx+R+46, gx1=w-22, gw=gx1-gx0;
    const X=a=>gx0+a/TAU*gw, Y=v=>cy-v*R;
    // axes cercle
    ctx.strokeStyle=P.text3; ctx.lineWidth=1.2;
    D.arrow(ctx,cx-R-20,cy,cx+R+22,cy,7,P.text3); D.arrow(ctx,cx,cy+R+16,cx,cy-R-22,7,P.text3);
    D.text(ctx,'cos',cx+R+14,cy+14,{size:11.5,color:P.text2,align:'center'}); D.text(ctx,'sin',cx+12,cy-R-18,{size:11.5,color:P.text2});
    ctx.strokeStyle=P.text2; ctx.lineWidth=1.6; ctx.beginPath(); ctx.arc(cx,cy,R,0,TAU); ctx.stroke();
    // remarquables (petites graduations)
    [PI/6,PI/4,PI/3,PI/2,2*PI/3,3*PI/4,5*PI/6,PI,7*PI/6,5*PI/4,4*PI/3,3*PI/2,5*PI/3,7*PI/4,11*PI/6].forEach(a=>{ ctx.strokeStyle=P.text3; D.line(ctx,cx+Math.cos(a)*(R-4),cy-Math.sin(a)*(R-4),cx+Math.cos(a)*(R+4),cy-Math.sin(a)*(R+4)); });
    D.text(ctx,'1',cx+R+6,cy-9,{size:11,color:P.text2}); D.text(ctx,'O',cx-12,cy+12,{size:12,italic:true,color:P.text2});
    // graphe
    ctx.strokeStyle=P.text3; ctx.lineWidth=1.2; D.arrow(ctx,gx0-6,cy,gx1+12,cy,7,P.text3); D.arrow(ctx,gx0,cy+R+16,gx0,cy-R-22,7,P.text3);
    ctx.save(); ctx.strokeStyle=P.line; D.dash(ctx); [1,-1].forEach(v=>D.line(ctx,gx0,Y(v),gx1,Y(v))); ctx.restore();
    [[.5,'π/2'],[1,'π'],[1.5,'3π/2'],[2,'2π']].forEach(([k,t])=>{ const x=X(k*PI); ctx.strokeStyle=P.text3; D.line(ctx,x,cy-4,x,cy+4); D.text(ctx,t,x,cy+15,{align:'center',size:11.5,color:P.text2}); });
    D.text(ctx,'θ (rad)',gx1+8,cy-12,{align:'right',size:11.5,color:P.text2,italic:true});
    D.text(ctx,'1',gx0-8,Y(1),{align:'right',size:11,color:P.text2}); D.text(ctx,'−1',gx0-8,Y(-1),{align:'right',size:11,color:P.text2});
    // courbes
    ctx.lineWidth=1.6; ctx.globalAlpha=.25; ctx.strokeStyle=P.red; ctx.beginPath(); for(let i=0;i<=300;i++){const a=TAU*i/300; const x=X(a), y=Y(Math.sin(a)); i?ctx.lineTo(x,y):ctx.moveTo(x,y);} ctx.stroke();
    if(showCos){ ctx.strokeStyle=P.green; ctx.beginPath(); for(let i=0;i<=300;i++){const a=TAU*i/300; const x=X(a), y=Y(Math.cos(a)); i?ctx.lineTo(x,y):ctx.moveTo(x,y);} ctx.stroke(); }
    ctx.globalAlpha=1; ctx.lineWidth=3;
    const a0=((th%TAU)+TAU)%TAU;
    ctx.strokeStyle=P.red; ctx.beginPath(); for(let i=0;i<=200;i++){const a=a0*i/200; const x=X(a), y=Y(Math.sin(a)); i?ctx.lineTo(x,y):ctx.moveTo(x,y);} ctx.stroke();
    if(showCos){ ctx.strokeStyle=P.green; ctx.beginPath(); for(let i=0;i<=200;i++){const a=a0*i/200; const x=X(a), y=Y(Math.cos(a)); i?ctx.lineTo(x,y):ctx.moveTo(x,y);} ctx.stroke(); }
    // point M
    const mx=cx+Math.cos(a0)*R, my=cy-Math.sin(a0)*R;
    ctx.lineWidth=1.3; ctx.strokeStyle=P.text2; ctx.beginPath(); ctx.arc(cx,cy,R*0.24,0,-a0,true); ctx.stroke();
    D.text(ctx,'θ',cx+Math.cos(a0/2)*R*0.36,cy-Math.sin(a0/2)*R*0.36,{italic:true,size:13,align:'center',weight:600});
    ctx.lineWidth=2.4; D.arrow(ctx,cx,cy,mx,my,9,P.blue);
    ctx.lineWidth=4; ctx.strokeStyle=P.green; D.line(ctx,cx,cy,mx,cy);
    ctx.strokeStyle=P.red; D.line(ctx,mx,cy,mx,my);
    ctx.save(); ctx.strokeStyle=P.red; ctx.lineWidth=1.2; D.dash(ctx); D.line(ctx,mx,my,X(a0),my); ctx.restore();
    D.dot(ctx,mx,my,6,P.blue); D.dot(ctx,X(a0),Y(Math.sin(a0)),5.5,P.red);
    if(showCos) D.dot(ctx,X(a0),Y(Math.cos(a0)),5,P.green);
    D.text(ctx,'M',mx+10,my-10,{italic:true,weight:700,color:P.blue,size:14});
    D.text(ctx,'cos θ',(cx+mx)/2,cy+(Math.sin(a0)>=0?14:-14),{align:'center',size:11.5,color:P.green,weight:650,italic:true});
    D.text(ctx,'sin θ',mx+(Math.cos(a0)>=0?8:-8),(cy+my)/2,{align:Math.cos(a0)>=0?'left':'right',size:11.5,color:P.red,weight:650,italic:true});
  });
  const roT=UI.ro('θ'), roC=UI.ro('cos θ (abscisse)'), roS=UI.ro('sin θ (ordonnée)'), roQ=UI.ro('Signes');
  const upd=()=>{ const a=((th%TAU)+TAU)%TAU; roT.set(`${radStr(a)} rad · ${fmtd(a*180/PI,1)}°`); roC.set(fmtd(Math.cos(a),3)); roS.set(fmtd(Math.sin(a),3));
    const c=Math.cos(a), s=Math.sin(a); roQ.set((Math.abs(c)<1e-9?'cos = 0':c>0?'cos > 0':'cos < 0')+' · '+(Math.abs(s)<1e-9?'sin = 0':s>0?'sin > 0':'sin < 0')); st.redraw(); };
  const sl=UI.slider({label:'Angle θ', min:0, max:TAU, step:0.005, value:th, fmt:v=>`${fmtd(v,2)} rad (${fmtd(v*180/PI,0)}°)`, oninput:v=>{th=v; upd();}, wide:true});
  let loop=animLoop(st, dt=>{ th=(th+dt*0.9)%TAU; sl.set(th); upd(); });
  const playBtn=UI.btn('Lecture','sm primary',()=>{ if(loop.running){ loop.stop(); playBtn.innerHTML=ICON.play+'Lecture'; } else { loop.start(); playBtn.innerHTML=ICON.pause+'Pause'; } }, ICON.play);
  const presets=h('div',{class:'btn-row'}, ...[[0,'0'],[PI/6,'π/6'],[PI/4,'π/4'],[PI/3,'π/3'],[PI/2,'π/2'],[2*PI/3,'2π/3'],[PI,'π'],[3*PI/2,'3π/2']].map(([v,t])=>UI.btn(t,'xs',()=>{ th=v; sl.set(v); upd(); })));
  const tg=UI.toggle({label:'Tracer aussi cos θ (vert)', value:false, onchange:v=>{showCos=v; st.redraw();}});
  m.append(stage, h('div',{class:'ctls', style:{marginTop:'14px'}}, sl, h('div',{class:'ctl'}, h('div',{class:'btn-row'}, playBtn), tg)),
    h('div',{style:{marginTop:'10px'}}, h('div',{class:'row muted', style:{fontSize:'13px', marginBottom:'6px'}},'Valeurs remarquables :'), presets),
    h('div',{class:'readouts', style:{marginTop:'12px'}}, roT, roC, roS, roQ));
  upd();
});

/* ---------- battements ---------- */
sim('beats', m=>{
  let df=2, playing=null;
  const W=2; // fenêtre 2 s
  const cv=h('canvas',{style:{aspectRatio:'2.8'}});
  const st=Canv.make(cv,(ctx,w,hh,P)=>{
    const fr=D.frame(w,hh,[16,18,26,30],0,W,-2.3,2.3);
    D.axes(ctx,fr,{xl:'t (s)'});
    [0.5,1,1.5,2].forEach(t=>D.text(ctx,fmtd(t,1),fr.X(t),fr.Y(0)+14,{align:'center',size:11.5,color:P.text2}));
    const fc=60/W; // porteuse ralentie
    ctx.save(); ctx.strokeStyle=P.orange; ctx.lineWidth=1.6; D.dash(ctx);
    D.fn(ctx,t=>2*Math.abs(Math.cos(PI*df*t)),fr,0,W,600); D.fn(ctx,t=>-2*Math.abs(Math.cos(PI*df*t)),fr,0,W,600); ctx.restore();
    ctx.strokeStyle=P.blue; ctx.lineWidth=1.6; D.fn(ctx,t=>Math.cos(TAU*fc*t)+Math.cos(TAU*(fc+df)*t),fr,0,W,2400);
  });
  const roF=UI.ro('Fréquences'), roB=UI.ro('Battements par seconde','hl'), roT=UI.ro('Période des battements');
  const upd=()=>{ roF.set(`440 Hz et ${fmtd(440+df,1)} Hz`); roB.set(fmtd(df,1)); roT.set(si(1/df,'s')); st.redraw(); if(playing&&playing.nodes.o2) playing.nodes.o2.frequency.setTargetAtTime(440+df, Snd.ctx.currentTime, 0.02); };
  const sl=UI.slider({label:'Écart de fréquence Δf', min:0.5, max:10, step:0.1, value:df, fmt:v=>fmtd(v,1)+' Hz', oninput:v=>{df=v; upd();}});
  const owner={ onStop:()=>{ playing=null; btn.innerHTML=ICON.sound+'Écouter'; } };
  const btn=UI.btn('Écouter','sm primary',()=>{
    if(playing){ Snd.stopAll(); return; }
    playing=Snd.play(owner,(ac,master)=>{ const g=ac.createGain(); g.gain.value=0.12; g.connect(master);
      const o1=ac.createOscillator(), o2=ac.createOscillator(); o1.frequency.value=440; o2.frequency.value=440+df; o1.connect(g); o2.connect(g); o1.start(); o2.start(); return {srcs:[o1,o2], o2}; });
    if(playing) btn.innerHTML=ICON.pause+'Arrêter';
  }, ICON.sound);
  m.append(h('div',{class:'stage'},cv), h('p',{class:'sim-note'},'À l’écran, la porteuse est ralentie pour rester lisible ; l’enveloppe orange (les battements) est à la bonne vitesse. Baisse le volume avant d’écouter.'),
    h('div',{class:'ctls'}, sl, h('div',{class:'ctl'}, h('div',{class:'row'}, h('span',{},'Son')), h('div',{class:'btn-row'},btn))),
    h('div',{class:'readouts', style:{marginTop:'12px'}}, roF, roB, roT));
  upd();
});

/* ---------- plan complexe ---------- */
sim('complex', m=>{
  let a=3, b=4, snap=true;
  const cv=h('canvas',{style:{aspectRatio:'1.15', touchAction:'none', cursor:'grab'}, role:'img', 'aria-label':'Plan complexe, point déplaçable'});
  const L=5.5;
  let fr=null;
  const st=Canv.make(cv,(ctx,w,hh,P)=>{
    const span=L*2, sc=Math.min((w-40)/span,(hh-40)/span);
    const cx=w/2, cy=hh/2;
    fr={X:x=>cx+x*sc, Y:y=>cy-y*sc, ix:px=>(px-cx)/sc, iy:py=>(cy-py)/sc};
    ctx.strokeStyle=P.line; ctx.lineWidth=1;
    for(let i=-5;i<=5;i++){ D.line(ctx,fr.X(i),fr.Y(-L),fr.X(i),fr.Y(L)); D.line(ctx,fr.X(-L),fr.Y(i),fr.X(L),fr.Y(i)); }
    ctx.lineWidth=1.4; D.arrow(ctx,fr.X(-L),cy,fr.X(L)+6,cy,8,P.text2); D.arrow(ctx,cx,fr.Y(-L),cx,fr.Y(L)-6,8,P.text2);
    D.text(ctx,'Re',fr.X(L)-4,cy+14,{align:'right',size:12,color:P.text2,weight:650}); D.text(ctx,'Im',cx+8,fr.Y(L)+4,{size:12,color:P.text2,weight:650});
    for(let i=-5;i<=5;i++){ if(!i) continue; D.text(ctx,String(i).replace('-','−'),fr.X(i),cy+12,{align:'center',size:10,color:P.text3}); D.text(ctx,(i===1?'':i===-1?'−':String(i).replace('-','−'))+'j',cx-6,fr.Y(i),{align:'right',size:10,color:P.text3}); }
    const px=fr.X(a), py=fr.Y(b);
    ctx.save(); ctx.strokeStyle=P.text3; ctx.lineWidth=1.3; D.dash(ctx); D.line(ctx,px,py,px,cy); D.line(ctx,px,py,cx,py); ctx.restore();
    const r=Math.hypot(a,b), th=Math.atan2(b,a);
    if(r>0.05){
      ctx.strokeStyle=P.red; ctx.lineWidth=1.8; ctx.beginPath(); ctx.arc(cx,cy,Math.min(34,r*sc*0.5),0,-th,th>0); ctx.stroke();
      D.text(ctx,'θ',cx+Math.cos(th/2)*Math.min(48,r*sc*0.5+12),cy-Math.sin(th/2)*Math.min(48,r*sc*0.5+12),{italic:true,color:P.red,weight:700,align:'center'});
      ctx.lineWidth=2.8; D.arrow(ctx,cx,cy,px,py,12,P.blue);
    }
    D.text(ctx,'a',px,cy+(b>=0?14:-14),{align:'center',italic:true,color:P.green,weight:700});
    D.text(ctx,'b',cx+(a>=0?-10:10),py,{align:'center',italic:true,color:P.orange,weight:700});
    ctx.save(); ctx.fillStyle=P.blue; ctx.shadowColor='rgba(0,0,0,.3)'; ctx.shadowBlur=6; ctx.beginPath(); ctx.arc(px,py,9,0,TAU); ctx.fill(); ctx.restore();
    D.dot(ctx,px,py,3.5,'#fff');
    D.text(ctx,'M',px+12,py-12,{italic:true,weight:700,color:P.blue,size:14});
  });
  const out=h('div',{class:'panel'});
  const calc=h('div'); out.append(h('h5',{},'Calculs'), calc);
  const upd=()=>{
    const r=Math.hypot(a,b), th=Math.atan2(b,a);
    const alg=`\\underline{z}=${tn(a)}${b<0?'-':'+'}${tn(Math.abs(b))}\\,j`;
    let argTxt;
    const thd=tn(th*180/PI,1);
    if(Math.abs(a)<1e-9 && Math.abs(b)<1e-9) argTxt='\\text{non défini (}z=0\\text{)}';
    else if(Math.abs(a)<1e-9) argTxt = b>0 ? `a=0,\\ b\\gt 0 \\Rightarrow \\theta=+\\frac{\\pi}{2}` : `a=0,\\ b\\lt 0 \\Rightarrow \\theta=-\\frac{\\pi}{2}`;
    else if(a>0) argTxt=`a\\gt 0 \\Rightarrow \\theta=\\arctan\\left(\\frac{${tn(b)}}{${tn(a)}}\\right)\\approx ${thd}°`;
    else { const at=Math.atan(b/a)*180/PI; const sign = b>=0 ? '+' : '-'; argTxt=`a\\lt 0 \\Rightarrow \\theta=\\arctan\\left(\\frac{${tn(b)}}{${tn(a)}}\\right)${sign}180°\\approx ${tn(at,1)}°${sign}180°=${thd}°`; }
    calc.innerHTML = TeX.html(String.raw`<p style="margin:0 0 8px">Forme algébrique : \(${alg}\)</p>
      <p style="margin:0 0 8px">Module : \(|\underline{z}|=\sqrt{${tnp(a)}^2+${tnp(b)}^2}\approx ${tn(r,3)}\)</p>
      <p style="margin:0 0 8px">Argument : \(${argTxt}\)</p>
      <p style="margin:0 0 8px">soit \(\theta\approx ${tn(th,3)}~\text{rad}\)</p>
      <p style="margin:0">Forme exponentielle : \(\underline{z}\approx ${tn(r,3)}\,e^{j\,${tn(th,3)}}=[\,${tn(r,2)}\,;\,${thd}°\,]\)</p>`);
    st.redraw();
  };
  const setP=(x,y)=>{ a=clamp(x,-5,5); b=clamp(y,-5,5); if(snap){ a=Math.round(a*2)/2; b=Math.round(b*2)/2; } upd(); };
  let drag=false;
  const pos=e=>{ const r=cv.getBoundingClientRect(); return [e.clientX-r.left, e.clientY-r.top]; };
  cv.addEventListener('pointerdown',e=>{ drag=true; cv.setPointerCapture(e.pointerId); cv.style.cursor='grabbing'; const [x,y]=pos(e); setP(fr.ix(x),fr.iy(y)); });
  cv.addEventListener('pointermove',e=>{ if(!drag) return; const [x,y]=pos(e); setP(fr.ix(x),fr.iy(y)); });
  cv.addEventListener('pointerup',()=>{ drag=false; cv.style.cursor='grab'; });
  cv.tabIndex=0;
  cv.addEventListener('keydown',e=>{ const d=snap?0.5:0.1; if(e.key==='ArrowLeft') setP(a-d,b); else if(e.key==='ArrowRight') setP(a+d,b); else if(e.key==='ArrowUp') setP(a,b+d); else if(e.key==='ArrowDown') setP(a,b-d); else return; e.preventDefault(); });
  const ops=h('div',{class:'btn-row'},
    UI.btn('× j (tourne +90°)','xs',()=>setP(-b,a)), UI.btn('÷ j (tourne −90°)','xs',()=>setP(b,-a)), UI.btn('Conjugué','xs',()=>setP(a,-b)), UI.btn('× (−1)','xs',()=>setP(-a,-b)));
  const pre=h('div',{class:'btn-row'}, ...[['3 + 4j',3,4],['−1,5 − j',-1.5,-1],['j',0,1],['−j',0,-1],['−1',-1,0],['1 + j',1,1]].map(([t,x,y])=>UI.btn(t,'xs',()=>{ a=x;b=y; upd(); })));
  const tg=UI.toggle({label:'Aimanter au demi-carreau', value:true, onchange:v=>{snap=v;}});
  m.append(h('div',{class:'sim-grid split'}, h('div',{class:'stage'},cv), h('div',{class:'ctls one'}, out,
    h('div',{class:'ctl'}, h('div',{class:'row'}, h('span',{},'Opérations')), ops),
    h('div',{class:'ctl'}, h('div',{class:'row'}, h('span',{},'Exemples du cours')), pre), tg)));
  upd();
});

/* ---------- tangente et dérivée ---------- */
sim('tangent', m=>{
  let t0=0.6;
  const TMAX=2.4*PI;
  const cv=h('canvas',{style:{aspectRatio:'2.4', touchAction:'none'}});
  let fr;
  const st=Canv.make(cv,(ctx,w,hh,P)=>{
    fr=D.frame(w,hh,[18,24,24,30],0,TMAX,-1.3,1.3);
    D.axes(ctx,fr,{xl:'t'});
    ctx.save(); ctx.strokeStyle=P.red; ctx.lineWidth=1.8; D.dash(ctx); D.fn(ctx,t=>0.75*Math.cos(t),fr,0,TMAX); ctx.restore();
    D.text(ctx,'du/dt (échelle réduite)',fr.X(TMAX)-4,fr.Y(-1.15),{align:'right',color:P.red,size:12,italic:true});
    ctx.strokeStyle=P.blue; ctx.lineWidth=2.6; D.fn(ctx,Math.sin,fr,0,TMAX);
    D.text(ctx,'u(t)',fr.X(2.5*PI/1.04),fr.Y(1.12),{color:P.blue,italic:true,weight:700});
    const y0=Math.sin(t0), s=Math.cos(t0);
    const dx=0.9; ctx.strokeStyle=P.green; ctx.lineWidth=2.4;
    const kx=(fr.X(1)-fr.X(0)), ky=(fr.Y(0)-fr.Y(1));
    const len=70/Math.hypot(kx, s*ky);
    D.line(ctx,fr.X(t0-len),fr.Y(y0-s*len),fr.X(t0+len),fr.Y(y0+s*len));
    ctx.save(); ctx.strokeStyle=P.text3; D.dash(ctx); D.line(ctx,fr.X(t0),fr.Y(y0),fr.X(t0),fr.Y(0.75*s)); ctx.restore();
    D.dot(ctx,fr.X(t0),fr.Y(0.75*s),4.5,P.red);
    D.dot(ctx,fr.X(t0),fr.Y(y0),7,P.green); D.dot(ctx,fr.X(t0),fr.Y(y0),3,'#fff');
  });
  const roU=UI.ro('u(t)'), roD=UI.ro('Pente u′(t)','hl'), roS=UI.ro('La courbe…');
  const upd=()=>{ const s=Math.cos(t0); roU.set(fmtd(Math.sin(t0),2)); roD.set(fmtd(s,2)); roS.set(Math.abs(s)<0.04?'est à un sommet (u′ = 0)':s>0?(s>0.9?'monte au plus vite':'monte (u′ > 0)'):(s<-0.9?'descend au plus vite':'descend (u′ < 0)')); st.redraw(); };
  const sl=UI.slider({label:'Position du point', min:0, max:TMAX, step:0.005, value:t0, fmt:v=>fmtd(v/PI,2)+' π', oninput:v=>{t0=v; upd();}, wide:true});
  let drag=false;
  const pick=e=>{ const r=cv.getBoundingClientRect(); t0=clamp(fr.ix(e.clientX-r.left),0,TMAX); sl.set(t0); upd(); };
  cv.addEventListener('pointerdown',e=>{drag=true; cv.setPointerCapture(e.pointerId); pick(e);});
  cv.addEventListener('pointermove',e=>{ if(drag) pick(e); });
  cv.addEventListener('pointerup',()=>drag=false);
  m.append(h('div',{class:'stage'},cv), h('div',{class:'ctls', style:{marginTop:'14px'}}, sl), h('div',{class:'readouts', style:{marginTop:'10px'}}, roU, roD, roS),
    h('p',{class:'sim-note'},'La pente est maximale quand la courbe traverse zéro en montant, nulle à chaque sommet. La dérivée est en avance d’un quart de période : c’est \\(\\cos\\), alors que \\(u\\) est un \\(\\sin\\).'));
  TeX.render(m);
  upd();
});
