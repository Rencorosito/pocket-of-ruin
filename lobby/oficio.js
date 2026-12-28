// ============ OFICIO: lo que el cantinero hace en la barra ============
// Pulir un vaso, limpiar, servir, brindar, agitar la coctelera, saludar con el sombrero, jugar con la bola 8 y con una moneda.
// Cada mano sigue una pista de claves (posición del agarre + giro + cierre); los objetos van en la mano real, apoyados o en el aire.
// BAR.haz('pulir'|'limpiar'|'servir'|'brindar'|'coctelera'|'sombrero'|'bola'|'moneda') pide una acción; S.accion dice cuál corre.
{
const B=BAR,D='D',PI=Math.PI,HP=PI/2,VH=.15,VG=.05,BH=.282,BG=.09,CH=.21,CG=.07,BR=.041;
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,su=v=>{v=cl(v);return v*v*(3-2*v)},vent=(u,a,b,e=.25)=>su((u-a)/e)*su((b-u)/e),mz=(a,b,k)=>a+(b-a)*k;
let T,h,R,O={},paño,chorro,motas,oye=0;
let v1,v2,v3,q1,q2,q3,eu,m1,UNO;

// ---- pistas: interpolación suave que nunca se pasa de la clave
function pista(K){const n=K.length,c=K[0].v.length,P=K.map(k=>({t:k.t,v:k.v,s:new Array(c).fill(0)}));
 for(let j=0;j<c;j++)for(let i=1;i<n-1;i++){const a=(P[i].v[j]-P[i-1].v[j])/(P[i].t-P[i-1].t||1e-3),b=(P[i+1].v[j]-P[i].v[j])/(P[i+1].t-P[i].t||1e-3);P[i].s[j]=a*b>0?2*a*b/(a+b):0}return P}
function lee(P,t,o){let i=0;while(i<P.length-2&&t>P[i+1].t)i++;const a=P[i],b=P[i+1]||a,H=b.t-a.t||1e-3,x=cl((t-a.t)/H),x2=x*x,x3=x2*x;
 for(let j=0;j<a.v.length;j++)o[j]=(2*x3-3*x2+1)*a.v[j]+(x3-2*x2+x)*H*a.s[j]+(-2*x3+3*x2)*b.v[j]+(x3-x2)*H*b.s[j];return o}
// mano: [t, x,y,z del agarre, rx,ry,rz, cierre, codo opcional [x,y,z]] o [t,D] = descanso sobre la barra
const mano=(e,K)=>{const cd=[e*.5,-.3,-.35];return pista(K.map(k=>({t:k[0],v:k[1]===D?[...(e<0?[-.237,1,-.293,0,-.2,0]:[.2996,1,-.2858,0,.16,0]),.12,...cd]:[...k.slice(1,8),...(k[8]||cd)]})))};
const CU=['tx','ty','tz','x','y','z','cx','cy','cz','boca'],cuerpo=K=>pista(K.map(([t,o])=>({t,v:CU.map(c=>(o&&o[c])||0)})));
// sacar algo de abajo de la barra y volver a guardarlo (la mano rodea el borde de atrás)
const XB=e=>e<0?.25:.31,baja=(e,t,y,c)=>[[t,D],[t+.24,e*XB(e),1.13,-.4,-.1,-e*.05,-e*.5,.1],[t+.42,e*.3,1.12,-.55,0,-e*.1,-e*1.2,.12],[t+.72,e*.28,y,-.55,0,-e*.1,-e*HP,.2],[t+.86,e*.28,y,-.55,0,-e*.1,-e*HP,c],[t+1.14,e*.28,1.15,-.54,0,-e*.1,-e*HP,c]];
const guarda=(e,t,y,c)=>[[t,e*.28,1.17,-.53,0,-e*.1,-e*HP,c],[t+.3,e*.28,y,-.55,0,-e*.1,-e*HP,c],[t+.4,e*.28,y,-.55,0,-e*.1,-e*HP,.15],[t+.66,e*.3,1.11,-.55,0,-e*.1,-e*1.1,.12],[t+.84,e*XB(e),1.1,-.36,-.08,e*.1,-e*.3,.08],[t+1.05,D]];

// ---- objetos: modo 0 guardado, 1 en la mano, 2 apoyado o yendo a su sitio, 3 en el aire, 4 rodando
const cosa=(n,g,ap)=>O[n]={n,g,ap,modo:0,i:1,k:1,gp:new T.Vector3(),gq:new T.Quaternion(),rp:new T.Vector3(),rq:new T.Quaternion(),a:new T.Vector3(),b:new T.Vector3(),qa:new T.Quaternion(),qb:new T.Quaternion(),s:0,d:1,h:0,vu:0,eje:new T.Vector3(1,0,0),v:new T.Vector3(),pp:new T.Vector3()};
function asa(o,i){const e=i?1:-1;if(o.ap)o.ap(o,e);return o} // cómo se agarra cada cosa
const cilin=(alto,r)=>(o,e)=>{o.gp.set(e*alto,.02-r,.004);o.gq.setFromAxisAngle(v1.set(0,0,1),e*HP)};
function toma(o,i){const ag=R.brazos[i].agarre,ya=o.modo;o.i=i;asa(o,i);if(ya){m1.copy(ag.matrixWorld).invert().multiply(o.g.matrixWorld);m1.decompose(o.rp,o.rq,v1);o.k=0}else o.k=1;o.modo=1;o.g.visible=true}
function pon(o,x,y,z,ry=0,d=.12){o.g.updateMatrixWorld(true);o.a.copy(o.g.position);o.qa.copy(o.g.quaternion);o.b.set(x,y,z);o.qb.setFromEuler(eu.set(0,ry,0));o.s=0;o.d=d;o.fre=0;o.modo=2}
function lanza(o,i,d,alt,vu,ex=1,ez=0){o.a.copy(o.g.position);o.qa.copy(o.g.quaternion);o.i=i;asa(o,i);o.s=0;o.d=d;o.h=alt;o.vu=vu;o.eje.set(ex,0,ez).normalize();o.modo=3}
function quita(o){o.modo=0;o.g.visible=false}
function mueve(o,du,dt){const g=o.g,ag=R.brazos[o.i].agarre;o.pp.copy(g.position);if(!o.modo)return;
 if(o.modo==1){o.k=Math.min(1,o.k+dt/.15);const k=su(o.k);v1.copy(o.gp);q1.copy(o.gq);if(k<1){v1.lerpVectors(o.rp,o.gp,k);q1.copy(o.rq).slerp(o.gq,k)}m1.compose(v1,q1,UNO).premultiply(ag.matrixWorld);m1.decompose(g.position,g.quaternion,v2);g.scale.setScalar(1)}
 else{o.s=Math.min(1,o.s+du/o.d);const s=o.s;
  if(o.modo==2){const k=o.fre?1-Math.pow(1-s,2.6):su(s);g.position.lerpVectors(o.a,o.b,k);g.quaternion.copy(o.qa).slerp(o.qb,k)}
  else if(o.modo==3){m1.compose(o.gp,o.gq,UNO).premultiply(ag.matrixWorld);m1.decompose(v1,q1,v2);g.position.lerpVectors(o.a,v1,s);g.position.y+=4*o.h*s*(1-s);q2.setFromAxisAngle(o.eje,o.vu*2*PI*s);g.quaternion.copy(o.qa).slerp(q1,su(s)).premultiply(q2);if(s>=1){o.modo=1;o.k=1;suena(o.n=='moneda'?2100:o.n=='bola'?420:900,.04)}}
  else{const k=1-Math.pow(1-s,1.5),x0=g.position.x;g.position.lerpVectors(o.a,o.b,k);g.position.y=mz(o.a.y,o.b.y,su(s*8));q2.setFromAxisAngle(v1.set(0,0,1),-(g.position.x-x0)/BR);g.quaternion.premultiply(q2)}}
 if(dt>0)o.v.lerp(v3.copy(g.position).sub(o.pp).divideScalar(dt),.5)}
const suena=(f,d,v=.012,ty='sine',a)=>{if(oye)try{h.snd(f,d,v,ty,a)}catch(e){}};

// ---- el trapo: tela de 7x7 puntos con peso, que cuelga, arrastra y choca con la barra y el vaso
const N=9,PASO=.031,NN=N*N;
function creaPaño(){const p=new Float32Array(NN*3),a=new Float32Array(NN*3),uv=[],ix=[],lz=[];
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){uv.push(i/(N-1),j/(N-1));const k=j*N+i;if(i<N-1&&j<N-1)(i+j)%2?ix.push(k,k+N,k+1,k+1,k+N,k+N+1):ix.push(k,k+N,k+N+1,k,k+N+1,k+1);
  for(const[x,y,r]of[[1,0,1],[0,1,1],[1,1,.6],[-1,1,.6],[2,0,.12],[0,2,.12]]){const X=i+x,Y=j+y;if(X>=0&&X<N&&Y<N)lz.push([k,Y*N+X,Math.hypot(x,y)*PASO,r])}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3).setUsage(T.DynamicDrawUsage));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(NN*3).map((_,i)=>i%3==1?1:0),3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);
 const tx=h.px(42,42,(c,w)=>{c.fillStyle='#c9bfa4';c.fillRect(0,0,w,w);for(let i=0;i<420;i++){c.fillStyle=['#b8ac8e','#d8cfb6','#aa9d80','#c2b799'][i%4];c.fillRect(h.azar(0,w)|0,h.azar(0,w)|0,2,1)}
  c.fillStyle='#8f3a30';for(const k of[6,33]){c.fillRect(k,0,3,w);c.fillRect(0,k,w,3)}c.fillStyle='#6e2a24';for(const a of[6,33])for(const b of[6,33])c.fillRect(a,b,3,3);
  c.fillStyle='rgba(74,48,26,.5)';for(const[x,y,r]of[[14,20,4],[24,14,3],[27,28,5],[18,30,2]]){c.fillRect(x-r,y-r+1,r*2,r*2-2);c.fillRect(x-r+1,y-r,r*2-2,r*2)}
  c.strokeStyle='#17100b';c.lineWidth=3;c.strokeRect(1,1,w-2,w-2)});
 const m=new T.Mesh(g,new T.MeshStandardMaterial({map:tx,roughness:.95,flatShading:true,side:T.DoubleSide}));m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.visible=false;h.sc.add(m);
 paño={m,p,a,lz,w:new Float32Array(NN).fill(1),pin:new Float32Array(NN*3),on:0,i:1,pl:0,plo:0,ac:0}}
