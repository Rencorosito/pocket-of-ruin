// CUARTO DEL RELOJERO — igual a cuartos/ref_relojero.jpg
// El cuadro mira desde la esquina S-E: su muro IZQUIERDO (reloj gigante) es O (x=-2.95) y su muro DERECHO (puerta de hierro) es N (z=-3.75).
// E y S no salen en el cuadro: se visten con los mismos objetos. Todo el color y la luz vienen pintados en las texturas (materiales sin tono extra).
// Texturas: cuartos/relojero_*.py (camara, muros, piso, piso_final, recorte, jefe, atlas). rj_atlas trae puerta, relojes, esferas, maderas y metales; C dice dónde está cada cosa (px).
CUARTOS.relojero={
 tex:['rj_muro_o','rj_muro_n','rj_piso','rj_atlas','rj_jefe'],
 fondo:'#070705',niebla:.012,linea:.009,
 puntos:[{p:[-2.2,1.15,-2.5],c:'#ffc978',i:1.5,d:6},{p:[1.7,1.3,-2.3],c:'#ffb45e',i:1.3,d:6}],
 foto:{p:[3.108,2.635,3.604],t:[.4516,.6618,.6295],fov:40.73},
 arma(h){
  const{THREE,sombra,tx,PISO:F}=h,PI=Math.PI,XO=-2.95,XE=3.1,ZN=-3.75,ZS=3.75,YT=2.35;
  const C={puerta:[3,3,380,640],altoO:[390,3,230,812],altoN:[628,3,200,746],mantel:[3,652,190,360],pared:[834,3,190,410],hexa:[834,422,180,318],bolsillo:[834,750,130,130],esfera:[200,652,170,170],esfera2:[200,830,150,150],madera:[378,824,200,198],caoba:[586,824,200,198],bronce:[3,1030,120,120],oxido:[129,1030,120,120],laton:[255,1030,120,120],hierro:[381,1030,120,120],acero:[3,1156,120,120],cuero:[129,1156,120,120],cobre:[510,1090,380,64],vidrio:[900,1090,96,96],rojo:[510,1170,40,40],negro:[556,1170,40,40],goma:[602,1170,40,40],luz:[648,1170,40,40],fuego:[694,1170,40,40],crema:[740,1170,40,40],verde:[786,1170,40,40],cuerda:[832,1170,40,40],banco:[3,1402,1018,256],lenteja:[792,890,120,120],pilar:[3,1290,640,100],barra:[660,1290,120,64]},AW=1024,AH=1664;
  // lo que está en los muros no echa sombra sobre el piso (la luz del juego viene de arriba y la mancharía): su sombra va pintada
  const quita=(l,o)=>l=='piso'?o:{sombra:false,...o},put=(l,g,m,o={})=>h.put(l,g,m,quita(l,o)),mueble=(l,o)=>{const s=h.mueble(l,o);return{put:(g,m,q={})=>s.put(g,m,quita(l,q))}};
  // resplandor: dos capas, la grande y tenue y la del centro; k = fuerza
  const brillo=(l,x,y,z,col,t,k,v=.08)=>{const c=new THREE.Color(col);h.brillo(l,x,y,z,c.clone().multiplyScalar(k),t,v);h.brillo(l,x,y,z,c.clone().multiplyScalar(k*.9),t*.42,v)};
  // ---- materiales: 1 opaco para casi todo, 1 de metal, paredes y piso con la luz ya pintada
  const at=tx('rj_atlas'),A=new THREE.MeshLambertMaterial({map:at,emissiveMap:at,emissive:'#fff',emissiveIntensity:.72,toneMapped:false}),M=new THREE.MeshStandardMaterial({map:at,emissiveMap:at,emissive:'#fff',emissiveIntensity:.5,metalness:.35,roughness:.55,envMapIntensity:.55,toneMapped:false});
  A.color.setScalar(.30);M.color.setScalar(.42);
  const B=(n,k=1)=>{const m=new THREE.MeshBasicMaterial({map:tx(n),toneMapped:false});m.color.setScalar(k);return m},PO=B('rj_muro_o'),PN=B('rj_muro_n'),PP=B('rj_piso'),PV=B('rj_atlas',1.25);
  const met=new Set(['bronce','oxido','laton','hierro','acero','cobre']),mt=c=>met.has(c)?M:A;
  // sombra suave pintada en el muro detrás de cada cosa colgada (u = z en O/E, x en N/S)
  const GS=new THREE.PlaneGeometry(1,1),SS=new THREE.MeshBasicMaterial({map:h.T3.redo,transparent:true,opacity:.62,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2});
  const sm=(l,u,y,w,H)=>{const W={O:[XO+.012,u,PI/2],E:[XE-.012,u,-PI/2],N:[u,ZN+.012,0],S:[u,ZS-.012,PI]}[l];put(l,GS,SS,{x:W[0],y,z:W[1],ry:W[2],e:[w,H,1]})};
  // ---- ayudas de geometría: todas llevan el UV a su casilla del atlas
  const uv=(g,c,f)=>{const[x,y,w,H]=C[c],a=g.attributes.uv;for(let i=0;i<a.count;i++){let u=a.getX(i),v=a.getY(i);if(f)[u,v]=f(u,v,i);u=Math.min(1,Math.max(0,u));v=Math.min(1,Math.max(0,v));a.setXY(i,(x+1+u*(w-2))/AW,1-(y+1+(1-v)*(H-2))/AH)}return g};
  // caja con la veta siempre a lo largo
  const caja=(w,H,d,c,giro=1)=>{const g=new THREE.BoxGeometry(w,H,d),D=[[d,H],[d,H],[w,d],[w,d],[w,H],[w,H]];return uv(g,c,(u,v,i)=>{const q=D[i>>2];return giro&&q[0]>q[1]?[v*Math.min(1,q[1]*2.5+.2),u]:[u*Math.min(1,q[0]*2.5+.2),v]})};
  const cil=(a,b,H,n,c,ab)=>{const g=new THREE.CylinderGeometry(a,b,H,n,1,!!ab);if(c!='laton'&&c!='bronce')return uv(g,c);
   // latón: el costado toma la barra con brillo y las tapas el disco
   const q=g.attributes.uv,lado=(n+1)*2,o=q.array.slice();uv(g,c);const B0=C.barra;for(let i=0;i<lado;i++)q.setXY(i,(B0[0]+2+o[i*2+1]*(B0[2]-4))/AW,1-(B0[1]+2+Math.abs(2*o[i*2]-1)*(B0[3]-4))/AH);return g};
  const bola=(r,c,n=10)=>uv(new THREE.SphereGeometry(r,n,n*.7|0),c);
  const aro=(r,t,c,n=20,m=5,arc=PI*2)=>uv(new THREE.TorusGeometry(r,t,m,n,arc),c);
  const torno=(p,n,c)=>uv(new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),n),c);
  const disco=(r,c,n=28)=>uv(new THREE.CircleGeometry(r,n),c);
  // quita la tapa de atrás (siempre contra el muro o el piso)
  const sinEspalda=g=>{const n=g.attributes.normal,ok=[];for(let i=0;i<n.count;i+=3)if(n.getZ(i)>-.9)ok.push(i,i+1,i+2);const q=new THREE.BufferGeometry();for(const k of['position','normal','uv']){const a=g.attributes[k],w=a.itemSize,d=new Float32Array(ok.length*w);ok.forEach((i,j)=>{for(let e=0;e<w;e++)d[j*w+e]=a.array[i*w+e]});q.setAttribute(k,new THREE.BufferAttribute(d,w))}return q};
  // engranaje: r radio, n dientes, e grueso, k rayos, bu buje
  const engC={},eng=(r,n,e,c='oxido',k=5,ani=.7)=>{if(r<.31)n=Math.max(8,Math.round(n*.62));/* menos dientes en los chicos: ahorra triángulos */const id=[r,n,e,c,k,ani].join();if(engC[id])return engC[id];const s=new THREE.Shape(),P2=PI*2,d=Math.min(.16,5/n*.5);
   for(let i=0;i<n;i++)for(const[u,q]of[[0,1-d],[.2,1],[.52,1],[.72,1-d]]){const a=(i+u)/n*P2,x=Math.cos(a)*r*q,y=Math.sin(a)*r*q;i||u?s.lineTo(x,y):s.moveTo(x,y)}s.closePath();
   const R1=r*(1-d)*ani*1.12,R0=r*.24,w=.075*r;for(let i=0;i<k;i++){const a0=i/k*P2,a1=(i+1)/k*P2,o=w/R1,p=w/R0,b=[];for(let j=0;j<=2;j++){const a=a0+o+(a1-a0-2*o)*j/2;b.push([R1*Math.cos(a),R1*Math.sin(a)])}for(let j=1;j>=0;j--){const a=a0+p+(a1-a0-2*p)*j;b.push([R0*Math.cos(a),R0*Math.sin(a)])}const H=new THREE.Path();b.reverse().forEach(([x,y],j)=>j?H.lineTo(x,y):H.moveTo(x,y));H.closePath();s.holes.push(H)}
   const g=new THREE.ExtrudeGeometry(s,{depth:e,bevelEnabled:false}),g2=sinEspalda(g),p=g2.attributes.position;return engC[id]=uv(g2,c,(u,v,i)=>[.5+p.getX(i)/r*.5,.5+p.getY(i)/r*.5])};
  // recorte: silueta (px del atlas) de un reloj, con grueso; frente con la foto, cantos de madera. Origen abajo al centro; an = ancho en metros de la casilla
  const recorte=(c,pts,an,fondo,canto='caoba')=>{const[X,Y,W,H]=C[c],k=an/W,s=new THREE.Shape(pts.map(([x,y])=>new THREE.Vector2((x-X-W/2)*k,(Y+H-y)*k))),g=new THREE.ExtrudeGeometry(s,{depth:fondo,bevelEnabled:false}),p=g.attributes.position,n=g.attributes.normal;g.translate(0,0,-fondo);const a=g.attributes.uv,q=C[canto];for(let i=0;i<a.count;i++){if(Math.abs(n.getZ(i))>.5)a.setXY(i,(p.getX(i)/k+W/2+X)/AW,1-(Y+H-p.getY(i)/k)/AH);else a.setXY(i,(q[0]+4+(-p.getZ(i)/fondo)*(q[2]-8))/AW,1-(q[1]+4+Math.min(1,p.getY(i)/2.3)*(q[3]-8))/AH)}return g};
  // pedazo de casilla (px del atlas) sobre una caja: relieve de la puerta
  const placa=(x0,y0,x1,y1,k,d)=>{const g=caja((x1-x0)*k,(y1-y0)*k,d,'hierro'),a=g.attributes.uv;for(let i=16;i<20;i++){const u=(i-16)%2,v=i<18?0:1;a.setXY(i,(u?x1:x0)/AW,1-(v?y1:y0)/AH)}return g};
  // tubo de cobre por puntos, con codos redondos y abrazaderas
  const cobre=(u,v)=>[v,1-Math.abs(2*u-1)];
  const tubo=(l,P,r,c='cobre',n=7)=>{const V=P.map(p=>new THREE.Vector3(...p)),Y=new THREE.Vector3(0,1,0),tramo=(a,b,R,ab)=>{const d=b.clone().sub(a),L=d.length(),g=uv(new THREE.CylinderGeometry(R,R,L,n,1,!ab),c,c=='cobre'?cobre:0);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(Y,d.normalize()));const m=a.clone().add(b).multiplyScalar(.5);put(l,g,mt(c),{x:m.x,y:m.y,z:m.z,contorno:R>.045||!!ab})},co=r*2.1;let a=V[0];
   for(let i=1;i<V.length;i++){const b=V[i],d=b.clone().sub(V[i-1]).normalize();if(i==V.length-1){tramo(a,b,r);break}const e=V[i+1].clone().sub(b).normalize(),p=b.clone().addScaledVector(d,-co),q=b.clone().addScaledVector(e,co);tramo(a,p,r);const g=uv(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(p,b,q),4,r*1.04,n),c,(u,v)=>[u*.12+.3,1-Math.abs(2*v-1)]);put(l,g,mt(c),{});tramo(p.clone().addScaledVector(d,-r*.5),p,r*1.28,1);tramo(q,q.clone().addScaledVector(e,r*.5),r*1.28,1);a=q}};
  const abraza=(l,x,y,z,r,eje)=>put(l,uv(new THREE.CylinderGeometry(r*1.32,r*1.32,r*.7,10),'cobre',cobre),M,{x,y,z,rz:eje=='x'?PI/2:0,rx:eje=='z'?PI/2:0});
  // cadena: eslabones a lo largo de una curva que cuelga `cae` metros
  const esl=uv(new THREE.TorusGeometry(.5,.17,3,6),'cuerda');
  const cadena=(l,a,b,cae=0,t=.075,c)=>{const va=new THREE.Vector3(...a),vb=new THREE.Vector3(...b),pt=u=>va.clone().lerp(vb,u).add(new THREE.Vector3(0,-cae*4*u*(1-u),0));let L=0,p=pt(0);for(let i=1;i<=24;i++){const q=pt(i/24);L+=q.distanceTo(p);p=q}const n=Math.max(2,Math.round(L/(t*.95))),Q=new THREE.Quaternion(),E=new THREE.Euler();
   for(let i=0;i<n;i++){const u=(i+.5)/n,q=pt(u),d=pt(u+.01).sub(pt(u-.01)).normalize();Q.setFromUnitVectors(new THREE.Vector3(0,1,0),d).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),i%2?1.35:-.2));E.setFromQuaternion(Q);put(l,esl,M,{x:q.x,y:q.y,z:q.z,rx:E.x,ry:E.y,rz:E.z,e:[t*.68,t*1.3,t*.68],contorno:false,sombra:false})}};
  // resorte: hélice acostada o parada
  const resorte=(r,L,v,t=.007)=>{class K extends THREE.Curve{getPoint(u,o=new THREE.Vector3()){const a=u*v*PI*2;return o.set(Math.cos(a)*r,u*L-L/2,Math.sin(a)*r)}}return uv(new THREE.TubeGeometry(new K(),v*6,t,3),'acero')};
  // ---- cáscara: piso, sombra de la mesa, muros, zócalo oscuro
  const PL=(w,H)=>new THREE.PlaneGeometry(w,H),cx=(XO+XE)/2,wx=XE-XO,wz=ZS-ZN,hy=(F+YT)/2,HH=YT-F,esp=g=>{const a=g.attributes.uv;for(let i=0;i<a.count;i++)a.setX(i,1-a.getX(i));return g};
  put('piso',PL(wx,wz),PP,{x:cx,y:F,rx:-PI/2});
  put('piso',PL(wx,wz),new THREE.ShadowMaterial({opacity:.55,color:'#050504'}),{x:cx,y:F+.004,rx:-PI/2});
  // fuera del cuarto el piso sigue en espejo y se apaga hasta el color del fondo: sin esquinas negras al girar
  {const m=1.7,k=64,w=(wx+2*m)*k|0,H=(wz+2*m)*k|0,I=h.IMG.rj_piso,fo='7,7,5',T=h.cvs(w,H,g=>{const a=wx*k,b=wz*k,e=m*k;for(const i of[-1,0,1])for(const j of[-1,0,1]){g.save();g.translate(e+a*(i+.5),e+b*(j+.5));g.scale(i?-1:1,j?-1:1);g.drawImage(I,-a/2-.5,-b/2-.5,a+1,b+1);g.restore()}
    for(const[x0,y0,x1,y1]of[[e,0,0,0],[w-e,0,w,0],[0,e,0,0],[0,H-e,0,H]]){const q=g.createLinearGradient(x0,y0,x1,y1);[[0,0],[.12,.25],[.45,.72],[.95,1]].forEach(([t,o])=>q.addColorStop(t,`rgba(${fo},${o})`));g.fillStyle=q;g.fillRect(0,0,w,H)}});
   put('piso',PL(wx+2*m,wz+2*m),new THREE.MeshBasicMaterial({map:T,toneMapped:false}),{x:cx,y:F-.02,rx:-PI/2})}
  // arriba de las vigas el muro sigue y se pierde en lo oscuro, con cadenas y vigas en penumbra
  {const I=h.IMG.rj_muro_n,w=1024,H=200,T=h.cvs(w,H,g=>{g.save();g.translate(0,H);g.scale(1,-1);g.drawImage(I,0,0,I.width,I.height*.36,0,0,w,H);g.restore();
     g.lineWidth=2.5;for(const x of[70,190,335,480,610,745,900,965]){for(let y=0;y<H;y+=11){g.strokeStyle=y%22?'#4a3a2a':'#5c4833';g.beginPath();g.ellipse(x,y+5,y%22?1.5:3.6,6.5,0,0,7);g.stroke()}}
     for(const x of[130,400,690,840]){g.fillStyle='#22170e';g.fillRect(x,0,30,H);g.fillStyle='#3a2818';g.fillRect(x+3,0,20,H)}
     const q=g.createLinearGradient(0,H,0,0);[[0,.12],[.3,.5],[.7,.88],[.97,1]].forEach(([t,o])=>q.addColorStop(t,`rgba(7,7,5,${o})`));g.fillStyle=q;g.fillRect(0,0,w,H)}),
    m=(T.wrapT=1001,new THREE.MeshBasicMaterial({map:T,toneMapped:false})),a=1.15,y=YT+a/2;put('O',PL(wz,a),m,{x:XO,y,ry:PI/2});put('E',PL(wz,a),m,{x:XE,y,ry:-PI/2});put('N',PL(wx,a),m,{x:cx,y,z:ZN});put('S',PL(wx,a),m,{x:cx,y,z:ZS,ry:PI})}
  put('O',PL(wz,HH),PO,{x:XO,y:hy,ry:PI/2});put('E',esp(PL(wz,HH)),PO,{x:XE,y:hy,ry:-PI/2});
  put('N',PL(wx,HH),PN,{x:cx,y:hy,z:ZN});put('S',esp(PL(wx,HH)),PN,{x:cx,y:hy,z:ZS,ry:PI});
  // vigas pegadas al techo, a lo largo de cada muro
  put('O',caja(.2,.18,wz,'madera'),A,{x:XO+.12,y:YT-.1});put('E',caja(.2,.18,wz,'madera'),A,{x:XE-.12,y:YT-.1});put('N',caja(wx,.18,.2,'madera'),A,{x:cx,y:YT-.1,z:ZN+.12});put('S',caja(wx,.18,.2,'madera'),A,{x:cx,y:YT-.1,z:ZS-.12});
  // pilares de piedra con su puntal de madera inclinado
  const pilar=(l,x,z,an,ry)=>{const s=mueble(l,{x,z,y:F,ry}),g=new THREE.BoxGeometry(an,HH-.1,.18);uv(g,'pilar',(u,v,i)=>[v,i>>2>3?u:u*.4]);s.put(g,A,{y:HH/2-.05,z:.07});s.put(caja(.15,.95,.15,'madera'),A,{y:2.70,z:.42,rx:.72});s.put(caja(.17,.17,.92,'madera'),A,{y:HH-.11,z:.46})/* ménsula: el puntal ya no queda en el aire */;sombra(x,z,ry?.3:an,ry?an:.3)};
  pilar('O',XO,.84,.40,PI/2);pilar('O',XO,-2.02,.56,PI/2);pilar('E',XE,2.1,.46,-PI/2);pilar('S',-.2,ZS,.46,PI);
  // ---- piezas repetibles
  const PTa=[[397,80],[425,73],[443,50],[455,30],[478,14],[486,18],[488,40],[497,10],[506,40],[508,14],[530,18],[552,45],[570,75],[612,88],[612,98],[597,118],[597,262],[606,270],[606,290],[402,290],[402,268],[417,262],[412,120],[397,92]],PTb=[[417,288],[585,288],[588,606],[414,606]],PTc=[[414,596],[592,596],[608,628],[608,765],[620,775],[620,812],[588,812],[575,797],[440,797],[425,812],[392,812],[392,768],[405,760],[402,632]];
  const PNa=[[632,78],[660,62],[685,26],[712,13],[735,18],[760,50],[775,72],[812,80],[812,232],[822,238],[822,256],[634,262],[634,246],[648,240],[648,92]],PNb=[[652,258],[812,256],[812,562],[655,562]],PNc=[[640,558],[820,558],[826,590],[826,735],[790,745],[775,738],[670,738],[655,747],[632,747],[636,590]];
  // relojes de pie: caperuza, caja y base con distinto fondo
  const relojAlto=(l,t,x,z,ry,an)=>{sm(l,ry&&ry!=PI?z:x,F+1.05,an*1.7,2.7);const s=mueble(l,{x,y:F,z,ry}),a=t=='altoO'?[PTa,PTb,PTc]:[PNa,PNb,PNc];s.put(recorte(t,a[0],an,.30),A,{z:.02});s.put(recorte(t,a[1],an,.25),A,{z:-.02});s.put(recorte(t,a[2],an,.33),A,{z:.04});
   const k=an/C[t][2],Y=y=>(C[t][1]+C[t][3]-y)*k,w=an*.86;for(const y of t=='altoO'?[279,617]:[248,574])s.put(caja(w,.045,.36,'caoba'),A,{y:Y(y),z:-.11});
   for(const e of[-1,1])s.put(cil(.017,.017,(t=='altoO'?135:140)*k,7,'caoba'),A,{x:e*an*.37,y:Y(t=='altoO'?190:165),z:.03});
   s.put(caja(w*.92,.03,.30,'caoba'),A,{y:Y(t=='altoO'?96:88),z:-.14});sombra(x,z,ry?.45:an*1.1,ry?an*1.1:.45)};
  const PM=[[5,705],[45,690],[70,655],[125,655],[150,688],[193,705],[193,718],[182,722],[186,960],[193,968],[193,1000],[12,1000],[6,985],[14,965],[12,720],[5,716]];
  const mantel=(l,x,y,z,ry,an)=>{const s=mueble(l,{x,y,z,ry});s.put(recorte('mantel',PM,an,.22),A);s.put(caja(an,.03,.27,'caoba'),A,{y:.012,z:-.1});s.put(caja(an*1.02,.03,.27,'caoba'),A,{y:an*1.54,z:-.1})};
  const PW=[[836,62],[868,42],[900,7],[925,14],[950,7],[985,42],[1020,58],[1020,72],[1008,84],[1008,372],[1020,376],[1020,392],[990,411],[870,411],[846,392],[846,376],[854,370],[854,84],[838,74]];
  const pared=(l,x,y,z,ry,an=.45)=>{sm(l,l=='E'?z:x,y+an,an*2,an*3.1);const s=mueble(l,{x,y,z,ry});s.put(recorte('pared',PW,an,.16),A,{z:.18});s.put(caja(an*.98,.035,.17,'caoba'),A,{y:an*1.85,z:.085});s.put(caja(an*.96,.03,.17,'caoba'),A,{y:an*.13,z:.085})};
  const PH=[[880,429],[962,433],[1005,480],[1005,548],[976,585],[976,690],[922,736],[871,692],[871,588],[846,548],[846,472]];
  const hexa=(l,x,y,z,ry,an=.43)=>{if(l=='E')sm(l,z,y+an*.85,an*1.9,an*2.6);const s=mueble(l,{x,y,z,ry});s.put(recorte('hexa',PH,an,.12),A,{z:.13})};
  // reloj de bolsillo colgado de su cadena
  const bolsillo=(l,x,y,z,ry,r=.1)=>{sm(l,l=='E'||l=='O'?z:x,y-.03,r*3.2,r*3.4);const s=mueble(l,{x,y,z,ry});s.put(cil(r,r,.04,14,'bronce'),M,{rx:PI/2,z:.03});s.put(disco(r*.93,'bolsillo',14),A,{z:.052});s.put(aro(r,.011,'laton',14,3),M,{z:.045,contorno:false});s.put(cil(.014,.014,.04,6,'laton'),M,{y:r+.018,z:.03});s.put(aro(.032,.007,'laton',10,4),M,{y:r+.06,z:.03,contorno:false});const n=Math.sin(ry)*.03,m=Math.cos(ry)*.03;cadena(l,[x+n,y+r+.08,z+m],[x+n,YT-.15,z+m],0,.088)};
  const LN={O:[1,0],E:[-1,0],N:[0,1],S:[0,-1]};
  // farol de aceite encendido (origen en la base)
  const farol=(l,x,y,z,e=1,ry=0,luz=1)=>{const s=mueble(l,{x,y,z,ry,e});s.put(torno([[0,0],[.1,0],[.104,.012],[.098,.03],[.078,.04],[.078,.07],[.05,.082]],14,'bronce'),M);s.put(cil(.018,.018,.03,8,'laton'),M,{y:.055,z:.085,rx:PI/2,contorno:false});
   s.put(torno([[.044,.08],[.06,.11],[.066,.15],[.06,.195],[.044,.23]],14,'vidrio'),PV,{contorno:false,sombra:false});
   s.put(torno([[.05,.225],[.054,.235],[.05,.25],[.038,.256],[.04,.285],[.05,.29],[.044,.31],[.02,.325],[0,.327]],12,'bronce'),M);
   for(const q of[-1,1])s.put(uv(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[.075*q,.05,0],[.1*q,.085,0],[.098*q,.2,0],[.045*q,.275,0]].map(v=>new THREE.Vector3(...v))),7,.009,5),'bronce'),M);
   // guarda de alambre: un aro fino y cuatro varillas
   s.put(aro(.071,.0035,'bronce',12,3),M,{y:.155,rx:PI/2,contorno:false});for(let i=0;i<4;i++)s.put(caja(.006,.17,.006,'bronce'),M,{x:Math.cos(i*PI/2+.785)*.07,z:Math.sin(i*PI/2+.785)*.07,y:.15,contorno:false});
   s.put(aro(.085,.005,'hierro',12,4,PI),M,{y:.29,contorno:false,e:[1,1.35,1]});if(luz){const n=LN[l];brillo(l,x+n[0]*.10*e,y+.15*e,z+n[1]*.10*e,'#ffcb80',1.5*e,.45,.10);h.brillo(l,x+n[0]*.065*e,y+.145*e,z+n[1]*.065*e,new THREE.Color('#fff0c8'),.17*e,.14)}};
  // brazo de hierro que sale del pilar y sostiene el farol
  const gancho=(l,x,y,z)=>{const n=LN[l],s=mueble(l,{x,y,z,ry:Math.atan2(n[0],n[1])});s.put(caja(.03,.03,.3,'oxido'),M,{z:-.12});s.put(caja(.03,.03,.2,'oxido'),M,{z:-.13,y:-.07,rx:-.75,contorno:false});s.put(caja(.07,.24,.03,'oxido'),M,{z:-.175,y:-.04})};
  // péndulo suelto: varilla y lenteja
  const pendulo=(s,L,r)=>{s.put(caja(.03,L,.012,'bronce'),M,{y:L/2});for(const q of[.45,.8])s.put(caja(.085,.012,.02,'laton'),M,{y:L*q});for(const e of[-1,1])s.put(caja(.008,L*.36,.008,'laton'),M,{x:e*.035,y:L*.62,contorno:false});{const g=new THREE.SphereGeometry(r,16,6),p=g.attributes.position;s.put(uv(g,'lenteja',(u,v,i)=>[.5+p.getX(i)/r*.5,.5+p.getY(i)/r*.5]),M,{e:[1,1,.2]})}s.put(aro(.02,.008,'laton',10,4),M,{y:L+.015,contorno:false})};
  // engranaje de muro con eje
  const engM=(l,u,y,r,n,k=5,c='oxido',d=.05,ang=0)=>{const g=eng(r,n,.035,c,k),W={O:[XO+d,u,PI/2],N:[u,ZN+d,0],E:[XE-d,u,-PI/2],S:[u,ZS-d,PI]}[l],s=mueble(l,{x:W[0],y,z:W[1],ry:W[2]});sm(l,u+(l=='E'||l=='N'?.03:-.03),y-.05,r*3,r*3);s.put(g,M,{rz:ang,contorno:r>.225});s.put(cil(r*.17,r*.2,.05,8,c),M,{rx:PI/2,z:.045,contorno:false});s.put(cil(r*.07,r*.07,.08,6,'laton'),M,{rx:PI/2,z:.05,contorno:false})};
  // ============ MURO O (izquierda del cuadro) ============
  // reloj gigante de bronce: aros, números romanos, engranaje central y maquinaria detrás
  const giganteM=(l,x,y,z,ry,R)=>{const s=mueble(l,{x,y,z,ry,e:R});sm(l,ry==PI/2?z:x,y-.08,R*2.9,R*2.9);
   s.put(uv(new THREE.CylinderGeometry(1,1,.15,32,1,true),'bronce',(u,v)=>[(u*6)%1,v*.5]),M,{rx:PI/2,z:.09});
   const an=(a,b,e)=>{const S=new THREE.Shape();S.absarc(0,0,a,0,PI*2);const H=new THREE.Path();H.absarc(0,0,b,0,PI*2,true);S.holes.push(H);const g=sinEspalda(new THREE.ExtrudeGeometry(S,{depth:e,bevelEnabled:false,curveSegments:16})),p=g.attributes.position;return uv(g,'bronce',(u,v,i)=>[.5+p.getX(i)*.48,.5+p.getY(i)*.48])};
   s.put(an(1,.90,.05),M,{z:.14});s.put(an(.905,.875,.09),M,{z:.09,contorno:false});s.put(an(.615,.555,.05),M,{z:.12});
   for(let i=0;i<16;i++){const a=i/16*PI*2;s.put(bola(.017,'laton',4),M,{x:Math.cos(a)*.95,y:Math.sin(a)*.95,z:.19,contorno:false})}
   const RO=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'],palo=caja(.027,.275,.03,'bronce');RO.forEach((t,i)=>{const a=-i/12*PI*2,W={I:.066,V:.125,X:.13},tot=[...t].reduce((q,c)=>q+W[c],0);let u=-tot/2;const pon=(dx,rot,k=1)=>{const cr=.745,X=-Math.sin(a)*cr+Math.cos(a)*dx,Y=Math.cos(a)*cr+Math.sin(a)*dx;s.put(palo,M,{x:X,y:Y,z:.145,rz:a+rot,e:[1,k,1],contorno:false})};for(const c of t){const m=u+W[c]/2;if(c=='I')pon(m,0);if(c=='V'){pon(m-.03,.24);pon(m+.03,-.24)}if(c=='X'){pon(m,.4,1.06);pon(m,-.4,1.06)}u+=W[c]}});
   for(let i=0;i<4;i++)s.put(caja(.05,.42,.03,'bronce'),M,{x:Math.cos(i*PI/2)*.33,y:Math.sin(i*PI/2)*.33,z:.125,rz:i*PI/2+PI/2,contorno:false});
   s.put(eng(.33,26,.05,'bronce',6),M,{z:.155});s.put(cil(.075,.09,.09,12,'laton'),M,{rx:PI/2,z:.22});
   for(const[X,Y,r,n,k,Z]of[[-.27,.3,.25,18,5,.05],[.3,.26,.27,20,5,.04],[.33,-.24,.24,18,5,.06],[-.3,-.3,.28,20,6,.04],[0,-.42,.15,12,4,.08],[.02,.44,.14,12,4,.08],[-.5,0,.16,14,4,.07],[.52,.02,.15,14,4,.07],[-.62,.42,.13,12,4,.05],[.6,-.5,.14,12,4,.05]].slice(0,ry==PI/2?8:4))s.put(eng(r,n,.03,'oxido',k),M,{x:X,y:Y,z:Z,rz:X*9,contorno:false});
   // agujas: la hora del cuadro (diez y ocho)
   const aguja=(L,a,w)=>{const S=new THREE.Shape([[-w,0],[-w*.8,L*.55],[-w*2.2,L*.66],[-w*.7,L*.78],[0,L],[w*.7,L*.78],[w*2.2,L*.66],[w*.8,L*.55],[w,0]].map(q=>new THREE.Vector2(...q)));s.put(uv(new THREE.ExtrudeGeometry(S,{depth:.022,bevelEnabled:false}),'laton',(u,v)=>[u*2+.5,v]),M,{z:.235,rz:a})};aguja(.62,-.86,.026);aguja(.5,1.05,.03);
   // corona de arriba
   s.put(cil(.05,.05,.13,8,'bronce'),M,{y:1.06,z:.1});s.put(uv(new THREE.CylinderGeometry(.13,.13,.12,18),'bronce',(u,v)=>[(u*9)%1,v]),M,{y:1.17,z:.1})};
  giganteM('O',XO+.03,.68,-.53,PI/2,.79);
  // engranajes alrededor del gigante
  for(const a of[[-1.30,1.32,.32,26,5],[.20,1.24,.23,20,5],[.10,-.10,.30,24,5],[.42,.27,.21,20,5],[-.12,1.49,.12,14,4],[-.36,-.30,.13,14,5],[-.76,-.36,.24,22,6],[-1.5,.62,.1,12,4],[-1.42,.9,.12,14,4],[.38,.55,.12,14,4]])engM('O',...a,'oxido',.04+(a[2]*7%.05),a[0]*3);
  relojAlto('O','altoO',-2.62,1.53,PI/2,.65);
  mantel('O',-2.60,F+.0,2.23,PI/2+.05,.42);sombra(-2.72,2.23,.35,.5);
  // farol del pilar con su gancho y las dos pesas de latón
  farol('O',-2.6,.70,.80,1.12,PI/2);gancho('O',-2.6,1.165,.80);
  for(const[z,y]of[[.90,-.10],[.77,-.03]]){put('O',cil(.036,.036,.26,10,'laton'),M,{x:-2.64,y,z});put('O',bola(.03,'laton',8),M,{x:-2.64,y:y+.125,z,contorno:false});put('O',cil(.04,.04,.03,10,'bronce'),M,{x:-2.64,y:y-.12,z,contorno:false});cadena('O',[-2.64,y+.13,z],[-2.64,.71,z],0,.075)}
  bolsillo('O',XO+.06,.88,.47,PI/2,.09);
  hexa('O',XO+.17,.38-.12,-2.05,PI/2,.45);
  // tubos de cobre del rincón
  tubo('O',[[XO+.1,YT,-2.62],[XO+.1,1.02,-2.62],[XO+.1,1.0,-2.27]],.05);
  tubo('O',[[XO+.12,.27,-3.7],[XO+.12,.33,-2.55],[XO+.12,-.27,-2.55],[XO+.12,-.36,-3.12],[XO+.12,-.75,-3.12]],.055);abraza('O',XO+.12,.3,-3.1,.055,'z');
  tubo('O',[[XO+.07,-.15,-3.6],[XO+.1,-.10,-2.56]],.03);tubo('O',[[XO+.2,-.62,-3.55],[XO+.2,-.6,-2.84],[XO+.2,F,-2.84]],.06);
  // cadenas: la que cuelga en guirnalda y las rectas
  cadena('O',[-2.62,YT-.12,2.0],[-2.62,YT-.12,.1],.70,.13);cadena('O',[-2.7,YT,1.30],[-2.7,1.27,1.32],0,.12);put('O',aro(.05,.011,'oxido',12,5),M,{x:-2.7,y:1.21,z:1.32,ry:PI/2});
  // ============ MURO N (derecha del cuadro) ============
  // tubo vertical del rincón y volante de la válvula
  tubo('N',[[-2.76,YT,-3.56],[-2.76,F,-3.56]],.088);for(const y of[1.42,.36,.09,-.5])abraza('N',-2.76,y,-3.56,.085,'y');
  {const s=mueble('N',{x:-2.42,y:-.42,z:-3.18,ry:.72});s.put(aro(.37,.026,'hierro',22,5),M);s.put(aro(.2,.02,'hierro',16,4),M,{z:.01});s.put(cil(.19,.21,.06,20,'oxido'),M,{rx:PI/2,z:-.02});s.put(cil(.07,.09,.12,12,'hierro'),M,{rx:PI/2,z:.02});s.put(bola(.035,'laton',8),M,{z:.09});for(let i=0;i<8;i++)s.put(caja(.03,.17,.02,'hierro'),M,{x:Math.cos(i*PI/4)*.285,y:Math.sin(i*PI/4)*.285,rz:i*PI/4+PI/2,contorno:false});s.put(cil(.06,.06,.3,10,'cobre'),M,{rx:PI/2,z:-.18});s.put(caja(.4,.1,.26,'hierro'),M,{y:-.38,z:-.06});s.put(caja(.14,.24,.1,'hierro'),M,{y:-.26,z:-.1});sombra(-2.42,-3.18,.5,.45)}
  engM('N',-2.18,.80,.31,26,6,'oxido',.05,.2);engM('N',-2.13,.28,.27,24,5,'oxido',.05,.5);engM('N',-1.80,.57,.17,16,5,'oxido',.09,.1);
  relojAlto('N','altoN',-1.43,-3.38,0,.56);
  // tubo largo sobre la puerta, su bajante y el tubo fino
  tubo('N',[[-.98,.40,ZN+.02],[-.98,.40,ZN+.14],[-.98,1.55,ZN+.14],[XE,1.62,ZN+.14]],.075);for(const x of[-.5,.92,1.75])abraza('N',x,1.555+(x+.98)*.017,ZN+.14,.075,'x');abraza('N',-.98,.72,ZN+.14,.075,'y');
  tubo('N',[[1.29,YT,ZN+.08],[1.29,1.34,ZN+.08],[XE,1.34,ZN+.08]],.04);
  // puerta de hierro remachada: marco, hoja, ventanilla, bisagras y manija en relieve
  {const k=2.10/640,s=mueble('N',{x:-.155,y:F,z:ZN}),X=(a,b)=>((a+b)/2-193)*k,Y=(a,b)=>(643-(a+b)/2)*k,p=(a,b,c,d,z,g)=>s.put(placa(a,b,c,d,k,g),A,{x:X(a,c),y:Y(b,d),z});
   p(3,3,47,643,.08,.16);p(347,3,383,643,.08,.16);p(47,3,347,45,.08,.16);p(47,45,347,643,.03,.05);p(135,136,277,152,.07,.05);p(135,232,277,249,.07,.05);p(135,152,152,232,.07,.05);p(260,152,277,232,.07,.05);p(240,161,346,187,.09,.05);p(222,488,346,517,.07,.05);p(90,290,133,410,.065,.03);p(133,334,164,378,.075,.05);
   s.put(uv(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0,-.15,0],[0,-.12,.07],[0,.12,.07],[0,.15,0]].map(v=>new THREE.Vector3(...v))),8,.016,6),'hierro'),M,{x:X(103,103),y:Y(350,350),z:.08});for(let i=0;i<4;i++)s.put(cil(.009,.009,82*k,6,'hierro'),M,{x:X(170+i*24,170+i*24),y:Y(152,232),z:.07,contorno:false});sm('N',-.12,F+1.05,2,3);sombra(-.15,ZN+.12,1.3,.25)}
  // cadenas rectas, reloj de pared, reloj de bolsillo y farol grande
  cadena('N',[.64,YT,ZN+.12],[.64,.58,ZN+.12],0,.115);cadena('N',[-1.80,YT,-3.5],[-1.80,.98,-3.5],0,.115);
  pared('N',1.08,.22,ZN+.01,0,.50);bolsillo('N',1.60,.84,ZN+.03,0,.12);
  farol('N',1.93,.06,-3.42,1.75,.1);cadena('N',[1.93,.78,-3.42],[1.93,YT,-3.42],0,.12);engM('N',2.32,.84,.30,24,5,'bronce',.05,.3);
  // brazo mecánico roto apoyado al muro
  {const s=mueble('N',{x:1.12,y:F,z:-3.38,ry:.3});const c=Math.cos(.2),n=Math.sin(.2),en=(y)=>({x:n*y,y:c*y,rz:-.2});s.put(cil(.095,.1,.06,12,'oxido'),M,en(.03));s.put(cil(.055,.088,.40,12,'oxido'),M,en(.26));s.put(cil(.066,.066,.045,12,'bronce'),M,en(.47));s.put(cil(.05,.055,.1,12,'oxido'),M,en(.54));
   // mano de acero con los dedos sueltos hacia la puerta
   s.put(caja(.13,.05,.085,'acero'),M,{x:.05,y:.605,rz:-.25});for(let i=0;i<4;i++){s.put(caja(.095,.018,.016,'acero'),M,{x:-.05,y:.635+i%2*.012,z:-.033+i*.022,rz:-.12-i*.06,contorno:false});s.put(caja(.08,.015,.014,'acero'),M,{x:-.13,y:.665-i*.012,z:-.036+i*.025,rz:-.5+i*.22,contorno:false})}sombra(1.12,-3.38,.25,.22)}
  // dos péndulos recostados
  for(const[x,z,L,r,rz]of[[1.40,-3.48,.80,.165,-.24],[1.70,-3.50,.62,.13,-.12]]){pendulo(mueble('N',{x,y:F+r*1.0,z,ry:.12}).put?(()=>{const s=mueble('N',{x,y:F+r,z});return{put:(g,m,o={})=>{const X=o.x||0,Y=o.y||0,c=Math.cos(rz),n=Math.sin(rz),rx=-.2;s.put(g,m,{...o,x:X*c-Y*n,y:X*n+Y*c,z:-(X*n+Y*c)*.2+(o.z||0),rz:rz+(o.rz||0),rx:rx+(o.rx||0)})}}})():0,L,r);sombra(x,z,r*2,.2)}
  // estante con relojes, libros y engranajes
  const estante=(l,x,z,ry,w,H)=>{sm(l,x,F+.4,w*1.6,H*2);const s=mueble(l,{x,y:F,z,ry}),d=.42;for(const e of[-1,1])s.put(caja(.045,H,d,'madera'),A,{x:e*(w/2-.02),y:H/2});s.put(caja(w+.06,.04,d+.05,'madera'),A,{y:H});for(const y of[.06,H*.36,H*.68]){s.put(caja(w-.05,.03,d-.04,'goma'),A,{y,z:-.02,contorno:false});s.put(caja(w-.04,.045,.035,'madera'),A,{y,z:d/2-.02})}/* repisas en penumbra con su canto de madera */s.put(caja(w,H,.02,'negro'),A,{y:H/2,z:-d/2});
   // como en el cuadro: libros de cuero echados, una cajita de madera y piezas de latón
   s.put(caja(.30,.055,.22,'cuero'),A,{x:-w*.2,y:H*.36+.048,z:.04,ry:.12});s.put(caja(.27,.045,.2,'caoba'),A,{x:-w*.2,y:H*.36+.098,z:.05,ry:-.08});s.put(caja(.24,.15,.2,'cuero'),A,{x:w*.22,y:H*.36+.095,z:.02,ry:-.06});s.put(caja(.25,.025,.21,'caoba'),A,{x:w*.22,y:H*.36+.18,z:.02,ry:-.06});s.put(caja(.03,.04,.012,'laton'),M,{x:w*.22,y:H*.36+.14,z:.13,contorno:false});s.put(cil(.035,.04,.1,8,'bronce'),M,{x:w*.02,y:H*.36+.07,z:.09});
   s.put(eng(.12,16,.02,'bronce',5),M,{x:-w*.2,y:H*.68+.14,z:.02,rx:-.25});s.put(eng(.08,12,.02,'laton',4),M,{x:w*.02,y:H*.68+.10,z:.08,rx:-.3});s.put(cil(.05,.05,.12,10,'oxido'),M,{x:w*.28,y:H*.68+.08});s.put(resorte(.03,.13,6,.005),M,{x:w*.14,y:H*.68+.085,contorno:false});
   s.put(eng(.1,14,.03,'oxido',5),M,{x:-w*.15,y:.085,z:.05,rx:-PI/2});s.put(caja(.2,.14,.16,'madera'),A,{x:w*.2,y:.15,z:.02});sombra(x,z,ry?.45:w,ry?w:.45);return H};
  estante('N',2.48,-3.46,0,.98,.88);
  {const s=mueble('N',{x:2.2,y:F+.90,z:-3.42,ry:.25});s.put(caja(.2,.03,.13,'caoba'),A,{y:.015});s.put(cil(.075,.075,.06,18,'caoba'),A,{rx:PI/2,y:.09});s.put(disco(.062,'esfera2',18),A,{y:.09,z:.032});s.put(aro(.066,.007,'laton',18,4),M,{y:.09,z:.03,contorno:false})}
  mantel('N',2.68,F+.90,-3.40,-.15,.30);
  // guirnalda del rincón y bombillo desnudo
  cadena('N',[-2.6,YT-.1,-3.2],[-1.1,YT-.1,-3.5],.98,.12);
  {const x=-2.62,z=-2.85;put('N',cil(.008,.008,1.12,5,'negro'),A,{x,y:1.79,z,contorno:false});put('N',torno([[0,.12],[.025,.12],[.03,.1],[.042,.09],[.042,.0],[.036,-.01]],10,'bronce'),M,{x,y:1.12,z});put('N',torno([[.034,0],[.05,-.05],[.075,-.12],[.078,-.16],[.06,-.21],[0,-.232]],14,'luz'),new THREE.MeshBasicMaterial({color:'#ffedb0',toneMapped:false}),{x,y:1.12,z,contorno:false,sombra:false});brillo('N',x,.98,z,'#ffe0a0',2.6,1.25,.04)}
  // ============ MURO E (detrás del banco) ============
  relojAlto('E','altoN',XE-.36,2.9,-PI/2,.56);pared('E',XE-.01,.2,-.45,-PI/2,.5);hexa('E',XE,.30,-1.65,-PI/2,.45);farol('E',2.78,.72,2.1,1.2,-PI/2);gancho('E',2.78,1.225,2.1);
  for(const a of[[.55,.75,.36,28,6],[1.05,.45,.22,20,5],[.95,1.05,.2,18,5],[.1,1.15,.18,16,5],[1.4,.8,.15,14,4]])engM('E',...a,'oxido',.05,a[0]*3);
  tubo('E',[[XE-.13,1.55,ZN],[XE-.13,1.6,1.6],[XE-.13,F,1.6]],.07);abraza('E',XE-.13,1.56,-2.2,.07,'z');abraza('E',XE-.13,1.58,0,.07,'z');bolsillo('E',XE-.04,.75,-1.05,-PI/2,.1);bolsillo('E',XE-.04,.6,-2.3,-PI/2,.12);
  cadena('E',[2.8,YT-.12,-2.6],[2.8,YT-.12,-.9],.55,.16);
  // ============ MURO S ============
  relojAlto('S','altoO',-1.0,ZS-.33,PI,.65);giganteM('S',1.35,.72,ZS-.03,PI,.66);
  for(const a of[[.62,1.25,.2,18,5],[.58,.28,.26,22,5],[2.12,.25,.25,22,6],[2.1,1.2,.22,20,5],[1.35,-.12,.15,14,4]])engM('S',...a,'oxido',.05,a[0]*3);
  estante('S',2.1,ZS-.26,PI,1.0,.8);mantel('S',2.25,F+.82,ZS-.24,PI+.12,.36);mantel('S',.55,F,ZS-.3,PI-.12,.42);sombra(.55,ZS-.25,.5,.35);
  pared('S',-1.85,.1,ZS-.01,PI,.5);farol('S',-.2,.7,ZS-.32,1.2,PI);gancho('S',-.2,1.205,ZS-.32);bolsillo('S',.28,.85,ZS-.04,PI,.1);
  tubo('S',[[-2.55,YT,ZS-.12],[-2.55,1.3,ZS-.12],[-1.38,1.3,ZS-.12],[-1.38,1.3,ZS+.02]],.07);cadena('S',[-2.3,YT-.12,ZS-.35],[-.5,YT-.12,ZS-.35],.62,.16);
  // ============ BANCO DE TRABAJO (frente derecho del cuadro) — va en `piso`: más bajo que el paño, nunca tapa la mesa ============
  {const x0=2.17,x1=3.06,z0=-1.55,z1=.74,T=-.02,cxb=(x0+x1)/2,cz=(z0+z1)/2,n=4,w=(x1-x0)/n,O=(g,m,o)=>put('piso',g,m,{recibe:false,...o,y:T+(o.y||0)});
   for(let i=0;i<n;i++){const g=new THREE.BoxGeometry(w-.004,.075,z1-z0-(i%2)*.03),p=g.attributes.position;uv(g,'banco',(u,v,j)=>{const t=j>>2,L=.5+p.getZ(j)/(z1-z0);return t==4||t==5?[u*.1,(i+.1+v*.3)/n]:[L,(i+(t==2||t==3?.02+.96*(.5+p.getX(j)/w):.1+v*.3))/n]});O(g,A,{x:x0+w*(i+.5),y:-.038,z:cz+(i%2)*.01,contorno:false})}
   O(caja(x1-x0,.07,z1-z0-.035,'madera'),A,{x:cxb,y:-.041,z:cz})/* alma: da un solo contorno al tablero */;
   O(caja(x1-x0-.1,.1,.05,'madera'),A,{x:cxb,y:-.125,z:z0+.1});O(caja(x1-x0-.1,.1,.05,'madera'),A,{x:cxb,y:-.125,z:z1-.1});O(caja(.05,.1,z1-z0-.2,'madera'),A,{x:x0+.08,y:-.125,z:cz});O(caja(.7,.03,z1-z0-.25,'madera'),A,{x:cxb+.03,y:-.62,z:cz});
   for(const[a,b]of[[x0+.09,z0+.1],[x0+.09,z1-.1],[x1-.09,z0+.1],[x1-.09,z1-.1]])O(caja(.1,.76,.1,'madera'),A,{x:a,y:-.45,z:b});sombra(cxb,cz,.95,2.35);
   // caja de reloj abierta con engranajes
   O(uv(new THREE.CylinderGeometry(.125,.125,.09,24,1,true),'laton',(u,v)=>[(u*4)%1,v*.5]),M,{x:2.38,y:.045,z:-1.06});O(aro(.125,.011,'laton',24,5),M,{x:2.38,y:.09,z:-1.06,rx:PI/2,contorno:false});O(disco(.12,'negro',20),A,{x:2.38,y:.012,z:-1.06,rx:-PI/2});O(eng(.085,14,.015,'laton',5),M,{x:2.36,y:.05,z:-1.05,rx:-PI/2+.15});O(eng(.055,10,.015,'bronce',4),M,{x:2.43,y:.07,z:-1.09,rx:-PI/2-.2});
   // engranajes, resorte y tornillos
   O(eng(.13,20,.022,'bronce',5),M,{x:2.41,y:.002,z:-.50,rx:-PI/2});O(eng(.165,24,.024,'bronce',5),M,{x:2.65,y:.002,z:-.80,rx:-PI/2,rz:.3});O(cil(.03,.03,.04,10,'laton'),M,{x:2.65,y:.03,z:-.80});O(eng(.055,14,.018,'oxido',4),M,{x:2.31,y:.002,z:.30,rx:-PI/2});O(resorte(.038,.19,8,.007),M,{x:2.71,y:.045,z:-.41,rz:PI/2-.35,ry:.9,contorno:false});
   const torn=(x,z,a)=>{O(cil(.009,.009,.06,6,'acero'),M,{x,y:.014,z,rz:PI/2,ry:a});O(cil(.017,.017,.012,6,'acero'),M,{x:x+Math.cos(a)*.034,y:.017,z:z-Math.sin(a)*.034,rz:PI/2,ry:a})};torn(2.45,-.80,.8);torn(2.84,-.55,2);torn(2.55,.52,.3);
   // reloj redondo de latón
   O(cil(.15,.155,.08,26,'laton'),M,{x:2.70,y:.05,z:.13});O(disco(.137,'esfera2',28),A,{x:2.70,y:.0915,z:.13,rx:-PI/2,rz:.4});O(aro(.142,.012,'laton',28,6),M,{x:2.70,y:.092,z:.13,rx:PI/2,contorno:false});for(const a of[.5,2.6,4.2])O(cil(.014,.014,.04,6,'laton'),M,{x:2.70+Math.cos(a)*.165,y:.04,z:.13+Math.sin(a)*.165,rz:PI/2,ry:-a});
   // aceitera con pico largo
   O(torno([[0,0],[.085,0],[.088,.1],[.078,.13],[.04,.175],[.03,.2],[0,.205]],14,'acero'),M,{x:2.72,z:-1.36});O(uv(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0,.19,0],[-.02,.25,.01],[-.1,.33,.03],[-.2,.37,.05]].map(v=>new THREE.Vector3(...v))),8,.009,6),'acero'),M,{x:2.72,z:-1.36,contorno:false});O(aro(.05,.008,'acero',12,5,PI*1.3),M,{x:2.82,y:.12,z:-1.36,rz:-2.2});
   // lata roja, caja de herramientas de madera y destornillador
   O(cil(.055,.055,.09,14,'rojo'),A,{x:2.95,y:.045,z:.32});O(torno([[.056,.09],[.045,.105],[.012,.115],[.007,.2],[0,.2]],12,'laton'),M,{x:2.95,z:.32});O(caja(.2,.09,.42,'madera'),A,{x:2.93,y:.045,z:-.42});for(let i=0;i<5;i++){O(cil(.012,.012,.07,6,'laton'),M,{x:2.9+i%2*.05,y:.12,z:-.58+i*.08});O(cil(.02,.02,.014,8,'laton'),M,{x:2.9+i%2*.05,y:.155,z:-.58+i*.08})}
   O(cil(.017,.014,.11,8,'rojo'),A,{x:2.55,y:.02,z:-1.42,rz:PI/2,ry:.4});O(cil(.006,.006,.16,5,'acero'),M,{x:2.42,y:.02,z:-1.365,rz:PI/2,ry:.4,contorno:false});
   // lima, tijeras
   O(caja(.23,.012,.028,'acero'),M,{x:2.44,y:.012,z:.03,ry:.18});O(caja(.2,.01,.014,'acero'),M,{x:2.45,y:.012,z:.06,ry:.30})}
  // alicates (banco y piso) y tijeras en el banco y en el piso
  const ali=(x,y,z,ry,e=1)=>{const s=mueble('piso',{x,y,z,ry,e});for(const q of[-1,1]){const T=new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[.01*q,0,0],[.045*q,0,.05],[.05*q,0,.12],[.032*q,0,.2]].map(v=>new THREE.Vector3(...v))),6,.012,4);s.put(uv(T,'rojo'),A,{y:.014});const J=new THREE.Shape([[0,.02],[.03*q,.0],[.022*q,-.06],[.004*q,-.11],[0,-.11]].map(v=>new THREE.Vector2(...v)));s.put(uv(new THREE.ExtrudeGeometry(J,{depth:.018,bevelEnabled:false}),'acero',(u,v)=>[u*5+.5,v*5+.5]),M,{rx:PI/2,y:.022})}s.put(cil(.016,.016,.03,10,'hierro'),M,{y:.015})};
  const tij=(x,y,z,ry)=>{const s=mueble('piso',{x,y,z,ry});for(const q of[-1,1]){const g=uv(new THREE.ExtrudeGeometry(new THREE.Shape([[-.011,-.09],[.011,-.09],[.012,.02],[.002,.2],[-.004,.2],[-.012,.02]].map(v=>new THREE.Vector2(...v))),{depth:.006,bevelEnabled:false}),'acero',(u,v)=>[u*5+.5,v*3+.4]);s.put(g,M,{rx:-PI/2,rz:q*.2,y:.008+q*.003});s.put(aro(.03,.007,'acero',14,5),M,{x:q*.03,y:.012,z:.115,rx:PI/2,contorno:false})}s.put(cil(.01,.01,.02,8,'laton'),M,{y:.012})};
  tij(2.40,-.02,.36,.5);ali(2.36,-.02,-.20,-1.25,1.05);
  // ============ PISO: engranajes, reloj de bolsillo, péndulo, resortes y chatarra ============
  const EP=(x,z,r,n,k=5,c='oxido',inc=0)=>{put('piso',eng(r,n,.03,c,k),M,{x,y:F+.004,z,rx:-PI/2+inc,rz:x*3,contorno:r>.165});if(r>.14)put('piso',cil(r*.16,r*.19,.05,8,c),M,{x,y:F+.028,z,contorno:false});sombra(x,z,r*1.7,r*1.7)};
  for(const a of[[-2.22,2.72,.33,26,6],[-2.42,.98,.21,20,5],[-2.42,1.86,.16,18,5],[-2.66,.27,.15,16,5],[.78,-3.16,.2,20,5],[1.47,.03,.1,16,5],[1.01,.44,.06,12,3],[.98,-1.02,.13,16,5],[1.72,-1.05,.065,12,4],[1.75,1.75,.30,24,6],[2.35,1.35,.17,18,5],[.35,2.15,.15,16,5],[-1.75,-1.75,.22,20,5],[-2.2,-.95,.14,16,5],[-.55,-2.5,.17,18,5],[1.15,2.75,.12,14,4],[2.0,-2.4,.13,16,5],[-.4,3.0,.2,18,5]])EP(...a);
  // caja de reloj rota sobre un engranaje grande (abajo a la izquierda del cuadro)
  EP(-1.62,2.78,.38,30,5);{const s=mueble('piso',{x:-1.62,y:F+.10,z:3.0,ry:.55});for(const e of[-1,1]){s.put(caja(.06,.055,.72,'madera'),A,{x:e*.24});s.put(caja(.54,.055,.06,'madera'),A,{z:e*.33})}s.put(caja(.46,.015,.64,'cuero'),A,{y:-.02});s.put(caja(.03,.04,.62,'madera'),A,{x:.02,y:.01});s.put(caja(.03,.03,.5,'oxido'),M,{x:.42,y:-.03,z:-.25,ry:1.1})}
  // reloj de bolsillo grande con su argolla
  {const s=mueble('piso',{x:-1.87,y:F,z:1.86,ry:.32});s.put(cil(.165,.17,.07,28,'bronce'),M,{y:.036});s.put(disco(.148,'esfera',28),A,{y:.0725,rx:-PI/2,rz:.6});s.put(aro(.155,.014,'laton',28,6),M,{y:.07,rx:PI/2,contorno:false});s.put(caja(.034,.024,.2,'bronce'),M,{y:.03,z:-.26});s.put(aro(.072,.013,'bronce',18,6),M,{y:.03,z:-.42,rx:PI/2});sombra(-1.87,1.86,.36,.36);sombra(-1.99,1.5,.12,.25)}
  // péndulo tirado
  {const s=mueble('piso',{x:-.66,y:F+.03,z:2.2,ry:PI/2-.42+PI/2-.72});pendulo({put:(g,m,o={})=>s.put(g,m,{...o,x:o.x||0,y:o.z||0,z:-(o.y||0),rx:-PI/2+(o.rx||0)})},.70,.15);sombra(-.66,2.2,.3,.3)}
  // resortes, llave, alicate, tornillos, cadenita, prensa
  for(const[x,z,L,r,a]of[[1.68,-1.44,.24,.042,.1],[1.60,-.50,.24,.05,1.2],[1.9,2.45,.22,.045,.6],[-2.1,-2.35,.2,.04,2]]){put('piso',resorte(r,L,7,.0075),M,{x,y:F+r+.006,z,rz:PI/2,ry:a,contorno:false});sombra(x,z,.16,.12)}
  ali(1.14,F,-.74,-1.0,1.35);ali(-1.15,F,2.45,.6,1.2);
  {const s=mueble('piso',{x:1.12,y:F+.012,z:-1.68,ry:.3});s.put(caja(.028,.014,.2,'bronce'),M);for(const e of[-1,1])s.put(aro(.026,.011,'bronce',10,5,e>0?PI*2:PI*1.5),M,{z:e*.115,rx:PI/2,rz:.8,contorno:false})}
  const tor=(x,z,a,c='hierro')=>{put('piso',cil(.011,.009,.075,6,c),M,{x,y:F+.013,z,rz:PI/2,ry:a,contorno:false});put('piso',cil(.021,.021,.015,6,c),M,{x:x+Math.cos(a)*.04,y:F+.02,z:z-Math.sin(a)*.04,rz:PI/2,ry:a})};
  [[.78,-1.66,.3,'bronce'],[1.40,-.88,2],[1.62,-.88,.8,'oxido'],[.98,.24,.4,'bronce'],[.70,2.05,1.2],[-1.46,2.08,.5,'bronce'],[-1.05,2.25,1.1,'laton'],[-1.58,1.45,2.2,'oxido'],[-1.2,-1.3,.7],[-1.9,.55,1.9],[2.1,1.9,.2],[.1,-2.05,1.4,'bronce'],[1.35,1.1,2.6],[-.1,1.95,.6,'laton'],[-2.0,-2.9,1]].forEach(a=>tor(...a));
  cadena('piso',[.82,F+.012,1.2],[1.05,F+.012,1.5],0,.035);put('piso',aro(.045,.008,'bronce',14,5),M,{x:.80,y:F+.01,z:1.13,rx:PI/2,contorno:false});
  {const s=mueble('piso',{x:1.82,y:F+.02,z:-2.2,ry:.5});s.put(caja(.03,.03,.34,'bronce'),M);s.put(caja(.22,.03,.03,'bronce'),M,{x:.1,z:-.16});s.put(caja(.22,.03,.03,'bronce'),M,{x:.1,z:.16});s.put(cil(.012,.012,.2,6,'hierro'),M,{x:.19,z:.1,rx:PI/2})}
  // vidrios rotos (una sola malla translúcida)
  {const G=new THREE.MeshBasicMaterial({color:'#a9bab4',transparent:true,opacity:.34,depthWrite:false,toneMapped:false,side:THREE.DoubleSide});[[-2.28,1.55,.16],[.95,-2.6,.07],[1.08,-1.95,.06],[1.3,-.6,.07],[1.6,-.28,.08],[-.2,2.5,.1],[1.0,1.85,.08],[-1.5,-2.2,.1],[-1.95,-.2,.08],[.5,2.6,.07],[2.2,2.6,.12],[-1.3,1.25,.07]].forEach(([x,z,r],i)=>{for(let j=0;j<2;j++){const a=i*2.3+j*1.7,g=new THREE.ShapeGeometry(new THREE.Shape([[0,r],[r*.9,r*.1],[r*.35,-r*.7],[-r*.6,-r*.3]].map(v=>new THREE.Vector2(...v))));put('piso',g,G,{x:x+j*r*1.3*Math.cos(a),y:F+.012+j*.004,z:z+j*r*1.3*Math.sin(a),rx:-PI/2+.06,rz:a,e:j?.55:1})}})}
  // ============ EL RELOJERO: detrás de la cabecera, hacia la izquierda ============
  // en el cuadro está junto a la banda larga, pero ahí tapaba el paño y se salía del teléfono; aquí se ve entero y ningún giro lo pone sobre la mesa
  h.jefe('rj_jefe',-.72,-2.2,1.775,F-.012);
 }};
