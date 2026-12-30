// ============ ANGIE, LA DAMA DE ROJO ============
// Un cuerpo con huesos pintado cara por cara (piel, guantes, joyas, pelo, taco y accesorios: un solo dibujo), la cara pintada en el shader
// (ojos, cejas y boca se mueven sin texturas) y una falda de satén calculada en cada cuadro alrededor de las piernas de verdad.
{
const PI=Math.PI,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),su=x=>{x=cl(x);return x*x*(3-2*x)},mz=(a,b,k)=>a+(b-a)*k,m3=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
const en=(k,a,b)=>su((k-a)/(b-a)),pul=(k,a,b,c,d)=>en(k,a,b)*(1-en(k,c,d)),ang=a=>Math.atan2(Math.sin(a),Math.cos(a));
const V=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],D=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],U=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]};
const curva=(t,x)=>{let i=1;const s=t[1][0]>t[0][0];while(i<t.length-1&&(s?x>t[i][0]:x<t[i][0]))i++;const a=t[i-1],b=t[i],k=cl((x-a[0])/(b[0]-a[0]));return a.slice(1).map((v,j)=>v+(b[j+1]-v)*k)};
const gau=(x,y,a,b)=>Math.exp(-x*x/a/a-y*y/b/b);
const Q=1.12; // tamaño de la cabeza
let K;

// ---------- la cara, en milímetros sobre la superficie: x a los lados, y desde la boca ----------
const CARA=`uniform vec4 uOj,uBo,uCe;varying vec3 vP;
float sq(float x){return x*x;}float g2(vec2 p,float a,float b){return exp(-sq(p.x/a)-sq(p.y/b));}
vec3 pinta(vec2 p){float ax=abs(p.x),y=p.y,sg=p.x<0.?-1.:1.,px=max(fwidth(p.x),fwidth(p.y))*.75+.12;
 vec3 c=vec3(.895,.675,.545),SO=vec3(.56,.30,.24),LU=vec3(.99,.84,.71);float k=0.,l=0.;
 float sL=mix(uBo.x,uBo.y,smoothstep(-6.,6.,p.x)),op=uBo.z*9.;
 k+=smoothstep(44.,72.,ax)*.55+g2(vec2(ax-52.,y-16.),12.,17.)*.46+smoothstep(-30.,-46.,y)*.4+smoothstep(128.,160.,y)*.42;
 k+=exp(-sq((ax-9.4+(y-30.)*.06)/2.4))*smoothstep(28.,36.,y)*(1.-smoothstep(50.,82.,y))*.32;
 k+=g2(vec2(ax,y-26.),8.,2.6)*.38+g2(vec2(ax-14.5,y-88.),6.,9.)*.42+g2(vec2(ax,y+15.8+op),14.,3.)*.42;
 k+=exp(-sq((ax-24.-(28.-y)*.22)/1.5))*smoothstep(2.,10.,y)*(1.-smoothstep(20.,29.,y))*(.08+.34*max(0.,sL));
 l+=exp(-sq(ax/2.2))*smoothstep(34.,42.,y)*(1.-smoothstep(78.,90.,y))*.34+g2(vec2(ax,y-36.),3.4,3.)*.6+g2(vec2(ax-45.,y-57.),11.,6.)*.5+g2(vec2(ax,y+27.),9.,6.)*.3+g2(vec2(ax,y-128.),26.,16.)*.35+g2(vec2(ax,y-13.),3.4,2.6)*.3+g2(vec2(ax-27.,y-100.),14.,3.)*.25;
 c=mix(c,SO,clamp(k,0.,1.));c=mix(c,LU,clamp(l,0.,1.)*.62);c=mix(c,vec3(.86,.44,.42),g2(vec2(ax-48.,y-44.),13.,10.)*(.20+uCe.w*.25));
 c=mix(c,vec3(.24,.09,.09),smoothstep(1.15,.7,length(vec2((ax-8.)/3.5,(y-29.4-(ax-7.6)*.25)/1.35))));
 // ojos
 {vec2 e=vec2(ax-33.,y-81.);e.y-=e.x*.13;float W=20.,t=e.x/W,ci=sg<0.?uOj.z:uOj.w,q=max(0.,1.-t*t),lo=-5.3*pow(q,.75),ab=10.4*pow(q,.62)*(1.+.12*t),up=mix(ab,lo-.2,clamp(ci,0.,1.));
  // sombra ahumada
  float sm=g2(vec2(e.x-3.,e.y-7.5),17.,6.8);c=mix(c,vec3(.27,.10,.13),clamp(sm*1.25,0.,.9));c=mix(c,vec3(.30,.13,.16),g2(vec2(e.x-7.,e.y+6.),11.,3.)*.55);
  c=mix(c,vec3(.16,.07,.09),exp(-sq((e.y-ab-3.6)/1.1))*step(-.95,t)*smoothstep(1.25,.9,t)*.55);
  float de=smoothstep(-px,px,min(up-e.y,e.y-lo))*step(abs(t),1.);
  vec3 o=mix(vec3(.93,.89,.87),vec3(.60,.50,.52),smoothstep(-1.,7.,e.y)*.7+smoothstep(.55,1.,abs(t))*.5);
  vec2 ir=vec2((ax-33.)*sg,y-81.-1.7)-uOj.xy;float r=length(ir);o=mix(o,vec3(.09,.035,.03),smoothstep(8.9+px,8.9-px,r));o=mix(o,mix(vec3(.15,.07,.05),vec3(.44,.25,.15),smoothstep(3.,-6.,ir.y)),smoothstep(7.7+px,7.7-px,r));o=mix(o,vec3(.02),smoothstep(3.2+px,3.2-px,r));
  o=mix(o,vec3(1.),smoothstep(2.+px,2.-px,length(ir-vec2(-2.4,3.))));o=mix(o,vec3(.9,.7,.75),.7*smoothstep(1.+px,1.-px,length(ir-vec2(2.6,-2.8))));
  c=mix(c,o,de);
  // pestañas y rabillo
  float g=2.1+2.3*smoothstep(-.5,1.,t),al=smoothstep(-px,px,e.y-up+.5)*smoothstep(px,-px,e.y-up-g)*smoothstep(1.06,.96,abs(t));
  float tx=(e.x-W*.72)/12.,ry=mix(1.5,8.,tx)-ci*3.;al=max(al,smoothstep(px,-px,abs(e.y-ry)-2.6*(1.-tx))*step(0.,tx)*step(tx,1.));
  for(int i=0;i<4;i++){float f=float(i),lx=W*(.42+.17*f),q1=e.y-up-g+1.,q2=e.x-lx-q1*(.35+.18*f);al=max(al,smoothstep(px,-px,abs(q2)-1.*(1.-q1/(4.2+.5*f)))*step(0.,q1)*step(q1,4.2+.5*f)*(1.-ci*.6));}
  al=max(al,smoothstep(px,-px,abs(e.y-lo)-.55)*step(abs(t),1.)*.75);c=mix(c,vec3(.05,.02,.03),al);}
 // cejas
 {float ra=sg<0.?uCe.x:uCe.y,u=(ax-10.)/49.;float yb=97.5+12.5*sin(clamp(u,0.,1.)*2.25)*.95-4.5*u*u+ra*(3.+4.*sin(clamp(u,0.,1.)*3.1))-uCe.z*(1.-u)*6.,h=mix(4.1,1.,smoothstep(.15,1.,u))*smoothstep(-.03,.10,u);
  c=mix(c,vec3(.10,.05,.055),smoothstep(px,-px,abs(y-yb)-h)*step(-.03,u)*step(u,1.)*(.80+.2*smoothstep(0.,.3,u)));}
 // boca
 {float Wm=24.5*(1.+.16*max(uBo.x,uBo.y)-.16*uBo.w),t=p.x/Wm,q=max(0.,1.-t*t),mid=1.+sL*7.6*t*t-1.2*max(0.,sL)*(1.-t*t)-.9*t*t,hu=9.3*pow(q,.68)*(1.-.24*exp(-sq(p.x/2.8)))*(1.-.12*max(0.,sL)),hl=12.2*pow(q,.72)*(1.-.10*max(0.,sL)),ga=op*pow(q,.6),gu=ga*.22,e=y-mid,on=step(abs(t),1.);
  float lab=smoothstep(-px,px,min(hu+gu-e,e+hl+ga))*on;vec3 r=mix(vec3(.70,.055,.10),vec3(.46,.02,.06),smoothstep(-1.,5.,e));r=mix(r,vec3(.98,.46,.46),g2(vec2(p.x+3.,e+ga+4.2),5.5,1.5)*.8);r=mix(r,vec3(.36,.01,.05),smoothstep(.72,1.,abs(t))*.6);r=mix(r,vec3(.9,.25,.28),g2(vec2(ax-4.5,e-gu-4.8),3.,1.)*.45);
  vec3 b=mix(vec3(.16,.015,.03),vec3(.55,.12,.15),smoothstep(-ga*.35,-ga,e)*.8);b=mix(b,vec3(.95,.92,.88)*(1.-.28*smoothstep(.45,.95,abs(t))),smoothstep(-px,px,e-gu+min(4.2,.55*(ga+gu)))*smoothstep(.98,.8,abs(t)));
  r=mix(r,b,smoothstep(-px,px,min(gu-e,e+ga))*smoothstep(.0,.7,ga));r=mix(r,vec3(.20,.005,.03),smoothstep(.75+px,.2,abs(e))*(1.-smoothstep(0.,1.2,ga))*.9);
  c=mix(c,r,lab);c=mix(c,vec3(.42,.17,.17),g2(vec2(ax-Wm-.8,e),1.8,1.8)*.5);}
 return c;}
`;
const LUZ=`{vec3 nv=normalize(vViewPosition);float fa=clamp(dot(normal,nv),0.,1.);
 float de_=pow(fa,1.1);outgoingLight*=mix(1.,.26+.95*de_,max(vM.x,0.));{float pe=max(-vM.x,0.);outgoingLight+=pe*(vec3(.85,.66,.80)*pow(max(dot(normal,normalize(nv+normalize(vec3(-.35,.8,.45)))),0.),22.)*.21+vec3(.25,.45,.6)*pow(max(dot(normal,normalize(nv+normalize(vec3(.8,.4,.2)))),0.),24.)*.22);}outgoingLight/=1.+.55*max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
 vec3 h1=normalize(nv+normalize(vec3(-.45,.75,.45))),h2=normalize(nv+normalize(vec3(.75,.35,.35)));
 outgoingLight+=vM.y*(vec3(1.,.30,.28)*pow(max(dot(normal,h1),0.),30.)*.5+vec3(.40,.35,.7)*pow(max(dot(normal,h2),0.),36.)*.14);
 {float ro=vM.y*smoothstep(3.,6.,diffuseColor.r/(max(diffuseColor.g,diffuseColor.b)+.001));vec3 sa=vec3(min(outgoingLight.r,.5),min(outgoingLight.gb,vec2(.022,.03)*(.4+outgoingLight.r)));outgoingLight=mix(outgoingLight,sa,ro);} // el satén brilla en rojo, nunca en rosa
 float ri=pow(1.-fa,2.4);outgoingLight+=ri*mix(vec3(.50,.10,.62),vec3(.05,.26,.36),smoothstep(-.35,.35,normal.x))*RIM;
 outgoingLight+=diffuseColor.rgb*(.14+vM.z);}
#include <output_fragment>`;

