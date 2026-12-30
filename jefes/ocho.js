// ============ EL OCHO ============
// Un ojo enorme con corona de tentáculos sobre un tronco de raíces trenzadas. Corona y raíces son dos mallas que se
// recalculan cada cuadro (unos 2600 vértices, sin reservar memoria): así se rizan, se erizan, tocan la mesa y pisan de verdad.
{
const PI=Math.PI,sen=Math.sin,cos=Math.cos,su=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},mz=(a,b,k)=>a+(b-a)*k,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>[mz(a[0],b[0],k),mz(a[1],b[1],k),mz(a[2],b[2],k)];
const OJO=[0,.235,.12],RO=.2,CIN=.72;
// corona: ángulo desde arriba (+ = su izquierda), inclinación en z, largo, grueso, primera curva, rizo de la punta
const COR=[[-34,.12,.56,.054,-.9,2.6],[-6,.3,.44,.042,.7,-2.4],[27,.08,.58,.056,.9,-2.7],[54,-.1,.45,.05,.9,-2.8],[80,.12,.41,.05,1.25,2.3],[-60,-.05,.43,.045,-1,2.9],[-86,.14,.42,.052,-1.2,-2.4],[108,.05,.38,.04,-.7,2.8],[-114,.08,.4,.04,.6,-2.9],[10,-.62,.52,.05,-.8,2.4],[-42,-.75,.48,.048,.8,-2.4],[62,-.8,.46,.046,-.8,2.6],[128,-.6,.42,.042,.6,-2.4],[180,-.9,.4,.042,.5,2]];
const NC=COR.length,JC=10,KC=4,NR=14,JR=10,KR=4;
// ojos chicos: x,y,z en la cabeza y radio
const CHI=[[-.2,.41,.13,.052],[-.065,.475,.15,.034],[.175,.435,.14,.06],[.232,.12,.155,.054],[-.236,.13,.13,.036],[.05,.44,-.17,.045]];
let S,T,B={};const caras=()=>({par:1,inf:0,iris:1,eriza:0,riza:0,tiembla:0,cae:0,onda:0,toca:0,punta:null,sube:0,chi:1,uno:-1,gira:0,blanco:0,och:0});