const PC=(N-1)/2;
function pañoOn(i){const c=paño;c.on=1;c.i=i;c.pl=c.plo=0;c.m.visible=true;c.ac=0;v1.setFromMatrixPosition(R.brazos[i].agarre.matrixWorld);for(let j=0;j<N;j++)for(let k=0;k<N;k++){const n=(j*N+k)*3,x=k-PC,z=j-PC,d=Math.hypot(x,z);c.p[n]=v1.x+x*.014;c.p[n+1]=v1.y-d*.028;c.p[n+2]=v1.z+z*.014}c.a.set(c.p)}
function tela(dt){const c=paño;if(!c.on)return;c.plo+=(c.pl-c.plo)*(1-Math.exp(-dt*12));const mw=R.brazos[c.i].agarre.matrixWorld,p=c.p,a=c.a,vs=O.vaso,hay=vs.modo&&vs.g.visible;
 if(hay)m1.copy(vs.g.matrixWorld).invert();
 c.ac=Math.min(.1,c.ac+dt);const n=Math.floor(c.ac*60+1e-4);if(!n)return;c.ac-=n/60;
 // puntos agarrados: un puñado entre los dedos, o la palma apoyada encima cuando limpia
 for(let j=0;j<N;j++)for(let k=0;k<N;k++){const o=j*N+k,x=k-PC,z=j-PC,d=Math.max(Math.abs(x),Math.abs(z)),f=d<=1;c.w[o]=f?0:1;if(f){v1.set(mz(x*.011,x*PASO,c.plo),mz(-.012-(d?.004:-.006),-.002,c.plo),mz(.035+z*.011,z*PASO+.012,c.plo)).applyMatrix4(mw);if(v1.z>-.43)v1.y=Math.max(v1.y,1.007);c.pin[o*3]=v1.x;c.pin[o*3+1]=v1.y;c.pin[o*3+2]=v1.z}}
 for(let s=0;s<n;s++){for(let o=0;o<NN;o++){const i=o*3;if(!c.w[o]){const f=1/(n-s);for(let q=0;q<3;q++){a[i+q]=p[i+q];p[i+q]+=(c.pin[i+q]-p[i+q])*f}continue}const roz=p[i+1]<1.009&&p[i+2]>-.43?.45:.955;for(let q=0;q<3;q++){const v=cl((p[i+q]-a[i+q])*roz,-.05,.05);a[i+q]=p[i+q];p[i+q]+=v}p[i+1]-=9/3600}
  for(let it=0;it<4;it++){for(const[A,Z,L,r]of c.lz){const i=A*3,j=Z*3,wa=c.w[A],wz=c.w[Z];if(!(wa+wz))continue;const x=p[j]-p[i],y=p[j+1]-p[i+1],z=p[j+2]-p[i+2],l=Math.sqrt(x*x+y*y+z*z)||1e-6,k=(l-L)/l*(l>L?1:r*.5)/(wa+wz);p[i]+=x*k*wa;p[i+1]+=y*k*wa;p[i+2]+=z*k*wa;p[j]-=x*k*wz;p[j+1]-=y*k*wz;p[j+2]-=z*k*wz}
   for(let o=0;o<NN;o++)if(c.w[o]){const i=o*3;if(p[i+2]>-.428){if(p[i+1]>.95)p[i+1]=Math.max(p[i+1],1.0045+(o%3)*.0012);else p[i+2]=-.43}if(p[i+1]>1&&p[i+1]<1.5&&p[i]*p[i]<.03&&p[i+2]<-.6)p[i+2]=-.6}}
  if(hay)for(let o=0;o<NN;o++)if(c.w[o]){v1.fromArray(p,o*3).applyMatrix4(m1);const r=Math.hypot(v1.x,v1.z);if(v1.y>0&&v1.y<VH+.004&&r<.056&&r>.022){v1.x*=.056/r;v1.z*=.056/r;v1.applyMatrix4(vs.g.matrixWorld).toArray(p,o*3)}}}
 c.m.geometry.attributes.position.needsUpdate=true}

// ---- líquido del vaso: la superficie queda a nivel aunque el vaso se incline, y se mece
const LN=8,radio=y=>mz(.033,.045,cl(y/VH));
function liquido(du,dt){const o=O.vaso,L=o.liq;L.m.visible=o.modo&&L.n>.02;if(!L.m.visible||!dt)return;q1.copy(o.g.quaternion).invert();const ax=cl((o.v.x-L.vx)/dt,-9,9),az=cl((o.v.z-L.vz)/dt,-9,9);L.vx=o.v.x;L.vz=o.v.z;
 L.dx+=(-L.ix*170-L.dx*7-ax*9)*dt;L.dz+=(-L.iz*170-L.dz*7-az*9)*dt;L.ix=cl(L.ix+L.dx*dt,-.35,.35);L.iz=cl(L.iz+L.dz*dt,-.35,.35);
 v1.set(-L.ix,1,-L.iz).normalize().applyQuaternion(q1);const b=.014,y=b+L.n*(VH-.034),A=L.p.array,gy=Math.max(.25,v1.y);let md=0;
 for(let i=0;i<LN;i++){const an=i/LN*2*PI+PI/8,c=Math.cos(an),s=Math.sin(an);let r=radio(y),yy=cl(y-(v1.x*c+v1.z*s)*r/gy,b+.001,VH-.008);r=radio(yy);md+=yy/LN;for(const k of[i,i+LN*2]){A[k*3]=c*r;A[k*3+1]=yy;A[k*3+2]=s*r}const r0=radio(b);A[(i+LN)*3]=c*r0;A[(i+LN)*3+1]=b;A[(i+LN)*3+2]=s*r0}
 A[LN*9]=0;A[LN*9+1]=md;A[LN*9+2]=0;L.p.needsUpdate=true}
