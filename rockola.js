// LA ROCKOLA Y SU MESITA: una en cada cuarto. Lo que tienes son figuritas (figuras.js) puestas en las gradas de la mesita.
// ROCK.arma(h) las construye una vez, ROCK.va(cuarto,luz) las coloca, ROCK.pinta({...}) pone las figuras, ROCK.paso(t) las anima.
// Lugares: a0-a8 artefactos puestos, c0-c2 guardados, d0-d2 bebidas
(()=>{
let T,H,g,mesa,face,cv,cx,tex,disco,etq,sel,halo,nA,nB,nC,caja,cajaM,aros,mf,fig={},el='',gol='',luz='#ffb45a',ult='',fl=0,v;
const AN=.8,FA=.232,PI=Math.PI,
// x, z, giro. y es el piso del cuarto
SITIO={_:[-1.18,-2.5,.3],relojero:[-1.12,-2.55,.3],viuda:[-1.12,-2.5,.3],arbitro:[-1.1,-2.72,.28],cobrador:[-1.1,-2.5,.3],banquera:[-1.12,-2.5,.3],ocho:[-1.12,-2.45,.3]},
// la mesita va a la derecha de la rockola: x desde la rockola, z desde la rockola
MX=1.27,MZ=-.02,ALTO=[.78,.68,.58],TAM=.228,LUG={};
for(let i=0;i<9;i++)LUG['a'+i]=i<5?[(i-2)*.262,ALTO[0],-.215,TAM]:[(i-6.5)*.262,ALTO[1],0,TAM];
for(let i=0;i<3;i++){LUG['d'+i]=[-.53+i*.19,ALTO[2],.215,TAM*.8];LUG['c'+i]=[.15+i*.19,ALTO[2],.215,TAM*.72]}
const py=y=>(1.51-y)/1.02*792;
const ROCK=window.ROCK={g:null,
arma(h){H=h;T=h.THREE;g=ROCK.g=new T.Group();const S=(c,r=.6,m=0,map)=>{const q=new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});if(map)q.map=map;return q},
  mad=S('#b0643a',.5,0,h.tx('r_wood',1,1)),osc=S('#3a2015',.6,0,h.tx('r_wood',1,1)),lat=S('#d9a441',.32,.75),hue=S('#e6d8b4',.7),neg=S('#15100d',.9),tela=S('#6a1512',.95);
 const p=(geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=o.receiveShadow=true;g.add(o);return o},
  B=(a,b,c)=>new T.BoxGeometry(a,b,c),C=(a,b,l,n=10)=>new T.CylinderGeometry(a,b,l,n);
 const arco=(w,y0,y1)=>{const s=new T.Shape(),r=w/2;s.moveTo(-r,y0);s.lineTo(r,y0);s.lineTo(r,y1);s.absarc(0,y1,r,0,PI,false);s.lineTo(-r,y0);return s};
 // mueble
 p(B(.94,.09,.52),osc,0,.045,0);p(B(.88,.06,.48),lat,0,.115,0);
 {const e=new T.ExtrudeGeometry(arco(AN,.14,1.17),{depth:.4,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:1,curveSegments:16});const u=e.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*1.2,u.getY(i)*1.2);p(e,mad,0,0,-.2)}
 // cara iluminada
 cv=document.createElement('canvas');cv.width=512;cv.height=792;cx=cv.getContext('2d');tex=new T.CanvasTexture(cv);tex.encoding=T.sRGBEncoding;tex.anisotropy=8;
 {const e=new T.ShapeGeometry(arco(.66,.49,1.18),18),a=e.attributes.position,u=e.attributes.uv;for(let i=0;i<a.count;i++)u.setXY(i,(a.getX(i)+.33)/.66,(a.getY(i)-.49)/1.02);face=new T.Mesh(e,new T.MeshBasicMaterial({map:tex,color:'#d8d8d8'}));face.position.z=FA-.006;g.add(face)}
 // marco de latón y tubos de neón que recorren el arco
 const tubo=(w,y0,r,z,m,n=30)=>{const P=[],q=w/2;P.push(new T.Vector3(-q,y0,z));for(let i=0;i<=12;i++){const a=PI-PI*i/12;P.push(new T.Vector3(Math.cos(a)*q,1.18+Math.sin(a)*q,z))}P.push(new T.Vector3(q,y0,z));const cp=new T.CurvePath();for(let i=1;i<P.length;i++)cp.add(new T.LineCurve3(P[i-1],P[i]));const o=new T.Mesh(new T.TubeGeometry(cp,n,r,6),m);g.add(o);return o};
 tubo(.675,.47,.014,FA,lat,44);nA=new T.MeshBasicMaterial({color:'#ff9a3a'});nB=new T.MeshBasicMaterial({color:'#4fd0ff'});tubo(.745,.3,.017,FA+.004,nA,44);
 [-1,1].forEach(s=>{p(C(.02,.02,.76,8),nB,s*.427,.62,.1);p(C(.02,.02,.76,8),nB,s*.427,.62,-.1)});
 h.caliente(nA,1.7);h.caliente(nB,1.7);
 // fémures en las esquinas
 [-1,1].forEach(s=>{const x=s*.43,z=.215;p(C(.024,.03,.98,7),hue,x,.66,z);for(const y of[.16,1.15])for(const d of[-.022,.022]){p(new T.SphereGeometry(.036,8,6),hue,x+d,y,z+.004)}});
 // parlante: costillas sobre tela roja
 p(B(.6,.24,.02),tela,0,.31,.212);p(B(.64,.02,.05),lat,0,.44,.215);p(B(.64,.02,.05),lat,0,.18,.215);
 p(C(.016,.016,.24,6),hue,0,.31,.245);for(let i=0;i<4;i++)[-1,1].forEach(s=>p(new T.TorusGeometry(.115+.012*Math.sin(i),.0105,5,9,2.5),hue,s*.125,.375-i*.052,.226,0,s>0?0:PI,.32));
 // consola: teclas, ranura de fichas
 p(B(.7,.05,.1),osc,0,.475,.25,.5);for(let i=0;i<7;i++)p(B(.05,.022,.04),i%2?hue:lat,-.24+i*.08,.505,.262,.5);
 p(B(.06,.1,.03),lat,.33,.31,.222);p(B(.008,.045,.01),neg,.33,.32,.24);
 // calavera arriba
 {const c=new T.Group(),K=(geo,m,x,y,z,sx=1,sy=1,sz=1,rx=0)=>{const o=p(geo,m,x,y,z,rx);o.scale.set(sx,sy,sz)};
  K(new T.IcosahedronGeometry(.105,1),hue,0,1.68,.05,1,.95,1.05);K(B(.11,.07,.09),hue,0,1.605,.095);[-1,1].forEach(s=>K(new T.SphereGeometry(.029,8,6),neg,s*.041,1.672,.135,1,1.1,.7));K(new T.ConeGeometry(.014,.03,3),neg,0,1.635,.146);for(let i=0;i<5;i++)K(B(.015,.026,.012),hue,-.036+i*.018,1.572,.138);
  nC=new T.MeshBasicMaterial({color:'#ff6a2a'});h.caliente(nC,2);[-1,1].forEach(s=>K(new T.SphereGeometry(.011,6,5),nC,s*.041,1.672,.154))}
 // disco que gira en la cúpula
 {const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#0d0c0e';x.beginPath();x.arc(128,128,126,0,7);x.fill();for(let r=52;r<122;r+=5){x.strokeStyle=r%3?'#26242a':'#3a3740';x.lineWidth=1.5;x.beginPath();x.arc(128,128,r,0,7);x.stroke()}for(const a of[.5,3.64]){const q=x.createConicGradient?x.createConicGradient(a-.4,128,128):null;if(q){q.addColorStop(0,'#fff0');q.addColorStop(.06,'#ffffff40');q.addColorStop(.12,'#fff0');q.addColorStop(1,'#fff0');x.fillStyle=q;x.beginPath();x.arc(128,128,122,0,7);x.fill()}}
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;disco=new T.Mesh(new T.CircleGeometry(.135,28),new T.MeshBasicMaterial({map:t,color:'#e0e0e0'}));disco.position.set(0,1.315,FA+.004);g.add(disco);
  const e=document.createElement('canvas');e.width=e.height=96;etq=new T.CanvasTexture(e);etq.encoding=T.sRGBEncoding;etq.c=e;const l=new T.Mesh(new T.CircleGeometry(.05,20),new T.MeshBasicMaterial({map:etq,color:'#e0e0e0'}));l.position.z=.002;disco.add(l)}
 // brazo
 p(C(.007,.007,.17,6),lat,.15,1.37,FA+.014,0,0,.75);p(C(.02,.02,.025,8),lat,.21,1.43,FA+.01,PI/2);
 // luz en el piso
 {const c=h.cvs(64,64,x=>{const q=x.createRadialGradient(32,32,2,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(1,'#000');x.fillStyle=q;x.fillRect(0,0,64,64)});halo=new T.Mesh(new T.PlaneGeometry(1.9,1.5),new T.MeshBasicMaterial({map:c,color:luz,transparent:true,opacity:.34,blending:T.AdditiveBlending,depthWrite:false}));halo.rotation.x=-PI/2;halo.position.set(0,.012,.55);g.add(halo);
  if(h.redo){const o=new T.Mesh(new T.PlaneGeometry(1.5,1),new T.MeshBasicMaterial({map:h.redo,transparent:true,opacity:.8,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));o.rotation.x=-PI/2;o.position.y=.007;g.add(o)}}
 h.junta(g,[mad,osc,lat,hue,neg,tela,nA,nB,nC]);g.updateMatrixWorld(true);h.contorno(g.children.filter(o=>h.solido(o)&&o.material!==neg),g,.011);
 caja=new T.Mesh(B(1,1.85,.6),new T.MeshBasicMaterial({visible:false}));caja.position.y=.9;g.add(caja);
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
pinta(d){if(!g)return;el=d.el||'';const q=JSON.stringify([d.arts,d.caja,d.dr,d.n]),q2=d.disco+luz;
 if(q2!=ult){ult=q2;const c=cx,f=c.createLinearGradient(0,0,0,792);f.addColorStop(0,'#5a1f12');f.addColorStop(.35,'#7a2f14');f.addColorStop(.42,'#2a120a');f.addColorStop(1,'#160a07');c.fillStyle=f;c.fillRect(0,0,512,792);
  // rayos de la cúpula
  c.save();c.translate(256,py(1.315));for(let i=0;i<24;i++){c.rotate(PI/12);c.fillStyle=i%2?'#ffb45a30':luz+'2e';c.beginPath();c.moveTo(0,0);c.lineTo(-34,-330);c.lineTo(34,-330);c.fill()}c.restore();
  c.fillStyle='#1a0c08';c.fillRect(0,py(1.145),512,792);c.fillStyle='#d9a441';c.fillRect(0,py(1.145)-5,512,6);
  // tarjetas con los títulos de las canciones
  const az=(n=>()=>(n=n*16807%2147483647)/2147483647)(77),y0=py(1.12);for(let j=0;j<7;j++)for(let i=0;i<2;i++){const x=34+i*228,y=y0+j*66;c.fillStyle=(i+j)%3?'#e8d7a6':'#dcc48a';c.fillRect(x,y,216,54);c.fillStyle=(i+j)%2?'#b8402a':'#2a5a78';c.fillRect(x,y+22,216,10);c.fillRect(x,y,30,54);c.fillStyle='#fff0c8';c.fillRect(x+9,y+9,12,5);c.fillRect(x+9,y+38,12,5);c.fillStyle='#3a2414';for(const u of[9,40]){let p=x+42;while(p<x+196){const w=10+az()*30;c.fillRect(p,y+u,Math.min(w,x+204-p),6);p+=w+7}}}
  // luz de fondo entre tarjetas
  c.globalCompositeOperation='multiply';const l=c.createRadialGradient(256,y0+190,60,256,y0+190,330);l.addColorStop(0,'#ffe8c0');l.addColorStop(1,'#7a4a34');c.fillStyle=l;c.fillRect(0,y0-14,512,792);c.globalCompositeOperation='source-over';tex.needsUpdate=true;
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
paso(t){if(!g||!g.visible)return;const w=performance.now(),u=Math.min(1,(w-fl)/520),qt=H.quieto&&H.quieto();disco.rotation.z=-t*.0026;
 for(const c in fig){const o=fig[c];if(!o.visible)continue;const L=LUG[c],e=c==el,b=c==gol&&u<1?Math.sin(u*PI):0,na=Math.min(1,(w-(o.nace||0))/380),s=L[3]*(qt?1:na<1?1+.35*Math.sin(na*PI)-(1-na)*.6:1)*(1+b*.35+(e?.22:0));o.scale.setScalar(s);o.alza=(o.alza||0)+((e?.05:0)-(o.alza||0))*.2;o.position.y=L[1]+o.alza+b*.13;o.rotation.y=e&&!qt?t*.0016:c==gol&&u<1&&!qt?u*PI*2:0}
 const z=u<1&&LUG[gol]?gol:el,L=LUG[z];if(L){sel.position.set(L[0],L[1]+.004,L[2])}sel.material.opacity=u<1?(1-u)*.95:L?.5+.15*Math.sin(t*.006):0;halo.material.opacity=.3+.05*Math.sin(t*.0031)+(1-u)*.3},
// se esconde si queda entre la cámara y la mesa
ve(low,sx,sz){if(g)g.visible=mesa.visible=!(low&&-sz>.31)},
toca(r){return !!g&&g.visible&&(r.intersectObject(caja).length>0||r.intersectObject(cajaM).length>0)},
// cámara de cerca: la mesita entera arriba (o a la izquierda), con la rockola asomada
cam(c,W,Hh,land){const p=mesa.position,f=c.fov*PI/360,an=land?1.75:1.58,al=(W/Hh)*(land?.5:1),d=Math.max(1.5,an/2/Math.tan(f)/al),y=-.85+.7,q=.62;c.position.set(p.x+.04,y+Math.sin(q)*d,p.z+Math.cos(q)*d);c.lookAt(p.x-.03,y,p.z);c.near=Math.max(.1,d-.75);c.aspect=W/Hh;c.clearViewOffset();land?c.setViewOffset(W,Hh,W*.25,0,W,Hh):c.setViewOffset(W,Hh,0,Hh*.215,W,Hh);c.updateProjectionMatrix();c.updateMatrixWorld()}
}})();
