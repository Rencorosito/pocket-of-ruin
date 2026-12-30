// ============ JEFES VIVOS: base común ============
// Cada jefe (jefes/<id>.js) viste un cuerpo articulado, y aquí se mueve alrededor de la mesa, tira y habla.
window.JEFES={};
// una fábrica: cada personaje vivo (el jefe, la dama) tiene su propio motor y su propio globo
window.creaJF=globoId=>{
const F={id:'',E:null,R:null,uF:{value:1},cuerpos:{}};
const PISO=-.85,PI=Math.PI;
let H,T,v,D,s=0,L=0,TAB=[],bub,txt;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x)),su=x=>{x=cl(x,0,1);return x*x*(3-2*x)},mz=(a,b,k)=>a+(b-a)*k,ang=a=>Math.atan2(Math.sin(a),Math.cos(a));
F.su=su;F.mz=mz;F.cl=cl;
// ---- camino: rectángulo redondeado alrededor de la mesa
function camino(rx,rz,r=.38){TAB=[];const N=160,ax=rx-r,az=rz-r,per=[2*az,PI/2*r,2*ax,PI/2*r,2*az,PI/2*r,2*ax,PI/2*r];L=per.reduce((a,b)=>a+b);
 for(let i=0;i<N;i++){let d=i/N*L,k=0;while(d>per[k]){d-=per[k];k++}const u=d/per[k],a=u*PI/2;
  TAB.push(k==0?[rx,-az+d]:k==1?[ax+r*Math.cos(a),az+r*Math.sin(a)]:k==2?[ax-d,rz]:k==3?[-ax-r*Math.sin(a),az+r*Math.cos(a)]:k==4?[-rx,az-d]:k==5?[-ax-r*Math.cos(a),-az-r*Math.sin(a)]:k==6?[-ax+d,-rz]:[ax+r*Math.sin(a),-az-r*Math.cos(a)])}}
const en=q=>{q=((q%L)+L)%L/L*TAB.length;const i=q|0,k=q-i,a=TAB[i%TAB.length],b=TAB[(i+1)%TAB.length];return[mz(a[0],b[0],k),mz(a[1],b[1],k)]};
const cerca=(x,z,ok)=>{let m=1e9,r=0;TAB.forEach((p,i)=>{if(ok&&!ok(p))return;const d=(p[0]-x)**2+(p[1]-z)**2;if(d<m){m=d;r=i}});return r/TAB.length*L};
F.lugar=en;F.cerca=cerca;

// ---- ayudas para vestir el cuerpo
function ayudas(){let sem=11;const mats={};return{THREE:T,E:null,PISO,caliente:H.caliente,junta:H.junta,contorno:H.contorno,solido:H.solido,tx:H.tx,
 azar:(a=0,b=1)=>{sem=(sem*16807)%2147483647;return a+(b-a)*sem/2147483647},
 px(w,h,f,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.magFilter=T.NearestFilter;t.minFilter=T.LinearMipmapLinearFilter;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);return t},
 mat(k,o){return mats[k]||(mats[k]=new T.MeshStandardMaterial({roughness:.85,metalness:0,flatShading:true,envMapIntensity:.45,...o}))},
 m(p,geo,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0,e){const o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);if(e)Array.isArray(e)?o.scale.set(...e):o.scale.setScalar(e);o.castShadow=o.receiveShadow=true;p.add(o);return o},
 g(p,x=0,y=0,z=0){const o=new T.Group();o.position.set(x,y,z);p.add(o);return o},
 caja:(a,b,c)=>new T.BoxGeometry(a,b,c),cil:(a,b,c,n=8,ab)=>new T.CylinderGeometry(a,b,c,n,1,!!ab),bola:(r,n=8,k=6)=>new T.SphereGeometry(r,n,k),cono:(r,c,n=8)=>new T.ConeGeometry(r,c,n),
 torno:(P,n=10)=>new T.LatheGeometry(P.map(p=>new T.Vector2(...p)),n),tubo:(P,r,n=10,k=5)=>new T.TubeGeometry(new T.CatmullRomCurve3(P.map(p=>new T.Vector3(...p))),n,r,k),
 // junta los hijos directos de un grupo por material y les pone contorno negro. Llamar al final, grupo por grupo
 fija(g,linea=.008){if(linea)H.contorno(g.children.filter(H.solido),g,linea);const q=new Set(g.children.filter(o=>o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&!o.userData.cont).map(o=>o.material));H.junta(g,[...q]);return g}}}

