// CUARTO DEL COBRADOR — «La Oficina de Cobros», igual a cuartos/ref_cobrador.jpg
// El cuadro mira desde la esquina S-E: el muro de la PIZARRA es O (x=-2.95) y el de los LIBREROS es N (z=-3.3). E y S no salen: se visten con los mismos objetos.
// Texturas: cuartos/cobrador_{camara,lib,muros,jefe,piso,atlas}.py. La luz va pintada en muros y piso. C = casillas de co_atlas en px (la imprime cobrador_atlas.py).
CUARTOS.cobrador={
 tex:['co_muro_o','co_muro_n','co_piso','co_pizarra','co_atlas','co_jefe'],
 fondo:'#060504',niebla:.012,linea:.0062,
 puntos:[{p:[-2.2,.95,.2],c:'#ffc27a',i:1.6,d:6},{p:[.6,1.1,-2.0],c:'#ffc27a',i:1.3,d:6}],
 foto:{p:[5.196,3.211,3.25],t:[.019,.522,.247],fov:27.5},
 arma(h){
  const{THREE,tx,PISO:F}=h,PI=Math.PI,XO=-2.95,XE=2.8,ZN=-3.3,ZS=3.5,YT=2.0,AW=1536,AH=1536;
  const C={madera:[3,3,200,300],osc:[210,3,120,300],cajon:[337,3,190,92],puerta:[534,3,130,200],lado:[671,3,180,200],friso:[858,3,300,40],tapa:[3,309,420,230],capi:[430,309,200,230],velo:[637,309,150,150],cortina:[794,309,320,256],chapa:[1121,309,180,180],gaveta:[1308,309,170,150],caja:[3,571,160,110],carton:[170,571,160,110],cartonl:[337,571,100,110],pila:[444,571,200,96],pilat:[651,571,170,130],hoja:[828,571,130,170],billete:[965,571,256,108],fajo:[1228,571,256,108],cantol:[3,747,180,46],cantoc:[190,747,80,46],moneda:[277,747,72,72],columna:[356,747,64,120],tesoro:[427,747,200,130],laton:[634,747,90,90],bronce:[731,747,90,90],hierro:[828,747,90,90],negro:[925,747,90,90],tubo:[1022,747,256,72],soga:[1285,747,64,64],hueso:[1356,747,80,80],verde:[1443,747,64,64],hojas:[3,883,60,60],l0:[70,883,46,170],l1:[123,883,46,170],l2:[176,883,46,170],l3:[229,883,46,170],l4:[282,883,46,170],l5:[335,883,46,170],l6:[388,883,46,170],l7:[441,883,46,170],l8:[494,883,46,170],l9:[547,883,46,170],esfera:[600,883,130,130],papelp:[737,883,40,40],fajo2:[784,883,256,108],billete2:[1047,883,256,108],fajo3:[3,1059,256,108],billete3:[266,1059,256,108],cantod:[529,1059,180,46],cantoe:[716,1059,80,46],cara:[803,1059,220,252],av0:[1030,1059,150,200],av1:[1187,1059,150,200],av2:[1344,1059,150,200],corcho:[3,1317,320,200]};
  let sem=11;const R=(a=0,b=1)=>{sem=(sem*16807)%2147483647;return a+(b-a)*sem/2147483647};
  // ---- materiales: uno opaco para casi todo, uno de metal, tela por los dos lados
  const at=tx('co_atlas'),L_=(k,e,o={})=>{const m=new THREE.MeshLambertMaterial({map:at,emissiveMap:at,emissive:'#fff',emissiveIntensity:e,toneMapped:false,...o});m.color.setScalar(k);return m},A=L_(.30,.45),T=L_(.32,.46,{side:THREE.DoubleSide}),DF=L_(.17,.58),DB=L_(.15,.60,{side:THREE.DoubleSide}),
   M=new THREE.MeshStandardMaterial({map:at,emissiveMap:at,emissive:'#fff',emissiveIntensity:.42,metalness:.35,roughness:.5,envMapIntensity:.6,toneMapped:false});M.color.setScalar(.42);
  const met=new Set(['laton','bronce','hierro','negro','tubo','moneda','columna']),mt=c=>met.has(c)?M:A;
  const B=(n,k=1)=>{const m=new THREE.MeshBasicMaterial({map:tx(n),toneMapped:false});m.color.setScalar(k);return m};
  const luzB=new THREE.MeshBasicMaterial({color:'#fff2cc',toneMapped:false}),luzV=new THREE.MeshBasicMaterial({color:'#8a9a58',toneMapped:false,side:THREE.DoubleSide}),vid=new THREE.MeshBasicMaterial({color:'#d2a468',transparent:true,opacity:.42,depthWrite:false,toneMapped:false,side:THREE.DoubleSide});
  // ---- geometría con el UV en su casilla
  const uv=(g,c,f)=>{const[x,y,w,H]=C[c],a=g.attributes.uv;for(let i=0;i<a.count;i++){let u=a.getX(i),v=a.getY(i);if(f)[u,v]=f(u,v,i);u=Math.min(1,Math.max(0,u));v=Math.min(1,Math.max(0,v));a.setXY(i,(x+1+u*(w-2))/AW,1-(y+1+(1-v)*(H-2))/AH)}return g};
  // caja de madera o metal: la veta sigue el lado largo
  const caja=(w,H,d,c)=>{const g=new THREE.BoxGeometry(w,H,d),D=[[d,H],[d,H],[w,d],[w,d],[w,H],[w,H]],o=R(0,.35),p=R(0,.3);return uv(g,c,(u,v,i)=>{const q=D[i>>2],a=q[0]>q[1]?[v,u,q[1],q[0]]:[u,v,q[0],q[1]];return[o+a[0]*Math.min(.65,a[2]*1.6),p+a[1]*Math.min(.7,a[3]*.8)]})};
  // caja con una casilla por cara: frente, costado, arriba
  const cajaC=(w,H,d,f,l,t,b)=>{const g=new THREE.BoxGeometry(w,H,d),q=[l,l,t,t,f,b||f],a=g.attributes.uv;for(let i=0;i<24;i++){const[x,y,W,K]=C[q[i>>2]];a.setXY(i,(x+1+a.getX(i)*(W-2))/AW,1-(y+1+(1-a.getY(i))*(K-2))/AH)}return g};
  const cil=(a,b,H,n,c,ab)=>uv(new THREE.CylinderGeometry(a,b,H,n,1,!!ab),c),bola=(r,c,n=8)=>uv(new THREE.SphereGeometry(r,n,Math.max(4,n*.7|0)),c),torno=(p,n,c)=>uv(new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),n),c),aro=(r,t,c,n=12,m=4,arc=PI*2)=>uv(new THREE.TorusGeometry(r,t,m,n,arc),c),
   disco=(r,c,n=16)=>uv(new THREE.CircleGeometry(r,n),c),V3=p=>new THREE.Vector3(...p);
  const tuboG=(P,r,c,n=10,m=5)=>uv(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(V3)),n,r,m),c,(u,v)=>c=='tubo'?[u,v]:[v,u]);
  const sup=(nu,nv,f,c,fu)=>{const P=[],U=[],I=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){P.push(...f(i/nu,j/nv));U.push(i/nu,1-j/nv)}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+1,k=a+nu+1,d=k+1;I.push(a,k,b,b,k,d)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return uv(g,c,fu)};
  // ---- grupos: origen + giro completo; todo lo que no es piso va sin sombra real (la mancharía la luz de la mesa)
  const M4=o=>new THREE.Matrix4().compose(new THREE.Vector3(o.x||0,o.y||0,o.z||0),new THREE.Quaternion().setFromEuler(new THREE.Euler(o.rx||0,o.ry||0,o.rz||0,'YXZ')),Array.isArray(o.e)?V3(o.e):new THREE.Vector3(1,1,1).multiplyScalar(o.e||1));
  const grupo=(l,o,pa)=>{const Q=M4(o);if(pa)Q.premultiply(pa);return{l,Q,sub:q=>grupo(l,q,Q),put:(g,m,q={})=>{const n=g.clone();n.type=g.type;n.applyMatrix4(M4(q)).applyMatrix4(Q);h.put(l,n,m,{sombra:false,...(q.c===0?{contorno:false}:{})})},luz:(x,y,z,t,c,v=.08)=>{const p=new THREE.Vector3(x,y,z).applyMatrix4(Q);h.brillo(l,p.x,p.y,p.z,c,t,v)}}};
  const pon=(G,g,c,q)=>G.put(g,mt(c),q);
  const GP=new THREE.PlaneGeometry(1,1),SS=(o,y)=>new THREE.MeshBasicMaterial({map:h.T3.redo,transparent:true,opacity:o,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}),ms=SS(.8),mw=SS(.7);
  const som=(l,x,z,w,d,ry=0)=>{const g=GP.clone();g.rotateX(-PI/2);g.type='PlaneGeometry';h.put(l,g,ms,{x,y:F+.006,z,ry,e:[w*1.5+.1,1,d*1.5+.1],sombra:false})};
  // sombra pintada en el muro (u = z en O/E, x en N/S)
  const sm=(l,u,y,w,H)=>{const W={O:[XO+.012,u,PI/2],E:[XE-.012,u,-PI/2],N:[u,ZN+.012,0],S:[u,ZS-.012,PI]}[l];h.put(l,GP,mw,{x:W[0],y,z:W[1],ry:W[2],e:[w,H,1],sombra:false})};
  const muro=(l,u,y=0,d=0)=>grupo(l,{O:{x:XO+d,y,z:u,ry:PI/2},E:{x:XE-d,y,z:u,ry:-PI/2},N:{x:u,y,z:ZN+d},S:{x:u,y,z:ZS-d,ry:PI}}[l]);
  // ============ cascarón ============
  // el piso sigue 1.8 m más allá en espejo y se apaga hasta el color del fondo
  {const O=1.8,w=XE-XO,d=ZS-ZN,t=tx('co_piso'),m=B('co_piso',1.0);t.wrapS=t.wrapT=THREE.MirroredRepeatWrapping;t.needsUpdate=true;m.map=t;const g=new THREE.PlaneGeometry(w+2*O,d+2*O),u=g.attributes.uv;for(let i=0;i<4;i++)u.setXY(i,.5+(u.getX(i)-.5)*(w+2*O)/w,.5+(u.getY(i)-.5)*(d+2*O)/d);
   m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>\n{vec2 f=max(abs(vUv-.5)-.5,0.)*vec2(${w.toFixed(2)},${d.toFixed(2)});float k=1.-smoothstep(0.,${(O*.93).toFixed(2)},length(f));diffuseColor.rgb=mix(vec3(.0018,.0015,.0012),diffuseColor.rgb,k*k);}`)};
   h.put('piso',g,m,{x:(XO+XE)/2,y:F,z:(ZN+ZS)/2,rx:-PI/2})}
  {const po=B('co_muro_o'),pn=B('co_muro_n'),H=YT-F,y=(YT+F)/2,wz=ZS-ZN,wx=XE-XO,esp=g=>{const a=g.attributes.uv;for(let i=0;i<a.count;i++)a.setX(i,1-a.getX(i));return g},P=(w,q)=>q?esp(new THREE.PlaneGeometry(w,H)):new THREE.PlaneGeometry(w,H),cx=(XO+XE)/2,cz=(ZN+ZS)/2;
   h.put('piso',P(wz),po,{x:XO,y,z:cz,ry:PI/2});h.put('piso',P(wz,1),po,{x:XE,y,z:cz,ry:-PI/2});h.put('piso',P(wx),pn,{x:cx,y,z:ZN});h.put('piso',P(wx,1),pn,{x:cx,y,z:ZS,ry:PI})}
  // ============ piezas ============
  // tubo recto con abrazaderas, a lo largo del muro
  const cano=(l,a,b,y,r,d,an)=>{const G=muro(l,(a+b)/2,y,d),w=Math.abs(b-a);const g=new THREE.CylinderGeometry(r,r,w,9,1);uv(g,'tubo',(u,v)=>[v,u]);pon(G,g,'tubo',{rz:PI/2});for(const u of an){const s=(l=='O'||l=='S'?-1:1)*(u-(a+b)/2);pon(G,uv(new THREE.CylinderGeometry(r*1.3,r*1.3,.06,10),'tubo',(u,v)=>[v*.2,u]),'tubo',{x:s,rz:PI/2});pon(G,caja(.035,.05,d,'hierro'),'hierro',{x:s,z:-d/2,c:0})}return G};
  // cortina de terciopelo recogida a un lado. t0,t1 = bordes arriba; g0,g1 = en el amarre; b0,b1 = abajo (x local); ya = alto del amarre
  const cortina=(l,u,t0,t1,g0,g1,b0,b1,ya=.32)=>{const G=muro(l,u,0,.06),y0=YT-.02,sua=t=>t*t*(3-2*t),ba=(t,a,g,b)=>{const y=y0+(F-y0)*t,ka=(y0-ya)/(y0-F);return t<ka?a+(g-a)*Math.pow(t/ka,1.9):g+(b-g)*sua(Math.min(1,(t-ka)/.35))},N=8;
   G.put(sup(56,14,(s,t)=>{const x0=ba(t,t0,g0,b0),x1=ba(t,t1,g1,b1),w=x1-x0;return[x0+w*s,y0+(F+.01-y0)*t,.07+.05*Math.cos(s*PI*2*N)*Math.min(1,.45+w*.5)+.03*Math.sin(t*4+s*3)]},'cortina'),T,{c:0});
   const w=g1-g0,m=(g0+g1)/2;for(const k of[0,.03]){const g=aro(1,.05,'soga',18,5);pon(G,g,'soga',{x:m,y:ya+k,z:.07,rx:PI/2,ry:0,rz:0,e:[w/2+.03,.11,.32],c:0})}
   const e=t1-g1>t0-g0?g0:g1,q=t0+t1>g0+g1?-1:1,xs=q<0?g0-.02:g1+.02;pon(G,tuboG([[xs,ya+.02,.1],[xs+q*.13,ya+.10,.03],[xs+q*.2,ya+.16,-.05]],.014,'soga',8),'soga',{c:0});pon(G,tuboG([[xs,ya+.02,.15],[xs+.01,ya-.12,.17],[xs,ya-.2,.17]],.012,'soga',6),'soga',{c:0});pon(G,cil(.018,.034,.12,8,'soga'),'soga',{x:xs,y:ya-.26,z:.17})};
  // aplique de latón con bombillo de quinqué
  const aplique=(l,u,y)=>{const G=muro(l,u,y).sub({e:1.25});pon(G,cil(.085,.095,.03,14,'bronce'),'bronce',{rx:PI/2,z:.015});pon(G,bola(.045,'laton'),'laton',{z:.04,c:0});pon(G,tuboG([[0,0,.03],[0,-.06,.09],[0,-.03,.14],[0,.04,.14]],.013,'laton',8),'laton',{c:0});pon(G,torno([[0,-.16],[.012,-.13],[.008,-.1],[.022,-.06],[.012,-.02],[.03,.02],[.055,.05],[.05,.065],[0,.07]],10,'laton'),'laton',{z:.14,c:0});
   const v=[[.035,.07],[.066,.12],[.072,.17],[.055,.23],[.038,.28],[.046,.31]].map(q=>new THREE.Vector2(...q));G.put(new THREE.LatheGeometry(v,14),vid,{z:.14});G.put(new THREE.SphereGeometry(.027,10,8),luzB,{y:.15,z:.14,e:[1,1.7,1]});G.luz(0,.15,.16,.30,'#a87c4a',.05);G.luz(0,.15,.14,1.35,'#3c230c',.05)};
  // ---- libros y papeles
  let ul=0;const color=()=>ul=(ul+1+(R()*8|0))%10,libro=(G,x,y,z,w,H,d,q={},n=color())=>{const k='l'+n;pon(G,cajaC(w,H,d,k,k,'hojas'),k,{x,y,z,...q})};
  // pila de papeles atada con cordel
  const pila=(G,x,y,z,w,H,d,ry=0)=>{const n=H>.16?3:H>.09?2:1,k=H/n;for(let i=0;i<n;i++)pon(G,cajaC(w*R(.93,1.03),k,d*R(.92,1.02),'pila','pila','pilat'),'pila',{x:x+R(-.012,.012),y:y+k*(i+.5),z:z+R(-.012,.012),ry:ry+R(-.07,.07),c:1})};
  const metalbox=(G,x,y,z,w,H,d,ry=0,c='caja')=>{const o=c=='caja'?'chapa':'cartonl';pon(G,cajaC(w,H*.8,d,c,o,o),c,{x,y:y+H*.4,z,ry});pon(G,cajaC(w*1.05,H*.22,d*1.05,o,o,o),c,{x,y:y+H*.89,z,ry});};
  // calavera: esfera esculpida (cuencas, nariz, pómulos, quijada) con la cara proyectada de frente
  const CR=(()=>{const g=new THREE.SphereGeometry(1,22,18),p=g.attributes.position,ga=(x,y,a,b,r)=>Math.exp(-((x-a)**2+(y-b)**2)/(r*r)),U=[];for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const b=z<-.02;
    if(z>0){const d=.34*(ga(x,y,.36,-.12,.19)+ga(x,y,-.36,-.12,.19))+.16*ga(x,y,0,-.46,.10)-.10*(ga(x,y,.42,.17,.2)+ga(x,y,-.42,.17,.2))-.10*(ga(x,y,.6,-.38,.17)+ga(x,y,-.6,-.38,.17));z-=d}
    if(y<-.25){const t=(-.25-y)/.75;if(b)y=Math.max(y,-.5-.1*t);else{y-=.32*t*Math.min(1,z*2.2);x*=1-.30*t;z=z*.92+.22*t}}
    x*=.80;y*=y>0?.94:.97;z*=b?1.18:.98;p.setXYZ(i,x,y,z);U.push(.5+x*.56,b?.86+.10*y:(y+1.3)/2.3)}g.computeVertexNormals();return uv(g,'cara',(u,v,i)=>[U[i*2],U[i*2+1]])})();
  const craneo=(G,x,y,z,r,ry=0)=>pon(G,CR,'cara',{x,y:y+r*1.12,z,ry,e:r*.92});
  const candado=(G,x,y,z,e,o={},c='hierro')=>{const S=G.sub({x,y,z,e,...o});S.put(caja(.13,.1,.05,'chapa'),A,{y:.05});pon(S,aro(.045,.012,'hierro',10,5,PI),'hierro',{y:.1,e:[1,1.25,1]});pon(S,cil(.018,.018,.004,8,'negro'),'negro',{y:.06,z:.027,rx:PI/2,c:0});pon(S,caja(.012,.045,.004,'negro'),'negro',{y:.04,z:.027,c:0})};
  const balanza=(G,x,y,z,e,ry=0)=>{const S=G.sub({x,y,z,e,ry});pon(S,torno([[.10,0],[.10,.015],[.05,.035],[.022,.06],[.014,.1],[.02,.16],[.011,.2],[.011,.36],[.022,.39],[.008,.42],[0,.45]],10,'laton'),'laton',{c:0});pon(S,tuboG([[-.21,.36,0],[-.1,.395,0],[0,.375,0],[.1,.395,0],[.21,.36,0]],.012,'laton',12),'laton',{c:0});for(const s of[-1,1]){for(const a of[0,2.1,4.2])pon(S,tuboG([[s*.21,.36,0],[s*.21+Math.cos(a)*.07,.12,Math.sin(a)*.07]],.0035,'laton',1,3),'laton',{c:0});pon(S,torno([[0,.092],[.05,.098],[.085,.122],[.08,.124],[0,.104]],12,'laton'),'laton',{x:s*.21,c:0})}};
  // butaca con respaldo ovalado, brazos y patas curvas. c = tapizado, m = madera del marco. Mira a +z
  const respaldo=(w,H,k)=>{const s=new THREE.Shape(),a=w/2;s.moveTo(-a*.78,0);s.bezierCurveTo(-a*.86,H*.3,-a*1.12,H*.62,-a*.92,H*.86);s.bezierCurveTo(-a*.8,H*.99,-a*.4,H*.95,0,H*(1+k));s.bezierCurveTo(a*.4,H*.95,a*.8,H*.99,a*.92,H*.86);s.bezierCurveTo(a*1.12,H*.62,a*.86,H*.3,a*.78,0);s.closePath();return s};
  const butaca=(l,x,z,ry,c,m,e=1)=>{const G=grupo(l,{x,y:F,z,ry,e}),b=G.sub({y:.42,z:-.25,rx:-.14}),pl=(g,k,W,H)=>{const p=g.attributes.position;return uv(g,k,(u,v,i)=>[.5+p.getX(i)/W,p.getY(i)/H])};
   pon(b,pl(new THREE.ExtrudeGeometry(respaldo(.62,.72,.06),{depth:.05,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:1,curveSegments:5}),m,.8,.8),m,{z:-.05});
   pon(b,pl(new THREE.ExtrudeGeometry(respaldo(.50,.58,.02),{depth:.02,bevelEnabled:true,bevelSize:.02,bevelThickness:.035,bevelSegments:2,curveSegments:5}),c,.56,.62),c,{y:.07,z:.005,c:0});
   pon(b,bola(.055,m,8),m,{y:.78,z:.0,e:[1.7,.8,.6]});for(const s of[-1,1])pon(b,bola(.03,m,6),m,{x:s*.12,y:.755,z:.0,e:[1.6,.7,.6],c:0});
   pon(G,cajaC(.62,.10,.56,m,m,m),m,{y:.36});{const g=new THREE.SphereGeometry(.5,14,8,0,PI*2,0,PI/2),p=g.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i),Z=p.getZ(i),r=Math.hypot(X,Z),k=r<1e-4?1:Math.pow(Math.max(Math.abs(X),Math.abs(Z))/r,-.75);p.setXYZ(i,X*k*.5/.5,p.getY(i),Z*k)}g.computeVertexNormals();uv(g,c,(u,v,i)=>[.5+p.getX(i)*.95,.5+p.getZ(i)*.95]);pon(G,g,c,{y:.40,e:[.60,.17,.54]})}
   for(const s of[-1,1]){pon(G,tuboG([[s*.27,.70,-.25],[s*.335,.68,-.08],[s*.35,.66,.10],[s*.335,.60,.17],[s*.32,.50,.12],[s*.30,.40,.14]],.026,m,12,6),m);pon(G,cajaC(.07,.05,.2,c,c,c),c,{x:s*.345,y:.70,z:.0,c:0});pon(G,tuboG([[s*.28,.36,.24],[s*.315,.24,.28],[s*.27,.10,.25],[s*.295,.0,.29]],.028,m,8,6),m);pon(G,tuboG([[s*.26,.34,-.24],[s*.27,.16,-.27],[s*.28,.0,-.33]],.026,m,5,5),m)}
   pon(G,tuboG([[-.28,.32,.285],[-.12,.35,.29],[0,.30,.295],[.12,.35,.29],[.28,.32,.285]],.022,m,12,5),m,{c:0});som(l,x,z,.6*e,.6*e,ry)};
  // fajos: tres tonos (claro arriba, oscuro en el fondo) para que el montón se lea con volumen
  const FJ=['','2','3'].map(k=>cajaC(.27,.052,.115,k?'cantod':'cantol',k?'cantoe':'cantoc','fajo'+k)),fajo=(G,x,y,z,ry,q={},t=0)=>G.put(FJ[t],DF,{x,y:y+.026,z,ry,...q});
  // lo que ya ocupa el piso [x,z,medio ancho,medio fondo,giro]: ningún fajo se mete en un mueble ni en otro fajo
  const OC=[[-1.86,1.84,.83,.42,1.93],[-2.36,2.14,.36,.36,0],[-2.40,-2.0,.34,.34,0],[-2.52,-2.95,.32,.32,0],[-2.1,-2.5,.25,.2,.25],[-.68,-3.12,1.42,.24,0],[1.32,-2.72,.45,.30,-.22],[1.08,-2.13,.29,.24,-.22],[2.53,-.04,.32,.60,0],[2.46,1.55,.30,.48,0],[-1.0,3.3,.74,.24,0],[.72,2.98,.38,.40,0],[2.15,3.14,.42,.28,0],[1.7,-1.32,.42,.24,0],[-1.66,-.70,.24,.2,0]];
  const choca=(x,z,a,b,r)=>{if(x-a<XO+.02||x+a>XE-.02||z-a<ZN+.02||z+a>ZS-.02)return 1;const c=Math.cos(r),n=Math.sin(r),ab=Math.abs;for(let i=0;i<OC.length;i++){const o=OC[i],dx=o[0]-x,dz=o[1]-z,m=a+b+o[2]+o[3];if(dx*dx+dz*dz>m*m)continue;const C_=Math.cos(o[4]),N_=Math.sin(o[4]),k=ab(c*C_+n*N_),q=ab(n*C_-c*N_);if(ab(dx*c-dz*n)>a+o[2]*k+o[3]*q||ab(dx*n+dz*c)>b+o[2]*q+o[3]*k||ab(dx*C_-dz*N_)>o[2]+a*k+b*q||ab(dx*N_+dz*C_)>o[3]+a*q+b*k)continue;return 1}return 0};
  const torre=(G,x,z,nx,nz,ny,ry=0,y=0)=>{const c=Math.cos(ry),s=Math.sin(ry);OC.push([x,z,nx*.143,nz*.063,ry]);som(G.l,x,z,nx*.28,nz*.125,ry);for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const n=ny-(R()<.45?R(0,ny*.6)|0:0);for(let k=0;k<n;k++){const a=(i-(nx-1)/2)*.285+R(-.012,.012),b=(j-(nz-1)/2)*.125+R(-.01,.01);fajo(G,x+a*c+b*s,y+k*.053,z-a*s+b*c,ry+R(-.07,.07),{},k<ny*.25?1:0)}}};
  // montón: pilitas de fajos que no se cruzan, más altas en el centro, y billetes sueltos encima y alrededor
  const monton=(G,x,z,a,b,n,H=.22)=>{const g0=R(0,PI);som(G.l,x,z,a*2,b*2);const K=[];for(let i=0;i<n;i++)for(let t=0;t<22;t++){const q=Math.sqrt((i+R())/n),w=R(0,6.283),X=x+Math.cos(w)*q*a,Z=z+Math.sin(w)*q*b,ry=g0+R(-.75,.75)+(R()<.25?PI/2:0);if(choca(X,Z,.137,.06,ry))continue;OC.push([X,Z,.137,.06,ry]);const m=Math.max(1,Math.round(H/.053*(1-q*.8)*R(.65,1.35)));
     for(let k=0;k<m;k++){const u=k==m-1;fajo(G,X+R(-.008,.008),k*.053,Z+R(-.008,.008),ry+R(-.13,.13),{c:u&&m>1?1:0},u?(m==1&&H>.12?1:0):k==0?2:1)}K.push([X,Z,m]);break}
   for(const[X,Z,m]of K){if(R()<.55)suelto(G,X+R(-.09,.09),m*.053+.008,Z+R(-.05,.05),{rx:R(-.12,.12),rz:R(-.12,.12)});for(let i=0;i<2;i++)suelto(G,X+R(-.2,.2),.012+R(0,.03),Z+R(-.2,.2),{rx:R(-.18,.18),rz:R(-.18,.18)},R()<.6?1:2)}};
  // billetes sueltos doblados
  const BL=['billete','billete2','billete3'].map(c=>[0,1,2].map(k=>{const g=new THREE.PlaneGeometry(.29,.122,4,1);g.rotateX(-PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)/.145;p.setY(i,k==0?.018*x*x:k==1?.02*(1-x*x):.016*Math.sin(x*3))}g.computeVertexNormals();return uv(g,c)}));
  const suelto=(G,x,y,z,q={},t=0)=>G.put(BL[t][R()*3|0],DB,{x:Math.max(XO+.16,Math.min(XE-.16,x)),y:y+.004,z:Math.max(ZN+.16,Math.min(ZS-.16,z)),ry:R(0,PI*2),c:0,...q});
  const MO=cil(.031,.031,.009,10,'moneda'),mon=(G,x,y,z,q={})=>pon(G,MO,'moneda',{x,y:y+.005,z,ry:R(0,6),c:0,...q}),pilaM=(G,x,y,z,n)=>{pon(G,cil(.034,.034,n*.011,12,'columna'),'columna',{x,y:y+n*.0055,z});pon(G,MO,'moneda',{x:x+.002,y:y+n*.011+.003,z,ry:R(0,6),c:0})};
  // librero: x0..x1, alturas de los estantes y qué lleva cada uno
  const librero=(G,w,H,ys,cont)=>{const D=.36,P=.075;for(const s of[-1,1]){pon(G,cajaC(.05,H,D,'osc','osc','osc'),'osc',{x:s*(w/2-.025),y:H/2,z:-D/2});pon(G,caja(P,H-.1,.045,'madera'),'madera',{x:s*(w/2-P/2),y:H/2,z:.005});pon(G,caja(P+.02,.05,.06,'madera'),'madera',{x:s*(w/2-P/2),y:H-.2,z:.01,c:0});pon(G,caja(P+.025,.13,.06,'madera'),'madera',{x:s*(w/2-P/2),y:.065,z:.012});pon(G,caja(.018,H-.45,.01,'osc'),'osc',{x:s*(w/2-P/2),y:H/2-.02,z:.03,c:0})}
   {const g=new THREE.PlaneGeometry(w-.08,H-.1);uv(g,'osc',(u,v)=>[u*.9,v]);pon(G,g,'osc',{y:H/2,z:-D+.02,c:0})}
   pon(G,caja(w+.1,.045,D+.09,'madera'),'madera',{y:H-.02,z:-D/2+.02});pon(G,caja(w+.05,.03,D+.05,'madera'),'madera',{y:H-.055,z:-D/2+.015,c:0});pon(G,cajaC(w,.10,.05,'friso','osc','osc'),'friso',{y:H-.12,z:.005});pon(G,caja(w,.085,.05,'madera'),'madera',{y:.05,z:.0});
   {const g=caja(w-.1,.05,.04,'madera');pon(G,g,'madera',{y:H-.19,z:-.01,c:0})}
   ys.forEach((y,i)=>{pon(G,caja(w-.08,.035,D-.03,'madera'),'madera',{y:y-.0175,z:-D/2});const al=(ys[i-1]||H-.17)-y-.04;let x=-w/2+P+.02;for(const[t,a,b]of cont[i]){if(t=='-'){x+=a;continue}
     if(t=='b')for(let k=0;k<a;k++){const e=R(.045,.065),q=al*R(.72,.92),l=b&&k==a-1?-.2:b==2?.16:0;libro(G,x+e/2+(l?.03:0),y+q/2+.002+(l?.006:0),-.13+R(-.015,.015),e,q,.2,{rz:l});x+=e+.004+(l?.06:0)}
     if(t=='h'){let u=y;for(let k=0;k<b;k++){const e=R(.045,.06),n=color(),g=cajaC(e,a*R(.88,1),.2,'l'+n,'l'+n,'hojas');G.put(g,A,{x:x+a/2+R(-.012,.012),y:u+e/2,z:-.13,rz:PI/2,ry:0});u+=e+.001}x+=a+.02}
     if(t=='p'){pila(G,x+a/2,y,-.15,a,Math.min(al*.75,b),.24);x+=a+.02}if(t=='c'||t=='k'){metalbox(G,x+a/2,y,-.16,a,b,.24,0,t=='c'?'caja':'carton');x+=a+.02}
     if(t=='s'){libro(G,x+.09,y+.02,-.11,.16,.04,.14,{},3);craneo(G,x+.09,y+.04,-.10,.10,.8);x+=.22}if(t=='t'){pon(G,cil(.045,.05,.07,8,'hueso'),'hueso',{x:x+.05,y:y+.035,z:-.1});pon(G,cil(.022,.022,.1,8,'hueso'),'hueso',{x:x+.05,y:y+.1,z:-.1,c:0});x+=.12}
     if(t=='d'){candado(G,x+.08,y,-.1,1.25,{ry:.3});x+=.19}}})};
  // archivador de gavetas (origen: piso, centro del frente)
  const archivador=(G,w,H,D,n,ab)=>{pon(G,cajaC(w,H,D,'chapa','chapa','chapa'),'chapa',{y:H/2,z:-D/2});const a=(H-.06)/n;for(let i=0;i<n;i++){const y=H-.03-a*(i+.5),z=ab==i?.16:.012;if(ab==i){pon(G,cajaC(w-.06,a*.75,.18,'chapa','chapa','negro'),'chapa',{y:y-.02,z:.07,c:0});pila(G,0,y-.05,.06,w*.7,a*.42,.12)}pon(G,cajaC(w-.04,a-.02,.03,'gaveta','chapa','chapa'),'gaveta',{y,z});pon(G,tuboG([[-.05,y-a*.2,z+.015],[-.045,y-a*.2,z+.045],[.045,y-a*.2,z+.045],[.05,y-a*.2,z+.015]],.008,'laton',6,4),'laton',{c:0})}};
  const baul=(G,w,H,D)=>{pon(G,cajaC(w,H*.72,D,'chapa','chapa','chapa'),'chapa',{y:H*.36});pon(G,cajaC(w*1.03,H*.28,D*1.04,'chapa','chapa','chapa'),'chapa',{y:H*.86});for(const s of[-1,1]){pon(G,caja(.05,H*1.01,D*1.06,'hierro'),'hierro',{x:s*w*.40,y:H/2,c:0});pon(G,caja(.06,.06,D*1.07,'hierro'),'hierro',{x:s*(w/2-.02),y:.03,c:0})}pon(G,caja(.09,.17,.02,'hierro'),'hierro',{y:H*.76,z:D/2+.02});candado(G,0,H*.40,D/2+.035,1.15)};
  // ============ MURO O: pizarra, cortinas, apliques, tubo ============
  {const G=muro('O',-.14,.6,.05).sub({rx:.035}),w=2.42,H=1.42;sm('O',-.19,.52,3.0,1.95);
   h.put('O',new THREE.PlaneGeometry(w,H).applyMatrix4(M4({z:.01})).applyMatrix4(G.Q),B('co_pizarra'),{sombra:false,contorno:false});
   pon(G,caja(w+.16,.095,.06,'madera'),'madera',{y:H/2+.035,z:.02});pon(G,caja(w+.16,.10,.06,'madera'),'madera',{y:-H/2-.04,z:.02});for(const s of[-1,1])pon(G,caja(.085,H+.15,.062,'madera'),'madera',{x:s*(w/2+.035),z:.02});
   pon(G,caja(w+.2,.03,.13,'madera'),'madera',{y:-H/2-.005,z:.085});pon(G,caja(w-.02,.012,.01,'osc'),'osc',{y:H/2-.012,z:.05,c:0});
   // esquinas talladas
   for(const s of[-1,1])for(let i=0;i<3;i++)pon(G,uv(new THREE.TorusGeometry(.028-i*.004,.008,4,9,5),'bronce'),'bronce',{x:s*(w/2+.03-i*.075),y:H/2+.035,z:.055,rz:i*2,c:0});for(const s of[-1,1])for(let i=1;i<3;i++)pon(G,uv(new THREE.TorusGeometry(.026-i*.003,.008,4,9,5),'bronce'),'bronce',{x:s*(w/2+.035),y:H/2+.035-i*.075,z:.055,rz:i*2,c:0});
   pon(G,caja(.17,.055,.055,'papelp'),'papelp',{x:-.86,y:-H/2+.038,z:.1,ry:.05});for(const[x,l,q]of[[-.60,.12,.05],[-.42,.11,-.12],[.62,.1,.1]])pon(G,uv(new THREE.CylinderGeometry(.012,.012,l,7),'papelp'),'papelp',{x,y:-H/2+.024,z:.105,rz:PI/2,ry:q})}
  aplique('O',1.38,.72);aplique('O',-1.60,.72);
  cortina('O',2.35,-.75,.92,-.32,.16,-.42,.28,.36);cortina('O',-2.75,-.72,.42,-.02,.36,.02,.44,.18);
  cano('O',1.62,ZN,1.50,.052,.13,[1.4,.75,-.1,-.4,-1.35,-2.3]);{const G=muro('O',1.62,1.5,.13);pon(G,tuboG([[.02,0,0],[-.07,.015,0],[-.1,.09,0],[-.1,.26,0]],.055,'tubo',8,8),'tubo');const K=muro('O',-.25,1.5,.13);pon(K,uv(new THREE.CylinderGeometry(.04,.045,.3,9),'tubo',(u,v)=>[v,u]),'tubo',{y:.15});pon(K,bola(.07,'tubo'),'tubo')}
  // cables colgando
  const cable=(l,P,r=.011)=>h.put(l,tuboG(P,r,'negro',18,4),M,{sombra:false,contorno:false});
  cable('O',[[XO+.3,YT-.05,3.3],[XO+.32,1.28,2.55],[XO+.3,1.22,1.85],[XO+.2,1.42,1.45],[XO+.2,YT,1.0]]);cable('O',[[XO+.28,YT-.1,2.9],[XO+.3,1.33,2.3],[XO+.3,1.12,1.75],[XO+.22,1.5,1.4]],.008);
  cable('N',[[XO+.2,1.5,-1.95],[XO+.35,1.24,-2.35],[XO+.7,1.12,ZN+.4],[-1.75,1.28,ZN+.2],[-1.35,1.6,ZN+.15]],.013);cable('N',[[XO+.15,1.55,-2.1],[XO+.4,1.12,-2.6],[XO+.9,1.18,ZN+.3],[-1.6,1.5,ZN+.15]],.009);
  // bombillo colgado
  {const G=grupo('O',{x:-2.4,y:.99,z:-1.59});pon(G,cil(.008,.008,.75,5,'negro'),'negro',{y:.68,c:0});const e=1.3;pon(G,torno([[0,.33],[.02,.33],[.028,.28],[.045,.25],[.045,.17],[.062,.165],[.062,.15],[.04,.145],[.04,.12]],12,'negro'),'negro',{y:.03});pon(G,caja(.15,.016,.016,'bronce'),'bronce',{y:.23,c:0});pon(G,cil(.036,.036,.05,10,'laton'),'laton',{y:.105,c:0});
   const v=[[.034,.085],[.045,.05],[.078,-.01],[.085,-.055],[.07,-.105],[.035,-.135],[0,-.14]].map(q=>new THREE.Vector2(...q));G.put(new THREE.LatheGeometry(v,14),vid,{e,y:-.01});G.put(new THREE.SphereGeometry(.045,12,9),luzB,{y:-.07,e:[1,1.25,1]});G.luz(0,-.05,0,.5,'#b08c62',.04);G.luz(0,-.05,0,1.7,'#46290f',.04)}
  // ============ escritorio de la deuda ============
  butaca('O',-2.36,2.14,PI/2+.3,'capi','madera',1.06);
  {const W=1.60,D=.78,H=.80,G=grupo('O',{x:-1.86,y:F,z:1.84,ry:1.93}),q=.44;som('O',-1.86,1.84,W,D,1.93);
   pon(G,cajaC(W+.06,.045,D+.06,'madera','madera','tapa'),'tapa',{y:H-.02});pon(G,caja(W+.02,.03,D+.02,'osc'),'osc',{y:H-.055,c:0});
   for(const s of[-1,1]){const x=s*(W/2-q/2);pon(G,cajaC(q,H-.14,D-.04,'osc','lado','osc'),'lado',{x,y:H/2+.0});pon(G,caja(q+.05,.08,D+.02,'madera'),'madera',{x,y:.04});for(const e of[-1,1])pon(G,caja(.035,H-.17,.03,'madera'),'madera',{x:x+e*(q/2-.012),y:H/2,z:D/2-.015,c:0});
    if(s<0)for(let i=0;i<4;i++){const g=cajaC(q-.06,.135,.03,'cajon','madera','madera');pon(G,g,'cajon',{x,y:H-.155-i*.148,z:D/2-.01})}
    else{pon(G,cajaC(q-.06,.135,.03,'cajon','madera','madera'),'cajon',{x,y:H-.155,z:D/2-.01});pon(G,cajaC(q-.06,.42,.03,'puerta','madera','madera'),'puerta',{x,y:H-.45,z:D/2-.01});pon(G,bola(.014,'laton',6),'laton',{x:x-.13,y:H-.44,z:D/2+.015,c:0})}}
   pon(G,cajaC(W-2*q-.02,.13,.03,'cajon','madera','osc'),'cajon',{y:H-.15,z:D/2-.03});pon(G,caja(W-2*q,.14,.03,'osc'),'osc',{y:H-.15,z:-D/2+.05,c:0});
   const Y=H+.004,g=grupo('O',{y:Y},G.Q),pap=(x,z,r,e=1)=>{const n=new THREE.PlaneGeometry(.21*e,.275*e);n.rotateX(-PI/2);pon(g,uv(n,'hoja'),'hoja',{x,y:.004,z,ry:r,c:0})};
   pap(-.2,.0,1.2,1.1);pap(.02,-.13,1.5,1.12);pap(-.35,-.2,.9,.9);
   // teléfono viejo
   {const t=g.sub({x:-.46,z:.08,ry:.25});pon(t,cajaC(.17,.12,.17,'osc','osc','osc'),'osc',{y:.06});pon(t,caja(.21,.02,.21,'madera'),'madera',{y:.01});pon(t,cil(.03,.05,.08,10,'laton'),'laton',{y:.155,c:0});pon(t,tuboG([[-.07,.24,0],[-.05,.20,0],[.05,.20,0],[.07,.24,0]],.011,'laton',8),'laton',{c:0});pon(t,cil(.017,.017,.26,8,'negro'),'negro',{y:.245,rz:PI/2});for(const s of[-1,1]){pon(t,torno([[.018,0],[.024,.03],[.045,.06],[.04,.066],[0,.05]],10,'laton'),'laton',{x:s*.14,y:.255,rz:PI,c:0})}pon(t,disco(.045,'laton',12),'laton',{y:.07,z:.087,c:0});pon(t,tuboG([[-.14,.2,.0],[-.2,.1,.02],[-.17,.02,.05],[-.09,.02,.04]],.006,'negro',8,4),'negro',{c:0})}
   {const t=g.sub({x:-.29,z:.22});pon(t,torno([[0,0],[.045,0],[.048,.03],[.036,.05],[.018,.056],[.02,.075],[0,.076]],10,'negro'),'negro')} // tintero
   {const t=g.sub({x:.12,z:.12,ry:.08});pon(t,caja(.28,.028,.14,'laton'),'laton',{y:.014});for(const x of[-.02,.085])pon(t,torno([[0,0],[.032,0],[.034,.03],[.02,.045],[.024,.055],[.01,.075],[0,.08]],9,'bronce'),'bronce',{x,y:.028,c:0});pon(t,cil(.012,.02,.04,8,'laton'),'laton',{x:-.10,y:.045});pon(t,cil(.009,.004,.23,6,'negro'),'negro',{x:-.125,y:.15,rz:.3,c:0})}
   balanza(g,.30,0,-.16,.95,.25);for(const[x,z,n]of[[.45,-.18,13],[.52,-.13,10],[.42,-.09,9],[.50,-.05,7],[.57,-.05,4],[.38,-.02,2]])pilaM(g,x,0,z,n);mon(g,.33,0,.02);mon(g,-.05,0,.24);mon(g,.45,.0,.05)}
  // ============ MURO N ============
  butaca('O',-2.40,-2.0,PI/2-.38,'velo','bronce',.92);
  {const G=grupo('N',{x:-2.55,y:F,z:-2.72,ry:.12});archivador(G,.50,1.22,.5,3,2);pila(G,.02,1.22,-.22,.36,.20,.28,.15);som('N',-2.55,-2.95,.55,.5)}
  {const G=grupo('N',{x:-2.10,y:F,z:-2.50,ry:.25});metalbox(G,0,0,0,.44,.27,.32);for(let i=0;i<9;i++)fajo(G,R(-.13,.13),.27+(i>5?.05:0),R(-.08,.08),R(0,3),{e:.8});som('N',-2.1,-2.5,.45,.35)}
  {const G=grupo('N',{x:-1.39,y:F,z:-2.92});librero(G,1.32,1.86,[1.33,.87,.43,.10],[[['-',.02],['h',.34,3],['-',.04],['t'],['-',.04],['b',5,2]],[['b',4,1],['-',.03],['s'],['-',.02],['p',.36,.2]],[['p',.46,.22],['-',.06],['c',.38,.29]],[['h',.38,3],['-',.08],['b',5,2]]]);som('N',-1.39,-3.1,1.3,.4);
   const t=G.sub({y:1.866});metalbox(t,-.36,0,-.16,.42,.32,.32,.12);pila(t,.22,0,-.13,.46,.15,.28,-.05)}
  {const G=grupo('N',{x:.02,y:F,z:-2.92});librero(G,1.38,1.92,[1.40,.95,.54,.10],[[['b',5,1],['-',.08],['h',.32,1],['b',4,2]],[['b',4,1],['-',.05],['d'],['-',.06],['p',.40,.24]],[['b',4,1],['-',.04],['h',.32,1],['b',5,2]],[['k',.44,.30],['-',.06],['p',.46,.24]]]);som('N',.02,-3.1,1.36,.4);
   const t=G.sub({y:1.926});balanza(t,-.32,0,-.12,.92,.1);
   {const r=t.sub({x:.10,z:-.15,ry:-.08});pon(r,caja(.34,.03,.2,'madera'),'madera',{y:.015});pon(r,cajaC(.28,.20,.17,'osc','osc','osc'),'osc',{y:.13});const s=new THREE.Shape();s.moveTo(-.15,0);s.lineTo(-.15,.02);s.absarc(0,.02,.15,PI,0,true);s.lineTo(.15,0);s.closePath();pon(r,uv(new THREE.ExtrudeGeometry(s,{depth:.18,bevelEnabled:false,curveSegments:7}),'madera',(u,v)=>[u*1.5+.4,v*2+.2]),'madera',{y:.22,z:-.09});pon(r,disco(.088,'esfera',18),'esfera',{y:.215,z:.0925,c:0});pon(r,aro(.09,.01,'laton',16),'laton',{y:.215,z:.092,c:0});pon(r,caja(.2,.035,.01,'laton'),'laton',{y:.07,z:.088,c:0})}
   {const r=t.sub({x:.50,z:-.13,ry:-.15});pon(r,torno([[0,0],[.10,0],[.105,.012],[.06,.03],[.03,.045],[.018,.08],[.012,.12]],12,'laton'),'laton');pon(r,tuboG([[0,.1,0],[.03,.17,-.02],[.06,.24,-.03],[.0,.30,-.02]],.011,'laton',8),'laton');const g=new THREE.CylinderGeometry(.085,.085,.36,12,1,true,-PI/2,PI);uv(g,'verde',(u,v)=>[v,1-Math.abs(u-.42)*1.9]);g.rotateZ(PI/2);g.rotateX(-PI/2+.3);r.put(g,T,{y:.235,z:.02,e:[1,1.15,1.1],c:0});r.put(new THREE.PlaneGeometry(.33,.14).applyMatrix4(M4({rx:PI/2+.25})),luzV,{y:.236,z:.025,c:0});for(const s of[-1,1])pon(r,cil(.02,.02,.012,8,'laton'),'laton',{x:s*.18,y:.25,z:.02,rz:PI/2,c:0})}}
  {const G=grupo('N',{x:1.32,y:F,z:-2.72,ry:-.22});baul(G,.82,.56,.5);som('N',1.32,-2.72,.85,.55,-.22);}
  cano('N',XO,XE,1.54,.055,.14,[-2.3,-1.6,-1.15,.0,.62,1.5,2.4]);aplique('N',1.65,.72);cortina('N',2.42,-.42,.36,-.02,.32,-.04,.36,.3);
  // ============ cofre de monedas abierto ============
  {const G=grupo('N',{x:1.08,y:F,z:-2.10,ry:-.22}),w=.5,H=.22,D=.32;for(const s of[-1,1]){pon(G,cajaC(w,H,.025,'lado','osc','hierro'),'osc',{y:H/2,z:s*(D/2-.012)});pon(G,cajaC(.025,H,D,'osc','osc','hierro'),'osc',{x:s*(w/2-.012),y:H/2})}
   for(const x of[-.2,.2])pon(G,caja(.035,H+.01,D+.02,'hierro'),'hierro',{x,y:H/2-.004,c:0});for(const y of[.02,H-.012])pon(G,caja(w+.015,.026,D+.015,'hierro'),'hierro',{y:y>.1?y:y,c:0,e:[1,1,1]});
   const g=new THREE.PlaneGeometry(w-.04,D-.04,6,5);g.rotateX(-PI/2);{const p=g.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i)/(w/2),b=p.getZ(i)/(D/2);p.setY(i,.06*(1-a*a)*(1-b*b)+R(0,.012))}g.computeVertexNormals()}pon(G,uv(g,'tesoro'),'moneda',{y:H-.0,c:0});for(let i=0;i<26;i++){const a=R(-.2,.2),b=R(-.11,.11);mon(G,a,H+.06*(1-a*a/.0625)*(1-b*b/.0256)+.002,b,{rx:R(-.5,.5),rz:R(-.5,.5)})}
   const t=G.sub({y:H+.005,z:-D/2,rx:-.35});pon(t,cajaC(w+.02,.30,.03,'osc','osc','hierro'),'osc',{y:.15,z:-.05});pon(t,cajaC(w+.02,.05,.09,'lado','osc','osc'),'osc',{y:.30,z:-.02});for(const s of[-1,1])pon(t,cajaC(.025,.30,.09,'osc','osc','osc'),'osc',{x:s*w/2,y:.15,z:-.02});for(const x of[-.2,.2])pon(t,caja(.035,.32,.012,'hierro'),'hierro',{x,y:.16,z:-.031,c:0});
   pon(G,caja(.09,.09,.02,'laton'),'laton',{y:H-.07,z:D/2+.01});pon(G,caja(.012,.035,.01,'negro'),'negro',{y:H-.075,z:D/2+.021,c:0});som('N',1.08,-2.10,.5,.36,-.22)}
  // ============ piso: grilletes, candado, llaves, montones de billetes ============
  const P=grupo('piso',{y:F});candado(P,1.42,.03,-1.22,1.3,{rx:-PI/2+.25,ry:.5});
  {pon(P,aro(.085,.02,'hierro',16,6),'hierro',{x:1.62,y:.03,z:-1.42,rx:PI/2+.12});pon(P,aro(.085,.02,'hierro',16,6),'hierro',{x:1.95,y:.03,z:-1.20,rx:PI/2-.1});for(let i=0;i<7;i++)pon(P,aro(.026,.009,'hierro',8,4),'hierro',{x:1.70+i*.032,y:.02,z:-1.38+Math.sin(i*1.1)*.03+i*.022,rx:i%2?PI/2:.3,ry:.5,e:[1.35,1,1],c:0})}
  for(let i=0;i<70;i++){const k=i%4,a=[[1.25,-1.62,.30],[-1.15,2.62,.25],[1.3,1.0,.3],[2.1,.6,.3]][k],q=R(0,6.3),s=Math.sqrt(R())*a[2];mon(P,a[0]+Math.cos(q)*s,R(0,.004),a[1]+Math.sin(q)*s)}
  const en=l=>grupo(l,{y:F});
  // montones bajos que nunca se esconden (se ven desde la cámara del cuadro)
  torre(P,-.92,2.95,2,2,4,.5);torre(P,2.45,-1.05,2,2,4,1.35);monton(P,-.92,2.60,.62,.46,44,.17);monton(P,2.12,-1.98,.6,.5,44,.17);monton(P,2.12,.85,.32,.35,10,.09);monton(P,.05,3.05,.36,.25,12,.12);monton(P,.35,-2.55,.45,.16,8,.05);
  {const G=en('O');torre(G,-2.62,.25,2,2,3,1.4);torre(G,-2.60,-.38,2,3,5,1.55);torre(G,-1.52,2.80,2,2,7,1.93);monton(G,-2.42,.72,.36,.5,26,.17);monton(G,-2.4,-1.05,.36,.45,22,.13);monton(G,-2.45,3.05,.42,.36,26,.30)}
  {const G=en('E');torre(G,2.52,-2.95,2,2,6,.1);torre(G,2.45,.86,2,2,5,1.5);monton(G,2.35,-2.55,.45,.55,40,.32);monton(G,2.35,2.45,.4,.55,36,.26)}
  {const G=en('N');monton(G,1.95,-3.02,.25,.2,8,.2)}
  {const G=en('S');torre(G,.05,3.3,2,1,5,PI);torre(G,1.45,3.25,2,2,6,.1);monton(G,1.42,2.85,.35,.3,14,.16)}
  // billetes sueltos con volumen, en los montones y salpicados
  for(const[x,z,a,b,n]of[[-1.3,2.75,.8,.5,30],[2.1,-1.8,.6,.8,40],[2.0,.8,.6,.8,24],[-2.4,.4,.35,.8,18],[.3,2.6,1.1,.6,30],[2.0,2.4,.6,.7,20],[.9,-2.35,1.0,.3,18],[1.45,.1,.3,1.2,16],[-1.45,-.4,.3,1.3,16]])for(let i=0;i<n;i++){const X=x+R(-1,1)*a,Z=z+R(-1,1)*b;if(!choca(X,Z,.13,.05,0))suelto(P,X,.004,Z,{rx:R(-.05,.05),rz:R(-.05,.05)},R()<.7?0:1)}
  // ============ MURO E (no sale en el cuadro): archivadores, aplique, cortinas, avisos de cobro ============
  let na=0;const aviso=(l,u,y,r,e=1,d=.03)=>{const G=muro(l,u,y,d).sub({rz:r,e}),k='av'+(na++%3);pon(G,uv(new THREE.PlaneGeometry(.30,.39),k),k,{c:0});pon(G,bola(.014,'laton',6),'laton',{y:.17,z:.01,c:0})};
  const corcho=(l,u,y,w,H)=>{const G=muro(l,u,y,.02);sm(l,u,y-.04,w*1.25,H*1.35);pon(G,uv(new THREE.PlaneGeometry(w,H),'corcho'),'corcho',{z:.035,c:0});for(const s of[-1,1]){pon(G,caja(w+.09,.055,.045,'madera'),'madera',{y:s*H/2,z:.03});pon(G,caja(.055,H,.045,'madera'),'madera',{x:s*w/2,z:.03})}};
  aplique('E',1.38,.72);aplique('E',-1.74,.62);cortina('E',-2.62,-.62,.55,-.44,.0,-.5,.06,.30);cortina('E',2.75,-.60,.68,.10,.5,.08,.58,.36);cano('E',ZN,ZS,1.50,.052,.13,[-2.6,-1.2,0,1.3,2.6]);
  {const G=grupo('E',{x:XE-.55,y:F,z:-.32,ry:-PI/2});archivador(G,.5,1.22,.5,3,0);pila(G,0,1.22,-.25,.38,.18,.28);som('E',XE-.3,-.32,.55,.55)}{const G=grupo('E',{x:XE-.55,y:F,z:.24,ry:-PI/2});archivador(G,.5,1.22,.5,3);metalbox(G,0,1.22,-.25,.4,.28,.32,.1);som('E',XE-.3,.24,.55,.55)}
  {const G=grupo('E',{x:XE-.34,y:F,z:1.55,ry:-PI/2+.1});baul(G,.85,.56,.5);som('E',XE-.34,1.55,.55,.9);craneo(G,-.2,.56,.02,.11,.3);pila(G,.2,.56,0,.36,.14,.26)}
  for(const a of[[-.95,.75,.06],[-.58,.88,-.05],[.72,.80,.04],[1.02,.55,-.07],[-.8,.32,-.08]])aviso('E',...a);
  // ============ MURO S (no sale en el cuadro): librero, sillón, avisos ============
  {const G=grupo('S',{x:-1.0,y:F,z:ZS-.38,ry:PI});librero(G,1.38,1.86,[1.36,.92,.50,.10],[[['b',6,1],['-',.05],['p',.38,.2]],[['c',.40,.3],['-',.05],['s'],['-',.05],['b',5,1]],[['h',.34,3],['-',.05],['d'],['b',6,2]],[['p',.44,.22],['-',.04],['k',.44,.28]]]);som('S',-1.0,ZS-.2,1.36,.4);const t=G.sub({y:1.866});metalbox(t,-.3,0,-.16,.42,.3,.3,-.1);pila(t,.25,0,-.15,.42,.16,.26,.1)}
  butaca('S',.72,2.98,PI-.25,'velo','bronce',1.0);aplique('S',1.65,.72);cano('S',XO,XE,1.54,.055,.14,[-2.2,-.8,.4,1.6]);cortina('S',-2.38,-.42,.42,.0,.36,-.02,.4,.3);
  corcho('S',.66,.93,1.40,.86);for(const a of[[.18,1.10,.05,.85],[.50,1.14,-.06,.85],[.85,1.12,.04,.85],[1.17,1.09,-.03,.85],[.22,.74,-.06,.85],[.67,.71,.03,.85],[1.12,.73,.07,.85]])aviso('S',...a,.068);{const G=grupo('S',{x:2.15,y:F,z:ZS-.36,ry:PI-.1});baul(G,.75,.5,.45);som('S',2.15,ZS-.36,.8,.5)}
  // ============ el Cobrador, junto a la pizarra y con la pluma sobre la mesa ============
  h.jefe('co_jefe',-1.66,-.70,2.13);
 }};
