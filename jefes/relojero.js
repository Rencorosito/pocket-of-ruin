// ============ EL RELOJERO ============
// Viejo encorvado que se mueve a golpes de reloj. Todo el cuerpo es una sola malla con huesos por material (tela, latón, lentes) y un contorno:
// por eso los engranajes, la lupa, el reloj de bolsillo y los resortes que giran o saltan no cuestan dibujos extra.
{
const PI=Math.PI,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),su=x=>{x=cl(x,0,1);return x*x*(3-2*x)},mz=(a,b,k)=>a+(b-a)*k;
// avance a saltos: n pasos secos en vez de una curva suave
const tic=(k,n,d=.35)=>{const q=cl(k,0,.9999)*n,i=Math.floor(q);return(i+su((q-i)/d))/n};
// tic, tac: -1 y 1 alternados con golpe seco
const vaiven=(k,n,d=.3)=>{const q=k*n,i=Math.floor(q),s=i%2?1:-1;return mz(-s,s,su((q-i)/d))};
// lleva una mano a un sitio con peso w
const mano=(P,i,p,r,c,w,co)=>{const m=P.mano[i];for(let k=0;k<3;k++){m.p[k]=mz(m.p[k],p[k],w);if(r)m.r[k]=mz(m.r[k],r[k],w);if(co)m.codo[k]=mz(m.codo[k],co[k],w)}if(c!=null){const a=m.cierre;m.cierre=[0,1,2,3,4].map(j=>mz(Array.isArray(a)?a[j]:a,Array.isArray(c)?c[j]:c,w))}};
// punto del cuerpo → mundo, para que mire lo que tiene en la mano
const mundo=(E,x,y,z)=>{const c=Math.cos(E.yaw),s=Math.sin(E.yaw);return[E.x+x*c+z*s,y-.85,E.z-x*s+z*c]};
const cae=(P,w)=>{P.torso[0]+=.26*w;P.torso[2]+=.1*w;P.cuello[0]+=.2*w;P.cabeza[0]+=.4*w;P.cabeza[2]+=.2*w;P.cad[1]-=.05*w;P.cad[2]-=.2*w;P.boca=Math.max(P.boca,.35*w);if(w>.5)P.mira=null;mano(P,0,[-.27,.62,.12],[1.5,0,.2],.15,w,[-.6,0,-.7]);mano(P,1,[.32,.98,.3],null,null,w)};
// si le toca tirar a mitad de un gesto, la base salta el reloj del gesto: aquí se congela donde iba y se deshace suave
const copia=P=>({q:['torso','cuello','cabeza','cad','cadR','gorro'].map(n=>[n,P[n].slice()]),m:P.mano.map(m=>({p:[...m.p],r:[...m.r],codo:[...m.codo],c:m.cierre})),tp:P.taco.p.slice(),boca:P.boca,mira:P.mira});
const corta=(n,f,fin,ap)=>(P,k,w,E)=>{const q=E.gesto;if(q.tc==null&&E.apunta&&k-(q.k0||0)>.06){q.tc=E.t;fin&&fin(n,E,q)}if(q.tc==null){q.k0=k;return f(P,k,w,E)}
 const k0=q.k0||0,c=1-su((E.t-q.tc)/.3);if(c<=0||!k0)return;const o=copia(P),me=(a,b)=>a.map((x,i)=>x+(b[i]-x)*c),l5=x=>Array.isArray(x)?x:[x,x,x,x,x];f(P,k0,su(Math.min(k0/.18,(1-k0)/.25)),E);
 for(const[n,v]of o.q)P[n]=me(v,P[n]);P.mano.forEach((m,i)=>{const a=o.m[i];m.p=me(a.p,m.p);m.r=me(a.r,m.r);m.codo=me(a.codo,m.codo);m.cierre=me(l5(a.c),l5(m.cierre))});P.taco.p=me(o.tp,P.taco.p);P.boca=o.boca+(P.boca-o.boca)*c;P.mira=o.mira;ap(P,E,c)};
// la mano del taco: nunca encima de la mesa mientras camina, y se abre a un lado al bajar o subir el taco para librar cadera y cara
const libra=(P,E,dt,ab)=>{const m=P.mano[1],c=Math.cos(E.yaw),s=Math.sin(E.yaw),X=E.x+(E.ax_||0),Z=E.z+(E.az_||0),x=X+m.p[0]*c+m.p[2]*s,z=Z-m.p[0]*s+m.p[2]*c,a=.88-Math.abs(x),b=1.53-Math.abs(z),o=E.lb||(E.lb=[0,0]),q=1-Math.exp(-dt*8),f=1-su(E.tiro||0),en=a>0&&b>0,dx=en&&a<b?Math.sign(x)*a:0,dz=en&&a>=b?Math.sign(z)*b:0;o[0]+=(dx*c-dz*s-o[0])*q;o[1]+=(dx*s+dz*c-o[1])*q;m.p=[m.p[0]+o[0]*f+ab*su((E.tiro||0)*3),m.p[1],m.p[2]+o[1]*f]};
// al tirar se corre a un lado para que el taco pase junto a la cadera y no por dentro del cuerpo. L = distancia a la línea del tiro
const hazte=(E,dt,L)=>{const a=E.apunta;if(!a||E.meta!=null||a.t>.6)return;const x=E.x+(E.ax_||0)-a.x,z=E.z+(E.az_||0)-a.z,e=(x*a.dz-z*a.dx+L)*Math.min(1,dt*9);if(e>0){E.ax_=(E.ax_||0)-a.dz*e;E.az_=(E.az_||0)+a.dx*e}};
let B=null; // piezas móviles
const HS=1.13;