// ---- el esqueleto. Todo hueso baja por -y desde su articulación; el cuerpo mira a +z
const MED={cintura:.98,torso:.46,hombro:.21,cuello:.09,brazo:.3,ante:.29,cadera:.1,muslo:.45,canilla:.43,pie:.08};
function arma(id){const J=JEFES[id];if(!J||F.cuerpos[id])return F.cuerpos[id];const M={...MED,...J.medidas},h=ayudas(),raiz=new T.Group(),cad=h.g(raiz,0,M.cintura,0),torso=h.g(cad),cuello=h.g(torso,0,M.torso+.03,0),cabeza=h.g(cuello,0,M.cuello,0),mandibula=h.g(cabeza,0,.035,.02),gorro=h.g(cabeza,0,.25,0);
 const brazos=[-1,1].map(e=>{const hombro=h.g(torso,e*M.hombro,M.torso-.03,0),codo=h.g(hombro,0,-M.brazo,0),muneca=h.g(codo,0,-M.ante,0),dedos=[];for(let i=0;i<5;i++){const p=i==4,a=h.g(muneca,p?-e*.042:(i-1.5)*.023,-.004,p?.028:.086),b=h.g(a,0,0,p?.034:.04);dedos.push({a,b,y:p?-e*.75:0})}return{e,hombro,codo,muneca,dedos,agarre:h.g(muneca,0,-.035,.06)}});
 const piernas=[-1,1].map(e=>{const ingle=h.g(cad,e*M.cadera,-.02,0),rodilla=h.g(ingle,0,-M.muslo,0),pie=h.g(rodilla,0,-M.canilla,0);return{e,ingle,rodilla,pie,p:[0,0],o:[0,0],d:[0,0],k:1,al:0,y:0}});
 const taco=h.g(raiz),R={id,M,raiz,cad,torso,cuello,cabeza,mandibula,gorro,brazos,piernas,taco};
 J.cuerpo(h,R); // el taco: punta en z=0 y culata en z=1.45, como el de la mesa; se ve en su mano cuando no tira
 const so=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:H.redo,transparent:true,opacity:.8,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));so.rotation.x=-PI/2;so.scale.set(.95,.8,1);so.position.y=.008;raiz.add(so);
 // cuando estorba entre la cámara y la mesa se vuelve una trama que deja ver
 const vi=new Set(),cp=new Map();raiz.traverse(o=>{if(!o.isMesh)return;if(o.userData.cont){let c=cp.get(o.material);if(!c){const z=o.material;c=z.clone();if(z.onBeforeCompile)c.onBeforeCompile=z.onBeforeCompile;cp.set(z,c)}o.material=c} // el contorno es del juego entero: aquí va una copia
  if(vi.has(o.material))return;const m=o.material;vi.add(m);const a=m.onBeforeCompile;m.onBeforeCompile=(q,r)=>{a&&a.call(m,q,r);q.uniforms.uF=F.uF;q.fragmentShader='uniform float uF;\n'+q.fragmentShader.replace(/void main\(\)\s*\{/,'void main(){if(uF<.99){vec2 q_=mod(floor(gl_FragCoord.xy),4.);float b_=mod(q_.x*2.+q_.y*3.+floor(q_.x*.5)*5.+floor(q_.y*.5)*7.,16.)/16.;if(b_>=uF)discard;}')};m.customProgramCacheKey=()=>(m.uuid+'jf');m.needsUpdate=true});
 raiz.visible=false;H.sc.add(raiz);return F.cuerpos[id]=R}

// ---- entrar y salir
F.liga=a=>{H=a;F.snd=H.snd;T=H.THREE;v=n=>V_[n]||(V_[n]=new T.Vector3());bub=document.getElementById(globoId);txt=bub.querySelector('p')};const V_=[];
F.on=()=>!!F.id;
F.entra=(id,casa)=>{F.sale();const J=JEFES[id];if(!J)return false;let R;try{R=arma(id)}catch(e){console.error('jefe '+id,e);return false}
 if(R.raiz.parent!=H.sc)H.sc.add(R.raiz);/* pudo quedarse en la ventanilla */F.R=R;F.id=id;camino((J.ruta||{}).x||1.2,(J.ruta||{}).z||1.84);R.raiz.visible=true;
 // E = estado que leen los archivos de los jefes
 const E=F.E={t:0,x:casa?casa[0]:0,z:casa?casa[1]:-1.84,yaw:0,vel:0,fase:0,estado:'espera',meta:null,s:0,habla:0,boca:0,ev:'',evT:-9,gesto:null,tiro:0,cam:[0,1],paso:0,sig:5,usadas:{},ocio:9,dicho:-9,mira:null,quieto:H.quieto(),dado:0};
 E.yaw=Math.atan2(-E.x,-E.z);s=E.s=cerca(E.x,E.z);R.piernas.forEach(p=>{const q=piso(p,E);p.p=q;p.o=q;p.d=q;p.k=1});F.va(cerca(H.lado()?-3:1.1,H.lado()?-.4:-1.7));return true};
F.sale=()=>{if(F.R)F.R.raiz.visible=false;F.id='';F.R=F.E=null;if(bub)bub.hidden=true};
const piso=(p,E,ad=0)=>{const w=F.R.M.cadera*1.05,c=Math.cos(E.yaw),n=Math.sin(E.yaw);const X=E.x+(E.ax_||0),Z=E.z+(E.az_||0);return[X+p.e*w*c+ad*n,Z-p.e*w*n+ad*c]};

