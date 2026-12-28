// CUARTO DE LA BANQUERA, "La Bóveda" — igual a cuartos/ref_banquera.jpg
// El cuadro mira desde la esquina S-O: su muro IZQUIERDO (bóveda redonda, estante, mesa con balanza) es N (z=-4.5) y su muro DERECHO (jefa, puerta de acero, tacos, estante) es E (x=4).
// La mesa con billetes y los lingotes del primer plano van en 'centro' (son bajos: nunca tapan el paño). O y S no salen en el cuadro: se visten con lo mismo.
// La cámara salió de banquera_camara.py, así que las medidas son las del cuadro. Texturas: banquera_cascara.py (muros y piso con la luz pintada), banquera_atlas.py (todo lo demás) y banquera_jefe.py.
CUARTOS.banquera={
 tex:['ba_norte','ba_muro','ba_piso','ba_atlas','ba_jefe'],
 fondo:'#080604',niebla:.010,linea:.0085,
 puntos:[{p:[-1.5,1.1,-2.6],c:'#ffc27a',i:1.5,d:6.5},{p:[2.7,1.1,-.4],c:'#ffc27a',i:1.5,d:6.5}],
 foto:{p:[-1.767,1.195,2.53],t:[-1.197,.867,1.777],fov:49.21},
 arma(h){
  const{THREE,sombra,tx,PISO:F}=h,PI=Math.PI,XO=-2.7,XE=4,ZN=-4.5,ZS=3.7,YT=1.75,V3=(...a)=>new THREE.Vector3(...a);
  const /*C*/C={puerta:[0,0,330,680],disco:[336,0,600,600],cajas:[942,0,512,470],mesa:[1460,0,420,420],monton:[0,686,400,400],acero:[406,686,300,300],cofreT:[712,686,400,260],saco:[1118,686,256,230],cofreF:[1380,686,400,220],cofreL:[1786,686,240,220],pisoB:[0,1092,220,220],madera:[226,1092,512,200],techo:[744,1092,400,200],canto:[1150,1092,160,192],lomos:[1316,1092,368,190],abierto:[1690,1092,256,170],aceroO:[0,1318,256,128],laton:[262,1318,128,128],vidrio:[396,1318,64,128],moneda:[466,1318,120,120],oroT0:[592,1318,256,112],oroT1:[854,1318,256,112],billete:[1116,1318,256,112],viga:[0,1452,1024,110],bisagra:[1030,1452,96,96],fajo:[1132,1452,256,80],oroS:[1394,1452,256,72],oroE:[1656,1452,112,72],cobre:[0,1568,300,44],barra:[306,1568,300,44],latonB:[612,1568,300,44],cuerda:[918,1568,96,24],negro:[1020,1568,24,24],taco:[1050,1568,300,20]},AW=2048,AH=1664/*fin C*/;
  let sem=11;const R=(a=0,b=1)=>{sem=(sem*16807)%2147483647;return a+(b-a)*sem/2147483647};
  // nada echa sombra real (la luz del juego viene de arriba y mancharía el piso): las sombras van pintadas
  const put=(l,g,m,o={})=>h.put(l,g,m,{sombra:false,...o}),mueble=(l,o)=>{const s=h.mueble(l,o);return{l,put:(g,m,q={})=>s.put(g,m,{sombra:false,...q})}};
  // ---- materiales: A mate, M metal y oro, PV sin luz (vidrios y bóveda), D monedas sueltas
  const at=tx('ba_atlas');at.wrapS=at.wrapT=THREE.ClampToEdgeWrapping;
  const A=new THREE.MeshLambertMaterial({map:at,emissiveMap:at,emissive:'#fff',emissiveIntensity:.46,toneMapped:false}),M=new THREE.MeshStandardMaterial({map:at,emissiveMap:at,emissive:'#fff',emissiveIntensity:.42,metalness:.35,roughness:.5,envMapIntensity:.5,toneMapped:false});A.color.setScalar(.22);M.color.setScalar(.34);
  const B=n=>{const t=tx(n);return new THREE.MeshBasicMaterial({map:t,toneMapped:false})},PN=B('ba_norte'),PM=B('ba_muro'),PP=B('ba_piso'),PV=B('ba_atlas');
  const tm=h.cvs(256,256,g=>{const q=C.moneda;[['rgba(0,0,0,0)',0],['rgba(74,40,10,.34)',1.9],['rgba(255,214,130,.20)',3.6],['#38240d',0]].forEach(([c,a],i)=>{g.save();g.translate(64+(i%2)*128,64+(i>>1)*128);g.beginPath();g.arc(0,0,61,0,7);g.clip();g.rotate(a);g.drawImage(h.IMG.ba_atlas,q[0],q[1],q[2],q[3],-63,-63,126,126);g.fillStyle=c;g.fillRect(-64,-64,128,128);g.restore()})}),D=new THREE.MeshLambertMaterial({map:tm,emissiveMap:tm,emissive:'#fff',emissiveIntensity:.56,alphaTest:.5,toneMapped:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-3});D.color.setScalar(.26);
  const NC={contorno:false};
  // ---- geometría con el UV llevado a su casilla
  const uv=(g,c,f)=>{const[x,y,w,H]=C[c],a=g.attributes.uv;for(let i=0;i<a.count;i++){let u=a.getX(i),v=a.getY(i);if(f)[u,v]=f(u,v,i);u=Math.min(1,Math.max(0,u));v=Math.min(1,Math.max(0,v));a.setXY(i,(x+1+u*(w-2))/AW,1-(y+1+(1-v)*(H-2))/AH)}return g};
  // caja: la veta va a lo largo; m = metros que cubre la casilla
  const caja=(w,H,d,c,m=1.6)=>{const g=new THREE.BoxGeometry(w,H,d),D_=[[d,H],[d,H],[w,d],[w,d],[w,H],[w,H]],o=R(),q=R();return uv(g,c,(u,v,i)=>{const[a,b]=D_[i>>2],l=Math.max(a,b),s=Math.min(a,b),k=Math.min(1,l/m),e=Math.min(1,s/m*2.2),[p,t]=a>=b?[u,v]:[v,u];return[o*(1-k)+p*k,q*(1-e)+t*e]})};
  // caja con una casilla distinta por cara [lado, arriba, frente]
  const caja3=(w,H,d,a,b,c)=>{const g=new THREE.BoxGeometry(w,H,d),t=g.attributes.uv,L=[a,a,b,b,c,c];for(let i=0;i<24;i++){const[x,y,p,q]=C[L[i>>2]];t.setXY(i,(x+1+t.getX(i)*(p-2))/AW,1-(y+1+(1-t.getY(i))*(q-2))/AH)}return g};
  // viga remachada: el largo L sigue la casilla entera (se reparte en tramos de 3 m)
  const viga=(L,w,d)=>{const g=new THREE.BoxGeometry(L,w,d),o=R(0,.05);return uv(g,'viga',(u,v,i)=>{const f=i>>2;return f<2?[u*.03,v]:f<4?[o+u*Math.min(.95,L/4),v*.2+.4]:[o+u*Math.min(.95,L/4),v]})};
  const barr=(u,v)=>[v,1-Math.abs(2*u-1)];
  const cil=(a,b,H,n,c,ab)=>{const g=new THREE.CylinderGeometry(a,b,H,n,1,!!ab),k=c=='laton'||c=='cobre'||c=='barra'||c=='latonB'||c=='taco';if(!k)return uv(g,c);const c2=c=='laton'?'latonB':c;return uv(g,c2,(u,v,i)=>i<(n+1)*2?barr(u,v):[.5+u*.05,.55+v*.15])};
  const aro=(r,t,c,n=20,m=5,a=PI*2)=>uv(new THREE.TorusGeometry(r,t,m,n,a),c,(u,v)=>[u,1-Math.abs(2*v-1)]);
  const torno=(p,n,c,f)=>uv(new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),n),c,f);
  const bola=(r,c,n=8)=>uv(new THREE.SphereGeometry(r,n,n*.7|0),c);
  const tubo=(P,r,c,n=12,k=5)=>uv(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(p=>V3(...p))),n,r,k),c,(u,v)=>[u,1-Math.abs(2*v-1)]);
  const vara=(s,a,b,r,c,m,n=6,o=NC)=>{const p=V3(...a),q=V3(...b),d=q.clone().sub(p),L=d.length(),g=cil(r,r,L,n,c);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V3(0,1,0),d.normalize()));g.translate((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);s.put(g,m,o)};
  const alreves=g=>{const q=g.index?g.toNonIndexed():g;for(const k in q.attributes){const a=q.attributes[k],w=a.itemSize;for(let i=0;i<a.count;i+=3)for(let j=0;j<w;j++){const t=a.array[(i+1)*w+j];a.array[(i+1)*w+j]=a.array[(i+2)*w+j];a.array[(i+2)*w+j]=t}}const n=q.attributes.normal.array;for(let i=0;i<n.length;i++)n[i]*=-1;return q};
  const PL=(w,H,c)=>c?uv(new THREE.PlaneGeometry(w,H),c):new THREE.PlaneGeometry(w,H);
  // resplandor cálido
  const brillo=(l,x,y,z,col,t,k,v=.07)=>h.brillo(l,x,y,z,new THREE.Color(col).multiplyScalar(k),t,v);
  // sombra suave sobre un muro
  const GS=PL(1,1),SS=new THREE.MeshBasicMaterial({map:h.T3.redo,transparent:true,opacity:.62,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2});
  const LU=new THREE.MeshBasicMaterial({map:h.cvs(128,128,g=>{const q=g.createRadialGradient(64,64,2,64,64,64);[[0,1],[.16,.62],[.36,.30],[.65,.09],[1,0]].forEach(([t,a])=>q.addColorStop(t,`rgb(${255*a|0},${255*a|0},${255*a|0})`));g.fillStyle=q;g.fillRect(0,0,128,128)}),color:'#5e3816',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
  const sm=(l,u,y,w,H)=>{const W={O:[XO+.012,u,PI/2],E:[XE-.012,u,-PI/2],N:[u,ZN+.012,0],S:[u,ZS-.012,PI]}[l];put(l,GS,SS,{x:W[0],y,z:W[1],ry:W[2],e:[w,H,1]})};
  const enMuro=(l,u,y=0,d=0)=>({O:{x:XO+d,z:u,ry:PI/2,y},E:{x:XE-d,z:u,ry:-PI/2,y},N:{x:u,z:ZN+d,ry:0,y},S:{x:u,z:ZS-d,ry:PI,y}}[l]);
  // ================= CÁSCARA =================
  const cx=(XO+XE)/2,cz=(ZN+ZS)/2,wx=XE-XO,wz=ZS-ZN,HH=YT-F,hy=(YT+F)/2;
  put('piso',PL(wx,wz),PP,{x:cx,y:F,z:cz,rx:-PI/2});
  put('piso',PL(3.4,4.8),new THREE.ShadowMaterial({opacity:.42,color:'#050403'}),{y:F+.004,rx:-PI/2});
  // afuera el piso sigue en espejo y se apaga
  {const m=1.7,k=60,w=(wx+2*m)*k|0,H=(wz+2*m)*k|0,I=h.IMG.ba_piso,T=h.cvs(w,H,g=>{const a=wx*k,b=wz*k,e=m*k;for(const i of[-1,0,1])for(const j of[-1,0,1]){g.save();g.translate(e+a*(i+.5),e+b*(j+.5));g.scale(i?-1:1,j?-1:1);g.drawImage(I,-a/2-.5,-b/2-.5,a+1,b+1);g.restore()}
    for(const[x0,y0,x1,y1]of[[e,0,0,0],[w-e,0,w,0],[0,e,0,0],[0,H-e,0,H]]){const q=g.createLinearGradient(x0,y0,x1,y1);[[0,0],[.12,.25],[.45,.72],[.95,1]].forEach(([t,o])=>q.addColorStop(t,`rgba(8,6,4,${o})`));g.fillStyle=q;g.fillRect(0,0,w,H)}});
   put('piso',PL(wx+2*m,wz+2*m),new THREE.MeshBasicMaterial({map:T,toneMapped:false}),{x:cx,y:F-.02,z:cz,rx:-PI/2})}
  // muro N con el hueco redondo de la bóveda
  const BX=.55,BY=.17,BR=.84;
  {const s=new THREE.Shape([[XO,F],[XE,F],[XE,YT],[XO,YT]].map(p=>new THREE.Vector2(...p))),q=new THREE.Path();q.absarc(BX,BY,BR,0,PI*2,true);s.holes.push(q);const g=new THREE.ShapeGeometry(s,28),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,(p.getX(i)-XO)/wx,(p.getY(i)-F)/HH);put('N',g,PN,{z:ZN})}
  const corta=(g,k)=>{const a=g.attributes.uv;for(let i=0;i<a.count;i++)a.setX(i,a.getX(i)*k);return g};
  put('E',PL(wz,HH),PM,{x:XE,y:hy,z:cz,ry:-PI/2});put('O',PL(wz,HH),PM,{x:XO,y:hy,z:cz,ry:PI/2});put('S',corta(PL(wx,HH),wx/wz),PM,{x:cx,y:hy,z:ZS,ry:PI});
  // encima de las vigas el muro se pierde en lo oscuro (vista del teléfono)
  {const I=h.IMG.ba_muro,w=1024,H=160,T=h.cvs(w,H,g=>{g.save();g.translate(0,H);g.scale(1,-1);g.drawImage(I,0,I.height*.62,I.width,I.height*.3,0,0,w,H);g.restore();for(const x of[120,400,690,860]){g.fillStyle='#1b150f';g.fillRect(x,0,40,H);g.fillStyle='#2c241b';g.fillRect(x+5,0,28,H)}
     const q=g.createLinearGradient(0,H,0,0);[[0,.35],[.3,.62],[.7,.9],[.97,1]].forEach(([t,o])=>q.addColorStop(t,`rgba(8,6,4,${o})`));g.fillStyle=q;g.fillRect(0,0,w,H)}),m=new THREE.MeshBasicMaterial({map:T,toneMapped:false}),a=1,y=YT+a/2;T.wrapT=1001;
   put('O',PL(wz,a),m,{x:XO,y,z:cz,ry:PI/2});put('E',PL(wz,a),m,{x:XE,y,z:cz,ry:-PI/2});put('N',PL(wx,a),m,{x:cx,y,z:ZN});put('S',PL(wx,a),m,{x:cx,y,z:ZS,ry:PI})}
  // techo: tablas que miran hacia abajo (desde arriba no se ven) y vigas de acero cruzadas
  {const t=h.cvs(256,256,g=>{const q=C.techo;g.drawImage(h.IMG.ba_atlas,q[0],q[1],q[2],q[3],0,0,256,256);g.fillStyle='rgba(8,5,2,.75)';for(let i=0;i<256;i+=64)g.fillRect(0,i,256,4);g.fillStyle='rgba(12,8,3,.42)';g.fillRect(0,0,256,256)});t.repeat.set(4,5);t.wrapS=t.wrapT=1000;put('techo',PL(wx,wz),new THREE.MeshBasicMaterial({map:t,toneMapped:false}),{x:cx,y:YT+.02,z:cz,rx:PI/2})}
  // vigas del techo: solo tienen caras que miran hacia abajo; desde las cámaras del teléfono, que están más arriba, no se ven ni tapan la mesa
  const vigaT=(x,z,L,ry)=>{const s=mueble('techo',{x,z,y:YT,ry}),t=(u,v)=>[u*.95,.02+v*.96],m=c=>{const q=PL(L,c?.16:.18);return uv(q,'viga',(u,v)=>[u*.95,c?v*.24:.1+v*.8])};s.put(m(0),VT,{y:-.13,rx:PI/2});for(const e of[-1,1])s.put(m(1),e>0?VT2:VT2,{y:-.10,z:e*.165,rx:PI/2})};
  const VT=PV.clone(),VT2=PV.clone();VT.color.setRGB(.50,.45,.38);VT2.color.setRGB(.70,.62,.52);
  for(const x of[-.72,1.86])vigaT(x,cz,wz,PI/2);for(const z of[-2.1,.12])vigaT(cx,z,wx,0);
  // ---- viga de arriba, moldura y tubo de cobre de cada muro
  const largo={N:[XO,XE],S:[XO,XE],E:[ZN,ZS],O:[ZN,ZS]};
  for(const l of['N','S','E','O']){const[a,b]=largo[l],s=mueble(l,enMuro(l,(a+b)/2)),L=b-a;s.put(viga(L,.19,.13),M,{y:YT-.095,z:.065,...NC});s.put(caja(L,.05,.05,'acero',3),M,{y:1.385,z:.03,...NC});
   {const g=uv(new THREE.CylinderGeometry(.036,.036,L,8,1,true),'cobre',(u,v)=>[v,1-Math.abs(2*u-1)]);s.put(g,M,{y:1.485,z:.075,rz:PI/2,...NC})}for(let i=0;i<8;i++)s.put(caja(.03,.11,.10,'aceroO'),M,{x:-L/2+L*(i+.5)/8,y:1.485,z:.06,...NC})}
  const VH=PV.clone();VH.color.setRGB(1.9,1.65,1.35);/* vidrio encendido: brilla con el HDR */
  // columnas de acero remachado, con ménsula curva arriba y farol colgado
  const farol=(l,x,y,z,k=1)=>{const s=mueble(l,{x,y,z,ry:.4});for(let i=0;i<6;i++){const a=i*PI/3;s.put(cil(.0075,.0075,.24,4,'laton'),M,{x:Math.cos(a)*.083,z:Math.sin(a)*.083,...NC})}
   s.put(alza(uv(new THREE.CylinderGeometry(.078,.070,.23,6,1,true),'vidrio',(u,v)=>[u,v])),VH,NC);
   s.put(cil(.055,.118,.075,6,'laton'),M,{y:.155});s.put(cil(.02,.055,.05,6,'laton'),M,{y:.215,...NC});s.put(aro(.024,.006,'laton',8,4),M,{y:.262,...NC});s.put(cil(.112,.1,.022,6,'laton'),M,{y:-.125});s.put(cil(.085,.025,.05,6,'laton'),M,{y:-.16,...NC});s.put(bola(.018,'laton',6),M,{y:-.195,...NC});
   for(let i=0;i<4;i++)s.put(uv(new THREE.TorusGeometry(.022,.0055,3,6),'aceroO'),M,{y:.295+i*.036,ry:i%2?PI/2:0,e:[.7,1.1,1],...NC});
   const n={O:[1,0],E:[-1,0],N:[0,1],S:[0,-1]}[l];brillo(l,x+n[0]*.1,y,z+n[1]*.1,'#ffb860',1.7,.60*k)};
  const alza=g=>{const a=g.attributes.uv,p=g.index?g.toNonIndexed():g,q=p.attributes.uv,[x,y,w,H]=C.vidrio;for(let i=0;i<q.count;i+=6){const V=[];for(let j=0;j<6;j++){const yy=p.attributes.position.getY(i+j)>0?1:0;V.push(yy)}/* cada cara toma la casilla entera */const U=[0,0,1,0,1,1];for(let j=0;j<6;j++)q.setXY(i+j,(x+1+U[j]*(w-2))/AW,1-(y+1+(1-V[j])*(H-2))/AH)}return p};
  const columna=(l,u,w=.46,luz=1)=>{const s=mueble(l,enMuro(l,u,F)),g=(L,a,d)=>viga(L,a,d);sm(l,u,.35,w*1.9+.1,HH*1.25);s.put(g(HH,w-.1,.05),M,{y:HH/2,z:.04,rz:PI/2,...NC});
   for(const e of[-1,1]){s.put(uv(new THREE.BoxGeometry(HH,.075,.12),'viga',(U,V,i)=>{const f=i>>2;return f<2?[U*.03,V*.2]:[U*.65,V*.24]}),M,{x:e*(w/2-.035),y:HH/2,z:.06,rz:PI/2,...NC})}
   if(luz){const S=new THREE.Shape();S.moveTo(0,0);S.lineTo(.07,0);S.quadraticCurveTo(.09,.36,.44,.42);S.lineTo(.44,.5);S.lineTo(0,.5);S.closePath();const q=new THREE.ExtrudeGeometry(S,{depth:.05,bevelEnabled:false,curveSegments:6});for(const e of[-1,1])s.put(uv(q.clone(),'aceroO',(U,V)=>[U*2,V*1.8]),M,{x:e*(w/2-.10)+.025,y:HH-.70,z:.05,ry:-PI/2,...NC});
     const P=[];for(let i=0;i<=6;i++){const t=i/6,k=1-t;P.push([k*k*.07+2*k*t*.09+t*t*.44,2*k*t*.36+t*t*.42])}for(let i=0;i<6;i++){const[a,b]=[P[i],P[i+1]],L=Math.hypot(b[0]-a[0],b[1]-a[1]);s.put(caja(w-.2,L+.01,.012,'acero'),M,{y:HH-.70+(a[1]+b[1])/2,z:.05+(a[0]+b[0])/2,rx:Math.atan2(b[0]-a[0],b[1]-a[1]),...NC})}
     {const q=enMuro(l,u,.80,.15);put(l,GS,LU,{...q,e:[1.9,1.75,1]})}const p=enMuro(l,u,.86,.27);farol(l,p.x,.86,p.z,1.15);vara({put:(g,m,o)=>put(l,g,m,o)},[p.x,1.26,p.z],[p.x,1.36,p.z],.006,'barra',M,4)}
   s.put(caja(w+.06,.09,.17,'acero'),M,{y:.045,z:.085,...NC})};
  columna('N',-.72);columna('N',1.92,.16,0);columna('E',-1.92);columna('E',.12);columna('O',1.3);columna('O',-.92);columna('S',1.6);columna('S',-.62);
  for(const[l,x,z]of[['N',XE-.1,ZN+.1],['O',XO+.1,ZN+.1],['S',XE-.1,ZS-.1],['S',XO+.1,ZS-.1]])put(l,viga(HH,.24,.24),M,{x,y:hy,z,rz:PI/2,...NC});
  // ================= BÓVEDA REDONDA =================
  {const zf=ZN-.02,za=-6.3,y0=BY-BR-.02,y1=1.4,x0=-.75,x1=1.75,xm=(x0+x1)/2;
   // el cuarto de adentro: cajas de seguridad al fondo y a los lados, piso de losas azules
   const VB=PV.clone();VB.color.setRGB(.98,.97,.92);const O=(x,y,w,H,r)=>uv(PL(w,H),'cajas',(u,v)=>[r[0]+u*(r[2]-r[0]),r[1]+v*(r[3]-r[1])]);
   for(const e of[-1,1])put('N',O(0,0,(x1-x0)/2,y1-y0,e<0?[0,0,.625,1]:[.375,0,1,1]),VB,{x:xm+e*(x1-x0)/4,y:(y0+y1)/2,z:za});
   put('N',O(0,0,zf-za,y1-y0,[0,0,.75,1]),VB,{x:x0,y:(y0+y1)/2,z:(zf+za)/2,ry:PI/2});put('N',O(0,0,zf-za,y1-y0,[.25,0,1,1]),VB,{x:x1,y:(y0+y1)/2,z:(zf+za)/2,ry:-PI/2});
   for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]])put('N',uv(PL((x1-x0)/2,(zf-za)/2),'pisoB'),VB,{x:x0+(a+.5)*(x1-x0)/2,y:y0,z:za+(b+.5)*(zf-za)/2,rx:-PI/2});put('N',uv(PL(x1-x0,zf-za),'aceroO'),PV,{x:xm,y:y1,z:(zf+za)/2,rx:PI/2});
   put('N',caja(x1-x0,.05,.05,'barra'),A,{x:xm,y:y0+.025,z:za+.03,...NC});
   // luz fría de adentro
   put('N',caja(.7,.03,.1,'negro'),A,{x:xm-.1,y:y1-.02,z:-5.4,...NC});h.brillo('N',xm-.2,y1-.35,-5.6,new THREE.Color('#a8c4d0').multiplyScalar(.26),2.6,.01);
   // túnel de acero grueso y aro
   put('N',alreves(uv(new THREE.CylinderGeometry(BR,BR,.30,40,1,true),'acero',(u,v)=>[(u*4)%1,v*.5])),M,{x:BX,y:BY,z:ZN-.13,rx:PI/2,...NC});
   put('N',torno([[.80,.0],[.80,-.05],[.84,-.05]],40,'barra',(u,v)=>[(u*3)%1,.35+v*.5]),M,{x:BX,y:BY,z:ZN-.2,rx:PI/2,...NC});
   put('N',torno([[.835,0],[.84,.05],[.862,.06],[.888,.04],[.895,0]].reverse(),44,'acero',(u,v)=>[Math.abs((u*6)%2-1),.15+v*.3]),M,{x:BX,y:BY,z:ZN,rx:PI/2});
   // tres pestillos a la izquierda, como en el cuadro
   for(const a of[2.42,3.02,3.66]){const s=mueble('N',{x:BX+Math.cos(a)*.97,y:BY+Math.sin(a)*.97,z:ZN,ry:0});const p=(g,m,o)=>{const c=Math.cos(a),n=Math.sin(a),X=o.x||0,Y=o.y||0;s.put(g,m,{...o,x:X*c-Y*n,y:X*n+Y*c,rz:a+(o.rz||0)})};p(caja3(.07,.25,.05,'aceroO','aceroO','bisagra'),M,{z:.03,x:.02,...NC});p(cil(.042,.042,.16,10,'barra'),M,{z:.07,x:-.02});p(caja(.13,.09,.05,'barra'),M,{z:.09,x:-.07})}
   // reja abierta
   {const s=mueble('N',{x:1.42,y:y0,z:-4.95,ry:.55}),w=.62,H=1.72;for(let i=0;i<7;i++)s.put(cil(.013,.013,H,5,'barra'),M,{x:-w*(i+.5)/7,y:H/2,contorno:true});for(const y of[.06,.62,.94,1.62])s.put(caja(w,.045,.03,'barra'),M,{x:-w/2,y});s.put(caja(w*.98,.27,.045,'acero'),M,{x:-w/2,y:.78});s.put(cil(.03,.03,.06,8,'latonB'),M,{x:-w+.1,y:.78,z:.03,rx:PI/2,...NC});for(const x of[0,-w])s.put(caja(.045,H,.045,'barra'),M,{x,y:H/2})}
   // ---- la puerta redonda, gruesa, abierta a la derecha
   const r=.88,PX=1.36,PZ=ZN+.27,PY=.09,ry=-.27,s=mueble('N',{x:PX,y:PY,z:PZ,ry}),cxp=r+.02;
   s.put(cil(r,r,.15,44,'acero',1),M,{x:cxp,rx:PI/2});s.put(uv(new THREE.CylinderGeometry(r,r,.152,44,1,true),'barra',(u,v)=>[Math.abs((u*8)%2-1),v]),M,{x:cxp,rx:PI/2,...NC});s.put(cil(r*.9,r*.86,.13,36,'aceroO'),M,{x:cxp,z:-.14,rx:PI/2});
   {const g=new THREE.CircleGeometry(r*.985,44);s.put(uv(g,'disco'),A,{x:cxp,z:.088})}s.put(aro(r*.955,.022,'barra',44,5),M,{x:cxp,z:.078});
   for(let i=0;i<14;i++){const a=i/14*PI*2+.22;s.put(bola(.021,'barra',6),M,{x:cxp+Math.cos(a)*r*.79,y:Math.sin(a)*r*.79,z:.085,...NC})}
   // cerrojos que salen del canto
   for(const a of[.95,.52,.12,-.28,-.68,-1.05,1.5,-1.5]){const c=Math.cos(a),n=Math.sin(a);s.put(cil(.030,.030,.15,8,'barra'),M,{x:cxp+c*(r+.05),y:n*(r+.05),z:-.02,rz:a-PI/2})}
   // volante de latón con ocho rayos y pomo
   s.put(cil(.10,.12,.05,18,'laton'),M,{x:cxp,z:.10,rx:PI/2});s.put(cil(.045,.045,.10,10,'laton'),M,{x:cxp,z:.13,rx:PI/2,...NC});s.put(aro(.285,.021,'latonB',32,7),M,{x:cxp,z:.16});s.put(cil(.075,.085,.05,16,'laton'),M,{x:cxp,z:.17,rx:PI/2});s.put(cil(.035,.04,.03,10,'latonB'),M,{x:cxp,z:.205,rx:PI/2,...NC});
   for(let i=0;i<8;i++){const a=i*PI/4,L=i%2?.47:.52;s.put(cil(.012,.0165,L,7,'latonB'),M,{x:cxp+Math.cos(a)*L/2,y:Math.sin(a)*L/2,z:.16,rz:a-PI/2});s.put(bola(.021,'latonB',6),M,{x:cxp+Math.cos(a)*L,y:Math.sin(a)*L,z:.16,...NC})}
   s.put(cil(.072,.08,.05,14,'laton'),M,{x:cxp+.56,z:.10,rx:PI/2});s.put(aro(.05,.013,'latonB',14,5),M,{x:cxp+.56,z:.135});s.put(cil(.014,.017,.15,6,'latonB'),M,{x:cxp+.56,y:-.09,z:.135});
   // bisagras verticales de la cara
   for(const e of[-1,1]){s.put(caja3(.21,.30,.03,'aceroO','aceroO','bisagra'),M,{x:cxp,y:e*.64,z:.09});s.put(cil(.047,.047,.34,12,'barra'),M,{x:cxp,y:e*.64,z:.125});s.put(caja(.1,.012,.1,'negro'),M,{x:cxp,y:e*.64,z:.125,...NC})}
   // brazos y goznes al marco
   for(const y of[.62,-.62]){s.put(caja(.42,.20,.07,'acero'),M,{x:.16,y,z:-.05});const g=mueble('N',{x:PX-.02,y:PY+y,z:ZN});g.put(cil(.075,.075,.30,14,'barra'),M,{z:.20});g.put(caja3(.26,.24,.05,'aceroO','aceroO','bisagra'),M,{x:-.04,z:.03,...NC});g.put(caja(.10,.2,.2,'acero'),M,{z:.10})}
   put('N',cil(.032,.032,1.5,8,'barra'),M,{x:PX-.02,y:PY,z:ZN+.2,...NC});
   sombra(PX+Math.cos(ry)*cxp,PZ-Math.sin(ry)*cxp,1.6,.5)}
  // ================= COSAS =================
  // lingote: trapecio de 5 caras (10 triángulos). Origen abajo al centro, largo en x
  const LG=[0,1].map(k=>{const L=.5,W=.5,l=.42,w=.33,H=1,P=[[-L,0,-W],[L,0,-W],[L,0,W],[-L,0,W],[-l,H,-w],[l,H,-w],[l,H,w],[-l,H,w]],T=[[7,6,5,4,'oroT'+k],[3,2,6,7,'oroS'],[1,0,4,5,'oroS'],[2,1,5,6,'oroE'],[0,3,7,4,'oroE']],p=[],n=[],u=[];
   for(const[a,b,c,d,z]of T){const A_=V3(...P[a]),B_=V3(...P[b]),D_=V3(...P[d]),N=B_.clone().sub(A_).cross(D_.clone().sub(A_)).normalize(),q=[[a,0,0],[b,1,0],[c,1,1],[a,0,0],[c,1,1],[d,0,1]],[X,Y,w_,H_]=C[z];for(const[i,s,t]of q){p.push(...P[i]);n.push(N.x,N.y,N.z);u.push((X+1+s*(w_-2))/AW,1-(Y+1+(1-t)*(H_-2))/AH)}}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));return g});
  const oro=(s,x,y,z,ry=0,e=1,rx=0)=>s.put(LG[R()*2|0],M,{x,y,z,ry,rx,e:[.262*e,.062*e,.155*e]});
  // pirámide: na lingotes de frente abajo, nf filas de fondo; los lingotes miran de punta (cabezas al frente)
  const piramide=(l,x,z,ry,na,nf,ca,e=1,y0=F)=>{const s=mueble(l,{x,y:y0,z,ry}),w=.166*e,d=.272*e,H=.0635*e;for(let k=0;k<ca;k++){const a=Math.max(1,na-Math.ceil(k*.55)),of=k&&a==na-Math.ceil((k-1)*.55)?(k%4<2?.34:-.34)*w:0,f=Math.max(1,nf-(k*.55|0));for(let i=0;i<a;i++)for(let j=0;j<f;j++){if(k<ca-1&&k>0&&j>0&&j<f-1&&i>0&&i<a-1)continue;oro(s,(i-(a-1)/2)*w+of,k*H,(j-(f-1)/2)*d+(nf-f)*-.0,PI/2+R(-.05,.05),e*R(.97,1.03))}}
   if(y0==F)sombra(x,z,Math.abs(Math.cos(ry))*na*w+Math.abs(Math.sin(ry))*nf*d+.12,Math.abs(Math.sin(ry))*na*w+Math.abs(Math.cos(ry))*nf*d+.12)};
  // monedas: sueltas (dos triángulos, con el canto pintado) y en columna
  const cara=k=>{const g=PL(1,1),a=g.attributes.uv;for(let i=0;i<4;i++)a.setXY(i,(k%2+a.getX(i))/2,1-((k>>1)+1-a.getY(i))/2);return g},GC=[0,1,2,3].map(cara),
   moneda=(s,x,y,z,r=.036,t=.10)=>{const o={x,z,rx:-PI/2+R(-t,t),ry:R(-t,t),rz:R(0,6.3),e:[r*2,r*2,1]},Y=y+.004+R(0,.006);s.put(GC[3],D,{...o,y:Y,e:[r*2.12,r*2.12,1]});s.put(GC[R()*3|0],D,{...o,y:Y+.009})};
  const pila=(s,x,y,z,n,r=.036)=>{const H=n*.0125,g=new THREE.CylinderGeometry(r,r*1.02,H,10,1,false),q=g.attributes.uv,[X,Y,w,h_]=C.canto,[mx,my,mw]=C.moneda,k=n/16;for(let i=0;i<q.count;i++){const u=q.getX(i),v=q.getY(i);if(i<22)q.setXY(i,(X+2+Math.abs(((u*2+.2)%2)-1)*(w-4))/AW,1-(Y+(1-v*Math.min(1,k))*h_)/AH);else q.setXY(i,(mx+mw/2+(u-.5)*mw*.96)/AW,1-(my+mw/2+(v-.5)*mw*.96)/AH)}s.put(g,M,{x:x+R(-.004,.004),y:y+H/2,z,ry:R(0,6)})};
  const suelo={put:(g,m,o)=>put('piso',g,m,o)},riega=(s,x,z,a,b,n,y=F,r=.034)=>{const fx=R(-.45,.45)*a,fz=R(-.45,.45)*b,gi=R(0,3.1),c=Math.cos(gi),e=Math.sin(gi);for(let i=0;i<n;i++){const t=R(0,6.3),lejos=i%4==3&&y==F,q=lejos?R(1,1.8):R(.05,y==F?1:.85),u=Math.cos(t)*q*1.25,v=Math.sin(t)*q*.75,m=y==F?1:.8;moneda(s,x+fx*m+(u*c-v*e)*a*m,y+(lejos?0:(1-q)*.014),z+fz*m+(u*e+v*c)*b*m,r*R(.88,1.1),lejos?.04:.16)}};
  // fajo de billetes
  const GB=(()=>{const g=new THREE.BoxGeometry(1,1,1),t=g.attributes.uv;for(let i=0;i<24;i++){const f=i>>2,[X,Y,w,H]=C[f==2||f==3?'billete':'fajo'];let u=t.getX(i);if(f<2)u=u*.3;t.setXY(i,(X+1+u*(w-2))/AW,1-(Y+1+(1-t.getY(i))*(H-2))/AH)}return g})();
  const fajo=(s,x,y,z,ry=0,e=1,k=1)=>s.put(GB,A,{x,y:y+.028*e*k,z,ry,e:[.24*e,.056*e*k,.105*e]});
  // saco de tela atado
  const GSC=torno([[0,0],[.11,.0],[.150,.035],[.162,.10],[.150,.17],[.115,.235],[.07,.275],[.036,.297],[.034,.310],[.062,.345],[.082,.375],[.05,.362],[.0,.35]],12,'saco',(u,v,i)=>[u,v]);
  const saco=(s,x,y,z,e=1,ry=0)=>{s.put(GSC,A,{x,y,z,ry,e:[e,e,e*.92]});s.put(aro(.037,.009,'cuerda',10,4),A,{x,y:y+.303*e,z,rx:PI/2,e,...NC})};
  // libros en fila: de x0 a x1
  const GL=Array.from({length:8},(_,k)=>{const g=new THREE.BoxGeometry(1,1,1),t=g.attributes.uv,[X,Y,w,H]=C.lomos,W=w/8;for(let i=0;i<24;i++){const f=i>>2;let u=t.getX(i),v=t.getY(i);if(f==2||f==3){v=.5+v*.02}t.setXY(i,(X+k*W+2+u*(W-4))/AW,1-(Y+2+(1-v)*(H-4))/AH)}return g});
  const libros=(s,x0,x1,y,z,alt=.24)=>{let x=x0;while(x<x1-.03){const w=R(.032,.05),H=alt*R(.80,1);s.put(GL[R()*8|0],A,{x:x+w/2,y:y+H/2,z,e:[w*.96,H,.17],...NC});x+=w}};
  const libroCae=(s,x,y,z,a=.35,alt=.22)=>s.put(GL[R()*8|0],A,{x:x+.05,y:y+alt/2,z,rz:a,e:[.04,alt,.17]});
  // estante de madera; o = lista por repisa (de arriba abajo) de cosas: función(s,y,w)
  const estante=(l,u,w,o,H=1.53,d=.34)=>{const p=enMuro(l,u,F,d/2+.02),s=mueble(l,p);sm(l,u,F+H*.5,w*1.35,H*1.5);for(const e of[-1,1])s.put(caja(.05,H,d,'madera'),A,{x:e*(w/2-.025),y:H/2});s.put(caja(w+.07,.045,d+.05,'madera'),A,{y:H});s.put(uv(PL(w-.08,H),'madera',(a,b)=>[b,a]),fon,{y:H/2,z:-d/2+.01});
   const n=o.length-1;for(let i=1;i<=n;i++){const y=H*(1-i/(n+.25));s.put(caja(w-.09,.035,d-.02,'madera'),A,{y,...NC});}
   o.forEach((f,i)=>f&&f(s,i?H*(1-i/(n+.25))+.018:H+.023,w/2-.09));if(l=='E'||l=='O')sombra(p.x,u,d+.1,w);else sombra(u,p.z,w,d+.1)};
  const fon=PV.clone();fon.color.setRGB(.24,.23,.22);
  const cj=(...L)=>(s,y,w)=>{for(const[t,a,b,c]of L){if(t=='L')libros(s,a*w,b*w,y,0,c||.24);if(t=='P'){let x=a*w;for(let i=0;i<b;i++){pila(s,x,y,R(-.02,.08),c?c[i]:R(4,13)|0);x+=.082}}if(t=='B')for(let i=0;i<c;i++){fajo(s,a*w,y+i*.05,.04,R(-.05,.05),1.05,.88)}if(t=='S')saco(s,a*w,y,0,b);if(t=='K')libroCae(s,a*w,y,0,b);if(t=='O')for(let i=0;i<b;i++)for(let j=0;j<b-i;j++)oro(s,a*w+(j-(b-i-1)/2)*.208,y+i*.0495,.02,R(-.04,.04),.78);if(t=='T')for(let i=0;i<b;i++)s.put(GL[(i*3+1)%8],A,{x:a*w,y:y+.028+i*.055,z:.02,rz:PI/2,ry:R(-.1,.1),e:[.052,.3,.2]})}};
  // mesa auxiliar con cajón
  const mesita=(l,x,z,ry,w,d,H)=>{const s=mueble(l,{x,y:F,z,ry});s.put(caja3(w,.045,d,'madera','mesa','madera'),A,{y:H-.022});s.put(caja(w-.12,.13,d-.1,'madera'),A,{y:H-.11});s.put(caja(w*.40,.09,.02,'madera'),A,{x:-w*.2,y:H-.11,z:d/2-.05});s.put(caja(w*.40,.09,.02,'madera'),A,{x:w*.24,y:H-.11,z:d/2-.05});for(const q of[-.2,.24])s.put(uv(new THREE.TorusGeometry(.04,.007,4,8,PI),'latonB'),M,{x:w*q,y:H-.1,z:d/2-.035,rz:PI,...NC});
   for(const a of[-1,1])for(const b of[-1,1])s.put(caja(.065,H-.05,.065,'madera'),A,{x:a*(w/2-.07),y:(H-.05)/2,z:b*(d/2-.07)});sombra(x,z,ry?d:w,ry?w:d);return{put:(g,m,o)=>s.put(g,m,{...o,y:(o.y||0)+H})}};
  // balanza de latón
  const balanza=(s,x,z,e=1,ry=0)=>{const p=(g,m,o)=>{const c=Math.cos(ry),n=Math.sin(ry),X=(o.x||0)*e,Z=(o.z||0)*e;s.put(g,m,{...o,x:x+X*c+Z*n,z:z-X*n+Z*c,y:(o.y||0)*e,ry:(o.ry||0)+ry,e})};p(torno([[0,.0],[.105,0],[.105,.018],[.08,.035],[.045,.05],[.03,.08],[.016,.10],[.014,.2],[.022,.22],[.014,.24],[.014,.44],[.026,.46],[.0,.52]],12,'latonB',(u,v)=>[u,.3+Math.abs(2*u-1)*.5]),M,{});
   p(cil(.010,.010,.46,6,'latonB'),M,{y:.455,rz:PI/2-.05});p(bola(.026,'latonB',8),M,{y:.455});for(const q of[-1,1]){const y=.455+q*.0115,X=q*.225;p(bola(.014,'latonB',6),M,{x:X,y,...NC});for(let i=0;i<3;i++){const a=i*2.094+.4,g={put:(b,m,o)=>p(b,m,o)};vara(g,[X,y,0],[X+Math.cos(a)*.082,y-.27,Math.sin(a)*.082],.0028,'latonB',M,3)}p(torno([[.0,-.018],[.055,-.012],[.088,.008],[.092,.012],[.06,.0],[0,-.006]],14,'latonB',(u,v)=>[u,.35+.5*v]),M,{x:X,y:y-.278})}};
  // cofre de madera con flejes, abierto y lleno
  const cofre=(l,x,z,ry,w,H,d,y0=F,ab=.70)=>{const s=mueble(l,{x,y:y0,z,ry});s.put(caja3(w,H,d,'cofreL','negro','cofreF'),A,{y:H/2});const m=new THREE.PlaneGeometry(w-.03,d-.03,6,4),p=m.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i)/(w/2),b=p.getY(i)/(d/2);p.setZ(i,.075*Math.max(0,1-a*a*.9)*Math.max(0,1-b*b*.9)+R(-.008,.008))}m.computeVertexNormals();s.put(uv(m,'monton',(u,v)=>[u,v*.72]),M,{y:H-.015,rx:-PI/2,...NC});
   for(let i=0;i<26;i++){const a=R(-.86,.86),b=R(-.8,.8);s.put(GC[R()*3|0],D,{x:a*w/2,y:H+.0+.075*(1-a*a*.9)*(1-b*b*.9),z:b*d/2,rx:-PI/2+R(-.5,.5),ry:R(-.5,.5),rz:R(0,6),e:[.075,.075,1]})}
   for(const e of[-1,1]){s.put(caja(.028,.03,d+.02,'acero'),M,{x:e*(w/2-.005),y:H,...NC});s.put(caja(w+.02,.03,.028,'acero'),M,{y:H,z:e*(d/2-.005),...NC});s.put(aro(.045,.008,'barra',10,4,PI),M,{x:e*(w/2+.012),y:H*.55,rz:PI,ry:PI/2,...NC})}
   // tapa: medio cilindro que gira en la bisagra de atrás
   const n=8,g=new THREE.CylinderGeometry(d/2,d/2,w,n,1,true,0,PI),G=uv(g,'cofreT',(u,v)=>[v,u]);const N=new THREE.Matrix4().makeRotationZ(PI/2);G.applyMatrix4(N);G.applyMatrix4(new THREE.Matrix4().makeRotationX(0));
   const pon=(q,mm,o={})=>{const T=new THREE.Matrix4().makeTranslation(0,H,-d/2).multiply(new THREE.Matrix4().makeRotationX(-ab)).multiply(new THREE.Matrix4().makeTranslation(0,0,d/2));q.applyMatrix4(T);s.put(q,mm,o)};
   // el medio cilindro queda con la panza hacia arriba (y>0)
   const p2=G.attributes.position;let sy=0;for(let i=0;i<p2.count;i++)sy+=p2.getY(i);if(sy<0)G.applyMatrix4(new THREE.Matrix4().makeRotationX(PI));const Gi=alreves(G.clone());{const a=Gi.attributes.uv,[X,Y,W_,H_]=C.madera;for(let i=0;i<a.count;i++){const[x0,y0_,w0,h0]=C.cofreT;a.setXY(i,(X+(a.getX(i)*AW-x0)/w0*W_)/AW,1-(Y+((1-a.getY(i))*AH-y0_)/h0*H_)/AH)}}
   pon(G,A);pon(Gi,A,NC);for(const e of[-1,1]){const q=new THREE.CircleGeometry(d/2,n,0,PI);uv(q,'madera');q.applyMatrix4(new THREE.Matrix4().makeRotationY(e*PI/2));q.translate(e*w/2,0,0);pon(q,A2)}
   for(const f of[-.48,-.17,.17,.48]){const q=uv(new THREE.TorusGeometry(d/2+.006,.013,4,n,PI),'barra');q.applyMatrix4(new THREE.Matrix4().makeRotationY(PI/2));q.translate(f*w,0,0);pon(q,M,NC)}{const q=caja(.05,.10,.018,'aceroO');q.translate(0,-.02,d/2+.014);pon(q,A,NC)}
   if(y0==F)sombra(x,z,ry%PI?d+.1:w+.1,ry%PI?w+.1:d+.1)};
  const A2=A.clone();A2.side=THREE.DoubleSide;
  // puerta de acero con goznes y volante chico. l muro, u centro
  const puerta=(l,u)=>{sm(l,u,.1,1.3,2.6);const s=mueble(l,enMuro(l,u,F)),w=.80,H=1.89;s.put(caja(.07,H+.05,.10,'acero'),M,{x:-w/2,y:H/2,z:.05,...NC});s.put(caja(.07,H+.05,.10,'acero'),M,{x:w/2,y:H/2,z:.05,...NC});s.put(caja(w+.07,.07,.10,'acero'),M,{y:H+.02,z:.05,...NC});s.put(caja3(w-.06,H-.02,.08,'aceroO','aceroO','puerta'),M,{y:H/2,z:.06,...NC});
   for(const y of[1.55,.36]){s.put(caja(.52,.17,.05,'acero'),M,{x:-.22,y,z:.125});for(const x of[-.52,.02]){s.put(caja3(.17,.36,.03,'aceroO','aceroO','bisagra'),M,{x,y,z:x<0?.05:.115,...NC});s.put(cil(.05,.05,.40,12,'barra'),M,{x,y,z:.15});for(const q of[-.1,.1])s.put(aro(.052,.006,'aceroO',12,3),M,{x,y:y+q,z:.15,rx:PI/2,...NC})}}
   s.put(cil(.05,.06,.07,12,'laton'),M,{x:.13,y:.92,z:.13,rx:PI/2});s.put(aro(.105,.013,'latonB',20,5),M,{x:.13,y:.92,z:.18});for(let i=0;i<3;i++)s.put(cil(.009,.009,.34,5,'latonB'),M,{x:.13,y:.92,z:.18,rz:i*PI/3+.3});s.put(cil(.03,.03,.05,8,'laton'),M,{x:.13,y:.92,z:.185,rx:PI/2,...NC})};
  // tres tacos en su soporte
  const tacos=(l,u)=>{const s=mueble(l,enMuro(l,u));s.put(caja(.32,.055,.05,'madera'),A,{y:.64,z:.04});s.put(caja(.36,.04,.13,'madera'),A,{y:-.66,z:.07});for(let i=0;i<3;i++){const x=-.095+i*.09;const g=uv(new THREE.CylinderGeometry(.011,.019,1.46,7),'taco',(a,b,j)=>j<16?[b,1-Math.abs(2*a-1)]:[.97,.5]);s.put(g,A,{x:x+.02,y:.09,z:.085,rx:-.02,rz:-.035,...NC})}sm(l,u,0,.5,1.7)};
  // ================= MURO N =================
  estante('N',-1.72,1.42,[cj(['O',.0,3],['S',.50,.55],['S',.86,.78]),cj(['L',-1,-.55],['K',-.52,.25],['P',-.22,4,[7,4,11,6]],['B',.62,0,5]),cj(['L',-1,.05],['P',.14,2,[5,10]],['L',.38,1]),cj(['B',-.6,0,4],['L',-.1,.9])]);
  {const T=mesita('N',-1.82,-3.68,0,1.62,.62,.61);balanza(T,-1.42+1.82,.02,1,.05);saco(T,-.40,0,.02,.88);saco(T,-.12,0,-.08,.72);for(const[x,z,n]of[[-.62,.16,8],[-.70,.02,13],[.02,.10,9],[.16,.05,7],[-.27,.2,5],[.64,-.14,4]])pila(T,x,0,z,n);riega(T,.25,.17,.5,.1,26,0,.032);riega(T,.62,.0,.12,.16,9,0,.032);
   // debajo: fajos y un saco
   const s=mueble('N',{x:0,y:F,z:0});for(const[x,z,n,a]of[[-2.25,-3.55,5,.1],[-1.95,-3.5,6,-.05],[-1.66,-3.42,7,.06],[-1.40,-3.36,4,-.1],[-1.9,-3.32,3,.2]])for(let i=0;i<n;i++)fajo(s,x+R(-.012,.012),i*.058,z,a+PI/2*(x>-1.5?0:0)+R(-.06,.06),1.12);saco(s,-1.13,0,-3.12,.92,.4);sombra(-1.13,-3.12,.3,.3);sombra(-1.75,-3.4,1,.4)}
  piramide('N',-.62,-3.62,.12,5,3,8,1.05);{const s=mueble('N',{y:F});pila(s,-.62,0,-3.12,9);pila(s,-.54,0,-3.08,6);pila(s,-.50,0,-3.17,11);oro(s,-.10,0,-3.45,.6,1);oro(s,-.02,0,-3.7,-.4,1)}
  estante('N',3.18,.92,[cj(['O',-.1,3],['S',.72,.7]),cj(['P',-.8,1,[8]],['K',-.45,-.3],['L',-.1,.95]),cj(['L',-.95,.2],['P',.4,3,[6,9,5]]),cj(['B',0,0,4])]);
  // la montaña de oro del rincón
  piramide('N',3.12,-3.62,-.45,7,3,11,1.0);piramide('N',3.62,-3.02,-.80,5,3,7,1.0);
  // lámpara de techo enjaulada: solo se ve con la cámara baja; desde arriba (teléfono) tapaba el cuarto como una losa
  const bajo=m=>{const q=m;q.onBeforeCompile=o=>{o.vertexShader=o.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nif(-dot(viewMatrix[1].xyz,viewMatrix[3].xyz)>1.7)gl_Position=vec4(2.,2.,2.,1.);')};q.customProgramCacheKey=()=>'ba_bajo';return q};
  const ML=bajo(M.clone()),VL=bajo(PV.clone());
  {const s_=mueble('N',{x:1.88,y:1.48,z:-2.2,ry:.22,e:1.16}),s={put:(g,m,o)=>s_.put(g,m,{...o,...NC})},L=1.36;const S=new THREE.Shape([[-.19,0],[.19,0],[.17,.06],[.09,.14],[-.09,.14],[-.17,.06]].map(p=>new THREE.Vector2(...p))),g=new THREE.ExtrudeGeometry(S,{depth:L,bevelEnabled:false});g.translate(0,0,-L/2);{const N=bajo(new THREE.MeshBasicMaterial({color:'#000',side:THREE.BackSide}));s.put(g.clone(),N,{ry:PI/2,y:.013,e:[1.05,1.09,1.012]});s.put(new THREE.BoxGeometry(L+.06,.05,.44),N,{y:.02})}s.put(uv(g,'aceroO',(u,v)=>[u*.8+.5,v*2]),ML,{ry:PI/2,y:.02});s.put(caja(L+.04,.03,.42,'acero'),ML,{y:.02});
   const luz=bajo(new THREE.MeshBasicMaterial({color:'#ffeec4',toneMapped:false}));for(const z of[-.07,.07]){const q=new THREE.CylinderGeometry(.026,.026,L*.88,8);s.put(q,luz,{y:-.035,z,rz:PI/2,...NC})}s.put(caja(L*.94,.012,.3,'vidrio'),VL,{y:0,...NC});
   const arc=n=>uv(new THREE.TorusGeometry(.165,.0062,4,10,PI),'latonB');for(let i=0;i<8;i++)s.put(arc(),ML,{x:-L/2+.07+i*(L-.14)/7,rx:0,ry:PI/2,rz:PI,...NC});
   for(const a of[0,.62,-.62,1.35,-1.35])s.put(cil(.0062,.0062,L-.02,5,'latonB'),ML,{y:-Math.cos(a)*.165,z:Math.sin(a)*.165,rz:PI/2,...NC});
   for(const x of[-.45,.45])s.put(cil(.012,.012,.16,5,'barra'),ML,{x,y:.22});
   const GL_=LU.clone();GL_.color.set('#5a4a2c');put('N',GS,bajo(GL_),{x:1.86,y:1.42,z:-2.05,ry:-.657,e:[2.6,1.0,1]})}
  // ================= MURO E =================
  estante('E',-3.3,1.55,[cj(['O',-.1,4]),cj(['L',-.95,-.2],['B',.15,0,4],['B',.7,0,3]),cj(['B',-.65,0,4],['B',-.1,0,3],['L',.25,.95]),cj(['B',-.5,0,3],['P',.1,5])]);
  puerta('E',-.95);tacos('E',-.33);
  piramide('E',3.24,.12,-PI/2+.10,5,3,8,1.08);{const s=mueble('E',{y:F});oro(s,2.86,0,.52,.2,1.05)}
  estante('E',1.38,1.56,[cj(['S',-.86,.80],['P',-.58,2,[10,4]],['T',-.12,3],['S',.6,.7]),cj(['L',-.96,-.30],['K',-.22,.22],['K',.06,-.25],['L',.22,.95]),cj(['B',-.62,0,5],['P',-.2,8,[4,8,4,9,11,8,6,12]]),cj(['L',-.6,.6])]);
  {const T=mesita('E',3.50,1.28,-PI/2,1.66,.56,.60);/* x local = z del mundo */balanza(T,-.50,.02,1,-.25);pila(T,-.62,0,.18,8);pila(T,-.18,0,-.12,10);riega(T,-.62,.12,.16,.12,10,0,.032);riega(T,-.2,.2,.14,.06,5,0,.032);
   T.put(uv(PL(.36,.24),'abierto'),A2,{x:.02,y:.022,z:.12,rx:-PI/2,rz:.15});T.put(caja(.36,.018,.24,'madera'),A,{x:.02,y:.01,z:.12,ry:.15});saco(T,.36,0,-.02,.92);for(const[x,z,n]of[[.24,.12,6],[.30,.2,9],[.52,.14,12],[.62,.05,8]])pila(T,x,0,z,n)}
  cofre('E',2.62,1.32,-PI/2,.70,.40,.46,F,.64);{const s=mueble('E',{y:F});saco(s,2.60,0,.74,1.0,.5);saco(s,2.30,0,1.90,1.05,2.2);sombra(2.60,.74,.32,.32);sombra(2.30,1.90,.34,.34);for(let i=0;i<4;i++)fajo(s,3.35,i*.058,2.35,.1);for(let i=0;i<6;i++)fajo(s,3.38,i*.058,2.55,-.1);saco(s,3.3,0,2.95,1.1);sombra(3.35,2.5,.4,.5)}
  // ================= PRIMER PLANO (en 'centro') =================
  // mesa de los billetes, cofre encima
  {const X0=-2.62,X1=-1.58,Z0=-.80,Z1=1.02,y=-.14,s=mueble('centro',{x:(X0+X1)/2,y:0,z:(Z0+Z1)/2}),w=X1-X0,d=Z1-Z0;const g=caja3(d,.055,w,'madera','mesa','madera');s.put(g,A,{y:y-.0275,ry:PI/2});s.put(caja(w-.12,.13,d-.14,'madera'),A,{y:y-.115});for(const a of[-1,1])for(const b of[-1,1])s.put(caja(.09,.68,.09,'madera'),A,{x:a*(w/2-.08),y:y-.055-.33,z:b*(d/2-.08)});sombra((X0+X1)/2,(Z0+Z1)/2,w,d);
   cofre('centro',-1.93,-.58,PI/2-.36,.50,.27,.36,y,.66);
   const t=mueble('centro',{y});saco(t,-2.02,0,-.08,.66,1);
   // bandejas
   const band=(x,z,ry,w,d,c,m)=>{const q=mueble('centro',{x,y,z,ry});q.put(caja(w,.012,d,c),m,{y:.008,...NC});for(const e of[-1,1]){q.put(caja(w,.05,.016,c),m,{y:.025,z:e*d/2});q.put(caja(.016,.05,d,c),m,{y:.025,x:e*w/2})}q.put(uv(PL(w-.02,d-.02),'monton',(u,v)=>[u*.55+(m==A?.3:0),v*.42]),M,{y:.028,rx:-PI/2,...NC});for(let i=0;i<11;i++)q.put(GC[R()*3|0],D,{x:R(-.4,.4)*w,y:.037+R(0,.012),z:R(-.36,.36)*d,rx:-PI/2+R(-.3,.3),ry:R(-.3,.3),rz:R(0,6),e:[.066,.066,1]})};
   band(-1.73,-.05,.42,.26,.17,'aceroO',M);band(-1.71,.24,.42,.24,.18,'madera',A);
   for(const[x,z,a]of[[-1.70,-.46],[-1.65,-.40],[-1.72,-.36],[-1.79,-.32],[-1.66,-.30],[-1.77,-.40],[-1.84,-.22],[-1.76,-.25],[-1.64,.11],[-1.64,.42],[-1.70,.50],[-1.66,.53]])moneda(t,x,0,z,.034);
   fajo(t,-1.92,0,.10,-.35,.84);fajo(t,-1.91,.047,.10,-.42,.82);fajo(t,-2.05,0,.17,.1,.8);for(const[i,a,x]of[[0,.42,-1.96],[1,.38,-1.95],[2,.47,-1.98]])fajo(t,x,i*.050,.33,a,.88);fajo(t,-1.86,0,.55,.18,.92);fajo(t,-1.86,.052,.55,.24,.90);fajo(t,-2.2,0,.66,.5,1);for(let i=0;i<4;i++)fajo(t,-2.4,i*.058,.3,PI/2+R(-.1,.1),1);for(let i=0;i<5;i++)fajo(t,-2.38,i*.058,.75,PI/2+R(-.1,.1),1);pila(t,-2.05,0,.88,9);pila(t,-1.96,0,.86,12);pila(t,-2.02,0,.79,6)}
  // fajos caídos junto a la mesa
  {const s=mueble('centro',{y:F});for(const[x,z,a,n]of[[-1.40,-1.12,.2,2],[-1.36,-.92,-.15,2],[-1.41,-.70,.7,2]]){for(let i=0;i<n;i++)fajo(s,x,i*.054,z,a+i*.12,.95);sombra(x,z,.2,.14)}}
  // lingotes grandes sobre su tarima (abajo a la derecha del cuadro)
  // va bajito y corrido a la derecha: en el teléfono queda fuera de la pantalla y en el cuadro sigue en su esquina
  {const x=1.44,z=2.0,y=-.66,s=mueble('centro',{x,y,z}),w=.80,d=.66;s.put(caja3(w,.045,d,'madera','mesa','madera'),A,{y:-.022});for(const b of[-1,0,1])s.put(caja(.09,.125,d-.04,'madera'),A,{x:b*(w/2-.08),y:-.107});sombra(x,z,w,d);
   const L=(X,Y,Z,a,rx=0)=>s.put(LG[R()*2|0],M,{x:X,y:Y,z:Z,ry:a,rx,e:[.40,.10,.20]});L(-.25,0,-.10,1.45);L(-.02,0,-.12,1.62);L(.23,0,-.08,1.5);L(-.20,0,.24,.1);L(.22,0,.24,-.12);L(-.12,.10,-.10,1.05);L(.13,.10,-.06,1.95);L(.05,.10,.20,.15);L(.0,.20,-.02,.6)}
  // ================= MURO O (detrás de la cámara del cuadro) =================
  puerta('O',.18);estante('O',-2.35,1.5,[cj(['O',-.4,3],['S',.3,.9],['S',.65,.75]),cj(['L',-.95,.1],['P',.25,6]),cj(['B',-.6,0,5],['B',-.1,0,4],['L',.25,.95]),cj(['L',-.9,-.1],['B',.5,0,3])]);
  estante('O',2.55,1.5,[cj(['T',-.55,3],['O',.35,4]),cj(['P',-.9,5],['L',-.1,.95]),cj(['L',-.95,-.2],['B',.2,0,5],['B',.7,0,4]),cj(['B',-.4,0,4],['L',.1,.9])]);
  {const s=mueble('O',{y:F});saco(s,-2.0,0,1.75,1.05);saco(s,-1.92,0,2.08,.9,1);sombra(-2,1.8,.35,.35);sombra(-1.92,2.08,.3,.3)}cofre('O',-1.84,2.75,PI/2,.66,.38,.44);
  piramide('O',-2.05,-2.0,PI/2,4,2,7,1);
  // ================= MURO S =================
  {// armario de cajas de seguridad
   sm('S',.49,.0,2.4,2.4);const s=mueble('S',enMuro('S',.49,F)),w=1.62,H=1.86,d=.30;s.put(caja3(w,H,d,'aceroO','aceroO','cajas'),A,{y:H/2,z:d/2});for(const e of[-1,1])s.put(viga(H+.04,.11,.05),M,{x:e*(w/2),y:H/2,z:d+.005,rz:PI/2});s.put(viga(w+.1,.10,.06),M,{y:H,z:d+.005});s.put(viga(w+.1,.10,.06),M,{y:.05,z:d+.005});sombra(.49,ZS-.15,w,.4)}
  estante('S',-1.72,1.42,[cj(['O',-.3,4],['S',.65,.95]),cj(['L',-.95,.2],['P',.35,5]),cj(['P',-.9,5],['B',.1,0,5],['B',.65,0,4]),cj(['L',-.8,.8])]);
  estante('S',2.78,1.5,[cj(['S',-.6,1],['O',.2,3],['P',.7,2]),cj(['B',-.65,0,5],['L',-.3,.95]),cj(['L',-.95,.1],['P',.2,6]),cj(['B',0,0,4],['L',.3,.9])]);
  piramide('S',2.95,2.98,PI-.1,5,2,7,1);piramide('S',-.62,3.12,PI,4,2,6,1);{const s=mueble('S',{y:F});saco(s,-1.35,0,3.0,1.05);saco(s,-1.05,0,3.06,.85,2);sombra(-1.35,3,.35,.35);for(const[x,n]of[[-1.95,6],[-1.68,4]])for(let i=0;i<n;i++)fajo(s,x,i*.058,3.05,R(-.08,.08),1.1);sombra(-1.8,3.05,.6,.3);for(const[x,z,n]of[[2.1,3.0,9],[2.02,2.94,5],[2.12,2.9,12]])pila(s,x,0,z,n)}
  // ================= MONEDAS EN EL PISO =================
  for(const a of[[-.95,-3.0,.32,.16,18],[-.45,-2.92,.2,.1,7],[-1.05,-2.62,.12,.1,4],[2.25,1.12,.22,.2,16],[2.1,1.55,.2,.22,15],[2.42,1.0,.1,.1,6],[2.0,.95,.12,.1,3],[2.62,-.42,.22,.12,16],[2.45,.22,.1,.16,6],[.72,1.80,.18,.08,9],[-1.36,.05,.10,.26,14],[-1.42,.3,.08,.1,7],[-1.25,-.25,.06,.1,3],[2.55,-2.6,.3,.2,12],[1.3,-3.2,.3,.2,6],[-1.6,2.5,.2,.4,14],[-.9,2.75,.3,.15,9],[2.2,2.7,.3,.2,12],[.1,3.05,.5,.1,7],[-1.6,-1.9,.12,.4,10],[1.25,1.15,.06,.2,3],[-1.2,1.5,.1,.3,5],[1.35,-2.1,.15,.3,5]])riega(suelo,a[0],a[1],a[2],a[3],Math.round(a[4]*(a[2]>.15?1.6:1.2)));
  // ================= LA BANQUERA: junto a la banda larga derecha, como en el cuadro =================
  h.jefe('ba_jefe',1.88,-.52,2.07,F-.006);
 }};
