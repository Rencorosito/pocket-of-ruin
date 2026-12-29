// IDIOMAS. El español es el original y vive en el código; $L busca cada texto en idiomas.js y, si falta, deja el español.
// $L`...${x}...` o $L('...'). Los huecos van como {} (en orden) o {n} si la traducción los cambia de sitio.
(()=>{let g='';const K='fosa8',KI='fosa8_idioma',ok=x=>/^(es|en|pt)$/.test(x);
try{g=localStorage.getItem(KI)||''}catch(e){}if(!ok(g)){const m=/idioma=(es|en|pt)/.exec(window.name||'');g=m?m[1]:''}
if(!ok(g)){let ya=0;try{ya=!!localStorage.getItem(K)}catch(e){}// quien ya jugaba sigue en español; a los demás, el de su aparato
 g=ya?'es':((navigator.languages||[navigator.language||'es']).map(x=>String(x).slice(0,2).toLowerCase()).find(ok)||'en')}
const F=/[#&]idioma=(es|en|pt)/.exec(location.hash);if(F)g=F[1];
window.LANG=g;document.documentElement.lang=g=='pt'?'pt-BR':g;
window.ponIdioma=x=>{if(!ok(x))return;try{localStorage.setItem(KI,x)}catch(e){}window.name='idioma='+x;location.reload()};
// miles y decimales: en portugués van al revés
window.SEP=g=='pt'?'.':',';window.LOC=g=='pt'?t=>String(t).replace(/[.,]/g,c=>c=='.'?',':'.'):t=>t;
const H='\u0001',ix=g=='en'?0:1,D=()=>window.TXD||{},rev=new Map(),falta=window.$falta=new Set();
const une=(s,v)=>{let r=s[0];for(let i=1;i<s.length;i++)r+=String(v[i-1])+s[i];return r};
if(g=='es'){window.$L=(s,...v)=>typeof s=='string'?s:une(s,v);window.$ES=t=>t;window.$DOM=()=>{};return}
// programa de un texto: trozos fijos y huecos [n, esVisible]
function arma(str){const P=[];let n=0;const pon=(x,vis)=>{x.split(H).forEach((q,i)=>{if(i)P.push([n++,vis]);if(q)P.push(q)})};
 const texto=x=>{const m=/^(\s*)([\s\S]*?)(\s*)$/.exec(x),k=m[2].replace(/\s+/g,' ').split(H).join('{}'),t=D()[k];if(!t){if(/[a-záéíóúñ]{3}/i.test(k))falta.add(k);return pon(x,true)}
  const c=m[2].split(H).length-1,b=n;let j=0;if(m[1])P.push(m[1]);t[ix].split(/(\{\d*\})/).forEach(q=>{const h=/^\{(\d*)\}$/.exec(q);if(h)P.push([b+(h[1]?+h[1]:j++),true]);else if(q)P.push(q)});n=b+c;if(m[3])P.push(m[3])};
 const at=/(\s(?:aria-label|alt|title|placeholder|aria-valuetext)=")([^"]*)(")/g;
 str.split(/(<[^>]*>)/).forEach(q=>{if(!q)return;if(q[0]!='<'||q.slice(-1)!='>'){let l=0,m;at.lastIndex=0;while(m=at.exec(q)){texto(q.slice(l,m.index));pon(m[1]);texto(m[2]);pon(m[3]);l=at.lastIndex}l<q.length&&texto(q.slice(l));return}
  let l=0,m;at.lastIndex=0;while(m=at.exec(q)){pon(q.slice(l,m.index)+m[1]);texto(m[2]);pon(m[3]);l=at.lastIndex}pon(q.slice(l))});return P}
const cT=new WeakMap(),cS=new Map(),val=(v,vis)=>vis&&g=='pt'&&typeof v=='number'&&v%1?String(v).replace('.',','):String(v);
window.$L=(s,...v)=>{let P;const l=typeof s=='string';if(l){P=cS.get(s);if(!P)cS.set(s,P=arma(s))}else{P=cT.get(s);if(!P)cT.set(s,P=arma(s.join(H)))}
 let r='';for(const p of P)r+=typeof p=='string'?p:val(v[p[0]],p[1]);if(r.length<170&&r.length>2&&!rev.has(r)){if(rev.size>1500)rev.delete(rev.keys().next().value);rev.set(r,l?s:une(s,v.map(x=>typeof x=='string'?rev.get(x)||x:x)))}return r};
// el español de un texto ya traducido, para las reglas que miran cómo empieza un aviso
window.$ES=t=>{t=String(t);if(rev.has(t))return rev.get(t);let a='',b='';for(const k of rev.keys()){if(k.length>a.length&&t.startsWith(k))a=k;if(k.length>b.length&&t.endsWith(k))b=k}return a?rev.get(a)+t.slice(a.length):b?t.slice(0,-b.length)+rev.get(b):t};
// lo que ya está escrito en la página
window.$DOM=r=>{const w=document.createTreeWalker(r,5),N=[];while(w.nextNode())N.push(w.currentNode);for(const n of N){if(n.nodeType==3){if(!/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)&&/[a-z]{2}/i.test(n.data))n.data=$L(n.data)}else for(const a of['aria-label','title','alt','placeholder'])if(n.hasAttribute(a))n.setAttribute(a,$L(n.getAttribute(a)))}}
})();