const cuerpo=(h,R)=>{T=h.THREE;const{m,g,azar}=h,rgb=c=>`rgb(${c.map(v=>cl(v,0,255)|0).join()})`,mc=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
 // ---------- piel: un solo atlas de 128
 const piel=h.px(128,128,c=>{const P=(x,y,q)=>{c.fillStyle=rgb(q);c.fillRect(x,y,1,1)},n=[];for(let i=0;i<4096;i++)n.push(azar(-1,1));const ru=(x,y,s,k)=>n[(((x/s)|0)*17+((y/s)|0)*71+k)&4095];
  const NEG=[20,8,16],VI=[52,24,40],ROJ=[116,36,44],ROS=[172,84,80];
  for(let y=0;y<128;y++)for(let x=0;x<64;x++){const v=y/127,fi=sen(x/64*PI*2*3+sen(y*.13)*1.3+ru(x,y,16,5)*.4);let q=mc(VI,ROJ,.2+v*.75);q=mc(q,NEG,cl(fi*.55,0,1));q=mc(q,ROS,cl(-fi-.45,0,1)*.75);q=q.map(a=>a+ru(x,y,3,9)*10+ru(x,y,1,3)*7);if(v>.82)q=mc(q,ROS,(v-.82)*2.6);
   if(x>27&&x<37&&v>.14){const r=y%7;if(r<4&&x>28&&x<36)q=r==1&&x>30&&x<34?[70,20,34]:[164,98,92]}P(x,y,q)}               // ventosas
  for(let y=0;y<64;y++)for(let x=0;x<64;x++){let q=mc([98,40,52],[52,22,38],cl(y/64+ru(x,y,8,1)*.3,0,1));const a=sen(x*.42+sen(y*.21)*2.2+ru(x,y,9,4)*.5);q=mc(q,NEG,cl(a-.35,0,1)*.95);q=mc(q,ROS,cl(-a-.62,0,1)*1.3);P(64+x,y,q.map(v=>v+ru(x,y,3,2)*10+ru(x,y,1,6)*7))}
  for(let y=0;y<32;y++)for(let x=0;x<64;x++){const a=sen(x/64*PI*10+sen(y*.3)*.8);let q=mc([140,52,54],[62,20,32],cl(a*.6+.25,0,1));q=mc(q,[192,112,98],cl(-a-.5,0,1)*.9);P(64+x,64+y,q.map(v=>v+ru(x,y,2,2)*12))}
  for(let y=0;y<32;y++)for(let x=0;x<32;x++){let q=mc([56,20,36],[132,50,58],y/31);const a=(y+Math.round(sen(x*.25)*1.6)+32)%7;q=a<1?mc(q,NEG,.75):a<2?mc(q,ROS,.35):q;P(64+x,96+y,q.map(v=>v+ru(x,y,2,8)*9))}
  c.fillStyle='#b8444c';c.fillRect(96,96,16,16);for(let i=0;i<40;i++){c.fillStyle=i%2?'#d8746c':'#8a2430';c.fillRect(96+azar(0,16)|0,96+azar(0,16)|0,2,1)}
  c.fillStyle='#1c040c';c.fillRect(112,96,16,16);c.fillStyle='#e8d9ae';c.fillRect(96,112,16,16);c.fillStyle='#a07c4c';c.fillRect(96,112,16,4);c.fillStyle='#8c4472';c.fillRect(112,112,16,16);c.fillStyle='#d890b8';c.fillRect(114,112,3,16)});
 const Z=(x,y,w,a)=>(u,v)=>[(x+.5+u*(w-1))/128,1-(y+.5+v*(a-1))/128],ZT=Z(0,0,64,128),ZH=Z(64,0,64,64),ZA=Z(64,64,64,32),ZL=Z(64,96,32,32),ZR=Z(96,96,16,16),ZN=Z(114,98,12,12),ZD=Z(96,112,16,16),ZS=Z(112,112,16,16);
 // carne mojada: brilla, con borde morado de un lado y rojo del otro, como en el dibujo
 const CA=h.mat('oc_carne',{map:piel,color:'#c4b4bc',roughness:.62,envMapIntensity:.36,emissive:'#ffffff',emissiveMap:piel,emissiveIntensity:.05});
 CA.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <aomap_fragment>','#include <aomap_fragment>\n{float f_=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.6);totalEmissiveRadiance+=mix(vec3(.62,.1,.12),vec3(.4,.1,.75),smoothstep(-.3,.3,-normal.x))*f_*.42;}')};
 const uv=(ge,z)=>{const a=ge.attributes.uv;for(let i=0;i<a.count;i++){const q=z(cl(a.getX(i),0,1),1-cl(a.getY(i),0,1));a.setXY(i,q[0],q[1])}return ge};
 const tb=(pts,ra,seg,n,z)=>{const cu=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),P=[],W=[],I=[],u=new T.Vector3(1,.13,.21),b=new T.Vector3();for(let j=0;j<=seg;j++){const s=j/seg,p=cu.getPoint(s),d=cu.getTangent(s);u.addScaledVector(d,-u.dot(d)).normalize();b.crossVectors(d,u);const f=s*(ra.length-1),i=Math.min(ra.length-2,f|0),r=mz(ra[i],ra[i+1],f-i);for(let k=0;k<=n;k++){const w=k/n*PI*2,c=cos(w)*r,e=sen(w)*r;P.push(p.x+u.x*c+b.x*e,p.y+u.y*c+b.y*e,p.z+u.z*c+b.z*e);W.push(...z(k/n,s));if(j<seg&&k<n){const a=j*(n+1)+k,q=a+n+1;I.push(a,a+1,q,a+1,q+1,q)}}}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('uv',new T.Float32BufferAttribute(W,2));G.setIndex(I);G.computeVertexNormals();return G};
 const LIN=.0069;
 // malla que se mueve + su contorno con la misma geometría
 const tinta=(()=>{const q=new T.Group();m(q,h.caja(.1,.1,.1),CA);const c=h.contorno(q.children.slice(),q,LIN);return c.material})();
 const mata=(pa,N,J,K,z)=>{const n=N*J*(K+1),G=new T.BufferGeometry(),W=new Float32Array(n*2),I=[];for(let i=0;i<N;i++)for(let j=0;j<J;j++)for(let k=0;k<=K;k++){const a=(i*J+j)*(K+1)+k,q=z(k/K,j/(J-1));W[a*2]=q[0];W[a*2+1]=q[1];if(j<J-1&&k<K){const d=a+K+1;I.push(a,a+1,d,a+1,d+1,d)}}
  const p=new T.BufferAttribute(new Float32Array(n*3),3),o=new T.BufferAttribute(new Float32Array(n*3),3);p.usage=o.usage=T.DynamicDrawUsage;G.setAttribute('position',p);G.setAttribute('normal',o);G.setAttribute('uv',new T.BufferAttribute(W,2));G.setIndex(I);
  const a=m(pa,G,CA),b=new T.Mesh(G,tinta);b.userData.cont=1;a.frustumCulled=b.frustumCulled=false;pa.add(b);return{p,o,P:p.array,N:o.array,K}};

 // ---------- cabeza
 const cab=g(R.cabeza),CY=.24,H=h.bola(1,13,9),a=H.attributes.position;
 for(let i=0;i<a.count;i++){let x=a.getX(i),y=a.getY(i),z=a.getZ(i);const no=sen(x*7+y*4)*cos(y*6-z*5)*.05+sen(z*9+x*5+y*11)*.028;let r=1+no;const f=Math.hypot(x,y-.02);if(z>0){r+=.13*Math.exp(-((f-.78)**2)*14);r-=.2*su(1-f/.6)}if(y<-.45)r-=.08*(-y-.45);a.setXYZ(i,x*r*.3,CY+y*r*.285,z*r*.275)}
 m(cab,uv(H,ZH),CA);
 // cuenca: labio carnoso irregular y pliegues que suben hacia la corona
 {const q=[];for(let i=0;i<=14;i++){const w=i/14*PI*2,c=cos(w),s=sen(w),k=1+.035*sen(w*5+1);q.push([c*.232*k,OJO[1]+s*(s>0?.2:.19)*k,.135+.055*Math.abs(s)])}m(cab,tb(q,[.036,.046,.056,.05,.034,.03,.036,.03,.036],15,5,ZH),CA);
  m(cab,tb([[-.25,.3,.12],[-.16,.42,.2],[0,.462,.225],[.15,.43,.2],[.255,.31,.11]],[.02,.042,.036,.046,.02],9,5,ZH),CA);
  m(cab,tb([[-.24,.12,.13],[-.17,.035,.21],[-.06,.0,.235],[.06,.002,.235],[.17,.03,.21],[.24,.1,.12]],[.02,.032,.026,.026,.032,.02],9,4,ZH),CA);
  for(const s of[-1,1]){m(cab,tb([[s*.03,.45,.21],[s*.055,.51,.11],[s*.04,.54,0]],[.02,.03,.03],3,4,ZH),CA);m(cab,tb([[s*.25,.27,.1],[s*.3,.25,.0],[s*.27,.2,-.13]],[.018,.034,.03],3,4,ZH),CA);m(cab,tb([[s*.1,.02,.2],[s*.19,-.03,.1],[s*.15,-.05,-.08]],[.016,.04,.035],3,4,ZH),CA)}}
 for(const[x,y,z,r]of CHI){const o=m(cab,uv(new T.TorusGeometry(r*1.04,r*.36,3,5),ZH),CA,x,y,z);o.lookAt(x*2.2,y+(y-CY)*1.2,z*2+(z>0?.12:0));}
 // boca: cavidad, labio de arriba y dientes chuecos
 m(cab,uv(h.bola(1,6,4),ZN),CA,0,-.025,.175,0,0,0,[.125,.05,.07]);
 const die=(p,x,y,z,l,d,r=0)=>m(p,uv(h.cono(.0125,l,3),ZD),CA,x,y,z,d<0?PI:0,.4,r);
 for(let i=0;i<8;i++){const x=(i-3.5)*.027;die(cab,x,-.026,.243-x*x*3.4,.036+.012*(i*5%3),-1,(i*7%5-2)*.07)}
 // baba que cuelga del párpado
 for(const[x,l]of[[-.075,.1],[-.035,.17],[.02,.075],[.052,.2],[.105,.11]])m(cab,tb([[x,.05,.268-x*x*2],[x*1.03,.05-l*.5,.272-x*x*2],[x,.05-l*.86,.268-x*x*2],[x,.05-l,.266-x*x*2]],[.012,.0045,.008,.001],3,3,ZS),CA);
 h.fija(cab,LIN);
 // quijada
 const qi=g(R.mandibula);m(qi,tb([[-.15,-.045,.1],[-.09,-.075,.2],[0,-.085,.232],[.09,-.075,.2],[.15,-.045,.1]],[.02,.028,.032,.028,.02],7,4,ZH),CA);m(qi,uv(h.bola(1,7,5),ZH),CA,0,-.105,.1,0,0,0,[.15,.055,.12]);for(let i=0;i<7;i++){const x=(i-3)*.03;die(qi,x,-.045,.226-x*x*3.4,.034+.012*(i*4%3),1,(i*3%5-2)*.08)}h.fija(qi,LIN);

 // ---------- ojos: atlas con el grande arriba y el chico abajo; el polo de la esfera es el iris
 const ot=h.px(128,128,c=>{const P=(x,y,q)=>{c.fillStyle=rgb(q);c.fillRect(x,y,1,1)};for(let k=0;k<2;k++){const ir=k?17:9,pu=k?8:0;for(let y=0;y<64;y++)for(let x=0;x<128;x++){let q;if(y<pu)q=[10,3,6];else if(y<ir){const e=(y-pu)/(ir-pu),f=((x*37)%11)/11;q=mc([214,130,64],[106,36,22],cl(e*.75+f*.45,0,1));if(y==ir-1)q=[52,14,14]}else{const e=(y-ir)/(34-ir);q=mc([226,208,176],[158,34,40],cl(Math.pow(Math.max(0,e),1.5)*1.15+azar(-.05,.05),0,1));if(y==ir)q=mc(q,[120,40,30],.6)}P(x,y+k*64,q)}
   for(let i=0;i<30;i++){let x=azar(0,128),y=40;const f=ir+2+azar(0,8);while(y>f){c.fillStyle=y<f+5?'#b04038':'#86121c';c.fillRect(((x|0)+128)%128,(y|0)+k*64,y>26?2:1,1);x+=azar(-1.3,1.3);y--}}}});
 const MO=B.MO=h.mat('oc_ojo',{map:ot,roughness:.16,envMapIntensity:1.2,emissive:'#ffffff',emissiveMap:ot,emissiveIntensity:.17,flatShading:false});
 const esf=(n,k,f)=>{const e=h.bola(1,n,k);const w=e.attributes.uv;for(let i=0;i<w.count;i++)w.setY(i,f?w.getY(i)*.5:.5+w.getY(i)*.5);e.rotateX(PI/2);return e};
 const oj=B.ojo=g(R.cabeza,...OJO);m(oj,esf(16,9),MO,0,0,0,0,0,0,RO);
 // pupila que se dilata; en el fondo hay un 8
 {const D=h.THREE,q=new D.RingGeometry(0,1,14,3),w=q.attributes.position;for(let i=0;i<w.count;i++){const r=w.getX(i)**2+w.getY(i)**2;w.setZ(i,-r)}const tx=h.px(32,32,c=>{c.fillStyle='#000';c.fillRect(0,0,32,32);c.fillStyle='#ffd9a0';for(const[x,y,w,a]of[[12,6,8,2],[10,8,3,6],[19,8,3,6],[12,14,8,3],[9,17,3,7],[20,17,3,7],[12,24,8,2]])c.fillRect(x,y,w,a)});B.MP=new D.MeshBasicMaterial({map:tx});B.pup=new D.Mesh(q,B.MP);B.pup.position.z=RO*1.004;oj.add(B.pup)}
 B.bri=new T.Mesh(h.bola(1,6,4),new T.MeshBasicMaterial({color:'#fff6ee'}));B.bri.position.set(OJO[0]-.062,OJO[1]+.075,OJO[2]+RO*.885);B.bri.scale.set(.021,.015,.006);B.bri.rotation.set(-.35,-.3,.4);R.cabeza.add(B.bri);
 const parp=()=>{const q=g(R.cabeza,...OJO),d=uv(new T.SphereGeometry(RO*1.1,14,3,0,PI*2,0,PI/2),ZL);m(q,d,CA);m(q,uv(new T.TorusGeometry(RO*1.085,.0125,3,14),ZR),CA,0,0,0,PI/2);h.fija(q,LIN);return q};
 B.pa=parp();B.pb=parp();B.pa.rotation.order=B.pb.rotation.order='ZXY';
 // chicos: 6 globos y 12 párpados en 2 dibujos
 const chg=g(R.cabeza);B.ci=new T.InstancedMesh(esf(6,5,1),MO,CHI.length);const pd=uv(new T.SphereGeometry(1.2,7,2,0,PI*2,0,PI/2),ZL);B.cp=new T.InstancedMesh(pd,CA,CHI.length*2);for(const o of[B.ci,B.cp]){o.frustumCulled=false;chg.add(o)}
 B.ch=CHI.map(([x,y,z,r])=>{const o=new T.Object3D();o.position.set(x,y,z);o.lookAt(x*2.2,y+(y-CY)*1.2,z*2+(z>0?.12:0));return{q:o.quaternion.clone(),p:o.position.clone(),r,yx:0,yy:0,dx:0,dy:0,sig:0,par:azar(1,5),ce:0}});

 // ---------- corona
 B.co=mata(g(R.cabeza),NC,JC,KC,ZT);
 B.ten=COR.map(([gr,z,l,r,c1,c2],i)=>{const an=gr*PI/180,xy=Math.sqrt(1-z*z),d=new T.Vector3(sen(an)*xy,cos(an)*xy,z),pl=new T.Vector3(-d.y,d.x,0).normalize(),ax=new T.Vector3().crossVectors(d,pl).normalize(),b=new T.Vector3(d.x*.24,CY+d.y*.225,z*.2+(z>-.3?.0:0)),f=new T.Vector3(sen(an),cos(an),z*.25-.05).normalize();return{d,f,ax,b,l,r,c1,c2,fa:i*2.17,v:.8+(i*7%5)*.12}});
 // ---------- raíces: nacen en el pecho, bajan trenzadas y se abren en el piso
 B.ra=mata(g(R.raiz),NR,JR,KR,ZT);
 const PF=[[1.13,.15],[.98,.175],[.8,.15],[.6,.135],[.42,.142],[.26,.165],[.13,.225],[.05,.315],[.024,.4],[.03,.47]];
 B.rz=[...Array(NR)].map((_,i)=>{const a0=i/NR*PI*2+.2*sen(i*3),gi=(i%2?-1:1)*(1.5+.45*sen(i*5)),L=.86+.2*((i*7%5)/4),q=[];for(let j=0;j<JR;j++){const s=j/(JR-1),f=s*(PF.length-1),k=Math.min(PF.length-2,f|0),y=mz(PF[k][0],PF[k+1][0],f-k);let r=mz(PF[k][1],PF[k+1][1],f-k);if(s>.6)r=mz(.14,r,L);r*=1+(i%2?.09:-.09)*(1-su((s-.55)*3))+.1*sen(s*11+i*2.3)*(s<.7?1:0);const w=a0+gi*(1-su(s*1.25))+su((s-.75)*4)*.35*(i%3-1);q.push([cos(w)*r,y+(i%2)*.006,sen(w)*r,1-su((s-.18)/.42),su((s-.42)/.42),s])}
  const e=q[JR-1];return{q,x:e[0],z:e[2],g:.029+.018*((i*3%4)/3),pw:null,k:1,de:[0,0],a:[0,0],al:0,fa:i*1.7}});
 // centro oscuro del tronco
 const no=h.mat('oc_centro',{color:'#2a0d1a',roughness:.75});{const p=g(R.torso);m(p,h.torno([[.12,-.12],[.13,.1],[.14,.3],[.14,.4]],8),no);m(p,uv(h.bola(1,8,5),ZH),CA,0,.43,-.01,0,0,0,[.21,.11,.18]);
  for(const s of[-1,1]){m(p,tb([[s*.06,.2,.05],[s*.13,.33,.07],[s*.235,.4,.0]],[.03,.06,.062],3,5,ZA),CA);m(p,tb([[s*.05,.16,-.07],[s*.12,.31,-.08],[s*.235,.38,-.01]],[.03,.055,.055],3,5,ZA),CA)}h.fija(p,LIN)}m(R.cad,h.torno([[.19,-.72],[.13,-.5],[.115,-.2],[.12,.04]],8),no);

 // ---------- brazos nervudos
 R.brazos.forEach((b,i)=>{const e=b.e,A=R.M.brazo,F=R.M.ante,t=(p,pts,ra,s=4,n=4,z=ZA)=>m(p,tb(pts,ra,s,n,z),CA);
  t(b.hombro,[[-e*.09,.035,0],[0,.02,0],[e*.012,-.08,.0],[0,-A*.6,0],[0,-A-.01,0]],[.05,.066,.052,.04,.036],5,5);
  t(b.hombro,[[-e*.03,.05,.035],[e*.035,-.06,.035],[e*.02,-A*.6,.028],[-e*.01,-A,.018]],[.022,.033,.026,.012]);
  t(b.hombro,[[e*.03,-.1,-.02],[e*.085,-.12,-.035],[e*.1,-.07,-.05]],[.016,.009,.001],2,3,ZR);
  t(b.codo,[[0,.02,0],[0,-.07,0],[0,-F*.6,0],[0,-F-.01,0]],[.036,.044,.032,.024],5,5);t(b.codo,[[e*.02,.01,.02],[e*.03,-.08,.02],[e*.0,-F*.7,.022],[-e*.01,-F,.012]],[.014,.028,.016,.008]);t(b.codo,[[-e*.02,0,-.018],[-e*.024,-.1,-.018],[0,-F*.9,-.014]],[.014,.024,.007]);
  t(b.codo,[[0,.0,-.02],[0,.035,-.07],[0,.09,-.085]],[.024,.013,.001],3,4,ZD);
  m(b.codo,uv(h.bola(.043,6,4),ZA),CA);m(b.hombro,uv(h.bola(.062,6,4),ZA),CA,-e*.05,.02,0);
  m(b.muneca,uv(h.bola(1,6,5),ZA),CA,0,-.003,.045,0,0,0,[.05,.023,.056]);for(let j=0;j<4;j++)t(b.muneca,[[(j-1.5)*.012,.01,-.01],[(j-1.5)*.02,.017,.05],[(j-1.5)*.023,.006,.088]],[.007,.009,.011],2,3);
  for(const o of[b.hombro,b.codo,b.muneca])h.fija(o,LIN)});
 // dedos: 20 falanges con garra, en 4 dibujos
 {const fa=(...L)=>{const q=new T.Group();L.forEach(x=>m(q,x,CA));const c=h.contorno(q.children.slice(),q,LIN);h.junta(q,[CA]);return[q.children.find(o=>!o.userData.cont).geometry,c.geometry]};
  const A=fa(tb([[0,0,-.004],[0,.004,.02],[0,0,.044]],[.0115,.0125,.0125],2,4,ZA)),C=fa(tb([[0,0,-.004],[0,.002,.02],[0,-.002,.038]],[.012,.0115,.008],2,4,ZA),tb([[0,.001,.03],[0,.002,.052],[0,-.014,.078]],[.009,.0075,.0006],2,3,ZD));
  const gd=g(R.raiz);B.fa=[A,C].map(q=>q.map((G,k)=>{const o=new T.InstancedMesh(G,k?tinta:CA,10);o.frustumCulled=false;if(k)o.userData.cont=1;else o.castShadow=true;gd.add(o);return o}))}

 // ---------- taco de hueso con alambre de púas
 const hu=h.px(16,64,c=>{for(let y=0;y<64;y++)for(let x=0;x<16;x++){const k=((x*5+y*3)%13)/13;c.fillStyle=rgb(mc([226,204,150],[150,112,66],(k>.8?.6:k*.2)+(y%21<1?.6:0)));c.fillRect(x,y,1,1)}}),MB=h.mat('oc_hueso',{map:hu,roughness:.7,emissive:'#6a5030',emissiveIntensity:.16}),MA=h.mat('oc_alambre',{color:'#4a3a34',metalness:.5,roughness:.5});
 m(R.taco,h.torno([[.0,.004],[.0062,.004],[.008,.4],[.012,.75],[.0105,.8],[.0145,.86],[.0155,1.2],[.019,1.38],[.0,1.4]],6),MB,0,0,0,PI/2);for(const s of[-1,1])m(R.taco,h.bola(.026,5,4),MB,s*.019,0,1.41,0,0,0,[1,.9,1.15]);
 m(R.taco,h.cil(.0068,.0068,.014,6),MA,0,0,.006,PI/2);for(const[z,n]of[[.62,4],[1.0,5]]){const q=[];for(let i=0;i<=n*4;i++)q.push([cos(i*PI/2)*.02,sen(i*PI/2)*.02,z+i*.0063]);m(R.taco,h.tubo(q,.0028,n*4,3),MA);for(let i=0;i<n;i++)m(R.taco,h.cono(.004,.03,3),MA,cos(i*2.1)*.026,sen(i*2.1)*.026,z+i*.024,0,0,i*2.1-PI/2)}h.fija(R.taco,.0055);
 B.v=[0,1,2,3].map(()=>new T.Vector3());B.m=new T.Matrix4();B.i=new T.Matrix4();B.n=new T.Matrix4();B.q=new T.Quaternion();B.q2=new T.Quaternion();B.e=new T.Euler();B.s=new T.Vector3();B.pt=new Float32Array(JR*3)};

