// ============ LA BARRA Y SUS 8 OBJETOS ============
// Todo comparte una sola textura pintada (8x8 casillas de 32 px) y color por vértice: cada objeto son 1 o 2 dibujos más su contorno.
{
const D=155;                       // pixeles de textura por metro
const CAS={liso:0,madera:1,hueso:2,oxido:3,metal:4,laton:5,hoja:6,canto:7,rejilla:8,ojo:9,ocho:10,cuero:11,pintura:12,tela:13,tabla:14,hoja2:15};
let T,h,col,sem=91,q=1,atl,matP,matD;
const az=(a=0,b=1)=>{sem=(sem*16807)%2147483647;return a+(b-a)*sem/2147483647},ent=(a,b)=>Math.floor(az(a,b+1));
const lerp=(a,b,k)=>a+(b-a)*k,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),suave=x=>x*x*(3-2*x);
const gris=(v,a=1)=>`rgba(${v|0},${v|0},${v|0},${a})`;

function pintaAtlas(g){
 const C=(n,f)=>{const i=CAS[n];g.save();g.translate(i%8*32,(i>>3)*32);g.beginPath();g.rect(0,0,32,32);g.clip();f();g.restore()};
 const R=(c,x,y,w=1,a=1)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w,a)};
 const ruido=(a,b,t=1)=>{for(let y=0;y<32;y+=t)for(let x=0;x<32;x+=t)R(gris(az(a,b)),x,y,t,t)};
 const manchas=(cs,n,mx=5)=>{for(let i=0;i<n;i++)R(cs[ent(0,cs.length-1)],ent(-2,31),ent(-2,31),ent(1,mx),ent(1,3))};
 C('liso',()=>{ruido(214,240,2);manchas([gris(196),gris(250)],22,3)});
 const veta=(a,b)=>{for(let y=0;y<32;y++){let v=az(a,b);for(let x=0;x<32;){const w=ent(3,11);R(gris(v+az(-13,13)),x,y,w);x+=w}}};
 C('madera',()=>{veta(176,238);for(let i=0;i<9;i++)R(gris(125,.8),ent(0,28),ent(0,31),ent(3,10));for(let i=0;i<7;i++)R(gris(255,.7),ent(0,28),ent(0,31),ent(2,6))});
 C('tabla',()=>{veta(165,232);for(let i=0;i<14;i++)R(gris(105,.7),ent(0,28),ent(0,31),ent(3,12));R(gris(60),7,14,3,2);R(gris(60),24,5,2,2)});
 C('hueso',()=>{ruido(222,250,2);manchas(['#c9b184','#d8c59c','#ffffff','#b39a6c'],30,4)});
 C('oxido',()=>{g.fillStyle='#8f8a80';g.fillRect(0,0,32,32);manchas(['#a39d90','#77736b','#8a8478'],60,5);manchas(['#a8542c','#8a4020','#c06a34','#6d3520'],46,5)});
 C('metal',()=>{ruido(196,226,2);for(let i=0;i<16;i++)R(gris(ent(150,255)),ent(0,28),ent(0,31),ent(2,9));manchas(['#a88468'],7,3)});
 C('laton',()=>{ruido(205,238,2);manchas(['#cbb27e','#fff6d8','#bfa36c'],26,4)});
 const hoja=(s)=>{g.fillStyle='#efe2bd';g.fillRect(0,0,32,32);manchas(['#e2d09f','#f6ecd0','#d6bf8a'],24,5);R('#c0594a',s?5:26,0,1,32);for(let y=5;y<30;y+=4){R('#a9b0a4',0,y+1,32);let x=s?7:2;const f=s?28:24;while(x<f-3){const w=ent(2,5);if(az()>.2)R('#3a3440',x,y-1,Math.min(w,f-x),2);x+=w+1}}};
 C('hoja',()=>hoja(0));C('hoja2',()=>{hoja(1);g.fillStyle='#efe2bd';g.fillRect(8,16,20,12);g.strokeStyle='#7c2a22';g.lineWidth=2;g.strokeRect(12,18,10,8);R('#7c2a22',16,21,3,3)});
 C('canto',()=>{for(let y=0;y<32;y++)R(y%2?'#cbb786':'#efe0b4',0,y,32);manchas(['#a8925f'],10,6)});
 C('rejilla',()=>{g.fillStyle='#b89a5c';g.fillRect(0,0,32,32);for(let y=0;y<32;y+=2)for(let x=y%4?0:1;x<32;x+=2)R(az()>.3?'#8a6f3c':'#76592e',x,y);for(let x=6;x<32;x+=8)R('#3b2412',x,0,2,32);R('#3b2412',0,0,32,2);R('#3b2412',0,30,32,2);R('#3b2412',0,0,2,32);R('#3b2412',30,0,2,32)});
 C('ojo',()=>{for(let y=0;y<32;y++)for(let x=0;x<32;x++){const d=Math.hypot(x-15.5,y-15.5),a=Math.atan2(y-15.5,x-15.5);let c=d>13?'#e0b9a0':az()>.85?'#e6dcc8':'#f6efe0';if(d<8.6)c='#3a1a10';if(d<7.6)c=(Math.floor(a*5+20)%2)?'#d8752a':'#b0501c';if(d<5.4)c=(Math.floor(a*4+20)%2)?'#f0b040':'#d8902c';if(d<3.7)c='#0b0706';R(c,x,y)}
  R('#fff',11,10,3,3);for(let i=0;i<9;i++){let a=i*.7+az(0,.4),x=15.5+Math.cos(a)*15,y=15.5+Math.sin(a)*15;for(let k=0;k<5;k++){R('#c0392b',x,y);x-=Math.cos(a)*1.1+az(-.7,.7);y-=Math.sin(a)*1.1+az(-.7,.7)}}});
 C('ocho',()=>{g.fillStyle='#24242a';g.fillRect(0,0,32,32);manchas(['#2e2e36','#1c1c20','#34343c'],40,4);for(let y=0;y<32;y++)for(let x=0;x<32;x++)if(Math.hypot(x-15.5,y-15.5)<8.6)R(az()>.85?'#d8ccaa':'#efe6cc',x,y);
  const k='#17130f';R(k,13,10,6,1);R(k,12,11,2,3);R(k,18,11,2,3);R(k,13,14,6,2);R(k,12,16,2,4);R(k,18,16,2,4);R(k,13,20,6,2)});
 C('cuero',()=>{ruido(196,236,1);manchas([gris(150),gris(170),gris(252)],24,5)});
 C('pintura',()=>{g.fillStyle='#93392b';g.fillRect(0,0,32,32);manchas(['#a1422f','#823026','#8d3527'],60,6);manchas(['#5c3222','#7a4328','#8f8a80','#4a2a1e'],20,4);for(let x=0;x<32;x+=ent(1,4)){R('#6a3824',x,ent(28,31),ent(1,3),4);R('#c9654a',x,0,ent(1,3))}});
 C('tela',()=>{for(let y=0;y<32;y++)for(let x=0;x<32;x++)R(gris((x+y)%4<2?232:178+az(0,20)),x,y)});
}

