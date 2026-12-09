/* ============================================================
   Simulations — Partie B
   ============================================================ */

/* unité de temps lisible pour un axe */
function timeUnit(tmax){ if(tmax>=0.5) return [1,'s']; if(tmax>=5e-4) return [1e3,'ms']; if(tmax>=5e-7) return [1e6,'µs']; return [1e9,'ns']; }
function niceStep(range, n=5){ const raw=range/n; const p=Math.pow(10,Math.floor(Math.log10(raw))); const m=raw/p; return (m<1.5?1:m<3.5?2:m<7.5?5:10)*p; }
function parseSI(s){
  s=String(s).trim().replace(/\s/g,'').replace(',', '.').replace('−','-');
  const m=/^(-?\d*\.?\d+(?:e-?\d+)?)([pnuµmkMG]?)$/.exec(s);
  if(!m) return NaN;
  const mul={p:1e-12,n:1e-9,u:1e-6,'µ':1e-6,m:1e-3,'':1,k:1e3,M:1e6,G:1e9}[m[2]];
  return Number(m[1])*mul;
}
function siIn(v){ return si(v,'').replace(/\u202f/g,' ').trim(); }

/* ---------- façonne ta sinusoïde ---------- */
sim('sine', m=>{
  let U=4, f=50, ph=PI/3, U0=0;
  const cv=h('canvas',{style:{aspectRatio:'2.3'}});
  const st=Canv.make(cv,(ctx,w,hh,P)=>{
    const T=1/f, tmax=2.4*T; const [k,un]=timeUnit(tmax);
    const ymax=Math.max(1,Math.abs(U0)+U)*1.18;
    const fr=D.frame(w,hh,[18,64,26,44],0,tmax*k,-ymax,ymax);
    const step=niceStep(ymax,3);
    ctx.save(); ctx.strokeStyle=P.line; for(let y=-Math.floor(ymax/step)*step;y<=ymax;y+=step){ if(Math.abs(y)<1e-9) continue; D.line(ctx,fr.L,fr.Y(y),fr.R,fr.Y(y)); D.text(ctx,fmt(y,2),fr.L-8,fr.Y(y),{align:'right',size:11,color:P.text3}); } ctx.restore();
    D.axes(ctx,fr,{xl:`t (${un})`,yl:'u (V)'});
    const ts=niceStep(tmax*k,5); for(let t=ts;t<tmax*k;t+=ts){ D.text(ctx,fmt(t,3),fr.X(t),fr.Y(0)+14,{align:'center',size:11,color:P.text3}); }
    const u=t=>U0+U*Math.cos(TAU*f*t/k+ph);
    const top=U0+U, bot=U0-U;
    ctx.save(); ctx.strokeStyle=P.text3; D.dash(ctx); D.line(ctx,fr.L,fr.Y(top),fr.R,fr.Y(top)); D.line(ctx,fr.L,fr.Y(bot),fr.R,fr.Y(bot)); if(U0) { ctx.strokeStyle=P.orange; D.line(ctx,fr.L,fr.Y(U0),fr.R,fr.Y(U0)); } ctx.restore();
    ctx.lineWidth=2.8; ctx.strokeStyle=P.blue; D.fn(ctx,u,fr,0,tmax*k,700);
    // premier maximum après t=0
    let tm=((-ph/TAU)%1+1)%1*T; if(tm<0.05*T) tm+=T;
    const tmk=tm*k;
    ctx.lineWidth=2; D.darrow(ctx,fr.X(tmk),fr.Y(U0),fr.X(tmk),fr.Y(top),8,P.green);
    D.text(ctx,'Û',fr.X(tmk)+8,fr.Y(U0+U/2),{color:P.green,weight:750,italic:true,size:14});
    D.darrow(ctx,fr.X(tmk),fr.Y(top)-10,fr.X(tmk+T*k),fr.Y(top)-10,8,P.red);
    D.text(ctx,'T',fr.X(tmk+T*k/2),fr.Y(top)-20,{color:P.red,weight:750,italic:true,size:14,align:'center'});
    D.darrow(ctx,fr.R+18,fr.Y(bot),fr.R+18,fr.Y(top),8,P.orange);
    D.text(ctx,'Ucc',fr.R+26,fr.Y(U0),{color:P.orange,weight:750,italic:true,size:13});
    D.dot(ctx,fr.X(0),fr.Y(u(0)),6,P.blue);
    D.text(ctx,'u(0)',fr.X(0)+10,fr.Y(u(0))+(u(0)>U0?14:-14),{color:P.blue,weight:650,italic:true,size:12.5});
  });
  const expr=h('div',{class:'expr'});
  const ro={U:UI.ro('Amplitude Û'),Ucc:UI.ro('Crête à crête Ucc'),f:UI.ro('Fréquence f'),T:UI.ro('Période T'),w:UI.ro('Pulsation ω'),u0:UI.ro('u(0)'),eff:UI.ro('Valeur efficace','hl'),moy:UI.ro('Valeur moyenne')};
  const upd=()=>{
    const w=TAU*f;
    const phT = Math.abs(ph)<1e-9 ? '' : (ph>0?'+':'-')+piTex(Math.abs(ph));
    TeX.set(expr, `u(t)=${U0?tn(U0,1)+'+':''}${tn(U,1)}\\cos(${tns(w,4)}\\,t${phT})\\quad\\text{soit}\\quad \\hat{U}=${tn(U,1)}~\\text{V},\\ \\omega=2\\pi\\times ${tns(f,4)}\\approx ${tns(w,3)}~\\text{rad/s},\\ \\varphi=${piTex(ph)}`, false);
    ro.U.set(si(U,'V')); ro.Ucc.set(si(2*U,'V')); ro.f.set(si(f,'Hz')); ro.T.set(si(1/f,'s')); ro.w.set(fmt(w,4)+' rad/s');
    ro.u0.set(si(U0+U*Math.cos(ph),'V')); ro.eff.set(si(Math.sqrt(U0*U0+U*U/2),'V')); ro.moy.set(si(U0,'V')); st.redraw();
  };
  const phis=[]; for(let k=-12;k<=12;k++) phis.push(k*PI/12);
  m.append(h('div',{class:'stage'},cv), h('div',{style:{marginTop:'12px'}},expr),
    h('div',{class:'ctls', style:{marginTop:'14px'}},
      UI.slider({label:'Amplitude Û', min:0.5, max:10, step:0.1, value:U, fmt:v=>fmtd(v,1)+' V', oninput:v=>{U=v;upd();}}),
      UI.slider({label:'Fréquence f', values:[10,20,50,100,200,250,500,1000,2000,5000], value:f, fmt:v=>si(v,'Hz'), oninput:v=>{f=v;upd();}}),
      UI.slider({label:'Phase à l’origine φ', values:phis, value:ph, fmt:v=>radStr(v)+' rad ('+fmtd(v*180/PI,0)+'°)', oninput:v=>{ph=v;upd();}}),
      UI.slider({label:'Composante continue U₀', min:-5, max:5, step:0.5, value:U0, fmt:v=>fmtd(v,1)+' V', oninput:v=>{U0=v;upd();}})),
    h('div',{class:'readouts', style:{marginTop:'14px'}}, ...Object.values(ro)),
    h('p',{class:'sim-note'},'Essaie φ = 0 (départ sur un sommet), puis φ = −π/2 (départ à zéro en montant : c’est un sinus).'));
  upd();
});