function creaVaso(){const g=h.g(h.sc),c=new T.CylinderGeometry(.05,.038,VH-.01,8,1,true),tx=h.px(32,16,(q,w,H)=>{q.clearRect(0,0,w,H);for(let i=0;i<8;i++){q.fillStyle=`rgba(205,226,222,${[.16,.3,.12,.22,.4,.14,.26,.12][i]})`;q.fillRect(i*4,0,4,H);q.fillStyle='rgba(235,246,240,.55)';q.fillRect(i*4,0,1,H)}q.fillStyle='rgba(255,255,250,.75)';q.fillRect(5,2,1,8);q.fillRect(17,3,2,9)}); 
 const vid=new T.MeshStandardMaterial({map:tx,transparent:true,depthWrite:false,side:T.DoubleSide,roughness:.3,flatShading:true,emissive:'#5d6f6a',emissiveIntensity:.18}),so=h.mat('of_vaso',{color:'#a9bdb8',roughness:.4});
 const s=h.g(g);h.m(s,new T.TorusGeometry(.0495,.0036,4,8),so,0,VH-.003,0,HP,0,PI/8);h.m(s,h.cil(.04,.038,.014),so,0,.0065,0);h.fija(s,.0035);
 const w=h.m(g,c,vid,0,VH/2+.004,0);w.castShadow=false;w.renderOrder=3;
 const lg=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array((LN*3+1)*3),3).setUsage(T.DynamicDrawUsage),ix=[];for(let i=0;i<LN;i++){const j=(i+1)%LN;ix.push(i,j,i+LN,j,j+LN,i+LN)}const cara=ix.length;for(let i=0;i<LN;i++)ix.push(LN*2+(i+1)%LN,LN*2+i,LN*3);
 lg.setAttribute('position',p);lg.setAttribute('color',new T.Float32BufferAttribute(Array.from({length:LN*3+1},(_,i)=>i<LN*2?[.42,.02,.03]:i<LN*3?[.6,.03,.04]:[.8,.05,.05]).flat(),3));lg.setAttribute('normal',new T.BufferAttribute(new Float32Array((LN*3+1)*3).fill(.57),3));lg.setIndex(ix);
 const m=new T.Mesh(lg,new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.35,emissive:'#5a0a0c',emissiveIntensity:.5,side:T.DoubleSide}));m.frustumCulled=false;m.renderOrder=1;g.add(m);
 cosa('vaso',g,cilin(VG,.045)).liq={m,p,n:0,ix:0,iz:0,dx:0,dz:0,vx:0,vz:0}}
function creaResto(){const {m,mat,cil,px,azar}=h,ruido=(c,w,H,cs,n)=>{for(let i=0;i<n;i++){c.fillStyle=cs[i%cs.length];c.fillRect(azar(0,w)|0,azar(0,H)|0,1+(i%2),1+(i%3))}};
 // botella
 let g=h.g(h.sc);const vb=mat('of_bot',{map:px(32,32,(c,w)=>{c.fillStyle='#2f5a34';c.fillRect(0,0,w,w);ruido(c,w,w,['#264b2b','#3a6b3d','#2b5330','#447a45'],150);c.fillStyle='#8fc07a';c.fillRect(6,3,2,24);c.fillRect(22,6,1,16)}),roughness:.4,emissive:'#123016',emissiveIntensity:.35}),
  et=mat('of_etq',{map:px(64,24,(c,w,H)=>{c.fillStyle='#d9c99a';c.fillRect(0,0,w,H);ruido(c,w,H,['#c8b686','#e4d6ac','#bba676'],120);c.fillStyle='#7a2a22';c.fillRect(0,1,w,2);c.fillRect(0,H-3,w,2);for(const x of[8,40]){c.fillStyle='#1c130d';c.fillRect(x-5,5,11,8);c.fillRect(x-3,13,7,3);c.fillStyle='#d9c99a';c.fillRect(x-3,8,3,3);c.fillRect(x+1,8,3,3);c.fillRect(x-1,14,1,2);c.fillRect(x+1,14,1,2)}})}),lb=mat('of_lab',{color:'#6d3a2a'});
 m(g,cil(.041,.043,.15),vb,0,.075,0);m(g,cil(.017,.041,.05),vb,0,.175,0);m(g,cil(.0165,.017,.066),vb,0,.232,0);m(g,cil(.021,.021,.016),lb,0,BH-.008,0);const e=m(g,new T.CylinderGeometry(.0425,.044,.075,8,1,true),et,0,.078,0,0,-.5,0);e.castShadow=false;h.fija(g,.0045);cosa('botella',g,cilin(BG,.043));
 // coctelera
 g=h.g(h.sc);const me=mat('of_met',{map:px(32,24,(c,w,H)=>{for(let x=0;x<w;x++){c.fillStyle=['#8d9490','#a9b0a8','#757c7a','#c3c8bc','#8a908c','#6a706f'][(x/2|0)%6];c.fillRect(x,0,1,H)}ruido(c,w,H,['#9aa19b','#7d8482','#8a5a3c','#b4bab0'],60);c.fillStyle='#4d5250';c.fillRect(0,0,w,2);c.fillRect(0,H-2,w,2)}),roughness:.45}),la=mat('of_lat',{color:'#a57a36',roughness:.5});
 m(g,cil(.047,.036,.13),me,0,.065,0);m(g,cil(.05,.05,.014),la,0,.134,0);m(g,cil(.027,.047,.042),me,0,.161,0);m(g,cil(.022,.025,.024),me,0,.193,0);m(g,cil(.014,.02,.008),la,0,.206,0);h.fija(g,.0045);cosa('coctelera',g,cilin(CG,.043));
 // bola 8
 g=h.g(h.sc);m(g,h.bola(BR,10,8),mat('of_bola',{map:px(64,32,(c,w,H)=>{c.fillStyle='#17161a';c.fillRect(0,0,w,H);ruido(c,w,H,['#1f1e24','#121114','#26242b'],90);for(const x of[16,48]){c.fillStyle='#e8dfc6';c.fillRect(x-5,10,10,12);c.fillRect(x-6,12,12,8);c.fillStyle='#14110f';c.fillRect(x-2,11,4,10);c.fillRect(x-3,12,6,3);c.fillRect(x-3,17,6,3);c.fillStyle='#e8dfc6';c.fillRect(x-1,13,2,1);c.fillRect(x-1,18,2,1)}c.fillStyle='#4a4854';c.fillRect(4,6,3,2);c.fillRect(34,6,3,2)}),roughness:.3,emissive:'#26242c',emissiveIntensity:.5}));h.fija(g,.004);cosa('bola',g,(o,e)=>{o.gp.set(0,.022-BR,.004);o.gq.identity()});
 // moneda
 g=h.g(h.sc);m(g,cil(.027,.027,.007,10),mat('of_mon',{color:'#d9a63a',roughness:.35,emissive:'#6a4208',emissiveIntensity:.6}),0,0,0);m(g,cil(.018,.018,.009,6),mat('of_mon2',{color:'#a87420',roughness:.5}));h.fija(g,.003);cosa('moneda',g,o=>{o.gp.set(0,.012,.01);o.gq.identity()});
 for(const k in O)O[k].g.visible=false;
 // chorro
 const S=7,C=5,cg=new T.CylinderGeometry(1,1,1,C,S-1,true),cm=new T.Mesh(cg,new T.MeshStandardMaterial({color:'#c3262a',emissive:'#7a1012',emissiveIntensity:.6,roughness:.3,flatShading:true}));cg.attributes.position.setUsage(T.DynamicDrawUsage);cm.frustumCulled=false;cm.visible=false;h.sc.add(cm);chorro={m:cm,S,C,on:0,ca:0,co:1};
 // motitas (aliento, gotas)
 const im=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial(),14);im.frustumCulled=false;im.visible=false;h.sc.add(im);const L=Array.from({length:14},()=>({v:0,d:1,p:new T.Vector3(),u:new T.Vector3(),g:0,s:.01}));for(let i=0;i<14;i++)im.setColorAt(i,new T.Color('#fff'));motas={m:im,L,n:0,c:new T.Color()}}
