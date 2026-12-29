// LOS TACOS: cada uno se tornea de una pieza (perfil + textura pintada) y lleva sus adornos en 3D.
// TACO3.arma(id,h) devuelve el grupo. La suela queda en z=0 y el taco crece hacia +z.
(()=>{
const Z=1.5,A=.126,PI=Math.PI,TAU=PI*2;
const azar=s=>()=>(s=Math.imul(s^s>>>15,2246822519)+0x9E3779B9|0,((s^s>>>13)>>>0)/4294967296);
// perfil común: suela, virola, flecha, anillo, antebrazo, forro, manga y tope [z, radio]
const BASE=[[0,.006],[.002,.0092],[.012,.0097],[.0121,.0105],[.045,.0108],[.62,.0156],[.6201,.0188],[.632,.0198],[.65,.0198],[.662,.0186],[.6621,.0176],[.97,.0206],[.9701,.0224],[.99,.0224],[.9901,.0208],[1.25,.0222],[1.2501,.0242],[1.27,.0242],[1.2701,.0228],[1.45,.0252],[1.4501,.0272],[1.47,.0276],[1.485,.026],[1.5,.019],[1.5005,.001]];
window.TACO3={arma(id,h){
 const T=h.THREE,g=new T.Group(),pv=new T.Group();pv.rotation.x=-.075;g.add(pv);const az=azar(id.length*977+id.charCodeAt(1)*31);
 // ---- lienzos: color, relieve/aspereza/metal y brillo. Se dibuja en metros: x = vuelta (0 a A), y = largo (0 a Z)
 const lz=(w,hh)=>{const c=document.createElement('canvas');c.width=w;c.height=hh;const x=c.getContext('2d');x.setTransform(w/A,0,0,-hh/Z,0,hh);x.lineCap='round';x.lineJoin='round';return x},c=lz(512,2048),o=lz(256,1024);let e=null;
 // q: h relieve 0-1, r aspereza, m metal, e color que brilla, l grosor de línea, v repite al dar la vuelta
 const f=(col,p,q={})=>{const s=q.l,go=(x,k)=>{const d=()=>{x.beginPath();p(x);if(s){x.lineWidth=s;x.strokeStyle=k;x.stroke()}else{x.fillStyle=k;x.fill()}};d();if(q.v)for(const t of[-A,A]){x.save();x.translate(t,0);d();x.restore()}};
  if(col)go(c,col);if(q.r!=null)go(o,`rgb(${(q.h??.5)*255|0},${q.r*255|0},${(q.m||0)*255|0})`);
  if(q.e){if(!e){e=lz(256,1024);e.fillStyle='#000';e.fillRect(0,0,A,Z)}go(e,q.e)}},
 R=(z0,z1,x0=0,x1=A)=>x=>x.rect(x0,z0,x1-x0,z1-z0),
 banda=(z0,z1,col,q={r:.5})=>f(col,R(z0,z1),q),
 // veta de madera sobre un tramo
 veta=(z0,z1,col,osc,n=150,a=.3)=>{banda(z0,z1,col,{r:.42,h:.5});c.save();c.beginPath();c.rect(0,z0,A,z1-z0);c.clip();for(let i=0;i<n;i++){const x=az()*A,z=z0+az()*(z1-z0),l=.06+az()*.3,w=(az()-.5)*.006;c.globalAlpha=a*(.3+az()*.7);c.strokeStyle=az()<.25?'#fff2d0':osc;c.lineWidth=.0004+az()*.0011;c.beginPath();c.moveTo(x,z);c.bezierCurveTo(x+w,z+l*.3,x-w,z+l*.7,x+w*.5,z+l);c.stroke()}c.restore();c.globalAlpha=1},
 nudo=(x,z,s,k)=>{for(let i=5;i>0;i--)f(i%2?k:'#0006',q=>q.ellipse(x,z,s*i/5,s*i/2.6,0,0,TAU))},
 // metal con canto claro y oscuro
 metal=(z0,z1,a,b,q={})=>{banda(z0,z1,a,{r:.3,m:.85,h:.5,...q});const d=(z1-z0)*.22;banda(z0,z0+d,b,{r:.45,m:.7,h:.25});banda(z1-d,z1,b,{r:.45,m:.7,h:.25})},
 // puntas incrustadas: n rombos largos con filete
 puntas=(z0,z1,n,w,cap,q={r:.35})=>{for(let i=0;i<n;i++){const x=(i+.5)/n*A;cap.forEach(([k,s],j)=>f(k,y=>{const t=(z1-z0)*(1-s)*.35;y.moveTo(x-w*s,z1);y.lineTo(x,z0+t);y.lineTo(x+w*s,z1);y.closePath()},{...q,h:.5+j*.12,...(cap[j][2]||{}),v:1}))}},
 // forro de hilo o cuero enrollado
 forro=(z0,z1,a,b,p=.0034,cu)=>{banda(z0,z1,a,{r:.95,h:.7});for(let z=z0,i=0;z<z1;z+=p,i++){f(b,y=>{y.moveTo(0,z);y.lineTo(A,z+p)},{l:p*.3,r:1,h:.1});cu&&i%cu==0&&f('#0005',R(z,z+p*.9))}},
 rombos=(z0,z1,n,k,q={r:.3,m:.8,h:.7})=>{for(let i=0;i<4;i++)for(let j=0;j<n;j++){const x=(i+.5)/4*A,z=z0+(j+.5)*(z1-z0)/n,d=(z1-z0)/n*.4,w=Math.min(.0095,d*.6);f(k,y=>{y.moveTo(x-w,z);y.lineTo(x,z-d);y.lineTo(x+w,z);y.lineTo(x,z+d);y.closePath()},q)}},
 raya=(pts,k,q)=>f(k,y=>pts.forEach((p,i)=>i?y.lineTo(p[0],p[1]):y.moveTo(p[0],p[1])),q),
 uso=(n,k='#2a1808')=>{for(let i=0;i<n;i++){const x=az()*A,z=.06+az()*1.4;raya([[x,z],[x+(az()-.5)*.008,z+.004+az()*.03]],k,{l:.0005+az()*.0005,r:.8,h:.2})}};
 // ---- piezas
 const mats=[],MC={},M=(k,q={})=>{const t=k+JSON.stringify(q);if(MC[t])return MC[t];const m=new T.MeshPhysicalMaterial({color:k,roughness:.5,clearcoat:.25,clearcoatRoughness:.4,envMapIntensity:.6,...q});m.color.multiplyScalar(.62);mats.push(m);return MC[t]=m},
 luz=(k,i=1.8)=>{const t='L'+k;if(MC[t])return MC[t];const m=new T.MeshBasicMaterial({color:k});mats.push(m);h.caliente(m,i);return MC[t]=m},
 at=(geo,m,x,y,z,rx=0,ry=0,rz=0)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);q.rotation.set(rx,ry,rz);q.castShadow=true;pv.add(q);return q},
 cil=(z0,z1,r0,r1,m,n=16)=>at(new T.CylinderGeometry(r1,r0,z1-z0,n),m,0,0,(z0+z1)/2,PI/2),
 aro=(z,r,m,t=.0035,n=20)=>at(new T.TorusGeometry(r,t,6,n),m,0,0,z),
 bola=(r,m,x,y,z,a=1,b=1,d=1,s=12)=>{const q=at(new T.SphereGeometry(r,s,Math.max(6,s*.7|0)),m,x,y,z);q.scale.set(a,b,d);return q},
 cono=(r,l,m,x,y,z,rx=0,ry=0,rz=0,n=7)=>at(new T.ConeGeometry(r,l,n),m,x,y,z,rx,ry,rz),
 // púa que nace en la superficie: ángulo a, inclinada hacia atrás
 pua=(z,a,rr,r,l,m,inc=.5,n=6)=>{const q=at(new T.ConeGeometry(r,l,n),m,0,0,0),d=new T.Vector3(-Math.sin(a)*Math.cos(inc),Math.cos(a)*Math.cos(inc),Math.sin(inc));q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d);q.position.set(-Math.sin(a)*rr,Math.cos(a)*rr,z).addScaledVector(d,l*.38);return q},
 tubo=(P,t,m,n=40,k=6,fin)=>{const cu=new T.CatmullRomCurve3(P.map(p=>new T.Vector3(...p))),G=new T.TubeGeometry(cu,n,t,k);if(fin){const a=G.attributes.position,v=new T.Vector3();for(let i=0;i<=n;i++){cu.getPointAt(i/n,v);const s=fin(i/n);for(let j=0;j<=k;j++){const q=i*(k+1)+j;a.setXYZ(q,v.x+(a.getX(q)-v.x)*s,v.y+(a.getY(q)-v.y)*s,v.z+(a.getZ(q)-v.z)*s)}}G.computeVertexNormals()}return at(G,m,0,0,0)},
 heli=(z0,z1,r0,r1,vu,t,m,ph=0,fin,n)=>{const P=[],k=Math.ceil(vu*9)+2;for(let i=0;i<=k;i++){const u=i/k,a=ph+u*vu*TAU,r=r0+(r1-r0)*u;P.push([Math.cos(a)*r,Math.sin(a)*r,z0+(z1-z0)*u])}return tubo(P,t,m,n||Math.ceil(vu*17),6,fin)},
 oro=()=>M('#d9a23a',{metalness:.85,roughness:.28}),fierro=()=>M('#6d7274',{metalness:.75,roughness:.45}),hue=()=>M('#e3d5ac',{roughness:.62});
 let perfil=BASE,giro=PI/4;const ARR=A*.375,liso=new Set();
 const punta=(vir='#fff6e2',su='#3f9fc6')=>{banda(0,.012,su,{r:.95,h:.6});banda(.012,.045,vir,{r:.28,h:.6});banda(.043,.0455,'#1a1210',{r:.4})};
 const perf=fn=>BASE.map(([z,r])=>[z,fn(z,r)]);

 ({
 escoba(){perfil=[...BASE.slice(0,5),[.62,.0162],[1.1,.0182],[1.4,.0192],[1.4001,.021],[1.43,.0225],[1.46,.0225],[1.47,.018],[1.4705,.001]];
  veta(.045,1.5,'#d9b57c','#7a4d22',240,.4);nudo(ARR,.36,.006,'#7a4d22');nudo(A*.3,.88,.007,'#6a3f1a');nudo(A*.62,1.2,.006,'#7a4d22');
  // pintura roja gastada y cinta
  f('#a8342a',x=>{x.moveTo(0,.7);for(let i=0;i<=24;i++)x.lineTo(i/24*A,.69+az()*.035*(i%2));x.lineTo(A,.93);for(let i=24;i>=0;i--)x.lineTo(i/24*A,.93+az()*.03*(i%2));x.closePath()},{r:.4,h:.6});for(let i=0;i<26;i++)f('#d9b57c',x=>x.ellipse(az()*A,.7+az()*.24,.001+az()*.0028,.003+az()*.012,0,0,TAU),{r:.6,h:.5});
  for(let i=0;i<9;i++)banda(1.02+i*.022,1.043+i*.022,i%2?'#8b8f90':'#9ea2a3',{r:.42,m:.25,h:.4+.3*(i%2)});for(let i=0;i<9;i++)raya([[0,1.02+i*.022],[A,1.026+i*.022]],'#4b4f50',{l:.0011,r:.8,h:.1});uso(50);punta('#d8cdb2');banda(1.4,1.47,'#7a7c78',{r:.45,m:.7});
  heli(.46,.56,.0166,.017,7,.0016,M('#b89a62',{roughness:1,clearcoat:0}));bola(.0038,fierro(),0,.0172,.63,1,.5,1);bola(.0038,fierro(),.006,.0186,1.3,1,.5,1);
  // cerdas de paja atadas con alambre
  const pj=[M('#d9ae55',{roughness:1,clearcoat:0}),M('#b98a38',{roughness:1,clearcoat:0})];pj.forEach(m=>liso.add(m));const nu=M('#a87a30',{roughness:1,clearcoat:0});at(new T.CylinderGeometry(.041,.0195,.15,14),nu,0,0,1.545,PI/2);for(let i=0;i<90;i++){const a=i*2.4,r=.0195*(i<60?1:Math.sqrt((i-60)/30)),l=.15+az()*.045,q=at(new T.CylinderGeometry(.0013,.0026,l,4),pj[i%2],Math.cos(a)*r*1.56,Math.sin(a)*r*1.56,1.46+l/2);q.rotation.set(PI/2-Math.sin(a)*r*7.6,0,-Math.cos(a)*r*7.6)}
  for(const z of[1.49,1.505])aro(z,.0265,fierro(),.0022)},
 roble(){veta(.045,.62,'#dcb578','#6e4018',200,.42);veta(.66,1.5,'#5a3018','#1e0c04',330,.6);punta();metal(.62,.662,'#8b8f8c','#3c4040');
  puntas(.5,.62,4,.009,[['#5a3018',1],['#c98d4a',.62],['#3a1c0c',.36]]);puntas(.7,.97,4,.012,[['#c98d4a',1],['#8a4f24',.72],['#e8bd78',.36]]);
  metal(.97,.99,'#8b8f8c','#3c4040');forro(.99,1.25,'#6d3f22','#2c1408',.0125);for(let z=.996;z<1.25;z+=.0125)f('#e2c08a',x=>x.rect(ARR-.0016,z,.0032,.006),{r:.9,h:.9});metal(1.25,1.27,'#8b8f8c','#3c4040');
  // hojas de roble talladas en la manga
  for(let i=0;i<4;i++){const x=(i+.5)/4*A,z=1.36;f('#d9a441',y=>{y.moveTo(x,z-.07);for(const s of[1,-1]){const S=[];for(let k=0;k<4;k++)S.push([x+s*.0118*(1-k*.13),z-.045+k*.028],[x+s*.0045,z-.03+k*.028]);(s>0?S:S.reverse()).forEach((p,j)=>j||s<0?y.lineTo(p[0],p[1]):y.lineTo(p[0],p[1]));if(s>0)y.lineTo(x,z+.07)}y.closePath()},{r:.32,m:.8,h:.8});raya([[x,z-.08],[x,z+.06]],'#6a4312',{l:.0012,r:.5,m:.5,h:.3})}
  metal(1.45,1.5,'#6d7274','#2c3032');uso(36);
  for(const z of[.641,.98,1.26])for(let i=0;i<6;i++){const a=i/6*TAU+PI/2,r=z<.7?.0202:z<1?.0228:.0246;bola(.0032,fierro(),Math.cos(a)*r,Math.sin(a)*r,z,1,1,1,7)}
  // bellota en el tope
  cil(1.488,1.51,.0235,.028,M('#4a2812',{roughness:.9}));aro(1.51,.027,M('#6d3f22',{roughness:.9}),.0042);bola(.0245,M('#b5762c',{roughness:.3}),0,0,1.515,1,1,1.75,16);cono(.004,.012,M('#4a2812',{roughness:.9}),0,0,1.562,PI/2)},
 fresno(){veta(.045,.62,'#f6e4be','#c79a5c',170,.34);veta(.66,.97,'#efd6a4','#b98a4c',150,.34);punta('#ffffff','#2f8fc0');
  const az1='#1f6f94',az2='#7fd0e0',na='#f4f0e2';metal(.62,.662,'#e4e8ea','#7c8a92');banda(.636,.646,az1,{r:.25,h:.6});
  puntas(.44,.62,4,.0085,[[az1,1],[na,.7],['#2f9fb8',.44]],{r:.22});puntas(.8,.97,4,.0125,[[na,1],[az1,.84],[az2,.5],['#0f3e58',.26]],{r:.22});
  metal(.97,.99,'#e4e8ea','#7c8a92');forro(.99,1.25,'#e9ecea','#7aa6b8');for(let z=1;z<1.25;z+=.021)banda(z,z+.0068,'#2f7f9f',{r:.95,h:.8});metal(1.25,1.27,'#e4e8ea','#7c8a92');
  banda(1.27,1.45,'#164f6c',{r:.2,h:.5});rombos(1.285,1.435,1,na,{r:.18,h:.75});rombos(1.31,1.41,1,az1,{r:.2,h:.6});for(let i=0;i<8;i++)for(const z of[1.29,1.43])f(na,x=>x.ellipse((i+.5+.5)/8*A,z,.0021,.0021,0,0,TAU),{r:.15,h:.8,v:1});metal(1.45,1.5,'#e4e8ea','#7c8a92');
  // golondrina de plata en el antebrazo y piedra azul en el tope
  const pl=M('#eef2f4',{metalness:.8,roughness:.22}),av=(k,q,e)=>f(k,y=>{const X=ARR,Y=.725,P=(a,b)=>[X+a*e,Y+b*e];y.moveTo(...P(0,-.026));y.quadraticCurveTo(...P(.004,-.02),...P(.0045,-.01));y.quadraticCurveTo(...P(.013,-.02),...P(.021,.012));y.quadraticCurveTo(...P(.012,-.002),...P(.004,.008));y.lineTo(...P(.0085,.04));y.lineTo(...P(0,.02));y.lineTo(...P(-.0085,.04));y.lineTo(...P(-.004,.008));y.quadraticCurveTo(...P(-.012,-.002),...P(-.021,.012));y.quadraticCurveTo(...P(-.013,-.02),...P(-.0045,-.01));y.quadraticCurveTo(...P(-.004,-.02),...P(0,-.026));y.closePath()},q);av('#0f3e58',{r:.25,h:.5},1.18);av('#f2f6f8',{r:.2,m:.7,h:.85},1);
  bola(.0205,M('#1f86b4',{roughness:.06,clearcoat:1,emissive:'#0a4a78',emissiveIntensity:.7}),0,0,1.503,1,1,.72,10);aro(1.497,.0212,pl,.0035)},
 cobra(){// escamas a lo largo del mango
  veta(.045,.62,'#d8c48e','#6a5a2a',170,.4);punta('#efe6c4','#4a8a3a');metal(.62,.662,'#c9a348','#5a4312');
  puntas(.46,.62,4,.0085,[['#23401f',1],['#6f9a3a',.66],['#d9c15a',.3]]);
  banda(.662,1.45,'#1f3a1c',{r:.45,h:.2});for(let j=0;j<60;j++)for(let i=0;i<9;i++){const x=(i+(j%2)/2)/9*A,z=.668+j*.0134,cl=Math.abs(((x/A*2+.5)%1)-.5)*2,k=(j+Math.round(cl*3))%7<2?'#d6bf56':j%7<4?'#4f8a34':'#2f6428';f(k,y=>{y.moveTo(x-.0066,z);y.quadraticCurveTo(x-.006,z+.011,x,z+.0165);y.quadraticCurveTo(x+.006,z+.011,x+.0066,z);y.quadraticCurveTo(x,z-.0055,x-.0066,z)},{r:.28,h:.85,v:1})}
  metal(.97,.99,'#c9a348','#5a4312');metal(1.25,1.27,'#c9a348','#5a4312');metal(1.45,1.5,'#c9a348','#5a4312');
  // la cobra enroscada: cola en el tope, cabeza sobre el antebrazo
  const pi=M('#5c9a3c',{roughness:.3,clearcoat:.6}),vi=M('#d9c870',{roughness:.4}),P=[],N=46;for(let i=0;i<=N;i++){const u=i/N,a=PI/2+(u-0)*TAU*3.5,z=1.43-u*.72,r=.0262-u*.0035;P.push([Math.cos(a)*r,Math.sin(a)*r,z])}
  const w=P[N];P.push([0,-.026,.69],[.024,-.004,.672],[.012,.026,.655],[0,.0315,.63]);tubo(P,.0078,pi,120,8,u=>u<.25?.25+u*3:u>.9?1-(u-.9)*1.5:1);
  // capucha, cabeza, ojos, colmillos y lengua
  bola(.0165,pi,0,.0325,.632,1.35,.34,1.5);bola(.0085,vi,0,.0365,.634,.7,.25,1.6);bola(.0098,pi,0,.035,.596,1.05,.62,1.5);for(const s of[-1,1]){bola(.0029,luz('#ffc52e',1.5),s*.0068,.0392,.59,1,1,1.1,8);bola(.0013,M('#0a0a06'),s*.0074,.0414,.588,.6,1,1.6,6);cono(.0012,.0085,hue(),s*.0038,.028,.584,PI)}
  tubo([[0,.0315,.584],[0,.0312,.57],[.003,.0325,.56]],.0008,M('#d1302a'),6,4);tubo([[0,.0312,.57],[-.003,.0325,.56]],.0008,M('#d1302a'),4,4);
  bola(.018,M('#2f9a4a',{roughness:.05,clearcoat:1,emissive:'#0f5a22',emissiveIntensity:.8}),0,0,1.503,1,1,.8,8);aro(1.495,.0205,oro(),.004)},
 marfil(){veta(.045,.62,'#fbf0d4','#d8bd88',120,.3);banda(.66,1.5,'#f6e9c8',{r:.26,h:.5});punta('#e2b04a','#a8342a');
  const or='#dfa838',os='#7a4d10';metal(.62,.662,or,os);puntas(.42,.62,4,.0085,[[or,1,{m:.85,r:.28}],['#8c1f1c',.74],[or,.28,{m:.85,r:.28}]]);
  // grabado de volutas en tinta sepia
  const vol=(x,z,s,d)=>f('#7a5526',y=>{for(let i=0;i<=26;i++){const a=i/26*TAU*1.4,r=s*(1-i/30);y[i?'lineTo':'moveTo'](x+d*Math.cos(a)*r,z+Math.sin(a)*r*1.25)}},{l:.0011,r:.6,h:.15,v:1});
  for(let j=0;j<5;j++)for(let i=0;i<4;i++){const x=(i+.5)/4*A,z=.7+j*.056;vol(x-.0066,z,.0058,1);vol(x+.0066,z,.0058,-1);raya([[x,z-.024],[x,z+.022]],'#7a5526',{l:.0009,r:.6,h:.2})}
  metal(.97,.99,or,os);banda(.99,1.25,'#8c1f1c',{r:.7,h:.55});for(const x of[c,o]){x.save();x.beginPath();x.rect(0,.99,A,.26);x.clip()}for(let i=-10;i<14;i++)for(const s of[-1,1])raya(s>0?[[0,.97+i*.021],[A,.97+i*.021+.126]]:[[0,1.096+i*.021],[A,.97+i*.021]],'#4a0c0c',{l:.0012,r:.95,h:.1});c.restore();o.restore();metal(1.25,1.27,or,os);banda(1.27,1.45,'#f6e9c8',{r:.24,h:.5});
  for(let i=0;i<4;i++){const x=(i+.5)/4*A;f(or,y=>{y.moveTo(x-.0095,1.33);y.lineTo(x-.0095,1.375);y.lineTo(x-.005,1.352);y.lineTo(x,1.39);y.lineTo(x+.005,1.352);y.lineTo(x+.0095,1.375);y.lineTo(x+.0095,1.33);y.closePath()},{r:.26,m:.88,h:.85});f('#b3261f',y=>y.ellipse(x,1.342,.0026,.0032,0,0,TAU),{r:.1,h:.9});raya([[x-.0095,1.322],[x+.0095,1.322]],or,{l:.0025,r:.26,m:.88,h:.8})}
  metal(1.45,1.5,or,os);
  for(const[z,r]of[[.632,.0205],[.65,.0205],[.98,.0232],[1.26,.025]])aro(z,r,oro(),.003);for(let i=0;i<8;i++){const a=i/8*TAU+PI/2;bola(.0026,M('#fff8e6',{roughness:.12,clearcoat:1}),Math.cos(a)*.0212,Math.sin(a)*.0212,.641,1,1,1,8)}
  // corona con rubí
  cil(1.48,1.512,.0265,.0285,oro(),20);aro(1.485,.0278,oro(),.003);for(let i=0;i<8;i++){const a=i/8*TAU+PI/2,x=Math.cos(a)*.0275,y=Math.sin(a)*.0275;cono(.0072,.03,oro(),x,y,1.525,PI/2,0,0,5);bola(.0036,i%2?M('#c4271f',{roughness:.05,clearcoat:1,emissive:'#5a0a08',emissiveIntensity:.6}):M('#fff8e6',{roughness:.12,clearcoat:1}),x,y,1.543,1,1,1,8)}
  bola(.0215,M('#c4271f',{roughness:.04,clearcoat:1,emissive:'#6a0c0a',emissiveIntensity:.8}),0,0,1.515,1,1,.95,8)},
 rayo(){const vi='#2a2146',lu='#b79bff',cb='#d0793a';banda(.045,.62,'#b7b2c4',{r:.32,m:.55,h:.5});for(let i=0;i<90;i++)raya([[az()*A,.05+az()*.5],[az()*A,.05+az()*.5]].map((p,j,a)=>[a[0][0],p[1]]),'#8b86a0',{l:.0006,r:.5,m:.5,h:.4});punta('#e9e4ff','#7a5cff');banda(.66,1.5,vi,{r:.28,m:.35,h:.5});
  // relámpagos que cruzan todo el taco y encienden
  const ray=(x,z0,z1,w,ra)=>{const P=[[x,z0]];let k=1;for(let z=z0+.022;z<z1;z+=.016+az()*.016,k=-k)P.push([x+k*(.003+az()*w),z]);P.push([x,z1]);raya(P,'#6a48e0',{l:.0046,r:.3,h:.4,e:'#3a1f9a',v:1});raya(P,'#efe6ff',{l:.0017,r:.2,h:.3,e:'#d8c6ff',v:1});if(ra)P.forEach((p,i)=>i%3==1&&raya([p,[p[0]+k*.006,p[1]+.014],[p[0]+k*.004,p[1]+.026]],'#cdb8ff',{l:.0011,r:.2,h:.4,e:'#9a7cff',v:1}))};
  for(let i=0;i<2;i++)ray((i+.5)/2*A+(i?0:A/4)-(i?A/4:0),.2,.615,.004);for(let i=0;i<4;i++){ray((i+.5)/4*A,.67,.965,.0065,1);ray((i+.5)/4*A,1.275,1.445,.0075,1)}
  metal(.62,.662,cb,'#5a2a10');metal(.97,.99,cb,'#5a2a10');banda(.99,1.25,'#17122a',{r:.85,h:.5});metal(1.25,1.27,cb,'#5a2a10');metal(1.45,1.5,'#5c5870','#2a2838');
  const co=M('#e08a48',{metalness:.85,roughness:.25});heli(1.0,1.24,.0218,.0232,17,.0025,co,0,0,230);
  // aisladores y bobina que chispea en el tope
  const vd=M('#8a70e8',{roughness:.06,clearcoat:1,emissive:'#4a2ad0',emissiveIntensity:.9});for(const z of[.69,.708])aro(z,.0195,vd,.0045);for(let i=0;i<4;i++)aro(1.482+i*.011,.0225-i*.003,vd,.0055);bola(.017,co,0,0,1.54,1,1,1,14);
  for(let i=0;i<5;i++){const a=i/5*TAU+.3,P=[[Math.cos(a)*.016,Math.sin(a)*.016,1.543]];for(let k=1;k<4;k++)P.push([Math.cos(a+(k%2?.25:-.2))*(.016+k*.0075),Math.sin(a+(k%2?.25:-.2))*(.016+k*.0075),1.543-k*.011]);tubo(P,.0011,luz('#c9b2ff',2.2),9,4,u=>1.1-u)}},
 industrial(){perfil=[[0,.006],[.002,.0092],[.012,.0097],[.0121,.0112],[.05,.0118],[.0501,.0128],[.6,.0168],[.6001,.0265],[.625,.0265],[.6251,.0178],[.97,.0192],[.9701,.0265],[.995,.0265],[.9951,.0205],[1.25,.0215],[1.2501,.028],[1.275,.028],[1.2751,.0225],[1.45,.024],[1.4501,.029],[1.48,.029],[1.4801,.012],[1.5,.012],[1.5005,.001]];
  const ox=(z0,z1,b)=>{banda(z0,z1,b,{r:.45,m:.7,h:.55});for(let i=0;i<(z1-z0)*240;i++){const s=.0012+az()*.005,x=az()*A,z=z0+az()*(z1-z0),k=['#8a4a22','#b0632c','#6a3216','#4a2814'][i%4];f(k,y=>y.ellipse(x,z,s,s*(1+az()*2.4),0,0,TAU),{r:.92,m:.1,h:.35+az()*.25,v:1})}};
  ox(.045,.6,'#9aa09c');punta('#c9a348','#d0c04a');metal(.012,.05,'#c9a348','#6a4c14');ox(.625,.97,'#7d8480');ox(1.275,1.45,'#7d8480');for(const[a,b]of[[.6,.625],[.97,.995],[1.25,1.275],[1.45,1.48]])banda(a,b,'#5c605c',{r:.5,m:.75,h:.5});
  // franjas de peligro
  for(const[a,b]of[[.66,.76],[1.3,1.42]]){banda(a,b,'#e0a81e',{r:.5,h:.6});for(let i=-7;i<12;i++)f('#17140f',y=>{const x=i*.0252;y.moveTo(x,a);y.lineTo(x+.0126,a);y.lineTo(x+.0126+(b-a)*.6,b);y.lineTo(x+(b-a)*.6,b);y.closePath()},{r:.6,h:.6});for(let i=0;i<34;i++)f('#7a4a28',y=>y.ellipse(az()*A,a+az()*(b-a),.001+az()*.002,.002+az()*.004,0,0,TAU),{r:.9,m:.3,h:.3})}
  forro(.995,1.25,'#3a332c','#120d0a',.011,3);c.save();c.beginPath();c.rect(0,1.48,A,.02);c.clip();banda(1.48,1.5,'#7d8480',{r:.4,m:.8});c.restore();
  const tu=M('#b9a06a',{metalness:.8,roughness:.35}),ox3=M('#8a5a38',{metalness:.5,roughness:.7});for(const[z,r]of[[.6125,.0225],[.9825,.0225],[1.2625,.024],[1.465,.0245]])for(let i=0;i<6;i++){const a=i/6*TAU+PI/2;at(new T.CylinderGeometry(.0042,.0042,.033,6),tu,Math.cos(a)*r,Math.sin(a)*r,z,PI/2)}
  // manómetro, cañito de cobre y volante de válvula
  at(new T.CylinderGeometry(.005,.005,.02,8),tu,0,.024,.83);at(new T.CylinderGeometry(.0235,.0235,.012,20),tu,0,.037,.83);at(new T.CylinderGeometry(.02,.02,.0125,20),M('#f4ecd2',{roughness:.3}),0,.0374,.83);for(let i=0;i<7;i++){const a=-2.2+i*.73;at(new T.BoxGeometry(.0016,.001,.0052),M(i>4?'#c22a1c':'#221a14'),Math.sin(a)*.0155,.0442,.83-Math.cos(a)*.0155,0,-a)}at(new T.BoxGeometry(.0022,.0012,.018),M('#c22a1c'),.0055,.0448,.8255,0,-.85);bola(.0028,tu,0,.0448,.83,1,.6,1,8);
  tubo([[.017,.006,.79],[.031,.012,.8],[.033,.012,.88],[.033,.012,.93],[.018,.006,.945]],.0036,M('#cf7a42',{metalness:.85,roughness:.3}),26,7);
  const ro=M('#b32c1e',{roughness:.45});at(new T.TorusGeometry(.036,.0052,8,24),ro,0,0,1.505);for(let i=0;i<5;i++){const a=i/5*TAU+PI/2;at(new T.CylinderGeometry(.0034,.0034,.034,6),ro,Math.cos(a)*.018,Math.sin(a)*.018,1.505,0,0,a-PI/2)}bola(.0095,tu,0,0,1.508,1,1,1,10)},
 arena(){const or='#e0ac44',os='#6a430e',az0='#1d4f66';veta(.045,.62,'#e6cf98','#a87a34',150,.35);punta(or,'#c9a24a');metal(.012,.045,or,os);
  // jeroglíficos inventados sobre bandas de lapislázuli
  banda(.66,.97,'#d9ac50',{r:.34,m:.6,h:.5});puntas(.36,.62,4,.0085,[[az0,1],[or,.72,{m:.85,r:.28}],['#a8342a',.42]]);metal(.62,.662,or,os);
  for(let j=0;j<6;j++){const z=.672+j*.05;banda(z,z+.03,j%2?'#a03a26':az0,{r:.3,h:.4});for(let i=0;i<8;i++){const x=(i+.5)/8*A,t=(i*3+j*5)%5,q={l:.0014,r:.26,m:.85,h:.9},y=z+.015;t==0?f(or,p=>p.ellipse(x,y,.0042,.0055,0,0,TAU),q):t==1?raya([[x-.005,y+.006],[x,y-.007],[x+.005,y+.006]],or,q):t==2?raya([[x,y-.008],[x,y+.009],[x-.004,y+.003],[x+.004,y+.003]],or,q):t==3?raya([[x-.005,y-.005],[x+.005,y-.002],[x-.005,y+.002],[x+.005,y+.006]],or,q):(f(or,p=>p.ellipse(x,y-.003,.003,.0036,0,0,TAU),q),raya([[x,y+.001],[x,y+.009]],or,q))}}
  metal(.97,.99,or,os);forro(.99,1.2,'#3a2412','#120a04',.0046);
  // el mango se afina para alojar el reloj
  perfil=BASE.filter(p=>p[0]<1.2).concat([[1.2,.022],[1.2001,.031],[1.215,.031],[1.2151,.004],[1.4249,.004],[1.425,.031],[1.44,.031],[1.4401,.0272],[1.47,.0276],[1.485,.026],[1.5,.017],[1.5005,.001]]);metal(1.2,1.2155,or,os);metal(1.4245,1.5,or,os);banda(1.216,1.424,'#e8b84a',{r:.6,h:.5});
  const vi=M('#cfeef0',{transparent:true,opacity:.3,roughness:.04,clearcoat:1,envMapIntensity:1.6,depthWrite:false}),G=new T.LatheGeometry([[.0245,-.103],[.0262,-.08],[.0245,-.05],[.013,-.018],[.0042,0],[.013,.018],[.0245,.05],[.0262,.08],[.0245,.103]].map(p=>new T.Vector2(p[0],p[1])),18);const v=at(G,vi,0,0,1.32,PI/2);v.castShadow=false;v.renderOrder=3;v.userData.vid=1;
  const ar=M('#f0bd52',{roughness:.9,clearcoat:0,emissive:'#c97a14',emissiveIntensity:.45,side:T.DoubleSide});const s1=at(new T.LatheGeometry([[.001,-.058],[.016,-.047],[.0222,-.055],[.0238,-.08],[.0225,-.101],[.001,-.101]].map(p=>new T.Vector2(p[0],p[1])),16),ar,0,0,1.32,-PI/2);at(new T.LatheGeometry([[.001,-.036],[.0125,-.02],[.0065,-.007],[.0015,.0],[.001,.0]].map(p=>new T.Vector2(p[0],p[1])).reverse(),14),ar,0,0,1.32,PI/2);
  for(let i=0;i<4;i++){const a=i/4*TAU+PI/4,x=Math.cos(a)*.0292,y=Math.sin(a)*.0292;at(new T.CylinderGeometry(.0024,.0024,.21,7),oro(),x,y,1.32,PI/2);bola(.0046,oro(),x,y,1.32,1,1,1.3,8)}aro(1.32,.0065,oro(),.0026);
  for(const z of[.641,.98,1.207,1.432])aro(z,z<.7?.0205:z<1?.023:.0312,oro(),.0032);
  // escarabajo
  bola(.0112,M('#1f7f8a',{roughness:.12,clearcoat:1,metalness:.3}),0,.0205,.98,1,.6,1.35);bola(.007,M('#1f7f8a',{roughness:.12,clearcoat:1,metalness:.3}),0,.022,.9625,1.1,.6,.7);for(const s of[-1,1])for(let i=0;i<3;i++)tubo([[s*.008,.021,.972+i*.009],[s*.0165,.021,.968+i*.012],[s*.0185,.0145,.964+i*.015]],.0011,oro(),7,4);
  bola(.012,oro(),0,0,1.503,1,1,.9)},
 hueso(){// flecha de fémur; mango de columna vertebral con costillas y cráneo
  perfil=[[0,.006],[.002,.0092],[.012,.0097],[.0121,.0105],[.045,.0112],[.07,.0106],[.3,.0112],[.52,.0128],[.575,.0162],[.605,.0205],[.63,.0212],[.645,.0165],[.66,.0115],[1.42,.0135],[1.4205,.001]];
  banda(.04,1.5,'#e2d3a6',{r:.6,h:.55});punta('#f4ead0','#8c1f1c');for(let i=0;i<170;i++){const x=az()*A,z=.05+az()*.58;raya([[x,z],[x+(az()-.5)*.003,z+.01+az()*.05]],az()<.5?'#b89a62':'#8a6a3a',{l:.0004+az()*.0007,r:.8,h:.25})}for(let i=0;i<34;i++)f('#7a5a30',y=>y.ellipse(az()*A,.52+az()*.12,.0008+az()*.0012,.001+az()*.002,0,0,TAU),{r:.95,h:.05});raya([[A*.5,.16],[A*.46,.2],[A*.52,.235],[A*.47,.29],[A*.5,.33]],'#4a3018',{l:.0011,r:.9,h:0});raya([[A*.46,.2],[A*.38,.22]],'#4a3018',{l:.0008,r:.9,h:0});banda(.66,1.42,'#6a4a2a',{r:.9,h:.4});
  const b=hue(),b2=M('#cbb886',{roughness:.7}),dk=M('#5a3a22',{roughness:.95,clearcoat:0});for(const s of[-1,1])bola(.0135,b,s*.0125,.002,.622,1,1,1.15);
  for(let i=0;i<15;i++){const z=.685+i*.044,r=.0165+i*.0005;cil(z,z+.026,r,r,i%2?b:b2,12);aro(z+.003,r,b,.0032,14);aro(z+.024,r,b,.0032,14);cil(z+.026,z+.044,r*.82,r*.82,dk,10);
   cono(.0062,.032,b,0,r+.0125,z+.02,.75,0,0,5);for(const s of[-1,1])cono(.0048,.026,b,s*(r+.009),.002,z+.015,.35,0,-s*1.45,5);
   if(i<5&&i>0)for(const s of[-1,1])tubo([[s*r,.004,z+.013],[s*(r+.015),-.002,z+.02],[s*(r+.014),-.02,z+.03],[s*.006,-.03,z+.036]],.0028,b,12,5,u=>1.1-u*.5)}
  // cráneo que muerde el tope
  bola(.037,b,0,.006,1.405,1,.92,1.08,18);bola(.024,b,0,-.002,1.372,.95,.75,1);const ng=M('#120a08',{roughness:1,clearcoat:0});/* mira hacia arriba */for(const s of[-1,1]){bola(.0108,ng,s*.0145,.0335,1.402,1,.55,1.1,10);bola(.0032,luz('#ff5a26',2),s*.0145,.0385,1.402,1,1,1,7);bola(.009,b,s*.027,.022,1.428,.7,.8,1.2,8)}cono(.0048,.011,ng,0,.0365,1.424,-PI/2,0,0,3);
  at(new T.BoxGeometry(.034,.016,.018),b,0,.0235,1.4465);for(let i=0;i<6;i++){at(new T.BoxGeometry(.0044,.0062,.011),i==4?oro():M('#f4ead0',{roughness:.3}),-.0128+i*.0051,.0335,1.448)}const q=at(new T.TorusGeometry(.0205,.0062,6,12,PI),b,0,.017,1.452,PI/2,0,0);q.scale.set(1,1,.9);for(let i=0;i<6;i++)at(new T.BoxGeometry(.0042,.006,.009),M('#f4ead0',{roughness:.3}),-.0122+i*.0049,.0275,1.4625);
  heli(1.29,1.335,.0245,.0255,4,.0024,M('#8c1f1c',{roughness:.9,clearcoat:0}))},
 abismo(){perfil=BASE.map(([z,r])=>[z,r*(z>.66?1+.05*Math.sin(z*60):1)]);const mo='#a64dff';banda(.045,1.5,'#241722',{r:.38,h:.5});for(let i=0;i<230;i++){const x=az()*A,z=.05+az()*1.4;raya([[x,z],[x+(az()-.5)*.012,z+.02+az()*.07]],['#3c2838','#150b14','#4a3046'][i%3],{l:.0008+az()*.0022,r:.3+az()*.4,h:.3+az()*.5,v:1})}punta('#5a3a66',mo);
  // grietas por donde sale la luz
  const gr=(x,z,n,w)=>{const P=[[x,z]];for(let i=0;i<n;i++){x+=(az()-.5)*.014;z+=.012+az()*.018;P.push([x,z])}raya(P,'#5a1a9a',{l:w*2.4,r:.5,h:.2,e:'#30085a',v:1});raya(P,'#e6b8ff',{l:w,r:.3,h:0,e:mo,v:1})};for(let i=0;i<7;i++)gr((i+.5)/7*A,.1+i%3*.14,9+i%4,.0013);for(let i=0;i<9;i++)gr((i+.5)/9*A,.66+(i%3)*.2,14,.0017);
  const te=M('#4a2c4c',{roughness:.22,clearcoat:.8}),ve=M('#8a5a86',{roughness:.3,clearcoat:.6});
  for(let k=0;k<3;k++){const ph=k*2.1,vu=2.3+k*.4,z0=1.47,z1=.6+k*.09;heli(z0,z1,.0275,.0205,vu,.0088,te,ph,u=>u<.05?.8:1.15-u*.98,70);for(let i=2;i<22;i++){const u=i/24,a=ph+u*vu*TAU,r=.0275-.007*u+.0082*(1.15-u*.98);bola(.0034*(1.2-u*.8),ve,Math.cos(a)*r,Math.sin(a)*r,z0+(z1-z0)*u,1,1,1,6)}}
  for(let i=0;i<14;i++)pua(1.0+i*.034,i*2.4,.022,.0045,.026,M('#120a12',{roughness:.25,clearcoat:.7}),.6);
  // ojos: uno grande en el tope y dos pequeños en el mango
  const ojo=(r,x,y,z,s)=>{bola(r,M('#efe0f0',{roughness:.08,clearcoat:1}),x,y,z,1,1,1,16);bola(r*.6,luz(mo,1.5),x,y+r*.52*s,z,1,.92,1,16);bola(r*.3,M('#08030c',{roughness:.1}),x,y+r*1.02*s,z,.5,.4,1.6,10);for(const d of[-1,1]){const q=at(new T.SphereGeometry(r*1.14,14,8,0,TAU,0,.98),te,x,y,z,d*1.62)}};
  ojo(.031,0,.006,1.5,1);ojo(.0095,.004,.0215,.79,1);ojo(.0078,-.006,.0235,1.12,1);for(let i=0;i<6;i++){const a=i/6*TAU+.3;tubo([[Math.cos(a)*.024,Math.sin(a)*.024,1.48],[Math.cos(a)*.038,Math.sin(a)*.036,1.51],[Math.cos(a+.3)*.036,Math.sin(a+.3)*.034,1.545],[Math.cos(a+.7)*.026,Math.sin(a+.7)*.025,1.565]],.0058,te,14,6,u=>1.1-u*.95)}},
 ritual(){const ro='#ff4a26';veta(.045,.62,'#4a1c16','#0e0302',190,.6);veta(.66,1.5,'#260c0a','#000000',220,.6);punta('#d9cba2','#8c1f1c');
  // runas inventadas que arden
  const RU=[[[0,-1],[0,1],[.8,.3]],[[-.7,-1],[.7,0],[-.7,1]],[[-.7,1],[0,-1],[.7,1],[-.4,.1],[.4,.1]],[[0,-1],[.7,-.2],[0,.5],[-.7,-.2],[0,-1],[0,1]],[[-.6,-1],[-.6,1],[.6,-1],[.6,1]],[[-.7,-.6],[.7,-.6],[0,1],[-.7,-.6],[0,-1]]];
  const ru=(x,z,s,i)=>{const P=RU[i%6].map(p=>[x+p[0]*s*.6,z+p[1]*s]);raya(P,'#7a1408',{l:.0032,r:.5,h:.2,e:'#5a0c04',v:1});raya(P,'#ffb070',{l:.0013,r:.3,h:.1,e:ro,v:1})};
  for(let j=0;j<8;j++)for(let i=0;i<3;i++)ru((i+.5)/3*A,.2+j*.05,.0088,i*2+j);for(let j=0;j<5;j++)for(let i=0;i<4;i++)ru((i+.5)/4*A,.7+j*.056,.0125,i+j*3);
  const or='#a8782e',os='#3a2208';metal(.62,.662,or,os);metal(.97,.99,or,os);forro(.99,1.25,'#8c1f1c','#3a0808',.0044);metal(1.25,1.27,or,os);
  for(let i=0;i<4;i++){const x=(i+.5)/4*A,z=1.36;f(ro,y=>y.ellipse(x,z,.0125,.0125,0,0,TAU),{l:.0015,r:.3,h:.1,e:ro});const P=[];for(let k=0;k<6;k++){const a=k*TAU*2/5+PI/2;P.push([x+Math.cos(a)*.0118,z+Math.sin(a)*.0118])}raya(P,'#ffb070',{l:.001,r:.3,h:.1,e:ro})}for(const z of[1.3,1.42])raya([[0,z],[A,z]],ro,{l:.0016,r:.3,h:.1,e:ro});metal(1.45,1.5,or,os);
  const ce=M('#eadcb4',{roughness:.45,clearcoat:.5}),hi=M('#a8241c',{roughness:1,clearcoat:0});
  // velas fundidas sobre el mango
  for(const[z,l,x]of[[1.285,.05,0],[1.33,.034,.012],[1.435,.044,-.004]]){at(new T.CylinderGeometry(.0088,.0112,l,10),ce,x,.02+l/2,z);bola(.0145,ce,x,.0225,z,1.1,.4,1.25,10);for(let i=0;i<5;i++){const a=i*1.3+z*9;bola(.0032,ce,x+Math.cos(a)*.0096,.02+l*(.35+.1*(i%4)),z+Math.sin(a)*.0096,1,2.6,1,6)}at(new T.CylinderGeometry(.0007,.0007,.007,4),M('#140a06'),x,.0225+l,z);bola(.0052,luz('#ffab3a',2.4),x,.0335+l,z,1,2.1,1,8)}
  // hilo rojo con talismanes: moneda, hueso y papel
  heli(.71,.95,.0186,.0212,4,.0013,hi);at(new T.CylinderGeometry(.0095,.0095,.0026,14),oro(),0,.0222,.86,.12);at(new T.BoxGeometry(.004,.0034,.004),M('#1a0a06'),0,.0228,.86);const pa=M('#e2cd96',{roughness:1,clearcoat:0,side:T.DoubleSide});at(new T.BoxGeometry(.016,.0012,.046),pa,.002,.0212,.765,-.05,.14);for(let i=0;i<3;i++)at(new T.BoxGeometry(.009-i*.002,.0013,.002),hi,.002,.0219,.753+i*.011,-.05,.14+i*.3);
  // cráneo de cabra en el tope
  const b=hue(),ng=M('#120604',{roughness:1,clearcoat:0});bola(.0245,b,0,0,1.51,1,.8,1.05,14);const mo=at(new T.CylinderGeometry(.0095,.018,.05,8),b,0,.003,1.545,PI/2);for(const s of[-1,1]){bola(.0068,ng,s*.013,.015,1.52,1,.7,1.3,8);bola(.0024,luz(ro,2.2),s*.013,.0195,1.52,1,1,1,6);tubo([[s*.014,.012,1.497],[s*.034,.022,1.482],[s*.048,.018,1.5],[s*.05,.008,1.525],[s*.042,.004,1.538]],.0066,M('#3a2418',{roughness:.8}),22,7,u=>1.1-u*.95);bola(.0021,ng,s*.0036,.0115,1.566,1,.6,2,6)}}
 })[id]();
 // ---- cuerpo torneado
 const L=new T.LatheGeometry(perfil.map(p=>new T.Vector2(p[1],p[0])),24),u=L.attributes.uv,p=L.attributes.position;for(let i=0;i<u.count;i++)u.setY(i,p.getY(i)/Z);L.rotateX(PI/2);L.rotateZ(giro);
 const tx=(x,s)=>{const t=new T.CanvasTexture(x.canvas);t.wrapS=T.RepeatWrapping;t.anisotropy=8;if(s)t.encoding=T.sRGBEncoding;return t},orm=tx(o);
 const cu=new T.MeshPhysicalMaterial({map:tx(c,1),roughnessMap:orm,metalnessMap:orm,bumpMap:orm,bumpScale:.0012,roughness:1,metalness:1,clearcoat:.35,clearcoatRoughness:.3,envMapIntensity:.7});cu.color.setScalar(.5);if(e){cu.emissiveMap=tx(e,1);cu.emissive=new T.Color('#fff');cu.emissiveIntensity=1.5}
 const body=new T.Mesh(L,cu);body.castShadow=true;h.junta(pv,mats.filter(m=>!m.transparent));pv.add(body);
 const m=h.contorno(pv.children.filter(q=>h.solido(q)&&!liso.has(q.material)),pv,.0042);if(m)m.renderOrder=0;return g}}
})();
