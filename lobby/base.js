// ============ LOBBY EN 3D: base común ============
// Un bar con su propia escena, dibujado en el mismo lienzo que la mesa. Cada archivo de lobby/ agrega su parte.
{
const B=window.BAR={partes:[],objetos:{},capas:[],luces:{},anima:[],S:{t:0,habla:0,toco:null,listo:0},listo:false};
const CAM={y:2.1,z:1.9,x:0,inc:26,fov:60};          // teléfono de pie
const ACO={y:1.98,z:2.55,x:0,inc:15,fov:45};        // pantalla acostada o computadora
const MESA=B.MESA={y:1,atras:-.42,frente:.78,ancho:2.6}; // la tapa de la barra
let T,sc,cam,h,H,L0=0,W=1,HH=1,rel=0,aco=false,prev=0;

// ---- ayudas para todos
B.arma=H_=>{H=H_;T=H.THREE;sc=B.sc=new T.Scene();sc.background=new T.Color('#0b0805');sc.fog=new T.Fog('#0b0805',3.2,7.5);cam=B.cam=new T.PerspectiveCamera(60,1,.05,20);
 const mats={},texs={};let sem=7;
 h=B.h={THREE:T,sc,BAR:B,MESA,S:B.S,snd:H.snd,caliente:H.caliente,junta:H.junta,contorno:H.contorno,solido:H.solido,meta:H.meta,
  azar:(a=0,b=1)=>{sem=(sem*16807)%2147483647;return a+(b-a)*sem/2147483647},
  // textura chica pintada a mano, con pixeles grandes como en la referencia
  px(w,hh,f,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=hh;const g=c.getContext('2d');f(g,w,hh);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.magFilter=T.NearestFilter;t.minFilter=T.LinearMipmapLinearFilter;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);return t},
  mat(k,o){return mats[k]||(mats[k]=new T.MeshStandardMaterial({roughness:.85,metalness:0,flatShading:true,...o}))},
  m(p,geo,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0){const o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=o.receiveShadow=true;p.add(o);return o},
  g(p,x=0,y=0,z=0){const o=new T.Group();o.position.set(x,y,z);p.add(o);return o},
  caja:(a,b,c)=>new T.BoxGeometry(a,b,c),cil:(a,b,c,n=8)=>new T.CylinderGeometry(a,b,c,n),bola:(r,n=8,k=6)=>new T.SphereGeometry(r,n,k),
  // junta lo que no se mueve de un grupo (hijos directos) en un dibujo por material, con contorno negro opcional
  fija(g,linea=.006){if(linea)H.contorno(g.children.filter(H.solido),g,linea);const s=new Set(g.children.filter(o=>o.isMesh&&!o.isInstancedMesh&&!o.userData.cont).map(o=>o.material));H.junta(g,[...s]);return g}};
 for(const p of B.partes)try{p.arma&&p.arma(h)}catch(e){console.error('lobby '+p.n,e)}
 B.lista=true;B.mide(innerWidth,innerHeight)};
// registra una parte: {n:'nombre', arma(h){}, anima(t,dt,S){}}
B.parte=p=>{B.partes.push(p);if(p.anima)B.anima.push(p);return p};
// un objeto del mostrador que abre una pantalla. k = data-o del botón; g = grupo con el origen en el centro de su base;
// de = [x,z] en teléfono, ac = [x,z] acostado; alto = altura para el letrero; al(t,dt,o) = su animación propia (o.tq 0..1 sube al tocarlo)
B.objeto=(k,o)=>{o.k=k;o.tq=0;B.objetos[k]=o;sc.add(o.g);return o};

// ---- EL CANTINERO: articulaciones. Las medidas son fijas; cantinero.js las viste
const M=B.CUERPO={x:0,z:-.75,cintura:1.0,hombroY:.42,hombroX:.215,cuello:.47,cabeza:.055,brazo:.3,ante:.3};
let R=null;
B.rig=()=>{if(R)return R;const g=h.g(sc,M.x,0,M.z),torso=h.g(g,0,M.cintura,0),cuello=h.g(torso,0,M.cuello,0),cabeza=h.g(cuello,0,M.cabeza,0),mandibula=h.g(cabeza,0,.035,.02),sombrero=h.g(cabeza,0,.25,0);
 const ojos=[-1,1].map(e=>h.g(cabeza,e*.062,.13,.125)),brazos=[-1,1].map(e=>{const hombro=h.g(torso,e*M.hombroX,M.hombroY,0),codo=h.g(hombro,0,-M.brazo,0),muneca=h.g(codo,0,-M.ante,0),dedos=[];
  for(let i=0;i<5;i++){const p=i==4,a=h.g(muneca,p?-e*.04:(i-1.5)*.021,-.004,p?.028:.082),b=h.g(a,0,0,p?.032:.038);if(p)a.rotation.y=-e*.75;dedos.push({a,b,y:a.rotation.y})}
  return{e,hombro,codo,muneca,dedos,agarre:h.g(muneca,0,-.035,.06)}});
 return R=B.R={g,torso,cuello,cabeza,mandibula,sombrero,ojos,brazos}};