function cuerpo(h,R){const T=h.THREE,{g,caja,cil,bola,cono}=h,az=h.azar,raiz=R.raiz;
 // ---------- texturas: un atlas de telas y piel, otro de metal ----------
 const mez=(a,b,k)=>a.map((x,i)=>x+(b[i]-x)*cl(k,0,1)),rn=[];for(let i=0;i<4096;i++)rn.push(az(-1,1));
 const n=(x,y,s,k)=>rn[(((x/s)|0)*17+((y/s)|0)*71+k)&4095];
 const Z={cara:[0,0,128,80],lino:[128,0,64,64],torso:[192,0,64,64],peto:[0,80,64,64],falda:[64,80,96,80],pant:[160,64,32,64],bota:[192,64,32,32],guante:[224,64,32,32],piel:[160,128,32,32],pelo:[192,96,32,32],negro:[224,96,16,16],diente:[240,96,16,16],oro:[224,112,16,16],rojo:[240,112,16,16],correa:[192,128,32,32],esfera:[0,160,48,48],mand:[64,160,64,40],acero:[224,128,16,16],puno:[128,160,32,32]};
 const M={placa:[0,0,48,48],oscuro:[48,0,24,24],eng:[0,48,48,48],espi:[48,48,48,48],cobre:[72,0,24,24],anillo:[96,0,32,32]};
 const pinta=(c,z,f)=>{const I=c.createImageData(z[2],z[3]),d=I.data;for(let j=0,k=0;j<z[3];j++)for(let i=0;i<z[2];i++,k+=4){const q=f(i,j,(i+.5)/z[2],1-(j+.5)/z[3]);d[k]=q[0];d[k+1]=q[1];d[k+2]=q[2];d[k+3]=255}c.putImageData(I,z[0],z[1])};
 const PI_=[214,172,156],RO=[206,112,100],SO=[112,68,60];
 const tela=h.px(256,256,c=>{
  const piel=(i,j)=>PI_.map(v=>v+n(i,j,5,3)*8+n(i,j,2,9)*6);
  // cara desenrollada: u .5 = frente; v 0 = labio, 1 = coronilla
  pinta(c,Z.cara,(i,j,u,v)=>{const a=(u-.5)*2*PI,A=Math.abs(a),y=.045+v*.298;let q=piel(i,j),k=0;
   if(A>.95){const b=.262-.03*cl((A-1.2)/1.2,0,1);q=mez(q,[166,158,150],cl((b-y)/.05+n(i,j,2,7)*.45,0,.85))} // el pelo ralo sube y se pierde en la calva, sin borde de gorra
   if(y>.27&&n(i,j,3,12)>.86)q=mez(q,RO,.3);
   if(A<1.25){for(const[yy,s]of[[.238,.3],[.256,.36]])if(Math.abs(y-yy-Math.cos(a*3)*.0035*s*2)<.0021&&A<.72+n(i,0,4,5)*.12)k=.3;  // arrugas de la frente
    if(y>.172&&y<.226)k=Math.max(k,.36-Math.abs(y-.196)*7);                                       // sombra de los lentes
    const sur=.28+(.115-y)*4.2;if(y<.118&&y>.05&&Math.abs(A-sur)<.05)k=.6;                       // surcos junto a la boca
    if(y<.145&&y>.085&&A>.5&&A<.95)q=mez(q,RO,.4);if(y<.058)k=Math.max(k,.35);if(A<.05&&y<.08)k=.3;
    if(A>.85&&y>.09&&y<.13&&(i+j)%7==0)k=.4}
   if(A>1.45&&y<.2)q=mez([150,144,136],[104,98,94],.4+n(i,j,2,7)*.6);
   for(const[m,p,r]of[[.7,.3,.012],[-1,.285,.016],[-.3,.31,.009],[2,.29,.015],[1.5,.27,.01]])if(Math.hypot((a-m)*.1,y-p)<r)q=mez(q,[176,112,88],.42);
   return mez(q,SO,k)});
  pinta(c,Z.mand,(i,j,u,v)=>{const A=Math.abs(u-.5)*2*PI;let q=piel(i,j+40);if(v>.86)q=mez(q,[140,66,56],.7);else if(v>.7&&v<.78&&A<.7)q=mez(q,SO,.55);if(n(i,j,1,31)>.45&&v<.8)q=mez(q,[150,142,134],.55);return mez(q,SO,(A>1.2?.25:0)+(v<.15?.35:0))});
  pinta(c,Z.piel,(i,j,u,v)=>mez(piel(i,j),SO,(v<.12?.4:0)+(n(i,j,3,5)>.7?.25:0)));
  const lino=(i,j)=>[186,188,176].map(v=>v+n(i,j,6,3)*13+n(i,j,2,1)*7+((i+j)%2)*5);
  pinta(c,Z.lino,(i,j,u,v)=>mez(lino(i,j),[92,88,74],(v<.12?.45:0)+(Math.sin(u*19+Math.sin(v*9)*1.6)>.8?.34:0)));
  pinta(c,Z.puno,(i,j,u,v)=>mez(lino(i,j),[92,88,74],(j%11<2?.55:0)+(i%16==0?.25:0)));
  // torso: chaleco claro atrás y a los lados, camisa al frente y cuello
  pinta(c,Z.torso,(i,j,u,v)=>{const A=Math.abs(u-.5)*2*PI;if(v>.93||A<.8&&v>.55)return mez(lino(i,j),[92,88,74],A<.06?.5:.1);let q=[92,88,66].map(x=>x+n(i,j,7,3)*14+n(i,j,2,8)*8);if(A<.86||A>3.02||v>.89)q=mez(q,[66,42,24],.75);else if((A<.98||v>.84&&v<.86)&&(i+j)%3)q=[214,178,116];if(v<.1)q=mez(q,[60,38,22],.5);return q});
  const cu=(i,j)=>[104,54,38].map((v,k)=>v+n(i,j,8,3)*17+n(i,j,3,9)*9+n(i,j,1,5)*5);
  const man=[[.3,.62,.13],[.72,.3,.1],[.55,.8,.07]];
  pinta(c,Z.peto,(i,j,u,v)=>{let q=cu(i,j);for(const[a,b,r]of man)if(Math.hypot(u-a,v-b)<r*(1+n(i,j,3,4)*.3))q=mez(q,[60,32,20],.55);if(i<2||i>61||j<2)return[62,34,20];if((i==5||i==58)&&j%4<2||j==5&&i%4<2)return[218,168,104];if(j>32&&j<35)q=mez(q,[58,32,20],.6);return q});
  pinta(c,Z.falda,(i,j,u,v)=>{let q=cu(i+9,j+4);q=mez(q,[70,38,22],.42*Math.max(0,Math.sin(u*31+Math.sin(v*4)))*(1-v*.6)+(v<.2?.25:0));if(Math.hypot((u-.36)*1.3,v-.45)<.1+n(i,j,3,2)*.02)q=mez(q,[46,26,18],.6);if(i<2||i>93||j>77)return[60,33,20];if((i==5||i==90)&&j%4<2||j==73&&i%4<2)return[218,168,104];return q});
  pinta(c,Z.pant,(i,j)=>[76,70,70].map(v=>v+n(i,j,5,3)*9+n(i,j,1,2)*5-(i%8==0?10:0)));
  pinta(c,Z.bota,(i,j,u,v)=>v<.16?[34,22,16]:[66,42,30].map(x=>x+n(i,j,4,3)*11+(v>.8?16:0)));
  pinta(c,Z.guante,(i,j,u,v)=>[92,54,36].map(x=>x+n(i,j,4,3)*11+(j%9==0?-22:0)));
  pinta(c,Z.pelo,(i,j,u,v)=>[150,144,134].map(x=>x+n(i,0,2,3)*24+v*14-10));
  pinta(c,Z.negro,()=>[34,12,10]);pinta(c,Z.diente,()=>[226,208,156]);pinta(c,Z.oro,()=>[240,186,70]);pinta(c,Z.rojo,(i,j)=>j%6<1?[90,24,16]:[176,54,36]);pinta(c,Z.acero,(i,j)=>[150,156,160].map(v=>v+n(i,j,2,3)*18));
  pinta(c,Z.correa,(i,j,u,v)=>j<2||j>29?[50,28,18]:(j==5||j==26)&&i%4<2?[190,146,92]:[78,46,30].map(x=>x+n(i,j,3,6)*9));
  // esfera del reloj de bolsillo
  pinta(c,Z.esfera,(i,j,u,v)=>{const x=u*2-1,y=v*2-1,r=Math.hypot(x,y),a=Math.atan2(x,y)/(PI/6);if(r>.93)return[120,80,34];if(r>.62&&r<.84&&Math.abs(a-Math.round(a))<(Math.round(a)%3?.13:.24))return[34,22,16];if(r<.1||Math.abs(x)<.05&&y>0&&y<.56||Math.abs(y+x*.45)<.06&&x>0&&x<.44)return[40,24,18];return[242,230,192].map(q=>q+n(i,j,4,3)*8)});
 });
 const lat=(i,j)=>[232,184,74].map((v,k)=>v+n(i,j,6,3)*16+n(i,j,2,7)*10),bro=[92,56,24];
 const metal=h.px(128,128,c=>{
  pinta(c,M.placa,(i,j,u,v)=>{let q=lat(i,j);if(j<2||j>45||j%16==8)q=mez(q,bro,.7);else if(j%16==9)q=[255,224,146];if(i%12==4&&j%16==12)q=mez(q,bro,.85);if(n(i,j,3,8)>.82)q=mez(q,[96,120,88],.4);return q});
  pinta(c,M.oscuro,(i,j)=>[60,40,26].map(v=>v+n(i,j,2,3)*14));pinta(c,M.cobre,(i,j)=>[190,108,62].map(v=>v+n(i,j,3,3)*18));
  pinta(c,M.anillo,(i,j,u,v)=>mez(lat(i,j),bro,j%8<2?.65:0));
  pinta(c,M.eng,(i,j,u,v)=>{const x=u*2-1,y=v*2-1,r=Math.hypot(x,y),a=Math.atan2(x,y),e=Math.abs(Math.sin(a*2.5));if(r<.12)return[60,36,20];if(r>.28&&r<.68&&e>.38)return[42,25,16];return mez(lat(i,j),bro,r>.68&&r<.74?.5:0)});
  pinta(c,M.espi,(i,j,u,v)=>{const x=u*2-1,y=v*2-1,r=Math.hypot(x,y),a=(Math.atan2(x,y)+PI)/(2*PI),s=((r*3.4-a)%1+1)%1;return r>.9||r<.12||s>.42?lat(i,j):[62,37,20]});
 });
 const lente=h.px(32,32,c=>pinta(c,[0,0,32,32],(i,j,u,v)=>{const x=u*2-1,y=v*2-1,r=Math.hypot(x,y);if(Math.hypot(x+.34,y-.36)<.2)return[255,255,246];return r>.86?[70,92,84]:mez([255,226,150],[118,176,168],r*1.05)}));
 const MT=h.mat('rj_tela',{map:tela,color:'#c4beb8',roughness:.92,envMapIntensity:.3,emissive:'#ffffff',emissiveMap:tela,emissiveIntensity:.05}),MM=h.mat('rj_metal',{map:metal,color:'#bfa988',metalness:.4,roughness:.5,envMapIntensity:.6}),ML=new T.MeshBasicMaterial({map:lente});h.caliente(ML,1.25);
 // ---------- costurera: junta piezas en tres mallas con huesos ----------
 raiz.updateMatrixWorld(true);
 const hu=[],K={t:{m:MT,N:256,p:[],u:[],i:[],w:[]},m:{m:MM,N:128,p:[],u:[],i:[],w:[]},l:{m:ML,N:32,p:[],u:[],i:[],w:[]}},I={p:[],i:[],w:[]};
 const hb=o=>{let i=hu.indexOf(o);if(i<0){i=hu.push(o)-1;o.updateWorldMatrix(true,false)}return i};
 const m4=new T.Matrix4(),q4=new T.Quaternion(),eu=new T.Euler(),v1=new T.Vector3(),v2=new T.Vector3(),v3=new T.Vector3(),UP=new T.Vector3(0,1,0);let esc=1;
 // o: x y z rx ry rz | d (dirección hacia donde apunta +y) | e escala | w(p,u,v) → [[hueso,peso],…] | l grosor del contorno (0 = sin)
 const pon=(hue,k,geo,zo,o={})=>{const b=K[k],bi=hb(hue);geo=geo.index?geo.toNonIndexed():geo;const e=o.e||1;o.d?q4.setFromUnitVectors(UP,v1.set(...o.d).normalize()):q4.setFromEuler(eu.set(o.rx||0,o.ry||0,o.rz||0));
  m4.compose(v2.set(o.x||0,o.y||0,o.z||0),q4,Array.isArray(e)?v3.set(...e):v3.set(e,e,e));if(esc!=1)m4.premultiply(new T.Matrix4().makeScale(esc,esc,esc));m4.premultiply(hue.matrixWorld);
  const a=geo.attributes.position,uv=geo.attributes.uv,L=o.l==null?.0062:o.l,C={},ps=[],ks=[],ws=[];zo=zo||[0,0,b.N,b.N];
  for(let i=0;i<a.count;i+=3){const f=[0,1,2].map(j=>new T.Vector3().fromBufferAttribute(a,i+j).applyMatrix4(m4)),N=new T.Vector3().crossVectors(v1.subVectors(f[1],f[0]),v2.subVectors(f[2],f[0]));if(N.lengthSq()<1e-16)continue;N.normalize();
   for(let j=0;j<3;j++){const p=f[j],u=uv.getX(i+j),v=uv.getY(i+j);b.p.push(p.x,p.y,p.z);b.u.push((zo[0]+.5+cl(u,0,1)*(zo[2]-1))/b.N,1-(zo[1]+.5+(1-cl(v,0,1))*(zo[3]-1))/b.N);
    const W=o.w?o.w(p,u,v):null,ii=[bi,0,0,0],ww=[1,0,0,0];if(W){ww[0]=0;W.forEach(([x,y],q)=>{ii[q]=hb(x);ww[q]=y})}b.i.push(...ii);b.w.push(...ww);
    const c=[p.x,p.y,p.z].map(x=>Math.round(x*3e3)).join(),S=C[c]||(C[c]=[]);if(!S.some(x=>x.dot(N)>.96))S.push(N);ps.push(p);ks.push(S);ws.push(ii,ww)}}
  if(L)ps.forEach((p,i)=>{v1.set(0,0,0);ks[i].forEach(x=>v1.add(x));v1.normalize();I.p.push(p.x+v1.x*L,p.y+v1.y*L,p.z+v1.z*L);I.i.push(...ws[i*2]);I.w.push(...ws[i*2+1])})};
 // anillos [y,rx,rz,cz,cx] alrededor de y. a0,a1 = solo una parte de la vuelta, con grosor gr
 const anillos=(L,N=10,o={})=>{if(L[0][0]>L[L.length-1][0])L=[...L].reverse();const{a0=-PI,a1=PI,gr=0,tapa=1}=o,P=[],U=[],y0=L[0][0],H=L[L.length-1][0]-y0,m=L.length-1;
  const p=(r,i,d=0)=>{const q=L[r],a=mz(a0,a1,i/N);return[(q[4]||0)+Math.sin(a)*(q[1]-d),q[0],(q[3]||0)+Math.cos(a)*(q[2]-d)]},uv=(r,i)=>[i/N,(L[r][0]-y0)/H];
  const cu=(a,b,c,d,u)=>{P.push(...a,...b,...c,...a,...c,...d);U.push(...u[0],...u[1],...u[2],...u[0],...u[2],...u[3])};
  for(let r=0;r<m;r++)for(let i=0;i<N;i++){cu(p(r,i),p(r,i+1),p(r+1,i+1),p(r+1,i),[uv(r,i),uv(r,i+1),uv(r+1,i+1),uv(r+1,i)]);if(gr)cu(p(r,i+1,gr),p(r,i,gr),p(r+1,i,gr),p(r+1,i+1,gr),[uv(r,i+1),uv(r,i),uv(r+1,i),uv(r+1,i+1)])}
  const z=[[0,0],[0,0],[0,0],[0,0]];
  if(gr){for(let r=0;r<m;r++){cu(p(r,0,gr),p(r,0),p(r+1,0),p(r+1,0,gr),z);cu(p(r,N),p(r,N,gr),p(r+1,N,gr),p(r+1,N),z)}for(let i=0;i<N;i++){cu(p(0,i,gr),p(0,i+1,gr),p(0,i+1),p(0,i),z);cu(p(m,i),p(m,i+1),p(m,i+1,gr),p(m,i,gr),z)}}
  else if(tapa)for(const r of[0,m]){const c=[L[r][4]||0,L[r][0],L[r][3]||0],v=r?1:0;for(let i=0;i<N;i++){P.push(...c,...(r?p(r,i):p(r,i+1)),...(r?p(r,i+1):p(r,i)));U.push(.5,v,i/N,v,(i+1)/N,v)}}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('uv',new T.Float32BufferAttribute(U,2));return G};
 // engranaje de eje z con el dibujo de los rayos en las tapas
 const engra=(r,N,e)=>{const P=[],U=[],pt=[];for(let i=0;i<N;i++)for(const[d,k]of[[-.36,.8],[-.2,1],[.2,1],[.36,.8]]){const a=(i+d)/N*2*PI;pt.push([Math.cos(a)*r*k,Math.sin(a)*r*k])}
  const uv=p=>[.5+p[0]/r*.5,.5+p[1]/r*.5];pt.forEach((a,i)=>{const b=pt[(i+1)%pt.length];P.push(0,0,e,...a,e,...b,e,0,0,-e,...b,-e,...a,-e,...a,-e,...b,-e,...b,e,...a,-e,...b,e,...a,e);U.push(.5,.5,...uv(a),...uv(b),.5,.5,...uv(b),...uv(a));for(let k=0;k<6;k++)U.push(.5+.45*(k%2),.97)});
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('uv',new T.Float32BufferAttribute(U,2));return G};

 // ---------- cabeza ----------
 esc=HS;const C=R.cabeza;
 pon(C,'t',anillos([[.045,.072,.086,.016],[.07,.088,.098,.012],[.1,.101,.107,.008],[.13,.103,.107,.004],[.165,.105,.107,0],[.2,.107,.113,-.003],[.228,.113,.122,-.007],[.262,.114,.125,-.013],[.296,.1,.112,-.019],[.324,.072,.082,-.022],[.341,.032,.038,-.022]],12),Z.cara);
 pon(C,'t',caja(.12,.006,.13),Z.negro,{y:.043,z:.02,l:0});
 // nariz ganchuda, pómulos y orejas
 pon(C,'t',anillos([[.208,.013,.018,.112],[.172,.015,.024,.126],[.14,.019,.031,.139],[.115,.026,.034,.146],[.096,.021,.021,.158],[.08,.009,.01,.163]],6),[164,130,26,28]);
 for(const s of[-1,1]){pon(C,'t',bola(.026,5,4),[164,130,26,28],{x:s*.024,y:.106,z:.118,e:[.75,.6,1],l:0});
  pon(C,'t',bola(.034,6,5),[164,130,26,28],{x:s*.062,y:.125,z:.07,e:[1,.7,.9],l:0});
  pon(C,'t',bola(.04,6,5),[164,130,26,28],{x:s*.113,y:.142,z:-.008,rz:-s*.25,ry:s*.5,e:[.42,1.15,.75]});
  // mechones: salen hacia afuera y atrás
  for(const[a,y,r]of[[1.95,.168,.036],[2.4,.158,.042],[2.85,.15,.042]])pon(C,'t',bola(r,5,4),Z.pelo,{x:Math.sin(a)*s*.102,y,z:Math.cos(a)*.104,e:[1,1.15,1],l:0});
  for(const[a,y,l,up]of[[1.8,.19,.06,.2],[2.05,.15,.12,-1],[2.35,.185,.07,-.3],[2.4,.12,.13,-1.7],[2.8,.115,.14,-2],[2.75,.185,.075,-.3]]){const x=Math.sin(a)*s,z=Math.cos(a),q=Math.hypot(1,up);pon(C,'t',cil(.004,.036,l,4),Z.pelo,{x:x*(.108+l*.4/q),y:y+up*l*.4/q,z:z*(.11+l*.4/q),d:[x,up,z],e:[1.15,1,.6],l:.005})}}
 {const Y=(x,z)=>{const F=[[.262,.114,.125,-.013],[.296,.1,.112,-.019],[.324,.072,.082,-.022],[.341,.032,.038,-.022]];for(let k=0;k<3;k++)for(let u=0;u<1;u+=.05){const[y,a,b,c]=F[k].map((q,n)=>mz(q,F[k+1][n],u));if(Math.hypot(x/a,(z-c)/b)>1)return y}return .341};
  for(const[x0,x1,z,d]of[[-.1,.03,-.012,-.02],[-.1,.05,-.042,-.012],[-.092,.03,-.072,-.004]])pon(C,'t',h.tubo([0,.33,.66,1].map(u=>{const x=mz(x0,x1,u),q=z+d*Math.sin(u*PI);return[x,Y(x,q)-.001,q]}),.0036,4,3),Z.pelo,{l:0})}
 const cejas=[-1,1].map(s=>{const o=g(C,s*.052*HS,.232*HS,.112*HS);pon(o,'t',cil(.007,.018,.046,5),Z.pelo,{x:s*.012/1,d:[s,.32,-.25],l:.0045});pon(o,'t',cil(.007,.016,.034,5),Z.pelo,{x:-s*.016,d:[-s,-.25,.1],l:.0045});return o});
 // gafas: correa, dos tubos, lente que se alarga y lupa abatible
 pon(C,'t',anillos([[.176,.111,.115,-.001],[.201,.113,.119,-.003]],9,{a0:.5,a1:2*PI-.5,gr:.006}),Z.correa,{l:0});
 const zoom=g(C,0,.19*HS,.13*HS);
 for(const s of[-1,1]){const r=s<0?.046:.039,x=s*.051;pon(C,'m',cil(r,r*1.06,.05,10),M.anillo,{x,y:.19,z:.122,rx:PI/2});pon(C,'m',cil(r*1.14,r*1.14,.012,10),M.placa,{x,y:.19,z:.146,rx:PI/2,l:.006});
  pon(zoom,'m',cil(r*.86,r*.86,.05,10),M.cobre,{x,z:.008,rx:PI/2,l:.004});pon(zoom,'m',new T.TorusGeometry(r*.82,.0075,3,10),M.placa,{x,z:.034,l:0});pon(zoom,'l',new T.CircleGeometry(r*.8,10),null,{x,z:.0365,l:0});
  pon(C,'m',cil(.014,.014,.022,6),M.cobre,{x:s*.108,y:.19,z:.05,rz:PI/2,l:.004})}
 pon(C,'m',caja(.03,.012,.014),M.placa,{y:.197,z:.14,l:.004});
 const lupa=g(C,.1*HS,.212*HS,.09*HS); // cerrada: arriba, sobre la frente. abierta (rx 0): delante del ojo
 pon(lupa,'m',cil(.012,.012,.024,6),M.placa,{rz:PI/2,l:.004});pon(lupa,'m',caja(.007,.008,.1),M.cobre,{x:.006,z:.05,l:.003});pon(lupa,'m',new T.TorusGeometry(.034,.0085,3,10),M.anillo,{x:-.032,y:-.012,z:.1});pon(lupa,'l',new T.CircleGeometry(.032,10),null,{x:-.032,y:-.012,z:.103,l:0});pon(lupa,'l',new T.CircleGeometry(.032,10),null,{x:-.032,y:-.012,z:.097,ry:PI,l:0});
 // mandíbula: mentón salido, encía y tres dientes
 {const J=R.mandibula,o={y:-.035/1,z:-.02/1};pon(J,'t',anillos([[.041,.068,.078,.026],[.018,.069,.076,.032],[-.01,.059,.065,.046],[-.03,.042,.048,.064],[-.046,.022,.026,.076]],9),Z.mand,o);
  pon(J,'t',caja(.1,.004,.1),Z.negro,{y:.0085,z:.012,l:0});pon(J,'t',caja(.058,.013,.016),[70,162,40,5],{y:.004,z:.082,l:.003});
  for(const[x,z,k]of[[-.022,.074,'diente'],[.004,.079,'oro'],[.027,.072,'diente']])pon(J,'t',caja(.013,.02,.008),Z[k],{x,y:.016,z,l:.002})}
 esc=1;
 // ---------- cuello y torso con joroba ----------
 pon(R.cuello,'t',anillos([[-.09,.066,.07,-.03],[-.02,.052,.056,-.006],[.1,.05,.052,.01]],7),Z.piel);
 pon(R.cuello,'t',anillos([[-.075,.088,.09,-.028],[-.028,.08,.084,-.014],[-.012,.072,.077,-.01]],8),Z.puno);
 const t=R.torso,F=[[-.03,.15,.115,0],[.06,.153,.12,-.004],[.15,.165,.134,-.014],[.24,.182,.162,-.04],[.32,.19,.182,-.065],[.385,.176,.172,-.074],[.43,.138,.135,-.066],[.466,.08,.085,-.045]];
 pon(t,'t',anillos(F,12),Z.torso);
 pon(t,'t',anillos([[-.04,.15,.12,.004],[.06,.163,.133,-.002],[.15,.173,.146,-.012],[.24,.185,.163,-.03],[.315,.185,.17,-.043]].map(q=>[q[0],q[1]+.004,q[2],q[3]]),5,{a0:-.86,a1:.86,gr:.012}),Z.peto);
 const pc=new T.PlaneGeometry(1,1);
 for(const s of[-1,1]){pon(t,'t',h.tubo([[s*.112,.3,.105],[s*.118,.37,.085],[s*.112,.44,.02],[s*.1,.46,-.07],[s*.06,.41,-.21],[-s*.02,.3,-.24],[-s*.1,.14,-.13],[-s*.13,.02,-.07]],.0145,9,4),Z.correa,{l:.0045});pon(t,'m',cil(.016,.016,.012,8),M.placa,{x:s*.112,y:.298,z:.118,rx:PI/2-.2,l:.004})}
 // bolsillo del peto con herramientas
 pon(t,'t',caja(.115,.07,.02),Z.correa,{x:.062,y:.115,z:.135,rx:-.1,ry:.35});
 pon(t,'t',cil(.0115,.0135,.075,6),Z.rojo,{x:.038,y:.178,z:.139,rx:-.12,rz:.1,l:.0045});pon(t,'t',cil(.006,.006,.07,5),Z.acero,{x:.07,y:.17,z:.13,rz:-.1,l:0});pon(t,'m',engra(.028,7,.005),M.eng,{x:.1,y:.172,z:.121,ry:.5,l:0});
 // reloj de bolsillo con leontina: la cadena se estira entre el peto y el reloj
 const reloj=g(t,-.072,.115,.142),aguja=g(reloj,0,0,.0135);
 pon(reloj,'m',cil(.041,.041,.018,12),M.anillo,{rx:PI/2,l:.005});pon(reloj,'t',new T.CircleGeometry(.034,14),Z.esfera,{z:.0096,l:0});pon(reloj,'m',cil(.007,.007,.016,6),M.placa,{y:.047,l:.003});pon(reloj,'m',new T.TorusGeometry(.011,.0032,3,6),M.placa,{y:.06,l:0});pon(aguja,'t',caja(.0035,.03,.002),Z.rojo,{y:.012,l:0});
 {const L=[];for(let i=0;i<=10;i++){const k=i/10;L.push([mz(.09,-.072,k),mz(.262,.178,k)-Math.sin(k*PI)*.075,mz(.137,.143,k)+Math.sin(k*PI)*.022])}pon(t,'m',h.tubo(L,.0065,10,4),[96,0,8,32],{l:.0035,w:(p,u)=>[[t,1-u],[reloj,u]]})}
 // resorte que salta cuando se queda sin dinero
 const resortes=[[-.1,.43,-.02,1.6],[.12,.42,-.03,1.2]].map(([x,y,z,e])=>{const o=g(t,x,y,z),L=[];for(let i=0;i<=36;i++){const a=i/36*4.5*2*PI;L.push([Math.cos(a)*.026*e,i/36*.2*e,Math.sin(a)*.026*e])}pon(o,'m',h.tubo(L,.006,30,3),M.placa,{l:0});pon(o,'m',engra(.042*e,7,.006),M.eng,{y:.21*e,rx:.5,l:0});o.scale.setScalar(.001);return o});
 // ---------- cadera, mandil y piernas ----------
 const cad=R.cad,falda=g(cad);
 pon(cad,'t',anillos([[-.13,.13,.115,-.004],[-.05,.155,.128,0],[.03,.148,.115,0]],8),Z.pant,{l:0});
 pon(cad,'t',anillos([[-.012,.166,.137,.002],[.024,.164,.135,.002]],10),Z.correa,{l:.005});
 const pesos=p=>{const y=p.y-R.M.cintura,k=su((-y+.01)/.17)*.9,s=su(p.x/.16+.5),f=su((-y-.2)/.35)*.1;return[[cad,1-k-f],[R.piernas[0].ingle,k*(1-s)],[R.piernas[1].ingle,k*s],[falda,f]]};
 pon(cad,'t',anillos([[.012,.166,.143,.004],[-.09,.176,.158,.006],[-.22,.186,.168,.008],[-.52,.2,.182,.012]],9,{a0:-1.85,a1:1.85,gr:.012}),Z.falda,{w:pesos});
 // moño del mandil atrás y herramientas al cinto
 for(const s of[-1,1])pon(cad,'t',bola(.034,5,4),Z.correa,{x:s*.036,y:.008,z:-.145,rz:s*.4,e:[1.1,.6,.45],l:0}),pon(cad,'t',caja(.018,.13,.007),Z.correa,{x:s*.022,y:-.065,z:-.148,rz:s*.16,l:.004});
 pon(cad,'t',caja(.055,.09,.03),Z.correa,{x:-.155,y:-.045,z:.07,ry:-1.1});pon(cad,'t',cil(.011,.011,.09,6),Z.rojo,{x:-.165,y:.025,z:.075,rz:.12,l:.004});pon(cad,'t',cil(.011,.011,.07,6),Z.acero,{x:-.15,y:.02,z:.095,rz:-.1,l:0});
 R.piernas.forEach(p=>{const e=p.e,q=su,kn=R.M.muslo,hi=R.M.cintura-.02;pon(p.ingle,'t',anillos([[.02,.072,.08],[-.16,.067,.073],[-.34,.062,.066],[-.4,.064,.069,.004],[-.43,.064,.07,.006],[-.46,.062,.067,.002],[-.72,.067,.07],[-.76,.06,.064]],8),Z.pant,{w:P=>{const k=su((hi-P.y-kn+.05)/.1);return[[p.ingle,1-k],[p.rodilla,k]]}});
  pon(p.rodilla,'t',anillos([[-.43,.05,.056],[-.33,.056,.06],[-.27,.062,.067]],8),Z.bota);
  pon(p.pie,'t',anillos([[-.08,.05,.13,.052],[-.058,.052,.132,.052],[-.05,.046,.118,.048],[-.02,.043,.078,.02],[.03,.044,.05,0]],7),Z.bota)});
 // ---------- brazos. brazo 0 (el de los gestos) es de relojería; el otro, de carne con guante ----------
 const E=[];
 R.brazos.forEach((b,i)=>{const H=b.hombro,c=b.codo,w=b.muneca,mec=i==0;
  pon(H,'t',anillos([[.055,.03,.032],[.035,.062,.066],[-.02,.077,.08],[-.1,.071,.075],[-.17,.067,.07],mec?[-.215,.07,.074]:[-.24,.06,.064]],8),Z.lino);
  if(mec){pon(H,'t',anillos([[-.195,.075,.079],[-.235,.074,.078]],9),Z.puno);pon(H,'m',cil(.034,.03,.09,8),M.cobre,{y:-.25});
   // codo: tambor con espiral y llave de cuerda
   pon(c,'m',cil(.055,.055,.07,10),M.anillo,{rz:PI/2});for(const s of[-1,1])pon(c,'m',new T.CircleGeometry(.05,12),M.espi,{x:s*.0365,ry:s*PI/2,l:0});
   const k=g(c,.036,0,0);k.rotation.z=0;pon(k,'m',cil(.009,.009,.04,6),M.cobre,{x:.018,rz:PI/2,l:.004});for(const s of[-1,1])pon(k,'m',new T.TorusGeometry(.019,.0065,4,7),M.placa,{x:.046,y:s*.021,l:.004});E.push([k,'x',.5]);
   // antebrazo abierto: aros, varillas y engranajes a la vista
   pon(c,'m',cil(.022,.02,.24,7),M.oscuro,{y:-.14,l:0});pon(c,'m',cil(.05,.046,.045,10),M.placa,{y:-.072});pon(c,'m',cil(.041,.043,.045,10),M.placa,{y:-.245});
   for(const[x,z]of[[-.036,.026],[.036,.026],[0,-.043]])pon(c,'m',cil(.0075,.0075,.17,5),M.cobre,{x,y:-.16,z,l:.004});
   for(const[x,y,z,r,N,ry,v]of[[.052,-.135,-.008,.056,10,PI/2,1],[.05,-.2,.018,.028,8,PI/2,-1.45],[-.048,-.15,0,.05,9,PI/2,-1.1],[.004,-.165,-.056,.045,9,0,1.24]]){const o=g(c,x,y,z);pon(o,'m',engra(r,N,.0065),M.eng,{ry,l:.0045});pon(o,'m',cil(.007,.007,.026,5),M.cobre,{rz:ry?PI/2:0,rx:ry?0:PI/2,l:0});E.push([o,ry?'x':'z',v])}
   pon(w,'m',bola(.03,7,5),M.cobre,{l:.005});pon(w,'m',caja(.088,.03,.078),M.placa,{y:.002,z:.05});pon(w,'m',caja(.05,.012,.045),M.cobre,{y:.02,z:.045,l:.004});
   b.dedos.forEach((f,j)=>{const p=j==4,l=p?.034:.04;pon(f.a,'m',cil(.0115,.0115,.021,5),M.cobre,{rz:PI/2,l:0});pon(f.a,'m',caja(.0175,.018,l),M.placa,{z:l/2,l:.0045});pon(f.b,'m',cil(.0095,.0095,.019,5),M.cobre,{rz:PI/2,l:0});pon(f.b,'m',cil(.0035,.0095,.042,4),M.placa,{z:.021,rx:PI/2,l:.004})})
  }else{pon(c,'t',bola(.052,7,5),Z.lino,{y:.005});pon(H,'t',anillos([[-.205,.072,.076],[-.245,.074,.078],[-.28,.068,.072]],9),Z.puno);
   pon(c,'t',anillos([[0,.042,.044],[-.06,.044,.045],[-.16,.036,.036],[-.29,.028,.025]],8),Z.piel);pon(c,'m',anillos([[-.09,.049,.05],[-.12,.046,.047],[-.21,.039,.039],[-.235,.042,.041]],9),M.placa);
   pon(w,'t',bola(.032,7,5),Z.guante,{l:.005});pon(w,'t',caja(.09,.034,.082),Z.guante,{z:.05});
   b.dedos.forEach((f,j)=>{const p=j==4,l=p?.034:.04;pon(f.a,'t',caja(.0195,.02,l+.008),Z.guante,{z:l/2,l:.0045});pon(f.b,'t',cil(.006,.0095,.042,4),Z.piel,{z:.019,rx:PI/2,l:.004})})}});
 // ---------- mallas ----------
 raiz.updateMatrixWorld(true);const sk=new T.Skeleton(hu,hu.map(o=>o.matrixWorld.clone().invert()));
 // los resortes nacen encogidos: su inversa se toma a tamaño real
 resortes.forEach(o=>{const i=hu.indexOf(o),q=new T.Matrix4().makeTranslation(...new T.Vector3().setFromMatrixPosition(o.matrixWorld).toArray());sk.boneInverses[i]=q.invert()});
 const malla=(p,i,w,mt,u)=>{const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));if(u)G.setAttribute('uv',new T.Float32BufferAttribute(u,2));G.setAttribute('skinIndex',new T.Uint16BufferAttribute(i,4));G.setAttribute('skinWeight',new T.Float32BufferAttribute(w,4));if(u)G.computeVertexNormals();const o=new T.SkinnedMesh(G,mt);o.frustumCulled=false;raiz.add(o);o.bind(sk,new T.Matrix4());return o};
 for(const k in K){const b=K[k],o=malla(b.p,b.i,b.w,b.m,b.u);if(k!='l')o.castShadow=o.receiveShadow=true}
 malla(I.p,I.i,I.w,new T.MeshBasicMaterial({color:'#070403',side:T.BackSide,fog:false}));
 // ---------- taco: la culata es una llave de cuerda ----------
 const ma=h.mat('rj_mad',{color:'#a8834c',roughness:.7}),ro=h.mat('rj_culata',{color:'#7c3420',roughness:.55}),la=h.mat('rj_laton',{color:'#a67a34',metalness:.4,roughness:.5,envMapIntensity:.6}),X=PI/2,tc=R.taco;
 h.m(tc,cil(.0125,.0075,.93,8),ma,0,0,.475,X);h.m(tc,cil(.017,.0135,.36,8),ro,0,0,1.12,X);h.m(tc,cil(.008,.0075,.02,8),h.mat('rj_punta',{color:'#e8e2d0'}),0,0,.01,X);for(const z of[.94,1.06,1.18,1.3])h.m(tc,cil(.0195,.0195,z==.94?.03:.016,8),la,0,0,z,X);
 const lt=h.g(tc,0,0,1.3);h.m(lt,cil(.009,.012,.06,6),la,0,0,.03,X);for(const s of[-1,1])h.m(lt,new T.TorusGeometry(.031,.0095,5,9),la,s*.034,0,.09,X);
 h.fija(tc,.005);h.fija(lt,.005);
 B={T,E,cejas,zoom,lupa,reloj,aguja,resortes,falda,lt,rp:reloj.position.clone(),m:new T.Matrix4(),n:new T.Matrix4(),v:new T.Vector3(),q:new T.Quaternion(),q0:new T.Quaternion(),e:new T.Euler(),s:new T.Vector3(),d:new T.Vector3(),a:new T.Vector3(0,0,1),of:new T.Matrix4().compose(new T.Vector3(0,-.07,.085),new T.Quaternion().setFromEuler(new T.Euler(PI/2-.35,0,0)),new T.Vector3(1.15,1.15,1.15))};
}