function mota(x,y,z,vx,vy,vz,g,s,d,col){const o=motas.L[motas.n=(motas.n+1)%14];o.v=o.d=d;o.p.set(x,y,z);o.u.set(vx,vy,vz);o.g=g;o.s=s;motas.m.setColorAt(motas.n,motas.c.set(col));motas.m.instanceColor.needsUpdate=true}
function motea(dt){let hay=0;motas.L.forEach((o,i)=>{o.v=Math.max(0,o.v-dt);if(o.v>0){hay=1;o.u.y-=o.g*dt;if(!o.g)o.u.multiplyScalar(1-2.5*dt);o.p.addScaledVector(o.u,dt);if(o.g&&o.p.y<1.004&&o.p.z>-.43){o.p.y=1.004;o.u.set(0,0,0)}}const k=o.d-o.v,s=o.v>0?o.s*Math.min(1,k*12)*Math.min(1,o.v*5)*(o.g?1:1+k*1.2):0;m1.compose(o.p,q1.identity(),v2.set(s,s,s));motas.m.setMatrixAt(i,m1)});motas.m.visible=!!hay;motas.m.instanceMatrix.needsUpdate=true}
const AZ=()=>Math.random()*2-1;
function chorrea(du){const c=chorro,b=O.botella,vs=O.vaso;if(c.on){c.ca=Math.min(1,c.ca+du*5.5);c.co=0}else c.co=Math.min(1,c.co+du*5.5);c.m.visible=c.ca>0&&c.co<1&&b.modo>0;if(!c.m.visible){if(!c.on)c.ca=0;return}
 v1.set(.004,BH+.002,0).applyMatrix4(b.g.matrixWorld);const x1=vs.g.position.x,z1=vs.g.position.z,y1=vs.g.position.y+.014+vs.liq.n*(VH-.034),A=c.m.geometry.attributes.position.array,t=B.S.t;
 for(let i=0;i<c.S;i++){const f=mz(c.co,c.ca,i/(c.S-1)),y=mz(v1.y,y1,f*f*.6+f*.4),xx=mz(v1.x,x1,Math.sqrt(f)),zz=mz(v1.z,z1,Math.sqrt(f)),r=(.0085-.0035*f)*(1+.16*Math.sin(t*38-i*1.9));for(let j=0;j<=c.C;j++){const a=j/c.C*2*PI,k=(i*(c.C+1)+j)*3;A[k]=xx+Math.cos(a)*r;A[k+1]=y;A[k+2]=zz+Math.sin(a)*r}}
 c.m.geometry.attributes.position.needsUpdate=true}

// ---- giro de la mano (orden YXZ) aplicado a un vector
const gira=(r,v)=>v.applyEuler(eu.set(r[3],r[4],r[5],'YXZ'));

// ---- LAS ACCIONES. L = mano de x negativa, R = la otra; ev = sucesos; x = retoques por cuadro; ok = tramos donde puede quedarse quieto con el objeto en la mano
const A={};
const CAM=[0,1.95,1.9],AB=e=>[e*.2,.82,-.35];
const def=(n,o)=>{o.n=n;o.L=o.L&&mano(-1,o.L);o.R=o.R&&mano(1,o.R);o.C=cuerpo(o.C);A[n]=o};

