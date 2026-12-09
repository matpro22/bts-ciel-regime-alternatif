/* ============================================================
   Simulations — Partie C
   ============================================================ */

/* ---------- régimes transitoires : RC et RLC ---------- */
sim('transient', m=>{
  const S={mode:'rc', E:5, R:10e3, C:10e-6, L:0.1, C2:1e-6, z:0.08};
  const cv=h('canvas',{style:{aspectRatio:'2.3'}});
  const st=Canv.make(cv,(ctx,w,hh,P)=>{
    if(S.mode==='rc'){
      const tau=S.R*S.C, tmax=6*tau; const [k,un]=timeUnit(tmax);
      const fr=D.frame(w,hh,[20,24,28,44],0,tmax*k,-0.4,S.E*1.18);
      ctx.strokeStyle=P.line; for(let i=1;i<=6;i++) D.line(ctx,fr.X(i*tau*k),fr.T,fr.X(i*tau*k),fr.B);
      [S.E, 0.37*S.E, 0.0067*S.E].forEach(y=>{ ctx.save(); ctx.strokeStyle=P.text3; D.dash(ctx); D.line(ctx,fr.L,fr.Y(y),fr.R,fr.Y(y)); ctx.restore(); });
      D.axes(ctx,fr,{xl:`t (${un})`,yl:'u_C (V)'});
      for(let i=1;i<=5;i++) D.text(ctx,i===1?'τ':i+'τ',fr.X(i*tau*k),fr.Y(0)+14,{align:'center',size:11.5,color:P.text2,weight:650});
      D.text(ctx,'E',fr.L-8,fr.Y(S.E),{align:'right',weight:700}); D.text(ctx,'0,37 E',fr.L-6,fr.Y(0.37*S.E),{align:'right',size:11,color:P.orange,weight:700});
      ctx.fillStyle=P.dark?'rgba(48,209,88,.10)':'rgba(52,199,89,.10)'; ctx.fillRect(fr.X(5*tau*k),fr.T,fr.R-fr.X(5*tau*k),fr.B-fr.T);
      D.text(ctx,'déchargé (< 1 %)',fr.X(5.5*tau*k),fr.T+10,{align:'center',size:11.5,color:P.green,weight:650});
      ctx.lineWidth=2.8; ctx.strokeStyle=P.blue; D.fn(ctx,t=>S.E*Math.exp(-t/(tau*k)),fr,0,tmax*k,500);
      ctx.lineWidth=1.6; ctx.save(); ctx.strokeStyle=P.orange; D.dash(ctx); D.line(ctx,fr.X(0),fr.Y(S.E),fr.X(tau*k),fr.Y(0)); ctx.restore();
      D.dot(ctx,fr.X(tau*k),fr.Y(0.368*S.E),6,P.orange);
      D.text(ctx,`τ = RC = ${si(tau,'s')}`,fr.X(tau*k)+10,fr.Y(0.368*S.E)-14,{color:P.orange,weight:700});
      D.text(ctx,'la tangente à l’origine coupe l’axe en t = τ',fr.X(tau*k)+10,fr.Y(0.368*S.E)+6,{color:P.text3,size:11});
    } else {
      const w0=1/Math.sqrt(S.L*S.C2), T0=TAU/w0, tmax=6*T0; const [k,un]=timeUnit(tmax);
      const z=S.z, wd=w0*Math.sqrt(Math.max(1e-6,1-z*z));
      const u=t=>S.E*Math.exp(-z*w0*t)*(Math.cos(wd*t)+z*w0/wd*Math.sin(wd*t));
      const fr=D.frame(w,hh,[20,24,28,44],0,tmax*k,-S.E*1.12,S.E*1.18);
      ctx.strokeStyle=P.line; for(let i=1;i<=6;i++) D.line(ctx,fr.X(i*T0*k),fr.T,fr.X(i*T0*k),fr.B);
      D.axes(ctx,fr,{xl:`t (${un})`,yl:'u_C (V)'});
      for(let i=1;i<=5;i++) D.text(ctx,i===1?'T₀':i+'T₀',fr.X(i*T0*k),fr.Y(0)+14,{align:'center',size:11.5,color:P.text2,weight:650});
      ctx.save(); ctx.strokeStyle=P.orange; ctx.globalAlpha=.7; D.dash(ctx); ctx.lineWidth=1.5; D.fn(ctx,t=>S.E*Math.exp(-z*w0*t/k),fr,0,tmax*k,200); D.fn(ctx,t=>-S.E*Math.exp(-z*w0*t/k),fr,0,tmax*k,200); ctx.restore();
      ctx.lineWidth=2.8; ctx.strokeStyle=P.purple; D.fn(ctx,t=>u(t/k),fr,0,tmax*k,1200);
      const Td=TAU/wd; let t1=0; // premier max ~ 0, second ~ Td
      ctx.lineWidth=1.8; D.darrow(ctx,fr.X(0),fr.Y(S.E*1.08),fr.X(Td*k),fr.Y(S.E*1.08),8,P.green);
      D.text(ctx,`≈ T₀ = 2π√(LC) = ${si(T0,'s')}`,fr.X(Td*k)+8,fr.Y(S.E*1.08),{color:P.green,weight:700});
      D.text(ctx,'enveloppe (amortissement)',fr.X(2.6*T0*k),fr.Y(S.E*Math.exp(-z*w0*2.6*T0))-12,{color:P.orange,size:11,weight:650});
    }
  });
  const ro={a:UI.ro(''),b:UI.ro('','hl'),c:UI.ro('')};
  const rcBox=h('div',{class:'ctls'}), rlcBox=h('div',{class:'ctls', style:{display:'none'}});
  const upd=()=>{
    if(S.mode==='rc'){ const tau=S.R*S.C; ro.a.label('Constante de temps τ = RC'); ro.a.set(si(tau,'s')); ro.b.label('u_C(τ) ≈ 0,37 E'); ro.b.set(fmtd(0.368*S.E,2)+' V'); ro.c.label('Déchargé après 5τ'); ro.c.set(si(5*tau,'s')); }
    else { const T0=TAU*Math.sqrt(S.L*S.C2); ro.a.label('T₀ = 2π√(LC)'); ro.a.set(si(T0,'s')); ro.b.label('f₀ = 1 / T₀'); ro.b.set(si(1/T0,'Hz')); ro.c.label('Oscillations visibles'); ro.c.set(S.z<0.05?'nombreuses':S.z<0.2?'quelques-unes':'très peu'); }
    st.redraw();
  };
  rcBox.append(
    UI.slider({label:'R', log:true, min:100, max:1e6, value:S.R, fmt:v=>si(v,'Ω'), oninput:v=>{S.R=v;upd();}}),
    UI.slider({label:'C', log:true, min:1e-9, max:1e-3, value:S.C, fmt:v=>si(v,'F'), oninput:v=>{S.C=v;upd();}}));
  rlcBox.append(
    UI.slider({label:'L', log:true, min:1e-4, max:1, value:S.L, fmt:v=>si(v,'H'), oninput:v=>{S.L=v;upd();}}),
    UI.slider({label:'C', log:true, min:1e-9, max:1e-4, value:S.C2, fmt:v=>si(v,'F'), oninput:v=>{S.C2=v;upd();}}),
    UI.slider({label:'Amortissement (pertes)', min:0.01, max:0.6, step:0.01, value:S.z, fmt:v=>v<0.05?'faible':v<0.2?'moyen':'fort', oninput:v=>{S.z=v;upd();}}));
  const seg=UI.seg({label:'Circuit', options:[['rc','Décharge RC'],['rlc','Oscillations RLC']], value:'rc', onchange:v=>{S.mode=v; rcBox.style.display=v==='rc'?'':'none'; rlcBox.style.display=v==='rlc'?'':'none'; upd();}});
  m.append(h('div',{class:'ctls'},seg), h('div',{class:'stage', style:{marginTop:'12px'}},cv), h('div',{style:{marginTop:'14px'}},rcBox,rlcBox), h('div',{class:'readouts', style:{marginTop:'12px'}}, ...Object.values(ro)));
  upd();
});

