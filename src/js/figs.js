/* ============================================================
   Figures statiques (dessinées en canvas, adaptées au thème)
   ============================================================ */
const PI=Math.PI;
const piLabels={0.5:'π/2',1:'π',1.5:'3π/2',2:'2π',3:'3π',4:'4π',2.5:'5π/2',3.5:'7π/2'};

/* écran d'oscilloscope : renvoie un repère en divisions (x 0..10, y -4..4) */
function scopeScreen(ctx,w,h,o={}){
  ctx.fillStyle='#0a0e13'; ctx.fillRect(0,0,w,h);
  const pad=o.pad??10;
  const fr=D.frame(w,h,[pad,pad,pad,pad],0,10,-4,4);
  ctx.strokeStyle='rgba(255,255,255,.12)'; ctx.lineWidth=1;
  for(let i=0;i<=10;i++) D.line(ctx,fr.X(i),fr.T,fr.X(i),fr.B);
  for(let j=-4;j<=4;j++) D.line(ctx,fr.L,fr.Y(j),fr.R,fr.Y(j));
  ctx.strokeStyle='rgba(255,255,255,.30)';
  D.line(ctx,fr.X(5),fr.T,fr.X(5),fr.B); D.line(ctx,fr.L,fr.Y(0),fr.R,fr.Y(0));
  for(let i=0;i<=50;i++){ const x=fr.X(i/5); D.line(ctx,x,fr.Y(0)-3,x,fr.Y(0)+3); }
  for(let j=0;j<=40;j++){ const y=fr.Y(-4+j/5); D.line(ctx,fr.X(5)-3,y,fr.X(5)+3,y); }
  return fr;
}
function groundMark(ctx,fr,ydiv,col,label){
  const y=fr.Y(ydiv), x=fr.L;
  ctx.fillStyle=col; ctx.beginPath(); ctx.moveTo(x-1,y-7); ctx.lineTo(x+9,y); ctx.lineTo(x-1,y+7); ctx.closePath(); ctx.fill();
  D.text(ctx,label,x+2.5,y+0.5,{color:'#000',size:9.5,weight:800,align:'center'});
}

fig('cossin',(ctx,w,h,P)=>{
  const fr=D.frame(w,h,[22,22,30,34],0,4*PI,-1.35,1.35);
  ctx.save(); ctx.strokeStyle=P.line; D.dash(ctx); [1,-1].forEach(y=>D.line(ctx,fr.L,fr.Y(y),fr.R,fr.Y(y))); ctx.restore();
  D.axes(ctx,fr,{xl:'x (rad)'});
  [0.5,1,1.5,2,3,4].forEach(k=>{ const x=fr.X(k*PI); ctx.strokeStyle=P.text2; D.line(ctx,x,fr.Y(0)-4,x,fr.Y(0)+4); D.text(ctx,piLabels[k],x,fr.Y(0)+15,{align:'center',size:12,color:P.text2}); });
  D.text(ctx,'1',fr.X(0)-8,fr.Y(1),{align:'right',size:12,color:P.text2}); D.text(ctx,'−1',fr.X(0)-8,fr.Y(-1),{align:'right',size:12,color:P.text2});
  ctx.lineWidth=2.6; ctx.strokeStyle=P.blue; D.fn(ctx,Math.cos,fr,0,4*PI);
  ctx.strokeStyle=P.red; D.fn(ctx,Math.sin,fr,0,4*PI);
  D.text(ctx,'cos x',fr.X(0.12),fr.Y(1.22),{color:P.blue,weight:650,italic:true});
  D.text(ctx,'sin x',fr.X(0.62*PI),fr.Y(1.22),{color:P.red,weight:650,italic:true});
  ctx.lineWidth=2; D.arrow(ctx,fr.X(0),fr.Y(0.8),fr.X(PI/2),fr.Y(0.8),8,P.green);
  D.text(ctx,'décalage π/2',fr.X(PI/4),fr.Y(0.62),{align:'center',color:P.green,size:12,weight:600,bg:P.surface});
  ctx.lineWidth=1.5; D.darrow(ctx,fr.X(0),fr.Y(-1.22),fr.X(2*PI),fr.Y(-1.22),8,P.text2);
  D.text(ctx,'période 2π',fr.X(PI),fr.Y(-1.22),{align:'center',color:P.text2,size:12,bg:P.surface});
});