// una pieza: geometría + casilla + tinte, ya colocada. modo: 0 proyección por caras, 'e' la casilla entera, 'f' de frente (+z), 'a' desde arriba (+y)
function pz(geo,cas,tinte,x=0,y=0,z=0,rx=0,ry=0,rz=0,modo=0){
 const g=geo.index?geo.toNonIndexed():geo.clone(),P=g.attributes.position,n=P.count,U=new Float32Array(n*2),i=CAS[cas],cx=i%8*32+1,cy=(i>>3)*32+1;
 g.computeBoundingBox();const b=g.boundingBox,s=[b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z],mn=[b.min.x,b.min.y,b.min.z],uv=g.attributes.uv,o1=az(),o2=az();
 const pon=(k,u,v)=>{U[k*2]=(cx+cl(u)*30)/256;U[k*2+1]=1-(cy+(1-cl(v))*30)/128};
 if(modo=='e')for(let k=0;k<n;k++)pon(k,uv.getX(k),uv.getY(k));
 else if(modo)for(let k=0;k<n;k++){const a=P.getX(k)/s[0]+.5,c=modo=='f'?P.getY(k)/s[1]+.5:.5-P.getZ(k)/s[2],d=modo=='f'?P.getZ(k):P.getY(k);d<-1e-4?pon(k,.02,.02):pon(k,a,c)}
 else{const A=new T.Vector3(),B=new T.Vector3(),C=new T.Vector3();
  for(let k=0;k<n;k+=3){A.fromBufferAttribute(P,k);B.fromBufferAttribute(P,k+1).sub(A);C.fromBufferAttribute(P,k+2).sub(A);B.cross(C);const w=[Math.abs(B.x),Math.abs(B.y),Math.abs(B.z)],e=w[0]>w[1]&&w[0]>w[2]?0:w[1]>w[2]?1:2;let a=e==0?2:0,c=e==1?2:1;if(s[c]>s[a])[a,c]=[c,a]; // la veta sigue el lado largo
   const la=Math.min(1,s[a]*D/30),lc=Math.min(1,s[c]*D/30);for(let j=0;j<3;j++){const p=[P.getX(k+j),P.getY(k+j),P.getZ(k+j)];pon(k+j,o1*(1-la)+(p[a]-mn[a])/(s[a]||1)*la,o2*(1-lc)+(p[c]-mn[c])/(s[c]||1)*lc)}}}
 g.setAttribute('uv',new T.BufferAttribute(U,2));
 const m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(1,1,1));g.applyMatrix4(m);
 return{g,c:col(tinte)}}
// cose las piezas en una sola malla. sombra = cuánto se oscurece hacia abajo
function cose(pa,L,{linea=.006,sombra=.35,alto=.12,mat=matP,echa=true}={}){
 let n=0;for(const p of L)n+=p.g.attributes.position.count;const A=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2),C=new Float32Array(n*3);let o=0;
 for(const p of L){const a=p.g.attributes;A.set(a.position.array,o*3);N.set(a.normal.array,o*3);U.set(a.uv.array,o*2);const k=a.position.count;for(let i=0;i<k;i++){const y=a.position.getY(i),s=1-sombra*(1-cl(y/alto));C[(o+i)*3]=p.c.r*s;C[(o+i)*3+1]=p.c.g*s;C[(o+i)*3+2]=p.c.b*s}o+=k}
 const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(A,3));G.setAttribute('normal',new T.BufferAttribute(N,3));G.setAttribute('uv',new T.BufferAttribute(U,2));G.setAttribute('color',new T.BufferAttribute(C,3));
 const m=new T.Mesh(G,mat);m.castShadow=echa;m.receiveShadow=true;pa.add(m);if(linea)h.contorno([m],pa,linea);return m}

const REGLA={}; // escala y medidas originales por objeto, para la pantalla acostada
const RX={tacos:-1.71,col:1.68}; // sitio de las repisas en pantalla acostada
let blob,riz,rde,sueltos,lejos,dummy;

