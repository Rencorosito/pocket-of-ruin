// ============ TU MUERTE: el esqueleto billarista bajo la prensa ============
// Mismo hueso que el Cantinero (lobby/cantinero.js), con ropa propia, piernas y una actuación pegada al reloj de la escena.
{
const PI=Math.PI,K=.6,M={cad:.86,brazo:.3,ante:.3,muslo:.4,canilla:.38,pie:.075,ancho:.088};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),su=(a,b,t)=>{t=cl((t-a)/(b-a));return t*t*(3-2*t)},mz=(a,b,k)=>a+(b-a)*k,m3=(a,b,k)=>[mz(a[0],b[0],k),mz(a[1],b[1],k),mz(a[2],b[2],k)],pul=(t,a,d)=>t>a&&t<a+d?Math.sin((t-a)/d*PI):0;
const ru=(t,s=0)=>Math.sin(t*1.7+s)+Math.sin(t*2.9+s*2.3)*.6+Math.sin(t*5.3+s*4.1)*.3;
let T;const N={K,
crea(H,padre){T=H.THREE;const B0=window.BAR.h,mats={},g=new T.Group(),raiz=new T.Group();padre.add(g);g.add(raiz);
 const h=Object.create(B0);h.mat=(k,o)=>mats[k]||(mats[k]=new T.MeshStandardMaterial({roughness:.85,metalness:0,flatShading:true,envMapIntensity:.45,...o}));
 const G=(p,x=0,y=0,z=0)=>h.g(p,x,y,z),cad=G(raiz,0,M.cad,0),torso=G(cad),cuello=G(torso,0,.47,0),cabeza=G(cuello,0,.055,0),mandibula=G(cabeza,0,.035,.02),sombrero=G(cabeza,0,.25,0),ojos=[-1,1].map(e=>G(cabeza,e*.062,.13,.125));
 const brazos=[-1,1].map(e=>{const hombro=G(torso,e*.215,.42,0),codo=G(hombro,0,-M.brazo,0),muneca=G(codo,0,-M.ante,0),dedos=[];for(let i=0;i<5;i++){const p=i==4,a=G(muneca,p?-e*.04:(i-1.5)*.021,-.004,p?.028:.082),b=G(a,0,0,p?.032:.038);dedos.push({a,b,y:p?-e*.75:0})}return{e,hombro,codo,muneca,dedos,agarre:G(muneca,0,-.035,.06)}});
 const piernas=[-1,1].map(e=>{const ingle=G(cad,e*M.ancho,-.09,0),rodilla=G(ingle,0,-M.muslo,0),pie=G(rodilla,0,-M.canilla,0);return{e,ingle,rodilla,pie}});
 const R={g:raiz,torso,cuello,cabeza,mandibula,sombrero,ojos,brazos};
 const F=h.BAR={rig:()=>R,CUERPO:{brazo:M.brazo,ante:M.ante},sinRopa:1};
 const yo={},pa=window.BAR.partes.find(p=>p.n=='cantinero');pa.arma.call(yo,h);
 const MH=mats.cant_hueso;MH.color.set('#efe6d2');
 const m=(p,geo,mt,x=0,y=0,z=0,rx=0,ry=0,rz=0,s)=>{const o=h.m(p,geo,mt,x,y,z,rx,ry,rz);if(s)o.scale.set(...s);return o};
 // ---- huesos de las piernas: torno facetado con el atlas del hueso largo
 const uvH=(geo,x=152,y=0,w=32,a=64)=>{const u=geo.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(x+.5+(u.getX(i)*2%1)*(w-1))/256,1-(y+.5+(1-u.getY(i))*(a-1))/256);return geo};
 const hue=(P,n=7)=>{const q=new T.LatheGeometry(P.map(p=>new T.Vector2(p[0],p[1])),n);const u=q.attributes.uv,po=q.attributes.position,y0=P[0][1],y1=P[P.length-1][1];for(let i=0;i<u.count;i++)u.setY(i,(po.getY(i)-y0)/(y1-y0));return uvH(q)};
 // pelvis: alas, sacro y pubis
 for(const e of[-1,1]){m(cad,uvH(new T.SphereGeometry(.075,7,5)),MH,e*.085,-.045,-.022,.25,e*.5,e*-.5,[1.05,.95,.36]);m(cad,uvH(new T.TorusGeometry(.034,.012,5,8)),MH,e*.04,-.118,.012,.35,e*.25,0,[1,1.2,1]);m(cad,uvH(new T.SphereGeometry(.03,7,5)),MH,e*M.ancho,-.09,0)}
 m(cad,uvH(new T.CylinderGeometry(.05,.02,.12,5)),MH,0,-.06,-.055,.25,0,0,[1,1,.6]);m(cad,uvH(new T.BoxGeometry(.05,.022,.024)),MH,0,-.112,.03);
 // ---- ropa: telas pintadas a mano
 const ruido=(c,w,a,f)=>{const g=c.getImageData(0,0,w,a),d=g.data;for(let i=0;i<d.length;i+=4){const n=(h.azar()-.5)*f;d[i]+=n;d[i+1]+=n;d[i+2]+=n}c.putImageData(g,0,0)};
 const tCh=h.px(128,64,(c)=>{c.fillStyle='#7c1f27';c.fillRect(0,0,128,64);for(let x=0;x<128;x+=8){c.fillStyle='#93303a';c.fillRect(x,0,1,64);c.fillStyle='#5e151c';c.fillRect(x+4,0,2,64)}for(let i=0;i<14;i++){c.fillStyle=i%2?'rgba(38,12,12,.4)':'rgba(170,96,70,.28)';c.fillRect(h.azar(0,120),h.azar(0,58),h.azar(4,12),h.azar(3,8))}c.fillStyle='#3f0d12';c.fillRect(0,60,128,4);c.fillStyle='#c98a4a';for(let x=0;x<128;x+=4)c.fillRect(x,57,2,1);
   c.fillStyle='#c08048';c.fillRect(88,30,14,10);c.fillStyle='#8a5228';for(let i=0;i<14;i+=3){c.fillRect(88+i,29,1,2);c.fillRect(88+i,39,1,2)}ruido(c,128,64,20)});
 const tFo=h.px(32,32,c=>{c.fillStyle='#3a3134';c.fillRect(0,0,32,32);for(let i=0;i<32;i+=4){c.fillStyle='#463b3f';c.fillRect(i,0,1,32)}ruido(c,32,32,12)});
 const tTw=h.px(64,64,c=>{c.fillStyle='#6b6047';c.fillRect(0,0,64,64);for(let y=0;y<64;y+=2)for(let x=0;x<64;x+=2){const q=((x>>1)+(y>>1)*((x>>4)%2?1:-1))&3;c.fillStyle=q<1?'#8a7c5c':q<2?'#574d38':'#6b6047';c.fillRect(x,y,2,2)}c.strokeStyle='#8e3a2c';c.lineWidth=1;for(let i=8;i<64;i+=16){c.beginPath();c.moveTo(i,0);c.lineTo(i,64);c.moveTo(0,i);c.lineTo(64,i);c.stroke()}ruido(c,64,64,22)});
 const tZa=h.px(64,32,c=>{c.fillStyle='#2a1c16';c.fillRect(0,0,64,32);c.fillStyle='#dccba4';c.fillRect(20,0,22,32);c.fillStyle='#120b08';for(let x=20;x<42;x+=21)c.fillRect(x,0,1,32);for(let i=0;i<10;i++){c.fillStyle='rgba(110,80,50,.5)';c.fillRect(h.azar(0,60),h.azar(0,30),4,2)}ruido(c,64,32,20)});
 const CH=h.mat('chaleco',{map:tCh,side:T.DoubleSide}),FO=h.mat('forro',{map:tFo}),TW=h.mat('gorra',{map:tTw,roughness:.95}),ZA=h.mat('zapato',{map:tZa,roughness:.5}),OR=h.mat('oro',{color:'#d8a544',metalness:.75,roughness:.35}),NG=h.mat('negro',{color:'#1a1216',roughness:.6});
 // chaleco: cerrado con tres botones abajo, abierto en V arriba para que se vean las costillas
 {const Y=[-.10,-.02,.07,.16,.25,.325],RX=[.162,.143,.155,.176,.190,.186],RZ=[.122,.108,.118,.132,.142,.138],ab=[.05,.03,.06,.26,.48,.62],n=16,P=[],U=[],I=[];
  Y.forEach((y,j)=>{for(let i=0;i<=n;i++){const a=mz(ab[j],2*PI-ab[j],i/n),pl=1+.018*Math.sin(a*7+j);P.push(Math.sin(a)*RX[j]*pl,y-(j==0&&Math.cos(a)>.5?.035*Math.cos(a):0),Math.cos(a)*RZ[j]*pl);U.push(i/n,j/5)}});
  for(let j=0;j<5;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+1,c=a+n+1,d=c+1;I.push(a,b,d,a,d,c)}
  // tirantes: delante y detrás, cosidos sobre el hombro
  const an=(e)=>{const T_=[[.62*1.0,.325,.186,.138],[1.12,.325,.186,.138]],base=P.length/3,q=[[[Math.sin(.62)*.186,.325,Math.cos(.62)*.138],[Math.sin(1.2)*.186,.325,Math.cos(1.2)*.138]],[[.088,.40,.122],[.158,.395,.086]],[[.078,.468,.066],[.156,.478,.03]],[[.076,.478,-.03],[.156,.480,-.03]],[[.05,.43,-.13],[.168,.41,-.115]],[[.0,.325,-.139],[Math.sin(2.0)*.186,.325,Math.cos(2.0)*.138]]];q.forEach((r,j)=>r.forEach((p,i)=>{P.push(p[0]*e,p[1],p[2]);U.push(.2+i*.12,j/5)}));for(let j=0;j<5;j++){const a=base+j*2;e>0?I.push(a,a+1,a+3,a,a+3,a+2):I.push(a,a+3,a+1,a,a+2,a+3)}};an(1);an(-1);
  const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(P,3));ge.setAttribute('uv',new T.Float32BufferAttribute(U,2));ge.setIndex(I);ge.computeVertexNormals();const o=m(torso,ge.toNonIndexed(),CH);o.geometry.computeVertexNormals();
  // ribete, solapas, botones, bolsillo con tiza y leontina
  for(const e of[-1,1]){const l=[];for(let j=2;j<6;j++)l.push(new T.Vector3(e*Math.sin(ab[j])*RX[j]*1.01,Y[j],Math.cos(ab[j])*RZ[j]*1.02));l.push(new T.Vector3(e*.088,.40,.126),new T.Vector3(e*.079,.468,.07));m(torso,new T.TubeGeometry(new T.CatmullRomCurve3(l),12,.0085,4),FO);m(torso,new T.BoxGeometry(.05,.012,.012),FO,e*.095,.03,.093,0,e*.75,e*-.08)}
  for(let i=0;i<3;i++)m(torso,new T.CylinderGeometry(.0115,.0115,.008,8),OR,.012,-.075+i*.062,[.121,.112,.116][i]+.006,PI/2);
  m(torso,new T.TubeGeometry(new T.CatmullRomCurve3([[.014,.05,.122],[.045,.015,.13],[.085,.03,.106]].map(p=>new T.Vector3(...p))),10,.0035,4),OR);
  const TZ=h.mat('tizita',{color:'#4f8fd0'});m(torso,new T.BoxGeometry(.026,.026,.026),TZ,-.098,.045,.098,.1,-.6,.2);
  // corbatín
  for(const e of[-1,1])m(cuello,new T.ConeGeometry(.032,.07,4),NG,e*.036,-.025,.062,0,PI/4*0,e*PI/2,[1,1,.55]);m(cuello,new T.BoxGeometry(.022,.026,.024),FO,0,-.025,.066);m(cuello,new T.TorusGeometry(.048,.008,4,10),NG,0,-.025,.008,PI/2)}
 // gorra de billarista: copa caída hacia adelante, visera y botón
 {const p=sombrero,ge=new T.SphereGeometry(.158,12,6,0,2*PI,0,PI*.52);{const q=ge.attributes.position;for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i);q.setXYZ(i,x*1.05,y*.62-.03+(z<0?.012:-.016*z/.158),z*1.14)}}m(p,ge,TW);m(p,new T.CylinderGeometry(.142,.146,.034,12,1,true),FO,0,-.044,0,0,0,0,[1,1,1.08]);
  const vi=new T.CylinderGeometry(.158,.158,.012,10,1,false,-PI*.36,PI*.72);m(p,vi,TW,0,-.052,.035,.2,0,0,[.98,1,1.25]);m(p,new T.SphereGeometry(.014,6,4),FO,0,.07,0);for(let i=0;i<6;i++){const a=i*PI/3;m(p,new T.TubeGeometry(new T.CatmullRomCurve3([[0,.068,0],[Math.sin(a)*.09,.05,Math.cos(a)*.1],[Math.sin(a)*.158,-.012,Math.cos(a)*.17]].map(q=>new T.Vector3(...q))),5,.0035,3),FO)}}
 // piernas: fémur, rótula, tibia y peroné, liga de calcetín y zapato bicolor
 piernas.forEach(q=>{const e=q.e;m(q.ingle,hue([[.0,-.43],[.034,-.424],[.043,-.40],[.036,-.372],[.022,-.33],[.0185,-.2],[.021,-.08],[.031,-.04],[.034,-.008],[.02,.018],[0,.022]]),MH,e*.012,0,0,0,0,0,[1,1,.92]);m(q.ingle,uvH(new T.SphereGeometry(.03,6,5)),MH,0,-.396,.03,0,0,0,[.95,1.1,.55]);
  m(q.rodilla,hue([[0,-.36],[.03,-.35],[.024,-.325],[.0165,-.28],[.0175,-.14],[.026,-.06],[.041,-.022],[.036,.006],[0,.012]]),MH,-e*.008,0,.002);m(q.rodilla,hue([[0,-.345],[.014,-.335],[.0085,-.3],[.008,-.1],[.014,-.05],[0,-.035]],5),MH,e*.032,0,-.012);
  m(q.rodilla,new T.CylinderGeometry(.036,.033,.05,8),TW,e*.004,-.318,-.002);m(q.rodilla,new T.CylinderGeometry(.038,.038,.012,8),NG,e*.004,-.29,-.002);
  {const ge=new T.SphereGeometry(.05,8,6);const p=ge.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const f=z/.05;z=z*2.15+.045;y=y<0?Math.max(-.045,y*1.2):y*(f>0?.95-f*.35:1.3);x*=f>0?1.05-.12*f:.85;p.setXYZ(i,x,y-.02,z)}const u=ge.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,cl((p.getZ(i)+.07)/.22),u.getY(i));m(q.pie,ge,ZA)}m(q.pie,new T.BoxGeometry(.088,.014,.2),NG,0,-.066,.043);for(let i=0;i<3;i++)m(q.pie,new T.BoxGeometry(.044,.005,.007),NG,0,.024-i*.008,.05+i*.022,.45)});
 // diente de oro y grietas de la frente (aparecen con el peso)
 m(cabeza,new T.BoxGeometry(.0165,.028,.012),OR,-.0445,.0105,.125,0,-.75,0);
 const gri=G(cabeza);{const P=[],z=y=>y>.176?.143-(y-.176)*.375:.143,L=[[[.012,.262],[.03,.232],[.018,.21],[.038,.192],[.03,.172]],[[.018,.21],[-.012,.198],[-.02,.182]],[[.03,.232],[.058,.222],[.07,.2]],[[-.04,.25],[-.05,.225],[-.042,.205]]];for(const l of L)for(let i=0;i<l.length-1;i++){const[a,b]=[l[i],l[i+1]],w=.0042*(1-i*.16),dx=b[1]-a[1],dy=a[0]-b[0],n=Math.hypot(dx,dy)||1,ox=dx/n*w,oy=dy/n*w,q=[[a[0]+ox,a[1]+oy],[a[0]-ox,a[1]-oy],[b[0]-ox*.8,b[1]-oy*.8],[b[0]+ox*.8,b[1]+oy*.8]].map(([x,y])=>[x,y,z(y)+.0045-Math.max(0,Math.abs(x)-.045)*.28]);for(const k of[0,1,2,0,2,3])P.push(...q[k])}const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(P,3));gri.add(new T.Mesh(ge,new T.MeshBasicMaterial({color:'#140a06',side:T.DoubleSide})))}
 // unir y contornear lo nuevo (lo del cantinero ya viene unido)
 const nuevos=(p,w)=>{const L=p.children.filter(o=>o.isMesh&&!o.isSkinnedMesh&&!o.userData.cont&&!o.userData.ya);if(!L.length)return;const q=new T.Group();p.add(q);L.forEach(o=>q.add(o));h.fija(q,w)};
 [torso,cabeza,cuello,mandibula,...brazos.flatMap(b=>[b.hombro,b.codo])].forEach(p=>p.children.forEach(o=>{if(o.isMesh&&o.material===MH&&p!=cabeza)o.userData.ya=1}));
 cabeza.children.forEach(o=>{if(o.isMesh&&o.material===MH)o.userData.ya=1});
 nuevos(torso,.006);nuevos(cuello,.005);nuevos(cabeza,.003);nuevos(cad,.0055);nuevos(sombrero,.0065);piernas.forEach(q=>{nuevos(q.ingle,.0055);nuevos(q.rodilla,.0052);nuevos(q.pie,.006)});
 // ---- el taco: ocho tramos para que se doble; se parte por la mitad
 const LT=1.7,TA=h.mat('taco',{color:'#c8934f',roughness:.45}),TB=h.mat('mango',{color:'#4a1c1c',roughness:.5}),taco=[];for(let i=0;i<10;i++){const q=G(raiz),r0=.021-.0012*i,r1=.021-.0012*(i+1);m(q,new T.CylinderGeometry(r1,r0,LT/10+.006,7),i<4?TB:TA,0,LT/20,0);if(i==3||i==0)m(q,new T.CylinderGeometry(r0+.003,r0+.003,.022,7),OR,0,i?LT/10:.012,0);if(i==9){m(q,new T.CylinderGeometry(.0105,.0105,.03,7),MH,0,LT/10-.012,0);m(q,new T.CylinderGeometry(.0105,.0105,.012,7),h.mat('suela',{color:'#3f7fc0'}),0,LT/10+.006,0)}h.fija(q,.005);taco.push(q)}
 // la tiza con la que juega, la dentadura que se escapa y la gorra suelta
 const ti=G(raiz);m(ti,new T.BoxGeometry(.05,.05,.05),h.mat('tz1',{color:'#3b78bb'}));m(ti,new T.BoxGeometry(.052,.012,.052),h.mat('tz2',{color:'#a8d0f2'}),0,.021,0);h.fija(ti,.005);
 const den=new T.Group();padre.add(den);const dq=mandibula.clone(true);dq.position.set(0,.05,-.06);den.add(dq);den.scale.setScalar(K);
 const gs=new T.Group();padre.add(gs);const gq=sombrero.clone(true);gq.position.set(0,.052,0);gq.rotation.set(0,0,0);gs.add(gq);gs.scale.setScalar(K);
 // pedazos: hueso largo, costilla, falange y diente, repetidos con dos dibujos cada uno
 const NP=[8,10,14,9],GE=[hue([[0,-.09],[.022,-.086],[.026,-.07],[.011,-.05],[.0105,.05],[.025,.07],[.022,.086],[0,.09]],6),uvH(new T.TorusGeometry(.085,.0095,4,7,2.4)),hue([[0,-.028],[.011,-.026],[.0065,0],[.011,.026],[0,.028]],5),new T.BoxGeometry(.016,.028,.012)].map((q,i)=>i==3?uvH(q,224,0,8,14):q);
 const NEG=new T.MeshBasicMaterial({color:'#070403',side:T.BackSide}),ped=GE.map((ge,k)=>{const n=NP[k],a=new T.InstancedMesh(ge,MH,n),ga=ge.clone();{ga.deleteAttribute('uv');const p=ga.attributes.position,no=ga.attributes.normal;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)+no.getX(i)*.0055,p.getY(i)+no.getY(i)*.0055,p.getZ(i)+no.getZ(i)*.0055)}const b=new T.InstancedMesh(ga,NEG,n);b.instanceMatrix=a.instanceMatrix;a.frustumCulled=b.frustumCulled=false;a.castShadow=true;padre.add(a,b);return{a,b,n,v:Array.from({length:n},(_,i)=>{const w=h.azar(0,2*PI);return{a:w,v:h.azar(.75,1.7),u:h.azar(1.1,2.5),g:[h.azar(-9,9),h.azar(-9,9),h.azar(-9,9)],t:k==1&&i<3?2.95+i*.09:k==3&&i<3?2.98+i*.08:k==2&&i<4?2.62+i*.12:3.31,e:h.azar(.85,1.15)}})}});
 // todo lo que se vuelve tiza comparte el mismo desgaste
 const uD={value:0},uA={value:0},mx=[],vi=new Set();for(const p of[g,den,gs,...ped.map(q=>q.a)])p.traverse(o=>{if(!o.isMesh||!o.material.isMeshStandardMaterial||vi.has(o.material))return;const q=o.material;vi.add(q);mx.push(q);if(q.map){q.emissiveMap=q.map;q.emissive=new T.Color('#ffe9cc');q.emissiveIntensity=q.map===MH.map?.34:.24}q.onBeforeCompile=r=>{r.uniforms.uD=uD;r.uniforms.uA=uA;r.vertexShader='varying vec3 vKp;\n'+r.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvKp=position;');r.fragmentShader='uniform float uD,uA;varying vec3 vKp;\n'+r.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nif(uA>0.)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.19,.47)*(.5+1.5*dot(diffuseColor.rgb,vec3(.34))),uA);').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance=mix(totalEmissiveRadiance,vec3(.01,.04,.1),uA);').replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nif(uD>0.&&fract(sin(dot(floor(vKp*95.),vec3(12.99,78.23,37.71)))*43758.5)<uD*1.02)discard;')};q.customProgramCacheKey=()=>q.uuid+'kc'});
 const osc=[];for(const p of[g,den])p.traverse(o=>{if(o.isMesh&&!o.material.isMeshStandardMaterial)osc.push(o)});
 return this.X={g,raiz,cad,R,piernas,taco,ti,den,dq,gs,ped,uD,uA,mx,osc,gri,pa,yo,pup:F.pupilas,brasa:F.brasa,LT,NEG}},