fig('veccoord',(ctx,w,h,P)=>{
  const fr=D.frame(w,h,[24,24,28,30],-0.5,6,-0.5,4.6);
  D.axes(ctx,fr,{xl:'x',yl:'y'});
  const ux=4.6, uy=3.4;
  ctx.save(); ctx.strokeStyle=P.text3; D.dash(ctx); D.line(ctx,fr.X(ux),fr.Y(0),fr.X(ux),fr.Y(uy)); D.line(ctx,fr.X(0),fr.Y(uy),fr.X(ux),fr.Y(uy)); ctx.restore();
  ctx.lineWidth=4; ctx.strokeStyle=P.green; D.line(ctx,fr.X(0),fr.Y(0),fr.X(ux),fr.Y(0));
  ctx.strokeStyle=P.red; D.line(ctx,fr.X(0),fr.Y(0),fr.X(0),fr.Y(uy));
  ctx.lineWidth=2.6; D.arrow(ctx,fr.X(0),fr.Y(0),fr.X(ux),fr.Y(uy),12,P.blue);
  const a=Math.atan2(uy,ux); ctx.strokeStyle=P.text; ctx.lineWidth=1.5; ctx.beginPath(); ctx.arc(fr.X(0),fr.Y(0),36,-a,0); ctx.stroke();
  D.text(ctx,'θ',fr.X(0)+46,fr.Y(0)-12,{italic:true,size:14});
  D.text(ctx,'u⃗',fr.X(ux*0.48)-6,fr.Y(uy*0.48)-14,{color:P.blue,size:16,weight:700,italic:true});
  D.text(ctx,'x = ‖u⃗‖ cos θ',fr.X(ux/2),fr.Y(0)+16,{align:'center',color:P.green,size:12.5,weight:600});
  D.text(ctx,'y = ‖u⃗‖ sin θ',fr.X(0)+8,fr.Y(uy*0.55),{color:P.red,size:12.5,weight:600});
});

fig('vecsum',(ctx,w,h,P)=>{
  const fr=D.frame(w,h,[24,24,28,30],-0.4,8,-0.6,5);
  D.axes(ctx,fr,{});
  const u=[5,1], v=[2,3.2], s=[u[0]+v[0],u[1]+v[1]];
  ctx.lineWidth=2; ctx.globalAlpha=.45; D.dash(ctx);
  D.arrow(ctx,fr.X(0),fr.Y(0),fr.X(v[0]),fr.Y(v[1]),10,P.red);
  D.arrow(ctx,fr.X(v[0]),fr.Y(v[1]),fr.X(s[0]),fr.Y(s[1]),10,P.blue);
  D.dash(ctx,false); ctx.globalAlpha=1; ctx.lineWidth=2.6;
  D.arrow(ctx,fr.X(0),fr.Y(0),fr.X(u[0]),fr.Y(u[1]),11,P.blue);
  D.arrow(ctx,fr.X(u[0]),fr.Y(u[1]),fr.X(s[0]),fr.Y(s[1]),11,P.red);
  D.arrow(ctx,fr.X(0),fr.Y(0),fr.X(s[0]),fr.Y(s[1]),12,P.green);
  D.text(ctx,'u⃗',fr.X(2.6),fr.Y(0.5)+14,{color:P.blue,size:15,weight:700,italic:true});
  D.text(ctx,'v⃗',fr.X(6.3)+12,fr.Y(2.5),{color:P.red,size:15,weight:700,italic:true});
  D.text(ctx,'u⃗ + v⃗',fr.X(3.1)-6,fr.Y(2.6)-8,{color:P.green,size:14,weight:700,italic:true,align:'right'});
});

function dcac(ctx,w,h,P,ac){
  const fr=scopeScreen(ctx,w,h,{pad:8});
  const g = ac?0:-3;
  const f=x=> g + (ac?0:2) + 1.5*Math.sin(x/5*2*TAU);
  if(!ac){ ctx.save(); ctx.strokeStyle='#30d158'; D.dash(ctx); ctx.lineWidth=1.5; D.line(ctx,fr.L,fr.Y(-1),fr.R,fr.Y(-1)); ctx.restore();
    ctx.lineWidth=1.8; D.darrow(ctx,fr.X(0.9),fr.Y(-3),fr.X(0.9),fr.Y(-1),7,'#30d158'); D.text(ctx,'U₀',fr.X(1.05),fr.Y(-2),{color:'#30d158',size:13,weight:700,italic:true}); }
  ctx.lineWidth=2.4; ctx.strokeStyle=P.ch1; ctx.shadowColor=P.ch1; ctx.shadowBlur=6; D.fn(ctx,f,fr,0,10); ctx.shadowBlur=0;
  groundMark(ctx,fr,g,P.ch1,'1');
  D.text(ctx,ac?'Mode AC · CH1 1 V/div':'Mode DC · CH1 1 V/div',fr.R-6,fr.T+12,{align:'right',color:'#e5e5ea',size:11.5,weight:650,bg:'rgba(0,0,0,.55)'});
}
fig('dcmode',(ctx,w,h,P)=>dcac(ctx,w,h,P,false));
fig('acmode',(ctx,w,h,P)=>dcac(ctx,w,h,P,true));