// pose de descanso: las capas la modifican en cada cuadro. Izquierda = 0 (x negativo), derecha = 1
const pose0=()=>({raiz:[0,0,0],torso:[.06,0,0],cuello:[0,0,0],cabeza:[0,0,0],boca:0,sombrero:[0,0,0,0],ojos:1,mira:null,
 mano:[{p:[-.3,1.035,-.3],r:[0,-.25,0],cierre:.12,codo:[-.5,-.3,-.35]},{p:[.3,1.035,-.3],r:[0,.25,0],cierre:.12,codo:[.5,-.3,-.35]}]});
B.capa=c=>{B.capas.push(c);B.capas.sort((a,b)=>(a.orden||0)-(b.orden||0))}; // {n,orden,f(P,t,dt,S)}
let q,v1,v2,v3,v4,mt,qa,qb,mirS;
function posa(P,dt){if(!R)return;if(!v1){v1=new T.Vector3();v2=new T.Vector3();v3=new T.Vector3();v4=new T.Vector3();mt=new T.Matrix4();qa=new T.Quaternion();qb=new T.Quaternion();mirS=[0,0]}
 R.g.position.set(M.x+P.raiz[0],P.raiz[1],M.z+P.raiz[2]);R.torso.rotation.set(...P.torso);R.cuello.rotation.set(...P.cuello);
 let yw=0,pi=0;if(P.mira){R.g.updateMatrixWorld(true);v1.set(...P.mira);R.cuello.worldToLocal(v1);yw=Math.max(-1,Math.min(1,Math.atan2(v1.x,v1.z)));pi=Math.max(-.45,Math.min(.65,-Math.atan2(v1.y-.18,Math.hypot(v1.x,v1.z))))}
 const k=1-Math.exp(-dt*7);mirS[0]+=(yw-mirS[0])*k;mirS[1]+=(pi-mirS[1])*k;
 R.cabeza.rotation.set(P.cabeza[0]+mirS[1],P.cabeza[1]+mirS[0],P.cabeza[2],'YXZ');R.mandibula.rotation.x=P.boca*.42;R.sombrero.position.set(0,.25+P.sombrero[3],0);R.sombrero.rotation.set(P.sombrero[0],P.sombrero[1],P.sombrero[2]);
 R.ojos.forEach((o,i)=>o.scale.y=Math.max(.04,Array.isArray(P.ojos)?P.ojos[i]:P.ojos));R.g.updateMatrixWorld(true);
 // brazos: dos huesos que alcanzan el punto pedido (coordenadas del mundo, relativas a la barra)
 R.brazos.forEach((b,i)=>{const m=P.mano[i],o=v1.setFromMatrixPosition(b.hombro.matrixWorld),d=v2.set(...m.p).sub(o);let l=d.length();const a=M.brazo,c=M.ante,mx=a+c-.004;if(l>mx)d.multiplyScalar(mx/l),l=mx;l=Math.max(l,.12);d.normalize();
  const x=(a*a-c*c+l*l)/(2*l),y=Math.sqrt(Math.max(0,a*a-x*x)),po=v3.set(...m.codo);po.addScaledVector(d,-po.dot(d)).normalize(); // hacia dónde dobla el codo
  const co=v4.copy(o).addScaledVector(d,x).addScaledVector(po,y),pu=new T.Vector3().copy(o).addScaledVector(d,l);
  const ori=(gr,de,a_,padre)=>{const Y=new T.Vector3().subVectors(de,a_).normalize(),X=new T.Vector3().crossVectors(Y,po);if(X.lengthSq()<1e-6)X.set(1,0,0);X.normalize();const Z=new T.Vector3().crossVectors(X,Y);mt.makeBasis(X,Y,Z);qa.setFromRotationMatrix(mt);padre.getWorldQuaternion(qb);gr.quaternion.copy(qb.invert().multiply(qa));gr.updateMatrixWorld(true)};
  ori(b.hombro,o,co,R.torso);ori(b.codo,co,pu,b.hombro);
  qa.setFromEuler(new T.Euler(...m.r,'YXZ'));b.codo.getWorldQuaternion(qb);b.muneca.quaternion.copy(qb.invert().multiply(qa)); // la mano: dedos hacia +z, palma hacia abajo
  b.dedos.forEach((f,j)=>{const c=Array.isArray(m.cierre)?m.cierre[j]:m.cierre,w=j==4?.75:1.25;f.a.rotation.set(c*w,f.y,0);f.b.rotation.x=c*w*1.1+.06})})}

