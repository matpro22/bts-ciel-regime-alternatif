/* ============================================================
   Entraînement : quiz, exercices pas à pas, flashcards
   ============================================================ */
const CH = {ch1:'I · Cosinus et sinus', ch2:'II · Vecteurs', ch3:'III · Complexes', ch4:'IV · Dérivée', ch5:'V · Tension sinusoïdale', ch6:'VI · Période, fréquence', ch7:'VII · Oscilloscope', ch8:'VIII · Moyenne, efficace', ch9:'IX · Notation complexe', ch10:'X · Impédances', ch11:'XI · Puissance, dBm', ch12:'XII · Représentation temporelle', ch13:'XIII · Spectre, dBV', ch14:'XIV · Bruit, RSB'};

/* ---------------------------------------------------------------- QUIZ */
const QUIZ = {
A:{ title:'Quiz · Rappels de maths', items:[
  {q:'Combien vaut \\(60°\\) en radians ?', o:['\\(\\pi/3\\)','\\(\\pi/6\\)','\\(2\\pi/3\\)','\\(60\\pi\\)'], a:0, e:'On multiplie par \\(\\frac{\\pi}{180}\\) : \\(60\\times\\frac{\\pi}{180}=\\frac{\\pi}{3}\\). Repère : 180° = π, et 60° en est le tiers.', ch:'ch1'},
  {q:'Que vaut \\(\\cos(\\pi/2)\\) ?', o:['0','1','−1','\\(\\frac{\\sqrt{2}}{2}\\)'], a:0, e:'À \\(\\pi/2\\), le point \\(M\\) est tout en haut du cercle : son abscisse (le cosinus) est nulle, son ordonnée (le sinus) vaut 1.', ch:'ch1'},
  {q:'Quelle égalité est vraie pour tout \\(x\\) ?', o:['\\(\\sin x=\\cos\\left(x-\\frac{\\pi}{2}\\right)\\)','\\(\\sin x=\\cos\\left(x+\\frac{\\pi}{2}\\right)\\)','\\(\\cos(-x)=-\\cos x\\)','\\(\\cos^2x-\\sin^2x=1\\)'], a:0, e:'Le sinus est un cosinus <b>en retard</b> d’un quart de tour : \\(\\sin x=\\cos(x-\\pi/2)\\). C’est ce qui permet d’écrire toute sinusoïde avec un cos. Et attention : \\(\\cos^2x+\\sin^2x=1\\) (avec un +).', ch:'ch1'},
  {q:'Deux sons de 440 Hz et 444 Hz jouent ensemble. Que perçoit-on ?', o:['Un son à 442 Hz dont le volume varie 4 fois par seconde','Un son à 884 Hz','Deux sons distincts et stables','Un son à 4 Hz'], a:0, e:'C’est le phénomène de <b>battements</b> : la somme oscille à la fréquence moyenne (442 Hz) et son enveloppe varie à la fréquence de l’écart, \\(\\Delta f=4~\\mathrm{Hz}\\).', ch:'ch1'},
  {q:'Le vecteur \\(\\vec{v}\\) a pour coordonnées \\((3\\,;\\,4)\\). Quelle est sa norme ?', o:['5','7','25','1'], a:0, e:'Pythagore : \\(\\|\\vec{v}\\|=\\sqrt{3^2+4^2}=\\sqrt{25}=5\\).', ch:'ch2'},
  {q:'Que vaut \\(j^2\\) ?', o:['−1','1','\\(j\\)','0'], a:0, e:'Par définition, \\(j\\) est le nombre tel que \\(j^2=-1\\). En électronique on écrit \\(j\\) (et non \\(i\\)) pour ne pas confondre avec le courant.', ch:'ch3'},
  {q:'Quel est le module de \\(\\underline{z}=3-4j\\) ?', o:['5','−1','7','\\(\\sqrt{7}\\)'], a:0, e:'\\(|\\underline{z}|=\\sqrt{a^2+b^2}=\\sqrt{9+16}=5\\). Le signe de \\(b\\) ne change rien au module (on l’élève au carré).', ch:'ch3'},
  {q:'Quel est l’argument de \\(\\underline{z}=-2j\\) ?', o:['\\(-\\pi/2\\)','\\(\\pi/2\\)','\\(\\pi\\)','0'], a:0, e:'\\(-2j\\) est sur l’axe imaginaire, <b>vers le bas</b> : son argument est \\(-\\pi/2\\) (ou \\(3\\pi/2\\), c’est le même angle).', ch:'ch3'},
  {q:'\\(\\underline{z}_1=[2\\,;\\,\\pi/6]\\) et \\(\\underline{z}_2=[3\\,;\\,\\pi/3]\\). Que vaut \\(\\underline{z}_1\\times\\underline{z}_2\\) ?', o:['\\([6\\,;\\,\\pi/2]\\)','\\([5\\,;\\,\\pi/2]\\)','\\([6\\,;\\,\\pi/18]\\)','\\([5\\,;\\,\\pi/18]\\)'], a:0, e:'Pour un produit : on <b>multiplie les modules</b> (2 × 3 = 6) et on <b>additionne les arguments</b> (\\(\\pi/6+\\pi/3=\\pi/2\\)).', ch:'ch3'},
  {q:'Multiplier un complexe par \\(j\\) revient à…', o:['le faire tourner de \\(+90°\\)','le faire tourner de \\(-90°\\)','changer son module','prendre son conjugué'], a:0, e:'\\(j=e^{j\\pi/2}\\) : module 1, argument \\(\\pi/2\\). Multiplier par \\(j\\) garde le module et ajoute \\(\\pi/2\\) à l’argument : un quart de tour dans le sens direct.', ch:'ch3'},
  {q:'Sur une courbe, la dérivée en un point est…', o:['la pente de la tangente en ce point','la valeur de la fonction en ce point','l’aire sous la courbe','toujours positive'], a:0, e:'La dérivée mesure la <b>vitesse de variation</b> : c’est le coefficient directeur de la tangente. Positive quand la courbe monte, négative quand elle descend, nulle à un sommet.', ch:'ch4'},
  {q:'Quelle est la dérivée de \\(u(t)=\\cos(\\omega t)\\) ?', o:['\\(-\\omega\\sin(\\omega t)\\)','\\(\\omega\\sin(\\omega t)\\)','\\(-\\sin(\\omega t)\\)','\\(\\omega\\cos(\\omega t)\\)'], a:0, e:'\\((\\cos(\\omega t))\'=-\\omega\\sin(\\omega t)\\). N’oublie pas le facteur \\(\\omega\\) qui vient de la dérivée de l’intérieur.', ch:'ch4'}
]},
B:{ title:'Quiz · Le régime sinusoïdal', items:[
  {q:'Pour \\(u(t)=12\\cos(314t+\\pi/4)\\) (en V), que vaut l’amplitude \\(\\hat{U}\\) ?', o:['12 V','24 V','8,5 V','314 V'], a:0, e:'L’amplitude est le nombre devant le cosinus : \\(\\hat{U}=12~\\mathrm{V}\\). La valeur crête à crête vaut \\(U_{cc}=2\\hat{U}=24~\\mathrm{V}\\) et la valeur efficace \\(12/\\sqrt{2}\\approx 8{,}5~\\mathrm{V}\\).', ch:'ch5'},
  {q:'Pour \\(u(t)=12\\cos(314t+\\pi/4)\\), quelle est la fréquence ?', o:['50 Hz','314 Hz','100 Hz','20 ms'], a:0, e:'\\(\\omega=314~\\mathrm{rad/s}\\), donc \\(f=\\frac{\\omega}{2\\pi}=\\frac{314}{6{,}28}\\approx 50~\\mathrm{Hz}\\). C’est la fréquence du secteur.', ch:'ch6'},
  {q:'Un signal a une période \\(T=0{,}5~\\mathrm{ms}\\). Sa fréquence vaut…', o:['2 kHz','500 Hz','2 Hz','0,5 kHz'], a:0, e:'\\(f=\\frac{1}{T}=\\frac{1}{0{,}5\\times 10^{-3}}=2000~\\mathrm{Hz}=2~\\mathrm{kHz}\\). Rappel : période en ms ↔ fréquence en kHz.', ch:'ch6'},
  {q:'Oscilloscope à 2 V/div : le signal occupe 5,2 divisions crête à crête. Que vaut \\(\\hat{U}\\) ?', o:['5,2 V','10,4 V','2,6 V','20,8 V'], a:0, e:'\\(U_{cc}=5{,}2\\times 2=10{,}4~\\mathrm{V}\\), donc \\(\\hat{U}=U_{cc}/2=5{,}2~\\mathrm{V}\\). Piège classique : ne pas confondre \\(U_{cc}\\) et \\(\\hat{U}\\).', ch:'ch7'},
  {q:'Base de temps 0,5 ms/div, une période occupe 4 divisions. Quelle est la fréquence ?', o:['500 Hz','2 kHz','2 ms','250 Hz'], a:0, e:'\\(T=4\\times 0{,}5=2~\\mathrm{ms}\\), donc \\(f=1/T=500~\\mathrm{Hz}\\).', ch:'ch7'},
  {q:'Deux sinusoïdes de période 8 div sont décalées de 2 div ; \\(u_2\\) atteint son maximum <b>après</b> \\(u_1\\). Le déphasage de \\(u_2\\) par rapport à \\(u_1\\) vaut…', o:['\\(-\\pi/2\\) (retard)','\\(+\\pi/2\\) (avance)','\\(-\\pi/4\\)','\\(\\pi\\)'], a:0, e:'\\(|\\Delta\\varphi|=2\\pi\\times\\frac{2}{8}=\\frac{\\pi}{2}\\). \\(u_2\\) arrive après : il est <b>en retard</b>, donc \\(\\Delta\\varphi=-\\pi/2\\). Les signaux sont en quadrature.', ch:'ch7'},
  {q:'Pour mesurer correctement une tension qui contient une composante continue, on règle l’oscilloscope en couplage…', o:['DC','AC','GND','peu importe'], a:0, e:'Le mode <b>DC</b> affiche la tension complète. Le mode AC supprime la composante continue : utile pour zoomer sur une ondulation, mais pas pour mesurer.', ch:'ch7'},
  {q:'Quelle est la valeur moyenne de \\(u(t)=3+5\\cos(\\omega t)\\) ?', o:['3 V','0 V','5 V','8 V'], a:0, e:'La moyenne d’un cosinus est nulle sur une période. Il reste la composante continue : \\(\\langle u\\rangle=3~\\mathrm{V}\\).', ch:'ch8'},
  {q:'Le secteur est annoncé à 230 V. Que vaut son amplitude ?', o:['≈ 325 V','230 V','≈ 163 V','460 V'], a:0, e:'230 V est une <b>valeur efficace</b>. \\(\\hat{U}=U\\sqrt{2}=230\\times 1{,}414\\approx 325~\\mathrm{V}\\).', ch:'ch8'},
  {q:'Quelle est la valeur efficace de \\(u(t)=3+4\\sqrt{2}\\cos(\\omega t)\\) (en V) ?', o:['5 V','7 V','3 V','8,66 V'], a:0, e:'Partie alternative : \\(4\\sqrt{2}/\\sqrt{2}=4~\\mathrm{V}\\) efficace. Les carrés s’ajoutent : \\(U=\\sqrt{3^2+4^2}=5~\\mathrm{V}\\).', ch:'ch8'},
  {q:'Quelle grandeur complexe associe-t-on à \\(u(t)=10\\sqrt{2}\\cos(\\omega t-\\pi/3)\\) ?', o:['\\([10\\,;\\,-\\pi/3]\\)','\\([10\\sqrt{2}\\,;\\,-\\pi/3]\\)','\\([10\\,;\\,\\pi/3]\\)','\\([10\\,;\\,\\omega]\\)'], a:0, e:'Le module est la <b>valeur efficace</b> (on divise par \\(\\sqrt{2}\\)) et l’argument la <b>phase à l’origine</b>. \\(\\omega\\) n’apparaît pas.', ch:'ch9'},
  {q:'\\(U_1=3~\\mathrm{V}\\) et \\(U_2=4~\\mathrm{V}\\) (efficaces), en quadrature. Que vaut la valeur efficace de la somme ?', o:['5 V','7 V','1 V','12 V'], a:0, e:'On additionne les complexes : \\(3+4j\\), de module \\(5~\\mathrm{V}\\). On n’additionne jamais les valeurs efficaces, sauf si les signaux sont en phase.', ch:'ch9'},
  {q:'Quelle est l’impédance complexe d’un condensateur ?', o:['\\(\\frac{1}{jC\\omega}\\)','\\(jC\\omega\\)','\\(jL\\omega\\)','\\(\\frac{C}{j\\omega}\\)'], a:0, e:'\\(\\underline{Z}_C=\\frac{1}{jC\\omega}=-\\frac{j}{C\\omega}\\), de module \\(\\frac{1}{C\\omega}\\) et d’argument \\(-\\pi/2\\) : la tension est en retard sur le courant.', ch:'ch10'},
  {q:'En haute fréquence, un condensateur se comporte comme…', o:['un fil','un interrupteur ouvert','une résistance de 1 kΩ','une bobine'], a:0, e:'\\(Z_C=\\frac{1}{2\\pi fC}\\to 0\\) quand \\(f\\to\\infty\\) : c’est un court-circuit (un fil). En continu, c’est l’inverse : interrupteur ouvert.', ch:'ch10'},
  {q:'Dans une bobine idéale…', o:['la tension est en avance de 90° sur le courant','le courant est en avance de 90° sur la tension','tension et courant sont en phase','le déphasage dépend de la fréquence'], a:0, e:'\\(\\arg(jL\\omega)=+\\pi/2\\). Mnémo <b>CIVIL</b> : dans <b>L</b>, <b>V</b> est avant <b>I</b>.', ch:'ch10'},
  {q:'Un moteur sous 230 V absorbe 5 A avec \\(\\cos\\varphi=0{,}8\\). Sa puissance active vaut…', o:['920 W','1150 W','1437 W','184 W'], a:0, e:'\\(P=UI\\cos\\varphi=230\\times 5\\times 0{,}8=920~\\mathrm{W}\\). 1150 VA est la puissance apparente \\(S=UI\\).', ch:'ch11'},
  {q:'Combien de dBm pour 100 mW ?', o:['20 dBm','100 dBm','10 dBm','2 dBm'], a:0, e:'\\(P_{\\text{dBm}}=10\\log(100)=20~\\mathrm{dBm}\\). Repère : ×10 → +10 dB, donc 1 mW → 0, 10 mW → 10, 100 mW → 20.', ch:'ch11'},
  {q:'Un émetteur de 20 dBm est suivi d’un câble qui perd 3 dB. Puissance à l’antenne ?', o:['17 dBm (50 mW)','23 dBm','60 dBm','6,7 dBm'], a:0, e:'Les dB s’<b>additionnent</b> : 20 − 3 = 17 dBm. Et −3 dB, c’est diviser la puissance par 2 : 100 mW → 50 mW.', ch:'ch11'}
]},
C:{ title:'Quiz · Temps et fréquence', items:[
  {q:'Un signal rectangulaire 0 / 5 V a un rapport cyclique de 40 %. Sa valeur moyenne vaut…', o:['2 V','2,5 V','3 V','0 V'], a:0, e:'\\(\\langle u\\rangle=\\alpha E=0{,}4\\times 5=2~\\mathrm{V}\\). C’est le principe de la MLI (PWM).', ch:'ch12'},
  {q:'Quelle est la valeur efficace d’un signal carré alternatif \\(\\pm 3~\\mathrm{V}\\) ?', o:['3 V','2,12 V','1,73 V','0 V'], a:0, e:'\\(u^2=9\\) en permanence, donc \\(\\langle u^2\\rangle=9\\) et \\(U=3~\\mathrm{V}\\) : pour le carré, valeur efficace = amplitude.', ch:'ch12'},
  {q:'Un condensateur se décharge dans une résistance : \\(R=10~\\mathrm{k\\Omega}\\), \\(C=10~\\mathrm{µF}\\). Que vaut \\(\\tau\\) ?', o:['0,1 s','100 s','1 ms','10 ms'], a:0, e:'\\(\\tau=RC=10^4\\times 10^{-5}=0{,}1~\\mathrm{s}\\). Au bout de \\(\\tau\\), il reste 37 % de la tension ; au bout de \\(5\\tau=0{,}5~\\mathrm{s}\\), moins de 1 %.', ch:'ch12'},
  {q:'Un GBF est réglé sur 4 Vpp, sortie 50 Ω. Branché sur un oscilloscope (1 MΩ), on lit…', o:['8 Vpp','4 Vpp','2 Vpp','0 V'], a:0, e:'Le générateur suppose une charge de 50 Ω. Sur une haute impédance, il délivre le <b>double</b> de l’affichage. Règle la sortie en <code>High Z</code>.', ch:'ch12'},
  {q:'Le spectre d’une tension sinusoïdale pure contient…', o:['une seule raie','deux raies','une infinité de raies','aucune raie'], a:0, e:'Une sinusoïde de fréquence \\(f_0\\) donne <b>une raie</b> à \\(f_0\\), de hauteur \\(\\hat{U}\\). Une composante continue ajouterait une raie à \\(f=0\\).', ch:'ch13'},
  {q:'Un signal périodique de fréquence 1 kHz a des harmoniques à…', o:['2 kHz, 3 kHz, 4 kHz…','1,5 kHz, 2 kHz, 2,5 kHz…','500 Hz, 250 Hz…','n’importe quelles fréquences'], a:0, e:'Les harmoniques sont aux <b>multiples entiers</b> du fondamental : \\(nf_0\\). Le spectre est fait de raies régulièrement espacées de \\(f_0\\).', ch:'ch13'},
  {q:'Le spectre d’un signal carré alternatif contient…', o:['le fondamental et les harmoniques impairs','seulement des harmoniques pairs','tous les harmoniques','seulement le fondamental'], a:0, e:'Carré et triangle n’ont que des harmoniques de rang <b>impair</b> (3, 5, 7…). Ceux du carré décroissent en \\(1/n\\), ceux du triangle en \\(1/n^2\\).', ch:'ch13'},
  {q:'Qu’est-ce qui distingue une flûte d’une guitare jouant la même note ?', o:['Les harmoniques (le timbre)','Le fondamental','La fréquence','La période'], a:0, e:'Même note = même fondamental. Le <b>timbre</b> dépend des harmoniques présents et de leurs amplitudes.', ch:'ch13'},
  {q:'Une raie a une valeur efficace de 0,1 V. Son niveau vaut…', o:['−20 dBV','−10 dBV','+20 dBV','−40 dBV'], a:0, e:'\\(20\\log(0{,}1)=20\\times(-1)=-20~\\mathrm{dBV}\\). Pour les tensions, facteur <b>20</b> : ÷10 → −20 dB.', ch:'ch13'},
  {q:'Comment passer de dBV à dBµV ?', o:['Ajouter 120','Ajouter 60','Multiplier par \\(10^6\\)','Retirer 120'], a:0, e:'\\(1~\\mathrm{V}=10^6~\\mathrm{µV}\\) et \\(20\\log(10^6)=120\\) : \\(U_{\\text{dBµV}}=U_{\\text{dBV}}+120\\).', ch:'ch13'},
  {q:'La voix téléphonique occupe la bande 300 Hz – 3400 Hz. Son encombrement spectral vaut…', o:['3,1 kHz','3,7 kHz','3,4 kHz','300 Hz'], a:0, e:'\\(B=f_{\\max}-f_{\\min}=3400-300=3100~\\mathrm{Hz}\\).', ch:'ch13'},
  {q:'Sur un analyseur, le signal est à −20 dBm et le plancher de bruit à −71 dBm. Le RSB vaut…', o:['51 dB','91 dB','−51 dB','3,55'], a:0, e:'En dB, c’est une soustraction : \\(-20-(-71)=51~\\mathrm{dB}\\).', ch:'ch14'},
  {q:'\\(U_S=50~\\mathrm{mV}\\) et \\(U_B=2~\\mathrm{mV}\\) (efficaces). Le cahier des charges impose 30 dB. Le capteur…', o:['ne convient pas (≈ 28 dB)','convient (≈ 34 dB)','convient (25 dB)','ne convient pas (14 dB)'], a:0, e:'\\(\\text{RSB}=20\\log(50/2)=20\\log 25\\approx 28~\\mathrm{dB}<30~\\mathrm{dB}\\) : refusé. Facteur 20 car ce sont des tensions.', ch:'ch14'}
]}
};

function shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }

function mountQuiz(el, key){
  const Q=QUIZ[key]; let order, i, score, wrong, answered;
  const icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3 8-8"/><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/></svg>';
  const start=()=>{ order=shuffle(Q.items.map((it,k)=>k)); i=0; score=0; wrong=[]; answered=[]; draw(); };
  const head=()=>h('div',{class:'qh'}, h('div',{class:'t'}, h('span',{class:'badge',html:icon}), h('h3',{},Q.title)), h('span',{class:'q-count'}, i<order.length?`Question ${i+1} / ${order.length}`:'Terminé'));
  const prog=()=>h('div',{class:'q-prog', 'aria-hidden':'true'}, ...order.map((_,k)=>h('i',{class:k<answered.length?(answered[k]?'ok':'ko'):k===i?'cur':''})));
  function draw(){
    el.innerHTML='';
    if(i>=order.length) return end();
    const it=Q.items[order[i]];
    const opts=shuffle(it.o.map((t,k)=>({t,k})));
    const L='ABCD';
    const box=h('div',{class:'q-opts', role:'group', 'aria-label':'Réponses'});
    const expl=h('div');
    const next=UI.btn(i<order.length-1?'Question suivante':'Voir mon score','primary sm',()=>{ i++; draw(); el.scrollIntoView({block:'nearest', behavior:REDUCED?'auto':'smooth'}); },'');
    next.style.visibility='hidden';
    opts.forEach((op,n)=>{
      const b=h('button',{type:'button', class:'q-opt'}, h('span',{class:'l'},L[n]), h('span',{html:op.t}));
      b.addEventListener('click',()=>{
        if(answered.length>i) return;
        const ok=op.k===it.a; answered.push(ok); if(ok) score++; else wrong.push(it);
        $$('.q-opt',box).forEach((bb,m)=>{ bb.disabled=true; if(opts[m].k===it.a) bb.classList.add('ok'); });
        if(!ok) b.classList.add('ko');
        expl.append(h('div',{class:'q-expl '+(ok?'good':'bad')}, h('div',{class:'lbl'}, ok?'Exact !':'Pas tout à fait…'), h('div',{html:it.e+` <a href="#${it.ch}" style="white-space:nowrap">Revoir ${CH[it.ch].split(' · ')[0]} →</a>`})));
        TeX.render(expl);
        $('.q-prog',el).replaceWith(prog());
        next.style.visibility='visible'; next.focus({preventScroll:true});
      });
      box.append(b);
    });
    el.append(head(), prog(), h('div',{class:'q-text', html:it.q}), box, expl, h('div',{class:'q-foot'}, h('span',{class:'q-count'}, `Score : ${score}`), next));
    TeX.render(el);
  }
  function end(){
    const pct=Math.round(score/order.length*100);
    const msg=pct===100?'Parfait, rien à redire !':pct>=75?'Très bien, quelques points à revoir.':pct>=50?'C’est un début : relis les chapitres ci-dessous.':'Reprends le cours de cette partie, puis réessaie.';
    const chs=[...new Set(wrong.map(w=>w.ch))];
    el.append(head(), prog(), h('div',{class:'q-end'},
      h('div',{class:'score', style:{color:pct>=75?'var(--green)':pct>=50?'var(--orange)':'var(--red)'}}, `${score}/${order.length}`),
      h('p',{style:{fontSize:'18px', fontWeight:600, margin:'12px 0 6px'}}, msg),
      chs.length?h('p',{class:'muted', style:{margin:'10px 0 8px'}},'À revoir en priorité :'):null,
      chs.length?h('ul',{}, ...chs.map(c=>h('li',{}, h('a',{class:'chip', href:'#'+c}, CH[c])))):null,
      h('div',{class:'btn-row', style:{justifyContent:'center', marginTop:'18px'}}, UI.btn('Recommencer (ordre mélangé)','primary',()=>start(),ICON.reset))));
  }
  start();
}