const anillo=(M,o,px,py,pz,ux,uy,uz,vx,vy,vz,r)=>{const{P,N,K}=M;for(let k=0;k<=K;k++){const w=k/K*PI*2,c=cos(w),s=sen(w),x=ux*c+vx*s,y=uy*c+vy*s,z=uz*c+vz*s;P[o]=px+x*r;N[o++]=x;P[o]=py+y*r;N[o++]=y;P[o]=pz+z*r;N[o++]=z}return o};

function corona(t,E){const M=B.co,s=S,am=E.quieto?.35:1,vel=1+s.eriza*1.2+(E.ph==3?.35:0)+(E.ph==2?.15:0);S.ft+=S.dt*vel;const f=S.ft;let o=0;
 const pk=s.toca>.01&&s.pt;
 for(let i=0;i<NC;i++){const q=B.ten[i],es=1-s.eriza*.8,mp=pk&&(i==7||i==8&&s.toca>1)?Math.min(1,s.toca):0;
  let dx=mz(q.d.x,q.f.x,s.eriza),dy=mz(q.d.y,q.f.y,s.eriza)-s.cae*.5,dz=mz(q.d.z,q.f.z,s.eriza)+mp*1.4,l=Math.hypot(dx,dy,dz);dx/=l;dy/=l;dz/=l;const ax=q.ax.x,ay=q.ax.y,az=q.ax.z;
  let px=q.b.x,py=q.b.y,pz=q.b.z+mp*.12;l=ax*dx+ay*dy+az*dz;let ux=ax-dx*l,uy=ay-dy*l,uz=az-dz*l;l=Math.hypot(ux,uy,uz)||1;ux/=l;uy/=l;uz/=l;
  const paso=q.l/(JC-1)*(1+s.eriza*.12+s.sube*.12-s.riza*.12+mp*1.1);
  for(let j=0;j<JC;j++){const e=j/(JC-1),vx=dy*uz-dz*uy,vy=dz*ux-dx*uz,vz=dx*uy-dy*ux;o=anillo(M,o,px,py,pz,ux,uy,uz,vx,vy,vz,q.r*Math.pow(1-e,.75)*(j?1:1.35)*(1+s.riza*.12)+.0025);
   if(j==JC-1)break;px+=dx*paso;py+=dy*paso;pz+=dz*paso;
   // giro sobre su eje de rizo + ola que corre hacia la punta
   const w1=e<.5?sen(e*2*PI)*.31:0,w2=e>.38?(e-.38)*.72:0,on=e*am;let a=(q.c1*w1*es+q.c2*w2*(1-s.eriza*.55)*(1-s.cae*.6))*(1-mp)+Math.sign(q.c2)*s.riza*(.1+e*.5)+(sen(f*1.25*q.v+q.fa-e*4.5)*.17+s.eriza*sen(f*5+q.fa-e*6)*.15)*on+s.onda*sen(t*11-i*.8-e*5)*.3*e+s.tiembla*sen(t*41+i*2.3+j)*.12;
   const b=(cos(f*.95*q.v+q.fa*1.6-e*4)*.15*on+s.tiembla*cos(t*37+i*1.7+j)*.09);
   // u es el eje del rizo: girar sobre u mueve d hacia v
   let c=cos(a),n=sen(a);dx=dx*c-vx*n;dy=dy*c-vy*n;dz=dz*c-vz*n;c=b;dx+=ux*c;dy+=uy*c;dz+=uz*c;
   const g=s.cae*.34+(E.v||0)*0;dy-=g;dz-=s.va*.09*e;dx+=s.gx*e*.1;
   if(mp){let x=s.px-px,y=s.py-py,z=s.pz-pz;l=Math.hypot(x,y,z)||1;const k=mp*(.18+e*.75);dx+=x/l*k;dy+=y/l*k+(1-e)*.12*mp;dz+=z/l*k}
   // que no se meta en la cabeza
   {const x=px,y=py-.24,z=pz;l=Math.hypot(x,y,z);if(l<.33&&j>0){const k=(.33-l)*4/l;dx+=x*k;dy+=y*k;dz+=z*k}}
   l=1/(Math.hypot(dx,dy,dz)||1);dx*=l;dy*=l;dz*=l;l=ux*dx+uy*dy+uz*dz;ux-=dx*l;uy-=dy*l;uz-=dz*l;l=1/(Math.hypot(ux,uy,uz)||1);ux*=l;uy*=l;uz*=l}}
 M.p.needsUpdate=M.o.needsUpdate=true}