// ---- cámara y letreros
B.mide=(w,hh)=>{W=w;HH=hh;if(!B.lista)return;aco=w/hh>.95;const C=aco?ACO:CAM;cam.fov=C.fov;cam.aspect=w/hh;if(!aco){const n=Math.min(1,.536/cam.aspect),f=Math.tan(C.fov*Math.PI/360);cam.fov=360/Math.PI*Math.atan(f*Math.max(1,.5/cam.aspect))}cam.updateProjectionMatrix();
 for(const k in B.objetos){const o=B.objetos[k],p=aco?o.ac:o.de;o.g.position.x=p[0];o.g.position.z=p[1]}B.aco=aco;for(const p of B.partes)p.mide&&p.mide(aco,w,hh)};
B.foco=(x,y)=>{B.S.dedo=[x/W*2-1,1-y/HH*2]};
function camara(t,dt){const C=aco?ACO:CAM,q=B.quieto()?0:1,S=B.S;S.px=(S.px||0)+(((S.dedo?S.dedo[0]:0))-(S.px||0))*Math.min(1,dt*2);
 cam.position.set(C.x+q*(Math.sin(t*.23)*.022+S.px*.03),C.y+q*Math.sin(t*.31)*.012,C.z);cam.rotation.set(-C.inc*Math.PI/180+q*Math.sin(t*.27)*.002,q*(Math.sin(t*.19)*.004+S.px*.008),0,'YXZ');cam.updateMatrixWorld()}
B.pantalla=(x,y,z)=>{v0.set(x,y,z).project(cam);return[(v0.x+1)*W/2,(1-v0.y)*HH/2]};let v0;
function letreros(){if(!v0)v0=new T.Vector3();const L=B.bot||(B.bot=[...document.querySelectorAll('#ov.lobby [data-o]')]);
 for(const e of L){const o=B.objetos[e.dataset.o];if(!o)continue;const p=o.g.position,a=B.pantalla(p.x+(o.lx||0),MESA.y+(o.base||0)+o.alto,p.z),b=B.pantalla(p.x,MESA.y+(o.base||0),p.z+(o.fondo||.06));
  // el botón cubre el objeto entero; el letrero va arriba
  e.style.transform=`translate(${a[0].toFixed(1)}px,${a[1].toFixed(1)}px) translate(-50%,-100%)`;e.style.setProperty('--oh',Math.max(34,b[1]-a[1]).toFixed(0)+'px')}}
B.quieto=()=>!H.meta.amb||matchMedia('(prefers-reduced-motion:reduce)').matches;
B.entra=()=>{B.bot=null;B.S.entro=B.S.t;B.S.toco=null;for(const p of B.partes)p.entra&&p.entra(B.S);B.pinta=1};
B.toca=k=>{const o=B.objetos[k];if(o){o.tq=1;B.S.toco={k,t:B.S.t,p:[o.g.position.x,MESA.y+(o.base||0)+o.alto*.5,o.g.position.z]}}};
B.dice=t=>{B.S.texto=t;B.S.habla=t.length*.045+.3;B.S.dijo=B.S.t;const e=document.querySelector('.lbv p');if(e)e.textContent=t;B.alHablar&&B.alHablar(t,e)};
B.avanza=dt=>{const S=B.S,t=S.t+=dt;S.habla=Math.max(0,S.habla-dt);const P=B.P=pose0();for(const c of B.capas)try{c.f(P,t,dt,S)}catch(e){c.mal||(c.mal=console.error('capa '+c.n,e)||1)}posa(P,dt);
 for(const k in B.objetos){const o=B.objetos[k];o.tq=Math.max(0,o.tq-dt*2.2);const s=o.tq;o.g.position.y=MESA.y+(o.base||0)+Math.sin(Math.min(1,(1-s)*1.6)*Math.PI)*s*.05;o.al&&o.al(t,dt,o)}
 for(const p of B.anima)try{p.anima(t,dt,S)}catch(e){p.mal||(p.mal=console.error('lobby '+p.n,e)||1)}camara(t,dt);letreros()};
// cada cuadro. El teléfono descansa: 60 al tocar, 30 el resto
B.cuadro=(now,dib)=>{const dt=Math.min(.05,(now-prev)/1000||.016);if(B.quieto()&&!B.pinta&&!B.S.habla&&!(B.S.toco&&B.S.t-B.S.toco.t<1.6)){prev=now;return}
 if(now-prev<30&&!(B.S.toco&&B.S.t-B.S.toco.t<.5))return;prev=now;B.avanza(dt);B.pinta=0;dib(sc,cam)};
}