/* ---------------------------------------------------------------- EXERCICES */
const R = {
  pick:a=>a[Math.floor(Math.random()*a.length)],
  int:(a,b)=>a+Math.floor(Math.random()*(b-a+1)),
};
const nf=(v,s=3)=>fmt(v,s);           // texte
const tx=(v,s=3)=>tns(v,s);           // TeX
const close2=(v,t,tol=0.02)=>isFinite(v)&&(Math.abs(t)<1e-12?Math.abs(v)<1e-9:Math.abs(v-t)/Math.abs(t)<=tol);

const EX = [
 { id:'expr', t:'Expression littérale', ch:'ch6', gen(){
    const A=R.pick([2,3,5,6,8,10,12,15]), f=R.pick([50,100,200,250,500,1000,2000]), phk=R.pick([[1,6],[1,4],[1,3],[1,2],[-1,3],[-1,4],[-1,6]]);
    const w=TAU*f, T=1/f; const ph=phk[0]*PI/phk[1]; const phT=(phk[0]<0?'-':'+')+`\\frac{\\pi}{${phk[1]}}`;
    return { stmt:`On donne \\(u(t)=${A}\\cos\\left(${tx(w,4)}\\,t${phT}\\right)\\) (en V). Détermine l’amplitude, la valeur crête à crête, la fréquence, la période et la valeur efficace.`,
      ask:[['Û','V',A],['U_{cc}','V',2*A],['f','Hz',f],['T','ms',T*1e3],['U (efficace)','V',A/Math.SQRT2]],
      steps:[`L’amplitude est le nombre devant le cosinus : \\(\\hat{U}=${A}~\\text{V}\\), donc \\(U_{cc}=2\\hat{U}=${2*A}~\\text{V}\\).`,
        `On lit la pulsation devant \\(t\\) : \\(\\omega=${tx(w,4)}~\\text{rad/s}\\).`,
        `\\(f=\\frac{\\omega}{2\\pi}=\\frac{${tx(w,4)}}{2\\pi}\\approx ${tx(f)}~\\text{Hz}\\) et \\(T=\\frac{1}{f}=${tx(T*1e3,3)}~\\text{ms}\\).`,
        `\\(U=\\frac{\\hat{U}}{\\sqrt{2}}=\\frac{${A}}{\\sqrt{2}}\\approx ${tx(A/Math.SQRT2)}~\\text{V}\\). (La phase à l’origine vaut \\(\\varphi=${phT.replace('+','')}~\\text{rad}\\), soit ${fmtd(ph*180/PI,0)}°.)`]};
 }},
 { id:'scope', t:'Lecture à l’oscilloscope', ch:'ch7', gen(){
    const vd=R.pick([0.5,1,2,5]), td=R.pick([0.1,0.2,0.5,1,2]), cc=R.pick([3,4,4.4,5,5.2,6,6.4]), per=R.pick([2,2.5,4,5,8]);
    const Ucc=cc*vd, T=per*td, f=1000/T;
    return { stmt:`Réglages : sensibilité ${si(vd,'V')}/div, base de temps ${nf(td)} ms/div. Le signal sinusoïdal occupe ${fmtd(cc,1)} divisions crête à crête et une période s’étend sur ${fmtd(per,1)} divisions. Calcule \\(U_{cc}\\), \\(\\hat{U}\\), \\(U\\), \\(T\\) et \\(f\\).`,
      ask:[['U_{cc}','V',Ucc],['Û','V',Ucc/2],['U (efficace)','V',Ucc/2/Math.SQRT2],['T','ms',T],['f','Hz',f]],
      steps:[`Tension = divisions × sensibilité : \\(U_{cc}=${tn(cc,1)}\\times ${tx(vd)}=${tx(Ucc)}~\\text{V}\\).`,
        `\\(\\hat{U}=\\frac{U_{cc}}{2}=${tx(Ucc/2)}~\\text{V}\\) puis \\(U=\\frac{\\hat{U}}{\\sqrt{2}}\\approx ${tx(Ucc/2/Math.SQRT2)}~\\text{V}\\).`,
        `Durée = divisions × base de temps : \\(T=${tn(per,1)}\\times ${tx(td)}=${tx(T)}~\\text{ms}\\).`,
        `\\(f=\\frac{1}{T}=\\frac{1}{${tx(T)}\\times 10^{-3}}\\approx ${tx(f,4)}~\\text{Hz}\\).`]};
 }},
 { id:'phase', t:'Déphasage', ch:'ch7', gen(){
    const per=R.pick([8,10,6]), dt=R.pick(per===8?[1,2,3,4]:per===10?[1,2.5,5]:[1,1.5,3]), td=R.pick([0.1,0.2,0.5]);
    const after=Math.random()<0.5; const deg=360*dt/per;
    return { stmt:`Deux tensions \\(u_1\\) et \\(u_2\\) de même fréquence. Base de temps ${nf(td)} ms/div. Une période occupe ${per} div. Le maximum de \\(u_2\\) arrive ${fmtd(dt,1)} div <b>${after?'après':'avant'}</b> celui de \\(u_1\\). Calcule \\(T\\), \\(\\Delta t\\) et le déphasage \\(\\Delta\\varphi\\) de \\(u_2\\) par rapport à \\(u_1\\) (en degrés, avec son signe).`,
      ask:[['T','ms',per*td],['Δt','ms',dt*td],['Δφ','°',after?-deg:deg]],
      steps:[`\\(T=${per}\\times ${tx(td)}=${tx(per*td)}~\\text{ms}\\) et \\(\\Delta t=${tn(dt,1)}\\times ${tx(td)}=${tx(dt*td)}~\\text{ms}\\).`,
        `\\(|\\Delta\\varphi|=360°\\times\\frac{\\Delta t}{T}=360°\\times\\frac{${tn(dt,1)}}{${per}}=${tx(deg)}°\\).`,
        after?`\\(u_2\\) atteint son maximum <b>après</b> \\(u_1\\) : il est <b>en retard</b>, donc \\(\\Delta\\varphi=-${tx(deg)}°\\).`:`\\(u_2\\) atteint son maximum <b>avant</b> \\(u_1\\) : il est <b>en avance</b>, donc \\(\\Delta\\varphi=+${tx(deg)}°\\).`,
        `${deg===90?'C’est la <b>quadrature</b>.':deg===180?'C’est l’<b>opposition de phase</b>.':'En radians : \\(|\\Delta\\varphi|='+tx(deg*PI/180)+'~\\text{rad}\\).'}`]};
 }},
 { id:'cplx', t:'Module et argument', ch:'ch3', gen(){
    const a=R.pick([-4,-3,-2,-1,1,2,3,4,5,6]), b=R.pick([-5,-4,-3,-2,-1,1,2,3,4]);
    const r=Math.hypot(a,b), th=Math.atan2(b,a)*180/PI;
    const base=Math.atan(b/a)*180/PI;
    return { stmt:`Soit \\(\\underline{z}=${a}${b<0?'':'+'}${b}j\\). Calcule son module \\(r\\) et son argument \\(\\theta\\) (en degrés, entre −180° et 180°).`,
      ask:[['r','',r],['θ','°',th]],
      steps:[`\\(r=\\sqrt{a^2+b^2}=\\sqrt{${a*a}+${b*b}}=\\sqrt{${a*a+b*b}}\\approx ${tx(r)}\\).`,
        `\\(\\arctan\\left(\\frac{b}{a}\\right)=\\arctan\\left(\\frac{${b}}{${a}}\\right)\\approx ${tx(base)}°\\).`,
        a>0?`\\(a>0\\) : le point est à droite de l’axe vertical, l’argument est directement \\(\\theta\\approx ${tx(th)}°\\).`:`\\(a<0\\) : le point est à gauche, il faut ajouter ${b>=0?'180°':'−180°'} : \\(\\theta\\approx ${tx(base)}${b>=0?'+180':'-180'}=${tx(th)}°\\).`,
        `Forme exponentielle : \\(\\underline{z}\\approx ${tx(r)}\\,e^{j\\,${tnp(th*PI/180,2)}}\\) (argument en radians).`]};
 }},
 { id:'imp', t:'Impédance et circuit RC', ch:'ch10', gen(){
    const Rv=R.pick([470,680,1000,1500,2200,3300]), C=R.pick([47e-9,100e-9,220e-9,470e-9]), f=R.pick([500,1000,2000,5000]), U=R.pick([2,5,6,10,12]);
    const Zc=1/(TAU*f*C), Z=Math.hypot(Rv,Zc), I=U/Z, ph=-Math.atan(Zc/Rv)*180/PI;
    return { stmt:`Un circuit RC série (\\(R=${tx(Rv,4)}~\\Omega\\), \\(C=${tx(C*1e9)}~\\text{nF}\\)) est alimenté par une tension sinusoïdale de valeur efficace \\(U=${U}~\\text{V}\\) et de fréquence \\(f=${tx(f)}~\\text{Hz}\\). Calcule \\(Z_C\\), \\(Z\\), \\(I\\), \\(U_R\\), \\(U_C\\) et \\(\\arg(\\underline{Z})\\).`,
      ask:[['Z_C','Ω',Zc],['Z','Ω',Z],['I','mA',I*1e3],['U_R','V',Rv*I],['U_C','V',Zc*I],['arg Z','°',ph]],
      steps:[`\\(Z_C=\\frac{1}{2\\pi fC}=\\frac{1}{2\\pi\\times ${tx(f)}\\times ${tx(C*1e9)}\\times 10^{-9}}\\approx ${tx(Zc,4)}~\\Omega\\).`,
        `\\(\\underline{Z}=R-jZ_C\\), donc \\(Z=\\sqrt{R^2+Z_C^2}=\\sqrt{${tx(Rv,4)}^2+${tx(Zc,4)}^2}\\approx ${tx(Z,4)}~\\Omega\\).`,
        `\\(I=\\frac{U}{Z}=\\frac{${U}}{${tx(Z,4)}}\\approx ${tx(I*1e3)}~\\text{mA}\\).`,
        `\\(U_R=RI\\approx ${tx(Rv*I)}~\\text{V}\\) et \\(U_C=Z_CI\\approx ${tx(Zc*I)}~\\text{V}\\). Vérification : \\(\\sqrt{U_R^2+U_C^2}\\approx ${tx(Math.hypot(Rv*I,Zc*I))}~\\text{V}=U\\).`,
        `\\(\\arg(\\underline{Z})=-\\arctan\\left(\\frac{Z_C}{R}\\right)\\approx ${tx(ph)}°\\) : la tension est en retard sur le courant.`]};
 }},
 { id:'pow', t:'Puissance et dBm', ch:'ch11', gen(){
    const P=R.pick([0.5,2,5,10,25,50,200,500]), loss=R.pick([1,2,3,6,10]);
    const d=10*Math.log10(P), d2=d-loss, P2=10**(d2/10);
    return { stmt:`Un émetteur délivre \\(P=${tx(P)}~\\text{mW}\\). Il est suivi d’un câble qui perd ${loss} dB. Calcule le niveau de l’émetteur en dBm, puis le niveau et la puissance à l’antenne.`,
      ask:[['P_{émetteur}','dBm',d],['P_{antenne}','dBm',d2],['P_{antenne}','mW',P2]],
      steps:[`\\(P_{\\text{dBm}}=10\\log\\left(\\frac{${tx(P)}~\\text{mW}}{1~\\text{mW}}\\right)\\approx ${tn(d,2)}~\\text{dBm}\\).`,
        `Les pertes en dB se <b>soustraient</b> : \\(${tn(d,2)}-${loss}=${tn(d2,2)}~\\text{dBm}\\).`,
        `Retour aux mW : \\(P=1~\\text{mW}\\times 10^{${tn(d2,2)}/10}\\approx ${tx(P2)}~\\text{mW}\\).`]};
 }},
 { id:'rms', t:'Valeur efficace avec continu', ch:'ch8', gen(){
    const U0=R.pick([1,1.5,2,2.5,3,4,5]), A=R.pick([1,2,3,4,5,6]);
    const U=Math.sqrt(U0*U0+A*A/2);
    return { stmt:`\\(u(t)=${tn(U0,1)}+${A}\\cos(\\omega t)\\) (en V). Calcule les valeurs maximale, minimale, moyenne, puis la valeur efficace \\(U\\).`,
      ask:[['u_{max}','V',U0+A],['u_{min}','V',U0-A],['⟨u⟩','V',U0],['U','V',U]],
      steps:[`La tension varie entre \\(U_0-\\hat{U}=${tn(U0-A,1)}~\\text{V}\\) et \\(U_0+\\hat{U}=${tn(U0+A,1)}~\\text{V}\\).`,
        `La moyenne d’un cosinus est nulle : \\(\\langle u\\rangle=U_0=${tn(U0,1)}~\\text{V}\\).`,
        `Les carrés s’ajoutent : \\(U=\\sqrt{U_0^2+\\frac{\\hat{U}^2}{2}}=\\sqrt{${tn(U0*U0,2)}+\\frac{${A*A}}{2}}\\approx ${tx(U)}~\\text{V}\\).`]};
 }},
 { id:'rsb', t:'Rapport signal sur bruit', ch:'ch14', gen(){
    const kind=R.pick(['dbm','volt']);
    if(kind==='dbm'){ const s=R.int(-45,-10), n=R.int(-95,-55), req=R.pick([20,30,40]); const r=s-n;
      return { stmt:`Sur un analyseur de spectre, le signal utile est à \\(${s}~\\text{dBm}\\) et le plancher de bruit à \\(${n}~\\text{dBm}\\). Le cahier des charges impose un RSB d’au moins ${req} dB. Calcule le RSB (dB) et le rapport \\(P_S/P_B\\).`,
        ask:[['RSB','dB',r],['P_S / P_B','',10**(r/10)]],
        steps:[`En dB, c’est une soustraction : \\(\\text{RSB}=${s}-(${n})=${r}~\\text{dB}\\).`, `\\(\\frac{P_S}{P_B}=10^{${r}/10}\\approx ${tx(10**(r/10))}\\).`, `\\(${r}~\\text{dB}\\ ${r>=req?'\\geq':'<'}\\ ${req}~\\text{dB}\\) : l’équipement est <b>${r>=req?'validé':'refusé'}</b>.`]}; }
    const us=R.pick([20,50,100,200,500]), ub=R.pick([0.5,1,2,5,10]); const r=20*Math.log10(us/ub), req=R.pick([20,30,40]);
    return { stmt:`Un capteur délivre un signal de ${us} mV efficace, avec un bruit de ${nf(ub)} mV efficace. L’exigence est de ${req} dB. Calcule le RSB en dB.`,
      ask:[['RSB','dB',r]],
      steps:[`Ce sont des <b>tensions</b> : facteur 20. \\(\\text{RSB}=20\\log\\left(\\frac{${us}}{${tx(ub)}}\\right)=20\\log(${tx(us/ub)})\\approx ${tn(r,1)}~\\text{dB}\\).`, `\\(${tn(r,1)}~\\text{dB}\\ ${r>=req?'\\geq':'<'}\\ ${req}~\\text{dB}\\) : le capteur est <b>${r>=req?'validé':'refusé'}</b>.`]};
 }},
 { id:'dbv', t:'Lire une raie en dBV', ch:'ch13', gen(){
    const d=R.pick([-40,-32.8,-26,-20,-14,-6,0,6,10]); const U=10**(d/20);
    return { stmt:`La FFT d’un oscilloscope affiche une raie à \\(${tn(d,1)}~\\text{dBV}\\) (valeur efficace). Calcule sa valeur efficace \\(U\\), son amplitude \\(\\hat{U}\\) et son niveau en dBµV.`,
      ask:[['U','mV',U*1e3],['Û','mV',U*Math.SQRT2*1e3],['niveau','dBµV',d+120]],
      steps:[`\\(U=1~\\text{V}\\times 10^{${tn(d,1)}/20}\\approx ${tx(U,3)}~\\text{V}=${tx(U*1e3,3)}~\\text{mV}\\).`, `\\(\\hat{U}=U\\sqrt{2}\\approx ${tx(U*Math.SQRT2*1e3,3)}~\\text{mV}\\).`, `\\(U_{\\text{dBµV}}=U_{\\text{dBV}}+120=${tn(d+120,1)}~\\text{dBµV}\\).`]};
 }}
];