function raices(t,dt,E,P,R){const M=B.ra,X0=R.raiz.position.x,Z0=R.raiz.position.z,c=cos(E.yaw),n=sen(E.yaw),mt=B.m.copy(R.raiz.matrixWorld).invert().multiply(R.torso.matrixWorld).elements,am=E.quieto?.3:1,pt=B.pt;let o=0,an=0;for(const r of B.rz)if(r.k<1)an++;
 const vx=X0-S.x0,vz=Z0-S.z0;S.x0=X0;S.z0=Z0;const ux=dt?cl(vx/dt,-2,2)*.16:0,uz=dt?cl(vz/dt,-2,2)*.16:0,hu=Math.max(0,-P.cad[1]-.05);
 for(let i=0;i<NR;i++){const r=B.rz[i],tx=X0+r.x*c+r.z*n,tz=Z0-r.x*n+r.z*c;
  // la punta queda clavada en el piso; cuando el cuerpo se aleja se alza y repta al sitio nuevo
  if(!r.pw||Math.hypot(tx-r.pw[0],tz-r.pw[1])>1.4){r.pw=[tx,tz];r.k=1}
  if(r.k>=1&&(an<7||Math.hypot(tx-r.pw[0],tz-r.pw[1])>.28)&&Math.hypot(tx-r.pw[0],tz-r.pw[1])>.075+.035*(i%3)){r.k=0;r.de[0]=r.pw[0];r.de[1]=r.pw[1];an++}
  if(r.k<1){r.k=Math.min(1,r.k+dt/(E.v>.8?.2:.3));const k=su(r.k);r.pw[0]=mz(r.de[0],tx+ux,k);r.pw[1]=mz(r.de[1],tz+uz,k);r.al=sen(r.k*PI)*.075}else r.al=0;
  const wx=r.pw[0]-X0,wz=r.pw[1]-Z0,fx=wx*c-wz*n-r.x,fz=wx*n+wz*c-r.z;
  for(let j=0;j<JR;j++){const q=r.q[j],e=q[5],a=j*3,on=am*(sen(t*1.5+r.fa-e*7)*.012+(E.v>.1?sen(t*7+r.fa-e*6)*.012:0))*e*(1-e*.3)+S.tiembla*sen(t*39+i+j)*.004;let x=q[0],y=q[1],z=q[2];
   if(q[3]>0){const Y=y-CIN,X=mt[0]*x+mt[4]*Y+mt[8]*z+mt[12],W=mt[1]*x+mt[5]*Y+mt[9]*z+mt[13],Q=mt[2]*x+mt[6]*Y+mt[10]*z+mt[14];x=mz(x,X,q[3]);y=mz(y,W,q[3]);z=mz(z,Q,q[3])}
   const an_=1+hu*1.3*q[4]*(1-e*.5);x=x*an_+fx*q[4]+on*2*cos(r.fa);z=z*an_+fz*q[4]+on*2*sen(r.fa);y+=r.al*q[4]*(.4+sen(e*PI)*.8)+(e>.9?(sen(t*1.1+r.fa)*.5+.5)*.03*am+S.sube*.05+S.riza*.05:0)+Math.max(0,on)*.5;if(y<.016)y=.016+(.016-y)*.05;pt[a]=x;pt[a+1]=y;pt[a+2]=z}
  let ax=cos(r.fa),ay=0,az=sen(r.fa);for(let j=0;j<JR;j++){const a=j*3,p=Math.max(0,j-1)*3,q=Math.min(JR-1,j+1)*3,e=j/(JR-1);let dx=pt[q]-pt[p],dy=pt[q+1]-pt[p+1],dz=pt[q+2]-pt[p+2],l=1/(Math.hypot(dx,dy,dz)||1);dx*=l;dy*=l;dz*=l;l=ax*dx+ay*dy+az*dz;ax-=dx*l;ay-=dy*l;az-=dz*l;l=1/(Math.hypot(ax,ay,az)||1);ax*=l;ay*=l;az*=l;
   o=anillo(M,o,pt[a],pt[a+1],pt[a+2],ax,ay,az,dy*az-dz*ay,dz*ax-dx*az,dx*ay-dy*ax,(r.g*(.95+.35*sen(e*PI))*Math.pow(1-e*e*e,.8)+.003)*(1+.07*sen(t*2.2-e*9+r.fa)))}}
 M.p.needsUpdate=M.o.needsUpdate=true}

