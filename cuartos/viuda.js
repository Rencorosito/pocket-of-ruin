// CUARTO DE LA VIUDA. Foto: la pared de la puerta es N, la pared larga de la izquierda (corona, candelabro, viuda) es O, la del ataúd es E.
// S no sale en la foto: se inventó con lo mismo. Paredes y piso llevan la luz de velas pintada (viuda_paredes.py + viuda_luz.py): si se mueve una vela, volver a correrlo.
CUARTOS.viuda={
 tex:['vi_pared_n','vi_pared_o','vi_pared_e','vi_pared_s','vi_piso','vi_hoja','vi_jefa','m_wood','rust'],
 fondo:'#060504',niebla:.012,linea:.0085,
  // las 2 únicas luces reales: alumbran los muebles (y un poco la mesa)
 puntos:[{p:[-1.9,1.0,-.9],c:'#ffb870',i:1.9,d:6},{p:[1.75,1.0,-1.1],c:'#ffb870',i:1.7,d:6}],
  foto:{p:[0.865, 1.401, 6.088],t:[-0.638,0.381,1.429],fov:39.8},
 arma(h){
  const{THREE,put,tx,cvs,PISO:F}=h,PI=Math.PI,X=2.65,Z=3.7,T=1.9;
  let sem=7;const R=(a=0,b=1)=>{sem=(sem*16807)%2147483647;return a+(b-a)*sem/2147483647};
  // ---------- materiales compartidos ----------
  const B=o=>new THREE.MeshBasicMaterial({toneMapped:false,...o}),La=o=>new THREE.MeshLambertMaterial(o);
  const tm=tx('m_wood'),tr=tx('rust'),th=tx('vi_hoja');
  const mad=La({map:tm,color:'#8e979c',emissiveMap:tm,emissive:'#6c757c'}),madO=La({map:tm,color:'#788084',emissiveMap:tm,emissive:'#565d63'}),
   caoba=La({map:tm,color:'#8c827e',emissiveMap:tm,emissive:'#6a615e'}),
   oxi=La({map:tr,color:'#9a8a7e',emissiveMap:tr,emissive:'#463c35'}),hier=La({color:'#4a382c',emissive:'#1a120c'}),
   hojas=La({map:th,color:'#808080',alphaTest:.5,side:THREE.DoubleSide,emissiveMap:th,emissive:'#6e675c'}),
   fuego=B({color:'#ffe9a0'});
  // tela negra con pliegues pintados
  const tt=cvs(256,128,g=>{for(let x=0;x<256;x++){const a=.5+.5*Math.sin(x/256*PI*2*2-1.2),v=14+a*a*40|0;g.fillStyle=`rgb(${v+1},${v},${v})`;g.fillRect(x,0,1,128)}for(let i=0;i<500;i++){g.fillStyle=`rgba(${R()<.5?'0,0,0':'120,115,110'},.1)`;g.fillRect(R(0,256),R(0,128),1,R(6,30))}});tt.wrapS=tt.wrapT=THREE.RepeatWrapping;
  // cuero gastado de los asientos: centro raspado, borde oscuro
  const tq=cvs(128,128,g=>{g.fillStyle='#34302b';g.fillRect(0,0,128,128);for(let i=0;i<260;i++){const x=R(0,128),y=R(0,128),r=R(3,16),q=g.createRadialGradient(x,y,0,x,y,r),c=R()<.5?'12,11,10':'104,94,80';q.addColorStop(0,`rgba(${c},.16)`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}for(let i=0;i<34;i++){g.strokeStyle=`rgba(${R()<.6?'8,7,6':'130,118,100'},.4)`;let x=R(0,128),y=R(0,128);g.beginPath();g.moveTo(x,y);for(let j=0;j<4;j++)g.lineTo(x+=R(-9,9),y+=R(-9,9));g.stroke()}g.strokeStyle='rgba(6,5,4,.55)';g.lineWidth=12;g.strokeRect(0,0,128,128)});
  const cuero=La({map:tq,color:'#b0aaa2',emissiveMap:tq,emissive:'#57534e'});
  const tela=La({map:tt,color:'#c8c4be',side:THREE.DoubleSide,emissiveMap:tt,emissive:'#908a82'});
  // cera: base en sombra, punta encendida por la llama, chorretes
  const tc=cvs(128,128,g=>{const q=g.createLinearGradient(0,0,0,128);q.addColorStop(0,'#fff0b8');q.addColorStop(.16,'#f8d489');q.addColorStop(.5,'#cfa568');q.addColorStop(.85,'#97774c');q.addColorStop(1,'#8a7050');g.fillStyle=q;g.fillRect(0,0,128,128);
   for(let i=0;i<16;i++){const x=R(0,128),l=R(25,105),w=R(3,7);g.fillStyle='rgba(255,236,185,.5)';g.fillRect(x,6,w,l);g.beginPath();g.arc(x+w/2,6+l,w*.7,0,7);g.fill();g.fillStyle='rgba(80,50,20,.4)';g.fillRect(x+w,8,1.6,l)}});
  const cera=La({map:tc,color:'#6a6050',emissiveMap:tc,emissive:'#978669'});
  // ---------- ayudas ----------
  // grupo de piezas con giro completo
  const M4=(o)=>new THREE.Matrix4().compose(new THREE.Vector3(o.x||0,o.y||0,o.z||0),new THREE.Quaternion().setFromEuler(new THREE.Euler(o.rx||0,o.ry||0,o.rz||0,'YXZ')),new THREE.Vector3(1,1,1).multiplyScalar(o.e||1));
  const grupo=(l,o)=>{const M=M4(o);return{M,put:(g,m,q={})=>{const n=g.clone();n.type=g.type;n.applyMatrix4(M4(q)).applyMatrix4(M);put(l,n,m,{...(q.c===0?{contorno:false}:{}),...(l=='techo'?{sombra:false}:{})})},luz:(x,y,z,t,c)=>{const v=new THREE.Vector3(x,y,z).applyMatrix4(M);h.brillo(l,v.x,v.y,v.z,c||'#ffb050',t||.42,.16)}}};
  // caja de madera: la veta sigue el lado más largo
  const caja=(a,b,c)=>{const g=new THREE.BoxGeometry(a,b,c),p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,L=a>=b&&a>=c?0:b>=c?1:2,o=R(),q=R();for(let i=0;i<p.count;i++){const P=[p.getX(i),p.getY(i),p.getZ(i)],N=[n.getX(i),n.getY(i),n.getZ(i)],k=N.findIndex(v=>Math.abs(v)>.5),e=[0,1,2].filter(v=>v!=k),s=e.includes(L)?L:e[0],t=e.find(v=>v!=s);u.setXY(i,P[s]*.9+o,P[t]*1.8+q)}return g};
  // viga entre dos puntos
  const palo=(G,A,Bv,a,b,m)=>{const v=new THREE.Vector3().subVectors(new THREE.Vector3(...Bv),new THREE.Vector3(...A)),l=v.length(),g=caja(l,a,b);g.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1,0,0),v.normalize())));G.put(g,m,{x:(A[0]+Bv[0])/2,y:(A[1]+Bv[1])/2,z:(A[2]+Bv[2])/2})};
  const vara=(G,A,Bv,r1,r2,m,s=7,q={})=>{const v=new THREE.Vector3().subVectors(new THREE.Vector3(...Bv),new THREE.Vector3(...A)),g=new THREE.CylinderGeometry(r2,r1,v.length(),s);const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*r1*6,u.getY(i)*v.length()*1.2);g.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),v.clone().normalize())));G.put(g,m,{x:(A[0]+Bv[0])/2,y:(A[1]+Bv[1])/2,z:(A[2]+Bv[2])/2,...q})};
  // recorte plano de la hoja de adornos (x,y,ancho,alto en píxeles de 1024)
  const rec=(w,a,[x,y,W,H])=>{const g=new THREE.PlaneGeometry(w,a),u=g.attributes.uv;for(let i=0;i<4;i++)u.setXY(i,(x+4+u.getX(i)*(W-8))/1024,1-(y+4+(1-u.getY(i))*(H-8))/1024);return g};
  // sombra de contacto del lado de su mueble: se va con él cuando la pared se esconde al girar
  const ms=new THREE.MeshBasicMaterial({map:h.T3.redo,transparent:true,opacity:.8,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),gs=new THREE.PlaneGeometry(1,1),som=(l,x,z,w,d)=>put(l,gs,ms,{x,y:F+.006,z,rx:-PI/2,e:[w*1.5+.1,d*1.5+.1,1],contorno:false,sombra:false});
  // encaje negro que cuelga con ondas
  const encaje=(w,a,k=4)=>{const g=new THREE.PlaneGeometry(w,a,k*6,2),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++){const s=u.getX(i),v=1-u.getY(i);p.setZ(i,(.006+.03*v)*Math.sin(s*PI*2*k));p.setY(i,p.getY(i)-.03*v*Math.sin(s*PI*3));u.setXY(i,(770+s*252)/1024,1-(770+v*122)/1024)}g.computeVertexNormals();return g};
  // superficie a partir de una fórmula f(u,v)->[x,y,z]
  const sup=(nu,nv,f,ru=1,rv=1)=>{const P=[],U=[],I=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){P.push(...f(i/nu,j/nv));U.push(i/nu*ru,j/nv*rv)}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;I.push(a,c,b,b,c,d)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g};
  // rosa con bulto: media esfera achatada con la rosa pintada
  const ROJA=[768,0,256,256],BLAN=[768,256,256,256],domo=([x,y,w])=>{const g=new THREE.SphereGeometry(1,9,3,0,PI*2,0,PI/2);g.rotateX(PI/2);g.scale(1,1,.62);const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,(x+w*(.5+p.getX(i)*.455))/1024,1-(y+w*(.5-p.getY(i)*.455))/1024);return g},dR=domo(ROJA),dB=domo(BLAN);
  const rosa=(G,x,y,z,r,q={},g=dR)=>G.put(g,hojas,{x,y,z,e:r,rz:R(0,6),...q,c:0});
  // vela derretida de alto a y radio r; deja su llama y su resplandor
  const vela=(G,x,y,z,a,r=.034,t=.42)=>{const f=[R(0,6),R(0,6)],pf=[[2.1,0],[1.75,.012],[1.12,.03],[1.02,a*.35],[.96,a*.7],[1.05,a*.94],[.86,a],[0,a*.985]],n=9,g=sup(n,pf.length-1,(u,v)=>{const[k,y]=pf[Math.round(v*(pf.length-1))],an=u*PI*2,b=1+(k>1.5?.28:.1)*Math.sin(an*3+f[0])+.06*Math.sin(an*5+f[1]);return[Math.cos(an)*r*k*b,y,Math.sin(an)*r*k*b]});const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setY(i,Math.min(.99,p.getY(i)/a));
   G.put(g,cera,{x,y,z});G.put(llama,fuego,{x,y:y+a+.006,z,c:0});G.luz(x,y+a+.035,z,t)};
  const llama=new THREE.LatheGeometry([[0,0],[.011,.014],[.012,.026],[.006,.048],[0,.07]].map(p=>new THREE.Vector2(...p)),6);
  // montón de velas en el piso: [dx,dz,alto,radio]
  const velas=(l,x,z,L,y=F)=>{const G=grupo(l,{x,y,z});L.forEach(v=>vela(G,v[0],0,v[1],v[2],v[3]||.036,v[4]));if(y==F){let a=0;for(const v of L)a=Math.max(a,Math.hypot(v[0],v[1]));som(l,x,z,a*2+.1,a*2+.1)}};
  // corona de flores: t=0 roja, 1 blanca; el grupo mira hacia +z
  const corona=(G,x,y,z,r,t=0,cinta=1,rx=0)=>{const q=t?[384,0,384,384]:[0,0,384,384],g=rec(r*2.3,r*2.3,q),n=t?8:10,o={c:0,rx};G.put(g,hojas,{x,y,z:z+.02,...o});G.put(g,hojas,{x,y,z:z+.05,...o,rz:1.3,e:.9});G.put(g,hojas,{x,y,z:z+.075,...o,rz:3.1,e:.8});for(let i=0;i<n;i++){const a=i/n*PI*2+.2,s=r*(t?.2:.2)*R(.92,1.1);const yy=Math.sin(a)*r*.68;rosa(G,x+Math.cos(a)*r*.7,y+yy*Math.cos(rx),z+.085+yy*Math.sin(rx),s,{rx},t?dB:dR)}if(cinta)G.put(rec(r*.62,r*.95,[576,832,128,192]),hojas,{x,y:y-r*1.3,z:z+.06,c:0})};
  // eslabones colgados entre dos puntos con panza s
  const esl=new THREE.TorusGeometry(.027,.0085,4,8);esl.scale(1.45,1,1);
  const cadena=(l,A,Bv,s,paso=.062,mt=oxi)=>{const G=grupo(l,{}),a=new THREE.Vector3(...A),b=new THREE.Vector3(...Bv),f=t=>{const p=a.clone().lerp(b,t);p.y-=s*4*t*(1-t);return p};let L=0,k=f(0);const P=[k];for(let i=1;i<=200;i++){const p=f(i/200);L+=p.distanceTo(k);k=p;if(L>=paso){P.push(p);L=0}}
   for(let i=0;i<P.length-1;i++){const d=P[i+1].clone().sub(P[i]).normalize(),m=new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1,0,0),d)),g=esl.clone();g.rotateX(i%2?PI/2+.3:.3);g.applyMatrix4(m);G.put(g,mt,{x:P[i].x,y:P[i].y,z:P[i].z,c:0})}};
  // silla vieja (asiento a .44); rota=1 le faltan una pata y un barrote, rota=2 además el asiento
  const caja2=(a,b,c)=>new THREE.BoxGeometry(a,b,c);
  const silla=(G,rota)=>{const W=.4,D=.38;for(const x of[-1,1]){if(!(rota&&x>0))G.put(caja(.04,.44,.04),mad,{x:x*W*.46,y:.22,z:D*.46});G.put(caja(.042,.95,.042),mad,{x:x*W*.46,y:.475,z:-D*.46});G.put(caja(.025,.03,D),mad,{x:x*W*.46,y:.2,z:0})}
   G.put(caja(W,.03,.025),mad,{y:.25,z:D*.46});for(const z of[-1,1])G.put(caja(W,.055,.03),mad,{y:.4,z:z*D*.46});if(rota==2)palo(G,[-W*.4,.43,-D*.4],[W*.1,.43,D*.45],.06,.02,mad);else G.put(caja2(W+.03,.045,D+.03),cuero,{y:.445});G.put(caja(W,.1,.03),mad,{y:.9,z:-D*.46});G.put(caja(W,.035,.025),mad,{y:.58,z:-D*.46});for(let i=-2;i<=2;i++)if(!(rota&&i==1))G.put(caja(.03,.3,.015),mad,{x:i*.07,y:.73,z:-D*.46})};
  // brazos de hierro con tres velas (aplique y candelabro); y=0 es la base de los brazos
  const brazos=(G,x,y,z,k=1)=>{for(const s of[-1,0,1]){const a=s*.19*k,c=new THREE.QuadraticBezierCurve3(new THREE.Vector3(0,0,0),new THREE.Vector3(s*.17*k,-.13*k,s?0:.05),new THREE.Vector3(a,.07*k,0));if(s)G.put(new THREE.TubeGeometry(c,9,.0095,5),hier,{x,y,z});const yt=y+(s?.07:.12)*k;if(!s)vara(G,[x,y-.05,z],[x,yt,z],.013,.013,hier);G.put(new THREE.CylinderGeometry(.036,.02,.022,9),hier,{x:x+a,y:yt+.01,z});G.put(new THREE.CylinderGeometry(.021,.021,.03,8),hier,{x:x+a,y:yt+.035,z});vela(G,x+a,yt+.045,z,(s?.13:.16)*k,.0165,.5)}};
  const aplique=G=>{G.put(new THREE.SphereGeometry(.045,8,6),hier,{y:0,z:.02});G.put(new THREE.ConeGeometry(.03,.14,7),hier,{y:-.1,z:.03,rx:PI});vara(G,[0,0,.01],[0,-.02,.1],.012,.012,hier);brazos(G,0,0,.1);G.luz(0,.22,.05,1.5,'#7a4212')};
  // ---------- cascarón ----------
  // el piso sigue 2 m más allá de las paredes (losas en espejo) y se apaga hasta el color de fondo: al girar no se ve el borde cortado
  {const O=2,t=tx('vi_piso'),m=B({map:t}),g=new THREE.PlaneGeometry((X+O)*2,(Z+O)*2),u=g.attributes.uv;t.wrapS=t.wrapT=THREE.MirroredRepeatWrapping;t.needsUpdate=true;for(let i=0;i<4;i++)u.setXY(i,.5+(u.getX(i)-.5)*(X+O)/X,.5+(u.getY(i)-.5)*(Z+O)/Z);
   m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>\n{vec2 f=max(abs(vUv-.5)-.5,0.)*vec2(${(X*2).toFixed(2)},${(Z*2).toFixed(2)});float k=1.-smoothstep(0.,${(O*.93).toFixed(2)},length(f));diffuseColor.rgb=mix(vec3(.0018,.0015,.0012),diffuseColor.rgb,k*k);}`)};
   put('piso',g,m,{y:F,rx:-PI/2})}
  const pw=(k,w,o)=>put('piso',new THREE.PlaneGeometry(w,T-F),B({map:tx(k)}),{y:(T+F)/2,...o});
  pw('vi_pared_n',X*2,{z:-Z});pw('vi_pared_s',X*2,{z:Z,ry:PI});pw('vi_pared_o',Z*2,{x:-X,ry:PI/2});pw('vi_pared_e',Z*2,{x:X,ry:-PI/2});
  const gN=grupo('N',{}),gS=grupo('S',{}),gE=grupo('E',{}),gO=grupo('O',{}),gT=grupo('techo',{});
  // postes de las esquinas y de los tornapuntas; soleras altas pegadas a cada pared
  for(const[G,x,z]of[[gN,-X+.07,-Z+.07],[gN,X-.07,-Z+.07],[gS,-X+.07,Z-.07],[gS,X-.07,Z-.07],[gO,-X+.08,1.0],[gE,X-.08,.55]])G.put(caja(.16,T-F,.16),mad,{x,y:(T+F)/2,z});
  gN.put(caja(X*2,.2,.17),mad,{y:T-.1,z:-Z+.09});gS.put(caja(X*2,.2,.17),mad,{y:T-.1,z:Z-.09});gO.put(caja(.17,.2,Z*2),mad,{x:-X+.09,y:T-.1});gE.put(caja(.17,.2,Z*2),mad,{x:X-.09,y:T-.1});
  // tornapuntas (vigas en diagonal)
  palo(gO,[-X+.14,1.02,1.0],[-X+.72,T-.08,1.0],.14,.11,mad);palo(gE,[X-.14,.95,.55],[X-.85,T-.08,.55],.15,.12,mad);
  // vigas del techo que cruzan cerca de la pared de la puerta
  for(const z of[-3.0,-2.2])gN.put(caja(X*2,.19,.16),mad,{y:T-.09,z});
  // techo de yeso, vigas y cadena grande del medio: solo se dibujan con la cámara por debajo del techo (en la vista del teléfono taparían la mesa)
  const dentro=m=>{m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace(/}\s*$/,'if(-dot(viewMatrix[1].xyz,viewMatrix[3].xyz)>1.88)gl_Position=vec4(2.,2.,2.,1.);}')};return m},madT=dentro(mad.clone()),oxiT=dentro(oxi.clone());
  {const t=cvs(256,256,g=>{g.fillStyle='#4a3f2a';g.fillRect(0,0,256,256);for(let i=0;i<420;i++){const x=R(0,256),y=R(0,256),r=R(5,34),c=R()<.5?'26,20,11':'112,97,66';for(const a of[-256,0,256])for(const b of[-256,0,256]){const q=g.createRadialGradient(x+a,y+b,0,x+a,y+b,r);q.addColorStop(0,`rgba(${c},.13)`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x+a-r,y+b-r,r*2,r*2)}}g.strokeStyle='rgba(18,13,7,.75)';for(let i=0;i<9;i++){let x=R(20,236),y=R(20,236);g.beginPath();g.moveTo(x,y);for(let j=0;j<9;j++)g.lineTo(x+=R(-11,11),y+=R(-11,11));g.stroke()}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,3);
   put('techo',new THREE.PlaneGeometry(X*2,Z*2),dentro(B({map:t,color:'#8a7f70'})),{y:T,rx:PI/2,sombra:false});
   for(const z of[1.0,-.65])gT.put(caja(X*2,.17,.2),madT,{y:T-.085,z,c:0});for(const[x,z,l]of[[-1.3,2.35,2.6],[.6,.17,1.5],[-.6,-1.4,1.5]])gT.put(caja(.14,.12,l),madT,{x,y:T-.06,z,c:0});cadena('techo',[-.02,T-.16,1.0],[.86,T-.16,1.0],.40,.066,oxiT)}
  // ---------- pared N: puerta, cortinas, tubos, apliques ----------
  {const x0=-.19,W=1.22,A=2.12,z=-Z+.02;
   gN.put(rec(W,A,[0,784,240,240]),hojas,{x:x0,y:F+A/2,z,c:0});for(const s of[-1,1])gN.put(caja(.1,A+.06,.1),mad,{x:x0+s*(W/2+.04),y:F+A/2,z:z+.03});gN.put(caja(W+.24,.1,.12),mad,{x:x0,y:F+A+.05,z:z+.03});
   for(const s of[-1,1]){const w=v=>v<.6?.60-.40*Math.sin(v/.6*PI/2)**1.6:.20+.16*Math.sin((v-.6)/.4*PI/2),g=sup(44,12,(u,v)=>{const a=w(v);return[s*(W/2+.03-u*a),A-v*(A-.02),.10+.032*Math.sin(u*PI*2*5)*(v<.6&&v>.5?.6:1)+.02*Math.sin(v*5+u*3)]},2.5,1);gN.put(g,tela,{x:x0,y:F,z,c:0});
    gN.put(new THREE.TorusGeometry(.115,.022,5,12),tela,{x:x0+s*(W/2-.07),y:F+A*.4,z:z+.1,rx:PI/2,c:0});
    // guirnalda de tela arriba, dos ondas con pliegues
    gN.put(sup(18,14,(u,v)=>{const c=1-(2*u-1)**2,k=.03+v*.10+c*(.03+v*.24);return[s*(.01+u*(W/2+.05)),A+.05-k,.15+.02*Math.sin(v*PI*2*3.5)+.05*c]},.4,2),tela,{x:x0,y:F,z,c:0});
    gN.put(sup(10,5,(u,v)=>[s*(W/2+.06-u*.17),A+.03-v*(.62-u*.3),.17+.02*Math.sin(u*PI*4)],.8,1),tela,{x:x0,y:F,z,c:0})}
  }
  {const cod=(x,y,z,r,a,q={})=>gN.put(new THREE.TorusGeometry(r,q.g||.05,7,6,PI/2),oxi,{x,y,z,rz:a}),aro=(x,y,z,g,v)=>gN.put(new THREE.CylinderGeometry(g,g,.045,10),oxi,v?{x,y,z}:{x,y,z,rz:PI/2}),z=-Z+.1;
   vara(gN,[-X,1.38,z],[-1.12,1.38,z],.05,.05,oxi,10);cod(-1.12,1.48,z,.1,-PI/2);vara(gN,[-1.02,1.48,z],[-1.02,T-.15,z],.05,.05,oxi,10);aro(-1.62,1.38,z,.064);aro(-1.15,1.38,z,.064);aro(-1.02,1.52,z,.064,1);
   vara(gN,[-.28,1.62,z+.04],[X,1.62,z+.04],.062,.062,oxi,10);cod(-.28,1.74,z+.04,.12,PI,{g:.062});for(const x of[-.2,.62,1.95])aro(x,1.62,z+.04,.077);
   vara(gN,[-1.98,F,z],[-1.98,.82,z],.055,.055,oxi,10);gN.put(new THREE.TorusGeometry(.1,.055,7,8,PI),oxi,{x:-1.88,y:.82,z});for(const y of[-.6,.28,.78])aro(-1.98,y,z,.07,1);vara(gN,[-X,.44,z],[-1.98,.44,z],.042,.042,oxi,9);
   vara(gN,[-1.75,1.38,z],[-1.75,T,z],.014,.014,hier,5);
   vara(gN,[.64,.4,-Z+.03],[.64,T-.1,-Z+.03],.012,.012,hier,5);gN.put(caja(.1,.17,.04),oxi,{x:.64,y:.33,z:-Z+.03})}
  aplique(grupo('N',{x:-1.52,y:.62,z:-Z}));aplique(grupo('N',{x:1.29,y:.6,z:-Z}));
  // corona blanca en su atril, a la derecha de la puerta
  {const G=grupo('N',{x:1.42,y:F,z:-Z+.42,ry:-.12});for(const s of[-1,1])palo(G,[s*.26,0,.06],[s*.05,1.05,-.1],.035,.03,mad);palo(G,[0,0,-.3],[0,.95,-.12],.03,.03,mad);corona(G,0,.62,-.03,.33,1,0,-.12);som('N',1.42,-Z+.4,.55,.4)}
  {const G=grupo('N',{x:-2.2,y:F,z:-Z+.42,ry:.5});silla(G);som('N',-2.2,-Z+.42,.4,.4)}
  velas('N',-1.45,-3.35,[[0,0,.2],[.16,.03,.13],[-.13,.06,.1]]);velas('N',-1.0,-3.4,[[0,0,.13],[-.12,.05,.08]]);
  velas('N',.85,-3.3,[[0,0,.3,.04],[-.15,.04,.17],[.13,.03,.2],[-.3,.1,.14],[.27,.08,.12],[.05,.13,.07]]);
  // ---------- pared O ----------
  corona(grupo('O',{x:-X+.03,y:.98,z:2.55,ry:PI/2}),0,0,0,.31);corona(grupo('O',{x:-X+.03,y:.86,z:-2.45,ry:PI/2}),0,0,0,.27);
  // candelabro de hierro de pie
  {const G=grupo('O',{x:-2.4,y:F,z:1.66,ry:.45});G.put(new THREE.CylinderGeometry(.03,.15,.06,12),hier,{y:.03});G.put(new THREE.SphereGeometry(.035,8,6),hier,{y:.1});vara(G,[0,.05,0],[0,1.42,0],.017,.012,hier);G.put(new THREE.SphereGeometry(.028,8,6),hier,{y:1.15});brazos(G,0,1.42,0,1.15);G.luz(0,1.65,0,1.7,'#6a3a10');som('O',-2.4,1.66,.3,.3)}
  corona(grupo('O',{x:-2.4,y:F,z:2.0,ry:PI/2-.35}),0,.40,0,.35,1,0,-.3);som('O',-2.4,2.0,.35,.6);
  {const G=grupo('O',{x:-2.3,y:F,z:2.70,ry:PI/2-.6});silla(G);som('O',-2.3,2.70,.42,.42)}
  // ramo atado al poste y ramo colgado de la pared
  const ramo=(G,n,w,a)=>{G.put(rec(w*1.35,a*1.2,[768,512,256,256]),hojas,{z:.03,c:0});G.put(rec(w*1.2,a*1.1,[768,512,256,256]),hojas,{z:.06,rz:.8,c:0});for(let i=0;i<n;i++){const t=i*2.4,q=Math.sqrt((i+.5)/n);rosa(G,Math.cos(t)*q*w*.36,Math.sin(t)*q*a*.38,.07+.05*(1-q),.058*R(.9,1.12))}};
  ramo(grupo('O',{x:-X+.17,y:.68,z:1.0,ry:PI/2}),13,.34,.5);
  {const G=grupo('O',{x:-X+.03,y:1.02,z:.1,ry:PI/2});G.put(rec(.42,.63,[0,384,256,384]),hojas,{z:.03,c:0});G.put(rec(.34,.56,[0,384,256,384]),hojas,{z:.08,c:0});rosa(G,0,.1,.1,.05);for(const[x,y]of[[-.1,-.2],[.03,-.23],[.12,-.17],[-.02,-.12]])rosa(G,x,y,.11,.055)}
  // cadena y manguera colgadas junto al poste
  cadena('O',[-X+.2,T-.15,.62],[-X+.2,.98,.6],0);{const c=new THREE.QuadraticBezierCurve3(new THREE.Vector3(-X+.12,T-.12,.88),new THREE.Vector3(-X+.12,1.05,.5),new THREE.Vector3(-X+.12,T-.12,.12));gO.put(new THREE.TubeGeometry(c,14,.014,6),hier)}
  cadena('O',[-X+.2,T-.16,-1.5],[-X+.2,T-.16,-3.0],.42);
  velas('O',-2.1,.8,[[0,0,.24,.042],[.05,-.15,.15,.044]]);velas('O',-2.3,.3,[[0,.1,.17],[.0,-.03,.28],[.1,.0,.14],[-.05,-.18,.25],[.05,-.3,.15]]);velas('O',-2.35,-.55,[[0,0,.2],[.08,.12,.1]]);velas('O',-2.2,-2.45,[[0,0,.3,.042],[.02,.2,.15],[.05,-.16,.2],[-.02,-.32,.12]]);
  // mesita con paño negro, velas y rosas
  {const G=grupo('O',{x:-2.27,y:F,z:3.27,ry:.12}),w=.3,d=.27,H=.55;G.put(caja(w*2+.05,.05,d*2+.05),madO,{y:H-.03});{const g=sup(18,16,(u,v)=>{const x=(u-.5)*2,z=(v-.5)*2,b=Math.min(1,(1-Math.max(Math.abs(x),Math.abs(z)))*5);return[x*(w+.045),H+.006+b*(.007+.007*Math.sin(x*5+z*7+2*Math.sin(z*3))+.004*Math.sin(x*13-z*4)),z*(d+.045)]}),p=g.attributes.position,q=g.attributes.uv;for(let i=0;i<p.count;i++)q.setXY(i,p.getX(i)*1.1+p.getZ(i)*1.5+.12*Math.sin(p.getZ(i)*9),p.getZ(i));G.put(g,tela,{c:0})}
   G.put(sup(64,4,(u,v)=>{const a=u*PI*2,c=Math.cos(a),s=Math.sin(a),k=1/Math.max(Math.abs(c),Math.abs(s)),f=1+v*.12+.05*v*Math.sin(a*16);return[c*k*(w+.045)*f,H+.005-v*(H-.03-.05*Math.sin(a*5)),s*k*(d+.045)*f]},8,1),tela,{c:0});
   vela(G,-.05,H,.05,.24,.05,.5);vela(G,.13,H,.14,.13,.046,.5);for(const[x,z,r]of[[.2,-.05,.05],[.06,.22,.055],[-.18,.18,.055],[-.2,-.1,.045]])rosa(G,x,H+.02,z,r,{rx:-PI/2+.3});som('O',-2.27,3.27,.6,.5)}
  velas('O',-1.75,2.75,[[0,0,.27,.045],[.14,.1,.2,.042],[-.04,.17,.3,.044],[.13,.27,.15,.046]]);
  // la viuda, detrás de la esquina izquierda del fondo de la mesa: se ve también con la cámara derecha
  h.jefe('vi_jefa',-1.0,-2.08,1.88);
  // ---------- pared E: ataúd, retrato, coronas ----------
  const cx=2.06,cz=-.95;
  {const G=grupo('E',{x:cx,y:F,z:cz}),H=.6; // mesa de caballete
   for(let i=0;i<5;i++)G.put(caja(.165,.045,2.06+R(-.05,.05)),mad,{x:-.34+i*.17,y:H-.02,z:R(-.02,.02)});for(const z of[-.88,0,.88]){for(const s of[-1,1])G.put(caja(.085,H-.04,.085),mad,{x:s*.34,y:H/2-.02,z});G.put(caja(.7,.08,.06),mad,{y:H-.09,z});G.put(caja(.66,.06,.05),mad,{y:.17,z})}for(const s of[-1,1])G.put(caja(.05,.09,1.9),mad,{x:s*.35,y:H-.09});som('E',cx,cz,.8,2.);
   // ataúd de seis lados: caja, reborde y tapa en punta de diamante
   const P=[[-.17,.84],[.17,.84],[.31,-.38],[.2,-.86],[-.2,-.86],[-.31,-.38]],pr=(y0,s0,y1,s1,tapa)=>{const V=[],U=[],q=(p,s,y)=>[p[0]*s,y,p[1]*(s>1?1+(s-1)*.4:1-(1-s)*.5)];let u=0;P.forEach((a,i)=>{const b=P[(i+1)%6],l=Math.hypot(a[0]-b[0],a[1]-b[1]),A=q(a,s0,y0),B_=q(b,s0,y0),C=q(b,s1,y1),D=q(a,s1,y1),t=(y1-y0)*2+.1;V.push(...A,...B_,...C,...A,...C,...D);U.push(u,0,u+l,0,u+l,t,u,0,u+l,t,u,t);u+=l});if(tapa)for(let i=1;i<5;i++)for(const k of[0,i,i+1]){const v=q(P[k],s1,y1);V.push(...v);U.push(v[2]*.9,v[0]*1.8)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.computeVertexNormals();return g},y=H+.005;
   G.put(pr(y,.9,y+.27,1),caoba);G.put(pr(y,.98,y+.035,.98,1),caoba);G.put(pr(y+.27,1.09,y+.31,1.09,1),caoba);G.put(pr(y+.31,1.02,y+.40,.66,1),caoba);G.put(pr(y+.40,.62,y+.415,.6,1),caoba);
   for(const s of[-1,1])for(const z of[-.05,.45]){const x=.31-(z+.38)*.115;G.put(new THREE.TorusGeometry(.042,.009,5,10),oxi,{x:s*(x*.99),y:y+.13,z,ry:PI/2});G.put(caja(.02,.05,.05),oxi,{x:s*x*.98,y:y+.18,z})}
   // rosas rojas sobre el ataúd
   for(const[z,r,q]of[[-.3,.78,0],[-.05,.66,1],[-.52,.6,2]])G.put(rec(r,r*1.1,[768,512,256,256]),hojas,{y:y+.43+q*.012,z,rx:-PI/2,rz:q,c:0});for(let i=0;i<22;i++){const t=i*2.4,q=Math.sqrt((i+.5)/22);rosa(G,Math.cos(t)*q*.25,y+.44+.11*(1-q*q),-.28+Math.sin(t)*q*.39,.064*R(.9,1.12),{rx:-PI/2+Math.sin(t)*q*.6,ry:0})}
   // encajes negros y velas sobre la mesa
   G.put(encaje(.7,.27,3),hojas,{x:.08,y:H-.13,z:1.07,c:0});G.put(encaje(.9,.3),hojas,{x:-.46,y:H-.145,z:.5,ry:-PI/2,c:0});vela(G,.3,H,.93,.2,.045,.5);vela(G,.17,H,.96,.1,.04,.45);for(const[x,z]of[[-.32,.72],[-.36,.86],[-.28,.93]])rosa(G,x,H+.03,z,.052,{rx:-PI/2+.5})}
  // retrato del difunto en su atril, a la cabecera del ataúd
  {const G=grupo('E',{x:2.12,y:.42,z:-2.12,ry:-.3,rx:-.1});G.put(rec(.62,.78,[256,384,320,400]),hojas,{z:.032,c:0});G.put(caja(.6,.76,.05),madO,{});for(const s of[-1,1])palo(G,[s*.3,-1.27,.1],[s*.12,.3,-.05],.035,.03,mad)}
  corona(grupo('E',{x:X-.03,y:.95,z:-2.55,ry:-PI/2}),0,0,0,.33);corona(grupo('E',{x:X-.03,y:.82,z:-.45,ry:-PI/2}),0,0,0,.4);
  // tubo grueso junto al techo
  vara(gE,[X-.28,1.6,-Z],[X-.28,1.6,Z],.075,.075,oxi,10);for(const z of[-2.6,-1.,1.2])gE.put(new THREE.CylinderGeometry(.092,.092,.05,10),oxi,{x:X-.28,y:1.6,z,rx:PI/2});
  // taco apoyado en el canto de la mesa del ataúd
  vara(gE,[1.6,F,.44],[1.86,.42,-.27],.017,.008,La({color:'#8a6a44',emissive:'#1e1408'}),8);vara(gE,[1.6,F+.002,.44],[1.675,-.484,.235],.0185,.0155,cuero,8);
  // sillas rotas: una acostada adelante y restos de otra al fondo
  {const G=grupo('E',{x:1.95,y:F+.21,z:1.55,ry:-.75,rx:-PI/2});silla(G,1);som('E',1.8,1.5,.6,.7)}
  {const G=grupo('E',{x:1.62,y:F+.2,z:-2.62,ry:.9,rz:PI/2});silla(G,2);som('E',1.6,-2.6,.6,.45)}
  aplique(grupo('E',{x:X,y:.62,z:1.9,ry:-PI/2}));
  velas('E',1.55,-2.1,[[0,0,.1],[.08,-.12,.17],[-.03,-.17,.2]]);velas('E',1.45,-.05,[[0,0,.2,.04],[.1,-.12,.28,.042],[.12,.06,.27,.045]]);velas('E',2.3,.95,[[0,0,.27,.045],[-.16,.05,.15,.04]]);velas('E',2.2,2.5,[[0,0,.3,.045],[.15,.12,.18],[-.13,.1,.14],[.05,.22,.1]]);
  // ---------- pared S (no sale en la foto) ----------
  aplique(grupo('S',{x:.2,y:.62,z:Z,ry:PI}));corona(grupo('S',{x:-1.15,y:.9,z:Z-.03,ry:PI}),0,0,0,.36);corona(grupo('S',{x:1.45,y:F,z:Z-.24,ry:PI}),0,.42,0,.36,1,0,-.3);
  {const G=grupo('S',{x:-.1,y:F,z:Z-.35,ry:PI+.3});silla(G)}
  {const G=grupo('S',{x:1.45,y:1.12,z:Z-.03,ry:PI});G.put(rec(.42,.63,[0,384,256,384]),hojas,{z:.03,c:0});for(const[x,y]of[[-.1,-.2],[.03,-.23],[.12,-.17],[0,.1]])rosa(G,x,y,.09,.055)}
  velas('S',.9,3.35,[[0,0,.27,.04],[.14,-.06,.16],[-.14,-.05,.2],[-.26,-.1,.1]]);velas('S',-.5,3.4,[[0,0,.2],[-.13,-.05,.13]]);cadena('S',[-2.2,T-.2,Z-.25],[-.4,T-.2,Z-.25],.4);
  // ---------- bombillo y cadenas junto a la puerta ----------
  {const G=grupo('N',{x:-1.85,y:0,z:-2.2});vara(G,[0,1.15,0],[0,T-.1,0],.007,.007,cuero,5);G.put(new THREE.CylinderGeometry(.022,.032,.09,9),cuero,{y:1.12});G.put(new THREE.SphereGeometry(.068,12,9),B({color:'#fff0b4'}),{y:1.02,c:0});G.put(new THREE.CylinderGeometry(.028,.045,.05,10),B({color:'#ffe09a'}),{y:1.07,c:0});G.luz(0,1.03,0,1.1,'#ffc060')}
  cadena('N',[-.95,T-.16,-2.2],[.75,T-.1,-2.2],.5);cadena('N',[.7,T-.16,-3.0],[2.2,T-.16,-3.0],.42);
  // ---------- pétalos y rosas caídas ----------
  {const V=[],U=[],N=[],p=(x,z,s)=>{const a=R(0,6.3),t=R(.004,.012),q=(R()*4|0),u0=(578+(q&1)*64)/1024,v0=1-(514+(q>>1)*64)/1024,c=Math.cos(a)*s,k=Math.sin(a)*s,e=R(-.35,.35)*s,E=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[x+c*i-k*j,F+t+Math.max(0,i*e+.004),z+k*i+c*j,u0+(i+1)*30/1024,v0-(j+1)*30/1024]);for(const i of[0,2,1,0,3,2]){V.push(E[i][0],E[i][1],E[i][2]);U.push(E[i][3],E[i][4]);N.push(0,1,0)}},
    libre=(x,z)=>Math.abs(x)<X-.06&&Math.abs(z)<Z-.06;
   // montones: [x,z,radio x,radio z,cantidad]
   for(const[x,z,a,b,n]of[[-1.95,1.7,.45,.75,330],[-1.6,2.9,.5,.5,190],[-2.1,.4,.35,.6,170],[-1.9,-.9,.45,.8,80],[-1.9,-2.7,.5,.5,70],[.9,-2.9,.6,.4,200],[-.4,-2.9,.8,.4,50],[1.5,-.2,.32,.8,230],[1.65,1.3,.45,.6,260],[1.9,2.6,.5,.6,100],[.4,2.9,1.,.5,110],[1.5,-1.9,.4,.6,90]])for(let i=0;i<n*.62;i++){const g=()=>(R()+R()+R()-1.5)*1.15,q=x+g()*a*1.4,w=z+g()*b*1.4;libre(q,w)&&p(q,w,R(.030,.046))}
   for(let i=0;i<170;i++)p(R(-X+.1,X-.1),R(-Z+.1,Z-.1),R(.027,.040));
   // unos pocos pasan la línea de las paredes, para que el montón no termine en raya cuando la pared se esconde
   for(let i=0;i<200;i++){const x=R(-X-.9,X+.9),z=R(-Z-.9,Z+.9);(Math.abs(x)>X+.06||Math.abs(z)>Z+.06)&&p(x,z,R(.027,.038))}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));
   put('piso',g,hojas,{contorno:false});
   const G=grupo('piso',{});for(const[x,z,a]of[[-1.45,.9,.4],[-1.2,1.75,2.2],[1.35,.75,3.6],[1.4,-.75,1.],[.35,2.1,5.],[-.6,2.3,.9],[.6,-2.2,2.8],[-1.35,-2.2,4.]])G.put(rec(.34,.34,[576,640,192,192]),hojas,{x,y:F+.013,z,rx:-PI/2,rz:a,c:0});
   for(const[x,z]of[[-1.75,1.95],[-1.8,1.3],[-1.55,.35],[1.35,.45],[1.38,1.15],[1.3,1.75],[1.35,-.45],[-1.5,2.2],[.5,-2.7],[1.2,-2.55]])rosa(G,x,F+.012,z,.055,{rx:-PI/2+R(-.4,.4)})}
 }};
