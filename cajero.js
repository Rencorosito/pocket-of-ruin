// LA VENTANILLA EN 3D: La Banquera viva detrás del mostrador, contadores de rodillos por mesa y el jefe del plazo en su nicho.
// Los dos usan el mismo cuerpo que en la mesa (JF.cuerpos). BQ.pon(canvas,datos,quieta) la muestra, BQ.cobra() la hace cobrar.
(()=>{
const X0=-.75,X1=.75,Y0=-.5,Y1=.8,ZF=-1.25,D=2.7,ZB=-1.84,XB=-.37,PI=Math.PI; // el marco: rectángulo del frente (en metros) que llena el lienzo justo
const NI=[[-.71,-.29],[-.25,.17],[.21,.71]],NY=[-.46,-.08],CH=' 0123456789,.kMB';
const EN={cobrador:[.3,.55,.42],viuda:[-.28,.42,.35],arbitro:[.3,.4,.36],relojero:[.3,.44,.37],ocho:[.14,.55,.5],banquera:[.3,.42,.35]};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mz=(a,b,k)=>a+(b-a)*k;
const DY=.15; // el local va subido: así a ella se le ve la cara entera bajo el dintel
let par=0,cal=0,alto=Y1,pr,H,T,sc,cam,h,A,B,s2,c2,rt,nic=[],foc=[],mon,lam,cv,g,dat=null,quieta=0,tt=0,prev=0,pinta=0,dedo=[0,0],px=[0,0],lista=0,etapa=0,jid='',jo=0,z2=null,cob=0,hx=null;
const calma=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---- ayudas: mismas piezas facetadas con contorno negro que usa la barra
function manos(){let sem=23;const mats={};return{az:(a=0,b=1)=>{sem=(sem*16807)%2147483647;return a+(b-a)*sem/2147483647},
 px(w,q,f,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=q;f(c.getContext('2d'),w,q);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.magFilter=T.NearestFilter;t.minFilter=T.LinearMipmapLinearFilter;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t},
 mat:(k,o)=>mats[k]||(mats[k]=new T.MeshStandardMaterial({roughness:.8,metalness:0,flatShading:true,envMapIntensity:.5,...o})),
 m(p,geo,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0){const o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=o.receiveShadow=true;p.add(o);return o},
 g(p,x=0,y=0,z=0){const o=new T.Group();o.position.set(x,y,z);p.add(o);return o},
 caja:(a,b,c)=>{const e=new T.BoxGeometry(a,b,c),u=e.attributes.uv,q=e.attributes.normal;for(let i=0;i<u.count;i++){const n=Math.abs(q.getX(i))>.5?[c,b]:Math.abs(q.getY(i))>.5?[a,c]:[a,b];u.setXY(i,u.getX(i)*n[0]*2.2,u.getY(i)*n[1]*2.2)}return e}, // la veta no se estira
 cil:(a,b,c,n=10)=>new T.CylinderGeometry(a,b,c,n),bola:(r,n=10,k=7)=>new T.SphereGeometry(r,n,k),torno:(P,n=12)=>new T.LatheGeometry(P.map(p=>new T.Vector2(...p)),n),
 fija(g_,l=.005){H.contorno(g_.children.filter(H.solido),g_,l);H.junta(g_,[...new Set(g_.children.filter(o=>o.isMesh&&!o.userData.cont).map(o=>o.material))]);return g_}}}
function local(){
 T=H.THREE;sc=new T.Scene();sc.background=new T.Color('#080605');sc.environment=H.T3.sc.environment;cam=new T.PerspectiveCamera(30,1,.3,9);h=manos();pr=h.g(sc,0,DY,0);const{m,caja,cil,bola,torno,mat,px:pp,az}=h;
 const veta=(a,osc)=>pp(64,64,q=>{for(let y=0;y<64;y++){const t=y%16<1?.35:1,l=az(.82,1.08);let x=0;while(x<64){const w=2+az(0,12)|0,v=l*t*az(.88,1.1);q.fillStyle=`rgb(${a.map(c=>Math.min(255,c*v)|0)})`;q.fillRect(x,y,w,1);x+=w}}for(let i=0;i<osc;i++){q.fillStyle='rgba(20,8,4,.45)';q.fillRect(az(0,60),az(0,63),az(2,9),1)}});
 const mad=mat('mad',{map:veta([104,54,32],16),roughness:.62}),os=mat('os',{map:veta([70,36,24],22),roughness:.8}),lat=mat('lat',{color:'#c79a48',roughness:.34,metalness:.75,envMapIntensity:1.3,emissive:'#3a2206',emissiveIntensity:.35}),ne=mat('ne',{color:'#17110d'}),hie=mat('hie',{color:'#4c4a46',metalness:.5,roughness:.5});
 const papel=mat('papel',{map:pp(32,48,q=>{q.fillStyle='#e6d6ab';q.fillRect(0,0,32,48);q.fillStyle='#4a3a30';for(let y=5;y<40;y+=4)q.fillRect(3,y,az(12,25),1);q.fillStyle='#8a1f14';q.fillRect(18,38,9,6)}),side:T.DoubleSide,roughness:.95});
 // pared del fondo: cajas de seguridad con cerradura
 const muro=mat('muro',{map:pp(96,64,q=>{q.fillStyle='#1c2620';q.fillRect(0,0,96,64);for(let y=0;y<4;y++)for(let x=0;x<6;x++){const v=az(.75,1.15);q.fillStyle=`rgb(${78*v|0},${92*v|0},${78*v|0})`;q.fillRect(x*16+1,y*16+1,14,14);q.fillStyle='rgba(255,240,200,.2)';q.fillRect(x*16+1,y*16+1,14,1);q.fillStyle='rgba(0,0,0,.4)';q.fillRect(x*16+1,y*16+14,14,1);q.fillStyle='#c79a48';q.fillRect(x*16+6,y*16+4,4,2);q.fillStyle='#120d08';q.fillRect(x*16+7,y*16+8,2,3)}},2.2,1.5),roughness:.6,metalness:.25,color:'#8a9488'});
 const F=h.g(pr);m(F,new T.PlaneGeometry(3.4,2.2),muro,0,.45,-2.75);for(const e of[-1,1])m(F,caja(.05,2,1.5),os,e*1.02,.4,-2.05);
 for(const y of[.34,.68])m(F,caja(1.9,.035,.24),mad,.1,y,-2.6);
 // estante: libros de cuentas, sacos y lingotes
 for(let i=0;i<9;i++){const w=az(.03,.05),a=az(.14,.2);m(F,new T.BoxGeometry(w,a,.14),mat('l'+i%4,{color:['#6b2a22','#2f4a3a','#7a5a26','#3a3348'][i%4]}),.12+i*.054,.36+a/2,-2.6,0,0,i==8?.22:0)}
 const saco=mat('saco',{color:'#a08a5c',roughness:1});for(const[x,y,q]of[[.8,.36,1],[.66,.36,.8],[-.1,.7,.9],[.3,.7,1],[.46,.7,.75]]){m(F,torno([[0,0],[.07,.01],[.085,.06],[.06,.12],[.022,.145],[.035,.18],[0,.18]].map(p=>[p[0]*q,p[1]*q]),9),saco,x,y,-2.58)}
 for(let i=0;i<6;i++)m(F,new T.BoxGeometry(.12,.035,.06),lat,.66+(i<3?i*.13-.05:i<5?i*.13-.38:.08),.7+(i<3?0:i<5?.037:.074)+.02,-2.6);h.fija(F,.006);
 // ventanilla: columnas torneadas, dintel y rejas de latón
 const V=h.g(pr);for(const e of[-1,1]){m(V,caja(.1,1.4,.12),mad,e*.72,.5,ZF-.08);m(V,torno([[.0,0],[.034,0],[.034,.03],[.02,.05],[.026,.3],[.02,.55],[.034,.58],[.034,.61],[0,.61]],10),lat,e*.665,.12,ZF-.05)}
 m(V,caja(1.5,.1,.16),mad,0,.79,ZF-.08);m(V,caja(1.5,.018,.175),lat,0,.735,ZF-.08);
 for(let i=0;i<4;i++){m(V,cil(.0085,.0085,.64,7),lat,.13+i*.135,.42,ZF-.06);m(V,bola(.017,8,6),lat,.13+i*.135,.5,ZF-.06)}m(V,cil(.008,.008,.6,7),lat,.36,.5,ZF-.06,0,0,PI/2);
 // mostrador: tapa gruesa con filo de latón, faldón y tablero con tres nichos
 m(V,caja(1.56,.05,.44),mad,0,.097,ZF-.17);m(V,caja(1.56,.016,.02),lat,0,.066,ZF+.045);m(V,caja(1.5,.12,.06),os,0,0,ZF-.03);
 m(V,caja(1.5,.05,.09),mad,0,-.481,ZF-.045);const pos=[[-.75,NI[0][0]],[NI[0][1],NI[1][0]],[NI[1][1],NI[2][0]],[NI[2][1],.75]];for(const[a,b]of pos)m(V,caja(b-a,.42,.1),mad,(a+b)/2,-.27,ZF-.05);
 NI.forEach(([a,b],i)=>{const w=b-a,x=(a+b)/2,y=(NY[0]+NY[1])/2,q=NY[1]-NY[0],z=ZF+.006;for(const e of[-1,1]){m(V,new T.BoxGeometry(w+.03,.016,.03),lat,x,y+e*q/2,z);m(V,new T.BoxGeometry(.016,q+.03,.03),lat,x+e*w/2,y,z);for(const f of[-1,1])m(V,bola(.014,8,6),lat,x+e*w/2,y+f*q/2,z+.012)}
  // interior del nicho
  m(V,new T.BoxGeometry(w,.02,.26),os,x,NY[0],ZF-.13);m(V,new T.BoxGeometry(w,.02,.26),os,x,NY[1],ZF-.13);for(const e of[-1,1])m(V,new T.BoxGeometry(.02,q,.26),os,x+e*w/2,y,ZF-.13);if(i<2)m(V,new T.PlaneGeometry(w,q),ne,x,y,ZF-.16)});
 for(const[x,y]of[[-.73,-.03],[.73,-.03],[-.73,-.48],[.73,-.48],[-.27,-.48],[.19,-.48]])m(V,cil(.011,.011,.012,8),lat,x,y,ZF+.006,PI/2);
 // cosas del mostrador
 m(V,torno([[0,0],[.05,0],[.05,.012],[.042,.03],[.02,.045],[.006,.05],[.006,.062],[0,.062]],12),lat,.6,.122,ZF-.1);const L=h.g(V,.44,.124,ZF-.2);V.updateMatrixWorld(true);m(V,new T.BoxGeometry(.2,.022,.14),mat('l0'),.4,.135,ZF-.16,0,.25);m(V,new T.PlaneGeometry(.17,.12),papel,.4,.1475,ZF-.16,-PI/2,0,.25);V.remove(L);
 const rec=new T.PlaneGeometry(.1,.26,1,8),rp=rec.attributes.position;for(let i=0;i<rp.count;i++){const y=rp.getY(i)+.13;rp.setXYZ(i,rp.getX(i),y>.13?.004+Math.sin((y-.13)*9)*.012:0-(.13-y)*0,-y);if(y<.09){const k=(.09-y)/.09;rp.setXYZ(i,rp.getX(i),-k*.09,.045*0-.09+.012*k)}}rec.computeVertexNormals();m(V,rec,papel,-.6,.1255,ZF+.115,0,.06);
 h.fija(V,.0055);
 mon=new T.InstancedMesh(cil(.021,.021,.0085,10),lat,90);mon.castShadow=mon.receiveShadow=true;mon.userData.cont=1;pr.add(mon);
 // lámpara de banquero colgada sobre ella
 lam=h.g(pr,XB-.2,.93,ZF-.4);const ve=mat('ve',{color:'#1f6b45',roughness:.3,emissive:'#0c3a22',emissiveIntensity:.8,side:T.DoubleSide});m(lam,torno([[.02,-.1],[.05,-.11],[.13,-.17],[.15,-.21]],12),ve);m(lam,cil(.006,.006,.3,5),ne,0,.05,0);const bo=m(lam,bola(.035,8,6),new T.MeshBasicMaterial({color:'#ffdf9a'}),0,-.2,0);bo.castShadow=false;
 // focos de los plazos: siete redondos y un rombo para el último
 for(let i=0;i<8;i++){const x=.70-(7-i)*.071-.012,G_=h.g(pr,x,0,ZF+.006);const ar=m(G_,i<7?new T.TorusGeometry(.0225,.007,6,12):new T.TorusGeometry(.027,.007,4,4),lat);const b=m(G_,i<7?bola(.02,10,7):new T.OctahedronGeometry(.025),new T.MeshStandardMaterial({color:'#2a2018',roughness:.25,emissive:'#000'}),0,0,.002);foc.push(b.material)}
 // contadores: una franja de números por casilla que rueda de verdad
 const cifra=pp(48,64*16,q=>{q.fillStyle='#14100c';q.fillRect(0,0,48,1024);q.font='400 74px VT323,monospace';q.textAlign='center';q.textBaseline='middle';for(let i=0;i<16;i++){const y=1024-(i+.5)*64;q.fillStyle='rgba(255,240,200,.08)';q.fillRect(0,y+31,48,1);q.fillStyle='#fff';q.fillText(CH[i],24,y+1)}});cifra.magFilter=T.LinearFilter;
 for(let n=0;n<2;n++){const[a,b]=NI[n],G_=h.g(pr,(a+b)/2,-.265,ZF-.05);const mt=new T.MeshStandardMaterial({map:cifra,emissiveMap:cifra,emissive:'#fff',roughness:.45});m(G_,new T.BoxGeometry(.37,.016,.03),lat,0,.083,.01);m(G_,new T.BoxGeometry(.37,.016,.03),lat,0,-.083,.01);nic.push({g:G_,mt,d:[],lz:null,t:''})}
 // luces
 pr.add(new T.HemisphereLight('#cfd8cc','#24160e',.3));const S=new T.SpotLight('#ffe3b4',2.25,7,.62,.8,1);S.position.set(-.75,1.55,.55);S.target.position.set(.02,.05,-1.6);S.castShadow=true;S.shadow.mapSize.set(1024,1024);S.shadow.bias=-.0012;S.shadow.camera.near=.8;S.shadow.camera.far=5;pr.add(S,S.target);
 const l1=new T.PointLight('#ffc46a',2.3,1.9,1.3);l1.position.set(XB+.06,.74,ZF-.28);const l2=new T.PointLight('#5fd0a0',.8,2.4,1.2);l2.position.set(.55,.62,-2.3);pr.add(l1,l2);
 NI.forEach(([a,b],i)=>{const l=new T.PointLight('#ffb040',0,.62,1.4);l.position.set((a+b)/2,NY[1]-.03,ZF+.05);pr.add(l);i<2?nic[i].lz=l:hx={l}});
 // nicho del jefe: su propio cuarto chico, visto por una ventana
 s2=new T.Scene();s2.environment=sc.environment;s2.background=new T.Color('#120c0a');c2=new T.PerspectiveCamera(24,1.32,.05,12);rt=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType});const fo=mat('f2',{map:veta([64,40,32],20),roughness:1});m(s2,new T.PlaneGeometry(4,3),fo,0,.6,-2.75);
 s2.add(new T.HemisphereLight('#d8dcd0','#2a1c16',.5));const k=new T.SpotLight('#ffe6c0',3,7,.6,.7,1);k.castShadow=true;k.shadow.mapSize.set(512,512);k.shadow.bias=-.002;k.shadow.camera.near=.4;const r1=new T.PointLight('#fff',2.6,4,1.2),r2=r1.clone();s2.add(k,k.target,r1,r2);z2={k,r1,r2};
 const pl=new T.Mesh(new T.PlaneGeometry(.56,.4295),new T.MeshBasicMaterial({map:rt.texture}));pl.position.set(.485,-.315,ZF-.15);pr.add(pl);hx.p=pl;sc.updateMatrixWorld(true)}