function cuerpo(h,R){
 const T=h.THREE,M=R.M,az=h.azar,{raiz,cad,torso,cuello,cabeza,mandibula,brazos,piernas}=R,g=h.g;
 // ---------- huesos propios ----------
 const pelo=[[-.088,.03,.05,.12],[.084,.03,-.012,.1],[0,.0,-.09,.12]].map(([x,y,z,l])=>{const a=g(cabeza,x*Q,y*Q,z*Q),b=g(a,0,-l,0);return{a,b,l}});
 const are=[-1,1].map(e=>g(cabeza,e*.0695*Q,.052*Q,.004)),pen=g(torso,0,.376,.074);
 const A0=brazos[0].agarre,A1=brazos[1].agarre,copa=g(raiz),abn=g(A0),var_=[-4,-3,-2,-1,0,1,2,3,4].map(()=>g(abn)),boq=g(A0),bil=g(A0),bis=g(raiz);
 raiz.updateMatrixWorld(true);
 const HU=[],hu=o=>{let i=HU.indexOf(o);if(i<0){i=HU.length;HU.push(o)}return i},pos=o=>{const e=o.matrixWorld.elements;return[e[12],e[13],e[14]]};
 const nuevo=()=>({p:[],n:[],c:[],m:[],i:[],w:[]}),L={cu:nuevo(),ca:nuevo()},O={cu:nuevo(),ca:nuevo()};
 // ---------- constructor: triángulos con color propio ----------
 // t=[[p,p,p],…] en el espacio del cuerpo parado; o={c(mid,n,i),w(p)->[[hueso,peso]],m:[velado,satén,brillo],sv:suavidad,ln:contorno}
 const li=q=>Math.pow(cl(q/255),2.2);
 const pon=(t,o,D_='cu')=>{const G=L[D_],B=O[D_],K_={},ns=[],ks=[];t=t.filter(q=>{const n=X(V(q[1],q[0]),V(q[2],q[0])),l=Math.hypot(...n);if(l<1e-10)return 0;ns.push([n[0]/l,n[1]/l,n[2]/l]);return 1});
  t.forEach((q,i)=>q.forEach(p=>{const k=Math.round(p[0]*5e3)+','+Math.round(p[1]*5e3)+','+Math.round(p[2]*5e3),b=K_[k]||(K_[k]=[]);ks.push(b);if(!b.some(x=>D(x,ns[i])>.985))b.push(ns[i])}));
  const sv=o.sv==null?.3:o.sv,mm=o.m||[0,0,0];t.forEach((q,i)=>{const n=ns[i],mi=[0,1,2].map(j=>(q[0][j]+q[1][j]+q[2][j])/3),co=(typeof o.c=='function'?o.c(mi,n,i):o.c).map(li);q.forEach((p,j)=>{const b=ks[i*3+j];let s=[0,0,0];for(const x of b){s[0]+=x[0];s[1]+=x[1];s[2]+=x[2]}s=U(s);const W=(Array.isArray(o.w)?o.w:o.w?o.w(p):[[o.h,1]]).filter(e=>e[1]>.002).slice(0,4),su_=W.reduce((a,e)=>a+e[1],0),I=[0,0,0,0],J=[0,0,0,0];W.forEach((e,z)=>{I[z]=hu(e[0]);J[z]=e[1]/su_});
    const sn=U(m3(n,s,D(n,s)>.1?sv:0));G.p.push(...p);G.n.push(...sn);G.c.push(...co);G.m.push(...mm);G.i.push(...I);G.w.push(...J);if(o.ln!==0){B.p.push(...p);B.n.push(...s);B.i.push(...I);B.w.push(...J)}})})};
 const mi3=(a,b,c)=>[0,1,2].map(i=>(a[i]+b[i]+c[i])/3),orden=(a,b,c,ce)=>D(X(V(b,a),V(c,a)),V(mi3(a,b,c),ce))<0?[a,c,b]:[a,b,c];
 // superficie por filas de puntos; mira hacia afuera del centro de cada fila (o de ce)
 const sup=(F,cer,ce,al)=>{const t=[],N=F[0].length,cen=f=>{const s=[0,0,0];f.forEach(p=>{s[0]+=p[0];s[1]+=p[1];s[2]+=p[2]});return s.map(x=>x/N)};for(let i=0;i<F.length-1;i++){const q=ce||m3(cen(F[i]),cen(F[i+1]),.5);for(let j=0;j<(cer?N:N-1);j++){const k=(j+1)%N,a=F[i][j],b=F[i][k],c=F[i+1][k],d=F[i+1][j],r=(i+j)%2?[[a,b,c],[a,c,d]]:[[a,b,d],[b,c,d]];r.forEach(x=>{const y=orden(...x,q);t.push(al?[y[0],y[2],y[1]]:y)})}}return t};
 const tapa=(f,de)=>{const t=[];for(let i=1;i<f.length-1;i++)t.push(orden(f[0],f[i],f[i+1],de));return t};
 // tubo por estaciones [x,y,z,ancho,grueso]; ar = hacia dónde queda el grueso
 const anillos=(es,n,ar,gi=.5)=>es.map((s,i)=>{const t=U(V(es[Math.min(es.length-1,i+1)],es[Math.max(0,i-1)])),r=typeof ar=='function'?ar(s):ar,A=U(X(r,t)),B=U(X(t,A));return Array.from({length:n},(_,k)=>{const w=(k+gi)/n*2*PI,c=Math.cos(w)*s[3],d=Math.sin(w)*(s[4]==null?s[3]:s[4]);return[s[0]+A[0]*c+B[0]*d,s[1]+A[1]*c+B[1]*d,s[2]+A[2]*c+B[2]*d]})});
 const tub=(es,n=6,ar=[0,0,1],gi)=>{const F=anillos(es,n,ar,gi);return[...sup(F,1),...tapa(F[0],es[1]),...tapa(F[F.length-1],es[es.length-2])]};
 const mov=(t,o)=>t.map(q=>q.map(p=>[p[0]+o[0],p[1]+o[1],p[2]+o[2]]));
 const oct=(c,a,b,d=a)=>{const P=[[a,0,0],[0,0,d],[-a,0,0],[0,0,-d]].map(q=>[c[0]+q[0],c[1]+q[1],c[2]+q[2]]),t=[];for(let i=0;i<4;i++)for(const s of[1,-1])t.push(orden(P[i],P[(i+1)%4],[c[0],c[1]+b*s,c[2]],c));return t};
 const cj=(c,a,b,d)=>{const p=(x,y,z)=>[c[0]+x*a/2,c[1]+y*b/2,c[2]+z*d/2],f=[[1,-1],[1,1],[-1,1],[-1,-1]],F=[-1,1].map(z=>f.map(q=>p(q[0],q[1],z)));return[...sup(F,1),...tapa(F[0],c),...tapa(F[1],c)]};
 // ---------- colores ----------
 const va=(c,k)=>c.map(v=>v*(1+k)),PI1=[226,170,136],PIS=[148,84,66],ORO=[212,164,72],PLA=[176,178,192],NEG=[20,16,22];
 const piel=(mi,n)=>{const l=cl(.62+n[1]*.28+n[2]*.22+n[0]*-.06);return va(m3(PIS,PI1,l),az(-.035,.035))};
 const rojo=(mi,n)=>{const l=cl(.42+n[1]*.35+n[2]*.22-n[0]*.12+az(-.2,.2));return l>.78?[186,24,38]:va(m3([78,4,14],[150,9,26],l),az(-.08,.08))};
 const velo_=k=>(mi,n)=>va(m3(piel(mi,n),NEG,k),0);
 const peloC=(mi,n)=>{const l=cl(n[1]*.55+n[2]*.35+az(-.1,.25));return va(m3([17,12,16],[72,54,58],l*l),az(-.12,.12))};

 // =============== TORSO ===============
 const y0=M.cintura,TA=[[-.12,.166,.098,.12],[-.05,.174,.103,.132],[.02,.157,.1,.122],[.075,.113,.084,.094],[.118,.084,.07,.074],[.165,.094,.074,.078],[.203,.113,.081,.084],[.23,.137,.085,.088],[.262,.153,.085,.09],[.3,.152,.08,.092],[.345,.157,.066,.084],[.378,.142,.052,.068],[.398,.098,.046,.056],[.425,.047,.04,.046]];
 const tor=(a,y,d=0)=>{const[rx,f,b]=curva(TA,y),s=Math.sin(a),c=Math.cos(a);let x=s*(rx+d),z=c*((c>0?f:b)+d)-.004;if(c>0)z+=.066*Math.pow(Math.max(0,1-((Math.abs(x)-.076)/.079)**2-((y-.264)/(y<.264?.06:.088))**2),.62)*su(c*2.8);return[x,y0+y,z]};
 const wT=p=>{const k=su((p[1]-y0+.01)/.13);return[[torso,k],[cad,1-k]]};
 const ANG=[0,8,16,24,32,41,52,66,84,106,130,155,180],AN=[...ANG.slice(1,-1).reverse().map(q=>-q),...ANG].map(q=>q*PI/180);
 // malla del torso: el sentido sale de la rejilla (en el escote hondo, adivinarlo por el centro deja huecos)
 const rej=F=>{const t=[],N=F[0].length;for(let i=0;i<F.length-1;i++)for(let j=0;j<N;j++){const k=(j+1)%N,a=F[i][j],b=F[i][k],c=F[i+1][k],d=F[i+1][j];if((i+j)%2)t.push([a,c,b],[a,d,c]);else t.push([a,d,b],[b,d,c])}return t};
 const NL=a=>curva([[0,.164],[8,.214],[16,.26],[24,.291],[32,.314],[41,.333],[52,.332],[66,.312],[84,.3],[106,.285],[130,.262],[155,.236],[180,.226]],Math.abs(a)*180/PI)[0];
 // piel: baja hasta meterse apenas bajo el escote, con las mismas columnas que el vestido
 pon(rej([0,.12,.24,.37,.52,.68,.84,1].map((t,i)=>AN.map(a=>tor(a,mz(.425,NL(a)-.014,t),t==1?-.004:0)))),{c:(m,n)=>m3(piel(m,n),[150,82,68],.55*gau(m[0],0,.013,1)*su((.335-m[1]+y0)/.09)*(m[2]>0?1:0)),w:p=>{const k=su((p[1]-y0-.4)/.05);return[[torso,1-k*.5],[cuello,k*.5]]},sv:.85,ln:0});
 // copas de satén armadas y, debajo de su costura, el talle
 const UL=a=>curva([[0,.158],[8,.204],[16,.209],[24,.205],[32,.204],[41,.206],[52,.214],[66,.229],[84,.247],[106,.25],[130,.232],[155,.21],[180,.2]],Math.abs(a)*180/PI)[0];
 const L1=U([-.35,.55,.75]),raso=(mi,n)=>{const l=cl(.40+.66*Math.max(0,D(n,L1))**1.6+az(-.09,.09)-.15*(mi[2]<0?1:0));return l>.86?[204,34,48]:m3([62,3,14],[178,14,34],l/.86)};
 pon(rej([0,.07,.22,.38,.54,.7,.85,1].map((t,i)=>AN.map(a=>tor(a,mz(NL(a),UL(a),t),.006)))),{c:(m,n)=>{const y=m[1]-y0,x=Math.abs(m[0])-.076,f=m[2]>0?1:0,q=.62*gau(x+.004,y-.292,.036,.019)*f-.42*su((.252-y)/.04)*f;return m3(q>0?[214,40,54]:[44,1,9],raso(m,n),1-Math.min(.85,Math.abs(q)*1.35))},w:wT,m:[0,1,.1],sv:.45});
 pon(rej([0,.12,.27,.43,.6,.8,1].map(t=>AN.map(a=>tor(a,mz(UL(a),-.075,t),.005)))),{c:(m,n)=>m3(raso(m,n),[40,1,9],.6*su((m[1]-y0-.165)/.035)*(m[2]>0?1:.3)),w:wT,m:[0,1,.06],sv:.35});
 // costuras: borde del escote, copa por debajo, pinzas y talle
 const cinta=(F,g_,c)=>pon(tub(F.map(p=>[...p,g_,g_*.8]),3,q=>[q[0]*.4,0,1]),{c,w:wT,m:[0,1,0],ln:0}),gr=PI/180;
 for(const e of[-1,1]){cinta([0,8,16,24,32,41].map(a=>tor(e*a*gr,NL(e*a*gr)+.001,.007)),.0032,[176,18,36]);
  cinta([14,20,26,32,41,52,66,84].map(a=>tor(e*a*gr,UL(e*a*gr),.0075)),.0026,[64,2,13]);
  cinta([.31,.285,.262,.238,.218,.204,.165,.112,.05,-.02].map(y=>tor(e*(y>.19?32:36)*gr,y,.0072)),.0022,[84,3,16])}
 cinta(AN.concat(AN[0]).map(a=>tor(a,.112-.012*Math.cos(a),.0065)),.003,[74,2,14]);
 // tirantes finos
 for(const e of[-1,1])pon(tub([[e*.098,.33,tor(41*PI/180,.336)[2]+.003],[e*.1,.358,.062],[e*.099,.388,.028],[e*.098,.4,-.006],[e*.092,.375,-.05],[e*.08,.3,-.092],[e*.07,.245,-.096]].map(p=>[p[0],p[1]+y0,p[2],.0055,.0026]),4,s=>[0,s[1]-y0-.25,s[2]]),{c:[176,14,32],h:torso,m:[0,1,0],ln:0});
 // =============== CUELLO, GARGANTILLA, CADENA ===============
 {const yc=y0+M.torso+.03;pon(sup([[-.05,.044,.044,-.002],[-.015,.037,.038,0],[.03,.0345,.036,.003],[.075,.035,.037,.004],[.11,.036,.038,.004]].map(([y,a,b,z])=>Array.from({length:12},(_,i)=>{const q=i/12*2*PI;return[Math.sin(q)*a,yc+y,Math.cos(q)*b+z]})),1),{c:(m,n)=>va(piel(m,n),-.07-.16*su((m[1]-yc-.02)/.08)),w:p=>{const y=p[1]-yc,a=su((y+.05)/.05),b=su((y-.02)/.09);return[[torso,1-a],[cuello,a*(1-b)],[cabeza,a*b]]},sv:.8});
 const an=(y,a,b,z,n=14)=>Array.from({length:n},(_,i)=>{const q=i/n*2*PI;return[Math.sin(q)*a,yc+y,Math.cos(q)*b+z]});
 pon(sup([an(.012,.0385,.04,.001),an(.02,.0405,.042,.002),an(.036,.04,.042,.003),an(.044,.0375,.04,.003)],1),{c:(m,n,i)=>i%4<2?[26,19,24]:[52,42,50],h:cuello,sv:.1,ln:0});
 pon(oct([0,yc+.028,.046],.006,.0075,.004),{c:(m,n,i)=>i%2?ORO:[240,206,130],h:cuello,ln:0,m:[0,1,.1]});
 for(let i=0;i<=12;i++){const s=i/12*2-1,a=s*1.5,x=Math.sin(a)*.056,yy=.376+.034*Math.pow(Math.abs(s),1.7),q=tor(Math.asin(cl(x/curva(TA,yy)[0],-1,1)),yy,.004);pon(oct(q,.0032,.0046,.0026),{c:i%2?[196,176,140]:[120,104,86],h:torso,ln:0,m:[0,1,0]})}
 const pp=pos(pen);pon(oct([pp[0],pp[1]-.006,pp[2]+.006],.0045,.007,.004),{c:ORO,h:pen,ln:0,m:[0,1,0]});
 pon(sup([[0,.0],[-.012,.0055],[-.024,.0095],[-.033,.0085],[-.04,.003]].map(([y,r])=>Array.from({length:7},(_,i)=>{const q=i/7*2*PI;return[pp[0]+Math.sin(q)*(r+.0004),pp[1]-.012+y,pp[2]+.008+Math.cos(q)*(r*.75+.0004)]})),1),{c:(m,n,i)=>i%3?[196,10,26]:[255,86,86],h:pen,m:[0,1,.3],ln:0,sv:.1})}
 // =============== BRAZOS, GUANTES, MANGAS CAÍDAS ===============
 brazos.forEach((b,s)=>{const e=b.e,B=M.brazo,A=M.ante,[sx,sy,sz]=pos(b.hombro),S=(L_)=>L_.map(q=>[sx+(q[3]||0),sy+q[0],sz+(q[4]||0),q[1],q[2]]);
  const wA=p=>{const y=p[1]-sy,k=su((-y-B+.045)/.09);return[[b.hombro,1-k],[b.codo,k]]};
  const BR=[[.024,.014,.018,-e*.01],[.014,.034,.038,-e*.006],[-.012,.0445,.046],[-.04,.0455,.047],[-.09,.0405,.043],[-.15,.0355,.038],[-.205,.0325,.0345],[-B+.03,.0305,.032]],AB=[[-B+.03,.0305,.032],[-B+.008,.0302,.0325],[-B-.02,.0312,.0325],[-B-.06,.0318,.032],[-B-.11,.0285,.029],[-B-.165,.0235,.0235],[-B-A+.03,.0195,.0185],[-B-A-.004,.0185,.0165]];
  pon(tub(S(BR),8),{c:piel,w:wA,sv:.6});
  pon(tub(S(AB),8),{c:(m,n)=>velo_(cl(.5+.38*su((sy-m[1]-B)/(A*.9))))(m,n),w:wA,sv:.6,m:[.85,.0,0]});
  pon(tub(S([[-B+.036,.0316,.0332],[-B+.022,.0318,.0334]]),9),{c:[24,17,24],w:wA,ln:0});
  // pulseras
  const yw=sy-B-A;for(const[q,c]of s?[[.03,PLA],[.043,PLA]]:[[.036,PLA]])for(let i=0;i<8;i++){const a=i/8*2*PI;pon(oct([sx+Math.sin(a)*.0225,yw+q+Math.cos(a)*.003,sz+Math.cos(a)*.0215],.0052,.0052,.0052),{c:i%3?c:[236,238,250],h:b.codo,ln:0,m:[0,1,.05]})}
  // mano: palma y dedos
  const G=o=>({c:(m,n)=>va(m3([30,22,28],[92,70,72],cl(n[1]*.6+.18)),az(-.08,.08)),sv:.5,m:[.4,.15,0],...o}),mu=pos(b.muneca);
  pon(mov(tub([[0,0,-.014,.0175,.0155],[0,.002,.014,.0235,.0135],[0,.003,.045,.0365,.0125],[0,.002,.074,.042,.0105],[0,0,.09,.04,.008]],8,[0,1,0]),mu),G({w:p=>{const k=su((p[2]-mu[2]+.014)/.03);return[[b.codo,1-k],[b.muneca,k]]}}));
  pon(mov(tub([[-e*.014,-.003,.004,.011,.010],[-e*.03,-.005,.018,.0115,.010],[-e*.041,-.004,.03,.0095,.0085]],5,[0,1,0]),mu),G({h:b.muneca,ln:0}));
  b.dedos.forEach((f,i)=>{const p=i==4,la=p?.034:.04,j=e>0?i:3-i,lb=p?.03:[.034,.042,.038,.029][j],r=p?.0098:[.0088,.0092,.009,.008][j],a=pos(f.a),c=pos(f.b);pon(mov(tub([[0,0,-.006,r,r*.95],[0,0,la+.002,r*.92,r*.9]],5,[0,1,0]),a),G({h:f.a}));pon(mov(tub([[0,0,-.002,r*.9,r*.9],[0,.0005,lb*.6,r*.8,r*.78],[0,-.002,lb+.005,r*.32,r*.3]],4,[0,1,0]),c),G({h:f.b}))});
  // manga caída: tres pliegues alrededor del brazo y el lazo que sale del corpiño
  const wm=p=>{const d=cl((e*(sx-p[0])-.0)/.05);return[[b.hombro,1-.55*d],[torso,.55*d]]};
  pon(sup([[-.026,.049],[-.04,.0615],[-.056,.055],[-.07,.066],[-.088,.0575],[-.102,.066],[-.122,.054]].map(([y,r],i)=>Array.from({length:11},(_,k)=>{const a=k/11*2*PI,o=Math.sin(a)*e;return[sx+Math.sin(a)*r,sy+y-.016*o+.012*Math.cos(a*2)*(i/6),sz+Math.cos(a)*r*1.02]})),1),{c:rojo,w:wm,m:[0,1,0],sv:.2});
  for(const d of[1,-1]){const z=d>0?.084:-.082,tf=(a,y)=>tor(a*PI/180,y)[2]+.007,F=[[.094,d>0?.323:.27,d>0?tf(40,.32):z],[.114,d>0?.327:.29,d>0?tf(50,.322):z*.98],[.132,d>0?.322:.3,z*.86],[.158,d>0?.31:.3,z*.72]].map((q,i)=>{const an=.018+i*.009;return[-1,-.3,.35,1].map((u,k)=>[e*q[0],y0+q[1]+u*an-.006*i,q[2]+(k%2?.006:-.002)*d])});pon([...sup(F,0,[e*.12,y0+.3,0]),...sup(F,0,[e*.12,y0+.3,0],1)],{c:rojo,w:p=>{const k=su((e*p[0]-.095)/.06);return[[torso,1-k*.85],[b.hombro,k*.85]]},m:[0,1,0],ln:0})}});
 // =============== PIERNAS, MEDIAS, SANDALIAS ===============
 const MU=M.muslo,CA=M.canilla;
 piernas.forEach((l,s)=>{const e=l.e,[sx,sy,sz]=pos(l.ingle),S=L_=>L_.map(q=>[sx+(q[4]||0),sy+q[0],sz+(q[3]||0),q[1],q[2]]),w=p=>{const y=p[1]-sy,k=su((-y-MU+.05)/.1),c=su((-y-MU-CA+.02)/.04);return[[l.ingle,1-k],[l.rodilla,k*(1-c)],[l.pie,k*c]]};
  pon(tub(S([[-.222,.074,.0775,.004],[-.238,.0725,.076,.004]]),8),{c:(m,n,i)=>[17,11,17],w,ln:0});
  pon(tub(S([[-.232,.0715,.075,.004],[-.31,.0635,.067,.004],[-MU+.01,.049,.0535,.006],[-MU-.035,.0445,.0485,.0],[-MU-.12,.0475,.0535,-.013],[-MU-.23,.0365,.0405,-.009],[-MU-.32,.0275,.0305,-.002],[-MU-CA+.02,.0245,.0285,0],[-MU-CA-.01,.024,.029,.004]]),8),{c:(m,n)=>velo_(.6)(m,n),w,sv:.65,m:[.95,.08,0]});
  const f=pos(l.pie),P=t=>mov(t,f),h_=M.pie;
  pon(P(tub([[0,-.012,-.028,.021,.02],[0,-.024,.012,.0235,.024],[0,-.05,.055,.028,.017],[0,-.073,.092,.031,.0125],[0,-.08,.122,.024,.009],[0,-.083,.14,.01,.005]],7,[0,1,0])),{c:velo_(.72),h:l.pie,sv:.6,m:[.8,0,0]});
  const ne={c:(m,n)=>va([34,26,32],n[1]*.4+az(-.1,.1)),h:l.pie,m:[0,1,0]};
  pon(P(tub([[0,-.036,-.04,.019,.0045],[0,-.05,.008,.02,.0045],[0,-.077,.055,.026,.0045],[0,-h_+.007,.095,.0335,.006],[0,-h_+.006,.13,.026,.006],[0,-h_+.006,.152,.011,.005]],6,[0,1,0],0)),ne);
  pon(P(tub([[0,-.036,-.036,.012,.012],[0,-.06,-.04,.0065,.0075],[0,-h_,-.041,.0045,.0045]],5)),ne);
  for(const[a,b]of[[[-.034,-.09,.108],[.034,-.09,.108]],[[-.03,-.08,.088],[.026,-.03,.03]],[[.03,-.08,.088],[-.026,-.03,.03]]]){const m=m3(a,b,.5);m[1]+=a[2]==b[2]?.026:.02;pon(P(tub([[...a,.0055,.003],[...m,.0055,.003],[...b,.0055,.003]],4,[0,1,.3])),{...ne,ln:0})}
  for(const y of[.0,-.016])pon(P(tub([0,1,2,3,4,5,6,7,8].map(i=>{const q=i/8*2*PI;return[Math.sin(q)*.0275,y+Math.cos(q)*-.004,Math.cos(q)*.0325+.001,.0025,.005]}),3,s=>[s[0],0,s[2]])),{...ne,ln:0})});

 // =============== CARA ===============
 {const AW=[[.2,.045],[.18,.057],[.155,.069],[.125,.074],[.1,.0755],[.08,.075],[.055,.073],[.03,.0685],[.005,.0592],[-.013,.0495],[-.027,.0378],[-.038,.0255],[-.045,.0145]],FR=[[.2,.056],[.18,.071],[.155,.082],[.125,.088],[.1,.088],[.08,.086],[.055,.0875],[.03,.089],[.005,.0895],[-.012,.0875],[-.027,.0865],[-.038,.082],[-.045,.074]];
 const fz=(x,y)=>{const ax=Math.abs(x);let z=.0045*gau(ax-.034,y-.107,.022,.008)-.010*gau(ax-.029,y-.084,.018,.0125)+.0045*gau(ax-.0335,y-.082,.012,.008)+.005*gau(ax-.048,y-.054,.015,.013)-.005*gau(ax-.047,y-.014,.012,.016);
  if(y<.1&&y>.022)z+=(.004+.0135*su((.098-y)/.062))*su((y-.0235)/.0095)*Math.exp(-((ax/(.0062+.0032*su((.075-y)/.045)))**2));z+=.005*gau(ax-.0105,y-.031,.0045,.005)+.0062*gau(ax,y-.0045,.018,.006)+.0055*gau(ax,y+.0065,.015,.005)-.0028*gau(ax,y+.0165,.016,.004)+.007*gau(ax,y+.031,.014,.010);return z};
 const CO=[-1,-.88,-.75,-.62,-.5,-.38,-.27,-.17,-.08,0,.08,.17,.27,.38,.5,.62,.75,.88,1],FI=[.2,.178,.155,.135,.118,.107,.098,.09,.082,.073,.063,.052,.043,.035,.029,.023,.014,.007,.001,-.005,-.012,-.02,-.028,-.037,-.045];
 const pt=(s,y)=>{const x=s*curva(AW,y)[0]*(1-.05*(1-Math.abs(s))),z=curva(FR,y)[0]*(1-.66*Math.pow(Math.abs(s),2.6))+fz(x,y);return[x,.081+(y-.081)*.92,z]},cb=pos(cabeza);
 const F=FI.map(y=>CO.map(s=>pt(s,y).map((v,i)=>v*Q+cb[i])));F.push(CO.map(s=>{const p=pt(s,-.045);return[p[0]*.8*Q+cb[0],-.03*Q+cb[1],p[2]*.4*Q+cb[2]]}));
 pon(sup(F,0,[cb[0],cb[1]+.08*Q,cb[2]-.02]),{c:(m,n)=>{const q=255*(1+az(-.022,.012));return[q,q,q]},sv:.97,w:p=>{const y=(p[1]-cb[1])/Q,x=Math.abs(p[0])/Q,k=su((-.0-y)/.012)*(1-su((x-.026)/.03))*.5;return[[mandibula,k],[cabeza,1-k]]}},'ca');
 // orejas y aretes
 for(const e of[-1,1]){pon(mov(tub([[e*.066,.094,-.004,.008,.006],[e*.0705,.088,-.006,.014,.006],[e*.071,.07,-.004,.013,.0055],[e*.068,.053,.002,.006,.005]].map(q=>q.map((v,i)=>v*Q)),6,[1,0,0]),cb),{c:(m,n)=>va(piel(m,n),-.08),h:cabeza,sv:.6,ln:0});
  const a=are[e>0?1:0],q=pos(a);for(const[y,r,l,c]of[[-.004,.0038,.0045,PLA],[-.012,.0026,.006,[236,238,250]],[-.026,.006,.0105,[60,70,92]],[-.04,.0034,.0055,PLA]])pon(oct([q[0]+e*.002,q[1]+y,q[2]],r,l,r*.8),{c,h:a,ln:r>.005?1:0,m:[0,1,.08]})}
 // =============== PELO ===============
 const wP=(ch,y1=.05)=>p=>{const y=(p[1]-cb[1])/Q;if(ch==null)return[[cabeza,1]];const c=pelo[ch],k=su((y1-y)/.07),j=su((c.a.position.y/Q-y-c.l/Q*.6)/.09);return[[cabeza,1-k],[c.a,k*(1-j)],[c.b,k*j]]};
 // casquete: raya al costado, borde en la frente y nuca
 {const n=22,fi=[[0,.166],[.45,.156],[.85,.135],[1.15,.108],[1.45,.09],[1.75,.05],[2.1,-.02],[PI,-.045]],Fi=[];for(let j=0;j<=7;j++)Fi.push(Array.from({length:n},(_,i)=>{const a=(i/n*2-1)*PI,ye=curva(fi,Math.abs(a))[0],t=j/7,y=.226-(.226-ye)*Math.pow(t,1.7),k=cl((y-.1)/.126),r=Math.sqrt(Math.max(0,1-k*k)),b=y<.1?1-.16*su((.1-y)/.15):1,c=Math.cos(a);return[(Math.sin(a)*.0785*r*b+.018*(1-r))*Q+cb[0],y*Q+cb[1],(c*(c>0?.107:.104)*r*b-.008)*Q+cb[2]]}));pon(sup(Fi,1,[cb[0],cb[1]+.08,cb[2]-.01]),{c:(m,n)=>va(peloC(m,n),-.25),h:cabeza,sv:.4,ln:0})}
 // mechones: puntos guía [x,y,z,ancho,grueso]; se rizan al bajar
 const mech=(G_,ch,o={})=>{const n=o.n||13,es=[];for(let i=0;i<=n;i++){const v=i/n*(G_.length-1),a=Math.min(G_.length-2,v|0),k=v-a,P=j=>G_[cl(j,0,G_.length-1)],q=[0,1,2,3,4].map(c=>{const p0=P(a-1)[c],p1=P(a)[c],p2=P(a+1)[c],p3=P(a+2)[c];return.5*((2*p1)+(-p0+p2)*k+(2*p0-5*p1+4*p2-p3)*k*k+(-p0+3*p1-3*p2+p3)*k*k*k)}),ba=su((.165-q[1])/.10),f=(o.f||0)+q[1]*(o.fr||48),A=(o.a||.021)*ba;const r=U([q[0],0,q[2]+.02]);es.push([(q[0]+Math.sin(f)*A*(o.s||1))*Q+cb[0],q[1]*Q+cb[1],(q[2]+Math.cos(f)*A*.6)*Q+cb[2],q[3]*Q*(1+.12*Math.cos(f)*ba),q[4]*Q])}
  pon(tub(es,o.k||5,s=>U([s[0],(s[1]-cb[1])>.15*Q?.12:0,s[2]+.012])),{c:(m,n)=>{const y=(m[1]-cb[1])/Q,b=Math.pow(cl(.5+.5*Math.sin((o.f||0)+y*(o.fr||48)+1)),3)*su((.16-y)/.05)+.75*gau(y-.185,0,.022,1);return va(m3(peloC(m,n),[84,64,76],cl(b*(n[2]*.5+n[1]*.4+Math.abs(n[0])*.25))*.8),0)},w:wP(ch),sv:.6,m:[-1,0,0],ln:o.ln})};
 // lado de la melena (cae sobre el hombro izquierdo de la vista)
 mech([[.034,.196,.078,.012,.01],[.004,.212,.092,.024,.015],[-.036,.194,.104,.03,.017],[-.063,.152,.096,.027,.017],[-.072,.11,.080,.026,.016],[-.082,.055,.070,.027,.016],[-.088,-.01,.070,.028,.017],[-.095,-.06,.082,.026,.016],[-.104,-.105,.086,.018,.011],[-.106,-.138,.088,.004,.004]],0,{f:.4,n:20,a:.021,fr:56});
 mech([[.026,.222,.02,.02,.012],[-.03,.234,.036,.03,.016],[-.069,.2,.046,.028,.016],[-.088,.145,.036,.026,.016],[-.093,.08,.034,.026,.016],[-.098,.01,.038,.027,.016],[-.102,-.06,.045,.026,.015],[-.1,-.12,.05,.015,.011],[-.096,-.155,.05,.003,.003]],0,{f:1.7,n:16,a:.023,fr:54});
 mech([[.02,.22,-.02,.022,.012],[-.045,.222,-.008,.03,.016],[-.084,.17,-.004,.03,.017],[-.097,.1,-.004,.03,.017],[-.104,.02,.0,.03,.017],[-.108,-.05,.006,.027,.015],[-.105,-.11,.01,.013,.01],[-.1,-.14,.01,.003,.003]],0,{f:2.6,n:12,a:.024});
 // lado recogido detrás de la oreja
 mech([[.03,.2,.074,.012,.01],[.055,.198,.078,.018,.012],[.073,.165,.07,.024,.014],[.083,.125,.038,.023,.014],[.086,.09,.006,.021,.014],[.09,.03,-.016,.024,.015],[.095,-.03,-.016,.024,.015],[.097,-.09,-.01,.015,.01],[.093,-.125,-.008,.003,.003]],1,{f:.9,n:13,a:.021});
 mech([[.03,.222,.01,.02,.012],[.062,.21,.008,.026,.015],[.085,.155,-.012,.026,.016],[.093,.09,-.032,.026,.016],[.099,.02,-.04,.028,.016],[.1,-.05,-.04,.024,.014],[.096,-.105,-.036,.004,.004]],1,{f:2.2,n:10});
 // atrás
 for(const[x,f,l]of[[-.075,.2,.17],[-.036,1.3,.2],[.004,2.4,.21],[.042,3.3,.19],[.078,4.1,.15]])mech([[x*.4+.01,.224,-.03,.024,.012],[x*.8,.2,-.08,.03,.015],[x*1.02,.13,-.108,.031,.017],[x*1.05,.05,-.105,.03,.017],[x*1.1,-.03,-.098,.03,.017],[x*1.08,-.03-l*.55,-.1,.024,.014],[x*1.02,-.03-l*.95,-.1,.004,.004]],2,{f,n:10,a:.0185})}

 // =============== TACO Y ACCESORIOS (huesos que se encogen a cero) ===============
 {const N=6,J=(z0,r0,z1,r1,c,o={})=>pon(tub([[0,0,z0,r0,r0],[0,0,z1,r1,r1]],N,[0,1,0]),{c:(m,n)=>va(c,n[1]*.25+az(-.05,.05)),h:R.taco,m:[0,.7,0],sv:.4,...o});
 J(0,.0055,.014,.006,[70,96,120],{ln:0});J(.014,.0066,.05,.007,[238,226,200]);J(.05,.007,.72,.0115,[30,24,30]);J(.76,.0125,1.02,.0142,[236,222,192]);J(1.05,.0148,1.40,.0168,[30,24,30]);for(const z of[.72,1.02,1.40])J(z,.0168,z+.03,.0176,ORO,{ln:0,m:[0,1,.12]});J(1.43,.0165,1.45,.013,[24,18,22])}
 const an8=(y,r,n=9)=>Array.from({length:n},(_,i)=>{const a=i/n*2*PI;return[Math.sin(a)*r,y,Math.cos(a)*r]});
 pon(sup([[-.072,.034],[-.067,.03],[-.062,.006],[-.02,.0042],[.03,.0045],[.042,.01],[.056,.038],[.078,.05],[.098,.052]].map(q=>an8(...q)),1),{c:(m,n)=>va(m[1]>.045&&m[1]<.08?[150,10,30]:[186,196,216],n[1]*.25+az(-.1,.1)),h:copa,m:[0,1,.12],sv:.3});
 pon(tapa(an8(.09,.0495),[0,0,0]),{c:(m,n,i)=>i%3==1?[232,60,70]:[176,14,34],h:copa,m:[0,1,.35],ln:0});pon(sup([an8(.099,.053),an8(.0905,.049)],1,null,1),{c:[232,238,250],h:copa,ln:0,m:[0,1,.2]});
 var_.forEach((v,i)=>{pon(mov(cj([0,(i-4)*.0012,.05],.009,.003,.1),pos(v)),{c:i%2?ORO:[26,18,24],h:v,ln:0,m:[0,1,0]});const F=[0,1].map(s=>[[-.0,.0],[0,0]]);const a=.115/2,o_=pos(v),p=(r,d,y)=>[Math.sin(d)*r+o_[0],(i-4)*.0012+y+o_[1],Math.cos(d)*r+o_[2]],q=[[.062,-.105],[.062,.105],[.168,.125],[.176,0],[.168,-.125]],A=q.map(z=>p(z[0],z[1],.0014)),B=q.map(z=>p(z[0],z[1],-.0014));pon([...tapa(A,[o_[0],o_[1]-1,o_[2]+.1]),...tapa(B,[o_[0],o_[1]+1,o_[2]+.1]),...sup([A,B],1)],{c:(m,n)=>{const r=Math.hypot(m[0]-o_[0],m[2]-o_[2]);return r>.14?[24,14,20]:va(i%2?[190,16,36]:[140,8,26],az(-.1,.1))},h:v,m:[0,.8,.05],sv:0,ln:0})});
 const ob=pos(boq);pon(mov(tub([[0,0,-.03,.0036,.0036],[0,0,.1,.0042,.0042]],5,[0,1,0]),ob),{c:[24,18,24],h:boq,m:[0,1,0]});pon(mov(tub([[0,0,.1,.0052,.0052],[0,0,.112,.0052,.0052]],6,[0,1,0]),ob),{c:ORO,h:boq,ln:0,m:[0,1,.1]});pon(mov(tub([[0,0,.112,.0042,.0042],[0,0,.162,.0042,.0042]],6,[0,1,0]),ob),{c:[236,230,218],h:boq});pon(mov(tub([[0,0,.162,.0046,.0046],[0,0,.171,.003,.003]],6,[0,1,0]),ob),{c:[255,110,40],h:boq,ln:0,m:[0,0,2]});
 const bille=(o,x,a,y)=>{const c=Math.cos(a),s=Math.sin(a),o_=pos(o),r=p=>[p[0]*c+p[2]*s+x+o_[0],p[1]+y+o_[1],p[2]*c-p[0]*s+.075+o_[2]];pon(cj([0,0,0],.062,.0016,.135).map(t=>t.map(r)),{c:(m,n)=>va([124,160,104],az(-.08,.08)),h:o,ln:1,sv:0,m:[0,0,.12]});pon(cj([0,0,0],.03,.0024,.04).map(t=>t.map(r)),{c:[198,214,164],h:o,ln:0,sv:0,m:[0,0,.12]})};
 for(let i=0;i<5;i++)bille(bil,(i-2)*.008,(i-2)*.13,i*.0024-.004);bille(bis,0,0,0);

 // ---------- mallas ----------
 raiz.updateMatrixWorld(true);const esq=new T.Skeleton(HU,HU.map(o=>o.matrixWorld.clone().invert())),un={uOj:{value:new T.Vector4()},uBo:{value:new T.Vector4()},uCe:{value:new T.Vector4()}};
 const malla=(D_,mat)=>{const q=new T.BufferGeometry(),f=(k,a,c,X_=Float32Array)=>a.length&&q.setAttribute(k,new T.BufferAttribute(new X_(a),c));f('position',D_.p,3);f('normal',D_.n,3);f('color',D_.c,3);f('aM',D_.m,3);f('skinIndex',D_.i,4,Uint16Array);f('skinWeight',D_.w,4);const o=new T.SkinnedMesh(q,mat);o.frustumCulled=false;raiz.add(o);o.bind(esq,new T.Matrix4());return o};
 const mate=(o,rim,cara)=>{const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.62,metalness:0,envMapIntensity:.4,...o});m.onBeforeCompile=q=>{if(cara)Object.assign(q.uniforms,un);const cb=cabeza.userData.b;
   q.vertexShader='attribute vec3 aM;varying vec3 vM;'+(cara?'varying vec3 vP;':'')+'\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvM=aM;'+(cara?`vP=(position-vec3(0.,${cb.toFixed(4)},0.))*${(1000/Q).toFixed(3)};vP.y=81.+(vP.y-81.)/.92;`:''));
   q.fragmentShader='varying vec3 vM;\n'+(cara?CARA:'')+q.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>'+(cara?'\ndiffuseColor.rgb*=pow(pinta(vP.xy),vec3(2.2));':'')).replace('#include <aomap_fragment>','#include <aomap_fragment>\nreflectedLight.directSpecular*=mix(vec3(.35),vec3(.5,.16,.17),vM.y);reflectedLight.indirectSpecular*=.5;').replace('#include <output_fragment>',LUZ.replace('RIM',rim))};return m};
 cabeza.userData.b=pos(cabeza)[1];
 const linea=()=>{const m=new T.MeshBasicMaterial({color:'#050206',side:T.BackSide});m.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nfloat ln_=length(transformedNormal);mvPosition.xyz-=transformedNormal/max(ln_,1e-6)*smoothstep(.02,.4,ln_)*.0046*(.5+.24*-mvPosition.z);gl_Position=projectionMatrix*mvPosition;')};return m};
 const cu=malla(L.cu,mate({},'1.')),ca=malla(L.ca,mate({roughness:.7},'.55',1));cu.castShadow=cu.receiveShadow=true;ca.castShadow=true;const lm=linea();malla(O.cu,lm);malla(O.ca,lm);
 ca.onBeforeRender=(r,s,c)=>{if(c.isPerspectiveCamera){const e=c.matrixWorld.elements;K.cam[0]=e[12];K.cam[1]=e[13];K.cam[2]=e[14];K.hc=1}};

 // =============== FALDA ===============
 const NC=37,FA=[[1.075,0,0,0],[1.02,0,0,0],[.955,0,0,0],[.885,.118,.187,.143],[.81,.115,.18,.136],[.70,.107,.163,.124],[.585,.1,.145,.117],[.46,.106,.146,.13],[.345,.124,.162,.165],[.235,.15,.19,.225],[.135,.185,.228,.315],[.055,.225,.272,.43],[.012,.262,.312,.56]].map(q=>({y:q[0],r:q.slice(1)})),NR=FA.length;
 FA.slice(0,3).forEach(f=>{f.t=f.y-y0});
 const idx=[],col=[],aM=[];for(let j=0;j<NR-1;j++)for(let i=0;i<NC-1;i++){const a=j*NC+i,b=a+1,c=a+NC,d=c+1,q=(i+j)%2?[[a,c,d],[a,d,b]]:[[a,c,b],[b,c,d]];q.forEach((t,z)=>{idx.push(...t);const pl=[.35,-.2,-.35,.15][i%4]*cl((j-4)/4),l=cl(.46+pl+az(-.15,.15)+(j<6?.1:0)+(j<5?.1*[1,-1][(i>>1)%2]:0)),k=l>.74?m3([160,12,28],[196,34,46],az()):m3([44,1,9],[136,7,22],l/.74);for(let w=0;w<3;w++){col.push(...k.map(q=>li(q*(j>9?.62:j>8?.8:1))));aM.push(0,1,0)}})}
 const fg=new T.BufferGeometry(),fl=new T.BufferGeometry(),pa=new Float32Array(idx.length*3),pl=new Float32Array(idx.length*3),at=new T.BufferAttribute(pa,3),al=new T.BufferAttribute(pl,3);at.usage=al.usage=T.DynamicDrawUsage;fg.setAttribute('position',at);fg.setAttribute('normal',new T.BufferAttribute(new Float32Array(pa.length).fill(.577),3));fg.setAttribute('color',new T.BufferAttribute(new Float32Array(col),3));fg.setAttribute('aM',new T.BufferAttribute(new Float32Array(aM),3));fl.setAttribute('position',al);
 const mf=mate({flatShading:true,side:T.DoubleSide,roughness:.5},'.32');{const f=mf.onBeforeCompile;mf.onBeforeCompile=q=>{f(q);q.fragmentShader=q.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nif(!gl_FrontFacing)diffuseColor.rgb*=vec3(.32,.26,.34);')}}
 const fm=new T.Mesh(fg,mf),fc=new T.Mesh(fl,new T.MeshBasicMaterial({color:'#050206',side:T.BackSide}));fm.frustumCulled=fc.frustumCulled=false;fm.castShadow=fm.receiveShadow=true;raiz.add(fm,fc);
 // =============== HUMO Y CHISPAS ===============
 const NH=16,hm=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({transparent:true,opacity:.3,depthWrite:false}),NH);hm.frustumCulled=false;const cc=new T.Color();for(let i=0;i<NH;i++)hm.setColorAt(i,cc.set('#cbb8d8'));raiz.add(hm);hm.visible=false;
 K={R,T,un,pelo,are,pen,copa,abn,var_,boq,bil,bis,cam:[0,1,3],hc:0,FA,NC,NR,idx,pa,pl,at,al,tor,vx:new Float32Array(NC*NR*3),no:new Float32Array(NC*NR*3),filas:FA.map(()=>({x:0,z:0,vx:0,vz:0,a:0,va:0})),fl:0,E:null,pr:{copa:0,abn:0,boq:0,bil:0,bis:0,taco:1},prK:{copa:0,abn:0,boq:0,bil:0,bis:0,taco:1},c:{sI:.4,sD:.6,op:0,pa:.15,ce0:0,ce1:.3,an:0,es:0,ru:0,gui:0},ck:{sI:.4,sD:.6,op:0,pa:.15,ce0:0,ce1:.3,an:0,es:0,ru:0,gui:0},ch:pelo.map(()=>({x:0,z:0,vx:0,vz:0,x2:0,z2:0,v2x:0,v2z:0})),pu:Array.from({length:NH},()=>({v:0,p:[0,0,0],d:[0,0,0],t:0,s:0,m:1})),pi:0,hm,cc,ob:new T.Object3D(),v:[0,1,2,3,4,5,6,7].map(()=>new T.Vector3()),q:new T.Quaternion(),q2:new T.Quaternion(),m:new T.Matrix4(),pe:[0,0,0],par:2,pz:0,gz:[0,0],lu:0}}

// ---------- ayudas de pose ----------
const rot=(r,v)=>{let[x,y,z]=v,c=Math.cos(r[2]),s=Math.sin(r[2]);[x,y]=[x*c-y*s,x*s+y*c];c=Math.cos(r[0]);s=Math.sin(r[0]);[y,z]=[y*c-z*s,y*s+z*c];c=Math.cos(r[1]);s=Math.sin(r[1]);return[x*c+z*s,y,z*c-x*s]};
const agarra=(p,r)=>{const o=rot(r,[0,-.035,.06]);return[p[0]-o[0],p[1]-o[1],p[2]-o[2]]}; // muñeca que deja el puño en p
const cinco=c=>Array.isArray(c)?c:[c,c,c,c,c];
const man=(P,i,p,r,c,co,w,b=1)=>{const m=P.mano[i],v=4*w*(1-w)*.05*b;m.p=[mz(m.p[0],p[0],w)+(i?v:-v),mz(m.p[1],p[1],w),mz(m.p[2],p[2],w)+v];m.r=m.r.map((a,j)=>a+ang(r[j]-a)*w);m.cierre=m3(cinco(m.cierre),cinco(c),w);m.codo=m3(m.codo,co,w)};
const gesta=(o,w)=>{for(const n in o)K.c[n]=mz(K.c[n],o[n],w)};
const una=(E,n,f)=>{const q=E.gesto;if(q&&!(q.h||(q.h={}))[n]){q.h[n]=1;f()}};
const pie=(E,i,a,w)=>{const f=E.vi.f[i];for(let j=0;j<5;j++)f[j]=mz(f[j],a[j],w)};
const CADERA=[[-.166,1.09,.006],[.22,.95,1.36],[.34,.26,.18,.12,.1],[-1,-.12,-.42]];
const bocanada=(p,d,t,s,c)=>{const K_=K,o=K_.pu[K_.pi];o.v=o.t=t;o.p=p;o.d=d;o.s=s;o.m=c?1:0;K_.hm.setColorAt(K_.pi,K_.cc.set(c||'#cdbfd8'));K_.hm.instanceColor.needsUpdate=true;K_.pi=(K_.pi+1)%K_.pu.length};
const chispas=()=>{const m=K.R.brazos[0].dedos[3].b;K.v[7].setFromMatrixPosition(m.matrixWorld);K.R.raiz.worldToLocal(K.v[7]);const v=K.v[7];for(let i=0;i<7;i++){const a=i/7*2*PI;bocanada([v.x,v.y+.03,v.z],[Math.sin(a)*.75,Math.cos(a)*.75,.1],.32,.013,'#ffd070')}};
const ANI={coqueta:{sI:.38,sD:1.2,pa:.36,ce0:.2,ce1:1.05,an:0,ru:.25},contenta:{sI:.9,sD:.95,pa:.1,ce0:.4,ce1:.45,an:0,ru:.7},ofendida:{sI:-.6,sD:-.45,pa:.3,ce0:-.15,ce1:.05,an:1,ru:0}};

// ---------- cierre de cada pose: un gesto que corta a otro sale desde donde estaba; pies al piso ----------
const pule=(P,E,src)=>{const q=E.vi,dt=q.dt,A=P.mano[0],B=P.mano[1];A.cierre=cinco(A.cierre).slice();B.cierre=cinco(B.cierre).slice();
 const C=[A.r,B.r,A.p,B.p,P.cabeza,P.torso,P.cuello,P.cad,P.cadR,q.f[0],q.f[1]],S=[A.cierre,B.cierre,A.codo,B.codo];
 if(!q.o){q.o=C.map(c=>c.slice());q.d=C.map(c=>c.map(()=>0));q.s=S.map(c=>c.slice());q.k=1;q.src=src}
 if(q.src!==src){q.src=src;q.k=0;C.forEach((c,i)=>c.forEach((v,j)=>{let x=q.o[i][j]-v;if(i<2||i>8&&j==3)x=ang(x);q.d[i][j]=x}))}
 q.k=Math.min(1,q.k+dt/.38);const f=1-su(q.k);C.forEach((c,i)=>{for(let j=0;j<c.length;j++){c[j]+=q.d[i][j]*f;q.o[i][j]=c[j]}});
 S.forEach((c,i)=>{const m=(i<2?12:9)*dt;for(let j=0;j<c.length;j++)c[j]=q.s[i][j]+=cl(c[j]-q.s[i][j],-m,m)});
 if(q.sp!=null)E.yaw=q.yb+q.sp;const a=q.ref,c=Math.cos(a),s=Math.sin(a);K.R.piernas.forEach((p,i)=>{const f=q.f[i];p.p=[E.x+f[0]*c+f[1]*s,E.z-f[0]*s+f[1]*c];p.y=Math.max(0,f[2]);p.yaw=a+f[3]-p.e*.12;p.al=f[4]})};
const activo=(E,dt)=>{const g=E.gesto;return g&&(g.t+dt)/g.dur<1};

// ---------- baile ----------
const DANZA={rumba:1,abanicos:1,tango:1,cabaret:1,baila:1,giro:1,pasoIzq:1,pasoDer:1,final:1};
const marco=(P,E,w)=>{K.pr.taco=0;man(P,0,[-.47,1.42,.2],[-.12,-.85,.25],[.35,.28,.2,.12,.1],[-.5,-.85,-.25],w,0);man(P,1,[.17,1.37,.4],[.1,-.15,-.15],[.18,.22,.28,.34,.15],[.95,-.25,.05],w,0);P.torso=[-.07,0,0];P.cad=[0,-.035,0];P.cadR=[0,0,0];P.cuello=[-.04,0,0];P.cabeza=[-.02,.05,-.07];pie(E,0,[-.075,-.05,0,-.15,0],1);pie(E,1,[.085,.07,0,.2,0],1);gesta({sI:.55,sD:.8,pa:.3,ce0:.15,ce1:.35,an:0},w)};
const gira=(E,sp)=>{const q=E.vi;if(q.yb==null)q.yb=E.yaw;q.sp=sp;q.ref=q.yb};
const paso=d=>(P,k,w,E)=>{gira(E,0);marco(P,E,1);const a=pul(k,0,.1,.08,.26),s=en(k,.06,.44),v=en(k,.7,1),x=d*(-.025*a+.19*s-.1*v),i=d<0?0:1,o=1-i,le=en(k,.04,.4),ar=en(k,.36,.72);
 P.cad[0]=x;P.cad[1]=-.045-.05*Math.sin(cl((k-.05)/.6)*PI);P.cadR[2]=d*.13*pul(k,.1,.42,.55,.95);P.cadR[1]=d*.22*pul(k,.1,.4,.6,1);P.torso[2]=-d*.17*pul(k,.12,.45,.6,1);P.torso[1]=-d*.3*pul(k,.08,.35,.6,1);
 const f=E.vi.f;f[i][0]+=d*(.25*le-.13*v);f[i][2]=.05*Math.sin(PI*le)*(le<1);f[i][4]=.3*Math.sin(PI*le);f[o][0]+=d*(.17*ar-.05*v);f[o][1]+=.05*Math.sin(PI*ar);f[o][4]=.42*pul(k,.1,.4,.6,.9);
 P.mano[0].p[0]+=x*.8;P.mano[1].p[0]+=x*.8;P.mano[0].p[1]+=-d*.07*pul(k,.1,.45,.6,1);P.mira=k>.12&&k<.55?[E.x+Math.sin(E.yaw+d*1.1)*3,.9,E.z+Math.cos(E.yaw+d*1.1)*3]:K.cam;P.cabeza[1]+=d*.35*pul(k,.08,.2,.5,.65)};
// un pie que pivota por pasos mientras el cuerpo da la vuelta
const pivote=(E,u,n,al)=>{for(let i=0;i<2;i++){const e=i?1:-1,z=n*u+i*.5,b=Math.floor(z),t=cl((z-b)*1.5),a=2*PI*((b+su(t))/n-i*.5/n),x=e*.07,y=i?.05:-.045;pie(E,i,[x*Math.cos(a)+y*Math.sin(a),y*Math.cos(a)-x*Math.sin(a),.04*Math.sin(PI*t),a+e*.14,al+.25*Math.sin(PI*t)],1)}};

// ---------- números de cabaret: 8 s a 84 por minuto (11.2 tiempos) ----------
// Cada canal lleva sus claves [tiempo, cuánto tarda en llegar, valor]; entre claves se sostiene. Brazos escritos para la mano izquierda; la otra es su espejo.
const BR={cad:[[-.166,1.09,.006],...CADERA.slice(1)],arr:[[-.13,1.85,.1],[-1.5,.3,1],[.5,.35,.2,.08,.1],[-1,.15,-.1]],alt:[[-.42,1.76,.1],[-1.15,-.5,.1],[.3,.2,.1,0,0],[-.8,.2,-.4]],lad:[[-.54,1.38,.14],[-.15,-1,.35],[.28,.2,.1,.02,.05],[-.6,-.6,-.5]],baj:[[-.43,1.06,.14],[.35,-.95,.3],[.28,.2,.1,.02,.05],[-.6,-.5,-.6]],cru:[[-.03,1.2,.3],[-.1,1.3,1.3],[.2,.18,.15,.12,.2],[-1,-.25,.1]],
 pel:[[-.225,1.5,.17],[-1.15,.7,.9],[.55,.48,.4,.32,.4],[-.95,-.35,-.25]],pe2:[[-.38,1.52,-.02],[-.75,-.7,.2],[.15,.12,.08,.05,.1],[-.95,-.35,-.25]],be1:[[-.105,1.362,.235],[-.85,.72,.8],[.3,.24,.18,.14,.2],[-.85,-.75,-.05]],be2:[[-.2,1.36,.43],[-.3,.12,PI-.3],[.1,.06,.03,.02,.1],[-.85,-.75,-.05]],
 bas:[[-.335,1.09,.16],[-.05,-.1,PI/2-.05],[.95,.92,.88,.8,.8],[-.75,-.35,-.6]],bal:[[-.47,1.2,.15],[-.1,-.2,PI/2-.2],[.95,.92,.88,.8,.8],[-.7,-.5,-.5]],par:[[-.05,1.18,.27],[-.05,-.1,PI/2],[.95,.92,.88,.8,.8],[-.9,-.5,-.1]],pa0:[[-.02,1.42,.27],[-.05,.1,PI/2],[.95,.92,.88,.8,.8],[-.9,-.5,0]],gir:[[-.42,1.62,.24],[-.1,-.1,PI/2],[.7,.68,.66,.6,.6],[-.7,-.75,-.25]],
 fce:[[-.15,1.27,.27],[-1,.35,.3],[.85,.85,.85,.85,.7],[-.85,-.7,-.05]],fla:[[-.5,1.45,.17],[-.55,-1.2,1.3],[.85,.85,.85,.85,.7],[-.6,-.6,-.4]],fba:[[-.44,1.12,.2],[-.1,-1.15,1.35],[.85,.85,.85,.85,.7],[-.6,-.6,-.5]],fcu:[[-.03,1.395,.26],[-1.4,0,0],[.85,.85,.85,.85,.7],[-.85,-.7,-.05]],fas:[[-.03,1.33,.265],[-1.4,0,0],[.85,.85,.85,.85,.7],[-.85,-.7,-.05]],far:[[-.2,1.84,.1],[-1.35,-.15,.15],[.85,.85,.85,.85,.7],[-1,.15,-.1]],fde:[[.13,1.34,.31],[-1.05,.55,-.3],[.85,.85,.85,.85,.7],[-.9,-.6,.05]],fme:[[-.22,1.43,.27],[-1.2,-.2,.2],[.85,.85,.85,.85,.7],[-.85,-.7,-.1]]};
const espejo=a=>[[-a[0][0],a[0][1],a[0][2]],[a[1][0],-a[1][1],-a[1][2]],[a[2][3],a[2][2],a[2][1],a[2][0],a[2][4]],[-a[3][0],a[3][1],a[3][2]]];
const golpe=x=>{x=cl(x)-1;return 1+1.9*x*x*x+.9*x*x},ATR={c:0,h:-.05,t:.07,n:.07,a0:.13,a1:.2,f0:0,f1:0,q:.13,ab:0};
const numero=(cu,ea)=>{const C={};for(const[b,d,o]of cu)for(const n in o){let v=o[n];if(typeof v=='string'){v=BR[v];if(n=='a1')v=espejo(v);v=v.flat()}const l=C[n]||(C[n]=[]),u=l[l.length-1],e=b+(ATR[n]||0);l.push({a:u?Math.max(u.e,e-d):-9,e,v})}
 const S={};for(const n in C)S[n]=C[n][0].v.slice();return b=>{for(const n in C){const l=C[n],o=S[n];let i=l.length-1;while(i>0&&b<=l[i].a)i--;const y=l[i],x=i?l[i-1].v:y.v,t=i?cl((b-y.a)/Math.max(.01,y.e-y.a)):1,z=ea(t),ar=Math.sin(PI*t);for(let j=0;j<o.length;j++)o[j]=x[j]+(y.v[j]-x[j])*z;
   if(i&&n[0]=='a'&&n!='ab')o[0]+=(n=='a0'?-.13:.13)*ar*Math.min(1,Math.abs(y.v[1]-x[1])*1.6),o[2]+=.07*ar*Math.min(1,Math.hypot(y.v[0]-x[0],y.v[1]-x[1])*2);if(i&&n[0]=='f')o[2]+=ar*Math.min(.055,.35*Math.hypot(y.v[0]-x[0],y.v[1]-x[1]))}return S}};
// f(P,b,E,S) agrega caderas, giros y miradas sobre las claves
const show=(cu,ea,f,o={})=>{let N;return(P,k,w,E)=>{const q=E.vi,b=k*11.2;P.mira=K.cam;
 if(E.quieto){const s=Math.sin(b*PI/4);P.cad[0]+=.018*s*w;P.cadR[2]+=.035*s*w;P.torso[2]-=.045*s*w;P.cabeza[2]+=.04*s*w;q.ref=E.yaw;return}
 if(q.gd!==E.gesto){q.gd=E.gesto;q.yb=E.yaw;q.fy=ang(Math.atan2(E.cam[0],E.cam[1])-q.yb)}
 const S=(N||(N=numero(cu,ea)))(b),fy=q.fy*su(b/1.1);P.cad=S.c.slice();P.cadR=[0,0,0];P.torso=S.t?S.t.slice():[-.04,0,0];P.cuello=S.n?S.n.slice():[-.02,0,0];P.cabeza=S.h?S.h.slice():[.03,0,0];pie(E,0,S.f0,1);pie(E,1,S.f1,1);
 for(let i=0;i<2;i++){const a=S[i?'a1':'a0'],m=P.mano[i];m.p=[a[0],a[1],a[2]];m.r=[a[3],a[4],a[5]];m.cierre=a.slice(6,11);m.codo=[a[11],a[12],a[13]]}
 K.pr.taco=o.taco?1:0;if(S.q)K.tq=S.q;q.gi=0;gesta({sI:.45,sD:1.1,pa:.3,ce0:.2,ce1:.75,an:0,ru:.4},1);f(P,b,E,S);
 for(let i=0;i<2;i++)P.mano[i].p[0]+=P.cad[0]*.9;q.ref=q.yb+fy;q.sp=fy+q.gi;P.cad[1]=Math.min(P.cad[1],-.02)}};
// cadera hacia el lado x: sube la del peso; el torso compensa
const cade=(P,x,g)=>{P.cad[0]+=x;P.cadR[2]+=x*2;P.torso[2]-=x*2.3;P.cabeza[2]+=x*.7;P.cadR[1]+=g;P.torso[1]-=g*1.7};
const vuelta=(P,E,b,b0,b1)=>{if(b<b0-.3)return 0;const u=su((b-b0)/(b1-b0)),w=pul(b,b0-.3,b0+.1,b1-.1,b1+.35);E.vi.gi=2*PI*u;if(w>0){const f=E.vi.f.map(a=>a.slice());pivote(E,u,4,.14);for(let i=0;i<2;i++)for(let j=0;j<5;j++){let d=E.vi.f[i][j]-f[i][j];if(j==3)d=ang(d);E.vi.f[i][j]=f[i][j]+d*w}P.cad[0]*=1-w;P.cad[1]+=.025*w;P.cadR[2]*=1-w*.6;P.torso[2]*=1-w*.6}return w};
const F0=[-.085,-.02,0,-.2,0],F1=[.1,.07,0,.25,0],CEN=[0,-.04,0];

const gestos={
 rumba:show([[0,1,{c:CEN,a0:'cad',a1:'lad',f0:F0,f1:F1,h:[.05,0,0]}],
  [1.1,1,{c:[-.11,-.05,0],f0:[-.25,-.01,0,-.3,0],a0:'lad',a1:'arr'}],[2.1,.8,{f1:[-.03,.1,0,.2,.3],a0:'baj'}],
  [3.1,1,{c:[.11,-.05,0],f1:[.25,.03,0,.35,0],a0:'arr',a1:'lad'}],[4.1,.8,{f0:[.02,.08,0,-.2,.3],a1:'baj'}],
  [5.1,.8,{c:CEN,f0:F0,f1:F1,a0:'alt',a1:'alt'}],[5.8,.6,{a0:'arr',a1:'lad'}],[7.5,.8,{a0:'alt',a1:'lad'}],
  [8.4,.9,{c:[.07,-.05,0],a0:'lad',a1:'alt',f0:[-.17,.06,0,-.35,.3]}],[9.4,.9,{c:[-.03,-.04,0],a0:'cad',a1:'arr',f0:F0,f1:[.14,.13,0,.35,.3]}],[10.3,.9,{a1:'baj',h:[.12,0,-.06]}]],su,
 (P,b,E)=>{const e=su(b/1)*(1-.65*en(b,9.8,10.6)),t=vuelta(P,E,b,5.5,7.2),a=e*(1-t*.8),c=PI*b;cade(P,-.052*Math.cos(c)*a,.2*Math.sin(c)*a);P.cad[2]=.018*Math.sin(2*c)*a;for(let i=0;i<2;i++){const m=P.mano[i],z=c-.8-i*PI*.5;m.p[0]+=.035*Math.cos(z)*e*(b<9.2||i);m.p[1]+=.035*Math.sin(z)*e*(b<9.2||i);m.r[0]+=.22*Math.sin(z-.9)*e*(b<9.2||i)}K.c.pa=.36}),
 abanicos:show([[0,.5,{c:CEN,a0:'fce',a1:'cad',f0:F0,f1:F1,h:[.05,0,0],ab:[0]}],
  [1,.7,{c:[-.06,-.05,0],a0:'fla',h:[-.04,-.25,-.08]}],[1.05,.3,{ab:[1]}],[2.3,1,{c:[.07,-.05,0],a0:'fde',h:[0,.2,.08],f0:[-.12,.05,0,-.3,.3]}],[3.2,.7,{c:CEN,a0:'fcu',h:[.16,0,0],f0:F0}],
  [4,.5,{a0:'fas',h:[.1,-.12,-.1]}],[4.9,.4,{h:[.1,.12,.1],c:[.04,-.045,0]}],[5.9,.8,{c:[-.05,-.04,0],a0:'far',a1:'lad',h:[-.04,0,-.05]}],[6.7,.5,{c:CEN,a1:'cad'}],
  [8.7,.8,{c:[-.07,-.055,0],a0:'fba',a1:'arr',h:[0,-.15,.05]}],[9.5,.7,{c:[.04,-.04,0],a0:'fas',a1:'cad',h:[.1,0,0]}],[10.1,.3,{a0:'fme',h:[.06,.1,-.2],f1:[.14,.13,0,.35,.3]}],[10.12,.14,{ab:[0]}]],su,
 (P,b,E,S)=>{K.pr.abn=b<11;K.ab=S.ab[0];const t=vuelta(P,E,b,6.7,8.3),c=PI*b,e=(1-t)*(1-en(b,9.6,10));cade(P,-.032*Math.cos(c)*e,.1*Math.sin(c)*e);const v=Math.sin(b*PI*4)*(pul(b,3.7,4,9.6,9.9)*(1-pul(b,5.2,5.7,8.8,9.2))+1.3*pul(b,5.6,5.9,8.2,8.6));P.mano[0].r[1]+=.2*v;if(b>5.6&&b<8.6)P.mano[0].p[0]+=.07*Math.sin(b*PI*2)*pul(b,5.6,6,8.2,8.6);K.vi=Math.max(0,v)*.5;const o=pul(b,3.6,3.9,5.1,5.5);K.c.ce0+=.6*o;K.c.pa=.32-.12*o;K.c.gui=1.02*pul(b,10.05,10.25,10.8,11)}),
 tango:show([[0,.4,{c:CEN,a0:'cad',a1:'bas',f0:F0,f1:F1,h:[-.04,-.65,0],t:[-.05,0,0],q:[0,.05,1,-.03]}],[1,.28,{h:[-.05,.68,0],t:[-.05,-.15,0]}],[1.9,.25,{h:[.06,0,0],t:[-.05,.1,0],f0:[-.06,.1,0,-.2,.3]}],
  [3.7,1.5,{c:[-.17,-.125,0],f0:[-.42,.06,0,-.6,0],a0:'lad',a1:'bal',q:[1,-.03,1,0],t:[-.06,.2,.12]}],[3.2,.4,{h:[-.05,-.7,.05]}],[4.2,.25,{h:[.04,0,.08]}],
  [5,.5,{c:CEN,f0:F0,f1:F1,a0:'pa0',a1:'par',t:[-.05,0,0],h:[0,-.6,0],q:[1,0,1,0]}],[5.7,.22,{h:[0,.6,0]}],[6.3,.22,{h:[.05,0,-.05]}],
  [7.6,1.2,{c:[.16,-.12,0],f1:[.42,.08,0,.6,0],a0:'lad',a1:'bal',t:[-.05,-.2,-.12],q:[1,-.14,.99,0]}],[7.2,.4,{h:[-.04,.68,0]}],
  [8.5,.5,{c:[0,-.05,.05],f1:[.12,.16,0,.35,.3],a0:'alt',t:[-.36,.12,0],n:[-.12,0,0],h:[-.2,-.2,.1]}],[9.9,.35,{c:CEN,f1:F1,a0:'cad',a1:'bas',t:[-.04,0,0],n:[-.02,0,0],h:[.1,0,-.06],q:[0,.05,1,-.03]}],[8.4,.1,{n:[-.12,0,0]}]].sort((a,b)=>a[0]-b[0]),golpe,
 (P,b,E,S)=>{const h=Math.abs(S.h[1]);P.mira=h>.3?null:K.cam;P.cuello[1]=S.h[1]*.3;const x=P.cad[0];P.cadR[2]+=x*.7;P.cadR[1]=-P.torso[1]*.6;const g=pul(b,10.2,10.4,10.4,10.6);P.cad[1]-=.015*g;E.vi.f[1][2]+=.05*g;K.c.sI=.0;K.c.sD=.6;K.c.an=.45;K.c.pa=.34+.4*pul(b,8.2,8.7,9.3,9.6);K.c.ru=0},{taco:1}),
 cabaret:show([[0,.4,{c:CEN,a0:'cad',a1:'bas',f0:F0,f1:F1,h:[.04,0,0],q:[0,.05,1,-.03,-1]}],[.7,.4,{a0:'lad',a1:'bal',c:[-.05,-.05,0],h:[.02,0,-.1],q:[1,-.1,.99,0,-1]}],[1.8,.35,{c:[.06,-.05,0],h:[.02,0,.1]}],
  [3,.5,{c:CEN,a0:'pel',h:[.08,.2,.13]}],[3.8,.4,{a0:'pe2',h:[-.12,-.2,-.15]}],[4.7,.6,{a0:'cad',a1:'gir',h:[-.03,0,0],q:[1,0,1,0,.72]}],
  [7.2,.5,{a0:'alt',a1:'bal',h:[.03,0,0],q:[1,-.1,.99,0,-1]}],[7.6,.35,{c:[-.06,-.03,0],f1:[.1,-.17,.24,.2,1]}],[8.1,.35,{c:CEN,f1:F1}],[8.5,.35,{c:[.06,-.03,0],f0:[-.1,-.2,.24,-.2,1]}],[9,.35,{c:CEN,f0:F0,a0:'be1',h:[.08,0,.08]}],
  [9.7,.4,{a0:'be2',h:[.03,0,-.1]}],[10.4,.35,{c:[-.06,-.045,0],a0:'alt',f1:[.2,.15,0,.45,.3],h:[-.06,.05,.1],t:[-.12,0,.05]}],[0,.1,{t:[-.04,0,0]}]].sort((a,b)=>a[0]-b[0]),golpe,
 (P,b,E,S)=>{const z=pul(b,.6,.9,2.5,2.8)*Math.sin(b*PI*4);P.torso[1]+=.2*z;P.cadR[1]-=.1*z;P.torso[2]+=.035*Math.sin(b*PI*2)*pul(b,.6,.9,2.5,2.8);const x=P.cad[0];P.cadR[2]+=x*1.7;P.torso[2]-=x*1.9;K.tos=pul(b,3.4,3.75,4.6,5.1);
  const f=4*PI*su((b-4.75)/2.2);if(b>4.7&&b<7){S.q[1]=Math.sin(f);S.q[2]=Math.cos(f);S.q[3]=0;P.mano[1].r[2]-=.45*Math.sin(f);P.cad[1]+=.01*Math.sin(b*PI*2);cade(P,.03*Math.sin(b*PI),0)}
  const p=pul(b,8.9,9.1,9.4,9.6);K.c.es=p;K.c.sD-=.6*p;K.c.sI+=.3*en(b,9.7,10);K.c.ru=.6;if(b>9.5)una(E,'b',()=>{for(let i=0;i<4;i++)bocanada([-.12+i*.02,1.44+i*.015,.5],[(i-1.5)*.09,.13+i*.02,.42],.9,.017-.002*i,'#e8304c')})},{taco:1}),
 saluda(P,k,w,E){const s=Math.sin(k*PI*5),an=pul(k,0,.08,.1,.22);man(P,0,[-.34+s*.025,1.5+an*-.06,.2],[-1.42,s*.12,s*-.36],[0,1,2,3,4].map(j=>.12+.14*Math.max(0,Math.sin(k*PI*5-j*.5-.6))),[-.85,-.65,-.1],w);P.cabeza[2]-=.15*w;P.torso[2]+=.05*w;P.cad[0]+=.02*w;P.mira=K.cam;gesta({sI:.7,sD:.9,ce0:.35,ce1:.55,pa:.12,ru:.5},w)},
 llama(P,k,w,E){const d=.5-.5*Math.cos(k*PI*6);man(P,0,[-.17,1.35+d*.02,.35-d*.03],[-1.05-d*.12,.15,PI-.25],[1.05,1,.92,.08+d*1.1,.75],[-.75,-.8,0],w);P.torso[0]+=.1*w;P.torso[1]+=.12*w;P.cabeza[0]+=.1*w;P.cabeza[2]+=.13*w;P.mira=K.cam;gesta({sI:.2,sD:1,ce0:-.1,ce1:1,pa:.32,ru:.4},w)},
 brinda(P,k,w,E){K.pr.copa=k>.05&&k<.93;const a=pul(k,.12,.32,.5,.62),b=pul(k,.56,.68,.8,.92),n=pul(k,.34,.4,.42,.5),r=[0,.5,PI/2],p=m3(m3([-.13,1.25,.33],[-.2,1.5,.4],a),[-.012,1.422,.2],b);p[1]-=n*.03;man(P,0,agarra(p,r),r,[.55,.62,.72,.8,.6],[-.9,-.5,0],w);K.ti=.62*b;P.torso[0]+=.06*a-.08*b;P.cabeza[0]+=.1*n-.16*b;P.cabeza[2]+=.08*a;P.mira=K.cam;gesta({sI:.45,sD:.9,ce0:.2,ce1:.6,pa:.2+.6*b,es:b*.6},w)},
 ofrece(P,k,w,E){K.pr.copa=k>.04&&k<.95;const a=en(k,.05,.24)*(1-en(k,.84,1)),r=[-.04,.12,PI/2],p=m3([-.12,1.24,.28],[-.03,1.3,.53],a);p[1]+=Math.sin(k*9)*.004;man(P,0,agarra(p,r),r,[.5,.58,.7,.8,.6],[-.8,-.65,-.1],w);P.cad[2]+=.03*a;P.torso[0]+=.17*a;P.torso[1]+=.2*a;P.cabeza[0]-=.08*a;P.cabeza[2]+=.16*a;P.mira=K.cam;gesta({sI:.35,sD:1,ce0:.1,ce1:.9,pa:.24,ru:.3},w)},
 mano(P,k,w,E){const a=en(k,.06,.3)*(1-en(k,.82,1));man(P,0,m3([-.3,1.1,.18],[-.25,1.17,.42],a),[-.12,.14,PI-.4],[.42,.3,.17,.06,.06],[-.8,-.7,-.2],w);P.cad[1]-=.05*a;P.cad[2]-=.02*a;P.torso[0]+=.16*a;P.torso[1]+=.18*a;P.cabeza[0]-=.05*a;P.cabeza[2]-=.14*a;if(!(E.v>.1)){pie(E,0,[-.1,-.13,0,-.35,.3],a);pie(E,1,[.09,.1,0,.2,0],a)}P.mira=K.cam;gesta({sI:.6,sD:.8,ce0:.3,ce1:.45,pa:.18,ru:.4},w)},
 pide(P,k,w,E){const s=Math.sin(k*PI*13)*pul(k,.15,.25,.85,.95);man(P,0,[-.3,1.25,.31],[-.5,.05,PI-.25],[.95,.8+s*.05,.66+s*.14,.62+s*.18,.75-s*.22],[-.8,-.75,-.1],w);P.cadR[2]-=.04*w;P.torso[2]+=.05*w;P.cabeza[2]+=.17*w;P.cabeza[0]+=.05*w;P.mira=K.cam;gesta({sI:.0,sD:.75,ce0:-.25,ce1:1.15,pa:.3},w)},
 cuenta(P,k,w,E){K.pr.taco=0;K.pr.bil=k>.04&&k<.95;const f=(k*8)%1,on=k>.12&&k<.88,a=su(f/.55)*(1-su((f-.7)/.3));K.pr.bis=on&&f>.12&&f<.6;man(P,0,[-.13,1.22,.29],[-.35,.5,2.5],[.5,.5,.5,.5,.25],[-.9,-.5,-.1],w);man(P,1,on?[.06+.13*a,1.27+.035*Math.sin(f*PI),.34-.03*a]:[.09,1.25,.33],[-.35,-.75+.3*a,-2.35],[.55+.2*a,.75,.85,.95,.45+.2*(1-a)],[.9,-.5,-.1],w);P.torso[0]+=.05*w;P.cabeza[0]+=.26*w;P.mira=null;P.boca=Math.max(P.boca,on?.16*Math.max(0,Math.sin(f*PI*2)):0);gesta({sI:.3,sD:.7,ce0:.0,ce1:.35,pa:.35,ba:1},w)},
 guarda(P,k,w,E){K.pr.taco=0;K.pr.bil=k>.03&&k<.56;const a=en(k,.12,.32),b=en(k,.36,.56),c=pul(k,.6,.66,.68,.74)+pul(k,.74,.8,.82,.88);man(P,1,[.185,1.36,.28],[-1.35,-.1,-2.5],[.35,.3,.25,.2,.2],[.6,-1,.1],w);const p=m3(m3([-.16,1.22,.31],[.02,1.29,.315],a),[.04,1.18,.25],b);man(P,0,[p[0]-c*.03,p[1],p[2]+c*.02],m3(m3([-.2,.4,2.3],[.1,1.05,1.75],a),[.35,1.25,1.5],b),[.45,.4,.35,.3,.3],[-.9,-.6,0],w);P.cabeza[0]+=.2*w*(1-en(k,.58,.7));P.cabeza[2]+=.14*en(k,.6,.72)*w;P.torso[1]-=.12*w;P.mira=k>.58?K.cam:null;gesta({sI:.35,sD:1,ce0:.1,ce1:.8,pa:.25,ba:k<.58?1:0,ru:.4},w)},
 rie(P,k,w,E){const a=en(k,.08,.25)*(1-en(k,.8,1)),s=Math.abs(Math.sin(k*PI*7))*a;man(P,0,[-.125,1.355+.012*s,.215],[-.85,.75,.8],[.5,.42,.34,.28,.3],[-.85,-.7,.05],w);P.torso[0]+=-.13*a+.05*s;P.cuello[0]-=.05*a;P.cabeza[0]-=.17*a-.06*s;P.cabeza[2]+=.12*a;P.cad[1]+=-.008*s;P.boca=Math.max(P.boca,a*(.42+.4*s));gesta({sI:1.05,sD:1.1,ce0:.8,ce1:.9,pa:.72,ru:1},a)},
 ofendida(P,k,w,E){K.pr.taco=0;man(P,0,[.105,1.135,.2],[-.05,1.5,PI/2],[.3,.25,.2,.15,.3],[-.75,-.6,.0],w,2);man(P,1,[-.085,1.18,.247],[.1,-1.45,-PI/2+.1],[.25,.2,.2,.2,.3],[.75,-.6,.0],w,2);const a=en(k,.1,.24)*(1-en(k,.85,1));P.mira=null;P.cabeza[1]-=.8*a;P.cabeza[0]-=.13*a;P.torso[1]-=.16*a;P.torso[0]-=.05*w;P.cad[0]-=.015*w;if(!(E.v>.1)){pie(E,1,[.13,.12,0,.4,-.3*Math.max(0,Math.sin(k*PI*11))*pul(k,.2,.25,.8,.88)],w)}gesta({sI:-.8,sD:-.6,ce0:-.1,ce1:.15,an:1.2,pa:.42,ru:0,op:0},w)},
 aplaude(P,k,w,E){K.pr.taco=0;const c=k*8,o=Math.pow(Math.abs(Math.cos(c*PI/1)),.7)*pul(k,.0,.1,.9,1)+.25,y=1.27+.015*Math.sin(c*PI);man(P,0,[-.016-.13*(o-.25),y,.33],[-.75,.07-.3*o,1.5],[.1,.08,.06,.05,.1],[-.95,-.5,-.1],w);man(P,1,[.016+.13*(o-.25),y+.02,.33],[-.75,-.07+.3*o,-1.5],[.1,.08,.06,.05,.1],[.95,-.5,-.1],w);P.cabeza[2]-=.12*w;P.cabeza[0]+=.03*o*w;P.mira=K.cam;gesta({sI:.8,sD:.95,ce0:.5,ce1:.7,pa:.15,ru:.6},w)},
 susurra(P,k,w,E){const a=en(k,.05,.28)*(1-en(k,.82,1));P.torso[0]+=.27*a;P.torso[1]+=.1*a;P.cad[2]-=.03*a;P.cuello[0]+=.05*a;P.cabeza[0]-=.12*a;P.cabeza[2]+=.13*a;man(P,0,m3([-.2,1.3,.25],[-.115,1.345,.36],a),[-1.2,.35,.9],[.12,.08,.05,.03,.2],[-.8,-.75,-.05],w);P.boca=Math.max(P.boca,a*.32*Math.max(0,Math.sin(k*31)*Math.sin(k*13+1)));P.mira=K.cam;gesta({sI:.15,sD:.7,ce0:.2,ce1:.8,pa:.34,es:.4},w)},
 abanica(P,k,w,E){K.pr.abn=k>.03&&k<.95;K.ab=pul(k,.12,.22,.88,.95);const a=pul(k,.2,.28,.42,.52),s=Math.sin(k*PI*18)*pul(k,.46,.54,.84,.9);man(P,0,m3([-.2,1.32,.25],[-.045,1.285,.255],a),[-1.32,s*.42,.0+s*.1],[.85,.85,.85,.85,.7],[-.85,-.7,-.05],w);K.vi=Math.max(0,s)*w;P.cabeza[2]-=.12*w-.05*a;P.cabeza[0]+=-.07*w+.09*a;P.torso[2]+=.05*w;P.mira=K.cam;gesta({sI:.3,sD:.85,ce0:.2+.5*a,ce1:.8,pa:.3+.12*a},w)},
 humo(P,k,w,E){K.pr.boq=k>.03&&k<.96;const a=pul(k,.1,.24,.38,.5),x=en(k,.46,.56)*(1-en(k,.86,.96)),r=m3([-.85,.25,.5],[.05,.3,1.3],a);man(P,0,agarra(m3([-.33,1.46,.2],[-.086,1.452,.172],a),r),r,[.5,.35,.12,.1,.3],[-.9,-.65,0],w);K.bd=U(m3([-.25,.75,.45],[-.75,-.45,.5],a));K.br=a;P.cabeza[0]+=.03*a-.17*x;P.cabeza[1]+=.3*x;P.cabeza[2]+=.1*a-.08*x;P.torso[0]-=.05*x;P.mira=x>.4?null:K.cam;P.boca=Math.max(P.boca,x*.3);gesta({sI:.1,sD:.5,ce0:.1,ce1:.5,pa:.3+.35*a+.2*x,es:.9*Math.max(a,x)},w);
  if(x>.6&&E.t-(E.vi.hu||0)>.075){E.vi.hu=E.t;const v=K.v[7].set(0,.0,.13).applyMatrix4(K.R.cabeza.matrixWorld);K.v[6].set(0,.02,1).transformDirection(K.R.cabeza.matrixWorld);const d=K.v[6];K.R.raiz.worldToLocal(v);const c=Math.cos(E.yaw),s=Math.sin(E.yaw);bocanada([v.x,v.y,v.z],[(d.x*c-d.z*s)*.32+(Math.random()-.5)*.06,.12+d.y*.3,(d.x*s+d.z*c)*.32],1.1,.05)}},
 cobra(P,k,w,E){const c=k>.4,a=en(k,.5,.68);man(P,0,m3([-.24,1.5+pul(k,.3,.4,.4,.5)*.03,.29],[-.12,1.29,.42],a),m3([-1.15,.2,.5],[-.3,.15,PI-.35],a),a>.5?[.4,.28,.16,.06,.05]:c?[1.1,1.1,1.1,.12,.7]:[.8,.75,.9,.3,1],[-.85,-.7,-.05],w);if(c)una(E,'c',chispas);P.cabeza[0]+=.12*pul(k,.36,.42,.44,.56);P.cabeza[2]+=.13*w;P.torso[1]+=.12*w;P.torso[0]+=.07*a*w;P.mira=K.cam;gesta({sI:.1,sD:1.1,ce0:-.35,ce1:1.2,an:.35,pa:.32},w)},
 chasquea(P,k,w,E){const c=k<.3?0:k<.5?1:k<.62?0:1,b=pul(k,.28,.32,.33,.44)+pul(k,.6,.64,.65,.76);man(P,0,[-.43,1.53+.05*b,.17],[-1.2,-.25,.35+.2*b],c?[1.1,1.1,1.1,.12,.7]:[.8,.75,.9,.3,1],[-.6,-.8,-.25],w);if(k>.3)una(E,'a',chispas);if(k>.62)una(E,'b',chispas);P.cad[0]+=.03*b*w;P.cadR[2]+=.08*b*w;P.torso[2]-=.07*b*w-.05*w;P.cabeza[2]-=.1*w;P.cabeza[1]-=.35*w*(1-en(k,.62,.75));P.mira=k>.64?K.cam:null;gesta({sI:.4,sD:1,ce0:.4,ce1:.9,pa:.2},w)},
 despide(P,k,w,E){const a=en(k,.05,.3)*(1-en(k,.85,1));P.cadR[1]-=.55*a;P.torso[1]-=.25*a;P.torso[2]-=.05*a;P.cabeza[2]-=.12*a;if(!(E.v>.1)){pie(E,0,[-.05,-.1,0,-.75,0],a);pie(E,1,[.05,.09,0,-.45,0],a)}man(P,0,[-.3,1.48,.2],[-1.35,.35,.1],[0,1,2,3,4].map(j=>j<4?.12+.75*Math.max(0,Math.sin(k*PI*7-(3-j)*.55)):.15),[-.8,-.75,-.15],w);P.mira=K.cam;gesta({sI:.35,sD:.95,ce0:.1,ce1:.7,pa:.28},w)},
 guino(P,k,w,E){const g=pul(k,.28,.36,.6,.72),a=pul(k,.12,.32,.72,.95);P.cabeza[2]-=.2*a;P.cabeza[0]+=.05*a+.05*g;P.cabeza[1]+=.1*a;P.torso[1]+=.09*a;P.torso[2]+=.03*a;P.mira=K.cam;gesta({sI:.45,sD:1.2,pa:.24,ce0:.65,ce1:.3-.7*g,ru:.6},w);K.c.gui=1.02*g},
 // un beso soplado desde la punta de los dedos
 beso(P,k,w,E){const a=en(k,.08,.26),b=en(k,.42,.6);man(P,0,m3([-.2,1.3,.26],m3([-.105,1.362,.235],[-.17,1.335,.43],b),a),m3([-.85,.72,.8],[-.3,.12,PI-.3],b),m3([.3,.24,.18,.14,.2],[.1,.06,.03,.02,.1],b),[-.85,-.75,-.05],w);const p=pul(k,.18,.3,.68,.78);P.cabeza[2]+=.1*w-.16*b*w;P.cabeza[0]+=.05*p-.03*b;P.torso[0]+=.07*b*w;P.mira=K.cam;P.boca=Math.max(P.boca,.12*pul(k,.46,.54,.64,.72));gesta({sI:.3+.4*b*(1-p),sD:1-.5*p,es:p,pa:.42-.12*b+.3*pul(k,.26,.34,.4,.48),ce0:.2,ce1:.75,ru:.6},w);if(k>.56)una(E,'b',()=>{for(let i=0;i<4;i++)bocanada([-.12+i*.02,1.44+i*.015,.5],[(i-1.5)*.09,.13+i*.02,.42],.9,.017-.002*i,'#e8304c')})},
 // se echa la melena detrás del hombro
 pelo(P,k,w,E){const a=en(k,.08,.28),b=en(k,.38,.58),t=pul(k,.38,.56,.8,.97);man(P,0,m3([-.2,1.36,.27],m3([-.225,1.5,.17],[-.37,1.5,-.02],b),a),m3([-1.15,.7,.9],[-.75,-.7,.2],b),m3([.55,.48,.4,.32,.4],[.15,.12,.08,.05,.1],b),[-.95,-.35,-.25],w);K.tos=t;P.cabeza[1]+=(.2*a*(1-b)-.24*t);P.cabeza[2]+=.13*a*(1-b)-.17*t;P.cabeza[0]-=.13*pul(k,.36,.5,.6,.85);P.torso[1]-=.12*t;P.mira=K.cam;gesta({sI:.4,sD:1.05,pa:.4+.2*pul(k,.36,.46,.54,.66),ce0:.1,ce1:.8,ru:.4},w)},
 // se vuelve y mira por encima del hombro
 mirada(P,k,w,E){const a=en(k,.04,.34)*(1-en(k,.78,.99)),s=E.quieto?0:-1.75*a,c=Math.cos(s),n=Math.sin(s),pa=Math.sin(PI*en(k,.04,.34))+Math.sin(PI*en(k,.78,.99));gira(E,s);K.pr.taco=0;if(!(E.v>.1))for(let i=0;i<2;i++){const e=i?1:-1,x=e*.075,z=i?.07:-.04;pie(E,i,[x*c+z*n,z*c-x*n,.03*pa*(i?1:.4),s+e*.18,.12*pa],1)}
  P.torso[1]+=.42*a;P.cuello[1]+=.3*a;P.cabeza[1]+=.12*a;P.cabeza[2]+=.1*a;P.cabeza[0]+=.04*a;man(P,1,[.172+P.cad[0],1.087,.0],[.22,-.95,-1.36],[.12,.18,.26,.34,.1],[1,-.12,-.42],Math.min(1,w*1.0));man(P,0,[-.27,.98,.08],[1.1,.1,1.0],[.34,.28,.2,.15,.15],[-.6,-.1,-.8],w);P.mira=K.cam;gesta({sI:.55,sD:1.05,pa:.38,ce0:.2,ce1:.85,ru:.5},w)},
 // ----- baile: una vuelta de vals completa en 2 s, encadenable -----
 baila(P,k,w,E){const u=.35*k+.65*su(k);gira(E,E.quieto?0:2*PI*u);marco(P,E,1);const a=pul(k,.16,.36,.62,.84),r=Math.abs(Math.sin(k*PI*3));P.cad[1]=-.055+.04*r;P.cadR[2]=.07*Math.sin(k*PI*6);P.torso[2]=-.1*Math.sin(k*PI*2)-.05*Math.sin(k*PI*6);P.torso[0]=-.08-.05*a;P.cabeza[2]=-.07-.1*a;P.cabeza[0]=-.05*a;
  man(P,0,[-.13,1.835,.1],[-1.5,.3,.2+a*.8],[.5,.35,.2,.08,.1],[-1,.15,-.1],a,.6);man(P,1,[.46,1.13+.1*Math.sin(k*PI*4),.12],[.35,.95,-.3],[.05,.1,.18,.26,.05],[.6,-.5,-.6],a,.6);if(!E.quieto)pivote(E,u,4,.12);P.mira=K.cam;gesta({sI:.8,sD:.95,pa:.25+.25*a,ce0:.35,ce1:.45,ru:.5},1)},
 pasoIzq:paso(-1),pasoDer:paso(1),
 giro(P,k,w,E){const u=su(cl((k-.06)/.86)),a=pul(k,.02,.22,.74,.98);gira(E,E.quieto?0:2*PI*u-.22*pul(k,0,.07,.07,.2));marco(P,E,1);P.cad[1]=-.05+.045*a;P.torso[0]=-.05;P.torso[2]=.05*a;man(P,0,[-.09,1.84,.06],[-1.5,.3,1],[.5,.35,.2,.08,.1],[-1,.15,-.1],a,.5);man(P,1,[-.02,1.17,.24],[-.1,-1.3,-1.3],[.2,.18,.15,.12,.2],[1,-.25,.1],a,.5);if(!E.quieto){const f=2*PI*u,R_=(x,z)=>[x*Math.cos(f)+z*Math.sin(f),z*Math.cos(f)-x*Math.sin(f)],p=R_(.03,.0),q=R_(mz(-.075,-.035,a),mz(-.05,.05,a));pie(E,1,[p[0],p[1],.03*a,f+.1,.36*a],1);pie(E,0,[q[0],q[1],.24*a,f-.2,.75*a],1)}P.mira=K.cam;gesta({sI:.8,sD:.9,pa:.2,ce0:.4,ce1:.5},1)},
 final(P,k,w,E){gira(E,0);marco(P,E,1);const t=E.gesto?E.gesto.t:1,a=su(cl(t/.34)),o=a+.09*Math.sin(cl((t-.3)/.35)*PI);P.cad=[-.05*o,-.035-.125*o,0];P.cadR=[0,.12*o,-.1*o];P.torso=[-.17*o,-.1*o,.2*o];P.cuello=[-.06,0,0];P.cabeza=[-.05*o,.05,.12*o];pie(E,0,[-.13,.03,0,-.5,0],a);pie(E,1,[mz(.085,.34,a),mz(.07,.19,a),.05*Math.sin(PI*a),.75*a,.12*a],1);
  man(P,0,[-.42,1.74,.1],[-1.15,-.5,.1],[.3,.2,.1,.0,.0],[-.8,.2,-.4],o,1);man(P,1,[.5,1.31,.16],[-.1,1.0,-.35],[.02,.1,.2,.28,.05],[.6,-.6,-.5],o,1);P.mira=K.cam;gesta({sI:.9,sD:1.05,pa:.28,ce0:.5,ce1:.75,ru:.6},1)}
};
for(const n in gestos){const f=gestos[n];gestos[n]=(P,k,w,E)=>{f(P,k,w,E);pule(P,E,E.gesto)}}

JEFES.dama={n:'Angie',medidas:{cintura:1.02,torso:.40,hombro:.163,cuello:.06,brazo:.27,ante:.25,cadera:.083,muslo:.47,canilla:.43,pie:.1},ruta:{x:1.24,z:1.88},paso:.5,zancada:1.12,alza:.75,pausa:6,cadaOcio:14,voz:{f:178,ty:'triangle',v:.03},tiro:{inclina:.78},frases:{},reac:{},ocio:['guino','pelo','mirada','guino','saluda','llama','abanica','humo','brinda','rie','chasquea'],cuerpo,gestos,
capa(P,t,dt,E){const R=K.R,q=E.vi||(E.vi={iw:1,r:0,st:0,f:[[0,0,0,0,0],[0,0,0,0,0]]}),lento=E.quieto?.25:1;q.dt=dt;q.r+=dt*lento;const r=q.r,c=Math.cos(E.yaw),s=Math.sin(E.yaw),g=E.gesto;
 if(!(g&&(DANZA[g.n]||g.n=='mirada')))q.yb=null;q.sp=null;q.ref=E.yaw;
 R.piernas.forEach((p,i)=>{p.g=[p.p,p.y,p.yaw,p.al];const x=p.p[0]-E.x,z=p.p[1]-E.z,f=q.f[i];f[0]=x*c-z*s;f[1]=x*s+z*c;f[2]=p.y;f[3]=ang((p.yaw||E.yaw)-E.yaw)+p.e*.12;f[4]=p.al});
 q.iw=cl(q.iw+(E.v<.12&&E.meta==null?dt*3:-dt*4));const iw=su(q.iw),an=1-iw,k0=R.piernas[0].k,k1=R.piernas[1].k;q.st=mz(q.st,k0<1?Math.sin(PI*k0):k1<1?-Math.sin(PI*k1):0,1-Math.exp(-dt*7.5));q.os=mz(q.os||0,E.osc,1-Math.exp(-dt*9));const st=q.st*an*1.15,os=(q.os||0)*an;
 // parada: el peso en una pierna, la otra asoma por el tajo; de a ratos cambia
 const pe=mz(.25,1,su(.5+Math.sin(r*.42+1)*1.3)),re=Math.sin(r*1.5);
 P.cad=[-.036*pe*iw+st*.036,-.024+re*.003-Math.abs(st)*.0+.006*Math.abs(st),0];P.cadR=[0,(.1*iw)+os*.17,-.075*pe*iw+st*.115];P.torso=[.0+re*.012-.02*an,-.07*iw-os*.26,.09*pe*iw-st*.10];P.cuello=[.02,0,0];P.cabeza=[.02+.10*iw+.03*an,0,-.05*pe*iw+Math.sin(r*.6)*.035+st*.03];
 pie(E,0,[-.085-.012*pe,-.02,0,-.22,0],iw);pie(E,1,[.10+.015*pe,.06+.075*pe,0,.34,.0],iw);
 // pasarela: los pies casi sobre una línea
 for(let i=0;i<2;i++){const e=i?1:-1;q.f[i][0]-=e*.075*an;q.f[i][3]=mz(q.f[i][3],q.f[i][3]*.5+e*.05,an)}
 const m=P.mano;m[0]={p:m3([-.27+st*.02,.965+Math.abs(os)*.02,.05-os*.17],[CADERA[0][0]+P.cad[0],CADERA[0][1]+.012*pe,CADERA[0][2]],iw),r:m3([1.15+os*.35,.1,1.05],CADERA[1],iw),cierre:m3([.34,.28,.22,.16,.15],CADERA[2],iw),codo:m3([-.6,-.1,-.8],CADERA[3],iw)};
 m[1]={p:[.335+P.cad[0]*.4,1.075+re*.004+Math.abs(st)*.012,.16+os*.035],r:[-.05,.1,-PI/2+.05],cierre:[.8,.88,.92,.95,.8],codo:[.75,-.35,-.6]};
 for(const n in K.pr)K.pr[n]=0;K.pr.taco=1;K.ab=0;K.ti=0;K.vi=0;K.br=0;K.tos=0;K.tq=null;const A=ANI[E.animo]||ANI.coqueta,C=K.c;C.op=C.es=C.ba=C.gui=0;for(const n in A)C[n]=A[n];C.sD+=.12*Math.sin(r*.7);C.ce1+=.15*Math.sin(r*.43);
 if(E.animo=='ofendida'){P.cabeza[0]-=.06;P.cabeza[1]-=.12}
 if(E.g.mode!='roll')P.mira=Math.sin(t*.29)>-.8?K.cam:P.mira;
 if(E.tiro>0){const w=su(E.tiro);P.cadR[2]*=1-w;P.torso[2]*=1-w;P.cadR[0]+=.12*w;if(E.tiro>.3)K.pr.taco=1}
 if(!activo(E,dt))pule(P,E,null)},
gestos,
// =============== LO QUE SIGUE AL CUERPO: falda, pelo, joyas, accesorios, ojos, humo ===============
al(t,dt_,E,P,R){const dt=Math.max(.001,Math.min(dt_,.05)),lento=E.quieto?0:1;R.piernas.forEach(p=>{if(p.g){[p.p,p.y,p.yaw,p.al]=p.g;p.g=null}});
 const nuevo=K.E!==E;K.E=E;R.brazos.forEach(b=>b.muneca.updateMatrixWorld(true));
 const v=K.v,cw=v[0].setFromMatrixPosition(R.cad.matrixWorld),yaw=E.yaw+P.cadR[1],hw=v[1].setFromMatrixPosition(R.cabeza.matrixWorld);if(nuevo||Math.hypot(cw.x-K.ox,cw.z-K.oz)>.5){K.ox=cw.x;K.oz=cw.z;K.oa=yaw;K.hx=hw.x;K.hz=hw.z;K.fl=0;K.filas.forEach(f=>f.x=f.z=f.a=f.vx=f.vz=f.va=0);K.ch.forEach(h=>{for(const n in h)h[n]=0})}
 const dx=cw.x-K.ox,dz=cw.z-K.oz,da=ang(yaw-K.oa),wv=da/dt;K.ox=cw.x;K.oz=cw.z;K.oa=yaw;K.wv=mz(K.wv||0,wv,1-Math.exp(-dt*9));K.fl=mz(K.fl,lento*Math.min(1,K.wv*K.wv/42),1-Math.exp(-dt*(Math.abs(K.wv)>2?9:3.2)));
 falda(t,dt,E,P,R,dx,dz,da,lento);
 // pelo: péndulos en cadena
 const c=Math.cos(E.yaw),s=Math.sin(E.yaw),hx=(hw.x-K.hx)/dt,hz=(hw.z-K.hz)/dt;K.hx=hw.x;K.hz=hw.z;const lx=cl(hx*c-hz*s,-2,2)*lento,lz=cl(hx*s+hz*c,-2,2)*lento,ab=v[2].set(0,-1,0).applyQuaternion(R.cabeza.getWorldQuaternion(K.q).invert()),gx=cl(Math.atan2(-ab.z,-ab.y),-.45,.6),gz=cl(Math.atan2(ab.x,-ab.y),-.5,.5),cen=Math.min(.7,Math.abs(K.wv)*.09)*lento,vi=K.vi||0;
 K.pelo.forEach((p,i)=>{const h=K.ch[i],o=[-1,1,0][i],tx=lz*.3+(i==0?K.tos*.95:0)+(i==2?cen*.8:-cen*.25)-vi*.05+Math.sin(t*1.3+i)*.012*lento,tz=-lx*.3-(i==0?K.tos*.35:0)+o*cen*.75+o*vi*.16+Math.sin(t*1.1+i*2)*.014*lento;for(let n=0;n<2;n++){const d=dt/2;h.vx+=((tx-h.x)*95-h.vx*9)*d;h.x+=h.vx*d;h.vz+=((tz-h.z)*95-h.vz*9)*d;h.z+=h.vz*d;h.v2x+=((h.x-h.x2)*75-h.v2x*6)*d;h.x2+=h.v2x*d;h.v2z+=((h.z-h.z2)*75-h.v2z*6)*d;h.z2+=h.v2z*d}
  p.a.rotation.set(gx*.8+h.x,-(E.my||0)*(i==2?.1:.28),gz*.8+h.z);p.b.rotation.set((h.x2-h.x)*1.3+h.x*.4,0,(h.z2-h.z)*1.3+h.z*.4)});
 const h0=K.ch[2];K.are.forEach(a=>a.rotation.set(gx+h0.x2*1.4,0,gz+h0.z2*1.4));K.pen.rotation.set(-cl(P.torso[0]+P.cadR[0],-.3,.6)+h0.x2*.5,0,-(P.torso[2]+P.cadR[2])*.8+h0.z2*.7);
 // accesorios: crecen y se encogen en la mano
 for(const n in K.prK){const a=K.pr[n]?1:0;K.prK[n]=cl(K.prK[n]+(a?dt:-dt)*7);const o=n=='taco'?R.taco:K[n],z=su(K.prK[n])*(n=='taco'&&!R.taco.visible?0:1);o.scale.setScalar(Math.max(1e-4,z))}
 const lo=(o,x,y,z)=>R.raiz.worldToLocal(v[3].set(x,y,z).applyMatrix4(o.matrixWorld));
 if(K.prK.copa>0){const a=lo(R.brazos[0].agarre,0,0,0);K.copa.position.copy(a);K.cti=mz(K.cti||0,K.ti||0,1-Math.exp(-dt*12));K.copa.rotation.set(-K.cti,0,cl((a.x-(K.cox==null?a.x:K.cox))/dt*.12,-.15,.15));K.cox=a.x}else K.cox=null;
 if(K.prK.abn>0){K.abK=mz(K.abK||0,K.ab,1-Math.exp(-dt*20));K.var_.forEach((o,i)=>o.rotation.y=(i-4)*.27*K.abK)}else K.abK=0;
 if(K.prK.boq>0&&K.bd){const b=K.boq;R.brazos[0].agarre.getWorldQuaternion(K.q).invert();K.q2.setFromAxisAngle(v[4].set(0,1,0),E.yaw);v[5].set(...K.bd).applyQuaternion(K.q2).applyQuaternion(K.q);b.quaternion.setFromUnitVectors(v[4].set(0,0,1),v[5]);b.position.copy(v[5]).multiplyScalar(-.07);b.scale.z*=1.35;if(K.br>.8&&Math.random()<.12){const p=lo(b,0,0,.17);bocanada([p.x,p.y,p.z],[0,.12,0],.8,.012)}}
 if(K.prK.bis>0){const p=lo(R.brazos[1].agarre,0,0,-.01);K.bis.position.copy(p);K.bis.rotation.set(-.35,-.9,.25+K.ch[1].z)}
 if(K.prK.taco>0){const p=lo(R.brazos[1].agarre,0,0,0),q=K.tq;if(q)K.tl=[q[1],q[2],q[3],q[4]==null?-1:q[4]];K.tw=mz(K.tw||0,q?q[0]:0,1-Math.exp(-dt*12));const l=K.tl||[.05,1,-.03,-1],kw=K.tw,d=v[5].set(mz(.05,l[0],kw),mz(1,l[1],kw),mz(-.03,l[2],kw));if(d.lengthSq()<.02)d.set(l[0],l[1],l[2]);d.normalize();const y=l[3]<0||kw<.02?p.y/d.y:mz(p.y,l[3],kw),a=1.45-y;R.taco.position.set(p.x+d.x*a,p.y+d.y*a+.004,p.z+d.z*a);R.taco.quaternion.setFromUnitVectors(v[4].set(0,0,1),d.negate())}
 // cara: ojos que siguen al jugador, parpadeo, cejas y boca
 const C=K.c,F=K.ck,ge=E.gesto&&E.gesto.n;if(E.animo=='ofendida'&&ge!='rie'&&!DANZA[ge]){C.sI=Math.min(C.sI,-.45);C.sD=Math.min(C.sD,-.3);C.an=Math.max(C.an,.9);C.ru=0}const ka=1-Math.exp(-dt*11);for(const n in F)F[n]=mz(F[n],C[n]||0,ka);K.par-=dt;if(K.par<-.17)K.par=Math.random()<.22?.12:2+Math.random()*3.4;const pa=K.par<0?Math.sin(cl(-K.par/.17)*PI):0;
 K.pz-=dt;if(K.pz<0){K.pz=.5+Math.random()*1.8;K.gz[0]=(Math.random()-.5)*1.1;K.gz[1]=(Math.random()-.5)*.6}
 const o=R.cabeza.worldToLocal(v[3].set(...(E.g.mode=='roll'&&P.mira?P.mira:K.cam))),ox=o.z>.1?cl(Math.atan2(o.x,o.z)/.7,-1,1):Math.sign(o.x)*.8,oy=cl(Math.atan2(o.y-.09,Math.hypot(o.x,o.z))/.6,-1,1),ko=1-Math.exp(-dt*20);K.ex=mz(K.ex||0,ox*6+K.gz[0],ko);K.ey=mz(K.ey||0,(C.ba?-3.4:oy*2.6)+K.gz[1],ko);
 const u=K.un,bo=P.boca;u.uOj.value.set(K.ex,K.ey,Math.max(F.pa,pa*1.02),Math.max(F.pa*.96,pa*1.02,F.gui));u.uBo.value.set(F.sI,F.sD,Math.max(F.op,bo),cl(F.es+bo*.25*(1-Math.max(0,F.sD))));u.uCe.value.set(F.ce0+pa*-.2,F.ce1+pa*-.2,F.an,F.ru);
 // humo y chispas
 {let vi_=0;const hm=K.hm,b=K.ob;for(let i=0;i<K.pu.length;i++){const p=K.pu[i];if(p.v>0){vi_=1;p.v-=dt;const f=1-Math.max(0,p.v)/p.t;for(let j=0;j<3;j++){p.p[j]+=p.d[j]*dt;p.d[j]*=1-dt*(j==1?.4:1.4)}b.position.set(...p.p);b.scale.setScalar(p.m?p.s*(1-f):p.s*(.25+1.1*f)*(1-f*f*f));b.rotation.set(f*3+i,f*2,0)}else b.scale.setScalar(0);b.updateMatrix();hm.setMatrixAt(i,b.matrix)}hm.visible=!!vi_;hm.material.opacity=K.pu.some(p=>p.v>0&&p.m)?.95:.26;hm.instanceMatrix.needsUpdate=true}
}};

// ---------- falda: cada fila rodea las dos piernas y se atrasa como tela ----------
const GA=[0,0,0,0,0,.24,.37,.44,.48,.52,.54,.57,.6],RP=[0,0,0,.086,.09,.084,.067,.055,.054,.052,.042,.045,.05];
function falda(t,dt,E,P,R,dx,dz,da,lento){const{FA,NC,NR,vx,no,idx,pa,pl,v,filas}=K,cm=R.cad,c=Math.cos(E.yaw),s=Math.sin(E.yaw),J=[];R.cad.updateMatrix();
 for(let i=0;i<2;i++)for(const n of['ingle','rodilla','pie']){const p=R.raiz.worldToLocal(v[3].setFromMatrixPosition(R.piernas[i][n].matrixWorld));J.push([p.x,p.y,p.z])}
 const cx=cm.position.x,cy=cm.position.y,cz=cm.position.z,ky=cy/R.M.cintura,vel=Math.min(1,E.v/.5),B=[[0,0],[0,0]];
 for(let j=0;j<NR;j++){const f=FA[j],y=f.y,hh=cl((1-y)/1),fi=filas[j];
  if(j>2){const at=Math.pow(hh,1.3),ks=mz(260,46,hh),dm=mz(22,6.4,hh);fi.x-=dx*at*lento;fi.z-=dz*at*lento;fi.a-=da*Math.pow(hh,1.1)*lento;for(let n=0;n<2;n++){const d=dt/2;fi.vx+=(-fi.x*ks-fi.vx*dm)*d;fi.x+=fi.vx*d;fi.vz+=(-fi.z*ks-fi.vz*dm)*d;fi.z+=fi.vz*d;fi.va+=(-fi.a*ks*.8-fi.va*dm*.8)*d;fi.a+=fi.va*d}const l=Math.hypot(fi.x,fi.z),mx=.34*at+.01;if(l>mx){fi.x*=mx/l;fi.z*=mx/l}fi.a=cl(fi.a,-1.15*at,1.15*at)}
  const yj=j>2?y*ky:0;let mx_=0,mz_=0,ax=1,az=0,L=0,rp=RP[j]+.013,rcx=0,rcz=0,sA=.6,gp=GA[j],fa=0,sf=0,cf=1,lx=0,lz=0;
  if(j>2){for(let i=0;i<2;i++){const H=J[i*3],Kn=J[i*3+1],A=J[i*3+2],a=yj>Kn[1]?cl((H[1]-yj)/Math.max(.05,H[1]-Kn[1])):cl((Kn[1]-yj)/Math.max(.05,Kn[1]-A[1])),p=yj>Kn[1]?H:Kn,q=yj>Kn[1]?Kn:A;let x=mz(p[0],q[0],a),z=mz(p[2],q[2],a);const pn=Math.hypot(p[0]-q[0],p[2]-q[2])/Math.max(.1,p[1]-q[1]);rp=Math.max(rp,(RP[j]+.013)*Math.min(1.5,Math.sqrt(1+pn*pn)));if(yj<A[1]+.02){const w=cl((A[1]+.02-yj)/.1);z+=.05*w;rp=Math.max(rp,.055+.02*w)}if(i){const l=Math.hypot(x-B[0][0],z-B[0][1]),lm=mz(.5,.175+.14*hh,su((hh-.32)/.2));if(l>lm){x=B[0][0]+(x-B[0][0])*lm/l;z=B[0][1]+(z-B[0][1])*lm/l}}B[i][0]=x;B[i][1]=z}
   mx_=(B[0][0]+B[1][0])/2;mz_=(B[0][1]+B[1][1])/2;ax=B[1][0]-B[0][0];az=B[1][1]-B[0][1];L=Math.hypot(ax,az)||1e-3;ax/=L;az/=L;L/=2;rcx=mz(cx,mx_,.3+.4*hh);rcz=mz(cz,mz_,.3+.4*hh);lx=fi.x*c-fi.z*s;lz=fi.x*s+fi.z*c;
   gp*=1-.75*su(E.tiro);fa=P.cadR[1]*(1-.4*hh)+fi.a;sf=Math.sin(fa);cf=Math.cos(fa);const di=Math.atan2(B[1][0]-mx_,B[1][1]-mz_+.1);sA=mz(.6,ang(di-fa),.55*su((hh-.2)/.3));sA=cl(sA,.1,1.15);gp*=1+.5*cl((B[1][1]-B[0][1])*3,-.2,1)}
  const fl=K.fl*hh*hh,am=.075*Math.pow(hh,1.5),o=j*NC*3,wr=j==3?.2:0,e=cm.matrix.elements;
  for(let i=0;i<NC;i++){const u=i/(NC-1);let X_,Y,Z;const k=o+i*3,a=sA+gp+(2*PI-2*gp)*u,sn=Math.sin(a),cs=Math.cos(a);
   if(j<3){const p=K.tor(a,f.t,.0105+j*.002);const y0=R.M.cintura,py=p[1]-y0-(j?0:.018*Math.max(0,cs));X_=e[0]*p[0]+e[4]*py+e[8]*p[2]+e[12];Y=e[1]*p[0]+e[5]*py+e[9]*p[2]+e[13];Z=e[2]*p[0]+e[6]*py+e[10]*p[2]+e[14]}
   else{const q=f.r,fo=1+am*[1,-.55,-.9,.5][i%4]+am*.5*Math.sin(a*3+t*1.1*lento+hh*4)*(.4+vel),ex=(1+fl*(.75+.25*Math.sin(a*4+t*9)))*fo,ux=sn*cf+cs*sf,uz=cs*cf-sn*sf,rs=q[1],rf=cs>0?q[0]:q[2]*(1-.35*K.fl);
    // radio desde el medio de las piernas: lo que mide la tela corrido por el arrastre, y nunca por dentro de ellas
    let d=ex/Math.sqrt(sn*sn/rs/rs+cs*cs/rf/rf)+(rcx+lx-mx_)*ux+(rcz+lz-mz_)*uz;const co=Math.abs(ux*ax+uz*az),se=Math.sqrt(Math.max(0,1-co*co));let q_=se>1e-3?rp/se:9;if(q_*co>L)q_=L*co+Math.sqrt(Math.max(0,rp*rp-L*L*se*se));d=Math.max(d,q_);
    X_=mx_+ux*d;Z=mz_+uz*d;Y=yj+fl*(.26+.05*Math.sin(a*4+t*9))*(1+.6*(1-hh));
    if(wr){const py=y-R.M.cintura,xr=ux*Math.max(d,0)+mx_-cx,zr=uz*Math.max(d,0)+mz_-cz;X_=mz(X_,e[0]*xr+e[4]*py+e[8]*zr+e[12],wr);Y=mz(Y,e[1]*xr+e[5]*py+e[9]*zr+e[13],wr);Z=mz(Z,e[2]*xr+e[6]*py+e[10]*zr+e[14],wr)}
    const pis=.010+(j==NR-1?0:j==NR-2?.02:.05);if(Y<pis)Y=pis}
   vx[k]=X_;vx[k+1]=Y;vx[k+2]=Z}}
 // contorno: normales por vecinos
 for(let j=0;j<NR;j++)for(let i=0;i<NC;i++){const k=(j*NC+i)*3,l=(j*NC+Math.max(0,i-1))*3,r=(j*NC+Math.min(NC-1,i+1))*3,a=(Math.max(0,j-1)*NC+i)*3,b=(Math.min(NR-1,j+1)*NC+i)*3,x1=vx[r]-vx[l],y1=vx[r+1]-vx[l+1],z1=vx[r+2]-vx[l+2],x2=vx[b]-vx[a],y2=vx[b+1]-vx[a+1],z2=vx[b+2]-vx[a+2];let nx=y2*z1-z2*y1,ny=z2*x1-x2*z1,nz=x2*y1-y2*x1;const m=.0062/(Math.hypot(nx,ny,nz)||1);no[k]=vx[k]+nx*m;no[k+1]=Math.max(.004,vx[k+1]+ny*m);no[k+2]=vx[k+2]+nz*m}
 for(let i=0,n=idx.length;i<n;i++){const a=idx[i]*3,b=i*3;pa[b]=vx[a];pa[b+1]=vx[a+1];pa[b+2]=vx[a+2];pl[b]=no[a];pl[b+1]=no[a+1];pl[b+2]=no[a+2]}K.at.needsUpdate=K.al.needsUpdate=true}
}