function acciones(){
{const ce=[-.7,-.35,-.1],cr=[.8,-.4,-.15];
def('pulir',{d:8.1,rep:[[1.9,3.5]],ok:[[1.9,3.5],[4,4.9],[5.7,6.4]],
 L:[...baja(-1,0,.83,.5),[1.6,-.1,1.21,-.42,.22,.55,1.3,.5,ce],[3.5,-.1,1.21,-.42,.22,.55,1.3,.5,ce],[3.8,-.22,1.46,-.41,0,.4,1.4,.49,ce],[4.15,-.235,1.69,-.43,-.12,.1,1.6,.46,ce],[4.72,-.23,1.7,-.43,-.12,.75,1.62,.46,ce],[4.92,-.19,1.56,-.41,0,.65,1.4,.47,ce],[5.14,-.1,1.42,-.39,.1,.55,1.2,.48,ce],[5.45,-.1,1.415,-.4,.1,.55,1.2,.48,ce],[5.75,-.1,1.23,-.41,.22,.55,1.3,.5,ce],[6.5,-.1,1.23,-.41,.22,.55,1.3,.5,ce],...guarda(-1,6.95,.83,.5)],
 R:[...baja(1,.12,.86,.5),[1.65,.12,1.4,-.42,1.15,-.55,-.1,.5,cr],[3.55,.12,1.4,-.42,1.15,-.55,-.1,.5,cr],[4,.24,1.2,-.4,.5,-.35,-.5,.5],[5.3,.23,1.18,-.4,.5,-.35,-.5,.5],[5.65,.1,1.4,-.41,1.15,-.55,-.1,.5,cr],[6.5,.1,1.4,-.41,1.15,-.55,-.1,.5,cr],...guarda(1,7,.86,.5)],
 C:[[0],[.7,{tx:.1,y:-.05,cx:.12}],[1.5,{tx:.02,tz:.01,cz:.07,cx:.06}],[3.5,{tx:.04,tz:.02,cz:.1,cx:.08}],[4.2,{tx:-.08,ty:-.12,tz:.05,cx:-.06,cz:-.16}],[4.75,{tx:-.08,ty:-.12,tz:.05,cx:-.08,cz:.12}],[5,{tx:.0,cx:-.1,boca:.1}],[5.15,{tx:.05,cx:0,boca:.42}],[5.5,{tx:.06,cx:0,boca:.38}],[5.7,{tx:.04,cz:-.06}],[6.5,{tx:.04,cz:-.08}],[6.75,{tx:-.03,cx:-.05}],[7.3,{tx:.1,y:-.05,cx:.1}],[8.1]],
 ev:[[.86,()=>{O.vaso.liq.n=0;toma(O.vaso,0)}],[.98,()=>pañoOn(1)],[7.3,()=>quita(O.vaso)],[7.35,()=>{paño.on=0;paño.m.visible=false}]],
 mira:[[0,AB(-1)],[1.2,'vaso'],[6.55,CAM],[6.95,AB(-1)],[7.6,null]],
 x(u,l,r,P){const w=Math.max(vent(u,1.65,3.75),vent(u,5.5,6.6)); // la mano del trapo entra en el vaso y da vueltas; el vaso gira al revés
  const f=u*(u<5?9.5:14),on=Math.max(vent(u,1.85,3.55),vent(u,5.65,6.5));l[4]+=Math.sin(f*.5)*.16*on;l[5]+=Math.cos(f)*.05*on;l[0]+=Math.cos(f)*.006*on;
  if(w>0){v1.set(1,0,0);gira(l,v1);v2.set(0,-.022,0);gira(l,v2);const k=VH-VG+.012+Math.sin(f*.27)*.016;const c=Math.cos(f)*.02*on,s=Math.sin(f)*.02*on;
   r[0]=mz(r[0],l[0]+v2.x+v1.x*k+c+.012,w);r[1]=mz(r[1],l[1]+v2.y+v1.y*k+.035,w);r[2]=mz(r[2],l[2]+v2.z+v1.z*k+s-.012,w);r[5]+=Math.sin(f)*.22*on;r[3]+=Math.cos(f)*.1*on}
  P.torso[1]+=Math.sin(f)*.018*on;P.torso[2]+=Math.cos(f)*.008*on;P.ojos=Math.min(1,1-.45*vent(u,4.3,4.9,.12))},
 hace(u,du){if(u>5.12&&u<5.45&&(this.g=(this.g||0)+du)>.05){this.g=0;mota(AZ()*.01,1.555,-.585,-.12+AZ()*.05,-.2+AZ()*.05,.42,0,.013,.5,Math.random()<.5?'#b9b7a4':'#8f9184')}if(((u>1.9&&u<3.5)||(u>5.7&&u<6.4))&&(this.s=(this.s||0)+du)>.33){this.s=0;suena(1500+Math.random()*300,.07,.004,'triangle',1900)}}})}

def('limpiar',{d:6.9,rep:[[1.6,4.1]],ok:[[1.5,5.1]],
 R:[...baja(1,0,.86,.5),[1.36,.24,1.1,-.38,-.1,-.05,-.3,.25],[1.56,.22,1.006,-.3,0,-.1,0,.06],[4,.07,1.006,-.27,0,-.35,0,.06],[4.95,.07,1.006,-.27,0,-.35,0,.06],[5.2,.13,1.18,-.36,.5,-.3,-.4,.5],[5.38,.16,1.26,-.36,-.1,-.3,-.5,.5],[5.5,.17,1.15,-.36,.6,-.3,-.5,.5],[5.62,.18,1.25,-.38,0,-.25,-.6,.5],...guarda(1,5.85,.86,.5)],
 C:[[0],[.7,{tx:.1,y:-.05,tz:-.05,cx:.1}],[1.2,{tx:-.02}],[1.6,{tx:.16,z:.02,cx:.05}],[3.9,{tx:.18,z:.03,cx:.06}],[4.2,{tx:.3,z:.05,y:-.02,cx:.16,cz:.14}],[4.9,{tx:.3,z:.05,y:-.02,cx:.16,cz:.14}],[5.3,{tx:-.04,cx:-.08,cz:-.05}],[5.8,{tx:.02}],[6.2,{tx:.1,y:-.05,cx:.1,tz:-.04}],[6.9]],
 ev:[[.86,()=>pañoOn(1)],[1.3,()=>{paño.pl=1}],[5,()=>{paño.pl=0}],[6.18,()=>{paño.on=0;paño.m.visible=false}]],
 mira:[[0,AB(1)],[1.1,'R'],[5.15,[.02,1,-.22]],[5.7,CAM],[6,AB(1)],[6.4,null]],
 x(u,l,r,P){const w=vent(u,1.5,4.15,.3),f=(u-1.55)*4.6; // arcos grandes sobre la madera; al final, una mancha terca
  if(w>0){const x=.075+.15*Math.cos(f),z=-.275+.05*Math.sin(f*2+.4)+.02*Math.sin(f*.5);r[0]=mz(r[0],x,w);r[2]=mz(r[2],z,w);r[4]=mz(r[4],-.3+(x-.03)*2.4,w);r[5]-=Math.sin(f)*.08*w;P.torso[2]-=(x-.03)*.45*w;P.torso[1]+=(x-.03)*.7*w;P.raiz[0]+=(x-.03)*.14*w}
  const k=vent(u,4.2,5,.1);if(k>0){const g=u*31;r[0]+=Math.sin(g)*.032*k;r[2]+=Math.cos(g*.5)*.012*k;P.torso[2]+=Math.sin(g)*.014*k;P.sombrero[2]+=Math.sin(g+1)*.03*k;P.ojos=Math.min(1,1-.5*k)}},
 hace(u,du){if(u>1.6&&u<4.9&&(this.s=(this.s||0)+du)>(u>4.2?.2:.68)){this.s=0;suena(260,.16,.005,'triangle',190)}}});

{const gx=-.07,gz=-.3,cl_=[-.7,-.3,-.2],cb=[.8,.05,-.2];
def('servir',{d:7.9,ok:[[5.75,6.6]],
 L:[...baja(-1,.08,.83,.5),[1.62,gx-.035,1.09,gz,0,.35,HP,.5,cl_],[1.8,gx-.025,1.052,gz,0,.35,HP,.5,cl_],[4.75,gx-.025,1.052,gz,0,.35,HP,.5,cl_],[4.95,gx-.03,1.052,gz-.025,0,.35,HP,.5,cl_],[5.14,gx,1.052,gz+.06,0,.3,HP,.42,cl_],[5.3,gx+.0,1.07,gz+.08,-.05,.2,1.3,.12,cl_],[5.62,-.17,1.13,-.24,-.15,.15,2.2,.08],[5.95,-.21,1.11,-.22,-.1,-.1,2.75,.1],[6.6,-.21,1.105,-.22,-.1,-.1,2.75,.1],[7.1,-.245,1.06,-.27,0,-.2,.9,.1],[7.4,D]],
 R:[...baja(1,0,.74,.5),[1.65,.22,1.27,-.42,0,-.1,-1.45,.52],[2.1,.2,1.27,-.36,0,0,-1.2,.52,cb],[4.7,.2,1.28,-.36,0,0,-1.2,.52,cb],[5.2,.24,1.27,-.42,0,-.1,-HP,.52],...guarda(1,5.6,.74,.52)],
 C:[[0],[.7,{tx:.12,y:-.14,cx:.1}],[1.4,{tx:.0}],[2.2,{tx:.08,cx:.06,cz:.05}],[3,{tx:-.02,tz:-.03,cx:.02,cz:-.08}],[3.7,{tx:.0,tz:-.03,cx:.04,cz:-.08}],[4.4,{tx:.1,cx:.08}],[4.9,{tx:-.02,z:-.02}],[5.15,{tx:.2,z:.04,cx:.02}],[5.55,{tx:.1,z:.02}],[5.9,{tx:.12,y:-.14,cx:-.1}],[6.4,{tx:.02,cx:.02}],[6.65,{tx:.06,cx:.2}],[6.95,{tx:0,cx:-.04}],[7.9]],
 ev:[[.86,()=>toma(O.botella,1)],[.94,()=>{O.vaso.liq.n=0;toma(O.vaso,0)}],[1.82,()=>{pon(O.vaso,gx,1,gz);suena(1700,.05)}],[2.72,()=>{chorro.on=1;chorro.ca=0}],[4.28,()=>{chorro.on=0}],
  [5.13,()=>{const o=O.vaso;pon(o,.005,1,-.1,.5,.85);o.fre=1;suena(300,.3,.006,'triangle',180)}],[5.9,()=>quita(O.botella)]],
 mira:[[0,AB(1)],[1.2,'vaso'],[2,'vaso'],[5.55,CAM]],
 x(u,l,r,P){const w=vent(u,1.75,4.95,.55);if(w>0){const th=mz(.35,1.88,su((u-2.15)/.6)*su((4.75-u)/.45))+Math.sin(u*9)*.02*vent(u,2.8,4.2),y=1.21+.16*vent(u,2.85,4.25,.7)+.2*(1-cl((th-.35)/1.4)),k=BH-BG,c=Math.cos(th),s=Math.sin(th);
   const X=gx+.012+s*k+c*.023,Y=y-c*k+s*.023;r[0]=mz(r[0],X,w);r[1]=mz(r[1],Y,w);r[2]=mz(r[2],gz,w);r[3]*=1-w;r[4]*=1-w;r[5]=mz(r[5],-HP+th,w)}
  if(u>1.82&&u<5.13){const o=O.vaso;if(o.modo==2&&u>4.75){o.a.set(l[0]+.025,1,l[2]);o.b.copy(o.a)}}},
 hace(u,du){const L=O.vaso.liq;if(u>2.9&&u<4.42){L.n=Math.min(.74,L.n+du*.49);L.dx+=AZ()*.35;L.dz+=AZ()*.35;if((this.g=(this.g||0)+du)>.13){this.g=0;mota(gx,1.02+L.n*.09,gz,AZ()*.12,.5,AZ()*.12,5,.006,.22,'#d8403a')}if((this.s=(this.s||0)+du)>.12){this.s=0;suena(420+L.n*700,.06,.005,'sine',520+L.n*800)}}}})}

// brindar: si hay un vaso servido lo toma de la barra; si no, saca uno lleno de abajo
{const cd=[.75,-.45,-.1],fin=[[1.75,.1,1.46,-.33,.12,-.2,-1.5,.5,cd],[2.05,.09,1.5,-.3,.18,-.2,-1.38,.5,cd],[2.6,.09,1.49,-.3,.18,-.2,-1.42,.5,cd],[2.95,.06,1.5,-.42,-.15,-.45,-HP,.5,cd],[3.2,.045,1.53,-.465,-.45,-.5,-HP,.5,cd],[3.75,.04,1.585,-.47,-1.0,-.5,-HP,.5,cd],[4.3,.04,1.6,-.47,-1.2,-.5,-HP,.5,cd],[4.65,.12,1.4,-.4,0,-.3,-1.4,.5,cd],[5.2,.15,1.34,-.38,.1,-.1,-1.75,.5,cd],...guarda(1,5.6,.83,.5)],
 cc=[[1.75,{tx:0,cx:-.05}],[2.05,{tx:.1,cx:.12,boca:.35}],[2.6,{tx:.06,cx:-.02,boca:.2}],[3.1,{tx:0,cx:.02,boca:.35}],[3.7,{tx:-.1,cx:-.22,boca:.6}],[4.3,{tx:-.12,cx:-.3,boca:.55}],[4.65,{tx:.04,cx:.06,boca:.05}],[4.85,{tx:.0,cx:-.05,boca:.5}],[5.1,{tx:.02,boca:.45,cz:.1}],[5.4,{boca:0,cz:.1}],[5.95,{tx:.1,y:-.05,cx:.1}],[6.7]],
 com={d:6.7,ok:[[1.9,2.7],[4.9,5.4]],
 x(u,l,r,P){const n=vent(u,4.7,5.15,.12);P.cabeza[2]+=Math.sin(u*26)*.035*n},
 hace(u,du){const L=O.vaso.liq;if(u>3.35&&u<4.4){L.n=Math.max(0,L.n-du*.85);if(L.n>0)suena(0)}if(u>3.6&&u<4.9&&(this.g=(this.g||0)+du)>.1){this.g=0;mota(AZ()*.07,1.36-Math.random()*.06,-.59,AZ()*.05,-.1,.12,6,.012,.6,Math.random()<.5?'#c3262a':'#7e1216')}}}; // es un esqueleto: el trago se le sale entre las costillas
def('brindar',{...com,R:[[0,D],[.3,.27,1.12,-.3,-.1,-.1,-1,.1],[.62,.07,1.075,-.12,.05,-.35,-HP,.12],[.85,.03,1.055,-.1,.05,-.35,-HP,.2],[1,.03,1.055,-.1,.05,-.35,-HP,.5],[1.25,.06,1.16,-.2,0,-.3,-HP,.5],...fin],C:[[0],[.35,{tx:.05}],[.85,{tx:.42,z:.07,cx:-.1}],[1.05,{tx:.42,z:.07,cx:-.1}],...cc],ev:[[1,()=>toma(O.vaso,1)],[5.95,()=>quita(O.vaso)]],mira:[[0,'vaso'],[1.4,CAM],[3,'vaso'],[4.6,CAM],[5.2,'vaso'],[5.65,AB(1)],[6.3,null]]});
def('brindar2',{...com,n2:1,R:[...baja(1,0,.83,.5),...fin],C:[[0],[.7,{tx:.1,y:-.05,cx:.1}],...cc],ev:[[.86,()=>{O.vaso.liq.n=.72;toma(O.vaso,1)}],[5.95,()=>quita(O.vaso)]],mira:[[0,AB(1)],[1.2,CAM],[3,'vaso'],[4.6,CAM],[5.2,'vaso'],[5.65,AB(1)],[6.3,null]]})}

{const ca=[-.8,-.15,-.2],cb=[.75,-.35,-.1];
def('coctelera',{d:7.4,ok:[[1.6,1.9]],
 R:[...baja(1,0,.78,.52),[1.6,.13,1.27,-.38,0,-.15,-1.1,.55,cb],[1.95,.15,1.26,-.37,0,-.1,-.95,.55,cb],[3.2,.15,1.26,-.37,0,-.1,-.95,.55,cb],[3.5,.05,1.3,-.34,0,-.1,-1.05,.55,cb],[4.45,.05,1.3,-.34,0,-.1,-1.05,.55,cb],[4.8,.16,1.22,-.36,0,-.1,-HP,.55],[5,.16,1.15,-.35,0,-.1,-1.6,.55],[5.14,.16,1.27,-.35,-.1,-.1,-HP,.4],[5.3,.16,1.24,-.35,0,-.1,-HP,.12],[5.66,.165,1.25,-.35,0,-.1,-HP,.25],[5.78,.165,1.19,-.35,0,-.1,-HP,.55],[6,.2,1.24,-.38,0,-.1,-HP,.55],...guarda(1,6.25,.78,.55)],
 L:[[0,D],[1.1,D],[1.45,-.12,1.32,-.34,0,.4,.9,.15,ca],[1.8,-.02,1.38,-.34,0,.45,.6,.35,ca],[4.5,-.02,1.42,-.34,0,.45,.6,.35,ca],[4.8,-.16,1.32,-.34,-.1,.3,1.4,.1],[5.15,-.2,1.21,-.36,-.1,-.1,2.5,.1],[5.75,-.2,1.2,-.36,-.1,-.1,2.6,.1],[6.35,D]],
 C:[[0],[.7,{tx:.12,y:-.12,tz:-.05,cx:.1}],[1.5,{tx:-.02}],[2,{tx:.05,ty:.1,tz:-.05,cz:-.1}],[3.2,{tx:.06,ty:.1,tz:-.06,cz:-.12}],[3.55,{tx:.02,ty:-.1,tz:.05,cz:.12,cx:-.05}],[4.45,{tx:.02,ty:-.1,tz:.06,cz:.14,cx:-.05,boca:.25}],[4.9,{tx:.08,y:-.03,cx:.05}],[5.2,{tx:-.05,cx:-.1}],[5.7,{tx:.05,y:-.01}],[6.05,{cx:.12,tx:.04}],[6.55,{tx:.12,y:-.12,cx:.05,tz:-.04}],[7.4]],
 ev:[[.86,()=>toma(O.coctelera,1)],[5.14,()=>lanza(O.coctelera,1,.56,.36,-1,0,1)],[6.55,()=>quita(O.coctelera)]],
 mira:[[0,AB(1)],[1.2,'coctelera'],[2.1,CAM],[4.6,'coctelera'],[5.85,CAM],[6.3,AB(1)],[6.8,null]],
 x(u,l,r,P){const k=vent(u,1.95,4.5,.25),f=(u<3.2?u*23:73.6+(u-3.2)*27),s=Math.sin(f)*k;r[0]-=s*.022;r[1]+=s*.045;r[2]+=s*.03;r[3]+=Math.cos(f)*.16*k;
  const w=vent(u,1.7,4.65,.25);if(w>0){v1.set(-1,0,0);gira(r,v1);v2.set(0,-.02,0);gira(r,v2);const g=CH-CG+.012;l[0]=mz(l[0],r[0]+v2.x+v1.x*g,w);l[1]=mz(l[1],r[1]+v2.y+v1.y*g,w);l[2]=mz(l[2],r[2]+v2.z+v1.z*g,w)}
  P.raiz[1]+=Math.abs(Math.sin(f*.5))*.012*k;P.torso[0]+=s*.02;P.cabeza[0]-=s*.035;P.sombrero[3]+=Math.max(0,Math.sin(f-1))*.012*k;P.sombrero[2]+=Math.sin(f*.5)*.03*k},
 hace(u,du){if(u>2&&u<4.4&&(this.s=(this.s||0)+du)>.1){this.s=0;suena(2300+Math.random()*900,.03,.005,'triangle')}}})}

{const ch=[.85,-.25,-.15];
def('sombrero',{d:4,ok:[],
 R:[[0,D],[.18,.32,1.02,-.25,.1,.2,-.1,.2],[.55,.31,1.5,-.4,-.7,-.3,-.9,.2,ch],[.85,.2,1.79,-.52,-.5,-.75,-1.2,.2,ch],[1,.17,1.8,-.55,-.4,-.75,-1.2,.62,ch],[2.75,.17,1.8,-.55,-.4,-.75,-1.2,.62,ch],[2.9,.22,1.79,-.5,-.5,-.7,-1.2,.15,ch],[3.35,.33,1.42,-.34,-.4,0,-.5,.1],[3.8,D]],
 C:[[0],[.3,{tx:.05,cx:.04}],[.95,{tx:-.04,cx:-.03,cz:.05}],[1.45,{tx:.2,cx:.2,cz:.02}],[1.8,{tx:.2,cx:.18}],[2.25,{tx:-.05,cx:-.08,boca:.3}],[2.65,{tx:0,cx:0,cz:-.05,boca:.1}],[3,{cz:.06}],[4]],
 ev:[],mira:[[0,CAM],[3.8,null]],
 x(u,l,r,P){const inc=vent(u,1.02,2.1,.4),al=vent(u,1.75,2.72,.35);P.sombrero[0]+=inc*.13;P.sombrero[3]+=al*.105+inc*.04;P.sombrero[2]-=al*.2;P.sombrero[0]-=al*.12;
  const w=vent(u,.8,2.95,.22);if(w>0){v1.set(.165,.0,.125).applyEuler(eu.set(P.sombrero[0],P.sombrero[1],P.sombrero[2],'XYZ'));v1.y+=.25+P.sombrero[3];v1.applyMatrix4(R.cabeza.matrixWorld);r[0]=mz(r[0],v1.x+.012,w);r[1]=mz(r[1],v1.y+.012,w);r[2]=mz(r[2],v1.z+.012,w)}
  P.ojos=Math.min(1,1-.85*vent(u,1.35,1.75,.12))}})}

{const r1=[-.05,-.25,-2.95],l1=[-.05,.25,2.95],X=.17,Z=-.36;
def('bola',{d:7.6,ok:[[1.3,1.55]],
 R:[...baja(1,0,.85,.55),[1.4,X,1.2,Z,...r1,.3],[1.6,X,1.14,Z,...r1,.3],[1.72,X,1.24,Z,...r1,.1],[1.95,X,1.23,Z,...r1,.08],[2.1,X,1.2,Z,...r1,.25],[2.24,X,1.13,Z,...r1,.3],[2.4,X,1.15,Z,...r1,.3],[2.5,X,1.25,Z,...r1,.1],[2.8,X,1.23,Z,...r1,.08],[2.94,X,1.19,Z,...r1,.25],[3.15,X,1.1,Z,...r1,.3],[3.32,X-.02,1.29,Z,...r1,.08],[3.7,X+.04,1.3,Z,...r1,.08],[4.3,.27,1.12,-.3,0,0,-1.6,.1],[4.7,.27,1.045,-.27,0,-.3,-1.45,.1],[5.55,.27,1.043,-.27,0,-.3,-1.45,.14],[5.72,.275,1.043,-.27,0,-.3,-1.45,.5],[5.95,.25,1.13,-.36,0,-.1,-1.6,.5],...guarda(1,6.4,.85,.5)],
 L:[[0,D],[2.5,D],[3.2,-.19,1.2,Z,...l1,.1],[3.85,-.16,1.24,Z,...l1,.08],[3.97,-.16,1.2,Z,...l1,.3],[4.12,-.165,1.12,Z,...l1,.42],[4.4,-.18,1.16,-.32,0,.2,1.9,.48],[4.72,-.18,1.047,-.27,0,.3,1.2,.45],[4.85,-.205,1.05,-.27,0,.3,1.25,.3],[4.98,-.14,1.055,-.27,0,.4,1.25,.08],[5.3,-.17,1.09,-.27,0,.3,.9,.08],[5.8,D]],
 C:[[0],[.7,{tx:.1,y:-.05,cx:.1,tz:-.04}],[1.4,{}],[2.6,{tx:-.03}],[3.12,{tx:.08,y:-.03}],[3.4,{tx:-.08,cx:-.06}],[3.9,{tx:-.02,ty:-.1,tz:.04}],[4.15,{tx:.05,y:-.02,ty:-.1,tz:.05}],[4.8,{tx:.14,ty:-.05}],[5.6,{tx:.14,ty:.08}],[6,{cx:-.05}],[6.7,{tx:.1,y:-.05,cx:.1,tz:-.04}],[7.6]],
 ev:[[.86,()=>toma(O.bola,1)],[1.72,()=>lanza(O.bola,1,.38,.177,1)],[2.5,()=>lanza(O.bola,1,.44,.237,1.0)],[3.32,()=>lanza(O.bola,0,.64,.44,2,1,.6)],[4.95,()=>{const o=O.bola;o.a.copy(o.g.position);o.b.set(.235,1+BR,-.262);o.s=0;o.d=.76;o.modo=4;suena(150,.5,.006,'triangle',110)}],[5.72,()=>{toma(O.bola,1);suena(500,.04)}],[6.7,()=>quita(O.bola)]],
 mira:[[0,AB(1)],[1.1,'bola'],[5.85,CAM],[6.4,AB(1)],[7,null]],
 x(u,l,r,P){P.torso[2]-=vent(u,3.2,3.6,.15)*.04}})}

{const co=[.8,-.25,-.1],k=[.13,1.33,-.34,.35,-.5,.12];
def('moneda',{d:7.3,ok:[[1.5,4.2]],
 R:[...baja(1,0,.86,.6),[1.5,...k,.3,co],[4.25,...k,.3,co],[4.45,.14,1.27,-.34,.05,-.35,-1.1,.62,co],[4.58,.14,1.33,-.34,-.1,-.3,-1.5,.55,co],[4.9,.15,1.31,-.34,-.05,-.25,-2.8,.1],[5.2,.15,1.29,-.34,-.05,-.25,-2.9,.1],[5.32,.15,1.23,-.34,-.05,-.25,-2.9,.55],[5.55,.15,1.25,-.34,0,-.25,-2.8,.75],[5.75,.17,1.25,-.36,0,-.2,-2.2,.85],...guarda(1,6.15,.86,.85)],
 C:[[0],[.7,{tx:.1,y:-.05,cx:.1,tz:-.04}],[1.5,{tx:.02,cz:-.08,ty:-.06}],[3,{tx:.02,cz:.08,ty:-.05}],[4.2,{tx:.02,cz:-.05}],[4.45,{tx:.07,y:-.02}],[4.7,{tx:-.06,cx:-.06}],[5.3,{tx:.03,y:-.01}],[5.75,{tx:0,cx:.12}],[6,{cx:-.02}],[6.45,{tx:.1,y:-.05,cx:.1,tz:-.04}],[7.3]],
 ev:[[.86,()=>toma(O.moneda,1)],[4.58,()=>{lanza(O.moneda,1,.68,.42,5,1,.2);suena(2600,.12,.01,'sine',3000)}],[6.45,()=>quita(O.moneda)]],
 mira:[[0,AB(1)],[1.1,'moneda'],[2.6,CAM],[3.3,'moneda'],[5.6,CAM],[6.15,AB(1)],[6.8,null]],
 x(u,l,r,P){const o=O.moneda,w=vent(u,1.2,4.42,.22);if(o.modo!=1)return; // camina de nudillo en nudillo, ida y vuelta, y otra vez
  const n=cl((u-1.6)/.2,0,12),i=Math.floor(n),f=su(n-i),pos=q=>{q%=6;return q<=3?q:6-q},a=pos(i),b=pos(Math.min(12,i+1)),s=mz(a,b,f),gi=(a+(b-a)*f)*PI;
  o.gp.set(mz(0,(s-1.5)*.022,w),mz(.012,.052+Math.sin(f*PI)*.02,w),mz(.01,.036,w));o.gq.setFromAxisAngle(v1.set(0,0,1),-gi*w);
  if(w>.01){r.dedos=[0,1,2,3,4].map(j=>j==4?.3:mz(r[6],.2+.32*Math.exp(-(j-s-.45)*(j-s-.45)*3)-.12*Math.exp(-(j-s+.5)*(j-s+.5)*3),w))}r[5]+=Math.sin(n*PI)*.05*w}})}
}