function mountExercises(root){
  let cur=EX[0];
  const picker=h('div',{class:'ex-picker', role:'toolbar', 'aria-label':'Type d’exercice'});
  const card=h('div',{class:'ex-card'});
  EX.forEach(ex=>{ const b=h('button',{type:'button','aria-pressed':String(ex===cur)}, ex.t); b.addEventListener('click',()=>{ cur=ex; $$('button',picker).forEach(x=>x.setAttribute('aria-pressed',String(x===b))); draw(); }); picker.append(b); });
  function draw(){
    const p=cur.gen(); let shown=0;
    card.innerHTML='';
    const inputs=p.ask.map(([l,u,v])=>{ const el=UI.input(l,u); el.target=v; return el; });
    const steps=h('ol',{class:'steps'});
    const res=h('div');
    const revealBtn=UI.btn('Étape suivante','sm',()=>{ if(shown<p.steps.length){ const li=h('li',{class:shown===p.steps.length-1?'final':'', html:p.steps[shown]}); steps.append(li); TeX.render(li); shown++; } if(shown>=p.steps.length){ revealBtn.disabled=true; revealBtn.innerHTML=ICON.check+'Correction complète'; } },ICON.eye);
    const check=UI.btn('Vérifier','sm primary',()=>{
      let ok=0; inputs.forEach(i=>{ const g=close2(i.val(), i.target, 0.02) || (Math.abs(i.target)<1e-9 && Math.abs(i.val())<1e-9); i.mark(g); if(g) ok++; });
      res.innerHTML=''; res.append(h('p',{style:{margin:'10px 0 0', fontWeight:650, color: ok===inputs.length?'var(--green)':'var(--orange)'}}, ok===inputs.length?`Tout est juste (${ok}/${inputs.length}) ✓`:`${ok}/${inputs.length} correct${ok>1?'s':''}. Dévoile la correction étape par étape si tu bloques.`));
    },ICON.check);
    const solution=UI.btn('Voir les réponses','sm ghost',()=>{ inputs.forEach(i=>{ i.inp.value=fmt(i.target,3).replace(/\u202f/g,' '); i.mark(null); }); });
    card.append(
      h('div',{class:'ex-top'}, h('div',{}, h('div',{class:'over', style:{fontSize:'12px', fontWeight:750, letterSpacing:'.07em', textTransform:'uppercase', color:'var(--orange)'}}, 'Exercice · '+CH[cur.ch]), h('h4',{},cur.t)), UI.btn('Nouveau tirage','sm',()=>draw(),ICON.shuffle)),
      h('div',{class:'stmt', html:p.stmt}),
      h('div',{class:'ans-grid'}, ...inputs),
      h('div',{class:'btn-row'}, check, revealBtn, solution, h('a',{href:'#'+cur.ch, class:'btn sm ghost'},'Revoir le cours')),
      res, steps);
    TeX.render(card);
    inputs.forEach(i=>i.inp.addEventListener('keydown',e=>{ if(e.key==='Enter') check.click(); }));
  }
  root.append(picker, card);
  draw();
}