// un motor propio para cada quien, con los cuerpos que ya existen
function motor(id,esc){let e=document.getElementById(id);if(!e){e=document.createElement('div');e.id=id;e.style.display='none';e.innerHTML='<p></p>';document.body.appendChild(e)}const F=creaJF(id);F.cuerpos=JF.cuerpos;F.uF=JF.uF;F.liga({...H,sc:esc,tx:H.T3.tx,redo:H.T3.redo,cam:()=>cam,lado:()=>0,nombre:()=>'',quieto:calma,snd:()=>{}});F.di=()=>{};return F}
function planta(F,id,x){if(!F.entra(id,[x,ZB]))return false;const E=F.E;E.meta=null;E.vel=0;E.falta=0;E.s=F.cerca(x,ZB);const p=F.lugar(E.s);E.x=p[0];E.z=p[1];E.yaw=Math.atan2(-E.x*1.2,-E.z);E.sig=1e9;E.ocio=3;F.ev('entra');E.gesto=null;for(let i=0;i<24;i++)mueve(F,.04,1);return true}
function mueve(F,dt,mudo){const E=F.E;E.sig=1e9;const b=F==A?[px[0]*1.2+.5,.5,2]:[px[0]*1.5+.25,.62,2.4];F.cuadro(dt,{mode:'aim',ver:true,yaw:px[0]*.2,tilt:0,suyo:false,cueVe:false,b:null,blanca:b,sinTaco:F==A,zona:{left:0,top:0,width:9,height:9}});if(F==A)F.R.taco.visible=false;F.uF.value=1}
// quién va en el nicho
function jefe(id){if(jid==id)return;jid=id;if(B&&B.id&&B.id!='banquera')B.sale();if(id=='banquera'){hx.b=1;enca(A,id);return}hx.b=0;if(!B)B=motor('bqh',s2);if(planta(B,id,0))enca(B,id)}
function enca(F,id){const v=new T.Vector3().setFromMatrixPosition(F.R.cabeza.matrixWorld),[g_,to,al]=EN[id]||EN.viuda,E=F.E,D_=al/Math.tan(12*PI/180),L=(a,y,q)=>[v.x+Math.sin(E.yaw+a)*q,v.y+y,v.z+Math.cos(E.yaw+a)*q];
 c2.userData={p:L(g_,to-al+.1,D_),m:[v.x,v.y+to-al,v.z]};if(F==A)return;z2.k.position.set(...L(g_-.9,.95,1.9));z2.k.target.position.copy(v);z2.r1.position.set(...L(g_+2.2,.4,.8));z2.r2.position.set(...L(g_-2.4,.25,.8))}