function ojos(t,dt,E,P,R){const s=S,q=P.T,g=E.g||{},v=B.v[0],roll=g.mode=='roll'&&g.b;
 // blanco: la bola más rápida sin soltarla; si no, saltos cortos entre tú, la blanca y la mesa
 if(q.mira)s.bl=q.mira;else if(!roll&&E.apunta&&E.tiro>.25&&E.mira){s.bl=E.mira;s.bs=t+.3/* la blanca y por dónde va a ir */}else if(roll){s.bl=g.b;s.bs=t+.3}else if(t>s.bs){const a=Math.random();s.bs=t+.5+Math.random()*1.9;s.bl=E.estado=='tira'?(a<.6&&g.blanca||[E.x*.1,0,E.z*.1]):a<.45?[E.cam[0]*4,2.3,E.cam[1]*4]:a<.8&&g.blanca?g.blanca:[(Math.random()-.5)*1.4,0,(Math.random()-.5)*2.6]}
 R.cabeza.updateMatrixWorld(true);R.cabeza.worldToLocal(v.set(s.bl[0],s.bl[1],s.bl[2]));v.x-=OJO[0];v.y-=OJO[1];v.z-=OJO[2];
 const ty=cl(Math.atan2(v.x,Math.max(.05,v.z)),-.5,.5),tp=cl(-Math.atan2(v.y,Math.hypot(v.x,v.z)),-.36,.42),k=1-Math.exp(-dt*(roll?20:34));s.oy=mz(s.oy,ty,k);s.op=mz(s.op,tp,k);const tm=(E.quieto?0:.012)*sen(t*23)*sen(t*3.1);
 B.ojo.rotation.set(mz(s.op,-1.05,s.blanco),s.oy*(1-s.blanco)+tm+s.gira*sen(t*9)*.35,s.blanco*.4,'YXZ');
 // iris: respira, se cierra al apuntar
 const ir=cl(s.iris*(1+.06*sen(t*2.3))*(1-.38*E.tiro)+(E.ph==3?.12:0),.3,2.3)*.034;B.pup.scale.set(ir,ir,ir*ir/(2*RO)*1.05);const b8=cl(s.och,0,1);B.MP.color.setRGB(b8,b8,b8);B.MO.emissiveIntensity=.17+(E.ph==3?.14:E.ph==2?.06:0)+s.eriza*.15-s.blanco*.12;
 // párpados
 s.pq-=dt;if(s.pq<0){s.pt0=0;s.pq=2.4+Math.random()*4}s.pt0+=dt;const pe=s.pt0<.24?1-sen(cl(s.pt0/.24,0,1)*PI):1,ab=s.par*pe,en=1-E.tiro*.42;
 B.pa.rotation.set(-mz(-.09,.6,ab*en),0,-.05);B.pb.rotation.set(PI+mz(.09,.52,ab*(1-s.inf*.85)*(1-E.tiro*.25)),0,.03);B.bri.visible=ab*en>.72&&s.blanco<.5;
 // ojos chicos: cada uno mira lo suyo
 const M=B.n,Q=B.q,Q2=B.q2,e=B.e,z=B.s;for(let i=0;i<CHI.length;i++){const c=B.ch[i];c.sig-=dt;if(c.sig<0){c.sig=.3+Math.random()*2.6;c.dx=(Math.random()-.5)*1.2;c.dy=(Math.random()-.5)*.9}const f=1-Math.exp(-dt*22);c.yx=mz(c.yx,c.dx,f);c.yy=mz(c.yy,c.dy,f);c.par-=dt;if(c.par<-.2)c.par=1.5+Math.random()*5;const pc=c.par<0?1-sen(-c.par/.2*PI):1,a=(s.uno>.5&&i==2?1.05:s.chi*(1-.0*i))*pc;
  Q2.setFromEuler(e.set(mz(c.yy,-1,s.blanco)+s.gira*cos(t*11+i)*.7,c.yx+s.gira*sen(t*11+i)*.7,0,'YXZ'));M.compose(c.p,Q.copy(c.q).multiply(Q2),z.setScalar(c.r));B.ci.setMatrixAt(i,M);
  for(let j=0;j<2;j++){Q2.setFromEuler(e.set(j?PI+mz(.1,.62,a):-mz(-.1,.75,a),0,0,'XYZ'));M.compose(c.p,Q.copy(c.q).multiply(Q2),z.setScalar(c.r));B.cp.setMatrixAt(i*2+j,M)}}
 B.ci.instanceMatrix.needsUpdate=B.cp.instanceMatrix.needsUpdate=true}