/* ---------- synthèse de Fourier + timbre + écoute ---------- */
sim('fourier', m=>{
  const TIMBRES={
    diapason:[1],
    flute:[1,0.45,0.18,0.08,0.04],
    guitare:[1,0.7,0.85,0.4,0.55,0.25,0.3,0.15,0.12,0.08,0.06,0.05],
    hautbois:[0.35,0.7,1,0.85,0.4,0.3,0.2,0.12,0.08]
  };
  const S={shape:'tri', N:9, f0:1000, E:1, db:false, timbre:null};
  const amps=()=>{ // [n, amplitude crête] pour n=1..N
    const out=[];
    if(S.timbre){ const t=TIMBRES[S.timbre]; for(let n=1;n<=Math.min(S.N,t.length);n++) out.push([n,S.E*t[n-1]]); return out; }
    for(let n=1;n<=S.N;n++){
      let a=0;
      if(S.shape==='sq') a=n%2?4*S.E/(n*PI):0;
      if(S.shape==='tri') a=n%2?8*S.E/(PI*PI*n*n):0;
      if(S.shape==='saw') a=2*S.E/(n*PI);
      out.push([n,a]);
    }
    return out;
  };
  // phases pour la reconstruction (triangle en cos alterné, carré et scie en sin)
  const term=(n,a,x)=>{
    if(S.timbre) return a*Math.sin(n*x + (n>1? n*0.7 : 0));
    if(S.shape==='tri') return a*Math.cos(n*x);
    if(S.shape==='saw') return a*Math.sin(n*x)*(n%2?1:-1);
    return a*Math.sin(n*x);
  };
  const ideal=x=>{ const p=((x/TAU)%1+1)%1;
    if(S.shape==='sq') return p<0.5?S.E:-S.E;
    if(S.shape==='tri') return S.E*(p<0.5?1-4*p:4*p-3);
    if(S.shape==='saw') return S.E*(p<0.5?2*p:2*p-2);
    return 0; };
  const cvT=h('canvas',{style:{aspectRatio:'1.55'}}), cvF=h('canvas',{style:{aspectRatio:'1.55'}});
  const stT=Canv.make(cvT,(ctx,w,hh,P)=>{
    const A=amps(); const fr=D.frame(w,hh,[18,16,28,40],0,2*TAU,-S.E*1.55,S.E*1.55);
    ctx.strokeStyle=P.line; [-1,1].forEach(y=>D.line(ctx,fr.L,fr.Y(y*S.E),fr.R,fr.Y(y*S.E)));
    D.text(ctx,'+E',fr.L-6,fr.Y(S.E),{align:'right',size:11,color:P.text3}); D.text(ctx,'−E',fr.L-6,fr.Y(-S.E),{align:'right',size:11,color:P.text3});
    D.axes(ctx,fr,{yl:'u'});
    D.text(ctx,'T',fr.X(TAU),fr.Y(0)+14,{align:'center',size:11.5,color:P.text2}); D.text(ctx,'2T',fr.X(2*TAU)-2,fr.Y(0)+14,{align:'right',size:11.5,color:P.text2});
    if(!S.timbre){ ctx.save(); ctx.strokeStyle=P.text3; ctx.globalAlpha=.6; D.dash(ctx); ctx.lineWidth=1.5; D.fn(ctx,ideal,fr,0,2*TAU,1200); ctx.restore(); }
    // harmoniques individuels, discrets
    ctx.lineWidth=1.1; ctx.globalAlpha=.45;
    A.slice(0,6).forEach(([n,a],i)=>{ if(a<1e-6) return; ctx.strokeStyle=[P.blue,P.teal,P.purple,P.pink,P.indigo,P.orange][i%6]; D.fn(ctx,x=>term(n,a,x),fr,0,2*TAU,600); });
    ctx.globalAlpha=1; ctx.lineWidth=2.8; ctx.strokeStyle=P.red;
    D.fn(ctx,x=>A.reduce((s,[n,a])=>s+term(n,a,x),0),fr,0,2*TAU,1400);
    D.text(ctx,`somme des harmoniques 1 à ${S.N}`,fr.R-4,fr.T+6,{align:'right',color:P.red,weight:700,size:12});
  });
  const stF=Canv.make(cvF,(ctx,w,hh,P)=>{
    const A=amps(); const nmax=Math.max(10,S.N+1);
    const yMin=S.db?-60:0, yMax=S.db?10:Math.max(...A.map(x=>x[1]),0.1)*1.2;
    const fr=D.frame(w,hh,[18,16,34,48],0,nmax+0.5,yMin,yMax);
    ctx.strokeStyle=P.line;
    if(S.db){ for(let y=-60;y<=10;y+=10){ D.line(ctx,fr.L,fr.Y(y),fr.R,fr.Y(y)); D.text(ctx,String(y).replace('-','−'),fr.L-6,fr.Y(y),{align:'right',size:10.5,color:P.text3}); } }
    else { const s=niceStep(yMax,4); for(let y=s;y<=yMax;y+=s){ D.line(ctx,fr.L,fr.Y(y),fr.R,fr.Y(y)); D.text(ctx,fmt(y,2),fr.L-6,fr.Y(y),{align:'right',size:10.5,color:P.text3}); } }
    D.axes(ctx,fr,{xl:'f',yl:S.db?'dBV (efficace)':'Û (V)', xAt:0});
    const every=Math.ceil(nmax/11);
    for(let n=1;n<=nmax;n++) if(n===1||n%every===0) D.text(ctx,n===1?'f₀':n+'f₀',fr.X(n),fr.B+13,{align:'center',size:10.5,color:P.text3});
    const nz=A.filter(x=>x[1]>1e-9).length;
    D.text(ctx,`f₀ = ${si(S.f0,'Hz')}`,fr.R,fr.B+27,{align:'right',size:10.5,color:P.text3});
    ctx.lineCap='round';
    A.forEach(([n,a])=>{
      if(a<1e-9) return;
      const v=S.db?20*Math.log10(a/Math.SQRT2):a; if(S.db && v<yMin) return;
      ctx.lineWidth=5; ctx.strokeStyle=n===1?P.blue:P.purple;
      D.line(ctx,fr.X(n),fr.Y(Math.max(yMin,S.db?yMin:0)),fr.X(n),fr.Y(v));
      if(nz<=8 || n===1 || (n<=7 && n%2===1 && S.shape!=='saw')) D.text(ctx,S.db?fmtd(v,1):fmtd(a,2),fr.X(n),fr.Y(v)-10,{align:'center',size:10.5,weight:650,color:n===1?P.blue:P.purple});
    });
    ctx.lineCap='butt';
  });
  const ro={rms:UI.ro('Valeur efficace (somme)'),th:UI.ro('Valeur efficace du signal idéal'),pct:UI.ro('Puissance déjà captée','hl')};
  const upd=()=>{
    const A=amps(); const rmsN=Math.sqrt(A.reduce((s,[n,a])=>s+a*a/2,0));
    ro.rms.set(fmtd(rmsN,3)+' V');
    if(S.timbre){ ro.th.set('—'); ro.pct.set('—'); }
    else { const th=S.shape==='sq'?S.E:S.shape==='tri'?S.E/Math.sqrt(3):S.E/Math.sqrt(3); ro.th.set(fmtd(th,3)+' V'); const pc=100*rmsN*rmsN/(th*th); ro.pct.set((pc>99.95?fmtd(pc,2):fmtd(pc,1))+' %'); }
    stT.redraw(); stF.redraw();
    if(playing) restartSound();
  };
  const shapeSeg=UI.seg({label:'Signal', options:[['sq','Carré'],['tri','Triangle'],['saw','Dent de scie']], value:S.shape, onchange:v=>{S.shape=v; S.timbre=null; timbreSeg.set(null); upd();}});
  const timbreSeg=UI.seg({label:'Ou un timbre (la₃ = 440 Hz)', options:[['diapason','Diapason'],['flute','Flûte'],['guitare','Guitare'],['hautbois','Hautbois']], value:null, onchange:v=>{S.timbre=v; S.N=Math.max(S.N,TIMBRES[v].length); nSl.set(S.N); fSl.set(440); S.f0=440; shapeSeg.set(null); upd();}});
  const nSl=UI.slider({label:'Nombre d’harmoniques N', min:1, max:40, step:1, value:S.N, fmt:v=>v===1?'1 (fondamental seul)':String(v), oninput:v=>{S.N=v; upd();}});
  const fSl=UI.slider({label:'Fréquence du fondamental f₀', values:[110,220,262,330,440,523,880,1000], value:S.f0, fmt:v=>si(v,'Hz'), oninput:v=>{S.f0=v; upd();}});
  const dbSeg=UI.seg({label:'Échelle du spectre', options:[['lin','Linéaire (V)'],['db','dBV']], value:'lin', onchange:v=>{S.db=v==='db'; upd();}});
  // audio
  let playing=null;
  const owner={ onStop:()=>{ playing=null; play.innerHTML=ICON.sound+'Écouter'; } };
  const build=(ac,master)=>{
    const A=amps(); const N=A.length? A[A.length-1][0] : 1;
    const real=new Float32Array(N+1), imag=new Float32Array(N+1);
    A.forEach(([n,a])=>{ imag[n]=a; });
    const wave=ac.createPeriodicWave(real,imag,{disableNormalization:false});
    const o=ac.createOscillator(); o.setPeriodicWave(wave); o.frequency.value=S.f0;
    const g=ac.createGain(); g.gain.value=0.16; o.connect(g); g.connect(master); o.start();
    return {srcs:[o]};
  };
  let tmr=0;
  const restartSound=()=>{ clearTimeout(tmr); tmr=setTimeout(()=>{ if(!playing) return; playing=Snd.play(owner,build); if(playing) play.innerHTML=ICON.pause+'Arrêter'; },120); };
  const play=UI.btn('Écouter','sm primary',()=>{ if(playing){ Snd.stopAll(); return; } playing=Snd.play(owner,build); if(playing) play.innerHTML=ICON.pause+'Arrêter'; },ICON.sound);
  const steps=h('div',{class:'btn-row'}, UI.btn('Ajouter une harmonique','sm',()=>{ S.N=Math.min(40,S.N+1); nSl.set(S.N); upd(); },ICON.next), UI.btn('Fondamental seul','sm',()=>{ S.N=1; nSl.set(1); upd(); },ICON.reset), play,
    UI.btn('Figure 23','xs',()=>{ S.shape='tri'; S.timbre=null; S.N=9; S.f0=1000; S.db=true; shapeSeg.set('tri'); timbreSeg.set(null); nSl.set(9); fSl.set(1000); dbSeg.set('db'); upd(); }));
  m.append(h('div',{class:'sim-grid half'}, h('div',{class:'stage'},cvT), h('div',{class:'stage'},cvF)),
    h('div',{class:'ctls', style:{marginTop:'14px'}}, shapeSeg, timbreSeg, nSl, fSl, dbSeg), h('div',{style:{marginTop:'12px'}},steps),
    h('div',{class:'readouts', style:{marginTop:'12px'}}, ...Object.values(ro)),
    h('p',{class:'sim-note'},'Le pourcentage compare la puissance des N premières harmoniques à celle du signal complet. Avec le triangle, le fondamental seul en porte déjà 98,6 % ; avec le carré, seulement 81 %, d’où ses fronts raides qui réclament beaucoup d’harmoniques. Baisse le volume avant d’écouter.'));
  upd();
});