// números
function cifras(n,txt){const N=nic[n];if(N.t==txt)return;const pri=!N.t;N.t=txt;for(const d of N.d)N.g.remove(d.o),d.o.geometry.dispose();N.d=[];const an=[...txt].map(c=>/[,.]/.test(c)?.45:1),w=Math.min(.066,.345/an.reduce((a,b)=>a+b));let x=-w*an.reduce((a,b)=>a+b)/2;
 [...txt].forEach((c,i)=>{const W=w*an[i],P=[],U=[],I=[];for(let j=0;j<=6;j++){const a=(j/6-.5)*1.5;for(const e of[0,1]){P.push(x+e*W,Math.sin(a)*.115,Math.cos(a)*.115-.105);U.push(e?.5+an[i]*.5:.5-an[i]*.5,0)}if(j){const q=j*2;I.push(q-2,q-1,q+1,q-2,q+1,q)}}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('uv',new T.Float32BufferAttribute(U,2));q.setIndex(I);q.computeVertexNormals();const o=new T.Mesh(q,N.mt);o.receiveShadow=true;N.g.add(o);x+=W;const k=Math.max(0,CH.indexOf(c));N.d.push({o,k,v:pri&&!quieta&&/\d/.test(c)?k+16+i*5:k,u:null})})}