function dedos(R){B.i.copy(R.raiz.matrixWorld).invert();R.brazos.forEach((b,i)=>{b.muneca.updateMatrixWorld(true);b.dedos.forEach((f,j)=>{for(let k=0;k<2;k++){B.n.multiplyMatrices(B.i,(k?f.b:f.a).matrixWorld);for(const o of B.fa[k])o.setMatrixAt(i*5+j,B.n)}})});for(const L of B.fa)for(const o of L)o.instanceMatrix.needsUpdate=true}

// derretirse e imponerse se quedan puestos al final de la partida
const derrite=(P,w,t)=>{P.cad[1]-=.4*w;P.torso[0]+=.22*w;P.torso[2]+=.1*w;P.cabeza[0]+=.12*w;P.cabeza[2]+=.24*w;P.boca=Math.max(P.boca,.55*w);const q=P.T;q.cae=w;q.blanco=w;q.par=mz(q.par,.62,w);q.chi=mz(q.chi,.35,w);q.iris=mz(q.iris,.45,w);q.tiembla=.25*w*(1-w*.6);P.mano[0].p=mix(P.mano[0].p,[-.5,.16,.3],w);P.mano[0].r=mix(P.mano[0].r,[.15,-.4,0],w);P.mano[1].p=mix(P.mano[1].p,[.46,.66,.24],w)};
const impone=(P,w,t)=>{P.cad[1]+=.1*w;P.torso[0]-=.1*w;P.cabeza[0]-=.05*w;const q=P.T;q.eriza=Math.max(q.eriza,w);q.sube=w;if(S&&w>.3)q.mira=mio(S.E);q.par=mz(q.par,1.3,w);q.iris=mz(q.iris,1.9,w);q.och=w;q.chi=mz(q.chi,1.25,w);P.boca=Math.max(P.boca,(.35+.25*sen(t*2))*w);P.mano[0].p=mix(P.mano[0].p,[-.52,1.46+.03*sen(t*2),.3],w);P.mano[0].r=mix(P.mano[0].r,[-.9,-.3,0],w);P.mano[0].cierre=mz(.3,.12,w);P.mano[1].p=mix(P.mano[1].p,[.5,1.2,.26],w)};
const mio=E=>[E.cam[0]*3.6,1.9,E.cam[1]*3.6];

// un gesto cortado para tirar: lo que quedaba de él se va en 0,35 s. guarda() en cada gesto, resta() al final de la capa
const canal=P=>[P.cad,P.cadR,P.torso,P.cuello,P.cabeza,P.mano[0].p,P.mano[0].r,P.mano[0].codo,P.mano[1].p,P.mano[1].r],guarda=(P,E,b)=>{E.qda={t:E.t,d:canal(P).map((a,i)=>a.map((v,j)=>v-b[i][j]))}},
 resta=(P,E)=>{const q=E.qda,u=q&&!E.gesto?1-su((E.t-q.t)/.35):0;if(u>0)canal(P).forEach((a,i)=>a.forEach((v,j)=>{a[j]+=q.d[i][j]*u}))};