/* ---------------------------------------------------------------- FLASHCARDS */
const CARDS = [
  ['A','Conversion degrés → radians','\\(\\alpha_{\\text{rad}}=\\alpha_{\\text{deg}}\\times\\frac{\\pi}{180}\\)<br>180° = π rad'],
  ['A','\\(\\cos\\) et \\(\\sin\\) de \\(\\pi/3\\) ?','\\(\\cos\\frac{\\pi}{3}=\\frac{1}{2}\\) ; \\(\\sin\\frac{\\pi}{3}=\\frac{\\sqrt{3}}{2}\\)'],
  ['A','Relation fondamentale','\\(\\cos^2x+\\sin^2x=1\\)'],
  ['A','Sinus en fonction du cosinus','\\(\\sin x=\\cos\\left(x-\\frac{\\pi}{2}\\right)\\)<br>le sinus est en retard d’un quart de tour'],
  ['A','Norme du vecteur \\((x\\,;\\,y)\\)','\\(\\|\\vec{v}\\|=\\sqrt{x^2+y^2}\\)'],
  ['A','Module de \\(\\underline{z}=a+jb\\)','\\(r=|\\underline{z}|=\\sqrt{a^2+b^2}\\)'],
  ['A','Argument de \\(\\underline{z}=a+jb\\) si \\(a>0\\)','\\(\\theta=\\arctan\\left(\\frac{b}{a}\\right)\\)<br>si \\(a<0\\) : ajouter ou retirer π'],
  ['A','Forme exponentielle','\\(\\underline{z}=r\\,e^{j\\theta}=r(\\cos\\theta+j\\sin\\theta)\\)'],
  ['A','Produit et quotient en forme exponentielle','Produit : modules ×, arguments +<br>Quotient : modules ÷, arguments −'],
  ['A','Dérivée de \\(\\cos(\\omega t+\\varphi)\\)','\\(-\\omega\\sin(\\omega t+\\varphi)\\)'],
  ['B','Expression d’une tension sinusoïdale','\\(u(t)=\\hat{U}\\cos(\\omega t+\\varphi)\\)<br>amplitude, pulsation, phase à l’origine'],
  ['B','Lien entre \\(f\\), \\(T\\) et \\(\\omega\\)','\\(f=\\frac{1}{T}\\) ; \\(\\omega=2\\pi f=\\frac{2\\pi}{T}\\)'],
  ['B','Valeur crête à crête','\\(U_{cc}=u_{\\max}-u_{\\min}=2\\hat{U}\\)'],
  ['B','Oscilloscope : divisions → grandeurs','tension = div × V/div<br>durée = div × s/div'],
  ['B','Déphasage à partir d’un décalage \\(\\Delta t\\)','\\(|\\Delta\\varphi|=2\\pi\\frac{\\Delta t}{T}\\) (rad) \\(=360°\\frac{\\Delta t}{T}\\)'],
  ['B','Avance ou retard à l’écran ?','Le premier au sommet (le plus à gauche) est <b>en avance</b>.'],
  ['B','Mode DC et mode AC','DC : tension complète<br>AC : composante continue supprimée'],
  ['B','Valeur moyenne','\\(\\langle u\\rangle=\\frac{\\mathcal{A}}{T}\\) : aire algébrique sur une période, divisée par \\(T\\)'],
  ['B','Valeur efficace (définition)','\\(U=\\sqrt{\\langle u^2\\rangle}\\) (RMS : racine de la moyenne du carré)'],
  ['B','Valeur efficace d’une sinusoïde','\\(U=\\frac{\\hat{U}}{\\sqrt{2}}\\approx 0{,}707\\,\\hat{U}\\)'],
  ['B','Efficace avec composante continue','\\(U=\\sqrt{U_0^2+\\frac{\\hat{U}^2}{2}}\\)'],
  ['B','Grandeur complexe associée à \\(U\\sqrt{2}\\cos(\\omega t+\\varphi)\\)','\\(\\underline{U}=U\\,e^{j\\varphi}=[U\\,;\\,\\varphi]\\)'],
  ['B','Dériver en notation complexe','multiplier par \\(j\\omega\\)'],
  ['B','Impédances de R, L, C','\\(\\underline{Z}_R=R\\) ; \\(\\underline{Z}_L=jL\\omega\\) ; \\(\\underline{Z}_C=\\frac{1}{jC\\omega}\\)'],
  ['B','Condensateur et bobine en BF / HF','C : ouvert en BF, fil en HF<br>L : fil en BF, ouvert en HF'],
  ['B','Mnémotechnique CIVIL','Condensateur : I avant V<br>Bobine (L) : V avant I'],
  ['B','Puissance active','\\(P=UI\\cos\\varphi\\) (W)'],
  ['B','Niveau en dBm','\\(P_{\\text{dBm}}=10\\log\\left(\\frac{P}{1~\\text{mW}}\\right)\\)<br>×2 → +3 dB ; ×10 → +10 dB'],
  ['C','Rapport cyclique et MLI','\\(\\alpha=\\frac{t_H}{T}\\) ; 0/E : \\(\\langle u\\rangle=\\alpha E\\), \\(U=\\sqrt{\\alpha}E\\)'],
  ['C','Constante de temps d’un RC','\\(\\tau=RC\\) : 37 % restant à \\(\\tau\\), déchargé à \\(5\\tau\\)'],
  ['C','Période propre d’un circuit LC','\\(T_0=2\\pi\\sqrt{LC}\\)'],
  ['C','Spectre d’une sinusoïde','une seule raie, à \\(f_0\\), de hauteur \\(\\hat{U}\\)'],
  ['C','Fondamental et harmoniques','fondamental à \\(f_0\\), harmoniques à \\(nf_0\\) ; continu à \\(f=0\\)'],
  ['C','Carré et triangle : quels harmoniques ?','rangs <b>impairs</b> seulement<br>carré en \\(1/n\\), triangle en \\(1/n^2\\)'],
  ['C','Hauteur et timbre d’une note','hauteur = fondamental<br>timbre = harmoniques'],
  ['C','Niveau en dBV et dBµV','\\(U_{\\text{dBV}}=20\\log\\frac{U}{1~\\text{V}}\\) ; \\(U_{\\text{dBµV}}=U_{\\text{dBV}}+120\\)'],
  ['C','Rapport signal sur bruit','\\(\\text{RSB}_{\\text{dB}}=10\\log\\frac{P_S}{P_B}=20\\log\\frac{U_S}{U_B}\\)<br>en dBm : \\(P_S-P_B\\)'],
  ['C','GBF en sortie 50 Ω sur un oscilloscope','la tension affichée par l’oscilloscope est le <b>double</b> : passer en High Z']
];