fig('usq',(ctx,w,h,P)=>{
  const fr=D.frame(w,h,[20,90,22,30],0,4*PI,-1.15,1.25);
  D.axes(ctx,fr,{xl:'t'});
  ctx.save(); ctx.strokeStyle=P.orange; ctx.lineWidth=2; D.dash(ctx); D.line(ctx,fr.L,fr.Y(.5),fr.R,fr.Y(.5)); ctx.restore();
  D.text(ctx,'⟨u²⟩ = Û²/2',fr.R+6,fr.Y(.5),{color:P.orange,size:13,weight:650,italic:true});
  ctx.lineWidth=2.4; ctx.strokeStyle=P.blue; D.fn(ctx,x=>0.75*Math.sin(x),fr,0,4*PI);
  ctx.strokeStyle=P.red; D.fn(ctx,x=>Math.sin(x)**2,fr,0,4*PI);
  D.text(ctx,'u²(t)',fr.X(PI/2),fr.Y(1.15),{color:P.red,size:13,weight:700,italic:true,align:'center'});
  D.text(ctx,'u(t)',fr.X(1.5*PI),fr.Y(-0.98),{color:P.blue,size:13,weight:700,italic:true,align:'center'});
});

fig('bfhf',(ctx,w,h,P)=>{
  const half=w/2, cy=h/2;
  const draw=(x0,kind)=>{
    const sc=Math.min(1, half/380);
    ctx.save(); ctx.translate(x0,cy); ctx.scale(sc,sc);
    ctx.strokeStyle=P.text; ctx.fillStyle=P.text; ctx.lineWidth=2.2;
    if(kind==='C'){ D.line(ctx,10,0,48,0); D.line(ctx,48,-18,48,18); D.line(ctx,58,-18,58,18); D.line(ctx,58,0,96,0);
      D.text(ctx,'C',53,-30,{align:'center',italic:true,size:15,weight:650}); D.text(ctx,'condensateur',53,34,{align:'center',size:12.5,color:P.text2}); }
    else { D.line(ctx,10,0,36,0); ctx.fillRect(36,-9,36,18); D.line(ctx,72,0,96,0);
      D.text(ctx,'L',54,-24,{align:'center',italic:true,size:15,weight:650}); D.text(ctx,'bobine',54,34,{align:'center',size:12.5,color:P.text2}); }
    ctx.lineWidth=1.6;
    D.arrow(ctx,110,-6,165,-34,8,P.blue); D.arrow(ctx,110,6,165,34,8,P.red);
    D.text(ctx,'BF',132,-36,{color:P.blue,weight:750,size:12.5,align:'center'}); D.text(ctx,'HF',132,38,{color:P.red,weight:750,size:12.5,align:'center'});
    ctx.strokeStyle=P.text; ctx.lineWidth=2.4;
    const open=(y)=>{ D.line(ctx,180,y,222,y); D.line(ctx,248,y,290,y); D.dot(ctx,222,y,3,P.text); D.dot(ctx,248,y,3,P.text); };
    const wire=(y)=>{ D.line(ctx,180,y,290,y); };
    const top = kind==='C' ? 'ouvert':'fil', bot = kind==='C' ? 'fil':'ouvert';
    (top==='ouvert'?open:wire)(-36); (bot==='ouvert'?open:wire)(36);
    D.text(ctx,top==='ouvert'?'interrupteur ouvert':'fil',300,-36,{size:12.5,weight:600,color:P.text2});
    D.text(ctx,bot==='ouvert'?'interrupteur ouvert':'fil',300,36,{size:12.5,weight:600,color:P.text2});
    ctx.restore();
  };
  draw(8,'C'); draw(half+8,'L');
});