BAR.parte({n:'barra',arma(H){h=H;T=h.THREE;const{MESA:M,sc,g:gr,caja,cil,bola,px,snd,BAR:B}=h;
 col=c=>{const k=new T.Color(c),l=k.r*.3+k.g*.59+k.b*.11,f=x=>lerp(x,l,.06)**1.55;return k.setRGB(f(k.r),f(k.g),f(k.b))}; // curva más suave que sRGB: la luz cálida ya satura
 atl=px(256,128,pintaAtlas);atl.minFilter=T.LinearFilter;atl.generateMipmaps=false;
 matP=new T.MeshStandardMaterial({map:atl,vertexColors:true,flatShading:true,roughness:.8});matD=new T.MeshStandardMaterial({map:atl,vertexColors:true,flatShading:true,roughness:.9,side:T.DoubleSide});
 const matB=new T.MeshStandardMaterial({map:atl,vertexColors:true,flatShading:true,roughness:.38,metalness:.25}); // latón y bolas
 const ico=(r,d=1)=>new T.IcosahedronGeometry(r,d),toro=(r,a,n=8,k=5)=>new T.TorusGeometry(r,a,k,n);

 // ---------- la tapa
 const an=M.ancho*2,pr=M.frente-M.atras,W=512,A=118,tx=px(W,A,g=>{
  const R=(c,x,y,w=1,a=1)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w,a)},ton=[[122,82,46],[110,72,40],[130,89,50],[104,68,39],[118,78,43]];
  const filas=6,al=A/filas;for(let f=0;f<filas;f++){const y0=Math.round(f*al),y1=Math.round((f+1)*al);let x=-ent(0,90);
   while(x<W){const l=ent(120,210),c=ton[ent(0,4)],m=az(.95,1.05);for(let y=y0;y<y1;y++){const v=az(.93,1.06);for(let u=0;u<l;){const w=ent(3,14),k=m*v*az(.95,1.04);R(`rgb(${c[0]*k|0},${c[1]*k|0},${c[2]*k|0})`,x+u,y,Math.min(w,l-u));u+=w}}
    for(let i=0;i<9;i++)R('rgba(52,30,16,.36)',x+ent(2,l-14),ent(y0+1,y1-2),ent(4,16));for(let i=0;i<7;i++)R('rgba(190,140,84,.2)',x+ent(2,l-10),ent(y0+1,y1-2),ent(3,10));
    if(az()>.45){const u=x+ent(20,l-20),v=(y0+y1)/2|0;R('rgba(48,27,14,.75)',u-2,v-1,5,3);R('rgba(30,16,8,.9)',u-1,v,3,1);R('rgba(70,42,22,.5)',u-6,v-3,13,1);R('rgba(70,42,22,.5)',u-6,v+3,13,1)}
    R('rgba(42,23,11,.8)',x+l-1,y0,1,y1-y0);R('rgba(180,130,80,.35)',x+l,y0,1,y1-y0);R('#1c0f08',x+3,y0+4,1,1);R('#1c0f08',x+3,y1-5,1,1);R('#1c0f08',x+l-5,y0+4,1,1);R('#1c0f08',x+l-5,y1-5,1,1);x+=l}
   if(f)R('#2c180c',0,y0,W,1),R('rgba(176,126,76,.2)',0,y0+1,W,1)}
  // manchas de trago, aros de vaso, rayones, quemaduras
  const disco=(x,y,r,c,p=.8)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const d=Math.hypot(i,j);if(d<r-az(0,r*.35)&&az()<p)R(c,x+i,y+j)}},
  aro=(x,y,r,c)=>{x|=0;y|=0;for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++)if(Math.abs(Math.hypot(i,j)-r)<.62&&az()>.1)R(c,x+i,y+j)};
  const mx=x=>(x/an+.5)*W,mz=z=>(z-M.atras)/pr*A;
  for(const[x,z,r]of[[.02,.36,11],[-.62,.5,9],[.3,.33,7],[-1.6,.2,14],[1.7,.4,12],[1,.05,9],[-.95,.6,8],[2.1,.1,12],[-2.2,.45,13]])disco(mx(x),mz(z),r,'rgba(40,20,10,.34)');
  for(const[x,z]of[[.05,.4],[.09,.43],[-.17,-.02],[.22,.3],[.16,-.2],[-1.35,.3],[-1.28,.33],[1.4,.35],[.62,.5],[-.6,.02],[1.95,.3],[-1.9,.0],[-.52,.36]])aro(mx(x),mz(z),4.6,'rgba(38,19,9,.55)');
  for(let i=0;i<46;i++){let x=ent(0,W),y=ent(2,A-3);const dx=az(-1,1),dy=az(-.5,.5),n=ent(5,18),c=az()>.4?'rgba(208,160,104,.28)':'rgba(38,20,10,.6)';for(let k=0;k<n;k++)R(c,x+=dx,y+=dy)}
  for(const[x,z]of[[-.24,.42],[.27,.6],[1.6,-.05],[-1.05,.0]]){R('#140a06',mx(x),mz(z),3,2);R('rgba(20,10,6,.5)',mx(x)-1,mz(z)-1,5,4)}
  for(let x=0;x<W;x++){R('rgba(20,10,5,.55)',x,0,1,ent(1,3));if(az()>.35)R('rgba(214,166,108,.45)',x,A-1-ent(0,1),1,2)}});
 const tapa=gr(sc),mt=new T.MeshStandardMaterial({map:tx,roughness:.8,color:new T.Color(.57,.63,.87)}),pl=new T.PlaneGeometry(an,pr-.02);
 h.m(tapa,pl,mt,0,M.y,(M.frente+M.atras-.02)/2,-Math.PI/2).castShadow=false;
 // canto grueso, moldura y tablas del frente
 {const L=[],largo=[1.05,1.3,.9,1.25,.7];let x=-an/2;for(const l of largo){L.push(pz(caja(l-.004,.012,.03),'madera','#8d6a48',x+l/2,.99,M.frente-.02,.7),pz(caja(l-.004,.092,.03),'madera',['#6f5338','#644a32','#765a3e'][L.length%3],x+l/2,.94,M.frente-.012));x+=l}
  L.push(pz(caja(an,.09,.03),'madera','#574030',0,.94,M.atras+.01),pz(caja(an,.045,.05),'madera','#4a3526',0,.873,M.frente-.05));
  cose(tapa,L,{sombra:0,linea:.008});
  const F=[];let i=0;for(let x=-an/2+.09;x<an/2;x+=.18,i++){const c=['#4c3a2a','#413224','#54402e','#47362a'][(i*7+(i>>1))%4];F.push(pz(caja(.174,.78,.03),'tabla',c,x,.47,M.frente-.1+(i%3)*.006,0,0,(i%5-2)*.002),pz(caja(.012,.012,.01),'liso','#1a100a',x-.05,.8,M.frente-.076),pz(caja(.012,.012,.01),'liso','#1a100a',x+.05,.8,M.frente-.076))}
  F.push(pz(caja(an,.14,.05),'madera','#3d2614',0,.07,M.frente-.08),pz(caja(an,.8,.01),'liso','#140c07',0,.45,M.frente-.125));cose(tapa,F,{sombra:.6,alto:.8,linea:0})}

 // ---------- repisas que levantan los tacos y la colección, como en la referencia
 const repisa=(V)=>{const G=gr(sc),L=[];for(const[x,w,e]of V)for(const[a,b,c,cas,t,X,Y_,Z]of[[w,.024,.25,'madera','#7e5c40',0,-.012,0],[w-.03,.12,.02,'tabla','#543c28',0,-.08,.1],[.03,.13,.23,'madera','#694c34',-w/2+.02,-.08,0],[.03,.13,.23,'madera','#694c34',w/2-.02,-.08,0]])L.push(pz(caja(a,b,c*e),cas,t,x+X,Y_+.145,Z*e));cose(G,L,{sombra:.45});return G};
 riz=repisa([[-.498,.46,1],[.52,.34,1]]);rde=repisa([[RX.tacos,.66,1.35],[RX.col,.5,1.35]]); // de pie y acostada

 // ---------- objetos
 const O=(k,g,de,ac,alto,fondo,al,base=0,e=1.35)=>{REGLA[k]={alto,fondo,e};let ult=0,a=9;B.objeto(k,{g,de,ac,alto,base,fondo,al(t,dt,o){if(o.tq>ult+.01||o.tq>.95&&ult<.9)a=0;a+=dt;ult=o.tq;al(t,dt,o,a)}})};
 // golpe de resorte: arranca en el mismo cuadro del toque y se apaga solo
 const res=(a,f,d)=>a<3?Math.sin(a*f)*Math.exp(-a*d):0;

 {// TACOS: soporte con taco de hueso y taco común
  const g=gr(sc),L=[pz(caja(.35,.02,.14),'madera','#6d4526',0,.01,0)];
  for(const s of[-1,1])L.push(pz(caja(.026,.085,.03),'madera','#8a5a32',s*.115,.06,-.035),pz(caja(.026,.02,.012),'madera','#8a5a32',s*.115,.108,-.05),pz(caja(.026,.02,.012),'madera','#8a5a32',s*.115,.108,-.019),pz(caja(.026,.035,.035),'madera','#8a5a32',s*.115,.035,.04),pz(caja(.03,.006,.02),'laton','#c89a48',s*.115,.022,.062));
  // taco común: mango azul, madera clara, virola y tiza
  const y=.062,z=.04,ry=Math.PI/2;for(const[x0,x1,r0,r1,c,t]of[[-.19,-.178,.013,.014,'liso','#1d1a18'],[-.178,-.09,.0135,.0125,'tela','#4f7fa0'],[-.09,-.078,.0135,.0135,'laton','#d8a850'],[-.078,.155,.0118,.0078,'madera','#d69a58'],[.155,.176,.0082,.0082,'hueso','#f4ead0'],[.176,.19,.0085,.0078,'liso','#4fa8d8']])L.push(pz(cil(r1,r0,x1-x0,7),c,t,(x0+x1)/2,y,z,0,0,-ry));
  cose(g,L,{sombra:.3,alto:.08});
  const b=gr(g,0,.128,-.035),H=[],n=12;for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,x=u*.142,yy=u*u*.022-.012,a=u*.3;H.push(pz(caja(.0165,.026,.028),'hueso',i%2?'#e2d3a6':'#d3c08e',x,yy,0,0,0,a),pz(caja(.008,.018,.009),'hueso','#c9b480',x-Math.sin(a)*.02,yy+.02,-.003,0,0,a-.25),pz(caja(.008,.008,.05),'hueso','#c9b480',x,yy+.002,0,0,0,a),pz(caja(.01,.018,.018),'hueso','#96814f',x+.0118,yy,0,0,0,a))}
  for(const s of[-1,1])H.push(pz(caja(.03,.018,.02),'hueso','#e2d3a6',s*.158,.014,0,0,0,s*.35),pz(ico(.017,0),'hueso','#eadcb2',s*.18,.034,.004),pz(ico(.017,0),'hueso','#e2d3a6',s*.186,.01,-.002));
  cose(b,H,{sombra:0});
  O('tacos',g,[-.478,-.26],[RX.tacos,-.21],.215,.002,(t,dt,o,a)=>{const r=q*Math.max(0,Math.sin(t*.9))**24;b.position.y=.128+Math.abs(res(a,9,3.2))*.05+r*.004*Math.abs(Math.sin(t*38));b.rotation.x=res(a,14,3)*.9;b.rotation.z=res(a,20,3.4)*.2+r*.02*Math.sin(t*38);b.rotation.y=res(a,11,3)*.12},.145)}

 {// COLECCIÓN: el ojo dentro de una campana de vidrio
  const g=gr(sc),L=[pz(cil(.098,.106,.024,8),'madera','#5a3520',0,.012,0,0,.39),pz(cil(.088,.094,.012,8),'laton','#c08f42',0,.03,0,0,.39),pz(cil(.018,.034,.024,6),'laton','#a87a38',0,.046,0)];
  for(let i=0;i<4;i++){const a=i*Math.PI/2+.78;L.push(pz(caja(.01,.036,.01),'laton','#c08f42',Math.cos(a)*.036,.068,Math.sin(a)*.036,Math.sin(a)*.5,0,-Math.cos(a)*.5))}
  L.push(pz(ico(.014,0),'laton','#d8a850',0,.232,0),pz(cil(.02,.026,.008,6),'laton','#c08f42',0,.22,0));
  cose(g,L,{sombra:.25});
  const c=gr(g,0,.122,0),ojo=gr(c);c.rotation.x=-.3;cose(ojo,[pz(ico(.056,2),'ojo','#ffffff',0,0,0,0,0,0,'f')],{sombra:0,linea:0,mat:matB});
  const pa=gr(c);cose(pa,[pz(new T.SphereGeometry(.061,10,4,0,Math.PI*2,0,Math.PI/2),'cuero','#8a4436')],{sombra:0,linea:0});
  const vt=px(32,32,k=>{k.clearRect(0,0,32,32);k.fillStyle='rgba(190,215,200,.10)';k.fillRect(0,0,32,32);k.fillStyle='rgba(245,250,230,.62)';k.fillRect(3,5,2,18);k.fillRect(6,5,1,9);k.fillStyle='rgba(235,245,225,.34)';k.fillRect(19,3,1,22);k.fillRect(27,6,2,12);k.fillStyle='rgba(225,240,220,.4)';k.fillRect(0,30,32,2);k.fillRect(0,0,32,1)}),vid=B.vidrioBarra=new T.MeshBasicMaterial({map:vt,transparent:true,depthWrite:false,color:'#d8d2b4'});
  const pf=[[.088,.036],[.088,.15],[.08,.184],[.056,.208],[.018,.218]].map(p=>new T.Vector2(...p)),v=new T.Mesh(new T.LatheGeometry(pf,8,.39),vid);v.renderOrder=2;g.add(v);
  let mx=0,my=0,sx=0,sy=0,sig=0,pes=0,prox=2;
  O('col',g,[.49,-.25],[RX.col,-.21],.25,-.05,(t,dt,o,a)=>{if(t>sig){sig=t+az(.6,2.4);sx=az(-.75,.75);sy=az(-.3,.45)}
   const S=B.S,k=S.toco&&S.t-S.toco.t<1.6;let x=sx*q,y=sy*q;if(a<1.5)x=0,y=.15;else if(k&&S.toco.k!='col'){x=-.75;y=.5}
   const f=1-Math.exp(-dt*16);mx+=(x-mx)*f;my+=(y-my)*f;ojo.rotation.set(my+(a<.7?-suave(cl(a/.6))*Math.PI*2:0),mx+res(a,30,5)*.25,0);
   if(a<.8)pes=0;else if(t>prox){prox=t+(az()>.75?.32:az(2.2,5.5));pes=1}pes=Math.max(0,pes-dt*5.5);const p=q*Math.sin(pes*Math.PI),ab=a<1.3?-1.5:-1.05-my*-.25;pa.rotation.x=lerp(ab,.75,p);c.position.y=.122+Math.abs(res(a,16,4))*.02},.145)}

 {// TALLER: caja de herramientas oxidada
  const g=gr(sc),L=[pz(caja(.27,.1,.012),'pintura','#ffffff',0,.055,.069,0,0,0,'e'),pz(caja(.27,.1,.012),'pintura','#c8b0a8',0,.055,-.069),pz(caja(.012,.1,.13),'pintura','#d8c0b8',-.129,.055,0),pz(caja(.012,.1,.13),'pintura','#d8c0b8',.129,.055,0),pz(caja(.26,.01,.14),'oxido','#5a4a40',0,.012,0),pz(caja(.246,.004,.126),'liso','#1c1410',0,.07,0),
   pz(caja(.276,.012,.018),'oxido','#e0c8b8',0,.104,.069),pz(caja(.034,.036,.01),'laton','#d0a050',0,.082,.079),pz(caja(.012,.014,.012),'liso','#2a1c12',0,.076,.081)];
  for(const s of[-1,1])L.push(pz(caja(.022,.104,.016),'oxido','#c8a898',s*.124,.054,.071),pz(cil(.005,.005,.008,6),'metal','#e8e0d0',s*.124,.03,.081,1.57),pz(cil(.005,.005,.008,6),'metal','#e8e0d0',s*.124,.084,.081,1.57));
  // herramientas: martillo, llave y destornillador asoman
  const K=[pz(caja(.02,.13,.016),'madera','#d08f4c',-.055,.028,0,0,0,.42),pz(caja(.078,.032,.032),'metal','#b4b8bc',-.084,.096,0,0,0,.42),pz(caja(.02,.042,.042),'metal','#d0d4d8',-.121,.079,0,0,0,.42),pz(caja(.03,.018,.03),'metal','#8c9094',-.043,.114,0,0,0,.62)];
  const ll=[[.018,.11,0,0,0],[.05,.02,0,.055,0],[.017,.034,-.019,.078,.12],[.017,.034,.019,.078,-.12]];for(const[w,l,x,y,r]of ll){const c=Math.cos(-.35),s=Math.sin(-.35);K.push(pz(caja(w,l,.014),'metal','#a9b4ba',.05+x*c-y*s,.03+x*s+y*c,.012,0,0,r-.35))}
  K.push(pz(cil(.011,.013,.05,6),'liso','#d8a02c',.004,.062,-.02,-.2),pz(cil(.004,.004,.05,5),'metal','#c0c0c0',.004,.02,-.012,-.2));for(const p of K)p.g.translate(0,.075,.01);cose(g,[...L,...K],{sombra:.35,alto:.1});
  const ta=gr(g,0,.106,-.072);cose(ta,[pz(caja(.274,.012,.14),'pintura','#f0dcd4',0,.02,.068,0,0,0,'e'),pz(caja(.274,.026,.01),'pintura','#d8c0b8',0,.008,.136),pz(caja(.01,.026,.136),'pintura','#d8c0b8',-.132,.008,.068),pz(caja(.01,.026,.136),'pintura','#d8c0b8',.132,.008,.068),pz(caja(.01,.022,.012),'metal','#b8b0a4',-.045,.034,.068),pz(caja(.01,.022,.012),'metal','#b8b0a4',.045,.034,.068),pz(caja(.1,.01,.014),'metal','#ccc4b4',0,.048,.068)],{sombra:0});
  O('taller',g,[-.43,.085],[-1.16,.05],.236,.07,(t,dt,o,a)=>{const r=q*Math.max(0,Math.sin(t*.7+2))**30;ta.rotation.x=-2.2+Math.abs(res(a,15,3))*.75+r*.05*Math.sin(t*44)})}

 {// LIBRETA: libro de cuentas abierto
  const g=gr(sc),c=gr(g);c.rotation.x=.1;const L=[pz(caja(.262,.01,.184),'cuero','#6e2c20',0,.012,0),pz(caja(.02,.014,.186),'cuero','#4a1c14',0,.012,0)];
  for(const s of[-1,1]){L.push(pz(caja(.118,.02,.164),'canto','#f4e8c4',s*.061,.027,0,0,0,s*-.05),pz(new T.PlaneGeometry(.118,.164),s<0?'hoja':'hoja2','#e2dac6',s*.0615,.0378,0,-Math.PI/2,s*.05,0,'e'));for(const z of[-1,1])L.push(pz(caja(.022,.013,.022),'laton','#c49544',s*.121,.012,z*.082))}
  L.push(pz(caja(.008,.003,.06),'liso','#b8322a',.012,.036,.098,.25),pz(cil(.0055,.0055,.13,6),'liso','#dca02c',.075,.047,.018,1.57,0,-.6),pz(cil(.0058,.0058,.014,6),'liso','#d87a70',.0357,.047,-.0395,1.57,0,-.6),pz(cil(.0055,.001,.018,6),'madera','#e8c088',.1168,.047,.0791,-1.57,0,.6));
  cose(c,L,{sombra:.2,alto:.03});
  const hg=pz(new T.PlaneGeometry(.114,.16,3,1),'hoja','#ece4d0',.057,0,0,-Math.PI/2,0,0,'e'),ho=[0,1,2].map(i=>{const p=gr(c,0,.041,0),m=cose(p,[hg],{sombra:0,linea:0,mat:matD});if(i)p.add(m);return p}); // las hojas giran sobre el lomo
  O('libreta',g,[-.13,.18],[-.215,.34],.082,.1,(t,dt,o,a)=>{ho.forEach((p,i)=>{let k=-1;const u=(a-i*.13)/.42;if(u>0&&u<1)k=1-(1-u)*(1-u);else if(a>1.2&&i==0&&q){const w=t%8.5/.9;if(w<1)k=suave(w)}p.visible=k>=0;if(k>=0){p.rotation.z=.04+k*(Math.PI-.08);p.position.y=.041+Math.sin(k*Math.PI)*.004}});c.rotation.z=res(a,22,5)*.05})}

 {// AJUSTES: radio vieja
  const g=gr(sc),c=gr(g,0,.004,0);c.rotation.x=-.16;const cu=new T.Shape([[-.125,0],[.125,0],[.125,.115],[.1,.145],[-.1,.145],[-.125,.115]].map(p=>new T.Vector2(...p))),ex=new T.ExtrudeGeometry(cu,{depth:.1,bevelEnabled:false});
  const L=[pz(ex,'madera','#9a5a2e',0,.006,-.05),pz(caja(.222,.118,.006),'liso','#3a2012',0,.071,.051),pz(caja(.112,.098,.008),'rejilla','#ffffff',-.05,.072,.053,0,0,0,'e'),pz(caja(.092,.05,.008),'laton','#c89a48',.058,.1,.053),pz(caja(.03,.012,.03),'liso','#1c120c',-.095,.002,.02),pz(caja(.03,.012,.03),'liso','#1c120c',.095,.002,.02),pz(caja(.014,.026,.014),'laton','#b88a40',-.06,.16,0),pz(caja(.014,.026,.014),'laton','#b88a40',.06,.16,0),pz(caja(.134,.012,.02),'cuero','#5a2a1a',0,.176,0)];
  cose(c,L,{sombra:.3});
  const dt_=px(32,16,k=>{k.fillStyle='#ffb84a';k.fillRect(0,0,32,16);k.fillStyle='#ffd98a';k.fillRect(6,4,20,8);k.fillStyle='#7a3a10';for(let x=2;x<31;x+=3)k.fillRect(x,3,1,x%2?5:3);k.fillRect(1,11,30,1)}),dm=new T.MeshBasicMaterial({map:dt_,color:'#ffffff'});h.caliente(dm,1.35);const di=h.m(c,new T.PlaneGeometry(.08,.038),dm,.058,.1,.0578);di.castShadow=false;
  const ag=gr(c,.058,.1,.0585);cose(ag,[pz(caja(.005,.036,.002),'liso','#c01c10')],{linea:0,sombra:0,echa:false});
  const pk=[pz(cil(.0165,.0195,.02,8),'liso','#e8d8b0',0,0,.01,1.57),pz(caja(.005,.016,.004),'liso','#a02818',0,.007,.021)],pe=[.034,.083].map(x=>{const p=gr(c,x,.045,.054);cose(p,pk,{sombra:0,linea:0});return p});
  const base=new T.Color(1,1,1),ulc=new T.Color(1,1,1); // si el brillo HDR cambia el color, se toma el nuevo como base
  O('opts',g,[.43,.02],[1.21,.0],.205,.07,(t,dt,o,a)=>{const e=a<2?1-Math.exp(-a*5):1;pe[0].rotation.z=-.6+Math.sin(t*.5)*.5*q-e*4.7;pe[1].rotation.z=.7+Math.sin(t*.37+2)*.7*q+e*3.6;
   ag.position.x=.058+(Math.sin(t*.5)*.4*q+Math.sin(a*13)*Math.exp(-a*2.4))*.031;const v=(1+(q?Math.sin(t*7.3)*Math.sin(t*3.1)*.07:0))*(a<.45&&Math.sin(a*70)>.2?.45:1);if(!dm.color.equals(ulc))base.copy(dm.color);ulc.copy(dm.color.copy(base).multiplyScalar(v));
   c.scale.y=1+q*.008*Math.sin(t*6.6)+Math.abs(res(a,16,4))*.09;c.rotation.z=res(a,24,4)*.06})}

 {// RETO DIARIO: la bola 8 en su base de latón
  const g=gr(sc),r8=Math.PI/8,L=[pz(cil(.094,.104,.022,8),'laton','#b5853a',0,.011,0,0,r8),pz(cil(.076,.092,.014,8),'laton','#d8a94e',0,.029,0,0,r8),pz(cil(.058,.066,.018,8),'laton','#a87830',0,.044,0,0,r8),pz(toro(.05,.011,8,5),'laton','#e2b65c',0,.055,0,1.57,0,r8)];
  for(let i=0;i<8;i++){const a=i*Math.PI/4;L.push(pz(ico(.0075,0),'laton','#f0cc78',Math.cos(a)*.086,.026,Math.sin(a)*.086))}cose(g,L,{mat:matB,sombra:.3,alto:.05});
  const b=gr(g,0,.1,0);b.rotation.order='YXZ';cose(b,[pz(ico(.066,2),'ocho','#ffffff',0,0,0,0,0,0,'f')],{mat:Object.assign(matB.clone(),{roughness:.62,metalness:0}),sombra:0}) /* menos brillo: el reflejo borraba un trazo y el 8 parecía 6 */;
  O('dia',g,[-.345,.56],[-.63,.42],.183,.1,(t,dt,o,a)=>{const e=a<3?1-Math.exp(-a*3.4):1,w=q*suave(cl((t%11-8)/2.2));b.rotation.x=-.62+q*Math.sin(t*.8)*.13+(e+w)*Math.PI*2;b.rotation.y=q*Math.sin(t*.57)*.35;b.rotation.z=q*Math.sin(t*.43)*.09;b.position.y=.1+Math.abs(res(a,10,3.5))*.028})}

 {// POLVO: frasco de tiza luminosa
  const g=gr(sc),L=[pz(cil(.058,.062,.012,8),'metal','#7c8a90',0,.006,0),pz(cil(.036,.04,.012,8),'metal','#90999c',0,.115,0),pz(cil(.034,.029,.026,8),'madera','#c89058',0,.131,0),pz(toro(.041,.005,8,4),'cuero','#a87c4a',0,.107,0,1.57),pz(caja(.034,.026,.004),'canto','#f0e4c0',0,.05,.0575,0,0,.08),pz(caja(.013,.013,.004),'liso','#3f96d0',0,.05,.06,0,0,.86)];cose(g,L,{sombra:.2});
  const pg=new T.CylinderGeometry(.05,.05,1,8,1),pp=pg.attributes.position;for(let i=0;i<pp.count;i++){pp.setY(i,pp.getY(i)+.5);if(pp.getY(i)>.9&&Math.hypot(pp.getX(i),pp.getZ(i))<.01)pp.setY(i,1.16)}
  const pm=new T.MeshBasicMaterial({map:px(16,16,k=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){k.fillStyle=['#3f9ce0','#56b2f0','#2f82c8','#7accff'][Math.min(3,az(0,3.25)|0)];k.fillRect(x,y,1,1)}},3,1)});h.caliente(pm,1.25);const po=h.m(g,pg,pm,0,.012,0);po.castShadow=po.receiveShadow=false;
  const n=14,mp=new Float32Array(n*3),mg=new T.BufferGeometry();mg.setAttribute('position',new T.BufferAttribute(mp,3));const mm=new T.PointsMaterial({color:'#a8e0ff',size:.0075,transparent:true,opacity:.95,depthWrite:false});h.caliente(mm,1.7);const mo=new T.Points(mg,mm);mo.frustumCulled=false;mo.renderOrder=1;g.add(mo);
  const fr=[],pf=[[.057,.012],[.057,.082],[.04,.102],[.036,.112]].map(p=>new T.Vector2(...p)),v=new T.Mesh(new T.LatheGeometry(pf,8),B.vidrioBarra);v.renderOrder=2;g.add(v);for(let i=0;i<n;i++)fr.push([az(0,6.28),az(.012,.043),az(0,1),az(.5,1.4)]);
  let nv=.3,gi=0;O('polvo',g,[.105,.6],[.36,.36],.158,.062,(t,dt,o,a)=>{const S=B.S;nv+=(cl(S.polvo||0)-nv)*Math.min(1,dt*4);const ex=a<1.2?Math.exp(-a*2.6):0;gi+=dt*(q*.55+ex*13);const al=(.012+.066*nv)*(1+res(a,18,4)*.35);po.scale.set(1,al,1);po.rotation.y=gi*.6;
   for(let i=0;i<n;i++){const f=fr[i],an=f[0]+gi*f[3],y=(f[2]+gi*.09*f[3])%1,r=f[1]*(1-.35*y);mp[i*3]=Math.cos(an)*r;mp[i*3+2]=Math.sin(an)*r;mp[i*3+1]=Math.min(.106,.016+al+y*(.088-al)+ex*.012)}mg.attributes.position.needsUpdate=true})}

 {// AYUDA: timbre de mostrador
  const g=gr(sc),L=[pz(cil(.068,.074,.018,10),'madera','#4a2818',0,.009,0),pz(cil(.06,.064,.008,10),'laton','#a87830',0,.022,0),pz(cil(.012,.012,.03,6),'metal','#a8a090',0,.036,0)];cose(g,L,{sombra:.2});
  const c=gr(g,0,.034,0),dm=[[.064,0],[.0655,.006],[.06,.02],[.049,.036],[.031,.049],[.013,.055],[0,.056]].map(p=>new T.Vector2(...p));cose(c,[pz(new T.LatheGeometry(dm,12),'laton','#eab64c'),pz(toro(.064,.0045,12,4),'laton','#fbd880',0,.004,0,1.57)],{sombra:.25,alto:.04,mat:matB});
  const b=gr(g,0,.088,0);cose(b,[pz(cil(.0065,.0065,.022,6),'metal','#c8c0b0',0,.005,0),pz(cil(.013,.016,.011,8),'laton','#ffe08a',0,.02,0)],{sombra:0,linea:0,mat:matB});
  const rt=px(32,32,k=>{for(let y=0;y<32;y++)for(let x=0;x<32;x++){const d=Math.hypot(x-15.5,y-15.5);if(d>13.4&&d<15.4||d>9&&d<10.4){k.fillStyle=d>13?'#fff':'rgba(255,255,255,.55)';k.fillRect(x,y,1,1)}}}),rm=new T.MeshBasicMaterial({map:rt,transparent:true,depthWrite:false,color:'#ffdf8c',side:T.DoubleSide}),an=new T.Mesh(new T.PlaneGeometry(1,1),rm);an.rotation.x=-1.15;an.position.y=.07;an.visible=false;an.renderOrder=3;g.add(an);let son=9;
  O('help',g,[.355,.57],[.74,.42],.118,.075,(t,dt,o,a)=>{if(a<son&&a<.06)snd(2093,.5,.035,'sine',2080);son=a;b.position.y=.088-(a<.3?.014*Math.exp(-a*9):0);c.rotation.z=res(a,46,4.5)*.16;c.rotation.x=res(a,39,4.5)*.1;c.position.y=.034+Math.abs(res(a,30,6))*.006;
   an.visible=a<.6;if(an.visible){const u=a/.6;an.scale.setScalar(.13+.2*(1-(1-u)*(1-u)));rm.opacity=1-u*u}
   if(q&&a>2){const w=Math.max(0,Math.sin(t*.45+1))**60;c.rotation.z=w*.02*Math.sin(t*50)}})}

 // ---------- cosas sueltas: tiza, monedas, posavasos; y lejos, cenicero de calavera y vasitos
 const tz=(ox,oz)=>{const L=[pz(caja(.034,.03,.034),'liso','#2f6f9c',0,.015,0,0,.5),pz(cil(.012,.012,.003,8),'liso','#8fd0f4',0,.031,0)];for(const[x,y,z,c]of[[.075,0,.03,'#c8a048'],[.078,.005,.028,'#b0843a'],[.074,.01,.031,'#d8b458'],[.105,0,.05,'#a8a498'],[.05,0,.06,'#b87848']])L.push(pz(cil(.014,.014,.005,8),'laton',c,x,y+.0025,z));for(const p of L)p.g.translate(ox,0,oz);return L};
 sueltos=gr(sc);cose(sueltos,tz(0,0),{sombra:.2,linea:.004});
 lejos=gr(sc);{const L=tz(.05,.54);const cen=(x,z)=>{L.push(pz(cil(.1,.085,.03,8),'oxido','#b0a090',x,.015,z),pz(cil(.082,.082,.004,8),'liso','#2a2420',x,.031,z),pz(ico(.055,1),'hueso','#e2d3a6',x,.082,z-.01),pz(caja(.062,.034,.05),'hueso','#d3c08e',x,.05,z+.022),pz(caja(.022,.022,.02),'liso','#17100c',x-.021,.078,z+.036),pz(caja(.022,.022,.02),'liso','#17100c',x+.021,.078,z+.036),pz(caja(.01,.012,.02),'liso','#17100c',x,.06,z+.04));for(let i=-2;i<3;i++)L.push(pz(caja(.002,.014,.004),'liso','#3a2a1c',x+i*.011,.041,z+.047));L.push(pz(cil(.006,.006,.06,6),'liso','#ece2cc',x+.075,.04,z+.03,0,.4,1.2),pz(cil(.0065,.0065,.012,6),'liso','#c87838',x+.045,.03,z+.03,0,.4,1.2))};cen(-1.42,.42);
  for(const[x,z]of[[1.36,.36],[1.45,.42]])L.push(pz(cil(.032,.026,.012,7),'metal','#8c9c94',x,.006,z),pz(cil(.036,.03,.05,7),'metal','#7c9088',x,.036,z),pz(cil(.031,.031,.002,7),'liso',x>1.4?'#7a2018':'#2a2018',x,.062,z));
  for(let i=0;i<6;i++)L.push(pz(cil(.02,.02,.007,8),'laton',i%2?'#c8a048':'#a88038',1.62+(i%2)*.004,.0035+i*.007,.3));cose(lejos,L,{sombra:.25})}

 // sombra de contacto pintada bajo cada cosa
 const bt=px(16,16,k=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const d=Math.max(0,1-Math.hypot(x-7.5,y-7.5)/7.8);k.fillStyle=`rgba(12,6,3,${(Math.min(1,d*1.8)*.8).toFixed(2)})`;k.fillRect(x,y,1,1)}});
 blob=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:bt,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),10);blob.frustumCulled=false;blob.renderOrder=-1;sc.add(blob);dummy=new T.Object3D()},