// cadena de dos huesos en el espacio del esqueleto
ik(o,d,a,c,po,g1,g2,pa){const E=this.E||(this.E={v:Array.from({length:7},()=>new T.Vector3()),m:new T.Matrix4(),q:new T.Quaternion(),b:new T.Quaternion()}),[di,co,pu,Y,X,Z,p]=E.v;p.copy(po);di.copy(d).sub(o);const l=cl(di.length(),.08,a+c-.003);di.normalize();const x=(a*a-c*c+l*l)/(2*l),y=Math.sqrt(Math.max(0,a*a-x*x));p.addScaledVector(di,-p.dot(di)).normalize();co.copy(o).addScaledVector(di,x).addScaledVector(p,y);pu.copy(o).addScaledVector(di,l);
 const ori=(g,A,B,pd)=>{Y.subVectors(A,B).normalize();X.crossVectors(Y,p);if(X.lengthSq()<1e-7)X.set(1,0,0);X.normalize();Z.crossVectors(X,Y);E.m.makeBasis(X,Y,Z);E.q.setFromRotationMatrix(E.m);pd.getWorldQuaternion(E.b);g.quaternion.copy(E.b.invert().multiply(E.q));g.updateMatrixWorld(true)};ori(g1,o,co,pa);ori(g2,co,pu,g1)},