function seeded(seed){ let s=seed; return ()=>{ s=(s*16807)%2147483647; return (s-1)/2147483646; }; }
fig('types',(ctx,w,h,P)=>{
  const n=4, pw=w/n;
  const names=['Périodique (sinusoïdal)','Périodique (rectangulaire)','Non périodique (transitoire)','Aléatoire (bruit)'];
  const rnd=seeded(7); const noise=Array.from({length:60},()=>rnd()*2-1);
  const fns=[x=>Math.sin(x*TAU*3), x=>((x*3)%1)<0.5?0.85:-0.85, x=>Math.exp(-x*4)*Math.cos(x*TAU*5), x=>{const i=Math.min(59,Math.floor(x*59)); const t=x*59-i; return 0.85*(noise[i]*(1-t)+noise[Math.min(59,i+1)]*t);}];
  for(let k=0;k<n;k++){
    ctx.save(); ctx.translate(k*pw,0);
    const fr=D.frame(pw,h,[12,14,30,14],0,1,-1.15,1.15);
    D.axes(ctx,fr,{xl:'t'});
    ctx.lineWidth=2; ctx.strokeStyle=P.blue; D.fn(ctx,fns[k],fr,0,1,k===1?2000:500);
    D.text(ctx,names[k],pw/2,h-10,{align:'center',size:Math.max(10,Math.min(12.5,pw/17)),color:P.text2,weight:600});
    ctx.restore();
  }
});

function mini(f){ return (ctx,w,h,P)=>{ const fr=D.frame(w,h,[4,2,4,2],0,1,-1.1,1.1); ctx.strokeStyle=P.line; ctx.lineWidth=1; D.line(ctx,fr.L,fr.Y(0),fr.R,fr.Y(0)); ctx.strokeStyle=P.blue; ctx.lineWidth=2; D.fn(ctx,f,fr,0,1,800); }; }
fig('mini-sin',mini(x=>Math.sin(x*TAU*2)));
fig('mini-sq',mini(x=>((x*2)%1)<0.5?0.9:-0.9));
fig('mini-tri',mini(x=>{const p=(x*2+0.25)%1; return 0.9*(p<0.5?4*p-1:3-4*p);}));
fig('mini-rect',(ctx,w,h,P)=>{ const fr=D.frame(w,h,[4,2,4,2],0,1,-0.15,1.1); ctx.strokeStyle=P.line; ctx.lineWidth=1; D.line(ctx,fr.L,fr.Y(0),fr.R,fr.Y(0)); ctx.strokeStyle=P.blue; ctx.lineWidth=2; D.fn(ctx,x=>((x*2.5)%1)<0.35?0.95:0.02,fr,0,1,800); });

/* texte avec indice : f_C, U_0… */
function subText(ctx, base, sub, x, y, o={}){
  const size=o.size||13, fam='-apple-system,BlinkMacSystemFont,"Segoe UI Variable Text","Segoe UI",system-ui,sans-serif';
  ctx.save();
  ctx.font=`italic ${o.weight||500} ${size}px ${fam}`; const wb=ctx.measureText(base).width;
  ctx.font=`${o.weight||500} ${size*0.72}px ${fam}`; const ws=ctx.measureText(sub).width;
  const x0 = o.align==='left' ? x : x-(wb+ws)/2;
  ctx.restore();
  D.text(ctx,base,x0,y,{...o,align:'left',italic:true});
  D.text(ctx,sub,x0+wb+0.5,y+size*0.32,{...o,align:'left',size:size*0.72,italic:false});
}

fig('f19t',(ctx,w,h,P)=>{
  const fr=D.frame(w,h,[22,26,30,34],0,8.6,-1.4,3.9);
  ctx.save(); ctx.strokeStyle=P.line; [ -1,1,2,3].forEach(y=>D.line(ctx,fr.L,fr.Y(y),fr.R,fr.Y(y))); ctx.restore();
  D.axes(ctx,fr,{xl:'t (ms)',yl:'u (V)'});
  [2,4,6,8].forEach(t=>D.text(ctx,String(t),fr.X(t),fr.Y(0)+14,{align:'center',size:12,color:P.text2}));
  [-1,1,2,3].forEach(y=>D.text(ctx,String(y).replace('-','−'),fr.L-8,fr.Y(y),{align:'right',size:12,color:P.text2}));
  ctx.save(); ctx.strokeStyle=P.text3; D.dash(ctx); D.line(ctx,fr.L,fr.Y(1.5),fr.R,fr.Y(1.5)); ctx.restore();
  ctx.lineWidth=2.4; ctx.strokeStyle=P.blue; D.fn(ctx,t=>1.5+2*Math.cos(TAU*0.5*t),fr,0,8.3);
});
fig('f19f',(ctx,w,h,P)=>{
  const fr=D.frame(w,h,[22,40,30,34],0,1150,0,3.6);
  ctx.save(); ctx.strokeStyle=P.line; [1,2,3].forEach(y=>D.line(ctx,fr.L,fr.Y(y),fr.R,fr.Y(y))); ctx.restore();
  D.axes(ctx,fr,{xl:'f (Hz)',yl:'amplitude (V)'});
  [250,500,750,1000].forEach(f=>D.text(ctx,String(f),fr.X(f),fr.Y(0)+14,{align:'center',size:12,color:P.text2}));
  [1,2,3].forEach(y=>D.text(ctx,String(y),fr.L-8,fr.Y(y),{align:'right',size:12,color:P.text2}));
  ctx.lineCap='butt'; ctx.lineWidth=6;
  ctx.strokeStyle=P.orange; D.line(ctx,fr.X(0)+3,fr.Y(0),fr.X(0)+3,fr.Y(1.5));
  ctx.strokeStyle=P.blue; D.line(ctx,fr.X(500),fr.Y(0),fr.X(500),fr.Y(2));
  D.text(ctx,'U₀ = 1,5 V',fr.X(0)+12,fr.Y(1.5),{color:P.orange,size:12.5,weight:650});
  D.text(ctx,'Û = 2 V à f₀ = 500 Hz',fr.X(500),fr.Y(2)-14,{color:P.blue,size:12.5,weight:650,align:'center'});
});