/* ---------- convertisseur V ↔ dBV ↔ dBµV ---------- */
sim('dbv', m=>{
  const vI=UI.input('Valeur efficace U','',{value:'1'});
  const uSel=h('select',{'aria-label':'Unité'}, ...[['V',1],['mV',1e-3],['µV',1e-6]].map(([u])=>h('option',{value:u, selected:u==='V'},u)));
  vI.querySelector('.f').append(uSel);
  const dI=UI.input('Niveau','dBV'), uI=UI.input('Niveau','dBµV');
  const out=h('div',{class:'expr', style:{marginTop:'12px'}});
  const K={V:1,mV:1e-3,'µV':1e-6};
  const show=(U,src)=>{
    const dbv=20*Math.log10(U), dbu=dbv+120;
    if(src!=='v'){ const u=U>=0.9995?'V':U>=0.9995e-3?'mV':'µV'; uSel.value=u; vI.inp.value=fmt(U/K[u],4).replace(/ /g,' '); }
    if(src!=='d') dI.inp.value=fmtd(dbv,2);
    if(src!=='u') uI.inp.value=fmtd(dbu,2);
    TeX.set(out, src==='d'||src==='u' ? `U=1~\\text{V}\\times 10^{${tn(dbv,2)}/20}=${tns(U,4)}~\\text{V}\\qquad U_{\\text{dBµV}}=U_{\\text{dBV}}+120=${tn(dbu,2)}` : `U_{\\text{dBV}}=20\\log\\left(\\frac{${tns(U,4)}~\\text{V}}{1~\\text{V}}\\right)=${tn(dbv,2)}~\\text{dBV}\\qquad U_{\\text{dBµV}}=${tn(dbv,2)}+120=${tn(dbu,2)}~\\text{dBµV}`, true);
  };
  const fromV=()=>{ const v=vI.val(); if(v>0) show(v*K[uSel.value],'v'); };
  vI.inp.addEventListener('input',fromV); uSel.addEventListener('change',fromV);
  dI.inp.addEventListener('input',()=>{ const d=dI.val(); if(isFinite(d)) show(10**(d/20),'d'); });
  uI.inp.addEventListener('input',()=>{ const d=uI.val(); if(isFinite(d)) show(10**((d-120)/20),'u'); });
  const chips=h('div',{class:'btn-row', style:{marginTop:'10px'}}, ...[[10,'10 V'],[1,'1 V'],[0.5,'0,5 V'],[0.224,'0 dBm / 50 Ω'],[0.1,'100 mV'],[0.0229,'Harmonique 5 (fig. 23)'],[1e-6,'1 µV']].map(([v,t])=>UI.btn(t,'xs',()=>show(v,''))));
  m.append(h('div',{class:'sim-grid', style:{gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))'}}, vI, dI, uI), out, chips);
  show(1,'');
});

/* ---------- RSB : analyseur de spectre ---------- */
sim('rsb', m=>{
  const S={sig:-20, noise:-71, req:30, fc:868.1};
  const cv=h('canvas',{style:{aspectRatio:'2.2'}});
  const rnd=seeded(7); const noiseTab=Array.from({length:601},()=>rnd());
  const st=Canv.make(cv,(ctx,w,hh,P)=>{
    const fr=scopeScreen(ctx,w,hh,{pad:10}); // grille 10 × 8 divisions
    const ref=0, dbdiv=10; // haut = 0 dBm, 10 dB/div, bas = -80 dBm
    const Y=d=>4-(ref-d)/dbdiv;
    // plancher de bruit
    ctx.strokeStyle='#ffd60a'; ctx.lineWidth=1.4; ctx.shadowColor='#ffd60a'; ctx.shadowBlur=5; ctx.beginPath();
    for(let i=0;i<=600;i++){ const x=10*i/600; const dx=(x-5)*12; // en "kHz" autour de fc
      let d=S.noise + (noiseTab[i]-0.5)*6;
      const pk=S.sig-S.noise; d=Math.max(d, S.noise + pk*Math.exp(-(dx*dx)/(2*1.2*1.2)));
      const y=clamp(Y(d),-4,4); i?ctx.lineTo(fr.X(x),fr.Y(y)):ctx.moveTo(fr.X(x),fr.Y(y)); }
    ctx.stroke(); ctx.shadowBlur=0;
    // marqueurs
    const mk=(x,d,col,lab)=>{ const y=Y(d); ctx.fillStyle=col; ctx.beginPath(); ctx.moveTo(fr.X(x),fr.Y(y)-2); ctx.lineTo(fr.X(x)-6,fr.Y(y)-12); ctx.lineTo(fr.X(x)+6,fr.Y(y)-12); ctx.closePath(); ctx.fill(); D.text(ctx,lab,fr.X(x)+9,fr.Y(y)-12,{color:'#fff',size:11.5,weight:650,bg:'rgba(0,0,0,.55)'}); };
    mk(5,S.sig,'#ff6ad5',`M1 ${fmtd(S.sig,1)} dBm`);
    mk(8.2,S.noise,'#5ac8fa',`M2 ${fmtd(S.noise,1)} dBm`);
    // flèche RSB
    ctx.lineWidth=1.6; D.darrow(ctx,fr.X(6.6),fr.Y(Y(S.sig)),fr.X(6.6),fr.Y(clamp(Y(S.noise),-4,4)),8,'#30d158');
    D.text(ctx,`RSB = ${fmtd(S.sig-S.noise,1)} dB`,fr.X(6.6)+8,fr.Y((Y(S.sig)+clamp(Y(S.noise),-4,4))/2),{color:'#30d158',weight:750,size:13});
    D.text(ctx,`Ref 0 dBm · 10 dB/div · Center ${fmtd(S.fc,1)} MHz · Span 100 kHz`,fr.L+6,fr.T+12,{color:'#fff',size:11,weight:600,bg:'rgba(0,0,0,.6)'});
  });
  const roR=UI.ro('RSB mesuré','hl'), roV=UI.ro('Verdict'), roP=UI.ro('Rapport des puissances P_S / P_B');
  const upd=()=>{ const r=S.sig-S.noise; roR.set(fmtd(r,1)+' dB'); roP.set('≈ '+fmt(10**(r/10),3)); const ok=r>=S.req; roV.set(ok?`Validé ✓ (${fmtd(r,0)} ≥ ${S.req} dB)`:`Refusé ✗ (${fmtd(r,0)} < ${S.req} dB)`); roV.cls(ok?'good':'bad'); st.redraw(); };
  const scr=h('div',{class:'scope'}, h('div',{class:'screen'},cv));
  // calculateur tension
  const uS=UI.input('U_S (signal)','mV',{value:'50'}), uB=UI.input('U_B (bruit)','mV',{value:'2'});
  const out=h('div',{class:'expr', style:{marginTop:'12px'}});
  const calc=()=>{ const a=uS.val(), b=uB.val(); if(!(a>0&&b>0)) return; const r=20*Math.log10(a/b);
    TeX.set(out,`\\text{RSB}_{\\text{dB}}=20\\log\\left(\\frac{U_S}{U_B}\\right)=20\\log\\left(\\frac{${tns(a,4)}}{${tns(b,4)}}\\right)\\approx ${tn(r,1)}~\\text{dB}\\ \\Rightarrow\\ \\text{${r>=S.req?'validé':'refusé'} pour une exigence de }${S.req}~\\text{dB}`,true); };
  uS.inp.addEventListener('input',calc); uB.inp.addEventListener('input',calc);
  m.append(h('div',{class:'sim-grid split'}, h('div',{},scr),
    h('div',{class:'ctls one'},
      UI.slider({label:'Niveau du signal (M1)', min:-60, max:0, step:1, value:S.sig, fmt:v=>v+' dBm', oninput:v=>{S.sig=v; upd(); calc();}}),
      UI.slider({label:'Plancher de bruit (M2)', min:-80, max:-30, step:1, value:S.noise, fmt:v=>v+' dBm', oninput:v=>{S.noise=v; upd();}}),
      UI.seg({label:'Exigence du cahier des charges', options:[['20','20 dB'],['30','30 dB'],['40','40 dB']], value:'30', onchange:v=>{S.req=Number(v); upd(); calc();}}),
      h('div',{class:'readouts'}, roR, roP, roV))),
    h('h5',{style:{margin:'22px 0 8px', font:'700 16px var(--font-display)'}},'Calculateur : RSB à partir des tensions efficaces'),
    h('div',{class:'sim-grid half'}, uS, uB), out);
  upd(); calc();
});
