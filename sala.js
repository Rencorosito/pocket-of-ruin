// LA APUESTA SOBRE LA BARRA: monedas y la bola 8 de verdad en la escena del Cantinero. Solo se ven en "¿Doblas?".
(()=>{if(!window.BAR)return;let g,mo,bo,so,T,n0=-1,t0=0,aco=null,of='';const O=document.getElementById('ov');
// pilas: x, z, monedas. Con cada apuesta ganada hay más
const PIL=[[-.27,.3,9],[-.19,.33,6],[-.33,.36,5],[-.24,.38,3],[-.12,.28,8],[-.38,.27,10],[-.31,.21,13],[-.16,.2,12],[-.06,.36,5],[-.43,.35,6],[-.23,.13,17],[-.08,.16,10]];
const pilas=l=>PIL.slice(0,[7,9,12][l]||12);
function pone(l){const o=new T.Object3D();let i=0,s=3;const r=()=>(s=s*16807%2147483647)/2147483647;for(const[x,z,k]of pilas(l))for(let j=0;j<k;j++){o.position.set(x+(r()-.5)*.007,.0055+j*.0098,z+(r()-.5)*.007);o.rotation.set(0,r()*6,0);o.updateMatrix();mo.setMatrixAt(i++,o.matrix)}
 // sueltas, caídas alrededor
 for(const[x,z,a]of[[-.1,.43,.0],[-.35,.45,.0],[-.03,.27,.0],[-.2,.455,.25]]){o.position.set(x,.006+a*.03,z);o.rotation.set(a,r()*6,0);o.updateMatrix();mo.setMatrixAt(i++,o.matrix)}
 mo.count=i;mo.instanceMatrix.needsUpdate=true;so.children.forEach((q,i)=>q.visible=i==5||i<pilas(l).length&&i<5)}
BAR.parte({n:'apuesta',arma(h){T=h.THREE;g=h.g(h.sc,0,h.MESA.y,0);g.visible=false;
 const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#c9952f';x.fillRect(0,0,64,64);x.strokeStyle='#7a5210';x.lineWidth=3;x.beginPath();x.arc(32,32,25,0,7);x.stroke();x.fillStyle='#6b450c';x.beginPath();x.arc(32,28,11,0,7);x.fill();x.fillRect(26,36,12,9);x.fillStyle='#e6b95a';x.fillRect(26,25,5,6);x.fillRect(34,25,5,6);
 const cara=new T.CanvasTexture(c);cara.encoding=T.sRGBEncoding;const mc=new T.MeshStandardMaterial({map:cara,color:'#ffdf9a',metalness:.35,roughness:.42}),ml=new T.MeshStandardMaterial({color:'#b27a1e',metalness:.35,roughness:.45});
 mo=new T.InstancedMesh(new T.CylinderGeometry(.036,.036,.0092,14),[ml,mc,mc],140);mo.castShadow=mo.receiveShadow=true;mo.frustumCulled=false;g.add(mo);
 // el número se repinta: con el desgaste de la partida parecía un 6
 const cb=ballCv(8,''),v=cb.getContext('2d');v.setTransform(1,0,0,1,0,0);v.fillStyle='#e6dcc0';v.beginPath();v.arc(256,256,74,0,7);v.fill();v.fillStyle='#14100b';v.font='800 118px "Roboto Condensed",sans-serif';v.textAlign='center';v.textBaseline='middle';v.fillText('8',256,264);const tb=new T.CanvasTexture(cb);tb.encoding=T.sRGBEncoding;bo=new T.Mesh(new T.SphereGeometry(.082,28,20),new T.MeshStandardMaterial({map:tb,roughness:.22,metalness:0}));bo.position.set(.25,.082,.3);bo.castShadow=true;g.add(bo);
 // sombra pegada a la tapa
 const s=document.createElement('canvas');s.width=s.height=32;const y=s.getContext('2d'),d=y.createRadialGradient(16,16,2,16,16,16);d.addColorStop(0,'#000c');d.addColorStop(1,'#0000');y.fillStyle=d;y.fillRect(0,0,32,32);const ms=new T.MeshBasicMaterial({map:new T.CanvasTexture(s),transparent:true,depthWrite:false});so=new T.Group();g.add(so);
 for(const[a,b]of[...PIL.slice(0,5),[.25,.3]]){const q=new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),ms);q.position.set(a,.0025,b);const w=a>0?.25:.13;q.scale.set(w,1,w);so.add(q)}},
entra(){t0=BAR.S.t;of=''},
anima(t){const on=O.classList.contains('apu');if(g.visible!=on){g.visible=on;if(!on){BAR.cam.clearViewOffset();of=''}}if(!on)return;const l=+O.dataset.l||0;if(l!=n0)pone(n0=l);
 if(aco!==BAR.aco){aco=BAR.aco;const k=aco?1.3:1.22;g.position.set(aco?-.06:.03,BAR.MESA.y,aco?-.12:-.36);g.scale.setScalar(k)}
 // la cámara se acomoda: la apuesta queda justo encima del panel y el sombrero debajo del letrero, en cualquier teléfono
 const w=innerWidth,H=innerHeight,k=w+'x'+H;if(of!=k){const p=O.querySelector('.ap .lbv'),u=O.querySelector('.ap h2');if(p){const c=BAR.cam;if(c.position.y>.5)of=k;c.clearViewOffset();if(aco)c.setViewOffset(w,H,w*.21,0,w,H);else{const yb=BAR.pantalla(0,BAR.MESA.y,.16)[1],yh=BAR.pantalla(0,2.0,-.75)[1],a=p.offsetTop-6,b=u.offsetHeight-6,z=Math.max(1,Math.min(1.4,(yb-yh)/(a-b)));c.setViewOffset(w,H,-(z-1)*w/2,yb-z*a,w*z,H*z)}}}
 // la 8 llega rodando hasta su sitio y se queda
 const q=BAR.quieto()?1:Math.min(1,(t-t0)/1.1),e=1-Math.pow(1-q,3),x=.25+(1-e)*.55;bo.position.x=x;bo.rotation.set(-.55,-.12,-(x-.25)/.082,'ZXY')}})})();