function mountCards(root){
  const COL={A:'var(--partA)',B:'var(--partB)',C:'var(--partC)'};
  const NAME={A:'Partie A · Maths',B:'Partie B · Sinusoïdal',C:'Partie C · Temps & fréquence'};
  let filter='all', deck=[], pos=0, known=0, again=0;
  const build=()=>{ deck=shuffle(CARDS.filter(c=>filter==='all'||c[0]===filter)); pos=0; known=0; again=0; draw(); };
  const fc=h('div',{class:'fc', tabindex:'0', role:'button', 'aria-label':'Carte : cliquer pour retourner'});
  const front=h('div',{class:'face front'}), back=h('div',{class:'face back'});
  fc.append(front,back);
  const meter=h('div',{class:'fc-meter'});
  const flip=()=>fc.classList.toggle('flip');
  fc.addEventListener('click',flip);
  fc.addEventListener('keydown',e=>{ if(e.key===' '||e.key==='Enter'){ e.preventDefault(); flip(); } else if(e.key==='ArrowRight'){ go(1); } else if(e.key==='ArrowLeft'){ go(-1); } });
  const go=d=>{ if(!deck.length) return; pos=(pos+d+deck.length)%deck.length; fc.classList.remove('flip'); setTimeout(draw, fc.classList.contains('flip')?0:10); };
  const yes=UI.btn('Je savais','sm primary',()=>{ if(!deck.length) return; known++; deck.splice(pos,1); if(pos>=deck.length) pos=0; fc.classList.remove('flip'); draw(); },ICON.check);
  const no=UI.btn('À revoir','sm',()=>{ if(!deck.length) return; again++; const c=deck.splice(pos,1)[0]; const at=Math.min(deck.length, pos+3); deck.splice(at,0,c); fc.classList.remove('flip'); draw(); },ICON.reset);
  function draw(){
    meter.innerHTML='';
    meter.append(h('span',{}, 'Restantes : ', h('b',{},String(deck.length))), h('span',{}, 'Sues : ', h('b',{style:{color:'var(--green)'}},String(known))), h('span',{}, 'À revoir : ', h('b',{style:{color:'var(--orange)'}},String(again))));
    if(!deck.length){
      front.innerHTML=''; back.innerHTML='';
      front.append(h('div',{class:'q'},'Paquet terminé 🎉'), h('p',{class:'muted'},`${known} carte${known>1?'s':''} sue${known>1?'s':''}, ${again} passage${again>1?'s':''} « à revoir ».`), UI.btn('Recommencer','sm primary',e=>{ e.stopPropagation(); build(); },ICON.reset));
      yes.disabled=no.disabled=true; return;
    }
    yes.disabled=no.disabled=false;
    const [cat,q,a]=deck[pos];
    fc.style.setProperty('--pc', COL[cat]);
    front.innerHTML=''; back.innerHTML='';
    front.append(h('span',{class:'cat'},NAME[cat]), h('div',{class:'q', html:q}), h('span',{class:'hint'},'Clique ou appuie sur Espace pour retourner'));
    back.append(h('span',{class:'cat'},NAME[cat]), h('div',{class:'a', html:a}), h('span',{class:'hint'},'Tu la savais ?'));
    TeX.render(fc);
  }
  const filt=UI.seg({options:[['all','Toutes'],['A','A · Maths'],['B','B · Sinusoïdal'],['C','C · Temps & fréquence']], value:'all', onchange:v=>{ filter=v; build(); }});
  root.append(h('div',{class:'fc-wrap'},
    h('div',{class:'fc-bar'}, filt, meter),
    h('div',{class:'fc-stage'}, fc),
    h('div',{class:'fc-ctl'}, UI.btn('','sm ghost',()=>go(-1),'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>'), no, yes, UI.btn('','sm ghost',()=>go(1),ICON.next))));
  root.querySelectorAll('.fc-ctl .btn.ghost')[0].setAttribute('aria-label','Carte précédente');
  root.querySelectorAll('.fc-ctl .btn.ghost')[1].setAttribute('aria-label','Carte suivante');
  build();
}

/* ---------------------------------------------------------------- INIT */
const Train = {
  init(){
    $$('.quiz[data-quiz]').forEach(el=>{ try{ mountQuiz(el, el.dataset.quiz); }catch(e){ console.error('quiz',e); } });
    const ex=$('#exApp'); if(ex) try{ mountExercises(ex); }catch(e){ console.error('ex',e); }
    const fcA=$('#fcApp'); if(fcA) try{ mountCards(fcA); }catch(e){ console.error('fc',e); }
    const nQ=Object.values(QUIZ).reduce((s,q)=>s+q.items.length,0);
    const counts={sim:Object.keys(SIMS).length, quiz:nQ, cards:CARDS.length, ex:EX.length};
    $$('[data-count]').forEach(b=>{ const v=counts[b.dataset.count]; if(v!=null) b.textContent=v; });
  }
};