const gestos={
 // saca el reloj, lo mira y le da golpecitos
 hora(P,k,w,E){E.rl=w;const g=k>.35&&k<.85?Math.max(0,Math.sin((k-.35)*2*PI*8)):0;mano(P,0,[-.12,1.13+g*.018,.5],[-.2,.75,PI-.3],[.3,.3,.3,.3,.1+g*.7],w,[-.8,-.4,-.3]);P.mira=mundo(E,-.05,1.15,.5);P.cabeza[0]+=.05*w+g*.06*w;P.cabeza[2]-=.1*w;P.torso[0]+=.05*w;E.zm=.4*w},
 // da cuerda a la llave de su taco
 cuerda(P,k,w,E){const n=6,q=tic(k,n,.6);P.tq=[su(Math.min(k/.32,(1-k)/.32)),-.93,-.36,.05,1.02];mano(P,1,[.24,1.13,.36],[.1,-.1,-.38],.95,w);const a=vaiven(k,n*2,.7);mano(P,0,[-.17,.98+a*.012,.38],[.2,1.35,a*.75],[.75,.7,.65,.6,.55],w,[-.8,-.2,-.3]);E.ll=q*n*PI*.5;P.mira=mundo(E,-.15,.95,.38);P.torso[1]+=a*.045*w;P.cabeza[2]+=a*.06*w;P.torso[0]+=.06*w;E.exc=Math.max(E.exc||0,k*1.1)},
 // baja la lupa, alarga los lentes y estira el cuello
 lentes(P,k,w,E){const q=tic(k,8,.5);E.lu=w;E.zm=w*(.55+.45*vaiven(k,6,.3));mano(P,0,[-.13,1.47,.49],[-1.1,.9,q*2.4-1],[.7,.65,.5,.45,.4],w,[-.9,-.4,-.1]);P.torso[0]+=.16*w;P.cuello[0]+=.12*w;P.cabeza[0]-=.12*w;P.cabeza[1]+=vaiven(k,4,.2)*.12*w;P.cad[1]-=.02*w},
 // no, no, no: el dedo es un péndulo
 dedo(P,k,w,E){const a=vaiven(k,8,.45);mano(P,0,[-.2+a*.035,1.42,.42],[-1.45,.15,a*.42],[1,1,1,0,.9],w,[-.7,-.7,.1]);P.cabeza[1]-=a*.13*w;P.cabeza[2]-=a*.08*w;P.torso[0]+=.05*w;P.boca=Math.max(P.boca,Math.abs(a)>.9?.1*w:.3*w)},
 // rebobina: espiral hacia atrás, y él entero anda al revés
 rebobina(P,k,w,E){const q=tic(k,14,.7),a=-q*2*PI*3.5,r=.17*(1-k*.7);mano(P,0,[-.16+Math.sin(a)*r,1.36+Math.cos(a)*r,.47],[-1.05,.1,Math.sin(a)*.35],[1,1,.95,0,.7],w,[-.8,-.5,0]);E.rev=w;E.exc=2.6;E.lu=w*.9;P.torso[0]-=.2*w;P.torso[1]+=Math.sin(a)*.09*w;P.cabeza[2]+=vaiven(k,10,.3)*.12*w;P.cad[1]+=Math.cos(a)*.008*w;P.tq=[su(Math.min(k/.3,(1-k)/.32)),Math.sin(a)*.22,-1,Math.cos(a)*.22,.5]},
 // se le salta la cuerda
 revienta(P,k,w,E){const s=k<.72?1:su((1-k)/.28),t=E.t,x=Math.sin(t*61)*s,y=Math.sin(t*47+1)*s;if(k>.22&&!E.roto){E.roto=1;E.rt=t}const z=k<.22?.35:1;P.torso[1]+=x*.14*z*w;P.torso[2]+=y*.09*z*w;P.torso[0]-=.22*w*su((k-.2)*8)*(1-su((k-.7)*4));P.cabeza[1]+=y*.38*z*w;P.cabeza[2]+=x*.22*z*w;P.boca=Math.max(P.boca,w*(.5+.5*Math.sin(t*38)));P.cad[1]+=Math.abs(x)*.02*w;E.exc=4*s;E.zm=w*(.5+.5*x);mano(P,0,[-.44+x*.05,1.36+y*.07,.32],[-.9,0,.5+x*.4],.1+.3*Math.abs(y),w,[-.7,-.6,-.2]);P.mano[1].p[1]+=y*.02*w;if(k>.2&&k<.8)P.mira=null},
 // risa sin aire
 risa(P,k,w,E){const a=Math.abs(Math.sin(k*PI*9)),c=su(k*3);P.torso[0]+=(-.2*c+a*.08)*w;P.torso[2]+=Math.sin(k*30)*.03*w;P.cabeza[0]-=(.2+a*.1)*w;P.cad[1]+=a*.014*w;P.boca=Math.max(P.boca,(.4+a*.6)*w);mano(P,0,[-.1,1.12+a*.02,.33],[.1,1.25,-.1],.35,w,[-.9,-.3,-.2]);E.exc=Math.max(E.exc||0,1.2);E.cj=.5*w},
 // golpea el piso con el taco: se acaba el tiempo
 apura(P,k,w,E){const q=k*6,f=q%1,y=f<.45?su(f/.45):1-su((f-.45)/.13);P.taco.p[1]+=y*.1*w;P.mano[1].p[1]+=y*.1*w;P.cabeza[0]+=(1-y)*.08*w;P.torso[1]-=.1*w;E.golpe=Math.max(E.golpe||0,f>.58&&f<.68?.7*w:0);E.rl=w;mano(P,0,[-.17,1.3,.46],[-1.25,.25,-.1],[.6,.6,.6,.6,.3],w,[-.8,-.5,-.1]);E.vis=w},
 // se da con la palma en la calva
 palmada(P,k,w,E){const h=su((k-.18)/.1),r=k>.28?Math.exp(-(k-.28)*16)*Math.sin((k-.28)*70):0;mano(P,0,[-.08,mz(1.82,1.635,h),mz(.52,.44,h)],[-.15+h*.3,.5,0],.25,w,[-.9,-.1,.1]);P.cabeza[0]+=(h*.22+r*.12)*w;P.torso[0]+=.09*h*w;P.cabeza[1]+=(k>.5?vaiven(k-.5,8,.4)*.16:0)*w;E.cj=-.6*w;P.boca=Math.max(P.boca,.25*w)},
 // se inclina a tictacs y remata con el brazo arriba
 reverencia(P,k,w,E){const b=k<.6?tic(k/.6,5):1-tic((k-.6)/.2,3),u=k>.62?su((k-.62)/.16):0;P.torso[0]+=(.55*b-.3*u)*w;P.cabeza[0]+=(.15*b-.2*u)*w;P.cad[2]-=.1*b*w;const f=tic(Math.min(1,k/.6),5);mano(P,0,u?[mz(.02,-.34,u),mz(1,1.72,u),mz(.36,.34,u)]:[mz(-.45,.02,f),mz(1.25,1,f),.36],u?[mz(.2,-1.5,u),mz(1.1,0,u),0]:[.2,mz(-.3,1.1,f),0],u?[1,1,1,0,.8]:.15,w,[-.8,-.4,-.3]);P.boca=Math.max(P.boca,u*.7*w);E.exc=2;P.taco.p[1]+=u*.08*w;P.mano[1].p[1]+=u*.08*w},
 // la cuerda se acaba: baja a tirones cada vez más lentos
 apaga(P,k,w,E){E.gst=1;const q=1-Math.pow(1-k,2);cae(P,tic(q,7,.45)*(E.muere!=null&&k>.5?1:w));E.exc=0;E.fr=1-k;P.cabeza[1]+=Math.sin(k*40)*.05*(1-k)},
 // se aceita el codo: gira la muñeca de latón y la escucha
 escucha(P,k,w,E){mano(P,0,[-.25,1.55,.3],[-1.35,1.1,tic(k,10,.5)*2*PI*.5-.8],[.2+.6*(tic(k,5)*5%2),.3,.4,.2,.3],w,[-.9,-.5,.1]);P.cabeza[2]+=.24*w;P.cabeza[1]-=.2*w;P.mira=null;E.exc=Math.max(E.exc||0,1.5);E.cj=.6*w}};