anima(){q=BAR.quieto()?0:1},

mide(aco,w,hh){const B=BAR,k0=aco?Math.min(1,w/hh/1.72):1, // pantalla acostada pero angosta (tableta): todo se acerca al centro
 Y=B.MESA.y;let i=0;const pon=(x,z,a,b)=>{dummy.position.set(x,Y+.0015,z);dummy.scale.set(a,1,b);dummy.updateMatrix();blob.setMatrixAt(i++,dummy.matrix)};
 const an={tacos:0,col:0,taller:.4,libreta:.36,opts:.36,dia:.3,polvo:.2,help:.24};
 for(const k in REGLA){const o=B.objetos[k],r=REGLA[k],e=aco?r.e*Math.min(1,k0*1.12):k=='taller'?.92:1;o.g.position.x*=k0;o.g.scale.setScalar(e);o.alto=r.alto*e;o.fondo=r.fondo*e;o.g.rotation.y=aco?-o.g.position.x*.12:-o.g.position.x*.28;if(an[k])pon(o.g.position.x,o.g.position.z+.01,an[k]*e,(k=='taller'||k=='libreta'?.29:an[k]*.8)*e)}
 for(const R of[riz,rde])R.scale.set(k0,1,1),R.position.set(0,Y,aco?-.21:-.26);riz.visible=!aco;rde.visible=aco;pon(aco?RX.tacos*k0:-.498,aco?-.18:-.23,aco?.92:.58,aco?.57:.42);pon(aco?RX.col*k0:.52,aco?-.18:-.23,aco?.72:.46,aco?.57:.42);while(i<10)pon(0,0,0,0);blob.instanceMatrix.needsUpdate=true;
 sueltos.position.set(.13,Y,-.02);sueltos.visible=!aco;lejos.scale.x=k0;lejos.position.set(0,Y,0);lejos.visible=aco;}});
}