// ---- director: elige, corre, frena si le hablan o lo tocan
const E={a:null,u:0,ie:0,rit:1,esp:1.2,bolsa:[],pide:null,ult:'',toco:null,calla:0,prim:1,du:0};
const vecL=new Array(10),vecR=new Array(10),vecC=new Array(10);
function limpia(){for(const k in O)quita(O[k]);if(paño){paño.on=0;paño.m.visible=false}if(chorro){chorro.on=chorro.ca=0;chorro.m.visible=false}if(motas){motas.L.forEach(o=>o.v=0);motas.m.visible=false}}
function empieza(n,S){if(n=='brindis')n='brindar';if(n=='brindar'&&!O.vaso.modo)n='brindar2';else if(O.vaso.modo&&/pulir|servir/.test(n))n='brindar';E.a=A[n];E.u=0;E.ie=0;E.rit=1;E.ult=n;S.accion=n=='brindar2'?'brindar':n}
function elige(){if(O.vaso.modo)return'brindar';if(E.prim){E.prim=0;return'pulir'}if(!E.bolsa.length){const b=['pulir','limpiar','servir','coctelera','sombrero','bola','moneda'];for(let i=b.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[b[i],b[j]]=[b[j],b[i]]}if(b[b.length-1]==E.ult)b.unshift(b.pop());E.bolsa=b}return E.bolsa.pop()}
// pide una acción. Si está en medio de otra, la termina rápido y sigue con esta
B.haz=n=>{const k=n=='brindis'?'brindar':n;if(!A[k])return false;E.pide=k;B.pinta=1;return true};
B.cosasOf=O;B.haz.lista=['pulir','limpiar','servir','brindar','coctelera','sombrero','bola','moneda'];
const mirada=m=>{if(typeof m!='string')return m.slice();const o=O[m];if(o){v1.copy(o.g.position);if(m!='bola'&&m!='moneda')v1.y+=.07}else v1.setFromMatrixPosition(R.brazos[m=='L'?0:1].agarre.matrixWorld);return[v1.x,v1.y,v1.z]};
function manoEn(P,i,v,w,t){const m=P.mano[i],e=i?1:-1;v2.set(0,-.035,.06);gira(v,v2);const x=[v[0]-v2.x,v[1]-v2.y+Math.sin(t*1.9+i)*.004*(1-E.rit),v[2]-v2.z];for(let j=0;j<3;j++){m.p[j]=mz(m.p[j],x[j],w);m.r[j]=mz(m.r[j],v[3+j],w);m.codo[j]=mz(m.codo[j],v[7+j],w)}
 const c=m.cierre,d=v.dedos;m.cierre=d||Array.isArray(c)?[0,1,2,3,4].map(j=>mz(Array.isArray(c)?c[j]:c,d?d[j]:v[6],w)):mz(c,v[6],w);v.dedos=null}