function rueda(dt){for(const N of nic)for(const d of N.d){d.v=Math.abs(d.v-d.k)<.004?d.k:mz(d.v,d.k,1-Math.exp(-dt*3.6));if(d.u===d.v)continue;d.u=d.v;const u=d.o.geometry.attributes.uv;for(let j=0;j<=6;j++){const y=(d.v+.5+(j/6-.5)*1.28)/16;u.setY(j*2,y);u.setY(j*2+1,y)}u.needsUpdate=true}}
const COL={ya:['#5fae58',.5,'#58c060',.5],aqui:['#ffc24a',1.25,'#ffa030',1.5],luego:['#7d7560',.3,'#8a7a50',.16]};
function estado(){const d=dat;if(!d||!lista)return;d.n.forEach((q,i)=>{cifras(i,q.t);const c=COL[q.e];nic[i].mt.color.set(q.e=='luego'?'#8a8064':'#e8dcb8');nic[i].mt.emissive.set(c[0]);nic[i].mt.emissiveIntensity=c[1];nic[i].lz.color.set(c[2]);nic[i].lz.intensity=c[3]});
 foc.forEach((f,i)=>{const y=i+1<d.pl||i+1==d.pl&&d.paid,q=i+1==d.pl;f.color.set(y?'#4f9a3a':q?'#c0402a':'#241b14');f.emissive.set(y?'#4fd044':q?'#ff5a24':'#000');f.emissiveIntensity=y?.7:1.3});
 hx.p.material.color.setScalar(d.paid?.28:d.jt?1.1:.8);hx.l.color.set(d.z);hx.l.intensity=d.jt?1.5:.5;z2.r1.color.set(d.z);z2.r2.color.set(d.z);
 // las monedas del mostrador crecen con tu dinero
 const M=new T.Matrix4(),n=cl(Math.round(Math.log10(Math.max(1,d.cash))*9),0,60);let k=0,p=0;const PS=[[.07,-.13],[.13,-.17],[.02,-.2],[.19,-.12],[.1,-.23],[-.03,-.11],[.24,-.19],[.16,-.25]];while(k<n&&p<8){const q=Math.min(n-k,[9,6,8,4,7,2,5,9][p]);for(let i=0;i<q;i++)M.setPosition(PS[p][0]+Math.sin(i*2.3+p)*.0022,.1265+i*.0087,ZF+PS[p][1]+Math.cos(i*1.7)*.002),mon.setMatrixAt(k++,M);p++}mon.count=k;mon.instanceMatrix.needsUpdate=true;pinta=1}
