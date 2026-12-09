/* ============================================================
   Mini-moteur TeX -> MathML (hors-ligne, sans bibliothèque)
   Syntaxe : \( ... \) en ligne, \[ ... \] en bloc
   ============================================================ */
const TeX = (() => {
  const GREEK = {alpha:'α',beta:'β',gamma:'γ',delta:'δ',epsilon:'ε',varepsilon:'ε',eta:'η',theta:'θ',lambda:'λ',mu:'μ',pi:'π',rho:'ρ',sigma:'σ',tau:'τ',phi:'ϕ',varphi:'φ',omega:'ω',
    Delta:'Δ',Omega:'Ω',Phi:'Φ',Sigma:'Σ',Pi:'Π',Theta:'Θ',Gamma:'Γ',Lambda:'Λ'};
  const UPPER = new Set(['Delta','Omega','Phi','Sigma','Pi','Theta','Gamma','Lambda']);
  const OPS = {times:'×',cdot:'·',approx:'≈',leq:'≤',le:'≤',leqslant:'⩽',geq:'≥',ge:'≥',geqslant:'⩾',neq:'≠',ne:'≠',to:'→',rightarrow:'→',leftarrow:'←',
    longleftrightarrow:'⟷',leftrightarrow:'↔',Leftrightarrow:'⇔',Rightarrow:'⇒',implies:'⟹',pm:'±',mp:'∓',infty:'∞',langle:'⟨',rangle:'⟩',lt:'<',gt:'>',
    ll:'≪',gg:'≫',sim:'∼',propto:'∝',ldots:'…',dots:'…',cdots:'⋯',equiv:'≡',int:'∫',sum:'∑',in:'∈',circ:'∘',parallel:'∥',perp:'⊥',angle:'∠',
    deg:'°',ohm:'Ω',mid:'|',div:'÷',star:'⋆',ast:'∗',uparrow:'↑',downarrow:'↓',mapsto:'↦'};
  const FUNCS = new Set(['cos','sin','tan','arctan','log','ln','exp','arg','Re','Im','max','min','lim']);
  const SPACE = {',':'0.1667em',';':'0.2778em',':':'0.2222em',' ':'0.25em','!':'-0.1667em',quad:'1em',qquad:'2em'};
  const RAW = new Set(['text','mathrm','textbf','mbox','hl','unit','mathcal']);
  const CAL = {A:'𝒜',B:'ℬ',P:'𝒫',S:'𝒮',E:'ℰ'};

  const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

  function tokenize(s){
    const t=[]; let i=0;
    while(i<s.length){
      const ch=s[i];
      if(ch==='\\'){
        let j=i+1;
        if(/[a-zA-Z]/.test(s[j]||'')){
          while(j<s.length && /[a-zA-Z]/.test(s[j])) j++;
          const name=s.slice(i+1,j);
          if(RAW.has(name)){
            let k=j; while(s[k]===' ') k++;
            if(s[k]==='{'){
              let depth=1, m=k+1;
              while(m<s.length && depth){ if(s[m]==='{') depth++; else if(s[m]==='}') depth--; if(depth) m++; }
              t.push({k:'raw', cmd:name, v:s.slice(k+1,m)}); i=m+1; continue;
            }
          }
          t.push({k:'cmd',v:name}); i=j;
        } else { t.push({k:'cmd',v:s[j]||''}); i=j+1; }
      }
      else if(ch==='{'){t.push({k:'{'});i++;}
      else if(ch==='}'){t.push({k:'}'});i++;}
      else if(ch==='^'||ch==='_'){t.push({k:ch});i++;}
      else if(/\s/.test(ch)){i++;}
      else if(/[0-9]/.test(ch)){
        const m=/^[0-9]+(?:[.,][0-9]+)*(?:\s?[°%])?/.exec(s.slice(i));
        t.push({k:'num',v:m[0].replace(/\s/,'')}); i+=m[0].length;
      }
      else if(/[A-Za-z]/.test(ch)){t.push({k:'id',v:ch});i++;}
      else {t.push({k:'op',v:ch});i++;}
    }
    return t;
  }

  function convert(src){
    src = src.replace(/\{,\}/g, ',');
    const tk=tokenize(src); let p=0;
    const wrap = a => a.length===1 ? a[0] : `<mrow>${a.join('')}</mrow>`;

    function seq(stopBrace, stopCmd){
      const out=[];
      while(p<tk.length){
        const t=tk[p];
        if(t.k==='}'){ if(stopBrace) return out; p++; continue; }
        if(stopCmd && t.k==='cmd' && t.v===stopCmd) return out;
        if(t.k==='op' && t.v==="'"){ p++; const b=out.pop()||'<mrow></mrow>'; out.push(`<msup>${b}<mo>′</mo></msup>`); continue; }
        if(t.k==='^'||t.k==='_'){ out.push(scripts('<mrow></mrow>')); continue; }
        const isFunc = t.k==='cmd' && FUNCS.has(t.v);
        let node = atom();
        node = scripts(node);
        out.push(node);
        if(isFunc){
          const n=tk[p];
          if(n && n.k!=='}' && !(n.k==='op' && (n.v==='('||n.v==='['||n.v===')'||n.v===','||n.v==='='))) out.push('<mspace width="0.1667em"></mspace>');
        }
      }
      return out;
    }
    function scripts(base){
      let sub=null, sup=null;
      while(p<tk.length && (tk[p].k==='^'||tk[p].k==='_')){
        const k=tk[p].k; p++;
        const a=arg();
        if(k==='_') sub=a; else sup=a;
      }
      if(sub&&sup) return `<msubsup>${base}${sub}${sup}</msubsup>`;
      if(sub) return `<msub>${base}${sub}</msub>`;
      if(sup) return `<msup>${base}${sup}</msup>`;
      return base;
    }
    function arg(){
      const t=tk[p];
      if(!t) return '<mrow></mrow>';
      if(t.k==='{'){ p++; const s=seq(true); p++; return wrap(s.length?s:['<mrow></mrow>']); }
      if(t.k==='num' && t.v.length>1){ // x^23 -> x² 3 (comme TeX)
        const first=t.v[0]; t.v=t.v.slice(1); return `<mn>${first}</mn>`;
      }
      return atom();
    }
    function delim(){
      const t=tk[p++]; if(!t) return '';
      if(t.k==='op') return t.v==='.' ? '' : esc(t.v);
      if(t.k==='cmd'){ if(t.v==='|') return '‖'; if(t.v==='{') return '{'; if(t.v==='}') return '}'; return OPS[t.v]||''; }
      return '';
    }
    function atom(){
      const t=tk[p++];
      switch(t.k){
        case '{': { const s=seq(true); p++; return wrap(s.length?s:['<mrow></mrow>']); }
        case 'num': return `<mn>${esc(t.v)}</mn>`;
        case 'id': return `<mi>${t.v}</mi>`;
        case 'raw': return rawNode(t);
        case 'op': return opNode(t.v);
        case 'cmd': return cmd(t.v);
        default: return '';
      }
    }
    function rawNode(t){
      t.v = t.v.replace(/\\Omega/g,'Ω').replace(/\\mu/g,'µ').replace(/\\,/g,' ').replace(/\\%/g,'%');
      if(t.cmd==='text'||t.cmd==='mbox'||t.cmd==='textbf') return `<mtext${t.cmd==='textbf'?' mathvariant="bold"':''}>${esc(t.v.replace(/ /g,' '))}</mtext>`;
      if(t.cmd==='mathrm'||t.cmd==='unit'){
        const v=t.v.trim();
        return v.length===1 ? `<mi mathvariant="normal">${esc(v)}</mi>` : `<mi>${esc(v)}</mi>`;
      }
      if(t.cmd==='hl'){ const a=arg(); return `<mrow class="hl-${t.v.trim()}">${a}</mrow>`; }
      if(t.cmd==='mathcal'){ const v=t.v.trim(); return `<mi>${CAL[v]||esc(v)}</mi>`; }
      return '';
    }
    function opNode(v){
      if('()[]|'.includes(v)) return `<mo stretchy="false">${v}</mo>`;
      if(v==='-') return '<mo>−</mo>';
      if(v==='°'||v==='%') return `<mi mathvariant="normal">${v}</mi>`;
      if(v==='~') return '<mspace width="0.3em"></mspace>';
      if(v==='*') return '<mo>×</mo>';
      return `<mo>${esc(v)}</mo>`;
    }
    function cmd(n){
      if(n in GREEK) return UPPER.has(n) ? `<mi mathvariant="normal">${GREEK[n]}</mi>` : `<mi>${GREEK[n]}</mi>`;
      if(FUNCS.has(n)) return `<mi>${n}</mi>`;
      if(n in SPACE) return `<mspace width="${SPACE[n]}"></mspace>`;
      if(n==='int') return '<mo largeop="true">∫</mo>';
      if(n in OPS){ const o=OPS[n]; if(o==='⟨'||o==='⟩'||o==='|') return `<mo stretchy="false">${o}</mo>`; return `<mo>${esc(o)}</mo>`; }
      switch(n){
        case 'frac': return `<mfrac>${arg()}${arg()}</mfrac>`;
        case 'dfrac': return `<mstyle displaystyle="true"><mfrac>${arg()}${arg()}</mfrac></mstyle>`;
        case 'tfrac': return `<mstyle displaystyle="false"><mfrac>${arg()}${arg()}</mfrac></mstyle>`;
        case 'sqrt': return `<msqrt>${arg()}</msqrt>`;
        case 'hat': case 'widehat': return `<mover accent="true">${arg()}<mo stretchy="false">ˆ</mo></mover>`;
        case 'vec': return `<mover accent="true">${arg()}<mo stretchy="false">→</mo></mover>`;
        case 'overrightarrow': return `<mover accent="true">${arg()}<mo>→</mo></mover>`;
        case 'bar': case 'overline': return `<mrow class="ovl">${arg()}</mrow>`;
        case 'underline': case 'cplx': return `<mrow class="unl">${arg()}</mrow>`;
        case 'boxed': return `<mrow class="boxed">${arg()}</mrow>`;
        case 'left': { const o=delim(); const inner=seq(false,'right'); p++; const c=delim();
          return `<mrow>${o?`<mo>${o}</mo>`:''}${wrap(inner.length?inner:['<mrow></mrow>'])}${c?`<mo>${c}</mo>`:''}</mrow>`; }
        case 'right': return '';
        case 'vecc': { const a=arg(), b=arg(); return `<mrow><mo>(</mo><mtable><mtr><mtd>${a}</mtd></mtr><mtr><mtd>${b}</mtd></mtr></mtable><mo>)</mo></mrow>`; }
        case '|': return '<mo stretchy="false">‖</mo>';
        case '{': return '<mo stretchy="false">{</mo>';
        case '}': return '<mo stretchy="false">}</mo>';
        case '%': return '<mi mathvariant="normal">%</mi>';
        case 'displaystyle': return '';
        case 'imath': return '<mi>ı</mi>';
        case 'jmath': return '<mi>ȷ</mi>';
        case 'Rarr': return '<mo>⟶</mo>';
        default: return `<mi mathvariant="normal">${esc(n)}</mi>`;
      }
    }
    const body = seq(false);
    return `<mrow>${body.join('')}</mrow>`;
  }

  function toMML(src, display){
    try{
      return `<math${display?' display="block"':''}>${convert(src)}</math>`;
    }catch(e){
      console.warn('TeX error', src, e);
      return `<code>${esc(src)}</code>`;
    }
  }

  /* rendu automatique des délimiteurs \( \) et \[ \] */
  function render(root){
    root = root || document.body;
    const walker=document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(n){
        const par=n.parentNode;
        if(!par || (par.closest && par.closest('script,style,textarea,code,pre,math,.no-math'))) return NodeFilter.FILTER_REJECT;
        const v=n.nodeValue;
        return (v.indexOf('\\(')>=0 || v.indexOf('\\[')>=0) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });
    const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
    const re=/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g;
    for(const n of nodes){
      const s=n.nodeValue; const frag=document.createDocumentFragment(); let i=0; let m; re.lastIndex=0;
      while((m=re.exec(s))){
        if(m.index>i) frag.append(s.slice(i,m.index));
        const disp = m[2]!==undefined;
        const el=document.createElement(disp?'span':'span');
        el.className = disp ? 'mblock' : 'minl';
        el.innerHTML = toMML(disp?m[2]:m[1], disp);
        frag.append(el); i=re.lastIndex;
      }
      if(i<s.length) frag.append(s.slice(i));
      n.parentNode.replaceChild(frag,n);
    }
  }
  /* raccourci : remplace le contenu d'un élément par une formule */
  function set(el, src, display){ el.innerHTML = toMML(src, display); }
  /* chaîne mélangeant texte et \( \) -> HTML */
  function html(str){
    return str.replace(/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g, (all,a,b)=> b!==undefined ? `<span class="mblock">${toMML(b,true)}</span>` : `<span class="minl">${toMML(a,false)}</span>`);
  }
  return {toMML, render, set, html};
})();