function capa(P,t,dt,S){if(!R)return;E.du=0;S.bebe=0;if(!S.accion&&S.reposo&&(S.reposo.dormido||S.reposo.gesto))return;if(S.toco)oye=1;
 // primero saluda; cuando termina de hablar se pone a trabajar
 if(E.ini&&!E.pide){const k=t-S.entro;if(k<1.1||k<2.7&&S.habla>0)return;E.ini=0;E.esp=.12;E.calla=0}
 if(B.quieto()&&!E.a){S.accion=null;E.pide=null;return}
 const nuevo=S.toco&&S.toco!==E.toco;E.toco=S.toco;if(nuevo)E.calla=1.1;if(S.habla>0)E.calla=Math.max(E.calla,.45);E.calla=Math.max(0,E.calla-dt);
 if(!E.a){S.accion=null;if(E.pide){empieza(E.pide,S);E.pide=null}else{if(E.calla<=0||E.prim)E.esp-=dt;if(E.esp<=0)empieza(elige(),S)}if(!E.a)return}
 const a=E.a,u0=E.u;let meta=E.pide?1.7:1;if(E.calla>0&&!E.pide&&a.ok.some(k=>E.u>=k[0]&&E.u<=k[1]))meta=S.habla>0&&t-(S.toco?S.toco.t:-9)>1.1&&a.rep&&a.rep.some(k=>u0>=k[0]&&u0<=k[1])?.5:0;E.rit+=(meta-E.rit)*(1-Math.exp(-dt*(meta?5:9)));if(E.rit<.01&&!meta)E.rit=0;
 const du=E.du=dt*E.rit,u=E.u=Math.min(a.d,E.u+du);while(E.ie<a.ev.length&&a.ev[E.ie][0]<=u)a.ev[E.ie++][1]();
 const w=su(u/.22)*su((a.d-u)/.3+.0),l=a.L?lee(a.L,u,vecL):vecL,r=a.R?lee(a.R,u,vecR):vecR,c=lee(a.C,u,vecC);
 for(let j=0;j<3;j++){P.torso[j]+=c[j];P.raiz[j]+=c[3+j];P.cabeza[j]+=c[6+j]}P.boca=Math.max(P.boca,c[9]);
 if(S.accion=='brindar')S.bebe=vent(u,2.35,4.85,.2);else if(S.accion=='pulir')S.bebe=vent(u,3.55,5,.2); // cosas pegadas a la cara: charla no mueve la cabeza
 a.x&&a.x(u,l,r,P);a.hace&&a.hace(u,du);if(a.L)manoEn(P,0,l,w,t);if(a.R)manoEn(P,1,r,w,t);
 let m;for(const k of a.mira)if(u>=k[0])m=k[1];if(m&&(E.calla<=0||E.pide)){const q=mirada(m);q[1]=Math.max(q[1],1.65+P.raiz[1]-Math.hypot(q[0],q[2]+.75)*.2);P.mira=q}
 if(u>=a.d){E.a=null;S.accion=null;E.esp=E.pide?.15:3+Math.random()*4;if(O.vaso.modo)E.esp=3.2}}
B.capa({n:'oficio',orden:5,f:capa});
B.parte({n:'oficio',arma(H){h=H;T=h.THREE;v1=new T.Vector3();v2=new T.Vector3();v3=new T.Vector3();q1=new T.Quaternion();q2=new T.Quaternion();q3=new T.Quaternion();eu=new T.Euler();m1=new T.Matrix4();UNO=new T.Vector3(1,1,1);
  R=B.rig();creaPaño();creaVaso();creaResto();acciones()},
 entra(S){E.a=null;E.pide=null;E.ini=1;E.esp=1.2;E.calla=0;E.toco=null;S.accion=null;if(R)limpia()},
 anima(t,dt,S){if(!R)return;for(const k in O)if(O[k].modo){mueve(O[k],E.du||(E.a?0:dt),dt);O[k].g.updateMatrixWorld(true)}liquido(E.du,dt);chorrea(E.du);tela(dt);if(motas.m.visible||motas.L.some(o=>o.v>0))motea(dt)}});
}