// ventana de verdad: el marco no se mueve y el fondo se corre según de dónde se mira
function mira(){const x=px[0]*.16+(quieta?0:Math.sin(tt*.31)*.035),y=.72+px[1]*.12+(quieta?0:Math.sin(tt*.23)*.015),z=ZF+D,n=cam.near,k=n/D;cam.position.set(x,y,z);cam.rotation.set(0,0,0);cam.updateMatrixWorld();cam.projectionMatrix.makePerspective((X0-x)*k,(X1-x)*k,(alto+DY-y)*k,(Y0+DY-y)*k,n,cam.far);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()}
// se arma por pedazos: el local, ella y el jefe, para no trabar la pantalla
function arma(){if(!H||!window.JEFES||!JEFES.banquera)return;try{if(etapa==0)local();else if(etapa==1)A=motor('bqg',sc);etapa++;if(etapa==2)lista=1}catch(e){etapa=99;console.error('ventanilla',e)}}
function dentro(){if(!A.id){planta(A,'banquera',XB);return true}if(A.R.raiz.parent!=sc)sc.add(A.R.raiz);return false}
function dibuja(dt){if(dentro()){}else mueve(A,dt);const w=cv.clientWidth,q=cv.clientHeight;if(!w||!q)return;alto=Y0+1.5*q/w;
 if(dat.j&&jid!=dat.j){if(tt>.12||quieta)jefe(dat.j)}else if(jid&&!hx.b)mueve(B,dt);
 rueda(quieta?9:dt);lam.rotation.z=quieta?0:Math.sin(tt*.9)*.025;if(cob>0){cob-=dt}
 const f=nic.concat({lz:hx.l});if(!quieta)f.forEach((N,i)=>{const e=i<2?dat.n[i].e=='aqui':dat.jt;if(e)N.lz.intensity=1.35+Math.sin(tt*3)*.3});
 const pr=H.T3.rn.getPixelRatio(),rw=Math.round(w*.4*Math.max(1,pr)),rh=Math.round(rw/1.304);if(rt.width!=rw)rt.setSize(rw,rh);
 if(jid&&c2.userData.p&&(quieta||pinta||++par%2)){/* el nicho va a la mitad de cuadros */const u=c2.userData;c2.aspect=1.304;c2.updateProjectionMatrix();c2.position.set(u.p[0]+px[0]*.12+(quieta?0:Math.sin(tt*.31)*.05),u.p[1],u.p[2]);c2.lookAt(...u.m);H.rend(hx.b?sc:s2,c2,0,0,rt)}
 mira();H.rend(sc,cam,w,q);const c=H.T3.rn.domElement,W=Math.floor(w*pr),Q=Math.floor(q*pr);if(cv.width!=W||cv.height!=Q){cv.width=W;cv.height=Q}g.drawImage(c,0,c.height-Q,W,Q,0,0,W,Q);cv.classList.add('ok');pinta=0}
