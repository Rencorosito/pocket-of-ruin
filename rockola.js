// LA ROCKOLA Y SU MESITA: una en cada cuarto. Lo que tienes son figuritas (figuras.js) puestas en las gradas de la mesita.
// ROCK.arma(h) las construye una vez, ROCK.va(cuarto,luz) las coloca, ROCK.pinta({...}) pone las figuras, ROCK.paso(t) las anima.
// Lugares: a0-a8 artefactos puestos, c0-c2 guardados, d0-d2 bebidas
(()=>{
let tuC,tuT,cu,plato,brazo,cora,brasa,llamas=[],quij,nD,suena=0;
let T,H,g,mesa,face,cv,cx,tex,disco,etq,sel,halo,nA,nB,nC,caja,cajaM,aros,mf,fig={},el='',gol='',luz='#ffb45a',ult='',fl=0,v;
const AN=.82,PI=Math.PI,
// x, z, giro. y es el piso del cuarto
SITIO={_:[-1.18,-2.5,.3],relojero:[-1.12,-2.55,.3],viuda:[-1.12,-2.5,.3],arbitro:[-1.1,-2.72,.28],cobrador:[-1.1,-2.5,.3],banquera:[-1.12,-2.5,.3],ocho:[-1.12,-2.45,.3]},
// la mesita va a la derecha de la rockola: x desde la rockola, z desde la rockola
MX=1.27,MZ=-.02,ALTO=[.78,.68,.58],TAM=.228,LUG={};
for(let i=0;i<9;i++)LUG['a'+i]=i<5?[(i-2)*.262,ALTO[0],-.215,TAM]:[(i-6.5)*.262,ALTO[1],0,TAM];
for(let i=0;i<3;i++){LUG['d'+i]=[-.53+i*.19,ALTO[2],.215,TAM*.8];LUG['c'+i]=[.15+i*.19,ALTO[2],.215,TAM*.72]}
const ROCK=window.ROCK={g:null,
arma(h){H=h;T=h.THREE;g=ROCK.g=new T.Group();const S=(c,r=.6,m=0,map)=>{const q=new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});if(map)q.map=map;return q},
  mad=S('#b0643a',.5,0,h.tx('r_wood',1,1)),osc=S('#3a2015',.6,0,h.tx('r_wood',1,1)),lat=S('#d9a441',.32,.75),hue=S('#b9a67c',.85),neg=S('#15100d',.9),_=0;
 const p=(geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=o.receiveShadow=true;g.add(o);return o},
  B=(a,b,c)=>new T.BoxGeometry(a,b,c),C=(a,b,l,n=10)=>new T.CylinderGeometry(a,b,l,n);
 const arco=(w,y0,y1)=>{const s=new T.Shape(),r=w/2;s.moveTo(-r,y0);s.lineTo(r,y0);s.lineTo(r,y1);s.absarc(0,y1,r,0,PI,false);s.lineTo(-r,y0);return s};
 // grupo con su propio contorno, para lo que se mueve
 const gr=(pa,x=0,y=0,z=0)=>{const o=new T.Group();o.position.set(x,y,z);pa.add(o);return o},en=(pa,geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0,e)=>{const o=p(geo,m,x,y,z,rx,ry,rz);if(e)o.scale.set(...e);pa.add(o);return o},
  cierra=(G,ms,w=.009)=>{h.junta(G,ms);G.updateMatrixWorld(true);h.contorno(G.children.filter(o=>h.solido(o)&&o.material!==neg),G,w)},S8=(r,a=8,b=6)=>new T.SphereGeometry(r,a,b);
 const roj=S('#7a1420',.35,.15),cera=S('#b8a47c',.7),mar=S('#c8b68c',.6);
 // ---- mueble: zócalo con garras, cuerpo en arco con la cúpula hueca y hombros escalonados
 p(B(1,.05,.58),osc,0,.075,0);p(B(.95,.03,.54),lat,0,.115,0);p(B(.92,.05,.5),osc,0,.15,0);
 for(const a of[-1,1])for(const b of[-1,1]){const x=a*.43,z=b*.22;en(g,S8(.05),lat,x,.045,z,0,0,0,[1,.8,1.1]);for(let i=-1;i<2;i++)p(new T.ConeGeometry(.014,.06,5),hue,x+i*.03,.022,z+b*.05,b*1.9)}
 {const f=arco(AN,.17,1.17),q=new T.Path(),r=.292;q.moveTo(-r,.985);q.lineTo(-r,1.17);q.absarc(0,1.17,r,PI,0,true);q.lineTo(r,.985);q.lineTo(-r,.985);f.holes.push(q);
  const e=new T.ExtrudeGeometry(f,{depth:.38,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:1,curveSegments:16}),u=e.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*1.2,u.getY(i)*1.2);p(e,mad,0,0,-.19)}
 // costillas de latón que abrazan el arco por fuera y molduras de los costados
 for(const z of[-.13,.02]){const P=[];for(let i=0;i<=14;i++){const a=PI-PI*i/14;P.push(new T.Vector3(Math.cos(a)*.424,1.17+Math.sin(a)*.424,z))}p(new T.TubeGeometry(new T.CatmullRomCurve3(P),22,.016,5),lat)}
 for(const s of[-1,1]){for(let i=0;i<3;i++)p(B(.02,.5-.09*i,.05),lat,s*.425,.6-.02*i,-.13+i*.085);p(B(.05,.05,.36),lat,s*.428,.92,0);p(B(.05,.05,.36),lat,s*.428,.27,0)}
 // ---- tubos de luz: vidrio grueso con burbujas que suben por el arco
 tuC=document.createElement('canvas');tuC.width=512;tuC.height=32;tuT=new T.CanvasTexture(tuC);tuT.encoding=T.sRGBEncoding;tuT.wrapS=T.RepeatWrapping;nA=new T.MeshBasicMaterial({map:tuT});nB=new T.MeshBasicMaterial({color:'#4fd0ff'});h.caliente(nA,1.02);h.caliente(nB,1.7);
 const tubo=(w,y0,r,z,m,n=30,l=8)=>{const P=[],q=w/2;P.push(new T.Vector3(-q,y0,z));for(let i=0;i<=14;i++){const a=PI-PI*i/14;P.push(new T.Vector3(Math.cos(a)*q,1.17+Math.sin(a)*q,z))}P.push(new T.Vector3(q,y0,z));const cp=new T.CurvePath();for(let i=1;i<P.length;i++)cp.add(new T.LineCurve3(P[i-1],P[i]));const o=new T.Mesh(new T.TubeGeometry(cp,n,r,l),m);g.add(o);return o};
 tubo(.73,.27,.036,.225,nA,60);tubo(.625,.985,.012,.235,lat,40,6);
 {const ab=(x,y,rz)=>p(new T.TorusGeometry(.041,.0115,6,12),lat,x,y,.225,PI/2,0,0).rotation.set(PI/2,rz,0);for(const s of[-1,1]){for(const y of[.27,.56,.985])ab(s*.365,y,0);p(C(.05,.055,.05,10),lat,s*.365,.245,.225)}
  for(const a of[.62,1.05,PI-1.05,PI-.62]){const o=p(new T.TorusGeometry(.041,.0115,6,12),lat,Math.cos(a)*.365,1.17+Math.sin(a)*.365,.225);o.lookAt(o.position.clone().add(new T.Vector3(-Math.sin(a),Math.cos(a),0)))}}
 // ---- cúpula: fondo de rayos, discos en fila, plato inclinado y un brazo de hueso que lleva la aguja
 const fo=(w,a)=>{const c=document.createElement('canvas');c.width=w;c.height=a;const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return{c,x:c.getContext('2d'),t}};
 cu=fo(256,256);{const o=new T.Mesh(new T.PlaneGeometry(.64,.52),new T.MeshBasicMaterial({map:cu.t,color:'#d8d8d8'}));o.position.set(0,1.225,-.12);g.add(o)}
 p(B(.6,.02,.3),roj,0,.985,.02);
 {const vi=[S('#17151a',.35,.1),S('#8a2418',.4),S('#c98f2e',.4)];for(let i=0;i<9;i++){const x=-.23+i*.0575;p(C(.115,.115,.012,18),i%3?vi[0]:vi[1+(i/3|0)%2],x,1.1,-.075,0,0,PI/2)}p(C(.008,.008,.54,6),lat,0,1.1,-.075,0,0,PI/2);h.junta(g,vi)}
 plato=gr(g,0,1.155,.09);plato.rotation.x=-.42;en(plato,C(.045,.075,.05,12),lat,0,0,-.03,PI/2);en(plato,C(.17,.17,.016,26),lat,0,0,-.01,PI/2);cierra(plato,[lat],.006);
 {const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#0d0c0e';x.beginPath();x.arc(128,128,126,0,7);x.fill();for(let r=52;r<122;r+=5){x.strokeStyle=r%3?'#26242a':'#3a3740';x.lineWidth=1.5;x.beginPath();x.arc(128,128,r,0,7);x.stroke()}for(const a of[.5,3.64]){const q=x.createConicGradient?x.createConicGradient(a-.4,128,128):null;if(q){q.addColorStop(0,'#fff0');q.addColorStop(.06,'#ffffff50');q.addColorStop(.12,'#fff0');q.addColorStop(1,'#fff0');x.fillStyle=q;x.beginPath();x.arc(128,128,122,0,7);x.fill()}}
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;disco=new T.Mesh(new T.CircleGeometry(.158,30),new T.MeshBasicMaterial({map:t,color:'#e0e0e0'}));disco.position.z=.004;plato.add(disco);
  const e=document.createElement('canvas');e.width=e.height=96;etq=new T.CanvasTexture(e);etq.encoding=T.sRGBEncoding;etq.c=e;const l=new T.Mesh(new T.CircleGeometry(.062,20),new T.MeshBasicMaterial({map:etq,color:'#e0e0e0'}));l.position.z=.002;disco.add(l)}
 brazo=gr(plato,.225,.06,.04);{const hs=(x,y,z,l,r)=>{const o=en(brazo,C(r*.75,r*.75,l,6),hue,x,y,z,0,0,1.9);const d=[Math.cos(1.9+PI/2)*l/2,Math.sin(1.9+PI/2)*l/2];for(const k of[-1,1])en(brazo,S8(r*1.25,7,5),hue,x+d[0]*k,y+d[1]*k,z)};en(brazo,C(.028,.034,.05,10),lat,0,0,-.02,PI/2);hs(-.065,-.02,.012,.13,.011);hs(-.065,-.02,-.008,.12,.008);en(brazo,B(.036,.03,.018),hue,-.142,-.046,.004,0,0,.33);for(let i=0;i<3;i++)en(brazo,C(.0045,.004,.045,5),hue,-.17-i*.002,-.066+i*.012,0,0,0,1.25+i*.22);en(brazo,new T.ConeGeometry(.005,.022,5),lat,-.186,-.066,-.012,-PI/2);cierra(brazo,[hue,lat],.005)}
 // vidrio: dos brillos en diagonal
 {const c=h.cvs(128,128,x=>{x.fillStyle='#000';x.fillRect(0,0,128,128);const q=x.createLinearGradient(20,0,95,70);q.addColorStop(0,'#000');q.addColorStop(.3,'#000');q.addColorStop(.34,'#8a8a8a');q.addColorStop(.46,'#4a4a4a');q.addColorStop(.48,'#000');q.addColorStop(.56,'#000');q.addColorStop(.58,'#555');q.addColorStop(.63,'#333');q.addColorStop(.65,'#000');x.fillStyle=q;x.fillRect(0,0,128,128)});
  const e=new T.ShapeGeometry(arco(.6,.985,1.17),16),a=e.attributes.position,u=e.attributes.uv;for(let i=0;i<a.count;i++)u.setXY(i,(a.getX(i)+.3)/.6,(a.getY(i)-.985)/.485);const o=new T.Mesh(e,new T.MeshBasicMaterial({map:c,color:'#ffe9c4',transparent:true,opacity:.42,blending:T.AdditiveBlending,depthWrite:false}));o.position.z=.228;o.renderOrder=2;g.add(o)}
 // ---- panel de canciones: caja inclinada con los seis discos del juego
 {const G=gr(g,0,.765,.235);G.rotation.x=-.2;en(G,B(.62,.4,.05),osc,0,0,-.012);for(const s of[-1,1]){en(G,B(.63,.02,.075),lat,0,s*.198,0);en(G,B(.02,.4,.075),lat,s*.306,0,0);for(const q of[-1,1])en(G,S8(.018,7,5),lat,s*.306,q*.198,.036)}cierra(G,[osc,lat],.008);
  cv=document.createElement('canvas');cv.width=768;cv.height=496;cx=cv.getContext('2d');tex=new T.CanvasTexture(cv);tex.encoding=T.sRGBEncoding;tex.anisotropy=8;face=new T.Mesh(new T.PlaneGeometry(.59,.378),new T.MeshBasicMaterial({map:tex,color:'#dcdcdc'}));face.position.z=.0155;G.add(face)}
 // ---- consola: dientes por teclas, dos botones de luz y ranura de fichas
 {const G=gr(g,0,.515,.275);G.rotation.x=.42;en(G,B(.7,.045,.13),osc);en(G,B(.72,.018,.15),lat,0,-.026,0);for(let i=0;i<9;i++){const x=-.2+i*.05;en(G,B(.041,.03,.07),mar,x,.034,-.004);en(G,C(.0205,.0205,.03,9),mar,x,.034,.031)}cierra(G,[osc,lat,mar],.006);nC=new T.MeshBasicMaterial({color:'#ff4a22'});h.caliente(nC,2);for(const s of[-1,1])en(G,S8(.022,9,6),nC,s*.29,.026,.01,0,0,0,[1,.7,1])}
 p(B(.075,.12,.03),lat,.335,.4,.225);p(B(.01,.055,.012),neg,.335,.41,.243);
 // ---- pecho: caja oscura, corazón que late y costillas que lo encierran
 p(B(.6,.27,.02),neg,0,.325,.2);p(B(.64,.022,.07),lat,0,.465,.215);p(B(.66,.03,.09),lat,0,.185,.215);
 cora=gr(g,-.012,.325,.235);{const e=new T.IcosahedronGeometry(.062,1),a=e.attributes.position;for(let i=0;i<a.count;i++){const y=a.getY(i),x=a.getX(i);a.setX(i,x*(y>0?1.15:1+y*7)+(y>.03?Math.sign(x)*.008:0));a.setY(i,y*1.2-(y>.03?.03*(1-Math.min(1,Math.abs(x)/.03)):0))}e.computeVertexNormals();const m=new T.Mesh(e,nC);m.rotation.z=.18;cora.add(m);for(const[x,r]of[[-.018,.3],[.02,-.25]]){const o=new T.Mesh(C(.012,.015,.05,7),nC);o.position.set(x,.075,0);o.rotation.z=r;cora.add(o)}}
 {const c=h.cvs(64,64,x=>{const q=x.createRadialGradient(32,32,2,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(.4,'#777');q.addColorStop(1,'#000');x.fillStyle=q;x.fillRect(0,0,64,64)});brasa=new T.Mesh(new T.PlaneGeometry(.56,.27),new T.MeshBasicMaterial({map:c,color:'#ff3a1c',transparent:true,opacity:.6,blending:T.AdditiveBlending,depthWrite:false}));brasa.position.set(0,.325,.213);g.add(brasa)}
 p(C(.02,.014,.235,7),hue,0,.325,.292);for(let i=0;i<5;i++){const w=[.8,1,1.04,.98,.82][i],y=.425-i*.046;for(const s of[-1,1]){const P=[[.012,y-.012,.292],[.1*w,y-.018,.318],[.2*w,y+.006,.285],[.255*w,y+.03,.222]].map(q=>new T.Vector3(q[0]*s,q[1],q[2]));p(new T.TubeGeometry(new T.CatmullRomCurve3(P),9,.0125,5),hue)}}
 // ---- velas en los hombros
 llamas=[];for(const s of[-1,1]){const x=s*.452;p(C(.052,.03,.03,10),lat,x,.965,.12);p(C(.027,.031,.15,9),cera,x,1.05,.12);p(C(.017,.017,.09,8),cera,x-s*.004,1.02,.165);for(let i=0;i<3;i++)p(C(.007,.009,.05+i*.02,5),cera,x+Math.cos(i*2.1)*.028,1.09-i*.012,.12+Math.sin(i*2.1)*.028);
  const L=gr(g,x,1.125,.12);en(L,new T.ConeGeometry(.014,.055,7),nD||(nD=new T.MeshBasicMaterial({color:'#ffc24a'})),0,.03,0);llamas.push(L)}h.caliente(nD,2);
 // ---- corona: rayos de latón y la calavera que canta
 for(let i=0;i<9;i++){const a=PI*(.08+.84*i/8),l=i%2?.15:.235,o=p(new T.ConeGeometry(.024,l,4),lat,Math.cos(a)*(.13+l/2),1.66+Math.sin(a)*(.13+l/2),0,0,0,a-PI/2);o.scale.z=.5}
 p(new T.TorusGeometry(.135,.014,6,22,PI),lat,0,1.655,.01);p(B(.34,.05,.24),osc,0,1.6,.03);p(B(.38,.022,.27),lat,0,1.58,.03);
 {const K=(pa,geo,m,x,y,z,sx=1,sy=1,sz=1,rx=0,rz=0)=>en(pa,geo,m,x,y,z,rx,0,rz,[sx,sy,sz]),c=gr(g,0,1.715,.085);c.rotation.x=.12;K(c,new T.IcosahedronGeometry(.112,2),hue,0,.03,-.01,1,.95,1.08);K(c,B(.13,.07,.09),hue,0,-.045,.05);for(const s of[-1,1]){K(c,S8(.034,9,7),neg,s*.044,.018,.088,1,1.05,.6);K(c,B(.07,.018,.03),hue,s*.046,.056,.094,1,1,1,0,s*.3);K(c,S8(.022),hue,s*.082,-.022,.07,1,.8,1.2)}K(c,new T.ConeGeometry(.015,.034,3),neg,0,-.02,.105);for(let i=0;i<6;i++)K(c,B(.016,.022,.014),mar,-.042+i*.0168,-.086,.09);cierra(c,[hue,neg,mar],.008);
  for(const s of[-1,1])K(c,S8(.013),nC,s*.044,.018,.106);quij=gr(c,0,-.06,0);K(quij,B(.105,.034,.07),hue,0,-.062,.056);for(const s of[-1,1])K(quij,B(.018,.07,.045),hue,s*.054,-.03,.03);for(let i=0;i<5;i++)K(quij,B(.015,.02,.012),mar,-.032+i*.016,-.04,.086);cierra(quij,[hue,mar],.007)}
 // luz en el piso
 {const c=h.cvs(64,64,x=>{const q=x.createRadialGradient(32,32,2,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(1,'#000');x.fillStyle=q;x.fillRect(0,0,64,64)});halo=new T.Mesh(new T.PlaneGeometry(1.9,1.5),new T.MeshBasicMaterial({map:c,color:luz,transparent:true,opacity:.34,blending:T.AdditiveBlending,depthWrite:false}));halo.rotation.x=-PI/2;halo.position.set(0,.012,.55);g.add(halo);
  if(h.redo){const o=new T.Mesh(new T.PlaneGeometry(1.5,1),new T.MeshBasicMaterial({map:h.redo,transparent:true,opacity:.8,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));o.rotation.x=-PI/2;o.position.y=.007;g.add(o)}}
 h.junta(g,[mad,osc,lat,hue,neg,roj,cera]);g.updateMatrixWorld(true);h.contorno(g.children.filter(o=>h.solido(o)&&o.material!==neg),g,.0105);
 caja=new T.Mesh(B(1.02,1.95,.6),new T.MeshBasicMaterial({visible:false}));caja.position.y=.9;g.add(caja);
 // ---- mesita con tres gradas y tapete
 mesa=ROCK.mesa=new T.Group();{const m=(geo,mt,x,y,z,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(geo,mt);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=o.receiveShadow=true;mesa.add(o);return o},wd=S('#8a4e2c',.55,0,h.tx('r_wood',1,1)),wo=S('#4a2a18',.6,0,h.tx('r_wood',1,1)),pa=S('#3b1a30',.95),br=S('#d9a441',.32,.75);
  m(B(1.44,.05,.74),wd,0,.525,0);m(B(1.36,.09,.66),wo,0,.46,0);for(const x of[-.62,.62])for(const z of[-.28,.28]){m(C(.032,.022,.44,8),wo,x,.22,z);m(new T.SphereGeometry(.04,8,6),wd,x,.4,z);m(new T.SphereGeometry(.03,8,6),br,x,.025,z)}m(B(1.2,.035,.05),wo,0,.13,-.28);
  // cajón con tirador
  m(B(.5,.07,.02),wd,0,.46,.335);m(new T.SphereGeometry(.018,8,6),br,0,.46,.355);
  m(B(1.38,.1,.46),wd,0,.6,-.11);m(B(1.38,.1,.23),wd,0,.7,-.215);
  const te=(y,z,w=1.34)=>{m(B(w,.012,.2),pa,0,y,z);for(const d of[-.098,.098])m(B(w,.015,.008),br,0,y,z+d)};te(ALTO[0]-.024,-.215);te(ALTO[1]-.024,0);te(ALTO[2]-.024,.215);
  // separador entre bebidas y guardados
  m(B(.018,.07,.2),br,-.035,.59,.215);
  h.junta(mesa,[wd,wo,pa,br]);mesa.updateMatrixWorld(true);h.contorno(mesa.children.filter(h.solido),mesa,.009);
  if(h.redo){const o=new T.Mesh(new T.PlaneGeometry(2,1.25),new T.MeshBasicMaterial({map:h.redo,transparent:true,opacity:.8,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));o.rotation.x=-PI/2;o.position.y=.007;mesa.add(o)}
  // aros de latón en los lugares libres
  aros=new T.InstancedMesh(new T.TorusGeometry(.078,.007,5,18),new T.MeshBasicMaterial({color:'#8a6428'}),12);aros.frustumCulled=false;aros.count=0;mesa.add(aros);
  mf=new T.MeshStandardMaterial({vertexColors:true,roughness:.5,envMapIntensity:.5});
  const c=h.cvs(64,64,x=>{const q=x.createRadialGradient(32,32,4,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(.45,'#999');q.addColorStop(1,'#000');x.fillStyle=q;x.fillRect(0,0,64,64)});sel=new T.Mesh(new T.PlaneGeometry(.42,.42),new T.MeshBasicMaterial({map:c,color:'#ffc24a',transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}));sel.rotation.x=-PI/2;mesa.add(sel);
  cajaM=new T.Mesh(B(1.44,1.1,.8),new T.MeshBasicMaterial({visible:false}));cajaM.position.y=.55;mesa.add(cajaM)}
 h.sc.add(g);h.sc.add(mesa);ROCK.va('','#ffb45a')},
va(c,l){if(!g)return;const s=SITIO[c]||SITIO._;mesa.position.set(s[0]+MX,-.85,s[1]+MZ);mesa.updateMatrixWorld(true);g.position.set(s[0],-.85,s[1]);g.rotation.y=s[2];luz=l||'#ffb45a';halo.material.color.set(luz);H.tinta(nB,luz);g.updateMatrixWorld(true)},
// d={arts:[id],caja:[id],dr:[id],n:lugares abiertos,el:lugar elegido,disco:nombre,color:id=>color de la base}
pinta(d){if(!g)return;if(!ROCK.fu){ROCK.fu=1;try{document.fonts.load('700 40px "Roboto Condensed"').then(()=>{ult='';ROCK.ud&&ROCK.pinta(ROCK.ud)}).catch(()=>{})}catch(e){}}ROCK.ud=d;el=d.el||'';const q=JSON.stringify([d.arts,d.caja,d.dr,d.n]),q2=d.disco+luz+(d.lista||[]).join();suena=d.disco?1:.35;
 if(q2!=ult){ult=q2;const K_={blues:'#3f86d8',misa:'#9a5ae0',cadaver:'#d8c48a',matadero:'#c8301e',ruido:'#d88a2a',silencio:'#a8a8a8'};
  // canciones: las que tienes van encendidas y la que suena, enmarcada
  {const c=cx,W=768,A=496,f=c.createLinearGradient(0,0,0,A);f.addColorStop(0,'#4a1d10');f.addColorStop(1,'#1c0b07');c.fillStyle=f;c.fillRect(0,0,W,A);const li=(d.lista||[]).slice(0,6);li.forEach(([id,n,ti],i)=>{const x=18+(i%2)*372,y=16+(i/2|0)*158,w=360,q=146,on=id==d.disco;c.fillStyle=on?'#fff3cf':ti?'#ecdcae':'#6b5a42';c.fillRect(x,y,w,q);c.fillStyle=ti?K_[id]:'#3c3128';c.fillRect(x,y,58,q);c.fillStyle=ti?'#fff6dc':'#8a785c';c.font='700 40px "Roboto Condensed",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('AB'[i%2]+(1+(i/2|0)),x+29,y+q/2);
    c.fillStyle=ti?'#2a170d':'#2c241b';c.textAlign='left';let t=40;const pal=n.toUpperCase().split(' '),corta=()=>{c.font=`700 ${t}px "Roboto Condensed",sans-serif`;const L=[''];for(const p of pal){const z=(L[L.length-1]+' '+p).trim();if(c.measureText(z).width>w-80&&L[L.length-1])L.push(p);else L[L.length-1]=z}return L};let L=corta();while((L.length>3||L.some(l=>c.measureText(l).width>w-78))&&t>22){t-=2;L=corta()}L.forEach((l,k)=>c.fillText(l,x+70,y+q/2+(k-(L.length-1)/2)*t*1.02));
    if(on){c.strokeStyle='#ff5a2a';c.lineWidth=9;c.strokeRect(x+3,y+3,w-6,q-6)}});tex.needsUpdate=true}
  // rayos detrás de los discos
  {const c=cu.x;c.fillStyle='#4a1610';c.fillRect(0,0,256,256);c.save();c.translate(128,190);for(let i=0;i<28;i++){c.rotate(PI/14);c.fillStyle=i%2?'#ffb45a66':luz+'55';c.beginPath();c.moveTo(0,0);c.lineTo(-22,-260);c.lineTo(22,-260);c.fill()}c.restore();const q=c.createRadialGradient(128,170,20,128,150,170);q.addColorStop(0,'#ffd98a88');q.addColorStop(.4,'#0000');q.addColorStop(1,'#000c');c.fillStyle=q;c.fillRect(0,0,256,256);cu.t.needsUpdate=true}
  // vidrio de los tubos: ámbar, rojo y el color de la sala, con burbujas
  {const c=tuC.getContext('2d'),f=c.createLinearGradient(0,0,512,0);[[0,'#e8661a'],[.2,'#f2952a'],[.36,'#e03a18'],[.54,'#a8142e'],[.7,luz],[.86,'#c8401c'],[1,'#e8661a']].forEach(q=>f.addColorStop(...q));c.fillStyle=f;c.fillRect(0,0,512,32);let n=91;const r=()=>(n=n*16807%2147483647)/2147483647;for(let i=0;i<58;i++){c.fillStyle=r()<.5?'#fff6d8cc':'#ffffff66';c.beginPath();c.ellipse(r()*512,r()*32,3+r()*5,2+r()*2.6,0,0,7);c.fill()}tuT.needsUpdate=true}
  const e=etq.c.getContext('2d'),K={blues:'#3f86d8',misa:'#9a5ae0',cadaver:'#d8c48a',matadero:'#c8301e',ruido:'#d88a2a',silencio:'#a8a8a8'};e.fillStyle=d.disco?K[d.disco]||luz:'#6a4a30';e.fillRect(0,0,96,96);e.fillStyle='#1a0c08';e.beginPath();e.arc(48,48,6,0,7);e.fill();e.fillRect(18,26,60,5);e.fillRect(26,66,44,4);etq.needsUpdate=true}
 if(q==ROCK.q)return;ROCK.q=q;const hay={};d.arts.forEach((a,i)=>i<9&&(hay['a'+i]=a));d.caja.slice(0,3).forEach((a,i)=>hay['c'+i]=a);d.dr.slice(0,3).forEach((a,i)=>hay['d'+i]=a);
 const m4=new T.Matrix4(),qx=new T.Quaternion().setFromEuler(new T.Euler(PI/2,0,0));let n=0;for(const c in LUG){const L=LUG[c],id=hay[c];let o=fig[c];if(!id){if(o)o.visible=false,o.id='';if(c[0]=='a'?+c[1]<d.n:c[0]=='c')aros.setMatrixAt(n++,m4.compose(new T.Vector3(L[0],L[1]-.012,L[2]),qx,new T.Vector3().setScalar(L[3]/TAM)));continue}
  if(!o){o=fig[c]=new T.Mesh(undefined,mf);o.receiveShadow=true;mesa.add(o)}if(o.id!=id){o.id=id;o.geometry=FIG.hace(T,id,d.color(id,c));o.nace=performance.now()}o.visible=true;o.position.set(L[0],L[1],L[2]);o.scale.setScalar(L[3])}
 aros.count=n;aros.instanceMatrix.needsUpdate=true},
// un artefacto actuó: su figurita salta y se ilumina
golpe(i){fl=performance.now();gol='a'+i},
// dónde está un lugar, en el mundo
pos(c,s){const L=LUG[c];return(s||new T.Vector3()).set(L[0],L[1]+L[3]*.5,L[2]).applyMatrix4(mesa.matrixWorld)},
// la figurita más cercana a un toque
cerca(x,y,cam,W,Hh,r=30){v=v||new T.Vector3();let m=r,k='';for(const c in fig){if(!fig[c].visible)continue;ROCK.pos(c,v).project(cam);const d=Math.hypot((v.x+1)*W/2-x,(1-v.y)*Hh/2-y);if(d<m){m=d;k=c}}return k},
paso(t){if(!g||!g.visible)return;const w=performance.now(),u=Math.min(1,(w-fl)/520),qt=H.quieto&&H.quieto();disco.rotation.z=-t*.0026*(suena>.5?1:.4);
 // todo late con la música: corazón, tubos, quijada, brazo y velas
 {const s=t/1000,f=(s*1.4)%1,la=(Math.exp(-f*9)+.6*Math.exp(-((f+.76)%1)*11))*(suena>.5?1:.45);if(!qt){tuT.offset.x=-s*.07;cora.scale.setScalar(1+la*.17);brasa.material.opacity=.38+la*.5;quij.rotation.x=suena>.5?Math.max(0,Math.sin(s*8.8)*.5+Math.sin(s*3.1)*.5)*.3:0;brazo.rotation.z=.05+Math.sin(s*.4)*.035;llamas.forEach((L,i)=>{L.scale.set(1+Math.sin(s*13+i*2)*.12,1+Math.sin(s*9.3+i)*.16+Math.sin(s*21+i)*.07,1);L.rotation.z=Math.sin(s*4.1+i*1.7)*.12})}}
 for(const c in fig){const o=fig[c];if(!o.visible)continue;const L=LUG[c],e=c==el,b=c==gol&&u<1?Math.sin(u*PI):0,na=Math.min(1,(w-(o.nace||0))/380),s=L[3]*(qt?1:na<1?1+.35*Math.sin(na*PI)-(1-na)*.6:1)*(1+b*.35+(e?.22:0));o.scale.setScalar(s);o.alza=(o.alza||0)+((e?.05:0)-(o.alza||0))*.2;o.position.y=L[1]+o.alza+b*.13;o.rotation.y=e&&!qt?t*.0016:c==gol&&u<1&&!qt?u*PI*2:0}
 const z=u<1&&LUG[gol]?gol:el,L=LUG[z];if(L){sel.position.set(L[0],L[1]+.004,L[2])}sel.material.opacity=u<1?(1-u)*.95:L?.5+.15*Math.sin(t*.006):0;halo.material.opacity=.3+.05*Math.sin(t*.0031)+(1-u)*.3},
// se esconde si queda entre la cámara y la mesa
ve(low,sx,sz){if(g)g.visible=mesa.visible=!(low&&-sz>.31)},
toca(r){return !!g&&g.visible&&(r.intersectObject(caja).length>0||r.intersectObject(cajaM).length>0)},
// cámara de cerca: la mesita entera arriba (o a la izquierda), con la rockola asomada
cam(c,W,Hh,land){const p=mesa.position,f=c.fov*PI/360,an=land?1.75:1.58,al=(W/Hh)*(land?.5:1),d=Math.max(1.5,an/2/Math.tan(f)/al),y=-.85+.7,q=.62;c.position.set(p.x+.04,y+Math.sin(q)*d,p.z+Math.cos(q)*d);c.lookAt(p.x-.03,y,p.z);c.near=Math.max(.1,d-.75);c.aspect=W/Hh;c.clearViewOffset();land?c.setViewOffset(W,Hh,W*.25,0,W,Hh):c.setViewOffset(W,Hh,0,Hh*.215,W,Hh);c.updateProjectionMatrix();c.updateMatrixWorld()}
}})();