fig('timbre',(ctx,w,h,P)=>{
  const sets=[['Diapason',[1]],['Flûte',[1,.45,.2,.05]],['Guitare',[1,.8,.62,.65,.3,.25,.18,.12]]];
  const pw=w/3;
  sets.forEach(([name,amps],k)=>{
    ctx.save(); ctx.translate(k*pw,0);
    const fr=D.frame(pw,h,[28,22,30,16],0,3900,0,1.12);
    D.axes(ctx,fr,{yAxis:true});
    [440,1760,3520].forEach(f=>{ D.text(ctx,String(f).replace(/(\d)(\d{3})$/,'$1 $2'),fr.X(f),fr.Y(0)+12,{align:'center',size:10.5,color:P.text2}); });
    D.text(ctx,'f (Hz)',fr.R+8,fr.Y(0)+24,{align:'right',size:11.5,italic:true,color:P.text2});
    ctx.lineWidth=Math.max(3,pw/80); ctx.lineCap='butt'; ctx.strokeStyle=P.blue;
    amps.forEach((a,i)=>D.line(ctx,fr.X(440*(i+1)),fr.Y(0),fr.X(440*(i+1)),fr.Y(a)));
    D.text(ctx,name,pw/2,12,{align:'center',weight:700,size:13.5});
    ctx.restore();
  });
});

fig('bandwidth',(ctx,w,h,P)=>{
  const fr=D.frame(w,h,[34,30,30,30],0,10,0,1.25);
  D.axes(ctx,fr,{xl:'f',yl:'niveau'});
  const sh=x=>0.06+0.94*Math.exp(-Math.pow(Math.abs(x-5)/1.35,6));
  ctx.beginPath(); ctx.moveTo(fr.X(1.5),fr.Y(0)); for(let i=0;i<=300;i++){ const x=1.5+7*i/300; ctx.lineTo(fr.X(x),fr.Y(sh(x))); } ctx.lineTo(fr.X(8.5),fr.Y(0)); ctx.closePath();
  ctx.fillStyle=P.dark?'rgba(10,132,255,.22)':'rgba(0,113,227,.14)'; ctx.fill();
  ctx.strokeStyle=P.blue; ctx.lineWidth=2.4; D.fn(ctx,sh,fr,1.5,8.5);
  ctx.save(); ctx.strokeStyle=P.text3; D.dash(ctx); [3.75,6.25].forEach(x=>D.line(ctx,fr.X(x),fr.Y(0),fr.X(x),fr.Y(1.12))); ctx.restore();
  ctx.lineWidth=1.8; D.darrow(ctx,fr.X(3.75),fr.Y(1.1),fr.X(6.25),fr.Y(1.1),8,P.red);
  D.text(ctx,'encombrement B',fr.X(5),fr.Y(1.1)-12,{align:'center',color:P.red,weight:650,size:13});
  [[3.75,'min'],[5,'C'],[6.25,'max']].forEach(([x,t])=>{ ctx.strokeStyle=P.text2; D.line(ctx,fr.X(x),fr.Y(0)-4,fr.X(x),fr.Y(0)+4); subText(ctx,'f',t,fr.X(x),fr.Y(0)+15,{size:13,color:P.text2}); });
});
