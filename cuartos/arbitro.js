// CUARTO DE EL ÁRBITRO: gimnasio de sótano con un ring de acero oxidado; la mesa está dentro del ring.
// La foto mira desde la esquina (-x,+z):  pared izquierda de la foto (puerta, carteles, saco) = N ;  lado derecho (malla, reloj, pera) = E.
// La lona es y=-.85 (h.PISO); el suelo del gimnasio es y=F=-1.75. Medio ring R=2.2.
// Texturas (cuartos/arbitro_*.py; orden: ver arbitro_todo.py): ar_norte, ar_muro (S y O), ar_este, ar_piso, ar_lona con la luz pintada; ar_atlas lleva todo lo demás (zonas en Z).
CUARTOS.arbitro={
 tex:['ar_norte','ar_muro','ar_este','ar_piso','ar_lona','ar_atlas','ar_jefe'],
 fondo:'#0b0a07',niebla:.008,linea:.0075,
 puntos:[{p:[-.9,1.75,-.7],c:'#ffe0b4',i:1.5,d:7.5},{p:[1.6,1.6,1.4],c:'#ffd6a4',i:.8,d:6.5}],
 foto:{p:[-6.56,3.1,6.56],t:[.29,-.6,-.29],fov:33.55},
 arma(h){
 const{THREE,put,mueble,tx,cvs,brillo}=h,F=-1.75,C=-.85,R=2.2,PI=Math.PI,V=(x,y,z)=>new THREE.Vector3(x,y,z);
 let sem=7;const az=()=>(sem=(sem*16807)%2147483647)/2147483647;   // azar fijo
 // ---- materiales: uno mate y uno de metal comparten el atlas
 const mapa=tx('ar_atlas'),mate=new THREE.MeshLambertMaterial({map:mapa,color:'#85877f',emissive:'#ffffff',emissiveMap:mapa,emissiveIntensity:.05}),tela=new THREE.MeshLambertMaterial({map:mapa,color:'#85877f',emissive:'#ffffff',emissiveMap:mapa,emissiveIntensity:.09,side:THREE.DoubleSide}),
  metal=new THREE.MeshStandardMaterial({map:mapa,color:'#8b8f8c',emissive:'#ffffff',emissiveMap:mapa,emissiveIntensity:.06,roughness:.6,metalness:.25,envMapIntensity:.6}),
  plano=k=>{const t=tx(k);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;return new THREE.MeshBasicMaterial({map:t,toneMapped:false})},luz=new THREE.MeshBasicMaterial({color:'#fff2c4',toneMapped:false}),negro=new THREE.MeshBasicMaterial({color:'#0a0907'});
 // ---- zonas del atlas en píxeles: x,y,ancho,alto
 const Z={acero:[0,2,1024,92],viga:[0,98,1024,92],madera:[0,194,1024,108],tablas:[0,306,1024,92],saco:[2,402,380,252],rojo:[386,402,92,252],azul:[482,402,92,252],blanco:[578,402,92,252],toalla:[674,402,124,188],cartel:[801,401,222,334],hoja:[673,593,126,142],reloj:[0,656,256,256],
  cRojo:[258,659,412,26],cBlanco:[258,691,412,26],cAzul:[258,723,412,26],silla:[258,754,156,156],cuero:[418,754,92,92],cueroN:[514,754,92,92],gong:[608,752,160,160],pera:[770,738,92,92],venda:[866,738,92,92],botella:[961,737,62,126],hierro:[418,850,92,60],negro:[514,850,92,60],papel:[1,913,110,110],esponja:[114,914,60,60],balde:[178,914,252,108],taco:[433,914,254,20],cadena:[434,940,252,82],barril:[690,914,196,108],luz:[890,914,130,108]};
 const uv=(g,r,f)=>{const q=Z[r],a=g.attributes.uv;for(let i=0;i<a.count;i++){const[u,v]=f?f(a.getX(i),a.getY(i),i):[a.getX(i),a.getY(i)];a.setXY(i,(q[0]+u*q[2])/1024,1-(q[1]+(1-v)*q[3])/1024)}return g};
 // caja con la veta a lo largo del lado mayor (m = metros que cubre la tira)
 const caja=(w,a,d,r,m=3.2)=>{const g=new THREE.BoxGeometry(w,a,d),p=g.attributes.position,n=g.attributes.normal,D=[w,a,d],L=D.indexOf(Math.max(...D)),s=Math.min(1,D[L]/m),o=az()*(1-s);
  return uv(g,r,(u,v,i)=>{const P=[p.getX(i),p.getY(i),p.getZ(i)],N=[n.getX(i),n.getY(i),n.getZ(i)].map(Math.abs),k=N.indexOf(1),c=[0,1,2].filter(e=>e!=k&&e!=L);return k==L?[u*.05,v]:[o+(P[L]/D[L]+.5)*s,P[c[0]]/D[c[0]]+.5]})};
 const lisa=(w,a,d,r)=>uv(new THREE.BoxGeometry(w,a,d),r);
 // tubo entre dos puntos con la veta a lo largo
 const barra=(a,b,r,z,n=6,m=3.2)=>{const l=a.distanceTo(b),g=new THREE.CylinderGeometry(r,r,l,n,1,true),s=Math.min(1,l/m),o=az()*(1-s);uv(g,z,(u,v)=>[o+v*s,u]);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize()));return g.translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2)};
 const cil=(a,b,al,r,n=14,ab=false)=>uv(new THREE.CylinderGeometry(a,b,al,n,1,ab),r),bola=(r,z,n=12,m=9)=>uv(new THREE.SphereGeometry(r,n,m),z),aro=(r,t,z,a=5,b=16,c=PI*2)=>uv(new THREE.TorusGeometry(r,t,a,b,c),z,(u,v)=>[u,v]);
 const curva=(pts,r,z,n=24,k=5,cer=false)=>uv(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>V(...p)),cer),n,r,k,cer),z,(u,v)=>[u,v]);
 // chapa de esquinas redondeadas, centrada y con un poco de curva (panza)
 const placa=(w,a,r,d,z,panza=0)=>{const S=new THREE.Shape(),x=w/2,y=a/2;S.moveTo(-x+r,-y);S.lineTo(x-r,-y);S.quadraticCurveTo(x,-y,x,-y+r);S.lineTo(x,y-r);S.quadraticCurveTo(x,y,x-r,y);S.lineTo(0,y);S.lineTo(-x+r,y);S.quadraticCurveTo(-x,y,-x,y-r);S.lineTo(-x,-y+r);S.quadraticCurveTo(-x,-y,-x+r,-y);
  const g=new THREE.ExtrudeGeometry(S,{depth:d,bevelEnabled:false,curveSegments:4}),p=g.attributes.position;uv(g,z,(u,v,i)=>[Math.min(.98,Math.max(.02,p.getX(i)/w+.5)),Math.min(.98,Math.max(.02,p.getY(i)/a+.5))]);for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)-d/2-panza*(1-(p.getX(i)/x)**2));return g};
 const S0={contorno:false,sombra:false},SO={contorno:false};
 // cadena: eslabones reales siguiendo puntos; e = tamaño del eslabón
 const eslabon=uv(new THREE.TorusGeometry(.5,.15,4,7),'cadena');eslabon.scale(.72,1.15,.9);
 const cadena=(L,pts,e=.085)=>{const c=pts.length>2?new THREE.CatmullRomCurve3(pts.map(p=>V(...p))):new THREE.LineCurve3(V(...pts[0]),V(...pts[1])),n=Math.max(1,Math.round(c.getLength()/(e*.82))),q=new THREE.Quaternion(),t=new THREE.Quaternion();
  for(let i=0;i<n;i++){const u=(i+.5)/n,g=eslabon.clone();q.setFromUnitVectors(V(0,1,0),c.getTangentAt(u));t.setFromAxisAngle(V(0,1,0),i%2?PI/2:.1);g.applyQuaternion(q.multiply(t));g.scale(e,e,e);const p=c.getPointAt(u);g.translate(p.x,p.y,p.z);put(L,g,metal,S0)}};

 // ================= CASCO: suelo y paredes con la luz ya pintada =================
 const X0=-5.2,X1=5.3,ZN=-5.3,ZS=5.3,AL=4.35,ym=F+AL/2;
 const mn=plano('ar_norte'),me=plano('ar_este'),mr=plano('ar_muro');
 put('piso',new THREE.PlaneGeometry(X1-X0,ZS-ZN),plano('ar_piso'),{x:(X0+X1)/2,y:F,rx:-PI/2});
 put('piso',new THREE.PlaneGeometry(10.6,AL),mn,{x:.1,y:ym,z:ZN});
 put('piso',new THREE.PlaneGeometry(ZS-ZN,AL),me,{x:X1,y:ym,ry:-PI/2});
 put('piso',new THREE.PlaneGeometry(X1-X0,AL),mr,{x:.05,y:ym,z:ZS,ry:PI});put('piso',new THREE.PlaneGeometry(ZS-ZN,AL),mr,{x:X0,y:ym,ry:PI/2});

 // los muros siguen hacia arriba (la misma textura en espejo) y un velo del color del fondo los apaga poco a poco: el techo se pierde en lo oscuro
 {const ALT2=1.9,sube=(k,w,o)=>{const g=new THREE.PlaneGeometry(w,ALT2),a=g.attributes.uv;for(let i=0;i<a.count;i++)a.setY(i,1-a.getY(i)*ALT2/AL);put('piso',g,k,{y:F+AL+ALT2/2,...o})};
  sube(mn,10.6,{x:.1,z:ZN});sube(me,ZS-ZN,{x:X1,ry:-PI/2});sube(mr,X1-X0,{x:.05,z:ZS,ry:PI});sube(mr,ZS-ZN,{x:X0,ry:PI/2});
  const velo=new THREE.MeshBasicMaterial({color:'#0b0a07',transparent:true,depthWrite:false,toneMapped:false,map:cvs(4,128,g=>{const G=g.createLinearGradient(0,0,0,128);G.addColorStop(0,'#fff');G.addColorStop(.42,'#fff');G.addColorStop(.7,'rgba(255,255,255,.62)');G.addColorStop(1,'rgba(255,255,255,0)');g.clearRect(0,0,4,128);g.fillStyle=G;g.fillRect(0,0,4,128)})}),a=3.6,y=3.4,d=.52,E=3.95;
  put('piso',new THREE.PlaneGeometry(E-X0-d,a),velo,{x:(E+X0+d)/2,y,z:ZN+d});put('piso',new THREE.PlaneGeometry(E-X0-d,a),velo,{x:(E+X0+d)/2,y,z:ZS-d,ry:PI});put('piso',new THREE.PlaneGeometry(ZS-ZN-2*d,a),velo,{x:E,y,ry:-PI/2});put('piso',new THREE.PlaneGeometry(ZS-ZN-2*d,a),velo,{x:X0+d,y,ry:PI/2})}
 // viga que cruza cada pared arriba
 put('N',caja(10.5,.24,.5,'viga',10),metal,{x:.05,y:2.62,z:ZN+.25});put('S',caja(10.5,.24,.5,'viga',10),metal,{x:.05,y:2.62,z:ZS-.25});put('E',caja(.2,.24,10.6,'viga',10),metal,{x:X1-.1,y:2.62});put('E',caja(.2,.24,10.6,'viga',10),metal,{x:4.08,y:2.7});put('O',caja(.5,.24,10.6,'viga',10),metal,{x:X0+.25,y:2.62});
 // neblina de luz junto a los carteles, como en la foto
 brillo('N',2.9,.75,-4.95,'#2b2616',3.4,.03);brillo('E',4.9,.6,-3.6,'#2c2616',2.8,.03);

 // ================= RING =================
 // lona manchada (recibe la sombra de la mesa)
 put('piso',new THREE.PlaneGeometry(2*R,2*R),new THREE.MeshLambertMaterial({map:tx('ar_lona'),color:'#94959a'}),{y:C,rx:-PI/2});
 for(let k=0;k<4;k++){const s=mueble('piso',{ry:k*PI/2});   // cada costado de la estructura
  s.put(caja(4.62,.035,.2,'acero',4.7),metal,{y:C-.018,z:R+.04});        // ala de arriba de la viga I
  s.put(caja(4.6,.26,.05,'viga',4.6),metal,{y:C-.165,z:R+.05});          // alma
  s.put(caja(4.62,.035,.19,'viga',4.7),metal,{y:C-.3,z:R+.05});          // ala de abajo
  for(const x of[0]){s.put(caja(.2,.6,.05,'viga'),metal,{x,y:F+.3,z:R+.05});s.put(caja(.04,.6,.17,'viga'),metal,{x:x-.1,y:F+.3,z:R+.05});s.put(caja(.04,.6,.17,'viga'),metal,{x:x+.1,y:F+.3,z:R+.05});s.put(caja(.36,.035,.3,'viga'),metal,{x,y:F+.018,z:R+.05})}
  // riostras en diagonal, de la viga a las patas
  for(const[a,b]of[[-1.15,-2.05],[-1.0,-.16],[1.0,.16],[1.15,2.05]]){const l=Math.hypot(b-a,.56);s.put(caja(l,.11,.07,'viga'),metal,{x:(a+b)/2,y:F+.31,z:R+.03,rz:Math.atan2(-.56,b-a)})}
  for(const x of[-1.08,1.08])s.put(caja(.34,.2,.03,'viga'),metal,{x,y:C-.36,z:R+.09});  // cartelas
  for(const x of[-1.19,-.97,.97,1.19])s.put(cil(.018,.018,.02,'hierro',6),metal,{x,y:C-.39,z:R+.112,rx:PI/2,...S0});
  s.put(new THREE.PlaneGeometry(4.3,.62),negro,{y:F+.3,z:R-.55});         // oscuridad debajo del ring
  // pata de la esquina con su placa y tornillos
  s.put(caja(.2,.92,.2,'viga'),metal,{x:R+.05,y:F+.44,z:R+.05});s.put(caja(.36,.035,.36,'viga'),metal,{x:R+.05,y:F+.018,z:R+.05});
  s.put(caja(.27,.31,.27,'acero'),metal,{x:R+.05,y:C-.15,z:R+.05});   // sube .005 sobre las vigas para tapar su cruce
  for(const[x,y]of[[-.08,-.08],[.08,-.08],[-.08,-.27],[.08,-.27]]){s.put(cil(.017,.017,.02,'hierro',6),metal,{x:R+.05+x,y:C+y,z:R+.19,rx:PI/2,...S0});s.put(cil(.017,.017,.02,'hierro',6),metal,{x:R+.19,y:C+y,z:R+.05+x,rz:PI/2,...S0})}}
 // postes, protectores, tensores y cuerdas van en 'piso' (nunca se ocultan): lo más alto queda a la altura del paño, así que visto desde arriba jamás tapa la mesa y el ring se ve completo.
 // Esquinas: NO rojo, NE blanco, SE azul, SO blanco
 const ALT=[.88,.67,.45,.23],COL=['cRojo','cBlanco','cAzul','cBlanco'],K=R-.33;
 for(const[L,x,z,c]of[['piso',-1,-1,'rojo'],['piso',1,-1,'blanco'],['piso',1,1,'azul'],['piso',-1,1,'blanco']]){
  put(L,caja(.15,1.12,.15,'acero'),metal,{x:x*(R+.05),y:C+.54,z:z*(R+.05)});put(L,caja(.17,.03,.17,'acero'),metal,{x:x*(R+.05),y:C+1.11,z:z*(R+.05)});
  const s=mueble(L,{x:x*(K+.02),y:C,z:z*(K+.02),ry:Math.atan2(x,z)});       // colchoneta de la esquina
  s.put(lisa(.27,.9,.13,c),mate,{y:.56});s.put(uv(new THREE.CylinderGeometry(.065,.065,.27,10),c),mate,{y:1.01,rz:PI/2});s.put(lisa(.19,.86,.05,c),mate,{y:.56,z:-.085});
  for(const y of[.83,.55,.27]){const a=[x*(R-.02),C+y,z*(R-.02)],b=[x*(K+.08),C+y,z*(K+.08)];cadena(L,[a,b],.075);put(L,barra(V(x*(R-.12),C+y,z*(R-.12)),V(x*(R-.03),C+y,z*(R-.03)),.022,'hierro'),metal,S0)}}
 // cuatro cuerdas por lado (rojo, blanco, azul, blanco) un poco vencidas y separadores negros
 [['centro',0],['piso',1],['centro',2],['piso',3]].forEach(([L,k])=>{const a=k*PI/2,P=(t,y,f=0)=>{const x=t*K,z=-K+f;return V(x*Math.cos(a)+z*Math.sin(a),C+y,-x*Math.sin(a)+z*Math.cos(a))};
  ALT.forEach((y,i)=>{const f=t=>P(t,y-.035*(1-t*t),0);for(let j=0;j<6;j++)put(L,barra(f(-1+j/3),f(-1+(j+1)/3),i?.017:.02,COL[i],6,.7),mate,SO)});
  for(const t of[-.36,.36]){const s=mueble(L,{x:P(t,0).x,y:C,z:P(t,0).z,ry:a});s.put(lisa(.05,.72,.012,'negro'),mate,{y:.52,z:.022,rz:.03});s.put(lisa(.05,.72,.012,'negro'),mate,{y:.52,z:-.022,rz:.03});for(const y of ALT)s.put(lisa(.062,.05,.066,'negro'),mate,{y:y-.03,...SO})}});
 // las cuerdas de los lados cortos (N y S) van cada una en su grupo: solo se quitan cuando la cámara las mira de frente, porque ahí cruzarían las patas y el taco; al girar un poco vuelven (el giro de la cámara se lee del jefe, que siempre la mira)
 const cua=h.T3.cua.arbitro,camara=h.T3.cam,cortas=(n,sz)=>{const g=new THREE.Group();g.name=n;g.P=cua.lados.centro.P.filter(p=>Math.sign(p.M.elements[14]||p.geo.attributes.position.getZ(0))==sz);cua.add(g);cua.lados[n]=g;let ve=true;
  Object.defineProperty(g,'visible',{configurable:true,get:()=>{const e=camara.matrixWorld.elements;return ve&&!(e[9]<.92&&sz*Math.cos(cua.lados.jefe.children[0].rotation.y)>.95)},set:v=>{ve=v}})};
 // toallas en las cuerdas de delante
 for(const[L,x,z,ry]of[['piso',-K,1.05,PI/2],['centro',-1.05,K,0]]){const s=mueble(L,{x,y:C+.86,z,ry});for(const e of[1,-1]){const g=new THREE.PlaneGeometry(.27,e>0?.46:.36,8,3),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getX(i)*42)*.012*(1-p.getY(i)*1.5));s.put(uv(g,'toalla'),tela,{y:e>0?-.22:-.17,z:e*.028})}s.put(uv(new THREE.CylinderGeometry(.03,.03,.27,8,1,true),'toalla',(u,v)=>[v,.9+u*.1]),tela,{rz:PI/2,contorno:false})}
 cortas('cuerdasN',-1);cortas('cuerdasS',1);cua.lados.centro.P=[];

 // ================= COSAS SUELTAS =================
 const guante=(L,x,y,z,ry,c='cuero',e=1)=>{const s=mueble(L,{x,y,z,ry,e});s.put(bola(.1,c),mate,{y:.09,z:.04,e:[.95,.85,1.15]});s.put(bola(.045,c,8,6),mate,{x:-.085,y:.1,z:0,e:[.8,.9,1.5],contorno:false});s.put(cil(.06,.066,.12,c,10),mate,{y:.085,z:-.1,rx:PI/2-.12});s.put(cil(.05,.05,.01,'negro',10),mate,{y:.09,z:-.162,rx:PI/2-.12,...S0})};
 const casco=(L,x,y,z,ry,e=1)=>{const s=mueble(L,{x,y,z,ry,e});s.put(uv(new THREE.SphereGeometry(.13,14,9,.8,PI*2-1.6),'cuero'),tela,{y:.145,ry:PI/2,e:[1.05,1.12,1]});s.put(uv(new THREE.SphereGeometry(.132,14,4,0,PI*2,0,.92),'cuero'),mate,{y:.145,e:[1,1.12,1.05]});s.put(bola(.108,'negro'),mate,{y:.14,z:-.005,contorno:false});
  s.put(aro(.088,.022,'cuero',5,14),mate,{y:.145,z:.072,e:[1,1.15,1]});for(const k of[-1,1])s.put(bola(.05,'cuero',8,6),mate,{x:k*.075,y:.085,z:.075,e:[.75,1.1,.8]});s.put(lisa(.17,.05,.03,'cuero'),mate,{y:.235,z:.07,rx:-.35});s.put(lisa(.07,.03,.01,'blanco'),mate,{y:.24,z:.09,rx:-.35,...S0})};
 const banquito=(L,x,y,z,e=1)=>{const s=mueble(L,{x,y,z,e,ry:.4});s.put(cil(.17,.17,.045,'madera',16),mate,{y:.4});for(let i=0;i<4;i++){const a=i*PI/2+.78;s.put(barra(V(Math.cos(a)*.1,.38,Math.sin(a)*.1),V(Math.cos(a)*.17,0,Math.sin(a)*.17),.019,'madera',6),mate);const b=a+PI/2;s.put(barra(V(Math.cos(a)*.145,.14,Math.sin(a)*.145),V(Math.cos(b)*.145,.14,Math.sin(b)*.145),.011,'madera',5),mate,SO)}h.sombra(x,z,.34*e,.34*e,y)};
 const rollo=(x,y,z,e=1,rx=0)=>{const s=mueble('piso',{x,y,z,e});s.put(cil(.05,.05,.07,'venda',14),mate,{y:.035,rx});s.put(cil(.022,.022,.074,'negro',8),mate,{y:.035,rx,...S0})};
 // sobre la lona: balde, esponja, cinta y botellas (esquina de delante), banquito y botella atrás
 {const s=mueble('piso',{x:-2.03,y:C,z:1.6});s.put(cil(.125,.095,.25,'balde',16,true),tela,{y:.125});s.put(cil(.095,.095,.01,'hierro',16),mate,{y:.01,contorno:false});s.put(cil(.115,.115,.01,'negro',16),mate,{y:.17,...S0});s.put(aro(.125,.009,'hierro',4,18),metal,{y:.25,rx:PI/2,...SO});s.put(aro(.125,.005,'hierro',3,12,PI),metal,{y:.24,rz:PI,rx:.35,...SO});h.sombra(-2.03,1.6,.26,.26,C)}
 put('piso',lisa(.13,.055,.09,'esponja'),mate,{x:-2.08,y:C+.028,z:1.34,ry:.5});h.sombra(-2.08,1.34,.13,.1,C);rollo(-1.76,C,2.06);h.sombra(-1.76,2.06,.12,.12,C);
 for(const[x,z]of[[-1.6,2.08],[-1.42,2.06],[1.72,-1.3]]){const s=mueble('piso',{x,y:C,z});s.put(cil(.04,.04,.17,'botella',12),mate,{y:.085});s.put(cil(.02,.036,.035,'negro',10),mate,{y:.187});s.put(cil(.012,.012,.03,'negro',8),mate,{y:.215,contorno:false});h.sombra(x,z,.1,.1,C)}
 banquito('piso',1.45,C,-1.72,.85);
 // guantes en el suelo, cajón, cajoncito, banco con cascos, taburete, pesa
 guante('piso',-3.0,F,-1.75,.9,'cueroN',1.25);guante('piso',-2.76,F,-1.5,2.7,'cueroN',1.25);h.sombra(-2.88,-1.62,.5,.4,F);
 guante('piso',.98,F,2.95,-.5,'cuero',1.3);guante('piso',1.33,F,2.85,-1.1,'cuero',1.3);h.sombra(1.13,2.82,.55,.4,F);
 guante('piso',2.1,F,2.75,1.2,'cuero',1.05);casco('piso',2.45,F-.03,2.65,-1.0,.9);h.sombra(2.25,2.74,.5,.3,F);
 casco('piso',-2.6,F-.03,-2.62,-1.2,.95);h.sombra(-2.6,-2.62,.3,.3,F);
 const cajon=(L,x,y,z,ry,w,a,d)=>{const s=mueble(L,{x,y,z,ry});s.put(caja(w,a,d,'tablas',1.6),mate,{y:a/2});for(const e of[-1,1]){s.put(caja(.05,a+.01,d+.02,'madera'),mate,{x:e*(w/2-.03),y:a/2});s.put(caja(w,.04,.02,'madera'),mate,{y:a-.03,z:e*(d/2+.006),contorno:false})}s.put(lisa(.06,.07,.02,'hierro'),metal,{y:a-.07,z:d/2+.02,...S0});h.sombra(x,z,w,d,y)};
 cajon('piso',-2.62,F,1.15,PI/2+.08,.72,.32,.42);guante('piso',-2.66,F+.32,1.0,.9,'cuero',1.15);guante('piso',-2.56,F+.32,1.3,2.0,'cuero',1.15);
 cajon('piso',-2.42,F,-.95,PI/2-.1,.42,.26,.32);
 {const s=mueble('piso',{x:-1.05,y:F,z:2.72,ry:.04});for(const z of[-.1,.1])s.put(caja(.95,.035,.18,'tablas',1.6),mate,{y:.3,z});for(const x of[-.38,.38]){s.put(caja(.05,.29,.05,'madera'),mate,{x,y:.145,z:.13});s.put(caja(.05,.29,.05,'madera'),mate,{x,y:.145,z:-.13});s.put(caja(.04,.05,.26,'madera'),mate,{x,y:.12})}h.sombra(-1.05,2.72,.95,.4,F)}
 guante('piso',-1.25,F+.32,2.72,.5,'cuero',1.1);casco('piso',-.85,F+.31,2.7,-.6,1.15);
 banquito('piso',1.02,F,2.42,.95);
 {const s=mueble('piso',{x:.5,y:F+.07,z:2.62,ry:.9});s.put(barra(V(-.13,0,0),V(.13,0,0),.018,'hierro'),metal);for(const e of[-1,1])s.put(cil(.07,.07,.075,'negro',8),mate,{x:e*.14,rz:PI/2});h.sombra(.5,2.62,.32,.16,F)}
 rollo(-2.55,F,-.42);rollo(-2.44,F,-.3,.8,PI/2);
 // cuerdas de saltar y rollo grande de soga
 const comba=(x,z,ry)=>{const s=mueble('piso',{x,y:F,z,ry}),p=[];for(let i=0;i<=26;i++){const a=i*.62,r=.17+.018*Math.sin(i*1.7);p.push([Math.cos(a)*r,.012+i*.0014,Math.sin(a)*r])}p.push([.3,.012,.12],[.42,.015,.2]);p.unshift([.1,.012,.42],[.16,.012,.3]);s.put(curva(p,  .009,'tablas',90,4),mate,SO);s.put(barra(V(.42,.02,.2),V(.53,.02,.27),.018,'madera'),mate);s.put(barra(V(.1,.02,.42),V(.03,.02,.53),.018,'madera'),mate);h.sombra(x,z,.36,.36,F)};
 comba(-2.95,.35,.4);comba(-.5,3.25,-.3);
 {const s=mueble('piso',{x:-2.15,y:F,z:-4.3});for(let i=0;i<5;i++)s.put(aro(.27-.012*i,.021,'tablas',5,20),mate,{x:.012*(i%2),y:.022+i*.03,rx:PI/2,...(i==4?{}:SO)});s.put(curva([[.27,.02,0],[.4,.02,-.1],[.55,.02,-.06],[.7,.02,-.2]],.02,'tablas',10,5),mate,SO);h.sombra(-2.15,-4.3,.56,.56,F)}
 // papeles tirados
 for(const[x,z,r,e]of[[-2.95,-3.55,.5,1.3],[3.25,2.85,-.7,1.2],[2.75,3.35,.3,.6],[-3.3,2.6,1.1,.8],[2.9,-3.4,.2,1]])put('piso',uv(new THREE.PlaneGeometry(.26,.26),'papel'),mate,{x,y:F+.012,z,rx:-PI/2,rz:r,e});
 // sillas plegables mirando al ring: un tubo en U invertida hace de patas delanteras y marco del respaldo; las chapas van en el mismo plano que sus tubos
 const silla=(x,z,ry)=>{const s=mueble('piso',{x,y:F,z,ry}),U=(e,y)=>[e,y,.22-y*.5];
  s.put(curva([U(-.215,0),U(-.215,.3),U(-.215,.6),U(-.21,.79),U(-.17,.875),U(-.08,.9),U(.08,.9),U(.17,.875),U(.21,.79),U(.215,.6),U(.215,.3),U(.215,0)],.0145,'acero',30,6),metal);
  s.put(placa(.4,.27,.09,.014,'silla',.028),metal,{y:.755,z:-.158,rx:-.464});
  s.put(placa(.41,.4,.06,.032,'silla'),metal,{y:.44,z:.03,rx:-PI/2-.05});
  for(const e of[-.185,.185])s.put(barra(V(e,0,-.3),V(e,.43,.15),.013,'acero',6),metal);
  s.put(barra(V(-.185,.11,-.185),V(.185,.11,-.185),.009,'acero',5),metal,SO);s.put(barra(V(-.21,.13,.155),V(.21,.13,.155),.009,'acero',5),metal,SO);h.sombra(x,z,.5,.62,F)};
 silla(-3.95,-2.45,.75);silla(-3.72,-1.2,.62);silla(-3.75,.2,.8);silla(2.1,3.7,-2.0);silla(.92,3.78,-1.85);silla(-.3,3.7,-2.05);
 // vigas con alambre de púas en las esquinas de delante
 const puas=(L,a,b,r,n)=>{const p=[],d=b.clone().sub(a),q=V(-d.z,0,d.x).normalize();for(let i=0;i<=n*7;i++){const t=i/(n*7),w=t*n*PI*2,k=r*(1+.16*Math.sin(i*2.3));p.push([a.x+d.x*t+q.x*Math.cos(w)*k,a.y+d.y*t+Math.sin(w)*k+r*.9,a.z+d.z*t+q.z*Math.cos(w)*k])}put(L,curva(p,.009,'silla',n*13,3),metal,S0);
  for(let i=2;i<p.length;i+=2){const g=new THREE.ConeGeometry(.011,.1,3,1,true);uv(g,'silla');g.rotateZ(az()*3);g.rotateY(az()*3);put(L,g.translate(...p[i]),metal,S0)}};
 for(const[x,z,ry,l]of[[-4.55,-.7,PI/2,3.9],[1.1,4.72,0,4.2]]){const s=mueble('piso',{x,y:F,z,ry});for(const k of[-.18,.06,.28])s.put(caja(l,.07,.21,'madera',4.2),mate,{y:.32+(k>.2?-.02:0),z:k});for(const e of[-.4,0,.4])s.put(caja(.12,.3,.6,'madera'),mate,{x:e*l,y:.14,z:.05});h.sombra(x,z,ry?.7:l,ry?l:.7,F)}
 puas('piso',V(-4.5,F+.34,-2.6),V(-4.5,F+.34,1.2),.21,13);puas('piso',V(-.9,F+.34,4.75),V(3.1,F+.34,4.75),.21,13);
 puas('N',V(-1.9,F,-4.85),V(.2,F,-4.75),.15,11);

 // ================= PARED N (izquierda de la foto) =================
 // pilares de madera con tornapunta
 const pilar=(L,x,z,ry=0,t=1)=>{const s=mueble(L,{x,y:F,z,ry});s.put(caja(.34,6.1,.26,'madera',6.2),mate,{y:3.05});s.put(caja(1.5,.24,.2,'madera',2),mate,{x:t*.62,y:AL-.62,z:.03,rz:t*.98});h.sombra(x,z,.4,.4,F)};
 pilar('N',-1.4,-5.12);pilar('N',2.28,-5.12);
 // tubería oxidada con bridas, codo de la izquierda y tubo de la luz con su caja
 const brida=(L,x,y,z,r,ry=0)=>{const s=mueble(L,{x,y,z,ry});s.put(cil(r,r,.05,'viga',12),metal,{rz:PI/2,x:-.04});s.put(cil(r,r,.05,'viga',12),metal,{rz:PI/2,x:.04})};
 put('N',barra(V(-5.2,1.56,-5.0),V(5.3,1.5,-5.0),.105,'viga',10,10),metal);for(const x of[-2.45,.47,3.35,4.6])brida('N',x,1.53,-5.0,.15);
 put('N',curva([[-5.2,.36,-5.02],[-4,.36,-5.02],[-2.6,.36,-5.02],[-2.3,.33,-5.02],[-2.15,.16,-5.02],[-2.13,-.1,-5.02],[-2.13,F,-5.02]],.085,'viga',26,9),metal);brida('N',-2.13,.02,-5.02,.115,0);
 put('N',curva([[.33,2.6,-5.24],[.33,1,-5.24],[.34,.94,-5.24],[.42,.88,-5.24],[1.1,.87,-5.24],[1.2,.83,-5.24],[1.23,.74,-5.24],[1.23,-.1,-5.24]],.02,'hierro',40,5),metal,SO);put('N',caja(.16,.19,.08,'hierro'),metal,{x:1.23,y:-.2,z:-5.24});
 // puerta de hierro con rejas
 {const s=mueble('N',{x:.35,y:F,z:-5.24}),w=1.32,a=2.44;s.put(caja(.17,a,.12,'acero'),metal,{x:-w/2+.08,y:a/2});s.put(caja(.17,a,.12,'acero'),metal,{x:w/2-.08,y:a/2});s.put(caja(w,.17,.13,'acero'),metal,{y:a-.08});
  for(let i=0;i<6;i++)s.put(barra(V(-.41+i*.165,0,.0),V(-.41+i*.165,a-.16,0),.018,'hierro',6),metal,SO);for(const y of[.45,1.05,1.3,1.95])s.put(caja(.99,.05,.03,'hierro'),metal,{y,z:.02});s.put(caja(.17,.24,.05,'viga'),metal,{x:.38,y:1.17,z:.04});
  for(let i=0;i<8;i++)for(const e of[-1,1])s.put(cil(.02,.02,.02,'viga',6),metal,{x:e*(w/2-.08),y:.2+i*.29,z:.07,rx:PI/2,...S0});for(let i=1;i<5;i++)s.put(cil(.02,.02,.02,'viga',6),metal,{x:-w/2+i*w/5,y:a-.08,z:.075,rx:PI/2,...S0})}
 // tacos colgados
 {const s=mueble('N',{x:1.76,y:0,z:-5.2});s.put(caja(.56,.08,.05,'madera'),mate,{y:.02});s.put(caja(.56,.07,.07,'madera'),mate,{y:-1.52});for(let i=0;i<4;i++)s.put(uv(new THREE.CylinderGeometry(.009,.017,1.75,7),'taco',(u,v)=>[1-(1-v)*1,u]),mate,{x:-.18+i*.12,y:-.64,z:.045,rz:(i-1.5)*.008})}
 // carteles
 const papel=(L,z,w,a,x,y,zz,ry=0,rz=0)=>put(L,uv(new THREE.PlaneGeometry(w,a),z),mate,{x,y,z:zz,ry,rz});
 papel('N','cartel',.74,1.08,3.02,.12,-5.27,0,.015);papel('N','hoja',.62,.7,3.88,.2,-5.27,0,-.03);
 // jaula de hierro
 const jaula=(L,x,z,ry,w=.95,a=1.12,d=.95)=>{const s=mueble(L,{x,y:F,z,ry}),t=.055;for(const X of[-1,1])for(const Q of[-1,1])s.put(caja(t,a,t,'viga'),metal,{x:X*w/2,y:a/2,z:Q*d/2});
  for(const y of[.03,a-.03])for(const e of[-1,1]){s.put(caja(w,t,t,'viga'),metal,{y,z:e*d/2});s.put(caja(t,t,d,'viga'),metal,{y,x:e*w/2})}
  for(const e of[-1,1]){for(let i=1;i<7;i++){s.put(barra(V(-w/2+i*w/7,.03,e*d/2),V(-w/2+i*w/7,a-.03,e*d/2),.012,'viga',5),metal,S0);s.put(barra(V(e*w/2,.03,-d/2+i*d/7),V(e*w/2,a-.03,-d/2+i*d/7),.012,'viga',5),metal,S0)}for(const y of[.4,.75]){s.put(caja(w,.03,.02,'viga'),metal,{y,z:e*d/2,...S0});s.put(caja(.02,.03,d,'viga'),metal,{y,x:e*w/2,...S0})}}
  for(let i=1;i<7;i++)s.put(caja(.03,.02,d,'hierro'),metal,{x:-w/2+i*w/7,y:a-.02,...S0});for(const e of[-.17,.17])s.put(caja(w,.02,.035,'hierro'),metal,{y:a-.01,z:e*d,...S0});
  s.put(new THREE.PlaneGeometry(w*.96,d*.96),negro,{y:.05,rx:-PI/2,...S0});s.put(caja(.09,.12,.05,'acero'),metal,{x:w/2-.12,y:a*.55,z:d/2+.02});h.sombra(x,z,w+.1,d+.1,F)};
 jaula('N',-3.75,-4.45,.12,1.05,1.12,1.0);jaula('N',3.55,-4.6,-.05,.95,1.45,.85);
 // saco de boxeo con cinta, cuatro cadenas y su cadena al techo
 const saco=(L,x,y,z,r,a,ry,techo)=>{const s=mueble(L,{x,y,z,ry});s.put(uv(new THREE.CylinderGeometry(r,r*.98,a,20,1,true),'saco',(u,v)=>[1-u,v]),mate);s.put(uv(new THREE.SphereGeometry(r,20,5,0,PI*2,0,PI/2),'saco',(u,v)=>[u,.95]),mate,{y:a/2,e:[1,.28,1]});s.put(uv(new THREE.SphereGeometry(r*.98,20,5,0,PI*2,PI/2,PI/2),'saco',(u,v)=>[u,.05]),mate,{y:-a/2,e:[1,.3,1]});
  for(let i=0;i<4;i++){const b=i*PI/2+.6+ry;cadena(L,[[x+Math.sin(b)*r*.8,y+a/2,z+Math.cos(b)*r*.8],[x,y+a/2+r*1.7,z]],.055);s.put(lisa(.07,.13,.02,'pera'),mate,{x:Math.sin(b-ry)*r*1.01,y:a/2-.1,z:Math.cos(b-ry)*r*1.01,ry:b-ry,...SO})}cadena(L,[[x,y+a/2+r*1.65,z],[x,techo,z]],.095)};
 saco('N',-2.75,-.68,-3.95,.285,1.15,2.1,5);h.sombra(-2.75,-3.95,.7,.7,F);
 // cadenas del techo junto a la pared N
 cadena('N',[[-.75,2.6,-4.84],[-.75,.55,-4.84]]);cadena('N',[[-.75,2.52,-4.84],[-.45,2.05,-4.84],[0,1.84,-4.84],[.4,2.07,-4.84],[.7,2.55,-4.84]],.075);

 // ================= LADO E (derecha de la foto) =================
 const XF=4.35,HF=2.55;   // malla ciclón con postes
 const malla=new THREE.MeshLambertMaterial({map:cvs(64,64,g=>{g.clearRect(0,0,64,64);g.lineWidth=5;for(const[c,o]of[['#37332c',0],['#7d7566',-1]]){g.strokeStyle=c;g.lineWidth=o?2.4:5.5;g.beginPath();for(const k of[-64,0,64]){g.moveTo(k-8+o,-8);g.lineTo(k+72+o,72);g.moveTo(k+72+o,-8);g.lineTo(k-8+o,72)}g.stroke()}}),alphaTest:.45,side:THREE.DoubleSide});malla.map.wrapS=malla.map.wrapT=THREE.RepeatWrapping;malla.map.repeat.set(72,18);
 put('E',new THREE.PlaneGeometry(10.4,HF-.1),malla,{x:XF,y:F+HF/2,ry:-PI/2,contorno:false,sombra:false});
 for(const z of[-5,-3.35,-1.65,.05,1.75,3.45,5.15]){put('E',barra(V(XF,F,z),V(XF,F+HF+.1,z),.042,'viga',8),metal);put('E',bola(.05,'viga',8,5),metal,{x:XF,y:F+HF+.1,z,...SO})}
 for(const[y,r]of[[HF-.03,.026],[1.25,.02],[.06,.02]])put('E',barra(V(XF,F+y,-5.2),V(XF,F+y,5.2),r,'viga',6,10),metal);
 // dintel de acero y tubo en el hueco oscuro del fondo; pilares de la pared
 put('E',caja(.16,.34,5.2,'viga',5),metal,{x:5.2,y:1.7,z:.1});put('E',barra(V(5.15,1.25,-1.6),V(5.15,1.2,5.2),.1,'viga',9),metal);put('E',barra(V(5.15,1.22,-1.6),V(5.15,F,-1.6),.1,'viga',9),metal);
 for(const z of[-2.28,2.42])put('E',caja(.14,AL-.95,.3,'viga',4),metal,{x:5.22,y:F+(AL-.95)/2,z});   // jambas del hueco
 // saco viejo detrás de la malla
 saco('E',4.82,-.45,-1.0,.19,1.0,1.34,3.6);h.sombra(4.82,-1.0,.5,.5,F);
 // reloj redondo colgado en la malla
 {const s=mueble('E',{x:XF-.1,y:.33,z:.85,ry:-PI/2});s.put(uv(new THREE.CircleGeometry(.29,32),'reloj'),mate,{z:.056});s.put(uv(new THREE.CylinderGeometry(.3,.3,.1,28),'hierro'),metal,{rx:PI/2,y:0});s.put(cil(.035,.035,.08,'hierro',8),metal,{y:.33});s.put(aro(.06,.013,'hierro',5,12),metal,{y:.42})}
 // pera de boxeo en su plataforma redonda, colgada de una cadena
 {const x=3.35,z=2.05,s=mueble('E',{x,y:.12,z,ry:-.6});s.put(uv(new THREE.CylinderGeometry(.4,.4,.05,28),'tablas'),mate);for(const e of[-1,1]){s.put(caja(.05,.5,.05,'viga'),metal,{x:.2,y:.26,z:e*.2});const l=.44;s.put(caja(.045,l,.045,'viga'),metal,{x:.04,y:.18,z:e*.2,rz:-.85})}s.put(caja(.06,.05,.5,'viga'),metal,{x:.2,y:.1});
  s.put(cil(.02,.02,.1,'hierro',6),metal,{y:-.07});s.put(uv(new THREE.LatheGeometry([[.001,-.4],[.07,-.385],[.125,-.33],[.14,-.27],[.115,-.19],[.06,-.12],[.02,-.09]].map(p=>new THREE.Vector2(...p)),16),'pera'),mate);cadena('E',[[x,.14,z],[x,5,z]],.1);h.sombra(x,z,.5,.5,F)}
 for(let i=0;i<3;i++)put('E',aro(.24-.02*i,.014,'tablas',5,22),mate,{x:XF-.05,y:-.25-.03*i,z:2.55,ry:PI/2,e:[1,1.25,1],...SO});   // soga colgada de la malla
 // campana (gong) en su soporte de madera
 {const s=mueble('E',{x:3.8,y:F,z:2.0,ry:-PI/2+.5});for(const e of[-1,1]){s.put(caja(.07,.8,.07,'madera',1.5),mate,{x:e*.3,y:.42});s.put(caja(.08,.07,.42,'madera',1.5),mate,{x:e*.3,y:.04})}s.put(caja(.78,.08,.08,'madera',1.5),mate,{y:.84});s.put(caja(.6,.05,.05,'madera',1.5),mate,{y:.14});
  s.put(uv(new THREE.CylinderGeometry(.2,.2,.045,26,1,true),'gong',(u,v)=>[.5+.4*Math.cos(u*6.28),.9]),metal,{y:.47,rx:PI/2});s.put(uv(new THREE.CircleGeometry(.2,26),'gong'),mate,{y:.47,z:.024});s.put(uv(new THREE.CircleGeometry(.2,26),'gong'),mate,{y:.47,z:-.024,ry:PI});for(const e of[-.09,.09])s.put(barra(V(e,.65,0),V(e,.82,0),.006,'hierro',4),metal,S0);h.sombra(3.8,2.0,.5,.7,F)}
 jaula('E',3.7,3.3,.25,.95,1.12,.95);
 {const s=mueble('piso',{x:3.75,y:F+.19,z:4.25,ry:.5});s.put(cil(.19,.19,.55,'barril',16),mate,{rz:PI/2});for(const e of[-.27,0,.27])s.put(cil(.2,.2,.03,'viga',16),metal,{x:e,rz:PI/2,contorno:false});h.sombra(3.75,4.25,.6,.5,F)}   // barril tumbado
 // cadenas colgando en arcos
 const arco=(L,a,b,c,e)=>cadena(L,[a,[a[0]*.75+b[0]*.25,(a[1]*.75+b[1]*.25)-c*.75,a[2]*.75+b[2]*.25],[(a[0]+b[0])/2,(a[1]+b[1])/2-c,(a[2]+b[2])/2],[a[0]*.25+b[0]*.75,(a[1]*.25+b[1]*.75)-c*.75,a[2]*.25+b[2]*.75],b],e);
 arco('E',[4.1,2.5,-2.6],[4.1,2.6,-.9],.45,.08);arco('E',[4.1,2.6,.5],[4.08,2.6,2.6],.5,.09);arco('E',[4.08,2.6,2.6],[4.1,2.6,4.6],.55,.09);cadena('E',[[4.05,2.6,1.3],[4.05,1.35,1.3]],.085);
 puas('E',V(4.05,F,.2),V(4.05,F,1.3),.15,3);

 // ================= PAREDES S y O (la foto no las enseña): mismo gimnasio =================
 for(const x of[-2.3,1.9])pilar('S',x,5.12,PI,1);for(const z of[-2.2,2.4])pilar('O',-5.02,z,PI/2,1);
 put('S',barra(V(-5.2,1.5,5.0),V(5.3,1.55,5.0),.105,'viga',10,10),metal);for(const x of[-3.6,-.4,3.4])brida('S',x,1.52,5.0,.15);
 put('O',barra(V(-4.9,1.55,-5.3),V(-4.9,1.5,5.3),.105,'viga',10,10),metal);for(const z of[-3.5,.3,3.9])brida('O',-4.9,1.52,z,.15,PI/2);
 papel('S','cartel',.74,1.08,-.55,.15,5.27,PI,.02);papel('S','cartel',.74,1.08,.4,.1,5.27,PI,-.03);papel('S','hoja',.6,.7,3.2,.2,5.27,PI,.03);papel('O','cartel',.74,1.08,-5.17,.15,.2,PI/2,-.02);papel('O','hoja',.6,.7,-5.17,.2,1.2,PI/2,.03);
 jaula('S',-3.9,4.3,-.2,1.05,1.12,1);saco('S',-3.0,-.6,3.5,.25,1.1,-.75,5);h.sombra(-3.0,3.5,.6,.6,F);
 cadena('S',[[-1.2,2.6,4.84],[-1.2,.9,4.84]]);arco('S',[-1.2,2.55,4.84],[.8,2.55,4.84],.6,.08);cadena('O',[[-4.72,2.6,-1],[-4.72,.8,-1]]);arco('O',[-4.72,2.55,-1],[-4.72,2.55,1.4],.6,.08);
 // guantes colgados de un clavo
 for(const[L,x,y,z,ry]of[['S',2.7,.1,5.1,PI],['O',-5.05,.1,-3.3,PI/2]]){const s=mueble(L,{x,y,z,ry});s.put(caja(.5,.07,.05,'madera'),mate,{y:.28});for(const e of[-.13,.13]){s.put(barra(V(e*.3,.26,.04),V(e,.08,.05),.006,'cBlanco',4),mate,S0);s.put(cil(.06,.055,.13,'cuero',10),mate,{x:e,y:.02,z:.06});s.put(bola(.1,'cuero'),mate,{x:e,y:-.13,z:.07,e:[.9,1.15,.85]})}}

 // ================= TECHO: cuadro de vigas con lámparas (alto para no tapar la mesa) =================
 {const y=2.95,q=1.3;for(let k=0;k<4;k++){const s=mueble('techo',{y,ry:k*PI/2});s.put(caja(2*q+.1,.025,.14,'acero',2.6),metal,{y:.09,z:q,sombra:false});s.put(caja(2*q+.06,.17,.03,'viga',2.6),metal,{z:q,sombra:false});s.put(caja(2*q+.1,.025,.14,'viga',2.6),metal,{y:-.09,z:q,sombra:false});
   s.put(cil(.1,.13,.06,'hierro',14),metal,{x:q-.05,y:-.125,z:q-.05,sombra:false});s.put(new THREE.CircleGeometry(.115,16),luz,{x:q-.05,y:-.158,z:q-.05,rx:PI/2,...S0});
   for(const e of[-.05,.05])for(const v of[-.05,.05])s.put(cil(.015,.015,.02,'hierro',6),metal,{x:q-.12+e,y:v,z:q+.03,rx:PI/2,...S0})}
  const haz=new THREE.MeshBasicMaterial({map:cvs(64,64,g=>{const D=g.createImageData(64,64);for(let i=0;i<4096;i++){const v=(i>>6)/63,x=Math.abs((i&63)/31.5-1),a=Math.max(0,1-x/(.3+.65*v))**1.3*(1-v)**1.7;D.data.set([120*a,98*a,56*a,255],i*4)}g.putImageData(D,0,0)}),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,toneMapped:false});
  haz.map.wrapS=haz.map.wrapT=THREE.ClampToEdgeWrapping;
  for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){cadena('techo',[[a*q,y+.1,b*q],[a*q,y+2.6,b*q]],.12);for(const r of[0,PI/2])put('techo',new THREE.PlaneGeometry(.55,.42),haz,{x:a*(q-.05),y:y-.37,z:b*(q-.05),ry:r+.78})}
  // de frente queda por encima del encuadre; al inclinar hacia la vista de arriba el cuadro sube por sus cadenas y sale de la pantalla (sin parpadeo), y ya fuera se apaga
  const g=h.T3.cua.arbitro.lados.techo,cam=h.T3.cam;let ve=true;Object.defineProperty(g,'visible',{configurable:true,get:()=>{if(!ve)return false;const c=cam.matrixWorld.elements[9],u=Math.max(0,c-.59);if(c>.86)return false;const y=u*u*60;if(Math.abs(g.position.y-y)>1e-4){g.position.y=y;g.updateMatrixWorld(true)}return true},set:v=>{ve=v}})}

 // ================= EL JEFE detrás de la mesa =================
 h.jefe('ar_jefe',.08,-1.76,1.62);h.T3.cua.arbitro.lados.jefe.children[0].material.color.set('#dedacf');   // un punto más apagado, a tono con el cuarto
}};
