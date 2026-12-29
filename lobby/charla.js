// ============ CHARLA: hablar, mirar y reaccionar ============
// Va encima de reposo y oficio (orden 9). Todo entra y sale con resortes, así las manos vuelven solas a lo que pedía oficio.js.
{
const B=BAR,clamp=(x,a,b)=>x<a?a:x>b?b:x;
// ---- lo que dice por su cuenta. t = texto, g = gesto, si = cuándo vale (d: datos del momento)
B.lineas=[
 {t:$L('¿Juegas o vienes a calentar el banco?'),g:'encoge'},
 {t:$L('Los tacos no muerden. Casi ninguno.'),g:'ofrece'},
 {t:$L('¿Esa tiza? Antes tenía nombre y apellido.'),g:'golpea'},
 {t:$L('La tercera mesa siempre tiene dueño.'),g:'golpea'},
 {t:$L('Los jefes no hacen trampa. Cambian las reglas.'),g:'encoge'},
 {t:$L('La 8 va al final. Siempre hay alguien con prisa.'),g:'golpea'},
 {t:$L('No me mires así. Yo no inventé los plazos.'),g:'encoge'},
 {t:$L('La deuda no duerme. Yo sí, a ratos. No se lo cuentes.'),g:'ojo'},
 {t:$L('Paga el plazo y hablamos. Si no, habla la prensa.'),g:'senala'},
 {t:$L('Tómate tu tiempo. El plazo no lo hará.'),g:'ofrece'},
 {t:$L('Racha larga, deuda corta. No tiene más ciencia.'),g:'golpea'},
 {t:$L('No acepto propinas. Tampoco excusas.'),g:'pecho'},
 {t:$L('Limpio la barra. Las manchas prefieren quedarse.'),g:'golpea'},
 {t:$L('¿Guardando tizas? Allá abajo nadie se jubila.'),g:'encoge'},
 {t:$L('Tu frasco ya no da más. Vacíalo antes de que hable.'),g:'senala',si:d=>d.polvo>=.95},
 {t:$L('Frasco lleno. La sala dejó de contar por ti.'),g:'ofrece',si:d=>d.polvo>=.95},
 {t:$L('Tu sala sigue juntando polvo. Yo también.'),g:'pecho',si:d=>d.polvo>.35&&d.polvo<.95},
 {t:$L('Cara nueva. La Ayuda está en la barra, sin cargo.'),g:'ofrece',si:d=>d.nuevo},
 {t:$L('Primera vez, ¿no? Dale a Jugar. Yo te veo bajar.'),g:'senala',si:d=>d.nuevo},
 {t:$L('Volviste. Tu silla todavía está tibia.'),g:'ofrece',si:d=>!d.nuevo&&d.rato<90},
 {t:$L('Vuelves mucho para alguien que debe tanto.'),g:'senala',si:d=>!d.nuevo},
 {t:$L('Dejaste una mesa a medias. Ella se acuerda.'),g:'golpea',si:d=>d.partida},
 {t:$L('Tu deuda sigue abajo. Pregunta por ti.'),g:'senala',si:d=>d.partida},
 {t:$L('Llevas rato mirando. Las bolas no bajan solas.'),g:'senala',si:d=>d.rato>60},
 {t:$L('Si te vas a quedar, al menos mira los tacos.'),g:'ofrece',si:d=>d.rato>75}];
const GRACIAS=$L('Polvo recogido. Cuéntalo; yo ya lo conté.');

let h,dato=null;
// ---- resortes: siguen al objetivo sin saltos (amortiguado justo, exacto para cualquier dt)
const res=n=>({x:new Float64Array(n),v:new Float64Array(n),o:new Float64Array(n)});
const paso=(r,w,dt)=>{const e=Math.exp(-w*dt);for(let i=0;i<r.x.length;i++){const a=r.x[i]-r.o[i],b=r.v[i]+a*w;r.x[i]=(a+b*dt)*e+r.o[i];r.v[i]=(r.v[i]-b*w*dt)*e}};
const cero=r=>{r.x.fill(0);r.v.fill(0);r.o.fill(0)};
// cuerpo: 0-2 cabeza, 3-5 torso, 6-8 raíz, 9 sombrero sube, 10 ojos, 11 mandíbula fija
const cu=res(12),boca=res(1),gz=res(1),mi=res(3),an=res(2),pup=res(2);
const mano=[0,1].map(()=>({w:res(1),h:res(14),on:0}));  // 0-2 punto, 3-5 giro, 6-10 dedos, 11-13 codo

// ---- el texto que se escribe solo
const L={txt:'',a:null,b:null,i:0,t:0,fin:0,vivo:0,g:null,t0:0,suena:0,c:[],bo:[],ac:[]};
let voz=null,porMi=0,tocado=0,frenar=0,ultBlip=0,quietoDesde=0,ultMia=-99,espera=20,inclina=0,usadas=[],cab=0,cabV=0;
const VOC={a:1,'á':1,o:.8,'ó':.8,e:.68,'é':.68,i:.42,'í':.45,u:.4,'ú':.45,'ü':.4},FLOJA=/^(?:pero|para|como|esta|este|todo|aquí|algo|antes|desde|sobre|cuando|donde)$/i;
function ritmo(t){ // tiempo, apertura y acento de cada letra
 const n=t.length,c=L.c,b=L.bo,a=L.ac;c.length=b.length=a.length=n;let s=0;
 for(let i=0;i<n;i++){const k=t[i].toLowerCase(),o=VOC[k];a[i]=0;b[i]=o?o*.55:/[mbpv]/.test(k)?.02:/[a-zñ0-9]/.test(k)?.2:k==' '?.08:0;c[i]=s;s+=k==','?.2:/[.;:!?…]/.test(k)?(/[.!?…]/.test(t[i+1]||'')?.1:i<n-1?.34:.05):k==' '?.034:.043}
 const re=/[a-záéíóúüñ0-9]+/gi;let m;while(m=re.exec(t)){const p=m[0];let j=-1;const vs=[];for(let i=0;i<p.length;i++)if(VOC[p[i].toLowerCase()])vs.push(i);
  j=p.search(/[áéíóú]/i);if(j<0&&vs.length)j=/[aeiouns]$/i.test(p)&&vs.length>1?vs[vs.length-2]:vs[vs.length-1];
  if(j<0){a[m.index]=1;b[m.index]=.7;continue} // la 8
  b[m.index+j]=VOC[p[j].toLowerCase()];const sig=t[m.index+p.length]||'.';
  if(/[.,;:!?]/.test(sig))a[m.index+j]=1;else if(p.length>4&&!FLOJA.test(p))a[m.index+j]=.55}
 return s}
const gesto=t=>/ojo|mir[aeo]/i.test(t)?'ojo':/\b(?:8|siempre al final|consejo)\b/i.test(t)?'golpea':/hueles|siéntate|\bt[úu]\b|\bte\b|pagaste|ganaste/i.test(t)?'senala':/casa|toma|escoge|trago|invita/i.test(t)?'ofrece':/\?/.test(t)?'encoge':'ofrece';
const corta=()=>{L.i=L.txt.length;L.t=L.fin;L.vivo=0;if(L.a){L.a.data=L.txt;L.b.textContent=''}};
B.alHablar=(t,e,demora=0)=>{const S=B.S;corta();const d=B.lineas.find(l=>l.t==t);
 L.txt=t;L.fin=ritmo(t)+.12;L.g=d?d.g:gesto(t);L.t=-demora;L.i=0;L.t0=S.t+demora;L.vivo=1;L.suena=!porMi&&!demora&&tocado;L.a=L.b=null;
 if(e){const v=document.createElement('span');v.setAttribute('aria-hidden','true');L.a=document.createTextNode('');L.b=document.createElement('span');L.b.style.visibility='hidden';L.b.textContent=t;v.append(L.a,L.b);
  // la frase entera va de una vez a los lectores de pantalla; lo que se escribe letra por letra no se anuncia. Lo que dice por su cuenta no interrumpe
  const bo=e.closest('.lbv');e.removeAttribute('aria-live');e.replaceChildren(v);
  if(bo){voz=bo.parentNode.querySelector('.lvoz');if(!voz){voz=document.createElement('p');voz.className='vh lvoz';bo.after(voz)}voz.setAttribute('aria-live',porMi?'off':'polite');L.voz=1}}
 S.habla=L.fin+demora;if(!demora&&!porMi){inclina=S.t+1.5;espera=20}
 if(B.quieto()){corta();S.habla=0;if(voz)voz.textContent=t;L.voz=0;B.pinta=1}};
function escribe(S,dt){if(L.voz){L.voz=0;if(voz)voz.textContent=L.txt}
 if(!L.vivo)return 0;L.t+=dt;const n=L.txt.length;let k=L.i;
 while(k<n&&L.c[k]<=L.t){if(L.ac[k])cabV+=L.ac[k]*2.3;if(L.suena&&L.bo[k]>.3&&S.t-ultBlip>.09){ultBlip=S.t;h.snd(172+(L.txt.charCodeAt(k)*7)%46,.05,.022,'triangle',150)}k++}
 if(k!=L.i){L.i=k;if(L.a){L.a.data=L.txt.slice(0,k);L.b.textContent=L.txt.slice(k)}}
 S.habla=Math.max(0,L.fin-L.t);if(L.t>=L.fin){L.vivo=0;quietoDesde=S.t}
 return L.t<0||!L.vivo?0:k?L.bo[k-1]:0}

// ---- tocar mientras escribe completa la frase; el toque no pide otra
const enLobby=()=>B.lista&&document.querySelector('#ov.lobby:not([hidden]) .lbv');
addEventListener('pointerdown',e=>{if(!enLobby())return;tocado=1;quietoDesde=B.S.t;const v=e.target.closest&&e.target.closest('.lbv');frenar=v&&L.vivo;if(L.vivo&&!v&&!(e.target.closest&&e.target.closest('button'))){corta();B.S.habla=0}},true);
addEventListener('click',e=>{const v=e.target.closest&&e.target.closest('.lbv');if(!v||!B.lista)return;if(L.vivo||frenar){frenar=0;corta();B.S.habla=0;inclina=B.S.t+.9;quietoDesde=B.S.t;e.stopPropagation();e.preventDefault()}else tocado=1},true);
addEventListener('keydown',()=>{if(B.lista)quietoDesde=B.S.t},true);
let dx=0,dy=0,dedoT=-9;
addEventListener('pointermove',e=>{if(enLobby())B.foco(e.clientX,e.clientY)},{passive:true});

// ---- gestos de las manos. e = -1 / 1 según el lado; todo en metros del bar
const DED={abre:[0,0,0,0,0],flojo:[.18,.14,.16,.2,.1],puno:[1,1,1,1,.8]};
// el índice queda junto al pulgar: dedo 0 en su mano de x>0, dedo 3 en la otra
function pon(i,x,y,z,rx,ry,rz,f,indice,cx,cy,cz){const m=mano[i],o=m.h.o,e=i?1:-1;m.on=1;if(!i&&!B.aco&&z>-.35){cx*=.4;cz-=.45;x=Math.min(x,.17)} // de pie, los tacos están pegados a su derecha
 o[0]=x*e;o[1]=y;o[2]=z;o[3]=rx;o[4]=ry*e;o[5]=rz*e;for(let j=0;j<5;j++)o[6+j]=f[j];if(indice!=null)o[6+(i?0:3)]=indice;o[11]=cx*e;o[12]=cy;o[13]=cz}
const G={
 encoge(k,b){for(let i=0;i<2;i++)pon(i,.265,1.35+b*.03,-.43,-.1,.35,-2.75,DED.flojo,null,.6,-.7,-.3);cu.o[7]+=.022;cu.o[2]+=.13;cu.o[0]+=.03},
 senala(k,b,l){pon(l,.19,1.37+b*.02,-.25-b*.05,.02,-.12,-.3,DED.puno,0,.7,-.5,-.4);cu.o[3]+=.05;cu.o[4]+=l?-.12:.12},
 ofrece(k,b,l){pon(l,l?.2:.165,1.27+b*.03,-.25,.12,.1,-2.95,DED.flojo,null,.65,-.6,-.4);cu.o[2]+=l?-.08:.08},
 golpea(k,b,l){const s=Math.max(0,Math.sin(k*13));pon(l,.19,1.108+(k<1.35?s*.085:0),-.17,.42-(k<1.35?s*.5:0),-.15,0,DED.puno,.05,.7,-.1,-.4);cu.o[0]+=.05},
 ojo(k,b,l){const e=l?1:-1;v.set(e*.245,-.02,.27);B.R.cabeza.localToWorld(v);pon(l,v.x*e,v.y,v.z,-.5,-2.1,-.3,DED.puno,.05,.7,-.5,-.75);cu.o[2]+=l?.1:-.1;cu.o[10]+=.12},
 pecho(k,b,l){const e=l?1:-1;v.set(e*.1,.27+b*.015,.21);B.R.torso.localToWorld(v);pon(l,v.x*e,v.y,v.z,-.25,-1.45,-1.5,DED.flojo,null,.8,-.5,.1);cu.o[0]+=.06}};
// ---- reacción a cada objeto tocado. k = segundos desde el toque; se entiende en los primeros 200 ms
const DUR={tacos:1.3,col:1.6,taller:1.5,libreta:1.5,opts:1.9,dia:1.7,polvo:1.5,help:1.4};
const R={
 tacos(k){cu.o[0]+=.34*Math.max(0,Math.sin(k*13));cu.o[3]+=.08;cu.o[10]-=.3},
 col(k){cu.o[3]-=.2;cu.o[8]-=.07;cu.o[0]-=.1;cu.o[10]+=.25;cu.o[9]+=.035;for(let i=0;i<2;i++)pon(i,.26,1.29,-.42,-1.3,.15,0,DED.abre,null,.7,-.6,-.3)},
 taller(k,p,l){const e=l?1:-1,x=p[0]*e;const X=clamp(x*.8,.14,.23);pon(l,X,1.3,-.3,.5,Math.atan2(x-X,p[2]+.36),-.15,DED.puno,0,.45,-.35,-.6);cu.o[3]+=.08;cu.o[4]+=e*.14},
 libreta(k,p,l){G.pecho(k,-Math.abs(Math.sin(k*11))*(k<.9?2:0),l);cu.o[3]+=.12;cu.o[0]+=.03;cu.o[10]-=.3},
 opts(k,p,l){const e=l?1:-1;v.set(e*.28,.03,.12);B.R.cabeza.localToWorld(v);pon(l,v.x*e,v.y,v.z,-1.2,-.5,-.1,DED.flojo,null,.7,-.5,-.75);cu.o[2]-=e*.24+Math.sin(k*9)*.03;cu.o[1]-=e*.1;cu.o[4]+=e*.1;cu.o[10]-=.5},
 dia(k){const s=Math.sin(k*17)*.045;for(let i=0;i<2;i++)pon(i,.05,1.2,-.36+(i?s:-s),-.35,-.12,-1.35,DED.flojo,null,.9,-.35,-.1);cu.o[3]+=.12;cu.o[7]-=.01;cu.o[11]+=.32;cu.o[2]+=s*1.2;cu.o[10]-=.25},
 polvo(k,p,l){const e=l?1:-1,y=.04*Math.max(0,1-k*3);pon(l,clamp(p[0]*e,.15,.34),1.23+y,-.2,.15,-.05,-3,DED.abre,null,.8,-.4,-.2);cu.o[3]+=.08;cu.o[2]+=e*.1},
 help(k){cu.o[7]+=.03;cu.o[3]-=.07;cu.o[0]-=.24*Math.exp(-k*1.2);cu.o[9]+=.045*Math.max(0,1-k*2);cu.o[10]+=.25}};
const rc={k:'',t:-9,p:[0,1,0]};let visto=null;

// ---- mirada: la base gira la cabeza despacio; aquí se adelanta el giro lo que le falte
let v=null,estY=0,estP=0,yy=0,pp=0;
function angulo(x,y,z){const c=B.R.cuello;v.set(x,y,z);c.worldToLocal(v);yy=clamp(Math.atan2(v.x,v.z),-1,1);pp=clamp(-Math.atan2(v.y-.18,Math.hypot(v.x,v.z)),-.45,.65)}
const ojosBase=[];
function pupilas(x,y){const p=B.pupilas;if(!p)return;if(typeof p=='function')return p(x,y);if(!Array.isArray(p))return;p.forEach((o,i)=>{if(!o||!o.position)return;const b=ojosBase[i]||(ojosBase[i]=[o.position.x,o.position.y]);o.position.x=b[0]+x*.013;o.position.y=b[1]-y*.011})}
// qué manos usa cada acción de oficio.js: 0 libre, 1 lleva algo (solo se mueve de sitio), 2 no se toca
const OCU={pulir:[1,1],limpiar:[0,1],servir:[2,2],brindar:[0,1],coctelera:[2,2],sombrero:[0,2],bola:[2,2],moneda:[0,2]},LIB=[0,0],LLENO=[2,2];
const ocupa=(S,i)=>(S.accion?OCU[S.accion]||LLENO:LIB)[i];

function elige(S){const d={polvo:S.polvo||0,rato:S.t-(S.entro||0),nuevo:dato.nuevo,partida:dato.partida};
 // lo que depende del momento va primero la mitad de las veces
 let c=B.lineas.filter(l=>(!l.si||l.si(d))&&!usadas.includes(l.t)&&l.t!=S.texto);const e=c.filter(l=>l.si);if(e.length&&Math.random()<.5)c=e;
 if(!c.length){usadas=[];return null}const l=c[Math.random()*c.length|0];usadas.push(l.t);if(usadas.length>12)usadas.shift();return l.t}

B.parte({n:'charla',arma(h_){h=h_;v=new h.THREE.Vector3()},entra(S){const p=document.querySelector('#ov.lobby .lbv p'),m=h.meta,polvo=rc.k=='polvo'&&visto&&S.t-rc.t<1.2;
 dato={nuevo:!m.runs&&!m.top&&!m.best,partida:!!document.querySelector('#ov.lobby [data-a=cont]')};visto=null;L.vivo=0;quietoDesde=S.t;ultMia=Math.min(ultMia,S.t);inclina=0;dedoT=-9;
 if(!polvo){rc.t=-9;for(const r of[cu,boca,gz,mi,an,pup])cero(r);mi.x[1]=mi.o[1]=1.7;mi.x[2]=mi.o[2]=1.5;for(const q of mano)cero(q.w);cab=cabV=0}
 if(p){const t=polvo?GRACIAS:p.textContent.trim();S.texto=t;S.dijo=S.t;B.alHablar(t,p,polvo?.1:.35)}}});

B.capa({n:'charla',orden:9,f(P,t,dt,S){if(!B.R||!v||!dato)return;const cal=B.quieto()?.5:1;
 if(S.toco&&S.toco!==visto){visto=S.toco;rc.k=S.toco.k;rc.t=t;rc.p=S.toco.p;quietoDesde=t}
 const abre=escribe(S,dt),kr=t-rc.t,reac=kr<(DUR[rc.k]||0),habla=L.vivo&&L.t>=0;
 // si nadie hace nada, comenta algo; cada vez deja pasar más tiempo
 if(cal==1&&!L.vivo&&!reac&&t-quietoDesde>14&&t-ultMia>espera){const l=elige(S);if(l){porMi=1;B.dice(l);porMi=0;ultMia=t;espera=Math.min(60,espera*1.35)}}
 // objetivos de este cuadro
 cu.o.fill(0);mano[0].on=mano[1].on=0;
 // cabeceo en las palabras fuertes
 cabV+=(-190*cab-17*cabV)*dt;cab+=cabV*dt;
 if(reac){let l=rc.p[0]<-.02?0:1;if(ocupa(S,l)>ocupa(S,1-l))l=1-l;R[rc.k]&&R[rc.k](kr,rc.p,l)}
 else if(L.g&&t>L.t0+.1&&(habla||t<L.t0+1.3)&&t<L.t0+2.6&&cal==1){const libre0=!ocupa(S,0),libre1=!ocupa(S,1),dos=L.g=='encoge';let l=(L.txt.length+(L.txt.charCodeAt(2)||0))%2;if(!(l?libre1:libre0))l=1-l;if(dos?libre0&&libre1:l?libre1:libre0)G[L.g](t-L.t0-.1,clamp(cab*9,-1,1),l);else cu.o[2]+=dos?.14:0}
 const cerca=t<inclina;if(cerca){cu.o[3]+=.24;cu.o[8]+=.05;cu.o[0]-=.1}
 const be=1-(S.bebe||0);if(be<1)for(let i=0;i<9;i++)cu.o[i]*=be; // con el vaso en la boca no se mueve de ahí
 paso(cu,reac?27:cerca?14:10,dt);const c=cu.x;
 P.cabeza[0]+=c[0]*cal+cab;P.cabeza[1]+=c[1]*cal;P.cabeza[2]+=c[2]*cal;P.torso[0]+=c[3]*cal+cab*.12;P.torso[1]+=c[4]*cal;P.torso[2]+=c[5]*cal;for(let i=0;i<3;i++)P.raiz[i]+=c[6+i]*cal;P.sombrero[3]+=Math.max(0,c[9]+Math.max(0,-cab)*.06)*cal;
 if(Array.isArray(P.ojos)){P.ojos[0]*=1+c[10];P.ojos[1]*=1+c[10]}else P.ojos*=1+c[10];
 // mandíbula
 boca.o[0]=abre;paso(boca,38,dt);P.boca=clamp(Math.max(P.boca*(habla?0:1),boca.x[0]*1.05,c[11]),0,1);
 // manos: se mezclan sobre lo que ya hacían
 for(let i=0;i<2;i++){const m=mano[i],D=P.mano[i],oc=ocupa(S,i);if(oc>1)m.on=0;m.oc=(m.oc||0)+((oc?1:0)-(m.oc||0))*(1-Math.exp(-dt*12));m.w.o[0]=m.on;if(m.on&&m.w.x[0]<.02){m.h.x.set(m.h.o);m.h.v.fill(0)}paso(m.h,reac?22:14,dt);paso(m.w,reac?18:m.on?10:8,dt);const w=clamp(m.w.x[0],0,1);if(w<.001)continue;const x=m.h.x,wg=w*(1-m.oc);
  for(let j=0;j<3;j++){D.p[j]+=(x[j]-D.p[j])*w;D.r[j]+=(x[3+j]-D.r[j])*wg;D.codo[j]+=(x[11+j]-D.codo[j])*w}D.p[1]+=w*(1-w)*.1;
  const f=D.cierre,a=Array.isArray(f),n=m.f||(m.f=[0,0,0,0,0]);for(let j=0;j<5;j++){const q=a?f[j]:f;n[j]=q+(x[6+j]-q)*wg}D.cierre=n}
 // mirada: objeto tocado > jugador (cuando habla o se inclina) > dedo
 if(S.dedo&&(S.dedo[0]!=dx||S.dedo[1]!=dy)){dx=S.dedo[0];dy=S.dedo[1];dedoT=t}
 let w=0;const o=mi.o,cp=B.cam.position;
 if(reac){w=1;o[0]=rc.p[0];o[1]=rc.p[1];o[2]=rc.p[2]}
 else if(cerca||habla){w=cerca?1:S.accion?.6:.9;o[0]=cp.x+Math.sin(t*1.3)*.06;o[1]=cp.y-.1;o[2]=cp.z}
 else if(t-dedoT<3.5){w=.75;o[0]=dx*.95;o[1]=1.45+dy*.75;o[2]=.45}
 w*=be;gz.o[0]=w;if(gz.x[0]<.02&&w)mi.x.set(o),mi.v.fill(0);paso(gz,reac?30:9,dt);paso(mi,reac?34:10,dt);paso(an,reac?30:7,dt);const g=clamp(gz.x[0],0,1),q=mi.x;
 if(g>.004){angulo(q[0],q[1],q[2]);an.o[0]=reac?.05:.7;const Y=yy,I=Math.min(pp,an.x[0]);const M=P.mira||[0,1.66,1.2];P.mira=[M[0]+(q[0]-M[0])*g,M[1]+(q[1]-M[1])*g,M[2]+(q[2]-M[2])*g];
  P.cabeza[1]+=(Y-estY)*g;P.cabeza[0]+=(I-estP)*g}
 if(P.mira)angulo(P.mira[0],P.mira[1],P.mira[2]);else yy=pp=0;const k=1-Math.exp(-dt*7);estY+=(yy-estY)*k;estP+=(pp-estP)*k;
 // las pupilas llegan antes que la cabeza y siguen el dedo
 const s=t-dedoT<3.5||reac?1:0;pup.o[0]=clamp((yy-estY)*2.6+(s?clamp(reac?rc.p[0]*1.3:dx,-1,1)*.75:0),-1,1);pup.o[1]=clamp((pp-estP)*2.6+(s?(reac?.55:-dy*.6):0),-1,1);paso(pup,32,dt);pupilas(pup.x[0],pup.x[1])}});
}