// ---- órdenes
// camina por el borde hasta el punto s; seg = tiempo máximo. Devuelve una promesa que se cumple al llegar
F.va=(q,seg)=>{const E=F.E;if(!E)return Promise.resolve();E.llega&&E.llega();let d=((q-E.s)%L+L)%L;if(d>L/2)d-=L;const J=JEFES[F.id],b=(J.paso||.62);E.meta=q;E.dir=Math.sign(d)||1;E.falta=Math.abs(d);E.max=seg?Math.max(b,E.falta/Math.max(.25,seg-.25)):b;if(E.quieto){E.s=((q%L)+L)%L;[E.x,E.z]=en(E.s);E.meta=null;E.falta=0;return Promise.resolve()}return new Promise(r=>{E.llega=()=>{E.llega=null;r()}})};
// su tiro: se coloca detrás del taco y se inclina. bola [x,z] y dirección a
F.tira=(x,z,a,seg=1.9)=>{const E=F.E;if(!E)return Promise.resolve();const dx=Math.cos(a),dz=Math.sin(a),an={x,z,dx,dz,t:0};let q=0,m=1e9;TAB.forEach((p,i)=>{const X=p[0]-x,Z=p[1]-z,at=-(X*dx+Z*dz),la=X*dz-Z*dx,c=(la+.17)**2*3+Math.max(0,at-1.4)**2+4*Math.max(0,.85-at)**2;if(c<m){m=c;q=i/TAB.length*L}});E.apunta=E.ult=an;E.estado='tira';E.max_=1;return F.va(q,seg)};
F.suelta=()=>{const E=F.E;if(E){E.apunta=null;E.estado='mira';E.dado=E.t}};
F.gesto=(n,dur=1.6)=>{const E=F.E;if(E&&!(E.apunta&&E.meta==null)&&JEFES[F.id].gestos&&JEFES[F.id].gestos[n])E.gesto={n,t:0,dur}};
// algo pasó en la partida
F.ev=(n,x)=>{const E=F.E,J=JEFES[F.id];if(!E)return;E.ev=n;E.evT=E.t;E.dato=x;E.ocio=E.t;J.pasa&&J.pasa(n,x,E);const g=(J.reac||{})[n];if(g){const q=Array.isArray(g)?g[Math.random()*g.length|0]:g;typeof q=='string'?F.gesto(q):F.gesto(q.g,q.d)}
 const fij=/^(entra|gana|pierde|fase|quiebra|falta|blanca|jugada|suOcho|tuOcho)/.test(n);if(fij||E.t-E.dicho>5&&Math.random()<.75)F.di(n)};
// frase de una lista, sin repetir hasta agotarla
F.di=n=>{const E=F.E,L_=(JEFES[F.id].frases||{})[n];if(!E||!L_||!L_.length)return;let u=E.usadas[n]||(E.usadas[n]=[]);if(u.length>=L_.length)u.length=0;let i;do i=Math.random()*L_.length|0;while(u.includes(i));u.push(i);F.habla(L_[i])};
F.habla=t=>{const E=F.E;if(!E||!bub)return;E.frase=t;E.fi=0;E.ft=0;E.dicho=E.t;E.habla=t.length*.042+.25;E.fin=E.t+E.habla+Math.max(1.5,t.length*.045);bub.setAttribute('aria-label',H.nombre(F.id)+': '+t);txt.innerHTML='<i>'+t.replace(/</g,'&lt;')+'</i>';bub.hidden=false;bub.classList.remove('va')};
F.calla=()=>{if(bub)bub.hidden=true;if(F.E)F.E.habla=0};

// ---- cámara: en tu turno se inclina un poco para que lo veas; en el suyo baja y gira lo justo para que no quede de espaldas
F.camara=(base)=>{const E=F.E;if(!E||H.quieto())return{t:base,y:0};if(E.estado!='tira'&&E.estado!='mira')return{t:base,y:0};const a=H.lado(),b=Math.atan2(E.x,E.z),q=ang(b-a);// q = ángulo entre él y la cámara; tiene que quedar a más de 95 grados
 if(E.estado=='tira'&&E.giro==null||E.gs!=E.meta&&E.meta!=null){E.gs=E.meta;const p=E.meta!=null?en(E.meta):[E.x,E.z],r=ang(Math.atan2(p[0],p[1])-a),n=1.75;E.giro=Math.abs(r)>=n?0:cl(r>=0?-(n-r):n+r,-1.4,1.4)}return{t:Math.max(base,.92),y:E.giro||0}};