/* ---------- convertisseur f / T / ω ---------- */
sim('ftconv', m=>{
  const fI=UI.input('Fréquence f','Hz',{value:'50'}), tI=UI.input('Période T','s'), wI=UI.input('Pulsation ω','rad/s');
  const out=h('div',{class:'expr', style:{marginTop:'12px'}});
  const show=(f,src)=>{
    const T=1/f, w=TAU*f;
    if(src!=='f') fI.inp.value=siIn(f);
    if(src!=='T') tI.inp.value=siIn(T);
    if(src!=='w') wI.inp.value=fmt(w,4).replace(/\u202f/g,' ');
    TeX.set(out, `f=${tns(f,4)}~\\text{Hz}\\quad T=\\frac{1}{f}=${tns(T*(T<1e-3?(T<1e-6?1e9:1e6):1e3),4)}~\\text{${T<1e-6?'ns':T<1e-3?'µs':'ms'}}\\quad\\omega=2\\pi f\\approx ${tns(w,4)}~\\text{rad/s}`, true);
  };
  fI.inp.addEventListener('input',()=>{ const v=parseSI(fI.inp.value); if(v>0) show(v,'f'); });
  tI.inp.addEventListener('input',()=>{ const v=parseSI(tI.inp.value); if(v>0) show(1/v,'T'); });
  wI.inp.addEventListener('input',()=>{ const v=parseSI(wI.inp.value); if(v>0) show(v/TAU,'w'); });
  const chips=h('div',{class:'btn-row', style:{marginTop:'10px'}}, ...[[50,'Secteur 50 Hz'],[440,'La 440 Hz'],[16e6,'Arduino 16 MHz'],[100e6,'FM 100 MHz'],[2.4e9,'Wi-Fi 2,4 GHz']].map(([f,t])=>UI.btn(t,'xs',()=>show(f,''))));
  m.append(h('div',{class:'sim-grid', style:{gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))'}}, fI, tI, wI), out, chips);
  show(50,'f');
});

/* ======================================================================
   OSCILLOSCOPE VIRTUEL + GBF
   ====================================================================== */
function waveN(shape, p, duty){ // p ∈ [0,1[, départ au passage par la moyenne en montant
  switch(shape){
    case 'sine': return Math.sin(TAU*p);
    case 'square': return p<0.5?1:-1;
    case 'tri': return p<0.25?4*p:p<0.75?2-4*p:4*p-4;
    case 'pulse': return p<duty?1:-1;
    case 'ramp': return p<0.5?2*p:2*p-2;
  }
  return 0;
}
function waveMean(shape,duty){ return shape==='pulse'?2*duty-1:0; }
function harmonics(shape, A, duty, nmax=60){
  const out=[];
  for(let n=1;n<=nmax;n++){
    let a=0;
    if(shape==='sine') a = n===1?A:0;
    else if(shape==='square') a = n%2?4*A/(n*PI):0;
    else if(shape==='tri') a = n%2?8*A/(PI*PI*n*n):0;
    else if(shape==='ramp') a = 2*A/(n*PI);
    else if(shape==='pulse') a = 4*A/(n*PI)*Math.abs(Math.sin(n*PI*duty));
    if(a>1e-9) out.push([n,a]);
  }
  return out;
}

sim('scope', m=>{
  const VDIV=[0.05,0.1,0.2,0.5,1,2,5,10];
  const TDIV=[1e-5,2e-5,5e-5,1e-4,2e-4,5e-4,1e-3,2e-3,5e-3,1e-2];
  const FDIV=[50,100,200,500,1000,2000,5000,10000];
  const FREQS=[50,100,200,250,400,500,800,1000,1250,2000,2500,5000,10000];
  const S={ shape:'sine', f:500, vpp:10.4, off:0, duty:0.5, load:'hiz', ph1:0,
    ch2:false, a2:2, ph2:-90, vdiv1:2, vdiv2:1, tdiv:5e-4, cpl1:'DC', cpl2:'DC', pos1:0, pos2:0,
    meas:false, fft:false, fftdb:false, fdiv:200, hover:null, hidden:false };
  const k=()=>S.load==='50'?2:1;
  const v1=t=>{ const p=((S.f*t+S.ph1)%1+1)%1; let v=k()*(S.off+S.vpp/2*waveN(S.shape,p,S.duty)); if(S.cpl1==='AC') v-=k()*(S.off+S.vpp/2*waveMean(S.shape,S.duty)); return v; };
  const v2=t=>{ const p=S.f*t+S.ph1; return S.a2*Math.cos(TAU*p + (S.ph2-90)*PI/180 + PI/2*0) ; };
  // CH2 : copie sinusoïdale du fondamental, déphasée de ph2 par rapport à CH1 (sinus de référence)
  const v2s=t=>{ const p=S.f*t+S.ph1; return S.a2*Math.sin(TAU*p + S.ph2*PI/180); };

  const cv=h('canvas',{style:{touchAction:'none', cursor:'crosshair'}, role:'img', 'aria-label':'Écran de l’oscilloscope'});
  const info=h('div',{class:'info'});
  const st=Canv.make(cv,(ctx,w,hh,P)=>{
    const fr=scopeScreen(ctx,w,hh,{pad:10});
    ctx.lineJoin='round';
    if(!S.fft){
      // CH2 d'abord
      if(S.ch2){ ctx.lineWidth=2.2; ctx.strokeStyle=P.ch2; ctx.shadowColor=P.ch2; ctx.shadowBlur=6;
        D.fn(ctx,x=>clamp(v2s(x*S.tdiv)/S.vdiv2+S.pos2,-4.25,4.25),fr,0,10,900); ctx.shadowBlur=0; groundMark(ctx,fr,clamp(S.pos2,-3.9,3.9),P.ch2,'2'); }
      ctx.lineWidth=2.4; ctx.strokeStyle=P.ch1; ctx.shadowColor=P.ch1; ctx.shadowBlur=7;
      D.fn(ctx,x=>clamp(v1(x*S.tdiv)/S.vdiv1+S.pos1,-4.25,4.25),fr,0,10,1400); ctx.shadowBlur=0;
      groundMark(ctx,fr,clamp(S.pos1,-3.9,3.9),P.ch1,'1');
      // curseur
      if(S.hover){ const [hx,hy]=S.hover; const xd=fr.ix(hx), yd=fr.iy(hy);
        if(xd>=0&&xd<=10&&yd>=-4&&yd<=4){ ctx.save(); ctx.strokeStyle='rgba(255,255,255,.55)'; ctx.lineWidth=1; D.dash(ctx); D.line(ctx,hx,fr.T,hx,fr.B); D.line(ctx,fr.L,hy,fr.R,hy); ctx.restore();
          D.text(ctx,`x = ${fmtd(xd,1)} div → t = ${si(xd*S.tdiv,'s')}   |   y = ${fmtd(yd-S.pos1,1)} div → ${si((yd-S.pos1)*S.vdiv1,'V')} (CH1)`,fr.L+6,fr.B-12,{color:'#fff',size:11.5,weight:600,bg:'rgba(0,0,0,.6)'}); } }
      if(S.meas && !S.hidden){
        const N=2000, T=1/S.f; let mx=-1e9,mn=1e9,sm=0,sq=0; for(let i=0;i<N;i++){ const v=v1(i/N*T); mx=Math.max(mx,v); mn=Math.min(mn,v); sm+=v; sq+=v*v; }
        const lines=[['Freq',si(S.f,'Hz')],['Period',si(T,'s')],['Pk-Pk',si(mx-mn,'V')],['Max',si(mx,'V')],['Min',si(mn,'V')],['Mean',si(sm/N,'V')],['RMS',si(Math.sqrt(sq/N),'V')]];
        ctx.save(); ctx.fillStyle='rgba(0,0,0,.66)'; ctx.beginPath(); ctx.roundRect(fr.R-158,fr.T+6,152,lines.length*16+12,8); ctx.fill(); ctx.restore();
        lines.forEach(([a,b],i)=>{ D.text(ctx,a,fr.R-150,fr.T+18+i*16,{color:P.ch1,size:11.5,weight:700,family:'ui-monospace,Consolas,monospace'}); D.text(ctx,b,fr.R-12,fr.T+18+i*16,{color:'#fff',size:11.5,weight:600,align:'right',family:'ui-monospace,Consolas,monospace'}); });
      }
    } else {
      // FFT de CH1 (analytique)
      const A=S.vpp/2*k();
      const mean=k()*(S.off+S.vpp/2*waveMean(S.shape,S.duty));
      const lines=harmonics(S.shape,A,S.duty,400).map(([n,a])=>[n*S.f,a]);
      if(S.cpl1==='DC' && Math.abs(mean)>1e-6) lines.unshift([0,Math.abs(mean),true]);
      const fmax=10*S.fdiv;
      const yOf = (a,isDC)=> S.fftdb ? (20*Math.log10((isDC?a:a/Math.SQRT2)) - (-60))/10 - 4 : a/S.vdiv1 - 4;
      // plancher de bruit
      const rnd=seeded(11);
      ctx.strokeStyle=P.chm; ctx.lineWidth=1.6; ctx.beginPath();
      const floor = S.fftdb ? -4 + ( -57 + 60)/10 : -4;
      for(let i=0;i<=400;i++){ const x=10*i/400; let y=floor + (S.fftdb ? (rnd()-0.5)*0.35 : rnd()*0.02); ctx.lineTo(fr.X(x), fr.Y(y)); }
      ctx.stroke();
      ctx.lineWidth=2.2;
      lines.forEach(([fq,a,isDC])=>{ if(fq>fmax*1.001) return; const x=fq/S.fdiv; const y=clamp(yOf(a,isDC),-4,4.2); if(y<=floor+0.05 && S.fftdb) return;
        ctx.strokeStyle=isDC?P.orangeF:P.chm; ctx.beginPath(); ctx.moveTo(fr.X(x)-4,fr.Y(floor)); ctx.lineTo(fr.X(x),fr.Y(y)); ctx.lineTo(fr.X(x)+4,fr.Y(floor)); ctx.stroke(); });
      D.text(ctx,`FFT CH1 · ${si(S.fdiv,'Hz')}/div · ${S.fftdb?'10 dB/div, haut = +20 dBV (eff.)':si(S.vdiv1,'V')+'/div (amplitude)'}`,fr.L+8,fr.T+14,{color:'#fff',size:11,weight:600,bg:'rgba(0,0,0,.6)'});
      if(S.hover){ const [hx]=S.hover; const xd=fr.ix(hx); if(xd>=0&&xd<=10){ ctx.save(); ctx.strokeStyle='rgba(255,255,255,.5)'; D.dash(ctx); D.line(ctx,hx,fr.T,hx,fr.B); ctx.restore(); D.text(ctx,`f = ${si(xd*S.fdiv,'Hz')}`,hx+6,fr.B-12,{color:'#fff',size:11.5,weight:600,bg:'rgba(0,0,0,.6)'}); } }
    }
  });
  cv.addEventListener('pointermove',e=>{ const r=cv.getBoundingClientRect(); S.hover=[e.clientX-r.left,e.clientY-r.top]; st.redraw(); });
  cv.addEventListener('pointerleave',()=>{ S.hover=null; st.redraw(); });

  const updInfo=()=>{
    info.innerHTML='';
    info.append(h('span',{class:'c1'},`CH1 ${si(S.vdiv1,'V')}/div ${S.cpl1}`));
    if(S.ch2) info.append(h('span',{class:'c2'},`CH2 ${si(S.vdiv2,'V')}/div ${S.cpl2}`));
    info.append(h('span',{},`Base de temps ${si(S.tdiv,'s')}/div`), h('span',{},'Trig ↑ CH1'));
    if(S.fft) info.append(h('span',{style:{color:'#ff6ad5'}},'MATH : FFT'));
  };
  const redraw=()=>{ updInfo(); st.redraw(); };

  /* ---- panneaux ---- */
  const gShape=UI.seg({label:'Forme', options:[['sine','Sine'],['square','Square'],['tri','Triangle'],['pulse','Pulse'],['ramp','Ramp']], value:S.shape, onchange:v=>{S.shape=v; duty.style.display=v==='pulse'?'':'none'; redraw();}});
  const gF=UI.slider({label:'Freq', values:FREQS, value:S.f, fmt:v=>si(v,'Hz'), oninput:v=>{S.f=v; redraw();}});
  const gA=UI.slider({label:'Ampl', min:0.2, max:20, step:0.2, value:S.vpp, fmt:v=>fmtd(v,1)+' Vpp', oninput:v=>{S.vpp=v; redraw();}});
  const gO=UI.slider({label:'Offset', min:-5, max:5, step:0.1, value:S.off, fmt:v=>fmtd(v,1)+' V', oninput:v=>{S.off=v; redraw();}});
  const duty=UI.slider({label:'Duty', min:0.1, max:0.9, step:0.05, value:S.duty, fmt:v=>Math.round(v*100)+' %', oninput:v=>{S.duty=v; redraw();}}); duty.style.display='none';
  const gL=UI.seg({label:'Sortie (charge supposée)', options:[['50','50 Ω'],['hiz','High Z']], value:S.load, onchange:v=>{S.load=v; redraw();}});
  const gen=h('div',{class:'panel'}, h('h5',{}, h('i',{style:{background:'var(--ch1)'}}),'GBF → CH1'), h('div',{class:'ctls one'}, gShape, gF, gA, gO, duty, gL));
  const genMask=h('div',{class:'panel', style:{display:'none', textAlign:'center'}}, h('h5',{},'GBF'), h('p',{class:'muted', style:{margin:'6px 0 0', fontSize:'14px'}},'Réglages cachés pendant le défi : à toi de mesurer sur l’écran !'));

  const c1V=UI.stepper('CH1 · V/div',VDIV,VDIV.indexOf(S.vdiv1),v=>si(v,'V'),v=>{S.vdiv1=v; redraw();});
  const c1C=UI.seg({label:'CH1 · couplage', options:[['DC','DC'],['AC','AC']], value:S.cpl1, onchange:v=>{S.cpl1=v; redraw();}});
  const c1P=UI.slider({label:'CH1 · position', min:-4, max:4, step:0.2, value:S.pos1, fmt:v=>fmtd(v,1)+' div', oninput:v=>{S.pos1=v; redraw();}, color:'#d4a800'});
  const c2On=UI.toggle({label:'Afficher CH2', value:S.ch2, onchange:v=>{S.ch2=v; ch2box.style.display=v?'':'none'; redraw();}});
  const c2A=UI.slider({label:'CH2 · amplitude', min:0.2, max:10, step:0.2, value:S.a2, fmt:v=>fmtd(v,1)+' V', oninput:v=>{S.a2=v; redraw();}});
  const c2Ph=UI.slider({label:'CH2 · déphasage / CH1', min:-180, max:180, step:15, value:S.ph2, fmt:v=>(v>0?'+':'')+v+'°', oninput:v=>{S.ph2=v; redraw();}});
  const c2V=UI.stepper('CH2 · V/div',VDIV,VDIV.indexOf(S.vdiv2),v=>si(v,'V'),v=>{S.vdiv2=v; redraw();});
  const c2P=UI.slider({label:'CH2 · position', min:-4, max:4, step:0.2, value:S.pos2, fmt:v=>fmtd(v,1)+' div', oninput:v=>{S.pos2=v; redraw();}});
  const ch2box=h('div',{class:'ctls one', style:{display:'none'}}, c2A, c2Ph, c2V, c2P);
  const chan=h('div',{class:'panel'}, h('h5',{}, h('i',{style:{background:'var(--ch1)'}}), h('i',{style:{background:'var(--ch2)'}}),'Voies'), h('div',{class:'ctls one'}, c1V, c1C, c1P, c2On, ch2box));

  const tB=UI.stepper('Base de temps · s/div',TDIV,TDIV.indexOf(S.tdiv),v=>si(v,'s'),v=>{S.tdiv=v; redraw();});
  const mT=UI.toggle({label:'Mesures automatiques', value:false, onchange:v=>{S.meas=v; redraw();}});
  const fT=UI.toggle({label:'MATH → FFT', value:false, onchange:v=>{S.fft=v; fftBox.style.display=v?'':'none'; redraw();}});
  const fS=UI.seg({label:'Échelle FFT', options:[['lin','Linéaire (V)'],['db','dBV']], value:'lin', onchange:v=>{S.fftdb=v==='db'; redraw();}});
  const fD=UI.stepper('FFT · Hz/div',FDIV,FDIV.indexOf(S.fdiv),v=>si(v,'Hz'),v=>{S.fdiv=v; redraw();});
  const fftBox=h('div',{class:'ctls one', style:{display:'none'}}, fS, fD);
  const horiz=h('div',{class:'panel'}, h('h5',{},'Horizontal & math'), h('div',{class:'ctls one'}, tB, mT, fT, fftBox));

  /* ---- préréglages ---- */
  const apply=(o)=>{
    Object.assign(S,o);
    gShape.set(S.shape); gF.set(S.f); gA.set(S.vpp); gO.set(S.off); duty.set(S.duty); duty.style.display=S.shape==='pulse'?'':'none'; gL.set(S.load);
    c1V.set(S.vdiv1); c1C.set(S.cpl1); c1P.set(S.pos1); c2On.set(S.ch2); ch2box.style.display=S.ch2?'':'none'; c2A.set(S.a2); c2Ph.set(S.ph2); c2V.set(S.vdiv2); c2P.set(S.pos2);
    tB.set(S.tdiv); mT.set(S.meas); fT.set(S.fft); fftBox.style.display=S.fft?'':'none'; fS.set(S.fftdb?'db':'lin'); fD.set(S.fdiv);
    redraw();
  };
  const base={shape:'sine', duty:0.5, load:'hiz', ph1:0, ch2:false, cpl1:'DC', cpl2:'DC', pos1:0, pos2:0, fft:false, fftdb:false, meas:false};
  const presets={
    'Figure 8':{...base, f:500, vpp:10.4, off:0, vdiv1:2, tdiv:5e-4},
    'Figure 9':{...base, f:1250, vpp:6, off:0, ph1:0.25, ch2:true, a2:2, ph2:-90, vdiv1:1, vdiv2:1, tdiv:1e-4},
    'Figure 10 (DC/AC)':{...base, f:1000, vpp:3, off:2, vdiv1:1, tdiv:2e-4, pos1:-3},
    'Figure 19 / FFT':{...base, f:500, vpp:4, off:1.5, ph1:0.25, vdiv1:1, tdiv:1e-3, pos1:-2, fdiv:200},
    'Créneau':{...base, shape:'square', f:1000, vpp:2, off:0, vdiv1:0.5, tdiv:5e-4}
  };
  const preRow=h('div',{class:'btn-row'}, h('span',{class:'muted', style:{fontSize:'13px', fontWeight:600, marginRight:'4px'}},'Préréglages :'), ...Object.entries(presets).map(([n,o])=>UI.btn(n,'xs',()=>{ endChallenge(); apply(o); })));

  /* ---- défis ---- */
  const chBox=h('div',{class:'challenge'});
  let mode=null, target=null;
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  function endChallenge(){ mode=null; S.hidden=false; gen.style.display=''; genMask.style.display='none'; chan.style.display=''; renderChallengeMenu(); }
  function renderChallengeMenu(){
    chBox.innerHTML='';
    chBox.append(h('h5',{}, h('span',{html:ICON.target, style:{width:'20px',height:'20px',display:'inline-grid',color:'var(--accent)'}}),'Défis'),
      h('p',{class:'muted', style:{margin:'0 0 10px', fontSize:'14.5px'}},'Trois entraînements types TP. Les valeurs sont tirées au hasard.'),
      h('div',{class:'btn-row'}, UI.btn('Mesure Ucc, T et f','sm primary',()=>startMeasure()), UI.btn('Mesure un déphasage','sm',()=>startPhase()), UI.btn('Règle le GBF','sm',()=>startGen())));
  }
  function startMeasure(){
    mode='measure';
    const vdiv=pick([0.5,1,2,2,5]); const ccDiv=pick([3.2,4,4.4,5.2,6,6.4,7.2].filter(c=>c*vdiv<=20)); const tdiv=pick([1e-4,2e-4,5e-4,1e-3]); const perDiv=pick([2,2.5,4,5]);
    const f=1/(perDiv*tdiv); const vpp=ccDiv*vdiv;
    target={vpp, T:perDiv*tdiv, f, vdiv, tdiv, ccDiv, perDiv};
    apply({...base, shape:'sine', f, vpp, off:0, vdiv1:vdiv, tdiv});
    S.hidden=true; gen.style.display='none'; genMask.style.display='';
    const iU=UI.input('Ucc','V'), iT=UI.input('T','ms'), iF=UI.input('f','Hz');
    const res=h('div');
    chBox.innerHTML='';
    chBox.append(h('h5',{},'Défi : mesure Ucc, T et f'), h('p',{style:{margin:'0 0 6px', fontSize:'15px'}},`Calibres : CH1 = ${si(vdiv,'V')}/div, base de temps = ${si(tdiv,'s')}/div. Compte les divisions (survole l’écran pour lire la position du curseur).`),
      h('div',{class:'ans-grid'}, iU, iT, iF),
      h('div',{class:'btn-row'}, UI.btn('Vérifier','sm primary',()=>{
        const ok=(v,t)=>isFinite(v)&&Math.abs(v-t)/t<0.035;
        const a=ok(iU.val(),target.vpp), b=ok(iT.val(),target.T*1e3), c=ok(iF.val(),target.f);
        iU.mark(a); iT.mark(b); iF.mark(c);
        res.innerHTML=TeX.html(`<ol class="sim-steps">
          <li>Hauteur crête à crête : ${fmtd(target.ccDiv,1)} div, donc \\(U_{cc}=${tn(target.ccDiv,1)}\\times ${tns(vdiv)}=${tns(target.vpp,3)}~\\text{V}\\) (et \\(\\hat{U}=${tns(target.vpp/2,3)}~\\text{V}\\)).</li>
          <li>Une période occupe ${fmtd(target.perDiv,1)} div, donc \\(T=${tn(target.perDiv,1)}\\times ${tns(tdiv*1e3,3)}~\\text{ms}=${tns(target.T*1e3,3)}~\\text{ms}\\).</li>
          <li>\\(f=\\frac{1}{T}=\\frac{1}{${tns(target.T,3)}~\\text{s}}=${tns(target.f,4)}~\\text{Hz}\\).</li></ol>
          <p style="margin:8px 0 0;font-weight:650;color:${a&&b&&c?'var(--green)':'var(--red)'}">${a&&b&&c?'Bravo, tout est juste ! ✓':'Compare avec la correction ci-dessus.'}</p>`);
      }), UI.btn('Nouveau tirage','sm',()=>startMeasure(),ICON.shuffle), UI.btn('Quitter le défi','sm ghost',()=>endChallenge())), res);
  }
  function startPhase(){
    mode='phase';
    const ph=pick([-135,-90,-45,45,90,135,180]); const tdiv=pick([1e-4,2e-4,5e-4]); const f=1/(8*tdiv);
    target={ph, tdiv, f, dtDiv:Math.abs(ph)/360*8};
    apply({...base, shape:'sine', f, vpp:6, off:0, ph1:0.25, ch2:true, a2:pick([1.5,2,2.5]), ph2:ph, vdiv1:1, vdiv2:1, tdiv});
    S.hidden=true; gen.style.display='none'; genMask.style.display='none'; chan.style.display='none';
    const iP=UI.input('|Δφ|','°'); const sens=UI.seg({options:[['avance','CH2 en avance'],['retard','CH2 en retard'],['opp','opposition']], value:null});
    const res=h('div');
    chBox.innerHTML='';
    chBox.append(h('h5',{},'Défi : mesure le déphasage de CH2 (bleu clair) par rapport à CH1 (jaune)'), h('p',{style:{margin:'0 0 6px', fontSize:'15px'}},`Base de temps : ${si(tdiv,'s')}/div. Mesure T, puis le décalage Δt entre deux sommets.`),
      h('div',{class:'ans-grid'}, iP, h('div',{class:'ctl'}, h('div',{class:'row'}, h('span',{},'Sens')), sens)),
      h('div',{class:'btn-row'}, UI.btn('Vérifier','sm primary',()=>{
        const good=Math.abs(iP.val()-Math.abs(ph))<=6; const s=sens.get();
        const goodS = Math.abs(ph)===180 ? (s==='opp') : (ph>0 ? s==='avance' : s==='retard');
        iP.mark(good);
        const dt=target.dtDiv*tdiv;
        res.innerHTML=TeX.html(`<ol class="sim-steps">
          <li>\\(T=8~\\text{div}\\times ${tns(tdiv*1e3,3)}~\\text{ms}=${tns(8*tdiv*1e3,3)}~\\text{ms}\\).</li>
          <li>Décalage entre deux maxima : ${fmtd(target.dtDiv,1)} div, soit \\(\\Delta t=${tns(dt*1e3,3)}~\\text{ms}\\).</li>
          <li>\\(|\\Delta\\varphi|=360°\\times\\frac{\\Delta t}{T}=360°\\times\\frac{${tns(target.dtDiv,2)}}{8}=${Math.abs(ph)}°\\).</li>
          <li>${Math.abs(ph)===180?'Le maximum de l’un coïncide avec le minimum de l’autre : <b>opposition de phase</b>.':ph>0?'CH2 atteint son maximum <b>avant</b> CH1 : CH2 est <b>en avance</b>, \\(\\Delta\\varphi=+'+ph+'°\\).':'CH2 atteint son maximum <b>après</b> CH1 : CH2 est <b>en retard</b>, \\(\\Delta\\varphi='+ph+'°\\).'}</li></ol>
          <p style="margin:8px 0 0;font-weight:650;color:${good&&goodS?'var(--green)':'var(--red)'}">${good&&goodS?'Parfait ✓':'Pas tout à fait, relis la correction.'}</p>`);
      }), UI.btn('Nouveau tirage','sm',()=>startPhase(),ICON.shuffle), UI.btn('Quitter le défi','sm ghost',()=>endChallenge())), res);
  }
  function startGen(){
    mode='gen';
    const U0=pick([0,1,1.5,2.5]), Uh=pick([1,1.5,2,3]), f=pick([500,1000,2000]);
    target={U0,Uh,f};
    apply({...base, shape:'square', f:200, vpp:1, off:0, load:'50', vdiv1:1, tdiv:pick([2e-4,5e-4]), pos1:-2});
    S.hidden=false; gen.style.display=''; genMask.style.display='none'; chan.style.display='';
    const res=h('div');
    chBox.innerHTML='';
    chBox.append(h('h5',{},'Défi : règle le GBF'), h('div',{class:'expr', html:TeX.toMML(`u(t)=${U0?tn(U0,1)+'+':''}${tn(Uh,1)}\\sin(2\\pi\\times ${f}\\,t)~\\text{(en V)}`,false)}),
      h('p',{style:{margin:'10px 0 6px', fontSize:'15px'}},'Règle forme, fréquence, amplitude, offset… et la sortie. Puis vérifie à l’écran que le signal est correct.'),
      h('div',{class:'btn-row'}, UI.btn('Vérifier mes réglages','sm primary',()=>{
        const errs=[];
        if(S.shape!=='sine') errs.push('La forme doit être <b>Sine</b>.');
        if(S.f!==f) errs.push(`La fréquence doit être ${si(f,'Hz')} (lue dans \\(2\\pi\\times ${f}\\)).`);
        if(Math.abs(S.vpp-2*Uh)>0.05) errs.push(`L’amplitude du GBF est en V<sub>pp</sub> : \\(2\\times ${tn(Uh,1)}=${tn(2*Uh,1)}~\\text{V}_{pp}\\).`);
        if(Math.abs(S.off-U0)>0.05) errs.push(`L’offset doit valoir ${fmtd(U0,1)} V (la composante continue).`);
        if(S.load!=='hiz') errs.push('La sortie est en <b>50 Ω</b> : sur l’oscilloscope (1 MΩ), la tension est <b>doublée</b> ! Passe en <b>High Z</b>.');
        res.innerHTML = TeX.html(errs.length ? `<ul class="clean" style="color:var(--red)">${errs.map(e=>'<li>'+e+'</li>').join('')}</ul>` : '<p style="color:var(--green);font-weight:650;margin:8px 0 0">Réglages parfaits ✓ Vérifie l’écran : le signal oscille bien entre '+fmtd(U0-Uh,1)+' V et '+fmtd(U0+Uh,1)+' V.</p>');
      }), UI.btn('Nouveau tirage','sm',()=>startGen(),ICON.shuffle), UI.btn('Quitter le défi','sm ghost',()=>endChallenge())), res);
  }

  const scope=h('div',{class:'scope'}, h('div',{class:'screen'},cv), info);
  m.append(preRow, h('div',{class:'sim-grid split', style:{marginTop:'12px'}}, h('div',{}, scope, h('p',{class:'sim-note'},'Survole l’écran : le curseur affiche la position en divisions et la valeur correspondante.')), h('div',{class:'ctls one'}, gen, genMask, chan, horiz)), chBox);
  renderChallengeMenu();
  redraw();
});

/* ---------- aires, moyenne, efficace ---------- */
sim('areas', m=>{
  const S={shape:'rect', A:3, U0:0, UH:5, UB:-2, a:0.75, sq:false};
  const T=4; // ms
  const u=t=>{ const p=((t/T)%1+1)%1;
    switch(S.shape){ case 'sine': return S.U0+S.A*Math.sin(TAU*p); case 'square': return S.U0+(p<0.5?S.A:-S.A);
      case 'tri': return S.U0+S.A*(p<0.25?4*p:p<0.75?2-4*p:4*p-4); case 'rect': return p<S.a?S.UH:S.UB; } };
  const stats=()=>{ const N=4000; let ap=0,an=0,sq=0; for(let i=0;i<N;i++){ const v=u((i+0.5)/N*T); if(v>0) ap+=v; else an+=v; sq+=v*v; } const dt=T/N; return {ap:ap*dt, an:an*dt, mean:(ap+an)/N, rms:Math.sqrt(sq/N), msq:sq/N}; };
  const cv=h('canvas',{style:{aspectRatio:'2.3'}});
  const st=Canv.make(cv,(ctx,w,hh,P)=>{
    const s=stats();
    let lo=0, hi=0; for(let i=0;i<=400;i++){ const v=u(i/400*T); lo=Math.min(lo,v); hi=Math.max(hi,v); }
    if(S.sq){ hi=Math.max(hi, s.msq); }
    hi=Math.max(hi,s.rms); const pad=(hi-lo)*0.15+0.5;
    const fr=D.frame(w,hh,[18,110,26,40],0,2*T,lo-pad,hi+pad);
    const stp=niceStep(hi-lo+2*pad,5);
    ctx.save(); ctx.strokeStyle=P.line; for(let y=Math.ceil((lo-pad)/stp)*stp;y<=hi+pad;y+=stp){ if(Math.abs(y)<1e-9) continue; D.line(ctx,fr.L,fr.Y(y),fr.R,fr.Y(y)); D.text(ctx,fmt(y,2),fr.L-8,fr.Y(y),{align:'right',size:11,color:P.text3}); } ctx.restore();
    // aires
    const N=600;
    for(let pass=0;pass<2;pass++){
      for(let sign of [1,-1]){
        ctx.beginPath(); ctx.moveTo(fr.X(pass*T),fr.Y(0));
        for(let i=0;i<=N;i++){ const t=pass*T+T*i/N; const v=u(Math.min(t,pass*T+T-1e-9)); const y=sign>0?Math.max(0,v):Math.min(0,v); ctx.lineTo(fr.X(t),fr.Y(y)); }
        ctx.lineTo(fr.X(pass*T+T),fr.Y(0)); ctx.closePath();
        const col=sign>0?(P.dark?'48,209,88':'52,199,89'):(P.dark?'255,69,58':'255,59,48');
        ctx.fillStyle=`rgba(${col},${pass?0.10:0.28})`; ctx.fill();
      }
    }
    D.axes(ctx,fr,{xl:'t (ms)',yl:'u (V)'});
    [2,4,6,8].forEach(t=>D.text(ctx,String(t),fr.X(t),fr.Y(0)+14,{align:'center',size:11,color:P.text3}));
    if(S.sq){ ctx.save(); ctx.strokeStyle=P.purple; ctx.globalAlpha=.55; ctx.lineWidth=2; D.fn(ctx,t=>u(t)**2,fr,0,2*T,1200); ctx.restore(); }
    ctx.lineWidth=2.6; ctx.strokeStyle=P.blue; D.fn(ctx,u,fr,0,2*T,2400);
    ctx.save(); D.dash(ctx); ctx.lineWidth=2; ctx.strokeStyle=P.orange; D.line(ctx,fr.L,fr.Y(s.mean),fr.R,fr.Y(s.mean));
    ctx.strokeStyle=P.purple; D.line(ctx,fr.L,fr.Y(s.rms),fr.R,fr.Y(s.rms));
    if(S.sq){ ctx.setLineDash([2,4]); D.line(ctx,fr.L,fr.Y(s.msq),fr.R,fr.Y(s.msq)); }
    ctx.restore();
    const labs=[[s.mean,`⟨u⟩ = ${fmtd(s.mean,2)} V`,P.orange],[s.rms,`U = ${fmtd(s.rms,2)} V`,P.purple]];
    if(S.sq) labs.push([s.msq,`⟨u²⟩ = ${fmtd(s.msq,2)} V²`,P.purple]);
    labs.sort((a,b)=>b[0]-a[0]); let lastY=-1e9;
    labs.forEach(([v,t,c])=>{ let y=fr.Y(v); if(y-lastY<16) y=lastY+16; lastY=y; D.text(ctx,t,fr.R+6,y,{color:c,size:12,weight:700}); });
  });
  const ro={ap:UI.ro('Aire positive 𝒜₊'),an:UI.ro('Aire négative 𝒜₋'),mean:UI.ro('⟨u⟩ = 𝒜/T','hl'),rms:UI.ro('Valeur efficace U'),form:UI.ro('Formule du cours')};
  const ctlBox=h('div',{class:'ctls'});
  const sA=UI.slider({label:'Amplitude Û (ou E)', min:0.5, max:6, step:0.1, value:S.A, fmt:v=>fmtd(v,1)+' V', oninput:v=>{S.A=v;upd();}});
  const sU0=UI.slider({label:'Composante continue U₀', min:-3, max:3, step:0.1, value:S.U0, fmt:v=>fmtd(v,1)+' V', oninput:v=>{S.U0=v;upd();}});
  const sUH=UI.slider({label:'Niveau haut U_H', min:-6, max:6, step:0.5, value:S.UH, fmt:v=>fmtd(v,1)+' V', oninput:v=>{S.UH=v;upd();}});
  const sUB=UI.slider({label:'Niveau bas U_B', min:-6, max:6, step:0.5, value:S.UB, fmt:v=>fmtd(v,1)+' V', oninput:v=>{S.UB=v;upd();}});
  const sa=UI.slider({label:'Rapport cyclique α', min:0.05, max:0.95, step:0.05, value:S.a, fmt:v=>Math.round(v*100)+' %', oninput:v=>{S.a=v;upd();}});
  const shapeSeg=UI.seg({label:'Forme d’onde', options:[['sine','Sinusoïde'],['square','Carré ±E'],['tri','Triangle ±E'],['rect','Rectangulaire']], value:S.shape, onchange:v=>{S.shape=v; layout(); upd();}});
  const sqT=UI.toggle({label:'Afficher u²(t) (violet clair)', value:false, onchange:v=>{S.sq=v; upd();}});
  const layout=()=>{ const r=S.shape==='rect'; [sA,sU0].forEach(e=>e.style.display=r?'none':''); [sUH,sUB,sa].forEach(e=>e.style.display=r?'':'none'); };
  ctlBox.append(shapeSeg, sA, sU0, sUH, sUB, sa, sqT);
  const upd=()=>{
    const s=stats();
    ro.ap.set(fmtd(s.ap,2)+' V·ms'); ro.an.set(fmtd(s.an,2)+' V·ms'); ro.mean.set(`${fmtd(s.ap+s.an,2)} / 4 = ${fmtd(s.mean,3)} V`); ro.rms.set(fmtd(s.rms,3)+' V');
    let f='';
    if(S.shape==='sine') f = S.U0 ? `√(U₀² + Û²/2) = ${fmtd(Math.sqrt(S.U0**2+S.A**2/2),3)} V` : `Û/√2 = ${fmtd(S.A/Math.SQRT2,3)} V`;
    if(S.shape==='square') f = S.U0 ? `√(U₀² + E²) = ${fmtd(Math.sqrt(S.U0**2+S.A**2),3)} V` : `E = ${fmtd(S.A,3)} V`;
    if(S.shape==='tri') f = S.U0 ? `√(U₀² + E²/3) = ${fmtd(Math.sqrt(S.U0**2+S.A**2/3),3)} V` : `E/√3 = ${fmtd(S.A/Math.sqrt(3),3)} V`;
    if(S.shape==='rect') f = `⟨u⟩ = α·U_H + (1−α)·U_B = ${fmtd(S.a*S.UH+(1-S.a)*S.UB,3)} V`;
    ro.form.set(f);
    st.redraw();
  };
  const pre=h('div',{class:'btn-row'}, h('span',{class:'muted', style:{fontSize:'13px', fontWeight:600}},'Préréglages :'),
    UI.btn('Figure 11','xs',()=>{ Object.assign(S,{shape:'rect',UH:5,UB:-2,a:0.75}); shapeSeg.set('rect'); sUH.set(5); sUB.set(-2); sa.set(0.75); layout(); upd(); }),
    UI.btn('MLI 0/5 V, α = 40 %','xs',()=>{ Object.assign(S,{shape:'rect',UH:5,UB:0,a:0.4}); shapeSeg.set('rect'); sUH.set(5); sUB.set(0); sa.set(0.4); layout(); upd(); }),
    UI.btn('Sinus 3 V','xs',()=>{ Object.assign(S,{shape:'sine',A:3,U0:0}); shapeSeg.set('sine'); sA.set(3); sU0.set(0); layout(); upd(); }),
    UI.btn('Sinus + continu','xs',()=>{ Object.assign(S,{shape:'sine',A:4,U0:3}); shapeSeg.set('sine'); sA.set(4); sU0.set(3); layout(); upd(); }));
  m.append(pre, h('div',{class:'stage', style:{marginTop:'12px'}},cv), h('div',{style:{marginTop:'14px'}},ctlBox), h('div',{class:'readouts', style:{marginTop:'12px'}}, ...Object.values(ro)),
    h('p',{class:'sim-note'},'La période vaut T = 4 ms. La valeur efficace est calculée numériquement (racine de la moyenne du carré), puis comparée à la formule du cours.'));
  layout(); upd();
});

/* ---------- Fresnel ---------- */
sim('fresnel', m=>{
  const S={U1:3,p1:0,U2:4,p2:90,wt:0};
  const cv=h('canvas',{style:{aspectRatio:'2.2'}});
  const st=Canv.make(cv,(ctx,w,hh,P)=>{
    const z1=[S.U1*Math.cos(S.p1*PI/180+S.wt), S.U1*Math.sin(S.p1*PI/180+S.wt)];
    const z2=[S.U2*Math.cos(S.p2*PI/180+S.wt), S.U2*Math.sin(S.p2*PI/180+S.wt)];
    const zs=[z1[0]+z2[0], z1[1]+z2[1]];
    const R=Math.max(1, S.U1+S.U2)*1.08;
    const side=Math.min(hh-20, w*0.42); const cx=12+side/2, cy=hh/2, sc=side/2/R;
    const X=x=>cx+x*sc, Y=y=>cy-y*sc;
    ctx.strokeStyle=P.line; ctx.lineWidth=1; ctx.beginPath(); ctx.arc(cx,cy,R*sc*0.93,0,TAU); ctx.stroke();
    ctx.lineWidth=1.3; D.arrow(ctx,X(-R),cy,X(R),cy,7,P.text3); D.arrow(ctx,cx,Y(-R),cx,Y(R),7,P.text3);
    D.text(ctx,'Re',X(R)-2,cy+13,{size:11.5,color:P.text2,align:'right'}); D.text(ctx,'Im',cx+6,Y(R)+6,{size:11.5,color:P.text2});
    ctx.save(); ctx.globalAlpha=.35; D.dash(ctx); ctx.lineWidth=1.8; D.arrow(ctx,cx,cy,X(z2[0]),Y(z2[1]),9,P.red); ctx.restore();
    ctx.lineWidth=2.6;
    D.arrow(ctx,cx,cy,X(z1[0]),Y(z1[1]),11,P.blue);
    D.arrow(ctx,X(z1[0]),Y(z1[1]),X(zs[0]),Y(zs[1]),11,P.red);
    D.arrow(ctx,cx,cy,X(zs[0]),Y(zs[1]),12,P.green);
    D.text(ctx,'U₁',X(z1[0]/2)+6,Y(z1[1]/2)+12,{color:P.blue,weight:750,italic:true});
    D.text(ctx,'U₂',X(z1[0]+z2[0]/2)+8,Y(z1[1]+z2[1]/2),{color:P.red,weight:750,italic:true});
    D.text(ctx,'U',X(zs[0]/2)-12,Y(zs[1]/2)-8,{color:P.green,weight:750,italic:true,align:'right'});
    // projections sur Re (valeurs instantanées / √2)
    // graphe temporel
    const gx0=cx+side/2+40, gx1=w-14;
    const A=R*Math.SQRT2;
    const fr=D.frame(w,hh,[14,w-gx1,22,gx0],0,2*TAU,-A,A);
    D.axes(ctx,fr,{xl:'ωt'});
    const f1=a=>S.U1*Math.SQRT2*Math.cos(a+S.p1*PI/180), f2=a=>S.U2*Math.SQRT2*Math.cos(a+S.p2*PI/180);
    ctx.lineWidth=1.8; ctx.strokeStyle=P.blue; D.fn(ctx,f1,fr,0,2*TAU); ctx.strokeStyle=P.red; D.fn(ctx,f2,fr,0,2*TAU);
    ctx.lineWidth=3; ctx.strokeStyle=P.green; D.fn(ctx,a=>f1(a)+f2(a),fr,0,2*TAU);
    const a=((S.wt%TAU)+TAU)%TAU;
    ctx.save(); ctx.strokeStyle=P.text3; D.dash(ctx); D.line(ctx,fr.X(a),fr.T,fr.X(a),fr.B); ctx.restore();
    D.dot(ctx,fr.X(a),fr.Y(f1(a)),4.5,P.blue); D.dot(ctx,fr.X(a),fr.Y(f2(a)),4.5,P.red); D.dot(ctx,fr.X(a),fr.Y(f1(a)+f2(a)),5.5,P.green);
    D.text(ctx,'u₁',fr.X(0.2),fr.Y(f1(0.2))-10,{color:P.blue,weight:700,italic:true}); D.text(ctx,'u₂',fr.X(1.6),fr.Y(f2(1.6))-10,{color:P.red,weight:700,italic:true}); D.text(ctx,'u = u₁ + u₂',fr.X(TAU+0.4),fr.T+8,{color:P.green,weight:700,italic:true});
  });
  const ro={U:UI.ro('U = |U₁ + U₂|','hl'),sum:UI.ro('U₁ + U₂ (piège !)'),ph:UI.ro('Phase φ de u'),d:UI.ro('Déphasage de u₂ / u₁')};
  const expr=h('div',{class:'expr', style:{marginTop:'12px'}});
  const upd=()=>{
    const re=S.U1*Math.cos(S.p1*PI/180)+S.U2*Math.cos(S.p2*PI/180), im=S.U1*Math.sin(S.p1*PI/180)+S.U2*Math.sin(S.p2*PI/180);
    const U=Math.hypot(re,im), ph=Math.atan2(im,re);
    ro.U.set(fmtd(U,2)+' V'); ro.sum.set(fmtd(S.U1+S.U2,2)+' V'+(Math.abs(U-(S.U1+S.U2))>0.01?'  ≠ U':'  = U (en phase)')); ro.ph.set(U<1e-6?'—':fmtd(ph*180/PI,1)+'°');
    let d=((S.p2-S.p1+540)%360)-180; ro.d.set((d>0?'+':'')+d+'°'+(Math.abs(Math.abs(d)-180)<1e-9?' (opposition)':Math.abs(Math.abs(d)-90)<1e-9?' (quadrature)':d===0?' (en phase)':''));
    TeX.set(expr, `\\underline{U}=\\underline{U}_1+\\underline{U}_2=(${tn(S.U1*Math.cos(S.p1*PI/180))}${S.U1*Math.sin(S.p1*PI/180)<0?'':'+'}${tn(S.U1*Math.sin(S.p1*PI/180))}j)+(${tn(S.U2*Math.cos(S.p2*PI/180))}${S.U2*Math.sin(S.p2*PI/180)<0?'':'+'}${tn(S.U2*Math.sin(S.p2*PI/180))}j)=${tn(re)}${im<0?'':'+'}${tn(im)}j\\ \\Rightarrow\\ u(t)=${tn(U)}\\sqrt{2}\\cos(\\omega t${ph<0?'':'+'}${tn(ph,2)})`, false);
    st.redraw();
  };
  const s1=UI.slider({label:'U₁ (valeur efficace)', min:0, max:6, step:0.5, value:S.U1, fmt:v=>fmtd(v,1)+' V', oninput:v=>{S.U1=v;upd();}, color:'var(--blue-f)'});
  const p1=UI.slider({label:'φ₁', min:-180, max:180, step:15, value:S.p1, fmt:v=>v+'°', oninput:v=>{S.p1=v;upd();}, color:'var(--blue-f)'});
  const s2=UI.slider({label:'U₂ (valeur efficace)', min:0, max:6, step:0.5, value:S.U2, fmt:v=>fmtd(v,1)+' V', oninput:v=>{S.U2=v;upd();}, color:'var(--red-f)'});
  const p2=UI.slider({label:'φ₂', min:-180, max:180, step:15, value:S.p2, fmt:v=>v+'°', oninput:v=>{S.p2=v;upd();}, color:'var(--red-f)'});
  const setAll=(a,b,c,d)=>{ S.U1=a;S.p1=b;S.U2=c;S.p2=d; s1.set(a);p1.set(b);s2.set(c);p2.set(d); upd(); };
  const loop=animLoop(st,dt=>{ S.wt+=dt*1.2; st.redraw(); });
  const play=UI.btn('Faire tourner','sm primary',()=>{ if(loop.running){ loop.stop(); play.innerHTML=ICON.play+'Faire tourner'; } else { loop.start(); play.innerHTML=ICON.pause+'Pause'; } },ICON.play);
  const reset=UI.btn('t = 0','sm',()=>{ S.wt=0; st.redraw(); },ICON.reset);
  const pre=h('div',{class:'btn-row'}, h('span',{class:'muted', style:{fontSize:'13px', fontWeight:600}},'Préréglages :'),
    UI.btn('Quadrature 3 + 4j','xs',()=>setAll(3,0,4,90)), UI.btn('Casque anti-bruit','xs',()=>setAll(3,0,3,180)), UI.btn('En phase','xs',()=>setAll(3,0,4,0)), UI.btn('Quelconque','xs',()=>setAll(4,30,3,-60)));
  m.append(pre, h('div',{class:'stage', style:{marginTop:'12px'}},cv), expr, h('div',{class:'ctls', style:{marginTop:'14px'}}, s1,p1,s2,p2),
    h('div',{class:'btn-row', style:{marginTop:'12px'}}, play, reset), h('div',{class:'readouts', style:{marginTop:'12px'}}, ...Object.values(ro)));
  upd();
});

/* ---------- impédances R, L, C ---------- */
sim('impedance', m=>{
  const S={c:'C', R:1000, L:10e-3, C:100e-9, f:50};
  const Zof=(f)=>{ const w=TAU*f; return S.c==='R'?{re:S.R,im:0}:S.c==='L'?{re:0,im:w*S.L}:{re:0,im:-1/(w*S.C)}; };
  const mag=f=>{ const z=Zof(f); return Math.hypot(z.re,z.im); };
  const cvZ=h('canvas',{style:{aspectRatio:'1.6'}}), cvW=h('canvas',{style:{aspectRatio:'1.6'}});
  const stZ=Canv.make(cvZ,(ctx,w,hh,P)=>{
    const fr=D.frame(w,hh,[16,14,30,48],0,6,-1,7); // log10 f: 1 Hz..1 MHz ; log10 Z: 0.1 Ω .. 10 MΩ
    ctx.fillStyle=P.dark?'rgba(48,209,88,.10)':'rgba(52,199,89,.10)'; ctx.fillRect(fr.L,fr.Y(1),fr.R-fr.L,fr.Y(-1)-fr.Y(1));
    ctx.fillStyle=P.dark?'rgba(255,69,58,.10)':'rgba(255,59,48,.08)'; ctx.fillRect(fr.L,fr.Y(7),fr.R-fr.L,fr.Y(5)-fr.Y(7));
    D.text(ctx,'≈ fil (Z ≪ 1 kΩ)',fr.R-6,fr.Y(-0.5),{align:'right',size:11.5,color:P.green,weight:650});
    D.text(ctx,'≈ interrupteur ouvert (Z ≫ 1 kΩ)',fr.R-6,fr.Y(5.35),{align:'right',size:11.5,color:P.red,weight:650});
    ctx.strokeStyle=P.line; for(let i=0;i<=6;i++) D.line(ctx,fr.X(i),fr.T,fr.X(i),fr.B); for(let j=-1;j<=7;j++) D.line(ctx,fr.L,fr.Y(j),fr.R,fr.Y(j));
    ['1 Hz','10','100','1 k','10 k','100 k','1 MHz'].forEach((t,i)=>D.text(ctx,t,fr.X(i),fr.B+13,{align:'center',size:10.5,color:P.text3}));
    ['0,1 Ω','1','10','100','1 k','10 k','100 k','1 M','10 MΩ'].forEach((t,j)=>D.text(ctx,t,fr.L-6,fr.Y(j-1),{align:'right',size:10.5,color:P.text3}));
    ctx.strokeStyle=S.c==='R'?P.gray:S.c==='L'?P.purple:P.teal; ctx.lineWidth=2.8;
    D.fn(ctx,x=>clamp(Math.log10(mag(10**x)),-1.2,7.2),fr,0,6,400);
    const x0=Math.log10(S.f), y0=clamp(Math.log10(mag(S.f)),-1,7);
    D.dot(ctx,fr.X(x0),fr.Y(y0),7,P.accent); D.dot(ctx,fr.X(x0),fr.Y(y0),3,'#fff');
    D.text(ctx,'|Z| en fonction de f (échelles log)',fr.L+6,fr.T+10,{size:11.5,color:P.text2,weight:650});
  });
  const stW=Canv.make(cvW,(ctx,w,hh,P)=>{
    const fr=D.frame(w,hh,[16,14,30,24],0,2*TAU,-1.3,1.3);
    D.axes(ctx,fr,{xl:'t'});
    const z=Zof(S.f), phi=Math.atan2(z.im,z.re); // phase de u par rapport à i
    ctx.lineWidth=2.6; ctx.strokeStyle=P.red; D.fn(ctx,a=>0.75*Math.cos(a),fr,0,2*TAU);
    ctx.strokeStyle=P.blue; D.fn(ctx,a=>Math.cos(a+phi),fr,0,2*TAU);
    D.text(ctx,'u(t)',fr.X(TAU*1.02),fr.Y(1.14),{color:P.blue,weight:700,italic:true});
    D.text(ctx,'i(t)',fr.X(TAU*0.08),fr.Y(-0.95),{color:P.red,weight:700,italic:true});
    if(S.c!=='R'){
      const um=((-phi)%TAU+TAU)%TAU; const im=TAU; // max de i à 2π, max de u à 2π - phi
      const xu=TAU-phi;
      ctx.lineWidth=1.8; D.darrow(ctx,fr.X(Math.min(TAU,xu)),fr.Y(1.18),fr.X(Math.max(TAU,xu)),fr.Y(1.18),7,P.green);
      D.text(ctx,'T/4',fr.X((TAU+xu)/2),fr.Y(1.18)-11,{color:P.green,weight:700,align:'center',size:12});
    }
    D.text(ctx,'Amplitudes normalisées pour la lecture',fr.R-4,fr.B+14,{align:'right',size:10.5,color:P.text3});
  });
  const ro={Z:UI.ro('Impédance complexe Z'),m:UI.ro('Impédance |Z|','hl'),p:UI.ro('φ = arg Z (u / i)'),b:UI.ro('Comportement')};
  const calc=h('div',{class:'expr', style:{marginTop:'12px'}});
  const valSl={
    R:UI.slider({label:'R', log:true, min:10, max:1e5, value:S.R, fmt:v=>si(v,'Ω'), oninput:v=>{S.R=v;upd();}}),
    L:UI.slider({label:'L', log:true, min:1e-3, max:1, value:S.L, fmt:v=>si(v,'H'), oninput:v=>{S.L=v;upd();}}),
    C:UI.slider({label:'C', log:true, min:1e-9, max:1e-4, value:S.C, fmt:v=>si(v,'F'), oninput:v=>{S.C=v;upd();}})};
  const fSl=UI.slider({label:'Fréquence f', log:true, min:1, max:1e6, value:S.f, fmt:v=>si(v,'Hz'), oninput:v=>{S.f=v;upd();}});
  const comp=UI.seg({label:'Composant', options:[['R','Résistance'],['L','Bobine'],['C','Condensateur']], value:S.c, onchange:v=>{S.c=v; lay(); upd();}});
  const lay=()=>Object.entries(valSl).forEach(([k,e])=>e.style.display=k===S.c?'':'none');
  const upd=()=>{
    const z=Zof(S.f), Z=Math.hypot(z.re,z.im), ph=Math.atan2(z.im,z.re);
    ro.Z.set(S.c==='R'?si(z.re,'Ω'):(z.im>0?'+':'−')+'j·'+si(Math.abs(z.im),'Ω'));
    ro.m.set(si(Z,'Ω')); ro.p.set(S.c==='R'?'0 : en phase':S.c==='L'?'+90° : u en avance':'−90° : u en retard');
    ro.b.set(Z<10?'≈ un fil':Z>1e5?'≈ interrupteur ouvert':'intermédiaire');
    ro.b.cls(Z<10?'good':Z>1e5?'bad':'');
    if(S.c==='R') TeX.set(calc,`Z_R=R=${tns(S.R)}~\\Omega\\quad\\text{(ne dépend pas de }f\\text{)}`,true);
    if(S.c==='L') TeX.set(calc,`Z_L=2\\pi fL=2\\pi\\times ${tsci(S.f)}\\times ${tsci(S.L)}\\approx ${tns(Z)}~\\Omega`,true);
    if(S.c==='C') TeX.set(calc,`Z_C=\\frac{1}{2\\pi fC}=\\frac{1}{2\\pi\\times ${tsci(S.f)}\\times ${tsci(S.C)}}\\approx ${tns(Z)}~\\Omega`,true);
    stZ.redraw(); stW.redraw();
  };
  const pre=h('div',{class:'btn-row'}, h('span',{class:'muted', style:{fontSize:'13px', fontWeight:600}},'Exemples du cours :'),
    ...[['100 nF à 50 Hz','C',100e-9,50],['100 nF à 100 kHz','C',100e-9,1e5],['10 mH à 50 Hz','L',10e-3,50],['10 mH à 100 kHz','L',10e-3,1e5]].map(([t,c,v,f])=>UI.btn(t,'xs',()=>{ S.c=c; S[c]=v; S.f=f; comp.set(c); valSl[c].set(v); fSl.set(f); lay(); upd(); })));
  m.append(pre, h('div',{class:'sim-grid half', style:{marginTop:'12px'}}, h('div',{class:'stage'},cvZ), h('div',{class:'stage'},cvW)), calc,
    h('div',{class:'ctls', style:{marginTop:'14px'}}, comp, valSl.R, valSl.L, valSl.C, fSl), h('div',{class:'readouts', style:{marginTop:'12px'}}, ...Object.values(ro)));
  lay(); upd();
});

/* ---------- circuit RC série ---------- */
sim('rc', m=>{
  const S={R:1000, C:100e-9, U:5, f:1000};
  const cvS=h('canvas',{style:{aspectRatio:'1.5'}}), cvF=h('canvas',{style:{aspectRatio:'1.5'}});
  const calc=()=>{ const w=TAU*S.f, Zc=1/(w*S.C), Z=Math.hypot(S.R,Zc), arg=-Math.atan(Zc/S.R), I=S.U/Z; return {w,Zc,Z,arg,I,UR:S.R*I,UC:Zc*I}; };
  const stS=Canv.make(cvS,(ctx,w,hh,P)=>{
    const x0=w*0.17, x1=w*0.74, y0=hh*0.2, y1=hh*0.82;
    ctx.strokeStyle=P.text; ctx.lineWidth=2;
    D.line(ctx,x0,y0,x0,(y0+y1)/2-24); D.line(ctx,x0,(y0+y1)/2+24,x0,y1); D.line(ctx,x0,y1,x1,y1);
    const ra=w*0.36, rb=w*0.56, rm=(ra+rb)/2;
    D.line(ctx,x0,y0,ra,y0); D.line(ctx,rb,y0,x1,y0); ctx.strokeRect(ra,y0-11,rb-ra,22);
    D.line(ctx,x1,y0,x1,(y0+y1)/2-6); D.line(ctx,x1,(y0+y1)/2+6,x1,y1);
    ctx.lineWidth=3; D.line(ctx,x1-20,(y0+y1)/2-6,x1+20,(y0+y1)/2-6); D.line(ctx,x1-20,(y0+y1)/2+6,x1+20,(y0+y1)/2+6);
    ctx.lineWidth=2; ctx.beginPath(); ctx.arc(x0,(y0+y1)/2,24,0,TAU); ctx.stroke();
    ctx.beginPath(); for(let i=0;i<=40;i++){ const t=i/40; const x=x0-13+26*t, y=(y0+y1)/2-8*Math.sin(TAU*t); i?ctx.lineTo(x,y):ctx.moveTo(x,y);} ctx.stroke();
    const c=calc();
    D.text(ctx,`R = ${si(S.R,'Ω')}`,rm,y0-24,{align:'center',weight:650});
    D.text(ctx,`C = ${si(S.C,'F')}`,x1+26,(y0+y1)/2-22,{weight:650});
    D.text(ctx,`U = ${fmtd(S.U,1)} V`,x0-30,(y0+y1)/2-36,{weight:650,align:'center'});
    D.text(ctx,`f = ${si(S.f,'Hz')}`,x0-30,(y0+y1)/2+40,{weight:650,align:'center',color:P.text2});
    ctx.lineWidth=1.8; D.arrow(ctx,rb,y0+22,ra,y0+22,8,P.blue); D.text(ctx,`U_R = ${fmtd(c.UR,2)} V`,rm,y0+38,{align:'center',color:P.blue,weight:650,size:12.5});
    D.arrow(ctx,x1-34,y1-12,x1-34,y0+30,8,P.red); D.text(ctx,`U_C = ${fmtd(c.UC,2)} V`,x1-42,(y0+y1)/2+30,{align:'right',color:P.red,weight:650,size:12.5});
    D.arrow(ctx,x0+18,y0,x0+40,y0,8,P.green); D.text(ctx,`I = ${si(c.I,'A')}`,x0+30,y0-16,{align:'center',color:P.green,weight:650,size:12.5});
  });
  const stF=Canv.make(cvF,(ctx,w,hh,P)=>{
    const c=calc(); const mx=Math.max(c.UR,c.UC,S.U)*1.15;
    const sc=Math.min((w-60)/mx,(hh-50)/mx); const ox=34, oy=22;
    const X=x=>ox+x*sc, Y=y=>oy-y*sc;
    ctx.lineWidth=1.3; D.arrow(ctx,ox-10,oy,w-12,oy,7,P.text3); D.text(ctx,'Re (axe de I)',w-14,oy-10,{align:'right',size:11,color:P.text2});
    ctx.save(); ctx.strokeStyle=P.text3; D.dash(ctx); D.line(ctx,X(c.UR),Y(0),X(c.UR),Y(-c.UC)); ctx.restore();
    ctx.lineWidth=2.8; D.arrow(ctx,X(0),Y(0),X(c.UR),Y(0),11,P.blue); D.arrow(ctx,X(c.UR),Y(0),X(c.UR),Y(-c.UC),11,P.red); D.arrow(ctx,X(0),Y(0),X(c.UR),Y(-c.UC),12,P.green);
    D.text(ctx,'U_R',X(c.UR/2),Y(0)-10,{align:'center',color:P.blue,weight:750,italic:true});
    D.text(ctx,'U_C',X(c.UR)+8,Y(-c.UC/2),{color:P.red,weight:750,italic:true});
    D.text(ctx,'U',X(c.UR/2)-10,Y(-c.UC/2)+8,{align:'right',color:P.green,weight:750,italic:true});
    ctx.strokeStyle=P.text; ctx.lineWidth=1.4; const ang=Math.atan2(c.UC,c.UR); ctx.beginPath(); ctx.arc(X(0),Y(0),30,0,ang); ctx.stroke();
    D.text(ctx,`${fmtd(Math.abs(c.arg*180/PI),0)}°`,X(0)+36,Y(0)+16,{size:12,weight:650});
    D.text(ctx,'Fresnel (référence : courant I)',w-14,hh-12,{align:'right',size:11,color:P.text3});
  });
  const steps=h('ol',{class:'sim-steps'});
  const upd=()=>{
    const c=calc();
    steps.innerHTML=TeX.html(`
      <li>\\(Z_C=\\frac{1}{2\\pi fC}\\approx ${tns(c.Zc,4)}~\\Omega\\), donc \\(\\underline{Z}=R+\\frac{1}{jC\\omega}=${tns(S.R,4)}-${tns(c.Zc,4)}\\,j\\).</li>
      <li>\\(Z=\\sqrt{${tns(S.R,4)}^2+${tns(c.Zc,4)}^2}\\approx ${tns(c.Z,4)}~\\Omega\\) et \\(\\arg(\\underline{Z})=-\\arctan\\left(\\frac{${tns(c.Zc,4)}}{${tns(S.R,4)}}\\right)\\approx ${tn(c.arg*180/PI,1)}°\\).</li>
      <li>\\(I=\\frac{U}{Z}\\approx ${tns(c.I*1e3,3)}~\\text{mA}\\) ; le courant est en avance de \\(${tn(-c.arg*180/PI,1)}°\\) sur la tension.</li>
      <li>\\(U_R=RI\\approx ${tns(c.UR,3)}~\\text{V}\\) et \\(U_C=Z_CI\\approx ${tns(c.UC,3)}~\\text{V}\\).</li>
      <li>Piège : \\(U_R+U_C\\approx ${tns(c.UR+c.UC,3)}~\\text{V}\\neq U\\), mais \\(\\sqrt{U_R^2+U_C^2}\\approx ${tns(Math.hypot(c.UR,c.UC),3)}~\\text{V}=U\\) ✓</li>`);
    stS.redraw(); stF.redraw();
  };
  const sR=UI.slider({label:'R', log:true, min:100, max:1e5, value:S.R, fmt:v=>si(v,'Ω'), oninput:v=>{S.R=v;upd();}});
  const sC=UI.slider({label:'C', log:true, min:1e-9, max:1e-5, value:S.C, fmt:v=>si(v,'F'), oninput:v=>{S.C=v;upd();}});
  const sU=UI.slider({label:'U (efficace)', min:1, max:10, step:0.5, value:S.U, fmt:v=>fmtd(v,1)+' V', oninput:v=>{S.U=v;upd();}});
  const sF=UI.slider({label:'f', log:true, min:10, max:1e5, value:S.f, fmt:v=>si(v,'Hz'), oninput:v=>{S.f=v;upd();}});
  const reset=UI.btn('Valeurs de l’exemple du cours','xs',()=>{ Object.assign(S,{R:1000,C:100e-9,U:5,f:1000}); sR.set(1000); sC.set(100e-9); sU.set(5); sF.set(1000); upd(); },ICON.reset);
  m.append(h('div',{class:'sim-grid half'}, h('div',{class:'stage'},cvS), h('div',{class:'stage'},cvF)), h('div',{class:'ctls', style:{marginTop:'14px'}}, sR,sC,sU,sF), h('div',{class:'btn-row', style:{marginTop:'10px'}}, reset), steps);
  upd();
});

/* ---------- mW <-> dBm + bilan de liaison ---------- */
sim('dbm', m=>{
  const units=[['W',1e3],['mW',1],['µW',1e-3],['nW',1e-6],['pW',1e-9]];
  const pI=UI.input('Puissance P','',{value:'100'});
  const uSel=h('select',{'aria-label':'Unité'}, ...units.map(([u])=>h('option',{value:u, selected:u==='mW'},u)));
  pI.querySelector('.f').append(uSel);
  const dI=UI.input('Niveau','dBm',{value:'20'});
  const out=h('div',{class:'expr', style:{marginTop:'12px'}});
  let cur=100; // mW
  const rcv=h('canvas',{style:{aspectRatio:'5.2'}});
  const rst=Canv.make(rcv,(ctx,w,hh,P)=>{
    const fr=D.frame(w,hh,[16,16,26,16],-140,40,0,1);
    const grad=ctx.createLinearGradient(fr.L,0,fr.R,0); grad.addColorStop(0,P.dark?'#1e3a5f':'#dbeafe'); grad.addColorStop(1,P.dark?'#5b2c6f':'#f3e8ff');
    ctx.fillStyle=grad; ctx.beginPath(); ctx.roundRect(fr.L,fr.Y(0.62),fr.R-fr.L,14,7); ctx.fill();
    for(let d=-140;d<=40;d+=20){ ctx.strokeStyle=P.text3; D.line(ctx,fr.X(d),fr.Y(0.62)+14,fr.X(d),fr.Y(0.62)+20); D.text(ctx,(d>0?'+':'')+String(d).replace('-','−'),fr.X(d),fr.B+12,{align:'center',size:10.5,color:P.text3}); }
    [[-137,'LoRa (sensib.)'],[-90,'1 pW'],[0,'1 mW'],[20,'Wi-Fi'],[30,'1 W']].forEach(([d,t],i)=>{ D.dot(ctx,fr.X(d),fr.Y(0.62)+7,3,P.text2); D.text(ctx,t,i===0?fr.X(d)-4:fr.X(d),fr.Y(0.62)-10-(i%2)*12,{align:i===0?'left':'center',size:10.5,color:P.text2,weight:600}); });
    const d=10*Math.log10(cur); if(isFinite(d)){ const x=fr.X(clamp(d,-140,40)); ctx.fillStyle=P.accent; ctx.beginPath(); ctx.moveTo(x,fr.Y(0.62)-2); ctx.lineTo(x-7,fr.Y(0.62)-14); ctx.lineTo(x+7,fr.Y(0.62)-14); ctx.closePath(); ctx.fill(); }
  });
  const show=(mw,src)=>{
    cur=mw; const d=10*Math.log10(mw);
    if(src!=='p'){ let u=units.find(([n,k])=>mw>=k*0.9999)||units[units.length-1]; uSel.value=u[0]; pI.inp.value=fmt(mw/u[1],4).replace(/\u202f/g,' '); }
    if(src!=='d') dI.inp.value=fmtd(d,2);
    TeX.set(out, src==='d' ? `P=1~\\text{mW}\\times 10^{${tn(d,2)}/10}=${tns(mw,4)}~\\text{mW}` : `P_{\\text{dBm}}=10\\log\\left(\\frac{${tns(mw,4)}~\\text{mW}}{1~\\text{mW}}\\right)=${tn(d,2)}~\\text{dBm}`, true);
    rst.redraw();
  };
  const fromP=()=>{ const v=pI.val(); const k=units.find(u=>u[0]===uSel.value)[1]; if(v>0) show(v*k,'p'); };
  pI.inp.addEventListener('input',fromP); uSel.addEventListener('change',fromP);
  dI.inp.addEventListener('input',()=>{ const d=dI.val(); if(isFinite(d)) show(10**(d/10),'d'); });
  const chips=h('div',{class:'btn-row', style:{marginTop:'10px'}}, ...[[1e-9,'1 pW'],[1e-3,'1 µW'],[1,'1 mW'],[2,'2 mW'],[10,'10 mW'],[25,'25 mW'],[100,'100 mW'],[1000,'1 W']].map(([v,t])=>UI.btn(t,'xs',()=>show(v,''))));

  // bilan de liaison
  const L={tx:20, cable:3, gt:2, path:100, gr:2, sens:-90};
  const bcv=h('canvas',{style:{aspectRatio:'2.6'}});
  const bst=Canv.make(bcv,(ctx,w,hh,P)=>{
    const stepsL=[['Émetteur',L.tx],['Câble',-L.cable],['Antenne TX',L.gt],['Propagation',-L.path],['Antenne RX',L.gr]];
    let lvl=0; const pts=[]; stepsL.forEach(([n,v],i)=>{ lvl = i===0? v : lvl+v; pts.push([n,v,lvl]); });
    const rx=lvl;
    const ymin=Math.min(L.sens, rx)-15, ymax=Math.max(L.tx+L.gt, 30)+8;
    const fr=D.frame(w,hh,[18,16,34,46],0,pts.length,ymin,ymax);
    ctx.strokeStyle=P.line; const sy=niceStep(ymax-ymin,6); for(let y=Math.ceil(ymin/sy)*sy;y<=ymax;y+=sy){ D.line(ctx,fr.L,fr.Y(y),fr.R,fr.Y(y)); D.text(ctx,fmt(y,3),fr.L-6,fr.Y(y),{align:'right',size:10.5,color:P.text3}); }
    ctx.save(); ctx.strokeStyle=P.red; ctx.lineWidth=2; D.dash(ctx); D.line(ctx,fr.L,fr.Y(L.sens),fr.R,fr.Y(L.sens)); ctx.restore();
    D.text(ctx,`sensibilité ${fmtd(L.sens,0)} dBm`,fr.R-4,fr.Y(L.sens)+12,{align:'right',color:P.red,size:11.5,weight:650});
    let prev=null;
    pts.forEach(([n,v,l],i)=>{ const x0=fr.X(i+0.15), x1=fr.X(i+0.85);
      ctx.fillStyle = i===0?P.accent:(v>=0?P.greenF:P.redF); ctx.globalAlpha=.85;
      const yTop=fr.Y(Math.max(l, i?pts[i-1][2]:l)), yBot=fr.Y(Math.min(l, i?pts[i-1][2]:ymin));
      if(i===0){ ctx.beginPath(); ctx.roundRect(x0,fr.Y(l),x1-x0,fr.Y(ymin)-fr.Y(l),6); ctx.fill(); }
      else { ctx.beginPath(); ctx.roundRect(x0,yTop,x1-x0,Math.max(3,yBot-yTop),5); ctx.fill(); }
      ctx.globalAlpha=1;
      if(prev!==null){ ctx.save(); ctx.strokeStyle=P.text3; D.dash(ctx); D.line(ctx,fr.X(i-0.15),fr.Y(prev),fr.X(i+0.15),fr.Y(prev)); ctx.restore(); }
      prev=l;
      D.text(ctx,n,(x0+x1)/2,fr.B+12,{align:'center',size:11,color:P.text2,weight:600});
      D.text(ctx,i===0?`${fmtd(v,0)} dBm`:`${v>=0?'+':''}${fmtd(v,0)} dB`,(x0+x1)/2,fr.B+25,{align:'center',size:10.5,color:P.text3});
      D.text(ctx,`${fmtd(l,0)}`,(x0+x1)/2,fr.Y(l)-9,{align:'center',size:11.5,weight:700});
    });
  });
  const roRx=UI.ro('Puissance reçue','hl'), roM=UI.ro('Marge'), roV=UI.ro('Verdict');
  const updB=()=>{ const rx=L.tx-L.cable+L.gt-L.path+L.gr; const mg=rx-L.sens; roRx.set(`${fmtd(rx,0)} dBm (${si(10**(rx/10)*1e-3,'W')})`); roM.set(`${mg>=0?'+':''}${fmtd(mg,0)} dB`); roV.set(mg>=0?'Liaison OK ✓':'Liaison impossible ✗'); roV.cls(mg>=0?'good':'bad'); bst.redraw(); };
  const bl=[UI.slider({label:'Émetteur', min:0, max:30, step:1, value:L.tx, fmt:v=>v+' dBm', oninput:v=>{L.tx=v;updB();}}),
    UI.slider({label:'Pertes câble', min:0, max:10, step:0.5, value:L.cable, fmt:v=>'−'+fmtd(v,1)+' dB', oninput:v=>{L.cable=v;updB();}, color:'var(--red-f)'}),
    UI.slider({label:'Gain antenne TX', min:0, max:15, step:1, value:L.gt, fmt:v=>'+'+v+' dB', oninput:v=>{L.gt=v;updB();}, color:'var(--green-f)'}),
    UI.slider({label:'Affaiblissement de propagation', min:40, max:160, step:1, value:L.path, fmt:v=>'−'+v+' dB', oninput:v=>{L.path=v;updB();}, color:'var(--red-f)'}),
    UI.slider({label:'Gain antenne RX', min:0, max:15, step:1, value:L.gr, fmt:v=>'+'+v+' dB', oninput:v=>{L.gr=v;updB();}, color:'var(--green-f)'}),
    UI.slider({label:'Sensibilité du récepteur', min:-140, max:-60, step:1, value:L.sens, fmt:v=>v+' dBm', oninput:v=>{L.sens=v;updB();}})];
  m.append(h('div',{class:'sim-grid half'}, pI, dI), out, chips, h('div',{class:'stage', style:{marginTop:'12px'}},rcv),
    h('h5',{style:{margin:'22px 0 8px', font:'700 16px var(--font-display)'}},'Bilan de liaison : les dB s’additionnent'),
    h('div',{class:'stage'},bcv), h('div',{class:'ctls', style:{marginTop:'14px'}}, ...bl), h('div',{class:'readouts', style:{marginTop:'12px'}}, roRx, roM, roV),
    h('p',{class:'sim-note'},'Exemple du cours : 20 dBm − 3 dB de câble = 17 dBm à l’antenne. En pratique, chaque élément de la chaîne ajoute ou retire des dB.'));
  show(100,'p'); updB();
});