// t = reloj de la escena; y = altura de la plancha sobre el paño
paso(t,y){const X=this.X,{R,cad,raiz}=X,W=this.W||(this.W=Array.from({length:4},()=>new T.Vector3())),C=3.31,gol=t>=C,yP=y/K,su_=su;let eu=this.eu||(this.eu=new T.Euler()),q1=this.q1||(this.q1=new T.Quaternion()),q2=this.q2||(this.q2=new T.Quaternion());
 X.brasa.color.set('#ff4a12');
 // ---------- la actuación ----------
 const sus=pul(t,.95,.22),mira=su_(1.28,1.6,t),paT=su_(1.05,1.18,t)*(1-su_(1.3,1.5,t)),ar=su_(1.8,2.3,t),carga=su_(2.35,2.6,t),roto=su_(2.9,3.0,t),tem=(t>2.35&&t<C?1:0)*(.4+carga*.4+roto*.6),ti=Math.sin(t*71)*.006*tem,ti2=Math.sin(t*53+1)*.006*tem;
 const alto=.525,base=M.cad; // de los pies a la coronilla: 1.70
 // cuánto tiene que agacharse para que la cabeza y los brazos quepan bajo la plancha
 const cab=yP-.07-.18,ag=cl(1.42-cab*1,0,.62)*su_(2.2,2.42,t)+(sus*.03);
 let P={cad:[Math.sin(t*1.5)*.02*(1-mira)+ti,base-ag*.72-.012*(1-Math.cos(t*3))*(1-mira),-.02*carga],tor:[.05-.05*mira+.14*carga+ag*.25,.1*Math.sin(t*1.1)*(1-mira),(-.05*(1-mira))+ti*3],cue:[-.05+.05*sus,0,0],cab:[.06*Math.sin(t*2.2)*(1-mira),.28*Math.sin(t*1.3+.4)*(1-mira)*(1-paT)+Math.sin((t-1.05)*20)*.5*paT,.05*Math.sin(t*1.7)*(1-mira)],boca:.06*(1-mira)};
 // levanta la cara: primero incrédulo, luego se le cae la quijada
 P.cue[0]-=.22*mira*(1-.6*carga);P.cab[0]-=.42*mira*(1-.7*carga);P.boca=Math.max(P.boca,su_(1.42,1.62,t)*(.95-.25*carga)+(carga>.2?Math.abs(Math.sin(t*30))*.3*carga:0));P.cab[1]+=ti*9;P.cab[2]+=ti2*8+.16*roto;P.tor[2]+=.09*roto;P.tor[0]-=.05*pul(t,2.9,.16);
 cad.position.set(...P.cad);cad.rotation.set(0,0,-.04*(1-mira)+ti2*2);R.torso.rotation.set(...P.tor);R.cuello.rotation.set(...P.cue);R.cabeza.rotation.set(P.cab[0],P.cab[1],P.cab[2],'YXZ');R.mandibula.rotation.x=P.boca*.5;R.mandibula.position.set(0,.035,.02);
 // ojos: brasas chicas de susto, encendidas con la carga
 const par=pul(t,.45,.13)+pul(t,1.12,.1)+pul(t,1.24,.08)+(carga>.5?.35+.2*Math.sin(t*40):0);R.ojos.forEach((o,i)=>o.scale.y=cl(1-par*(i?1:.92)+mira*.12*(1-carga),.05,1.15));const pe=mz(1.25,.72,mira)*(1+carga*1.0+roto*.6+Math.sin(t*47)*.12*tem);X.pup.forEach((p,i)=>{p.scale.set(pe,pe/Math.max(.35,R.ojos[i].scale.y),pe);p.position.set(Math.sin(t*1.3+.4)*.012*(1-mira),-.002+.012*mira*(1-carga),-.026)});
 X.pa.anima.call(X.yo);X.gri.visible=t>2.93;R.sombrero.visible=t<1.62;R.sombrero.position.y=.25+sus*.05;R.sombrero.rotation.set(-.1-.5*su_(1.42,1.62,t),0,.07+sus*.1);
 // manos: descanso con el taco y la tiza → taco de puntal y palmas contra la plancha
 const tx=mz(.40,.24,su_(1.75,2.15,t)),tz=mz(.12,.2,su_(1.75,2.15,t)),lan=pul(t,.12,.44)+pul(t,.62,.34)*.6,mL=[-.27,.93+.05*pul(t,.08,.12),.24],pal=(e,z)=>[e*(.36+.05*roto),yP-.062,z];
 const m0=m3(m3(mL,[-.36,1.1,.3],su_(1.08,1.3,t)),pal(-1,.1),ar),k1=su_(2.36,2.56,t),m1=m3([tx+.035,mz(1.12,1.0,su_(1.8,2.2,t)),tz-.06],pal(1,.06),k1);
 const man=[{p:m0,r:m3([0,.2,PI],[-.15,.55,PI],ar),c:mz(.55*(1-lan*.7)-.45*su_(1.08,1.3,t),.0,ar)},{p:m1,r:m3([0,0,-PI/2],[-.15,-.55,-PI],k1),c:mz(.95,.0,k1)}];
 const cur=raiz.parent;raiz.parent=null;let plano=0;
 if(gol){plano=1;// estampado: brazos y piernas abiertos, un antebrazo fuera de sitio, la gorra lejos
  cad.position.set(0,M.cad,0);cad.rotation.set(0,0,.05);R.torso.rotation.set(0,0,-.06);R.cuello.rotation.set(0,0,.1);R.cabeza.rotation.set(-.05,.12,.3,'YXZ');R.ojos.forEach((o,i)=>o.scale.y=i?1.1:.5);X.pa.anima.call(X.yo);man[0]={p:[-.62,1.72,.03],r:[-PI/2,0,.5],c:.05};man[1]={p:[.6,1.76,.03],r:[-PI/2,0,-.35],c:[.0,.9,.9,.9,.1]}}
 raiz.updateMatrixWorld(true);
 R.brazos.forEach((b,i)=>{const e=b.e,m=man[i],ho=mz(0,.03,mira)+carga*.035;b.hombro.position.y=.42+ho;b.hombro.updateMatrixWorld(true);const o=W[0].setFromMatrixPosition(b.hombro.matrixWorld),d=W[1].set(...m.p),po=W[2].set(e*(plano?.3:mz(.5,1,ar)),plano?-1:mz(-.3,-.35,ar),plano?0:mz(-.5,-.25,ar));this.ik(o,d,M.brazo,M.ante,po,b.hombro,b.codo,R.torso);q1.setFromEuler(eu.set(...m.r,'YXZ'));b.codo.getWorldQuaternion(q2);b.muneca.quaternion.copy(q2.invert().multiply(q1));b.dedos.forEach((f,j)=>{const c=Array.isArray(m.c)?m.c[j]:cl(m.c+Math.sin(t*37+j*2)*.05*tem,-.12,1),w=j==4?.75:1.25;f.a.rotation.set(c*w,f.y+(plano&&j<4?(j-1.5)*.16:0),0);f.b.rotation.x=c*w*1.1+.05})});
 X.piernas.forEach((p,i)=>{const e=p.e,o=W[0].setFromMatrixPosition(p.ingle.matrixWorld),sep=mz(.1,.17,ar)+.03*roto,tap=i==0&&t<1?Math.max(0,Math.sin(t*12))*.03:0,d=plano?W[1].set(e*.245,.1+(i?.05:0),.0):W[1].set(e*sep,M.pie,(i?.03:.06)*(1-ar)+(i?-.06:.07)*ar),po=plano?W[2].set(e,.0,.1):W[2].set(e*mz(.18,.55,carga),0,1);this.ik(o,d,M.muslo,M.canilla,po,p.ingle,p.rodilla,cad);q1.setFromEuler(eu.set(plano?.9:-tap*5,e*(plano?1.2:mz(.25,.4,ar)),0,'YXZ'));p.rodilla.getWorldQuaternion(q2);p.pie.quaternion.copy(q2.invert().multiply(q1))});
 raiz.parent=cur;
 // ---------- el taco ----------
 {const co=t>2.9,n=10,s=X.LT/n,lib=cl(yP/X.LT,.55,1),com=t>2.3&&!co?Math.max(0,1-lib)*1.0:0,aT=com>0?Math.sqrt(com*6):0,k=t-2.9;let px=tx,py=0,pz=tz;X.taco.forEach((q,i)=>{q.visible=!gol||0;if(!co){const u=(i+.5)/n,an=aT*Math.cos(u*PI)*.95+(t>2.35?Math.sin(t*88)*.006:0),l=t<1.75?.0:0;q.position.set(px,py,pz);q.rotation.set(0,0,-an+l);px+=Math.sin(an)*s;py+=Math.cos(an)*s}else{const ab=i<5,dx=ab?.5:.9,vy=ab?1.0:1.7,ro=ab?-5*k:-9*k,cx=tx+.1+dx*k*(ab?1.4:1.5),cy=(ab?.42:1.25)+vy*k-3.4*k*k,cz=tz+.15+k*(ab?.9:.3),o=(i-(ab?2:7))*s;q.position.set(cx-Math.sin(ro)*o,Math.max(.03,cy+Math.cos(ro)*o),cz);q.rotation.set(0,0,ro)}})}
 // la tiza: la lanza al aire, la atrapa, y del susto se le cae
 {const q=X.ti,c=t<1.12;q.visible=!gol;if(c){R.brazos[0].agarre.updateWorldMatrix(true,false);const p=W[3].setFromMatrixPosition(R.brazos[0].agarre.matrixWorld);raiz.worldToLocal(p);q.position.set(p.x,p.y+.012+lan*.3,p.z);q.rotation.set(lan*4,lan*3,0);X.pT=[p.x,p.y,p.z]}else{const k=t-1.12,p=X.pT||[-.27,.95,.3],f=Math.sqrt(p[1]/4.5),b=k<f?p[1]-4.5*k*k:.026+Math.max(0,.09-Math.pow((k-f)*2-.3,2));q.position.set(p[0]-.15*Math.min(k,.8),Math.max(.026,b),p[2]+.3*Math.min(k,.8));q.rotation.set(Math.min(k,.8)*7,0,k>.9?0:k*5)}}
 // ---------- aplastado ----------
 const g=X.g,ap=t>3.22&&!gol;g.visible=t<5.62;if(!gol){const al=ap?cl(y/this.yA,.03,1):(this.yA=y,1);g.position.set(0,0,0);g.rotation.set(0,0,0);g.scale.set(K*(1+(1-al)*.6),K*al,K*(1+(1-al)*.6))}
 else{// sale pegado a la plancha, se despega y cae como un papel
  const d=t-4.35,t1=.3,h0=1.85*su_(0,.95,t1)*.8;let al=.014,rx=0,rz=0;if(d>0&&d<t1){al=.014+1.85*su_(0,.95,d)*.8;rx=.10*su_(0,t1,d)}else if(d>=t1&&d<t1+.34){const u=(d-t1)/.34;al=.014+h0*(1-u*u);rx=.10*Math.cos(u*4)*(1-u);rz=.16*Math.sin(u*PI*1.5)*(1-u)}
  const re=pul(t,t1+4.69,.1);g.position.set(0,al,.44);g.rotation.set(-PI/2+rx,rz,0);g.scale.set(K*1.1,K*1.1,K*(.10+.05*re));X.pup.forEach(p=>p.scale.setScalar(.9+.4*Math.sin(t*9)))}
 R.mandibula.visible=!gol;
 // ---------- la dentadura se escapa castañeteando ----------
 {const k=t-3.5,q=X.den;q.visible=k>0&&t<5.62;if(k>0){const u=cl(k/.95),x=.1+.16*u,z=mz(.58,1.02,u),sa=Math.abs(Math.sin(k*15)),mu=k<.95;let yy=mu?sa*.05:0;const ab=su_(4.95,5.55,t);q.position.set(mz(x,0,ab*ab),yy+.0+ab*.12,mz(z,.06,ab*ab));q.rotation.set(-.12-(mu?sa*.35:0),.18+Math.sin(k*9)*.14*(1-u),mu?Math.sin(k*15)*.12:0);q.scale.setScalar(K*1.15*(1-ab*.6))}}
 // ---------- la gorra: vuela del susto, salta con el golpe y termina en la tiza ----------
 {const q=X.gs,a=t-1.62;q.visible=a>0;if(a>0){if(!gol){const f=.55,u=cl(a/f);q.position.set(mz(.02,-.42,Math.sqrt(u))-.16*Math.sin(u*PI),mz(1.02,.018,u*u)+.22*Math.sin(u*PI),mz(-.02,.74,u));q.rotation.set(-.6-u*5.3-.38,0,.1*(1-u));if(u>=1)q.rotation.set(0,.5,0)}
  else if(t<6.28){const k=t-C;q.position.set(-.42+.2*k,.02+4.2*k,.74-.3*k);q.rotation.set(k*7,k*3,k*2)}
  else{const u=cl((t-6.28)/.3),b=t>6.58?.05*Math.max(0,Math.sin(cl((t-6.58)/.18)*PI)):0,s=1+.18*Math.exp(-(t-6.58)*9)*(t>6.58?1:0);q.position.set(0,mz(1.1,.226,u*u)+b,.06);q.rotation.set(-.12+(1-u)*2.2,-.42,.1+(1-u)*.8);q.scale.set(K*s,K/s,K*s)}if(t<6.58)q.scale.setScalar(K)}}
 // ---------- pedazos ----------
 {const mt=this.mt||(this.mt=new T.Matrix4()),v=W[3],sc=this.sc||(this.sc=new T.Vector3());X.ped.forEach((p,j)=>{for(let i=0;i<p.n;i++){const w=p.v[i],k=t-w.t,an=w.t<C,s=k>0?K*w.e:0;const sg=Math.sin(w.a)<0?-1:1,x0=an?sg*(j==3?.05:.12):Math.cos(w.a)*.5,z0=an?.1+Math.abs(Math.cos(w.a))*.08:Math.sin(w.a)*.5,y0=an?(j==3?.62:j==2?.72:.5):.1,vv=an?.55:w.v,vu=an?.5:w.u,gr=2.7,sue=.02,tl=(vu+Math.sqrt(vu*vu+4*gr*(y0-sue)))/(2*gr),f=Math.min(Math.max(0,k),tl);let x=x0+(an?sg*(.35+.3*Math.abs(Math.cos(w.a))):Math.cos(w.a)*vv)*f,z=z0+(an?.3:Math.sin(w.a))*vv*f,yy=y0+vu*f-gr*f*f;const fu=Math.abs(x)>.62||Math.abs(z)>1.22;if(fu&&k>=tl)yy=sue-3*(k-tl)*(k-tl);const ab=su(4.95,5.55,t);if(!fu){x*=1-ab*ab;z=mz(z,.06,ab*ab);yy+=ab*(1-ab)*.7}const q=f<tl?1:0;eu.set(w.g[0]*f+(q?0:0),w.g[1]*f,q?w.g[2]*f:(j==1?0:PI/2));if(!q&&j==1)eu.set(PI/2,0,w.a);mt.compose(v.set(x,yy,z),q1.setFromEuler(eu),sc.setScalar(s*(fu?1:1-ab)||1e-5));p.a.setMatrixAt(i,mt)}p.a.instanceMatrix.needsUpdate=true;p.a.visible=p.b.visible=t>2.6&&t<5.6})}
 // ---------- de hueso a tiza ----------
 const az=su(4.35,4.95,t);X.uA.value=t>5.7?0:az;X.uD.value=t>5.7?0:su(4.95,5.6,t);const oc=t<4.95;X.osc.forEach(o=>{if(o.material!==X.brasa||gol)o.visible=oc});},
ver(b){const X=this.X;if(!X)return;for(const o of[X.g,X.den,X.gs,...X.ped.flatMap(p=>[p.a,p.b])])o.visible=b;X.osc.forEach(o=>o.visible=true);X.uD.value=X.uA.value=0}};
window.MUERTE=N;
}