// ---- cada cuadro
const an_0=E=>E.apunta,INC=.06; // INC: el taco va un pelo levantado de atrás, para librar la baranda
F.INC=INC;
const pose=E=>({cad:[0,0,0],cadR:[0,0,0],torso:[.04,0,0],cuello:[0,0,0],cabeza:[0,0,0],boca:0,gorro:[0,0,0,0],mira:null,peso:1,
 // manos en coordenadas del cuerpo (x a su izquierda-derecha, z adelante, y desde el piso). w:1 = coordenadas del mundo
 mano:[{p:[-.3,.86,.08],r:[1.35,0,0],cierre:.3,codo:[-.5,-.1,-.7]},{p:[.3,.86,.08],r:[1.35,0,0],cierre:.3,codo:[.5,-.1,-.7]}],
 taco:{en:1,p:[0,0,0],r:[0,0,0],ver:1}});
let m4,qa,qb,qc,qd,eu;
function hueso(o,d,a,c,po,gr1,gr2,pa,me,mxg){ // dos huesos desde o hasta d; po = hacia dónde dobla
 const di=v(3).copy(d).sub(o);let l=cl(di.length(),.1,a+c-.004);di.normalize();const x=(a*a-c*c+l*l)/(2*l),y=Math.sqrt(Math.max(0,a*a-x*x));po.addScaledVector(di,-po.dot(di)).normalize();
 if(me){/* el codo nunca da la vuelta de golpe: gira alrededor del brazo a velocidad de persona */const u=v(9).copy(me);u.addScaledVector(di,-u.dot(di));if(u.lengthSq()>1e-4){u.normalize();const an=Math.atan2(v(10).crossVectors(u,po).dot(di),u.dot(po));if(Math.abs(an)>mxg)po.copy(u).applyAxisAngle(di,Math.sign(an)*mxg)}me.copy(po)}const co=v(4).copy(o).addScaledVector(di,x).addScaledVector(po,y),pu=v(5).copy(o).addScaledVector(di,l);
 const ori=(gr,A,B,padre)=>{const Y=v(6).subVectors(A,B).normalize(),X=v(7).crossVectors(Y,po);if(X.lengthSq()<1e-7)X.set(1,0,0);X.normalize();const Z=v(8).crossVectors(X,Y);m4.makeBasis(X,Y,Z);qa.setFromRotationMatrix(m4);padre.getWorldQuaternion(qb);gr.quaternion.copy(qb.invert().multiply(qa));gr.updateMatrixWorld(true)};ori(gr1,o,co,pa);ori(gr2,co,pu,gr1)}