for(const n in gestos)gestos[n]=corta(n,gestos[n],(n,E)=>{if(n=='revienta'&&!E.roto){E.roto=1;E.rt=E.t}},(P,E,c)=>{for(const q of['rl','lu','zm','rev','vis','cj'])E[q]*=c;if(P.tq)P.tq[0]*=c});

JEFES.relojero={medidas:{cintura:.95,torso:.44,hombro:.205,cuello:.085,brazo:.29,ante:.29,cadera:.088,muslo:.43,canilla:.42,pie:.08},
 ruta:{x:1.2,z:1.84},paso:.6,zancada:.62,alza:1.25,pausa:3.5,cuerpo,gestos,cadaOcio:11,voz:{f:215,ty:'square',v:.011},tiro:{inclina:.88,codoAgarre:[1,.35,0]},
 reac:{entra:{g:'hora',d:3},metes:['palmada','dedo'],metesVarias:{g:'palmada',d:2},fallas:['risa','dedo',{g:'hora',d:2.2}],falta:{g:'risa',d:2.2},blanca:{g:'risa',d:2.4},tuOcho:{g:'lentes',d:2.4},mete:['risa',{g:'cuerda',d:2.2}],falla:{g:'palmada',d:1.8},suFalta:{g:'escucha',d:2.2},suOcho:{g:'lentes',d:2.2},jugada:{g:'rebobina',d:2.4},fase2:{g:'apura',d:2.6},quiebra:{g:'revienta',d:3},gana:{g:'reverencia',d:3.2},pierde:{g:'apaga',d:4.5}},
 ocio:['hora','cuerda','lentes','apura','escucha','dedo'],
 pasa(n,x,E){E.exc=Math.max(E.exc||0,{metes:1.2,metesVarias:2.2,mete:1.6,blanca:1.8,falta:1.5,fase2:3,jugada:3,gana:3}[n]||.6);if(n=='pierde'){E.muere=E.t;E.meta=null;E.vel=0;E.sig=E.ocio=1e9;E.llega&&E.llega()}if(n=='jugada')E.jt=E.t},
 pisa(i,E){E.golpe=1;E.pie=i?1:-1},
 capa(P,t,dt,E){
  const an=su(E.tiro||0),qu=E.quieto;E.rl=E.lu=E.zm=E.rev=E.vis=E.cj=0;E.fr=1;P.tq=null;
  // el Rebobinar normal no avisa: se nota porque la blanca regresa sola cuando ya terminó el tiro
  const g=E.g,b=g.blanca;if(b){const mv=E.bx!=null&&Math.hypot(b[0]-E.bx,b[2]-E.bz)>.0008;E.bn=mv&&g.mode=='score'?(E.bn||0)+1:0;E.bx=b[0];E.bz=b[2];if(E.bn==3&&t-(E.jt||-9)>3)JF.ev('jugada')}else{E.bx=null;E.bn=0}
  // encorvado; al tirar el cuello se endereza
  P.torso[0]+=.52*(1-an);P.cuello[0]+=.4*(1-an*.75);P.cad[2]-=.08*(1-an);P.cad[1]-=.01;
  const m=P.mano[0];m.p[0]+=.05;m.p[1]+=.13;m.p[2]+=.2;m.r=[.75,.35,.1];m.cierre=[.55,.5,.45,.35,.3];m.codo=[-.7,-.1,-.55];
  hazte(E,dt,.25);libra(P,E,dt,.3);
  // tic, tac
  if(!qu&&E.muere==null){const s=vaiven(t*2,1,.16),f=(t*2)%1,r=Math.exp(-f*9)*Math.sin(f*34),k=1-an*.8;P.cabeza[2]+=(s*.045+r*.03)*k;P.torso[2]+=s*.014*k;P.torso[1]+=r*.02*k;m.p[1]+=r*.012;m.r[2]+=s*.08;
   if(E.v>.15){P.torso[2]+=E.osc*.07;P.cabeza[0]+=(E.golpe||0)*.05}}
  E.golpe=Math.max(0,(E.golpe||0)-dt*6);P.cad[1]-=E.golpe*.014;P.torso[0]+=E.golpe*.02;
  E.exc=Math.max(0,(E.exc||0)-dt*.55);
  if(E.roto&&E.muere==null){P.cabeza[2]+=.13;P.torso[1]+=.05;const f=(t%2.7);if(f<.3&&!qu){const x=Math.sin(f*90)*(1-f/.3);P.cabeza[1]+=x*.2;P.cabeza[2]+=x*.1}}
  // muerto de cuerda: se queda caído aunque acabe el gesto
  if(E.muere!=null&&!(E.gesto&&E.gesto.n=='apaga'&&E.gesto.t+dt<E.gesto.dur)&&t-E.muere>.5){cae(P,1);E.fr=0;P.torso[0]+=Math.sin(t*1.1)*.008}},
 al(t,dt,E,P,R){if(!B)return;const qu=E.quieto,C=R.cabeza,w=su(E.tiro||0);
  // la cabeza gira por muescas y rebota un poco en cada una
  {const b=P.torso[0]+P.cuello[0]+P.cadR[0];let yw=0,pi=Math.min(b,.95);if(P.mira){B.v.set(...P.mira);R.raiz.worldToLocal(B.v);const o=B.s.setFromMatrixPosition(C.matrixWorld);R.raiz.worldToLocal(o);B.v.sub(o);yw=cl(Math.atan2(B.v.x,B.v.z),-1.1,1.1);pi=cl(-Math.atan2(B.v.y-.15,Math.hypot(B.v.x,B.v.z)),-.35,.5)}
   const h=Math.min(dt,.033);for(const[k,x,p]of[['y',yw,.24],['p',pi,.14]]){const o='h'+k,v='v'+k,m='m_'+k;if(E[m]==null||Math.abs(x-E[m])>p*.62)E[m]=qu?x:Math.round(x/p)*p;if(E[o]==null){E[o]=x;E[v]=0}if(qu)E[o]=mz(E[o],x,1-Math.exp(-dt*6));else for(let i=0;i<2;i++){E[v]+=((E[m]-E[o])*900-E[v]*24)*h/2;E[o]+=E[v]*h/2}}
   R.raiz.getWorldQuaternion(B.q0);R.cuello.getWorldQuaternion(B.q).invert().multiply(B.q0);C.quaternion.setFromEuler(B.e.set(E.hp+P.cabeza[0]+w*.55,E.hy+P.cabeza[1],P.cabeza[2],'YXZ')).premultiply(B.q)}
  // engranajes: a saltos cuando está tranquilo, corridos cuando se excita, al revés si rebobina
  const ex=E.exc||0;E.gi=(E.gi||0)+dt*(.9+ex*4.5)*(E.rev>.3?-2.2:1)*E.fr;const a=E.gi,st=ex<.7&&!qu?(Math.floor(a*2.2)+su((a*2.2%1)*3))/2.2:a;for(const[o,e,v]of B.E)o.rotation[e]=st*v*1.6;
  if(E.ll==null)E.ll=0;B.lt.rotation.z=E.ll;
  // gafas y cejas
  E.lp=mz(E.lp==null?0:E.lp,Math.max(E.lu,w),1-Math.exp(-dt*16));B.lupa.rotation.x=-1.75*(1-E.lp);E.zp=mz(E.zp||0,Math.max(E.zm,w*.6,ex>1.8?.35:0),1-Math.exp(-dt*22));B.zoom.position.z=.13*HS+E.zp*.05;
  const cj=E.cj+(E.boca||0)*.35+(w?-.4*w:0);B.cejas.forEach((o,i)=>{o.position.y=(.232+cj*.013)*HS;o.rotation.z=(i?1:-1)*(cj*.28+(E.roto&&!i?.3:0))});
  // reloj: cuelga como péndulo o va a la palma
  const re=B.reloj,ti=R.torso;re.position.copy(B.rp);re.rotation.set(-.12,-.3,qu?0:Math.sin(t*2*PI)*.16+(E.osc||0)*.2);re.scale.setScalar(1);
  if(E.rl>.01){const m=R.brazos[0].muneca;m.updateMatrixWorld(true);B.m.copy(ti.matrixWorld).invert().multiply(m.matrixWorld).multiply(B.of);B.m.decompose(B.v,B.q,B.s);const k=su(E.rl*1.2-.1);re.position.lerp(B.v,k);re.quaternion.slerp(B.q,k);re.scale.setScalar(1+.55*k)}
  B.aguja.rotation.z=-(E.rev>.3?-1:1)*tic(t%60/60,E.ph==2?120:60,.2)*2*PI*(E.fr>.05?1:0);
  // resortes sueltos
  B.resortes.forEach((o,i)=>{if(!E.roto){o.scale.setScalar(.001);return}const q=t-E.rt-i*.18,s=q<0?.001:1+Math.exp(-q*2.2)*Math.sin(q*22)*.75+Math.sin(t*2+i)*.02,mv=Math.exp(-Math.max(0,q)*1.4);o.scale.set(q<0?.001:1,Math.max(.05,s)*(q<0?.01:1),q<0?.001:1);o.rotation.set((i?-.1:-.3)+Math.sin(t*17+i)*.35*mv+(E.golpe||0)*.12,0,(i?-.55:.45)+Math.sin(t*13+i*2)*.4*mv+(E.osc||0)*.12)});
  // vuelo del mandil
  E.fv=mz(E.fv||0,-(E.v||0)*.4-w*.12,1-Math.exp(-dt*5));B.falda.rotation.set(E.fv+(E.golpe||0)*.03,0,(E.osc||0)*-.07);
  // taco fuera de lo vertical
  if(P.tq&&R.taco.visible){const[k0,x,y,z,gr]=P.tq,k=k0;R.brazos[1].muneca.updateMatrixWorld(true);const q=B.v.setFromMatrixPosition(R.brazos[1].agarre.matrixWorld);R.raiz.worldToLocal(q);const g0=Math.max(1.46,q.y+.42)-q.y,d=B.d.set(x*k,mz(-1,y,k),z*k+Math.sin(PI*k)*.75).normalize(),G=mz(g0,gr,k);R.taco.position.copy(q).addScaledVector(d,-G);R.taco.quaternion.setFromUnitVectors(B.a,d)}
  // al bajar o subir el taco la punta se abre hacia afuera: si no, le cruza la cara
  if(w>0&&R.taco.visible){const q=R.raiz.worldToLocal(B.v.setFromMatrixPosition(R.brazos[1].agarre.matrixWorld));B.q.setFromAxisAngle(B.a,-.3*su(w*3));R.taco.position.sub(q).applyQuaternion(B.q).add(q);R.taco.quaternion.premultiply(B.q)}},
 frases:{
  entra:[$L('Llegas tarde. Igual te estaba esperando.'),$L('Aquí el tiempo corre. Tú también deberías.'),$L('Quince segundos por tiro. Ya van dos.')],
  metes:[$L('Hasta un reloj parado acierta.'),$L('Entró. Un segundo de gloria. Ya pasó.'),$L('Bien. Lo anoto en la agenda de sustos.'),$L('Eso suena a engranaje mal puesto.'),$L('Disfrútala. Las cosas duran poco.'),$L('Qué puntual. Me molesta.'),$L('Una menos. Tic.')],
  metesVarias:[$L('¿Varias a la vez? Se me adelanta el reloj.'),$L('Tantas juntas me saltan un diente.'),$L('Eso fue relojería. Fina. Qué asco.')],
  fallas:[$L('Tic. Tac. Nada.'),$L('Ese tiro venía sin cuerda.'),$L('Perdiste el tiempo. Yo lo guardo.'),$L('Un milímetro. En mi oficio, un abismo.'),$L('Yo eso lo repetiría. Tú no puedes.'),$L('Le faltó aceite.'),$L('Muy pronto. O muy tarde. Da igual.')],
  falta:[$L('Pieza rota. La pagas tú.'),$L('Eso no se arregla con aceite.'),$L('Fuera de hora y fuera de regla.')],
  blanca:[$L('La blanca se fue antes de tiempo.'),$L('Tiraste la pieza principal.'),$L('Se te cayó el segundero al pozo.')],
  tuOcho:[$L('Te queda una. Y a mí, poca cuerda.'),$L('La última pieza siempre se atasca.'),$L('No corras ahora. Bueno, sí. Corre.')],
  suTurno:[$L('Mi hora.'),$L('Permiso. Esto va por engranajes.'),$L('A mí nadie me mide el tiempo.'),$L('Le doy cuerda y sale sola.'),$L('Quieto todo. Estoy calibrando.'),$L('Mira bien. Quizá lo veas dos veces.'),$L('Con calma. El reloj es mío.')],
  mete:[$L('En punto.'),$L('Como un reloj. Porque lo soy.'),$L('Encajó. Todo encaja al final.'),$L('Otra vuelta de cuerda para mí.'),$L('¿Oíste el clic? Precioso.'),$L('A su hora y en su sitio.')],
  falla:[$L('Un resorte. Fue un resorte.'),$L('Este brazo se atrasa con la humedad.'),$L('Eso todavía no ha pasado.'),$L('Me falló un diente. De la rueda.'),$L('Bah. Iba adelantado.'),$L('Ruido de óxido. Nada más.')],
  suFalta:[$L('Mis lentes marcan otra hora.'),$L('Se me soltó un tornillo. Otro.'),$L('Eso no lo anotes. Se borra solo.')],
  suOcho:[$L('Falta la ocho. Van a dar las doce.'),$L('Una pieza más y cierro la caja.'),$L('Escucha. Esa campana es tuya.')],
  jugada:[$L('Eso no pasó. Otra vez.'),$L('Atrás, atrás, atrás. Ahí.'),$L('El tiempo es un tornillo. Lo giro.'),$L('Rebobino. Tú solo envejeces.'),$L('¿Lo viste? Pues ya no lo viste.')],
  fase2:[$L('Ocho segundos. Se acortan los días.'),$L('Le quité dientes al reloj. Te quedan ocho.'),$L('Ahora sí, apúrate. Ocho y me toca a mí.')],
  quiebra:[$L('¡Mi cuerda! ¡Se me salta la cuerda!'),$L('Sin caja no hay reloj. Tira sin prisa.'),$L('¡Paren! ¡Paren todos los relojes!')],
  gana:[$L('Se acabó tu tiempo. Me lo quedo.'),$L('Las doce en punto. Buenas noches.'),$L('Doy la hora: la de irte.')],
  pierde:[$L('Se me acaba... la... cuer... da...'),$L('Qué tarde... se hizo... de pronto...'),$L('Tic... ... tac... ...')],
  ocio:[$L('¿Oyes eso? Es tu turno gastándose.'),$L('Quince arreglé hoy. Ninguno era mío.'),$L('La paciencia también se oxida.'),$L('Tengo un reloj que solo da malas noticias.'),$L('No me apures. Bueno, apúrate tú.'),$L('Tu mano tiembla a sesenta por minuto.'),$L('Arriba es de día. Creo. Hace años.'),$L('Se me durmió el brazo. El de latón.')]}};
}