JEFES.ocho={medidas:{cintura:CIN,torso:.42,hombro:.23,cuello:.04,brazo:.35,ante:.36},ruta:{x:1.3,z:1.94},paso:.5,pausa:5,sinPiernas:true,cadaOcio:14,cuerpo,tiro:{inclina:.8,puente:.92,codoAgarre:[1,.4,-.1]},voz:{f:54,ty:'sawtooth',v:.028},
capa(P,t,dt,E){const q=P.T=caras(),m=cl((E.v||0)/.5,0,1.3),k=E.quieto?.3:1;if(S&&S.E!=E)S=null;if(E.gesto&&E.apunta&&(E.meta==null||E.falta<.35))E.gesto=null;/* al llegar a tirar se corta el gesto; lo que quedaba se va de a poco */
 // ondula: la cadera va para un lado y la cabeza para el otro
 const o=t*(1.05)+m*0,on=.022+.03*m,f=E.paso_=(E.paso_||0)+dt*(1.1+m*3.2);P.cad[0]+=sen(f)*on*.8*k;P.cad[1]+=(sen(f*2)*.008*(1+m)+.004)*k;P.cadR[2]+=sen(f-.5)*on*k;P.torso[1]*=.4;P.torso[2]+=-sen(f-1.1)*on*2.1*k;P.torso[0]+=cos(f*.7)*.02*k-.03+m*.05;P.cabeza[2]+=sen(f-1.9)*on*1.9*k;P.cabeza[1]*=1;
 P.mano[0]={p:[-.45+sen(t*.9)*.015,.86+sen(t*1.3)*.02,.2+sen(f)*.05*m],r:[.95+sen(t*.8)*.1,.15,0],cierre:[0,1,2,3,4].map(j=>.32+.2*sen(t*1.9-j*.75)*k),codo:[-.8,.1,-.5]};
 P.mano[1].p=[.45,1.03+sen(t*1.3)*.012,.22+sen(f+1)*.02*m];P.mano[1].codo=[.8,-.1,-.5];
 // al tirar se estira sobre sus raíces y asoma el ojo por encima del taco: sin eso el hombro queda a la altura de la mesa
 if(E.tiro>0){const w=su(E.tiro);P.cad[1]+=.31*w;P.cad[0]*=1-.7*w;P.torso[2]*=1-.7*w;P.cadR[2]*=1-.7*w;P.cabeza[2]*=1-.6*w;P.cuello[0]-=.1*w;q.sube=.35*w}
 if(E.ph===0){q.par=.72;q.cae=.18;q.iris=.8;P.torso[0]+=.08}
 if(E.habla>0){q.tiembla=.16+E.boca*.3;q.par+=E.boca*.1;q.iris+=.12;P.cabeza[0]-=E.boca*.03}
 resta(P,E);
 if(E.ev=='pierde')derrite(P,su((t-E.evT)/2.2),t);else if(E.ev=='gana')impone(P,su((t-E.evT)/1.1),t)},
al(t,dt,E,P,R){if(!S||S.E!=E){S={...caras(),E,ft:0,x0:E.x,z0:E.z,yw:E.yaw,oy:0,op:0,bl:[0,0,0],bs:0,pq:2,pt0:9,va:0,gx:0,px:0,py:0,pz:0,pt:0};B.rz.forEach(r=>{r.pw=null})}
 const s=S,q=P.T||caras(),k=1-Math.exp(-dt*11);s.dt=dt;for(const n of['par','inf','iris','eriza','riza','tiembla','cae','onda','toca','sube','chi','gira','blanco','och'])s[n]=mz(s[n],q[n],n=='par'?1-Math.exp(-dt*22):n=='toca'?1-Math.exp(-dt*5):k);s.uno=q.uno>=0?1:0;
 s.va=mz(s.va,E.v||0,1-Math.exp(-dt*4));let dy=E.yaw-s.yw;dy=Math.atan2(sen(dy),cos(dy));s.yw=E.yaw;s.gx=mz(s.gx,cl(-dy/Math.max(dt,.001),-4,4),1-Math.exp(-dt*5));
 ojos(t,dt,E,P,R);if(q.punta){const v=B.v[1].set(...q.punta);R.cabeza.worldToLocal(v);s.px=v.x;s.py=v.y;s.pz=v.z;s.pt=1}
 corona(t,E);raices(t,dt,E,P,R);dedos(R)},
gestos:{
 parpadeo(P,k,w){const c=k<.35?su(k/.3):su((1-k)/.35);P.T.par=1-c;P.T.chi=k>.5?1:1-su((k-.12)*5);P.cabeza[0]+=.1*w;P.cuello[0]+=.05*w},
 dilata(P,k,w,E){P.mira=P.T.mira=mio(E);P.T.iris=1+1.05*w;P.T.par=1+.2*w;P.T.och=su((k-.3)*4)*w;P.torso[0]+=.14*w;P.cabeza[2]+=.16*w;P.T.riza=.12*w},
 melena(P,k,w,E){const t=E.t;P.T.eriza=w;P.T.sube=w;P.T.par=1+.3*w;P.T.iris=mz(1,.55,w);P.T.tiembla=.45*w;P.T.chi=1+.2*w;P.boca=Math.max(P.boca,.9*w);P.cad[1]+=.06*w;P.torso[0]+=(-.16+.3*su((k-.2)*4))*w;P.cabeza[1]+=sen(t*26)*.07*w;P.cabeza[2]+=sen(t*31)*.04*w;P.mano[0].p=mix(P.mano[0].p,[-.53,1.42,.24],w);P.mano[0].r=mix(P.mano[0].r,[-.8,-.3,0],w);P.mano[0].cierre=mz(.3,.15,w);P.mano[1].p=mix(P.mano[1].p,[.52,1.16,.26],w)},
 camina8(P,k,w,E){const a=k*3,p=a-Math.floor(a),n=[E.x*mz(.62,.42,k),.1+.13*sen(p*PI),E.z*mz(.72,.55,k)];P.mira=P.T.mira=n;P.T.punta=n;P.T.toca=w;P.T.iris=mz(1,.7,w);P.T.inf=.35*w;P.torso[0]+=.3*w;P.cabeza[2]-=.12*w;P.mano[0].p=mix(P.mano[0].p,[-.36,1.12,.42],w);P.mano[0].r=mix(P.mano[0].r,[.4,0,0],w);P.mano[0].cierre=[0,1,2,3,4].map(j=>mz(.3,.35+.45*sen(k*26-j*1.6),w))},
 ruge(P,k,w,E){const a=su(k/.25)*(1-su((k-.25)/.12)),b=su((k-.25)/.12)*w,t=E.t;P.torso[0]+=-.18*a+.24*b;P.cabeza[0]+=-.22*a-.1*b;P.boca=Math.max(P.boca,b);P.T.par=mz(mz(1,.4,a),1.2,b);P.T.eriza=.55*b;P.T.tiembla=.8*b;P.cabeza[1]+=sen(t*34)*.035*b;P.mano[0].p=mix(P.mano[0].p,[-.5,1.0,.36],w);P.mano[0].cierre=mz(.3,.7,b)},
 dormido(P,k,w){const s=w*(1-su((k-.86)*12)),r=sen(k*14)*.02;P.T.par=1-s;P.T.chi=1-s;P.T.uno=k>.4&&k<.86?1:-1;P.T.cae=.4*s;P.cabeza[2]+=.2*s;P.cabeza[0]+=(.16+r)*s;P.torso[0]+=.08*s;P.cad[1]-=(.05+r*.5)*s;P.T.iris=mz(1,.5,s);if(k>.86)P.T.par=1.25},
 duele(P,k,w,E){const g=su(k/.1)*(1-su((k-.5)/.5));P.T.riza=w;P.T.par=mz(1,.1,g);P.T.inf=g;P.T.chi=mz(1,.15,g);P.T.tiembla=.4*g;P.torso[0]-=.2*g;P.torso[1]+=.22*w;P.cabeza[1]+=.2*g;P.cabeza[0]+=.18*w;P.cad[1]-=.06*w;P.boca=Math.max(P.boca,.5*g);P.mano[0].p=mix(P.mano[0].p,[-.12,1.41,.5],w);P.mano[0].r=mix(P.mano[0].r,[-.35,PI/2,PI/2],w);P.mano[0].cierre=mz(.3,.22,w);P.mano[0].codo=mix(P.mano[0].codo,[-1,-.3,.1],w)},
 asoma(P,k,w,E){P.mira=P.T.mira=[E.x*.3,0,E.z*.35];P.torso[0]+=.34*w;P.cabeza[2]+=sen(k*7)*.12*w;P.T.par=1+.16*w;P.T.iris=mz(1,1.55,w);P.T.sube=.4*w;P.mano[0].p=mix(P.mano[0].p,[-.4,1.0,.5],w);P.mano[0].r=mix(P.mano[0].r,[.15,.2,0],w)},
 rie(P,k,w,E){const a=Math.abs(sen(k*PI*6));P.T.onda=w;P.T.inf=.75*w;P.T.par=mz(1,.8,w);P.boca=Math.max(P.boca,(.25+.55*a)*w);P.cad[1]+=.03*a*w;P.torso[0]-=(.08-.06*a)*w;P.cabeza[2]+=sen(k*PI*6)*.06*w;P.T.gira=.35*w;P.mano[0].p=mix(P.mano[0].p,[-.42,.98+.03*a,.3],w)},
 teVeo(P,k,w,E){const b=su((k-.42)*6);P.mira=P.T.mira=mio(E);P.mano[0].p=mix(P.mano[0].p,mix([-.22,1.42,.5],[-.22,1.27,.62],b),w);P.mano[0].r=mix(P.mano[0].r,mix([-.4,.75+PI*.55,0],[-.42,.1,0],b),w);P.mano[0].cierre=[.05,mz(.3,.95,w),mz(.3,.95,w),mz(.3,.95,w),mz(.3,.7,w)];P.T.iris=mz(1,1.35,b*w);P.T.inf=.3*w;P.cabeza[2]-=.1*w},
 locos(P,k,w){P.T.gira=w;P.T.par=1+.15*w;P.T.riza=.25*w;P.cabeza[2]+=sen(k*22)*.05*w},
 crece(P,k,w,E){impone(P,w*.75,E.t);P.T.och=0},
 derrite(P,k,w,E){derrite(P,Math.min(w,su(k/.4)),E.t)},
 impone(P,k,w,E){impone(P,w,E.t)}},
reac:{entra:{g:'melena',d:2.6},metes:['duele','parpadeo'],metesVarias:{g:'duele',d:2.2},fallas:['rie','parpadeo',{g:'dilata',d:2}],falta:'rie',blanca:{g:'rie',d:2.2},tuOcho:{g:'dilata',d:2.6},suTurno:['teVeo','crece'],mete:['rie','ruge'],falla:['locos','ruge'],suFalta:'locos',suOcho:{g:'dilata',d:2.4},jugada:{g:'camina8',d:3},fase2:{g:'melena',d:2.8},fase3:{g:'melena',d:3.2},quiebra:{g:'duele',d:3}},
ocio:['dormido','asoma','teVeo','parpadeo','dilata','locos'],
frases:{
 entra:[$L('Ya estabas cayendo. Ahora se nota.'),$L('Treinta años abierto. Todos para verte.'),$L('Este es el fondo. La mesa va incluida.'),$L('Pasa. La fosa ya cerró por arriba.')],
 metes:[$L('Cayó donde yo vivo.'),$L('La oí llegar.'),$L('Esa era mía. Todas son mías.'),$L('Una menos arriba. Una más conmigo.'),$L('Duele poco. Me acordaré mucho.'),$L('Sigue. Alimentas lo que te mira.'),$L('La fosa dice gracias. Yo no.')],
 metesVarias:[$L('Tantas de golpe. Se me nubló el ojo.'),$L('Me hiciste parpadear. Es un error.'),$L('Comí de más. La culpa es tuya.')],
 fallas:[$L('Vi ese fallo antes que tú.'),$L('La tronera te vio y se cerró.'),$L('Ni la bola quiere bajar contigo.'),$L('La mesa tembló. O fue tu mano.'),$L('Aquí abajo nadie oyó caer nada.'),$L('Todo cae. Menos eso.'),$L('Siete ojos y ninguno se sorprendió.')],
 falta:[$L('Hasta las reglas caen aquí.'),$L('Eso no lo perdona ni la fosa.'),$L('Un error. Lo guardo con los otros.')],
 blanca:[$L('La blanca bajó a verme.'),$L('Me mandaste la blanca. Qué detalle.'),$L('Pálida y redonda. Creí que era un ojo.')],
 tuOcho:[$L('Solo queda la 8. Solo quedo yo.'),$L('Llegaste a mí. Mírame bien.'),$L('La 8 también te está mirando.')],
 suTurno:[$L('No parpadees. Yo no lo haré.'),$L('Ahora baja algo tuyo.'),$L('Casi nunca fallo. Casi.'),$L('Veo la línea. Siempre la veo.'),$L('Quieta la mesa. Voy yo.'),$L('Este taco era de alguien.')],
 mete:[$L('Cae. Todo cae.'),$L('Otra que vuelve a casa.'),$L('Ni la miré. Miraba tu cara.'),$L('El fondo tenía hambre.'),$L('La fosa y yo comemos juntos.'),$L('Se oye lindo cuando baja, ¿no?')],
 falla:[$L('Parpadeé.'),$L('Se me metió algo en el ojo. Tú.'),$L('La fosa hoy no tiene hambre.'),$L('Un ojo chico me distrajo.'),$L('Guarda este momento. No se repite.'),$L('Tembló de más. Es mi mesa, ya sé.')],
 suFalta:[$L('Tengo siete ojos. Ninguno vio eso.'),$L('La fosa también tropieza.'),$L('Eso no pasó. Yo decido qué se vio.')],
 suOcho:[$L('Voy por la 8. Voy por mí.'),$L('Falta la última. Lleva mi nombre.'),$L('Mira cómo vuelvo a casa.')],
 jugada:[$L('La 8 camina. Yo solo la llamo.'),$L('Se movió sola. Eso dicen todos.'),$L('¿Ese era tu tiro? Ya no.'),$L('Ven, chiquita. Tápale la vista.')],
 fase2:[$L('Te devuelvo tres. No me cayeron bien.'),$L('Las troneras se cierran. Yo me abro.'),$L('Suben tres tuyas. Baja tu suerte.')],
 fase3:[$L('Otras tres suben. Y la niebla también.'),$L('Ya casi no verás tu línea. Yo sí.'),$L('Ahora miro con todos los ojos.')],
 quiebra:[$L('La mesa ya no tiembla. Tiemblo yo.'),$L('Se me vació la fosa.'),$L('Me dejaste sin fondo. A mí.')],
 gana:[$L('Siempre hay sitio aquí abajo.'),$L('Caíste. Te dije que todos caen.'),$L('Acomódate. Yo sigo mirando.')],
 pierde:[$L('Por fin... un poco de sueño.'),$L('La silla queda vacía. Cuídala.'),$L('Me cierro. La fosa no.')],
 ocio:[$L('Te estoy viendo.'),$L('Baja un poco más.'),$L('No duermo. Practico.'),$L('Piensa. La fosa no tiene reloj.'),$L('Abajo hay más bolas que arriba.'),$L('¿Oyes eso? Es la mesa respirando.'),$L('Uno de mis ojos te tiene cariño.'),$L('Las flores no eran para ti.')]}};
// si un gesto corta a otro, lo que quedaba del anterior se va en 0,3 s en vez de saltar
{const Z={q:null,t:-9,t0:0,d:null,r:null},cn=P=>[P.cad,P.cadR,P.torso,P.cuello,P.cabeza,P.mano[0].p,P.mano[0].r,P.mano[1].p,P.mano[1].r],G=JEFES.ocho.gestos;
for(const n in G){const f=G[n];G[n]=(P,k,w,E)=>{const b=cn(P).map(a=>a.slice()),b0=canal(P).map(a=>a.slice());f(P,k,w,E);const c=cn(P);if(Z.q!==E.gesto){Z.r=Math.abs(E.t-Z.t)<.12?Z.d:null;Z.q=E.gesto;Z.t0=E.t}const u=Z.r?1-su((E.t-Z.t0)/.3):0;if(u>0)c.forEach((a,i)=>{for(let j=0;j<3;j++)a[j]+=Z.r[i][j]*u});Z.d=c.map((a,i)=>[a[0]-b[i][0],a[1]-b[i][1],a[2]-b[i][2]]);Z.t=E.t;guarda(P,E,b0)}}}
}