F.cuadro=(dt,g)=>{const E=F.E,R=F.R,J=JEFES[F.id];if(!E)return;const I0=()=>J.tiro||{};if(!m4){m4=new T.Matrix4();qa=new T.Quaternion();qb=new T.Quaternion();qc=new T.Quaternion();qd=new T.Quaternion();eu=new T.Euler()}
 const ver=g.ver;R.raiz.visible=ver;if(!ver){if(bub)bub.hidden=true;return}
 E.t+=dt;const M=R.M,t=E.t,a=H.lado()+(g.yaw||0);E.cam[0]=Math.sin(a);E.cam[1]=Math.cos(a);E.g=g;
 // qué hace: tu turno pasea por el lado de allá; el suyo lo manda la partida
 if(g.mode=='aim'&&E.estado!='espera'&&!E.apunta){E.estado='espera';E.giro=null;const de=E.x*Math.sin(H.lado())+E.z*Math.cos(H.lado());E.sig=de>.2?t:t+1.5+Math.random()*2;E.prisa=de>.2}
 if(g.mode=='roll'&&E.apunta){E.rod=(E.rod||0)+dt;if(E.rod>.8){E.rod=0;if(E.meta!=null&&E.falta>.3)E.meta=null,E.vel=0;F.suelta()}}else E.rod=0;
 if(E.estado=='mira'&&!g.suyo&&g.mode!='roll'&&t-E.dado>1.2&&E.sig<t){E.sig=t+3}
 if(E.estado=='espera'&&E.meta==null&&t>E.sig&&!E.quieto){const libre=p=>p[0]*Math.sin(H.lado())+p[1]*Math.cos(H.lado())<.2&&(H.lado()||Math.abs(p[0])>.8);for(let i=0;i<20;i++){const q=Math.random()*L,p=en(q);let d=Math.abs(ang((q-E.s)/L*2*PI))/(2*PI)*L;if(libre(p)&&(!H.libre||H.libre(p))&&d>.5&&(E.prisa||d<3.2)){F.va(q,E.prisa?Math.min(3.2,.6+d*.75):0);E.prisa=0;break}}E.sig=t+(J.pausa||4)+Math.random()*5}
 if(E.estado=='espera'&&E.meta==null&&t-E.ocio>(J.cadaOcio||15)&&!E.gesto){E.ocio=t+Math.random()*5;const o=J.ocio||[];if(o.length)F.gesto(o[Math.random()*o.length|0],2.4);if(Math.random()<.65&&t-E.dicho>9)F.di('ocio')}
 // caminar
 const px=E.x,pz=E.z;let yq;if(E.meta!=null){const ac=an_0(E)?4.2:1.9,fr=Math.sqrt(2*ac*Math.max(0,E.falta));E.vel=Math.min(E.max,fr,E.vel+ac*1.6*dt);E.vel=Math.max(E.vel,.05);const d=Math.min(E.falta,E.vel*dt);E.falta-=d;E.s=((E.s+E.dir*d)%L+L)%L;if(E.falta<.004){E.meta=null;E.vel=0;E.llega&&E.llega()}}else E.vel=Math.max(0,E.vel-3*dt);
 {const p=en(E.s),k=1-Math.exp(-dt*6);if(H.aparta)H.aparta(p,E);const dx=p[0]-E.x,dz=p[1]-E.z,d=Math.hypot(dx,dz),mx=(E.vel+.9)*dt;const f=d>mx?mx/d:1;E.x+=dx*f;E.z+=dz*f}
 const vx=(E.x-px)/dt,vz=(E.z-pz)/dt,ve=E.v=Math.hypot(vx,vz)||0;
 const an=E.apunta;if(an&&E.meta==null){yq=Math.atan2(an.dx,an.dz)+(I0().giro==null?.5:I0().giro)}else if(ve>.15)yq=Math.atan2(vx,vz)+cl(ang(Math.atan2(-E.x,-E.z*.8)-Math.atan2(vx,vz)),-.5,.5);else yq=Math.atan2(-E.x*1.2,-E.z);
 E.yaw=ang(E.yaw+cl(ang(yq-E.yaw)*(1-Math.exp(-dt*7)),-6*dt,6*dt));
 // pasos: cada pie se queda clavado en el piso y salta al próximo sitio
 const zan=cl(.2+ve*.32,.2,.5)*(J.zancada||1);R.piernas.forEach((p,i)=>{const o=R.piernas[1-i];if(p.k>=1){const q=piso(p,E,0),d=Math.hypot(p.p[0]-q[0],p.p[1]-q[1]),gi=Math.abs(ang((p.yaw||0)-E.yaw));if(o.k>=(ve>.2?.85:1)&&(d>(ve>.15?zan*.5:.07)||gi>.45)){const w=R.piernas[1-i],qo=piso(w,E,0),d2=Math.hypot(w.p[0]-qo[0],w.p[1]-qo[1]);if(d>=d2-.001||w.k<1){p.k=0;p.o=p.p;p.dur=cl(zan/Math.max(.3,ve)*.62,.16,.42);p.yo=p.yaw||E.yaw;E.fase=i;E.pisada=0}}}
  if(p.k<1){p.k=Math.min(1,p.k+dt/p.dur);const c=Math.cos(E.yaw),q=piso(p,E,0),ad=zan*.5,ux=ve>.05?vx/ve:0,uz=ve>.05?vz/ve:0;p.d=[q[0]+ux*ad*Math.min(1,ve/.3),q[1]+uz*ad*Math.min(1,ve/.3)];const k=su(p.k);p.p=[mz(p.o[0],p.d[0],k),mz(p.o[1],p.d[1],k)];p.y=Math.sin(PI*p.k)*(.045+ve*.04)*(J.alza||1);p.yaw=p.yo+ang(E.yaw-p.yo)*k;p.al=Math.sin(PI*2*p.k)*.28;if(p.k>=1){p.y=0;p.al=0;E.paso++;J.pisa&&J.pisa(i,E)}}});
 // pose
 const P=F.P=pose(E),ca=cl(ve/.6,0,1.6),sw=(R.piernas[0].k<1?Math.sin(PI*(R.piernas[0].k-.5)):R.piernas[1].k<1?-Math.sin(PI*(R.piernas[1].k-.5)):0);E.osc=mz(E.osc||0,sw,1-Math.exp(-dt*12));
 P.cad[1]=-.012-Math.abs(E.osc)*.012*ca+Math.sin(t*1.7)*.003;P.cad[0]=(R.piernas[0].k<1?1:R.piernas[1].k<1?-1:0)*0;P.torso[0]+=.05*ca+Math.sin(t*1.7)*.008;P.torso[1]=E.osc*.12*Math.min(1,ca);P.cadR[1]=-E.osc*.1*Math.min(1,ca);
 P.mano[0].p[2]+=-E.osc*.16*Math.min(1,ca);P.mano[1].p[2]+=E.osc*.05*Math.min(1,ca);
 // la mano derecha lleva el taco como bastón
 P.mano[1]={p:[.34,1.06,.2+P.mano[1].p[2]-.08],r:[0,0,-PI/2],cierre:.95,codo:[.5,-.3,-.6]};
 // mirada: la bola más rápida, la blanca o tú
 E.mira=g.mode=='roll'&&g.b?g.b:an&&E.meta==null?[an.x+an.dx*(an.t%1.1<.55?.05:.7),.03,an.z+an.dz*(an.t%1.1<.55?.05:.7)]:E.meta!=null&&!an?[0,.0,0]:Math.sin(t*.37+1)>.25?[E.cam[0]*4,2.2,E.cam[1]*4]:g.blanca||[0,0,0];P.mira=E.mira;
 J.capa&&J.capa(P,t,dt,E);
 if(E.gesto){const q=E.gesto;if(an&&(E.meta==null||E.falta<.3)&&q.t<q.dur*.75)q.t=q.dur*.75;q.t+=dt;const k=q.t/q.dur;if(k>=1)E.gesto=null;else{const f=J.gestos[q.n];f(P,k,su(Math.min(k/.18,(1-k)/.25)),E)}}
 // tiro: se dobla sobre la mesa y agarra el taco de verdad
 const en_=an&&E.meta==null?1:0;if(en_)an.t+=dt;E.tiro+=cl(en_-E.tiro,-dt*1.9,dt*2.3);const w=su(E.tiro),I=J.tiro||{},au=an||(E.tiro>0?E.ult:null);if(w>0){P.torso[0]=mz(P.torso[0],I.inclina||.85,w);P.cad[2]=mz(P.cad[2],-.1,w);P.cad[1]-=.05*w;P.cabeza[0]-=.55*w;P.torso[1]*=1-w}
 if(E.habla>0){E.habla-=dt;E.ft+=dt;const n=Math.min(E.frase.length,Math.floor(E.ft/.042));if(n!=E.fi){const c=E.frase[n-1]||'';E.fi=n;E.bq=/[aeoáéóAEO]/.test(c)?1:/[iuíúIU]/.test(c)?.55:/[ .,;:!?¡¿…]/.test(c)?0:.3;txt.innerHTML=E.frase.slice(0,n).replace(/</g,'&lt;')+'<i>'+E.frase.slice(n).replace(/</g,'&lt;')+'</i>';if(n%3==1&&/[a-záéíóúñ]/i.test(c)){const z=J.voz||{f:120,ty:'sawtooth'};H.snd(z.f*(1+(Math.random()-.5)*.22),.05,(z.v||.02),z.ty||'sawtooth',z.f*.8)}}E.boca=mz(E.boca,E.bq||0,1-Math.exp(-dt*24))}else{E.boca=mz(E.boca,0,1-Math.exp(-dt*16));if(E.frase&&E.fi<E.frase.length){E.fi=E.frase.length;txt.textContent=E.frase}}
 P.boca=Math.max(P.boca,E.boca);
 if(g.sinTaco){P.taco.ver=0;if(!E.gesto)P.mano[1]={p:[.27,.985,.36],r:[.05,-.3,-.1],cierre:.18+Math.max(0,Math.sin(t*5))*.12*(Math.sin(t*.6)>.4),codo:[.7,-.3,-.4]}}// en la ventanilla: la mano en el mostrador, tamborileando
 // aplicar
 const an_=(M.muslo+M.canilla+M.pie);{const k=E.apunta&&E.meta==null&&E.tiro>.2;if(E.apunta&&E.apunta.t>.62||!E.apunta&&E.tiro>.5){}else if(k){E.ax_=cl((E.ax_||0)+(E.ex||0)*Math.min(1,dt*6),-.34,.34);E.az_=cl((E.az_||0)+(E.ez||0)*Math.min(1,dt*6),-.34,.34)}else{const q=Math.exp(-dt*5);E.ax_=(E.ax_||0)*q;E.az_=(E.az_||0)*q}/* nunca se mete en la mesa */let X=E.x+E.ax_,Z=E.z+E.az_;if(k&&Math.abs(X)<1.04&&Math.abs(Z)<1.66){if(1.04-Math.abs(X)<1.66-Math.abs(Z))X=Math.sign(X)*1.04;else Z=Math.sign(Z)*1.66;E.ax_=X-E.x;E.az_=Z-E.z}E.rx=X;E.rz=Z}R.raiz.position.set(E.rx,PISO,E.rz);R.raiz.rotation.y=E.yaw;R.cad.position.set(P.cad[0],M.cintura+P.cad[1],P.cad[2]);R.cad.rotation.set(...P.cadR);R.torso.rotation.set(...P.torso);R.cuello.rotation.set(...P.cuello);R.raiz.updateMatrixWorld(true);
 {let yw=0,pi=0;if(P.mira){const q=v(1).set(...P.mira);R.cuello.worldToLocal(q);yw=cl(Math.atan2(q.x,q.z),-1.05,1.05);pi=cl(-Math.atan2(q.y-.18,Math.hypot(q.x,q.z)),-.5,.6)}const k=1-Math.exp(-dt*6);E.my=mz(E.my||0,yw,k);E.mp=mz(E.mp||0,pi,k);R.cabeza.rotation.set(P.cabeza[0]+E.mp*(1-w*.4),P.cabeza[1]+E.my,P.cabeza[2],'YXZ')}
 R.mandibula.rotation.x=P.boca*.42;R.gorro.position.y=.25+P.gorro[3];R.gorro.rotation.set(P.gorro[0],P.gorro[1],P.gorro[2]);
 if(!J.sinPiernas)R.piernas.forEach(p=>{const o=v(0).setFromMatrixPosition(p.ingle.matrixWorld),d=v(1).set(p.p[0],PISO+M.pie+p.y,p.p[1]),po=v(2).set(Math.sin(E.yaw)+p.e*.12*Math.cos(E.yaw),0,Math.cos(E.yaw)-p.e*.12*Math.sin(E.yaw));hueso(o,d,M.muslo,M.canilla,po,p.ingle,p.rodilla,R.cad);qa.setFromEuler(eu.set(p.al,(p.yaw||E.yaw)+p.e*.12,0,'YXZ'));p.rodilla.getWorldQuaternion(qb);p.pie.quaternion.copy(qb.invert().multiply(qa))});
 R.torso.updateMatrixWorld(true);const rq=qc.setFromEuler(eu.set(0,E.yaw,0)).clone();
 // manos al taco de la mesa cuando tira
 // la de adelante hace puente quieta en el paño; la de atrás aprieta el taco siempre en el mismo punto y va con él
 if(au&&w>0){if(g.suyo&&g.cueVe)E.cu={...g.cue};else if(!E.cu||an&&!au.pl)E.cu={x:au.x-au.dx*.09,y:.034,z:au.z-au.dz*.09};
  if(!au.pl&&E.meta==null){const at=-((E.x-au.x)*au.dx+(E.z-au.z)*au.dz)-.09,b=cl(at-(I.puente||.8),.2,.98),k=cl(at-(I.agarre==null?.1:I.agarre),b+.4,1.36);au.pl={b,k,x:E.cu.x,y:E.cu.y,z:E.cu.z}}
  if(au.pl){const q=au.pl,h=Math.atan2(au.dx,au.dz);for(let i=0;i<2;i++){const m=P.mano[i],z=i?q.k:q.b,c=i?E.cu:q,W=v(1).set(...m.p);if(!m.w)R.raiz.localToWorld(W);const Y=c.y+z*INC;
   m.p=[mz(W.x,c.x-au.dx*z,w),mz(W.y,Y+(i?I.altoAgarre||.03:I.altoPuente||.02),w),mz(W.z,c.z-au.dz*z,w)];m.w=1;m.r2=i?[0,h-PI/2+.3,.2]:[.1,h,0];const C2=i?.9:.25;m.cierre=Array.isArray(m.cierre)?m.cierre.map(q=>mz(q,C2,w)):mz(m.cierre,C2,w);const c2=i?I.codoAgarre||[.7,.6,-.4]:I.codoPuente||[-.5,-.5,.1];m.codo=m.codo.map((q,j)=>mz(q,c2[j],w))}}}
 R.brazos.forEach((b,i)=>{const m=P.mano[i],o=v(0).setFromMatrixPosition(b.hombro.matrixWorld),d=v(1).set(...m.p);if(!m.w)R.raiz.localToWorld(d);if(E.apunta&&E.tiro>.2&&E.apunta.t<.62){const l=o.distanceTo(d),q=Math.max(0,l-(M.brazo+M.ante-.03))/Math.max(.01,l);E.ex=(i?E.ex||0:0)+(d.x-o.x)*q;E.ez=(i?E.ez||0:0)+(d.z-o.z)*q}const po=v(2).set(...m.codo).applyQuaternion(rq);if(!b.me){b.me=new T.Vector3().copy(po);b.mt=0}else b.me.applyQuaternion(qd.setFromAxisAngle(v(11).set(0,1,0),ang(E.yaw-(b.my||0))));b.my=E.yaw;const sal=E.t-b.mt>.3||E.quieto;b.mt=E.t;hueso(o,d,M.brazo,M.ante,po,b.hombro,b.codo,R.torso,b.me,sal?9:dt*11);qa.setFromEuler(eu.set(...m.r,'YXZ'));if(!m.rw)qa.premultiply(rq);if(m.r2)qa.slerp(qd.setFromEuler(eu.set(...m.r2,'YXZ')),w);b.codo.getWorldQuaternion(qb);b.muneca.quaternion.copy(qb.invert().multiply(qa));b.dedos.forEach((f,j)=>{const c=Array.isArray(m.cierre)?m.cierre[j]:m.cierre,k=j==4?.75:1.25;f.a.rotation.set(c*k,f.y,0);f.b.rotation.x=c*k*1.1+.06})});
 // su taco: en la mano cuando no está en la mesa
 R.taco.visible=P.taco.ver&&!(g.cueVe&&g.suyo&&!(au&&au.pl));if(R.taco.visible&&P.taco.en){R.brazos[1].muneca.updateMatrixWorld(true);const q=v(1).setFromMatrixPosition(R.brazos[1].agarre.matrixWorld);R.raiz.worldToLocal(q);const y=q.y;/* parado: culata abajo */R.taco.position.set(q.x+P.taco.p[0],Math.max(1.46,y+.42)+P.taco.p[1],q.z+P.taco.p[2]);R.taco.rotation.set(PI/2+P.taco.r[0],P.taco.r[1],P.taco.r[2])}

 J.al&&J.al(t,dt,E,P,R);
 if(R.taco.visible&&au&&au.pl&&w>0)F.bajaTaco(w,au);
 // estorba?
 const de=E.x*E.cam[0]+E.z*E.cam[1],tr=g.tilt>.35&&de>(g.suyo?.8:.55)?.3:1;F.uF.value=mz(F.uF.value,tr,1-Math.exp(-dt*8));if(F.uF.value>.985)F.uF.value=1;
 globo(E,R,g)};
