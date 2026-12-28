// REPOSO: la vida del cantinero cuando nadie le pide nada (capa 1).
// Respira, carga el peso de un lado al otro, mira cosas, parpadea, tamborilea, se truena el cuello, se inclina a ver
// al jugador y, si lo dejan solo unos 40 s, cabecea y despierta de un susto. Las manos quedan plantadas en la barra.
// BAR.duerme() lo pone a cabecear. Avisa a las otras capas en S.reposo: {gesto: nombre o '', dormido: bool, quieto: s sin tocar}. BAR.gesto('cuello') fuerza uno.
{
const B=BAR,PI=Math.PI,abs=Math.abs,min=Math.min,max=Math.max,lim=(v,a,b)=>v<a?a:v>b?b:v;
let sem=4127;const az=(a,b)=>{sem=sem*16807%2147483647;return a+(b-a)*sem/2147483647};
// curva por claves [t,v, t,v ...] con entrada y salida suaves
const kf=(K,t)=>{const n=K.length;if(t<=K[0])return K[1];for(let i=2;i<n;i+=2)if(t<K[i]){const u=(t-K[i-2])/(K[i]-K[i-2]);return K[i-1]+(K[i+1]-K[i-1])*u*u*(3-2*u)}return K[n-1]};
// resorte {x,v}: w = rapidez, z = freno (menos de 1 se pasa un poco y vuelve)
const R=(x=0)=>({x,v:0}),res=(r,a,w,z,dt)=>{const n=Math.ceil(dt*60)||1,d=dt/n;for(let i=0;i<n;i++){r.v+=((a-r.x)*w*w-2*z*w*r.v)*d;r.x+=r.v*d}return r.x};
const va=(x,a,k,dt)=>x+(a-x)*(1-Math.exp(-k*dt));

const JUG=[0,1.98,1.9],SM=[[-.225,1.035,-.352],[.29,1.035,-.345]],SR=[-.2,.16]; // manos en reposo: codos con holgura
const E=S0();function S0(){return{
 t0:-1,ent:-1,toc:null,dx:0,dy:0,sin:0,quieto:0,qv:0,ac:0,acT:0,
 fr:.1,fd:3.6,fa:1,br:0,                                       // respiración: fase, duración, hondura
 w:R(),wa:.35,wb:.35,wt:0,wn:1.2,                             // peso
 mk:'jug',m:[...JUG],mj:[0,0],mt:1.6,mh:0,mo:'',dedo:0,dh:0,   // mirada
 yd:R(),pd:R(),ys:0,ps:0,ty:R(),hx:R(),hy:R(),hz:R(),ha:[0,0,.03],hn:.6,
 oj:1,ot:-1,oq:.2,on:2.2,ov:0,lp:1,                           // párpados
 g:'',gt:0,gw:0,gx:0,gn:5,gu:'',lado:1,                       // gesto
 inc:0,su:0,st:-1,sg:99,sp:1,susA:0,                                   // cabeceo y susto
 sx:R(),sy:R(),sz:R(),sl:0,sv:0,sc:0,ax:0,ay:0,az:0,jw:R(),
 man:[{x:0,z:0,r:0,a:[0,0,0],b:[0,0,0],u:1},{x:0,z:0,r:0,a:[0,0,0],b:[0,0,0],u:1}],nm:9,bw:[0,1.6,-.6]}}
const INFO={gesto:'',dormido:false,quieto:0},M3=[0,0,0],CI=[[0,0,0,0,0],[0,0,0,0,0]];let V,V2;
// salida común que llenan los gestos en cada cuadro
const O={tx:0,ty:0,tz:0,cx:0,cy:0,cz:0,hx:0,hy:0,hz:0,rz:0,ry:0,en:0,bo:0,sho:0,som:0,ojo:1};
const cero=()=>{for(const k in O)O[k]=0;O.ojo=1};
const son=(f,d,v,ty,a)=>{if(B.h&&!E.qv&&E.sin<120)B.h.snd(f,d,v,ty,a)};

// ---- GESTOS: claves en segundos
const C1=[0,0,.3,-.09,.95,.4,1.3,.43,1.38,.54,1.62,.47,2.0,-.12,2.35,-.36,2.55,-.38,2.62,-.47,2.8,-.42,3.45,.05,3.8,0],
 C2=[0,0,.95,.1,1.38,.16,2,-.04,2.4,.1,3.4,-.04,3.8,0],C3=[0,0,.9,.4,1.36,.5,1.4,1,1.7,.25,2.3,.3,2.6,.4,2.64,.8,3,0],C4=[1.36,0,1.4,.16,1.55,0,2.6,0,2.64,.1,2.8,0];
const H1=[0,0,.28,-.12,.85,1,1.9,1,2.05,1.1,2.5,1.06,3.1,-.07,3.5,0],H2=[0,0,.35,-.08,1.15,1,2.45,1,3.3,-.04,3.8,0];
const I1=[0,0,.4,-.16,1.35,1.05,1.8,1,4.3,1,5.3,-.08,5.9,0],I2=[1.1,0,1.7,1,3,1,3.35,-.5,4.3,-.5,5.2,0],I3=[2.5,0,2.62,.3,2.72,0,2.78,.05,2.86,0,3.0,.24,3.09,0];
const T1=[0,0,.5,1,2.4,1,3,0],T2=[0,0,.4,1,2.3,1,2.7,-.6,3.1,0],T3=[0,0,.1,1,.3,-.4,.6,0],L1=[0,0,.1,.24,.2,0,.25,.07,.33,0,.5,.16,.58,0];
const G1=[.15,0,.75,1,2.05,1,2.75,0],G2=[0,0,.75,0,1.05,.5,1.25,-.55,1.55,.15,1.9,0],G3=[0,0,.25,-.03,.9,.12,1.3,-.07,1.9,.02,2.7,0];
const GES={
 // tamborilea del meñique al índice, tres o cuatro pasadas y una última lenta
 tambor:{d:3.1,f(t,w){const i=E.lado>0?1:0,c=CI[i];for(let n=0;n<4;n++){const j=i?3-n:n;let a=0;for(let k=0;k<4;k++){const q=k==3?.13:.068,t0=.25+k*.5+(k==3?.22:0)+n*q,u=(t-t0)/(k==3?.24:.17);if(u>-.6&&u<1)a=max(a,u<0?1+u/.6:u<.45?1:1-(u-.45)/.55*((u-.45)/.55));
    if(u>=1&&E.gp<t0+(k==3?.24:.17))son(i?210:190+n*14,.022,.006,'triangle',90)}
   c[j]-=a*.36*w}
  O.hz+=E.lado*.06*kf(T1,t);O.hx+=.03*kf(T2,t)}},
 // un dedo suelto, impaciente
 dedo:{d:1.7,f(t,w){const i=E.lado>0?1:0,j=i?0:3;let a=0;for(let k=0;k<3;k++){const u=(t-.15-k*.42)/.3;if(u>0&&u<1)a=u<.65?Math.sin(u/.65*PI/2):1-((u-.65)/.35)**2;if(u>=1&&E.gp<.45+k*.42)son(200,.025,.007,'triangle',90)}CI[i][j]-=a*.42*w}},
 // se truena el cuello a un lado y al otro
 cuello:{d:3.8,f(t){const l=E.lado,z=kf(C1,t),s=kf(C3,t);O.hz+=l*z*.62;O.cz+=l*z*.38;O.hx+=kf(C2,t);O.hy-=l*z*.22;O.sho+=s*.02;O.tz-=l*z*.05;O.bo+=kf(C4,t);O.ojo=min(O.ojo,1-.8*lim(s*1.3-.25,0,1));
  if(E.gp<1.36&&t>=1.36)son(1500,.018,.02,'square',300);if(E.gp<2.61&&t>=2.61)son(1150,.018,.014,'square',260)}},
 // mira por encima del hombro: la cabeza va primero, el cuerpo la sigue
 hombro:{d:3.8,mira:1,f(t){const l=E.lado,a=kf(H1,t),b=kf(H2,t);O.cy+=l*a*.1;O.ty+=l*b*.15;O.tx+=.05*b;O.hz-=l*a*.08;O.hx+=.05*a;O.rz+=.018*b;O.en+=l*b*.014}},
 // se inclina hacia el jugador, ladea la cabeza y espera
 inclina:{d:5.9,mira:2,f(t){const l=E.lado,a=kf(I1,t),b=kf(I2,t);O.tx+=.2*a;O.rz+=.05*a;O.cx-=.06*a;O.hz+=l*.17*b;O.hy+=l*.07*b;O.bo+=kf(I3,t);O.sho+=.006*a;if(E.gp<1.9&&t>=1.9)parpa(2)}},
 clac:{d:.8,f(t){O.bo+=kf(L1,t);O.hx-=.03*kf(T3,t);if(E.gp<.2&&t>=.2)son(900,.015,.01,'square',400)}},
 // se acomoda el sombrero con una mano
 sombrero:{d:2.9,mira:2,f(t,w){O.hx+=kf(G3,t);O.hz-=E.lado*.07*kf(G1,t);O.som=kf(G2,t);O.tz-=E.lado*.025*kf(G1,t)}},
};
const PESO=['tambor',3,'dedo',2,'cuello',2,'hombro',2,'clac',2.5,'sombrero',1.4];
function gesto(n,l){if(!GES[n])return;E.g=n;E.gt=0;E.gp=-1;E.gx=0;E.gw=1;E.lado=l||(az(0,1)<.5?-1:1);E.gu=n}
B.gesto=(n,l)=>gesto(n,l);B.duerme=()=>{E.ya=1};
// parpadeo: 0 normal, 1 doble, 2 lento
function parpa(q){if(E.ot<0){E.ot=0;E.ov=q}}
function elige(){let s=0;for(let i=1;i<PESO.length;i+=2)if(PESO[i-1]!=E.gu)s+=PESO[i];s=az(0,s);for(let i=0;i<PESO.length;i+=2)if(PESO[i]!=E.gu&&(s-=PESO[i+1])<=0)return PESO[i];return'clac'}

// ---- MIRADA: una curva de atención. Recién tocado: al jugador y a lo que tocó. Con el rato se distrae.
const KO=[];
function mirar(k,x,y,z,d){E.mk=k;E.m[0]=x;E.m[1]=y;E.m[2]=z;E.mt=d;E.mj[0]=E.mj[1]=0;E.ha[2]=az(-.075,.075)}
function atiende(S){const ab=lim((E.sin-5)/16,0,1),r=az(0,1);
 if(E.mk!='jug'&&r<.62-.22*ab||r<.12){mirar('jug',JUG[0],JUG[1],JUG[2],az(1.8,4.6)*(1-.35*ab));return}
 if(r>.95-.1*ab){const f=B.luces.foco;let x=.05,y=2.35,z=-.1;if(f&&f.getWorldPosition&&V){f.getWorldPosition(V);if(V.z>-.6&&V.y>1.8){x=V.x;y=V.y;z=V.z}}mirar('luz',x,y,z,az(.9,2.2));return}
 if(r>.88-.1*ab){mirar('mano',az(0,1)<.5?-.28:.28,1.36,-.1,az(.7,1.5));return}
 if(!KO.length)for(const k in B.objetos)KO.push(k);
 if(KO.length){let k=KO[az(0,KO.length)|0];if(k==E.mo)k=KO[az(0,KO.length)|0];E.mo=k;const o=B.objetos[k],p=o.g.position;mirar('obj',p.x,1+(o.base||0)+(o.alto||.1)*.6+.38,p.z,az(.8,2));return}
 mirar('jug',JUG[0],JUG[1],JUG[2],2)}
// punto del mundo bajo el dedo, sobre la barra
function dedoA(S){const c=B.cam;if(!c||!V)return false;V.set(S.dedo[0],S.dedo[1],.5).unproject(c).sub(c.position).normalize();let d=V.y<-.05?(1.08-c.position.y)/V.y:9;d=min(d,2.3);E.m[0]=lim(c.position.x+V.x*d,-1.6,1.6);E.m[1]=c.position.y+V.y*d+(d<2.3?.28:0);E.m[2]=max(-.3,c.position.z+V.z*d);return true}

// ---- CABECEO: tiempos desde que empieza el sueño. Dos rescates y al tercero se duerme.
const D1=[0,0,2.6,.2,2.85,.03,3.7,.02,6,.42,6.22,.2,7,.24,8.7,.86,8.95,.78,9.4,.84,11.7,.9,11.92,1.12],   // cabeza que cae
 D2=[0,.95,1.2,.62,2.6,.2,2.8,.92,3.6,.7,5.6,.06,6.2,.4,7,.2,7.8,0],D3=[7.6,0,9,.16,11.6,.2],D4=[0,0,6,.25,9,1],D5=[8,0,9.5,1];const DFIN=11.96;
// ---- SUSTO: tiempos desde que despierta
const U7=[.5,0,1,1],PL=[0,1,.24,0,.42,0,.85,1],U1=[0,0,.13,-.3,.3,-.16,.42,-.2,.95,.03,1.5,0],U2=[0,0,.12,1,.27,.8,.8,-.08,1.3,0],U3=[0,0,.1,1,.24,.95,.52,0],U5=[0,.6,.1,.55,.2,.1,.27,.2,.36,0],U6=[1.95,0,2.05,.13,2.2,-.13,2.35,.1,2.48,-.05,2.62,0];
const SPK=[0,1,.2,0],N1=[0,.3,.1,.32,.48,-.08,.8,.03,1.15,0],N2=[0,.03,.1,.03,.5,0]; // entrada: estaba mirando la barra y levanta la cara
function susto(a){E.st=0;E.spb=E.sp;E.su=-1;E.sg=E.sin+az(38,60);E.inc=E.sin+az(13,22);E.susA=a;E.ot=-1;E.on=.95;E.sv=.75*a;E.g='';E.gn=max(E.gn,7);mirar('jug',JUG[0],JUG[1],JUG[2],.75)}

B.capa({n:'reposo',orden:1,f(P,t,dt,S){
 if(!V&&B.h){V=new B.h.THREE.Vector3();V2=new B.h.THREE.Vector3()}
 S.reposo=INFO;cero();dt=min(dt,.1);
 E.qt=(E.qt||0)-1;if(E.qt<0||S.entro!==E.ent){E.qt=30;E.qv=B.quieto()?1:0}const vivo=E.qv?0:1;
 // -- qué está pasando
 let toque=false;if(S.toco&&S.toco!==E.toc){toque=true;if(S.toco.p)mirar('toco',S.toco.p[0],S.toco.p[1]+.25,S.toco.p[2],1.3)}E.toc=S.toco;
 if(S.entro!==E.ent){E.ent=S.entro;toque=true;mirar('jug',JUG[0],JUG[1],JUG[2],2.4)}
 let mueve=false;if(S.dedo){const d=abs(S.dedo[0]-E.dx)+abs(S.dedo[1]-E.dy);if(d>.015){mueve=true;E.dx=S.dedo[0];E.dy=S.dedo[1]}}
 const ocu=!!S.accion,habla=S.habla>0;
 if(toque||mueve||habla){if(E.su>2.2)susto(1);else if(E.su>=0){E.su=-1;E.on=.1;E.sg=E.sin+12}if(toque||mueve){E.sin=0;E.sg=36;E.inc=az(15,20)}else E.sin+=dt*vivo}else E.sin+=dt*vivo;
 E.ac=va(E.ac,ocu?1:0,ocu?9:3.5,dt);E.acT=ocu?0:E.acT+dt;const li=1-E.ac;
 // -- respiración: sube más rápido de lo que baja y hace una pausa; cada una es distinta
 const dor=E.su>=0?kf(D4,E.su):0;E.fr+=dt/E.fd;if(E.fr>=1){E.fr-=1;E.fd=az(3.3,4.7)*(1+dor*.45);E.fa=az(.75,1.15)*(az(0,1)<.09?1.7:1)*(1+dor*.5)}
 const f=E.fr,bo=f<.38?(1-Math.cos(f/.38*PI))/2:f<.86?(1+Math.cos((f-.38)/.48*PI))/2:0;E.br=va(E.br,bo*E.fa,14,dt);const br=E.br*(vivo||.3);
 // -- peso de un lado al otro, con un empujoncito contrario antes
 E.wn-=dt*vivo;if(E.wn<=0&&E.su<0){const s=E.wb>0?-1:1;E.wa=E.wb;E.wb=az(0,1)<.2?az(-.15,.15):s*az(.5,1);E.wt=.32;E.wn=az(5,10.5);
  if(az(0,1)<.55&&li>.9&&!E.g&&E.st<0){const m=E.man[E.wb>0?0:1];replanta(m,E.wb>0?0:1)}}
 E.wt-=dt;res(E.w,E.wt>0?E.wa-(E.wb-E.wa)*.12:E.wb,3,.72,dt);const w=E.w.x*(1-.4*E.ac);
 // -- sueño
 if(E.ya&&!toque){E.ya=0;E.sin=max(E.sin,E.sg+.01);E.g=''}
 if(E.su<0&&E.st<0&&!E.g&&E.sin>E.sg&&E.acT>1&&!habla&&vivo)E.su=0;
 if(E.su>=0){E.su+=dt;if(ocu){if(E.su>4.5)susto(.8);else{E.su=-1;E.sg=E.sin+12}}else if(E.su>=DFIN)susto(1)}
 E.sp=E.st>=0?E.spb*kf(SPK,E.st+dt):va(E.sp,E.su>=0?1:0,E.su>=0?30:7,dt); // al interrumpirlo temprano, la cabeza vuelve suave
 if(E.su>=0){E.d1=kf(D1,E.su);E.d2=kf(D2,E.su);E.d3=kf(D3,E.su);E.d5=kf(D5,E.su)}
 const S1=E.sp*(E.d1||0),duerme=E.su>7.6;
 O.hx+=S1*.43;O.cx+=S1*.23;O.tx+=S1*.1;O.hz+=S1*.1;O.bo+=E.sp*(E.d3||0);O.sho-=S1*.008;O.en+=S1*.012;
 let alza=0;
 if(E.st>=0){const u=E.st+=dt,a=E.susA,c=kf(U1,u);O.hx+=c*.62*a;O.cx+=c*.12*a;O.tx-=.05*kf(U2,u)*a;O.sho+=.03*kf(U2,u)*a;O.rz-=.01*kf(U2,u);O.bo+=kf(U5,u)*.7*a;O.hy+=kf(U6,u)*1.1;O.ojo=1.18-.18*kf(U7,u);alza=kf(U3,u)*a*li;
  if(E.sa<.75&&u>=.75)mirar('lado',-1.5,1.7,.5,.5);if(E.sa<1.25&&u>=1.25)mirar('lado',1.4,1.6,.6,.55);if(E.sa<1.8&&u>=1.8){mirar('jug',JUG[0],JUG[1],JUG[2],2.6);parpa(1)}E.sa=u;
  if(u>2.9){E.st=-1;E.sa=0;if(li>.95&&E.sc>.02)gesto('sombrero',1)}}else E.sa=0;
 if(vivo&&S.entro!=null&&t-S.entro<1.2){const u=t-S.entro;O.hx+=kf(N1,u);O.tx+=kf(N2,u)*2;O.sho+=.35*kf(N2,u+.1)}
 // -- gestos sueltos
 if(!E.g&&li>.97&&E.su<0&&E.st<0&&vivo){E.gn-=dt;
  if(E.sin>E.inc&&E.sin<E.sg-7&&!habla){E.inc=E.sin+az(24,34);gesto('inclina')}
  else if(E.gn<=0&&!habla&&E.sin>2.5&&E.sin<E.sg-4){E.gn=az(3.2,7.5);gesto(elige())}}
 const cu=.12+S1*.12;for(let i=0;i<2;i++)for(let j=0;j<5;j++)CI[i][j]=cu+(j==4?0:(i?j:3-j)*.022);
 let gm=0,sw=0;
 if(E.g){const G=GES[E.g];E.gt+=dt;if(ocu||E.sin==0&&E.gt>.1&&!E.gx&&toque)E.gx=1;if(E.gx)E.gw=max(0,E.gw-dt/.38);const k=E.gw*E.gw*(3-2*E.gw);
  // lo que agrega el gesto se pesa con gw para poder cortarlo sin salto
  const a0=O.tx,a1=O.ty,a2=O.tz,a3=O.cx,a4=O.cy,a5=O.cz,a6=O.hx,a7=O.hy,a8=O.hz,a9=O.rz,b1=O.en,b2=O.bo,b3=O.sho,b4=O.ojo;G.f(E.gt,k*li);
  if(k<1){O.tx=a0+(O.tx-a0)*k;O.ty=a1+(O.ty-a1)*k;O.tz=a2+(O.tz-a2)*k;O.cx=a3+(O.cx-a3)*k;O.cy=a4+(O.cy-a4)*k;O.cz=a5+(O.cz-a5)*k;O.hx=a6+(O.hx-a6)*k;O.hy=a7+(O.hy-a7)*k;O.hz=a8+(O.hz-a8)*k;O.rz=a9+(O.rz-a9)*k;O.en=b1+(O.en-b1)*k;O.bo=b2+(O.bo-b2)*k;O.sho=b3+(O.sho-b3)*k;O.ojo=b4+(O.ojo-b4)*k;O.som*=k}
  if(!E.gx)gm=G.mira||0;if(E.g=='sombrero')sw=kf(G1,E.gt)*k*li;E.gp=E.gt;if(E.gt>=G.d||E.gw<.01){E.g='';E.gn=max(E.gn,2.4)}}
 // -- mirada
 E.mt-=dt*vivo;E.dh=max(0,E.dh-dt*.25);
 if(mueve&&S.dedo&&E.st<0&&!habla){E.dedo+=dt;if(E.dh<1&&E.dedo>.1){E.dh=min(1.4,E.dh+dt*.55);if(dedoA(S)){if(E.mk!='dedo'){E.mk='dedo';E.ha[2]=az(-.06,.06)}E.mt=1.1}}}else E.dedo=max(0,E.dedo-dt);
 if(E.mt<=0&&E.st<0&&E.su<0){if(habla)mirar('jug',JUG[0],JUG[1],JUG[2],az(1.5,3));else atiende(S);if(az(0,1)<.55)parpa(0)}
 if(E.su>=0&&E.mk!='jug')mirar('jug',JUG[0],JUG[1],JUG[2],2);
 let mx=E.m[0]+E.mj[0],my=E.m[1]+E.mj[1],mz=E.m[2];
 if(gm==1&&E.gt>.2&&E.gt<2.6){mx=E.lado*1.5;my=1.66;mz=-.55}else if(gm==2){mx=JUG[0];my=JUG[1];mz=JUG[2]}
 // la base sigue la mirada con calma; aquí se agrega el arranque veloz y el pequeño rebote de un cuello de verdad
 let gy=0,gp=0;if(!duerme){M3[0]=mx;M3[1]=my;M3[2]=mz;P.mira=M3;const z=mz+.72;gy=lim(Math.atan2(mx,z),-1,1);gp=lim(-Math.atan2(my-1.7,Math.hypot(mx,z)),-.45,.65)}
 res(E.yd,gy,15,.68,dt);res(E.pd,gp,14,.72,dt);E.ys=va(E.ys,gy,7,dt);E.ps=va(E.ps,gp,7,dt);res(E.ty,gy*.085,4.2,.8,dt);
 const vg=min(1,abs(E.yd.v)*.16);O.hy+=(E.yd.x-E.ys)*.6*li;O.hx+=((E.pd.x-E.ps)*.6+vg*.055)*li;O.ty+=E.ty.x*(1-.5*E.ac);
 // -- movimientos chicos de cabeza: se queda quieta y de pronto cambia
 E.hn-=dt*vivo;if(E.hn<=0){E.hn=az(0,1)<.25?az(.2,.45):az(.9,3.2);E.ha[0]=az(-.035,.04);E.ha[1]=az(-.05,.05);if(az(0,1)<.4)E.ha[2]=az(-.075,.075);if(E.mk!='toco'&&E.mk!='dedo'){E.mj[0]=az(-.07,.07);E.mj[1]=az(-.05,.05)}}
 const cal=1-S1*.8;O.hx+=res(E.hx,E.ha[0],11,.74,dt)*cal;O.hy+=res(E.hy,E.ha[1],11,.74,dt)*cal;O.hz+=res(E.hz,E.ha[2],6.5,.78,dt)*cal;
 // -- párpados
 if(E.su<0||E.su<2.4)E.on-=dt*vivo;if(E.on<=0){const r=az(0,1);parpa(r<.18?1:r<.29+.1*lim(E.sin/30,0,1)?2:0);E.on=az(1.7,6)}
 let ab=1;if(E.ot>=0){const u=E.ot+=dt,q=E.ov;if(q==2){ab=kf(PL,u);if(u>.85)E.ot=-1}else{const p=q==1&&u>.27?u-.27:u;ab=p<.07?1-p/.07:p<.11?0:min(1,(p-.11)/.13);if(u>(q==1?.52:.25))E.ot=-1}}
 const can=1-.16*lim((E.sin-22)/14,0,1)*(E.su<0&&E.st<0?1:0);E.oj=va(E.oj,can,3,dt);let par=E.oj;if(E.su>=0)par=E.d2;else if(E.sp>.02&&E.st<0)par+=((E.d2||0)-par)*E.sp;P.ojos=max(0,par*O.ojo*ab);
 if(!vivo)P.ojos=1;

 // ==== A LA POSE
 P.raiz[0]+=w*.042+O.en;P.raiz[1]+=br*.006-abs(E.w.v)*.012-abs(w)*.004+O.sho*.2;P.raiz[2]+=O.rz;
 P.torso[0]+=.03-br*.026+O.tx;P.torso[1]+=O.ty-w*.03;P.torso[2]+=-w*.034+O.tz;
 P.cuello[0]+=br*.012+O.cx;P.cuello[1]+=O.cy;P.cuello[2]+=w*.024+O.cz;
 P.cabeza[0]+=br*.008+O.hx;P.cabeza[1]+=O.hy;P.cabeza[2]+=w*.018+O.hz;
 // hombros: suben al respirar (la base no toca su posición)
 const rg=B.R;if(rg)for(let i=0;i<2;i++)rg.brazos[i].hombro.position.y=B.CUERPO.hombroY+br*.009+O.sho+(i?-1:1)*w*.004;
 // -- manos plantadas; sólo cambian de sitio en el aire
 E.nm-=dt;for(let i=0;i<2;i++){const m=E.man[i],H=P.mano[i],e=i?1:-1;let up=0,k=1;if(m.u<1){m.u=min(1,m.u+dt/.62);const u=m.u;k=u<.2?0:u>.82?1:(u-.2)/.62;k=k*k*(3-2*k);up=Math.sin(lim((u-.06)/.88,0,1)*PI)}
  const q=(j)=>m.a[j]+(m.b[j]-m.a[j])*k;let pull=alza*(1+.15*e);
  H.p[0]=SM[i][0]+q(0)-e*pull*.02;H.p[1]=SM[i][1]+up*.048*li+pull*.06;H.p[2]=SM[i][2]+q(1)-pull*.05;H.r[0]=up*.1*li-pull*.35;H.r[1]=SR[i]+q(2);H.r[2]=0;
  H.codo[0]=e*(.5+S1*.1);H.codo[1]=-.3;H.codo[2]=-.35;
  const c=CI[i];if(up||pull)for(let j=0;j<5;j++)c[j]+=up*.16*li-pull*.42;
  if(sw>0&&(E.lado>0?1:0)==i&&rg&&V){ // la mano al ala del sombrero
   V.set(e*.228,-.055,.03);rg.sombrero.localToWorld(V);if(E.gt<.2)E.bw[0]=V.x,E.bw[1]=V.y,E.bw[2]=V.z;for(let j=0;j<3;j++){const c=j==0?'x':j==1?'y':'z';E.bw[j]=va(E.bw[j],V[c],26,dt);V[c]=E.bw[j]}const s=sw,arc=Math.sin(s*PI);H.p[0]+=(V.x-H.p[0])*s+e*arc*.09;H.p[1]+=(V.y-.075-H.p[1])*s+arc*.02;H.p[2]+=(V.z+.0-H.p[2])*s+arc*.07;
   H.r[0]+=(-1.25-H.r[0])*s;H.r[1]+=(-e*1.15-H.r[1])*s;H.codo[0]+=(e*.75-H.codo[0])*s;H.codo[1]+=(-.6-H.codo[1])*s;H.codo[2]+=(.05-H.codo[2])*s;for(let j=0;j<5;j++)c[j]+=((j==4?.5:.42)-c[j])*s}
  H.cierre=c}
 // -- sombrero y quijada van un poco atrasados: siguen a la cabeza del cuadro anterior
 if(rg){const a=rg.cabeza.rotation,c=rg.cuello.rotation,o=rg.torso.rotation,X=a.x+c.x+o.x,Y=a.y+c.y+o.y,Z=a.z+c.z+o.z;if(!E.li){E.li=1;E.sx.x=X;E.sy.x=Y;E.sz.x=Z}
  res(E.sx,X,19,.42,dt);res(E.sy,Y,22,.5,dt);res(E.sz,Z,19,.42,dt);
  const caido=E.su>=0?.1*(E.d5||0):E.sc;E.sc=E.su>=0?caido:E.g=='sombrero'&&E.gt>1.0?va(E.sc,0,9,dt):E.st>=0?E.sc:va(E.sc,0,.25,dt);
  if(E.sl>0||E.sv>0){E.sv-=9*dt;E.sl+=E.sv*dt;if(E.sl<0){E.sl=0;E.sv=E.sv<-.25?-E.sv*.28:0}}
  P.sombrero[0]+=lim((E.sx.x-X)*.55,-.16,.16)+E.sc-O.som*.09+E.sl*1.2;P.sombrero[1]+=lim((E.sy.x-Y)*.4,-.2,.2);P.sombrero[2]+=lim((E.sz.x-Z)*.55,-.14,.14)+(E.lado>0?-1:1)*O.som*.05+E.sc*.35;P.sombrero[3]+=E.sl+max(0,E.sc)*.2;
  // quijada floja: se abre un poco cuando la cabeza frena
  const jv=lim(-(E.sx.x-X)*.5+abs(E.sy.x-Y)*.22,0,.16);P.boca+=max(0,res(E.jw,jv,24,.5,dt))+max(0,O.bo)+.012*br}
 INFO.gesto=E.g||(E.st>=0?'susto':'');INFO.dormido=E.su>=0;INFO.quieto=E.sin}});
// levanta la mano y la vuelve a apoyar unos centímetros más allá
function replanta(m,i){if(m.u<1)return;for(let j=0;j<3;j++)m.a[j]=m.b[j];m.b[0]=az(-.022,.022);m.b[1]=az(-.012,.012);m.b[2]=az(-.1,.1);m.u=0}
}