window.BQ={liga(x){if(!H)H=x},
 // en el lobby, cuando no hay nada que hacer, se va armando
 prepara(){if(etapa<2)arma();else if(lista&&!cal){cal=1;try{dentro();mira();H.T3.rn.compile(sc,cam)}catch(e){}}},
 viva:()=>!!(cv&&cv.isConnected&&!document.getElementById('ov').hidden&&etapa<99),
 pon(c,d,q){if(!c)return;if(cv!=c){cv=c;g=c.getContext('2d');c.addEventListener('pointerdown',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;dedo=[x*2-1,1-y*2];if(!lista||quieta)return;const F=y>.62&&x>.64&&B&&B.id?B:y<.6&&x<.55?A:null;if(F&&F.E&&!F.E.gesto){const o=JEFES[F.id].ocio;F.gesto(o[Math.random()*o.length|0],2.2)}})}
  const otra=!dat||dat.d!=d.d;dat=d;quieta=q||calma();if(otra)tt=0;while(etapa<2)arma();if(!lista){c.parentNode.classList.add('plano');return}estado();if(A.id&&otra&&d.d&&!quieta)A.habla(d.d);pinta=1;if(quieta)dibuja(.03),dibuja(.03)},
 cobra(){cob=1.2;if(lista&&A.id&&!quieta)A.gesto('cobra',1.9)},
 cuadro(t){if(quieta&&!pinta){prev=t;return}const d=t-prev;if(d<38)return;prev=t;const dt=Math.min(.06,d/1000),hz=1-Math.exp(-dt*3);tt+=dt;px[0]+=(dedo[0]-px[0])*hz;px[1]+=(dedo[1]-px[1])*hz;const r=cv.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;if(!lista){arma();if(lista)estado();return}if(A.id&&tt>1&&!A.E.frase&&dat.d&&!quieta)A.habla(dat.d);dibuja(dt)},
 // devuelve los cuerpos a la mesa antes del duelo
 suelta(){for(const F of[A,B])if(F&&F.id){const R=F.R;F.sale();H.T3.sc.add(R.raiz);R.raiz.visible=false}jid='';cv=null}};
})();