F.bajaTaco=(w,au)=>{const R=F.R,E=F.E,k=au.pl.k;R.brazos[1].muneca.updateMatrixWorld(true);R.taco.updateMatrixWorld(true);const q0=R.taco.getWorldQuaternion(qa),a=v(0).setFromMatrixPosition(R.brazos[1].agarre.matrixWorld),t0=v(1).setFromMatrixPosition(R.taco.matrixWorld),ej=v(2).set(0,0,1).applyQuaternion(q0),s0=cl(v(3).copy(a).sub(t0).dot(ej),.1,1.4);
 const re=v(4).copy(t0).addScaledVector(ej,s0),cu=v(5).set(E.cu.x-au.dx*k,E.cu.y+k*INC,E.cu.z-au.dz*k);{const d1=v(7).set(-au.dx,INC,-au.dz).normalize(),d=v(8).copy(ej).lerp(d1,w).normalize();q0.premultiply(qd.setFromUnitVectors(ej,d))/* gira por el plano del tiro, sin dar la vuelta */}const p=re.lerp(a,su(w*3)).lerp(cu,su(w*3-2)).addScaledVector(v(6).set(0,0,1).applyQuaternion(q0),-mz(s0,k,w));
 R.raiz.worldToLocal(p);R.taco.position.copy(p);R.raiz.getWorldQuaternion(qb);R.taco.quaternion.copy(qb.invert().multiply(q0))};
function globo(E,R,g){if(!E.frase||bub.hidden)return;if(E.t>E.fin){bub.classList.add('va');if(E.t>E.fin+.25){bub.hidden=true}}
 const q=v(1).setFromMatrixPosition(R.cabeza.matrixWorld);q.y+=.34;q.project(H.cam());const W=innerWidth,HH=innerHeight,r=g.zona,w=bub.offsetWidth,h=bub.offsetHeight,x=(q.x+1)*W/2,y=(1-q.y)*HH/2,al=y-h-10<r.top+4&&y>-60,bx=cl(al?x>W/2?x-w-34:x+34:x-w*.5,r.left+6,r.left+r.width-w-6),by=cl(y-h-10,r.top+4,r.top+r.height-h-4);bub.classList.toggle('al',al);bub.style.transform=`translate(${bx.toFixed(1)}px,${by.toFixed(1)}px)`;bub.style.setProperty('--px',cl(x-bx,16,w-16).toFixed(0)+'px')}
return F};
window.JF=creaJF('jfb');
// maniquí de palitos: sirve de modelo mientras el jefe no tiene cuerpo propio
JF.maniqui=(h,R,c)=>{const{m,caja,cil,mat}=h,M=R.M,b=mat('b',{color:c}),n=mat('n',{color:'#1a1512'});m(R.cad,caja(.26,.14,.18),n);m(R.torso,caja(.36,M.torso,.2),b,0,M.torso/2,0);m(R.cuello,cil(.04,.04,.12),b);m(R.cabeza,caja(.2,.2,.21),b,0,.15,0);m(R.mandibula,caja(.15,.06,.15),b,0,-.02,.02);m(R.gorro,cil(.12,.13,.12),n,0,.06);
 R.brazos.forEach(a=>{m(a.hombro,cil(.045,.04,M.brazo),b,0,-M.brazo/2);m(a.codo,cil(.04,.03,M.ante),b,0,-M.ante/2);m(a.muneca,caja(.08,.03,.09),b,0,0,.045);a.dedos.forEach(f=>{m(f.a,caja(.016,.016,.04),b,0,0,.02);m(f.b,caja(.014,.014,.036),b,0,0,.018)})});
 R.piernas.forEach(a=>{m(a.ingle,cil(.065,.05,M.muslo),n,0,-M.muslo/2);m(a.rodilla,cil(.05,.04,M.canilla),n,0,-M.canilla/2);m(a.pie,caja(.09,.08,.24),n,0,-.04,.05)});m(R.taco,cil(.008,.017,1.45,8),mat('t',{color:'#b98a4a'}),0,0,.725,Math.PI/2)};
