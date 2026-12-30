// LA MESA DEL RELOJERO: toda la mesa es el cristal de un reloj y la maquinaria gira de verdad por dentro, en 3D.
// El interior se dibuja aparte (antes) y el cristal lo muestra con su perspectiva. La aguja marca tu tiempo de tiro.
// Los cuatro engranajes duermen bajo sus escotillas: el Relojero los saca para un tiro y después los guarda.
// RELOJ.pon(h) coloca o quita · sale() abre · mete() guarda · paso(dt,estado) mueve · antes(rn,cam) dibuja el interior
(()=>{
let antes_,mov=1,T,H,g,ok=0,cri,ade,rt,rz_,ruedas=[],vol,esp,baj,cam_='',met=0,ag1,ag2,arco,hue,tap,sal,som,vap,t0=0,giro=0,vel=1,sube=1,abre=0,ani=0,quieto=0,seg=0;
const PI=Math.PI,RR=.58,ZQ=.05,AL=.05;
const HW=.635,HL=1.27,PW=.68,PL=1.315,FON=.235;
const lz=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};
const rueda=(x,cx,cy,r,n,col,bor)=>{x.beginPath();for(let i=0;i<n;i++)for(const[u,k]of[[-.3,.86],[-.17,1],[.17,1],[.3,.86]]){const a=(i+u)/n*2*PI;x.lineTo(cx+Math.cos(a)*r*k,cy+Math.sin(a)*r*k)}x.closePath();x.fillStyle=col;x.fill();x.strokeStyle=bor;x.lineWidth=r*.035;x.stroke()};
// esfera grabada en el cristal: números y minutos en oro, con un velo oscuro para que se lean
function texAro(){return lz(1024,1024,x=>{const c=512,m=(r,w,s)=>{x.beginPath();x.arc(c,c,r,0,7);x.lineWidth=w;x.strokeStyle=s;x.stroke()};m(462,72,'rgba(4,8,9,.42)');m(500,7,'#0b0804');m(500,4,'#d9ac55');m(424,6,'#0b0804');m(424,3.5,'#c08f3c');
 for(let i=0;i<60;i++){const a=i*PI/30,k=i%5==0;x.save();x.translate(c,c);x.rotate(a);x.fillStyle='#0b0804';x.fillRect(-(k?7:3.5),-497,k?14:7,k?25:17);x.fillStyle=k?'#ffd98a':'#b98a3e';x.fillRect(-(k?4.5:1.8),-496,k?9:3.6,k?22:14);x.restore()}
 x.font='700 46px Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'].forEach((n,i)=>{x.save();x.translate(c,c);x.rotate(i*PI/6);x.lineWidth=9;x.strokeStyle='#0b0804';x.strokeText(n,0,-449);x.fillStyle='#f0c56c';x.fillText(n,0,-449);x.restore()})})}
function texAguja(k){return lz(128,512,x=>{x.translate(64,0);x.beginPath();if(k){x.moveTo(-7,470);x.lineTo(-4,60);x.lineTo(0,6);x.lineTo(4,60);x.lineTo(7,470);x.arc(0,440,26,.2,PI-.2)}else{x.moveTo(-9,440);x.lineTo(-9,240);x.bezierCurveTo(-52,200,-30,120,0,40);x.bezierCurveTo(30,120,52,200,9,240);x.lineTo(9,440)}x.closePath();x.fillStyle=k?'#c8321e':'#f0e2b8';x.fill();x.strokeStyle='#0c0703';x.lineWidth=7;x.stroke()})}
function texTapa(){return lz(256,256,x=>{const c=128,q=x.createLinearGradient(40,30,210,230);q.addColorStop(0,'rgba(190,230,230,.34)');q.addColorStop(.45,'rgba(120,170,170,.1)');q.addColorStop(1,'rgba(150,200,200,.2)');x.beginPath();x.arc(c,c,112,0,7);x.fillStyle=q;x.fill();x.lineWidth=7;x.strokeStyle='#120a03';x.beginPath();x.moveTo(c,14);x.lineTo(c,242);x.stroke();x.lineWidth=3;x.strokeStyle='#d6a850';x.stroke()})}
function texHueco(){return lz(256,256,x=>{const c=128,m=(r,w,s)=>{x.beginPath();x.arc(c,c,r,0,7);x.lineWidth=w;x.strokeStyle=s;x.stroke()};m(116,20,'#0c0703');m(116,13,'#b98a3e');m(119,3,'#ffe0a0');for(let i=0;i<8;i++){const a=(i+.5)*PI/4;x.beginPath();x.arc(c+Math.cos(a)*116,c+Math.sin(a)*116,5,0,7);x.fillStyle='#2a1906';x.fill()}})}
// ---- EL INTERIOR: escena propia con un material de metal barato (dos luces, brillo cepillado y sombra por hondura)
const VM='varying vec3 vN,vW;varying vec3 vL;void main(){vL=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}';
const FM=`precision highp float;varying vec3 vN,vW,vL;uniform vec3 uC;uniform float uB,uF,uT;uniform vec3 uO;
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW),p=vW-uO;float ho=clamp(-p.y/${FON.toFixed(3)},0.,1.);
vec3 L=normalize(vec3(-.35,1.7,-.5)-p),R=reflect(-V,N);float d=max(dot(N,L),0.),s=pow(max(dot(R,L),0.),26.);
// cepillado circular y bandas de reflejo
float r=length(vL.xz),ce=.96+.04*sin(r*520.)*step(.6,N.y)*smoothstep(3.2,1.2,length(cameraPosition-vW)),bo=smoothstep(.45,.9,1.-abs(N.y-.62)*2.2),ba=smoothstep(.1,.9,.5+.5*sin(R.x*5.+R.z*3.4+1.));
vec3 c=uC*(.13+d*.5*ce)+(uC*.75+.08)*(ba*.42+s*1.6+bo*.8)*uB*mix(1.,.55,ho);
// resplandor de la forja en el fondo, más fuerte con los engranajes fuera
float gl=exp(-length(p.xz*vec2(1.5,.9))*1.9);c+=uC*mix(vec3(1.,.72,.42),vec3(1.,.4,.2),uF)*(gl*(.35+.5*ho)+uF*(.16+.1*sin(uT*5.)))*(.5+.5*max(-N.y,0.)+.25*max(N.y,0.));
c*=mix(1.,.4,ho*ho)*smoothstep(-.02,.13,min(${PW}-abs(p.x),${PL}-abs(p.z))+.03);
gl_FragColor=vec4(sqrt(clamp(c,0.,1.)),1.);}`;
const U_={uF:{value:0},uT:{value:0},uO:{value:null}};
const met_=(c,b=1)=>new T.ShaderMaterial({vertexShader:VM,fragmentShader:FM,uniforms:{uC:{value:new T.Color(c).convertSRGBToLinear()},uB:{value:b},uF:U_.uF,uT:U_.uT,uO:U_.uO}});
// rueda dentada calada, con n dientes, radio primitivo r y grosor h. La cara de arriba queda en y=0
function geoR(n,r,h,ra=5){const s=new T.Shape(),dt=r*2/n*1.05;for(let i=0;i<n;i++)for(const[u,q]of[[-.27,-.62],[-.13,.5],[.13,.5],[.27,-.62]]){const a=(i+u)/n*2*PI,k=r+q*dt;(i||u>-.27)?s.lineTo(Math.cos(a)*k,Math.sin(a)*k):s.moveTo(Math.cos(a)*k,Math.sin(a)*k)}s.closePath();
 const R1=r-dt*1.9,R0=Math.max(r*.24,.02);if(ra&&R1>R0+.012)for(let i=0;i<ra;i++){const p=new T.Path(),a0=i*2*PI/ra,w=2*PI/ra,g1=.013/R1,g0=Math.min(w*.36,.013/R0);p.absarc(0,0,R1,a0+g1,a0+w-g1,false);p.absarc(0,0,R0,a0+w-g0,a0+g0,true);p.closePath();s.holes.push(p)}
 const b=Math.min(.004,h*.2);return new T.ExtrudeGeometry(s,{depth:h-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b*.8,bevelSegments:1,curveSegments:5}).rotateX(-PI/2).translate(0,-h+b,0)}
function dentro(){ade=new T.Scene();baj=new T.Group();ade.add(baj);U_.uO.value=new T.Vector3();
 const col={f:met_('#e0b660',1.15),c:met_('#b87a50',1),m:met_('#b08c4c',.95),o:met_('#7c7562',.8),b:met_('#6d7170',.85),a:met_('#a3a8a4',1.3),n:met_('#2a2620',.5),r:met_('#d01838',1.8)},som=new T.MeshBasicMaterial({color:'#000',transparent:true,opacity:.5,depthWrite:false});
 const m=(geo,mt,x,y,z,ry=0,p=baj)=>{const o=new T.Mesh(geo,mt);o.position.set(x,y,z);o.rotation.y=ry;p.add(o);return o},C=(a,b,h,n=12)=>new T.CylinderGeometry(a,b,h,n);
 const eje=(x,y,z,r,k)=>{m(C(r,r*1.1,.02,12),col.a,x,y+.008,z);if(k)m(new T.SphereGeometry(r*.62,10,6),col.r,x,y+.018,z)};
 // una rueda. a = ángulo desde la anterior (grados, 90 = hacia la cabecera); engrana con ella diente con hueco
 const pon=(L,x,z,n,mt,pr,a)=>{const r=n*L.m;let v=L.v||1,f=0;if(pr){a*=PI/180;const D=pr.r+r;x=pr.x+Math.cos(a)*D;z=pr.z-Math.sin(a)*D;v=-pr.v*pr.n/n;f=a+PI+((a-pr.f)*pr.n-PI)/n}
  const geo=geoR(n,r,L.h,n<14?0:n>22?6:5),o=m(geo,mt,x,-L.d,z,f);if(L.s){const q=m(geo,som,x+.012,-L.d-L.h-.012,z+.018,f);q.scale.setScalar(1.02);q.renderOrder=-1;o.userData.q=q}
  eje(x,-L.d,z,Math.max(.012,r*.13),L.k);const w={o,x,z,n,r,v,f};ruedas.push(w);return w};
 const B={m:.0125,d:.175,h:.03,v:.5},M={m:.0095,d:.112,h:.026,v:-.9,s:1},F={m:.0075,d:.052,h:.022,v:2,s:1,k:1};
 {const c=pon(B,0,0,30,col.b);pon(B,0,0,26,col.o,c,90);pon(B,0,0,26,col.o,c,-90)}
 {const d=pon(M,.34,-.02,20,col.m);let q=pon(M,0,0,16,col.c,d,120);q=pon(M,0,0,22,col.m,q,75);pon(M,0,0,14,col.a,q,110);q=pon(M,0,0,14,col.a,d,250);q=pon(M,0,0,24,col.m,q,-100);pon(M,0,0,16,col.c,q,-60)}
 {M.v=.8;const i=pon(M,-.38,.3,22,col.m);let q=pon(M,0,0,14,col.a,i,70);q=pon(M,0,0,18,col.c,q,115);pon(M,0,0,24,col.m,q,85);q=pon(M,0,0,20,col.m,i,-95);pon(M,0,0,12,col.a,q,-60)}
 {const c=pon(F,0,0,12,col.a);pon(F,0,0,15,col.f,c,35);pon(F,0,0,15,col.f,c,215)}
 // espiral plana
 const esp_=(r0,r1,v,h)=>{const P=[];for(let i=0;i<=v*18;i++){const k=i/(v*18),a=k*v*2*PI,r=r0+(r1-r0)*k;P.push(new T.Vector3(Math.cos(a)*r,0,Math.sin(a)*r))}return new T.TubeGeometry(new T.CatmullRomCurve3(P),v*26,h,4)};
 // volante que va y viene, con tornillos y su espiral
 vol=new T.Group();vol.position.set(0,-.045,-.87);baj.add(vol);m(new T.TorusGeometry(.19,.013,7,40).rotateX(PI/2),col.f,0,0,0,0,vol);for(let i=0;i<2;i++)m(new T.BoxGeometry(.37,.012,.02),col.f,0,0,0,i*PI/2,vol);for(let i=0;i<12;i++){const a=i*PI/6+.26;m(C(.0095,.0095,.022,8).rotateZ(PI/2),col.a,Math.cos(a)*.21,0,Math.sin(a)*.21,-a,vol)}
 esp=m(esp_(.022,.105,5,.0032),col.a,0,-.066,-.87);{const q=m(new T.TorusGeometry(.19,.016,5,30).rotateX(PI/2),som,.014,-.1,-.85);q.renderOrder=-1}
 m(new T.BoxGeometry(.5,.014,.07),col.m,.33,-.022,-.87);m(C(.05,.05,.016,18),col.m,.09,-.022,-.87);m(C(.05,.05,.016,18),col.f,0,-.022,-.87);eje(0,-.014,-.87,.02,1);eje(.3,-.014,-.87,.014);eje(.5,-.014,-.87,.014);
 // barrilete con la cuerda a la vista
 {const x=0,z=.88,b=geoR(34,.215,.03,0);const w={o:m(b,col.f,x,-.062,z),v:.35,f:0,n:34};ruedas.push(w);m(C(.17,.17,.012,30),col.n,x,-.057,z);m(new T.TorusGeometry(.172,.007,6,36).rotateX(PI/2),col.f,x,-.05,z);const q=m(esp_(.03,.158,7,.005),col.a,x,-.047,z);w.o.userData.e=q;m(C(.03,.034,.03,14),col.f,x,-.045,z);eje(x,-.03,z,.017,1);const u=m(b,som,x+.014,-.105,z+.02);u.renderOrder=-1}
 // puentes de latón con sus tornillos
 for(const[x,z,l,a]of[[-.43,.06,.3,.5],[.45,.5,.26,-.7],[-.45,-1.06,.26,.3],[.47,-.42,.22,.9]]){m(new T.BoxGeometry(l,.012,.05),col.o,x,-.03,z,a);for(const s of[-1,1]){const u=x+Math.cos(a)*s*l*.5,w=z-Math.sin(a)*s*l*.5;m(C(.034,.034,.013,16),col.o,u,-.03,w);eje(u,-.024,w,.013)}}
 // platina del fondo con perlado, y las paredes de la caja
 {const t=lz(512,1024,x=>{x.fillStyle='#20282a';x.fillRect(0,0,512,1024);for(let j=0;j<44;j++)for(let i=0;i<22;i++){const u=i*24+(j%2)*12,w=j*24,q=x.createRadialGradient(u-4,w-4,1,u,w,17);q.addColorStop(0,'rgba(150,170,170,.3)');q.addColorStop(.8,'rgba(60,76,78,.18)');q.addColorStop(1,'rgba(0,0,0,.35)');x.fillStyle=q;x.beginPath();x.arc(u,w,17,0,7);x.fill()}});t.encoding=T.LinearEncoding;
  const p=new T.Mesh(new T.PlaneGeometry(PW*2,PL*2).rotateX(-PI/2),new T.ShaderMaterial({uniforms:{m:{value:t},uF:U_.uF,uT:U_.uT},vertexShader:'varying vec2 v;varying vec3 q;void main(){v=uv;q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;varying vec3 q;uniform sampler2D m;uniform float uF,uT;void main(){vec3 c=texture2D(m,v).rgb;c*=c;float g=exp(-length(q.xz*vec2(1.4,.8))*1.7);c=c*(.55+g)+mix(vec3(.13,.075,.03),vec3(.2,.05,.02)*(1.+.3*sin(uT*5.)),uF)*g;gl_FragColor=vec4(sqrt(c),1.);}'}));p.position.y=-FON;baj.add(p);
  for(const s of[-1,1]){m(new T.BoxGeometry(.02,FON,PL*2),col.n,s*(PW+.01),-FON/2,0);m(new T.BoxGeometry(PW*2,FON,.02),col.n,0,-FON/2,s*(PL+.01));for(const y of[-.02,-.1]){m(new T.BoxGeometry(.012,.012,PL*2),col.m,s*(PW-.004),y,0);m(new T.BoxGeometry(PW*2,.012,.012),col.m,0,y,s*(PL-.004))}}}
 // los cuatro que esperan bajo las escotillas, vistos por dentro
 const gp=geoR(12,.045,.04,0);dentro.p=POS.map(([x,z])=>{const o=m(gp,col.c,x,0,z);m(C(.016,.018,.05,10),col.a,0,-.012,0,0,o);const t=m(C(.066,.066,.1,20,1,true),col.o,x,-.13,z);return o});
 // UNE: lo que no gira se junta por material, así son pocas órdenes de dibujo
 {const mv=new Set([...ruedas.flatMap(w=>[w.o,w.o.userData.q]),vol,esp,...dentro.p]),G_=new Map();for(const o of[...baj.children])if(o.isMesh&&!mv.has(o)&&o.renderOrder==0&&Object.values(col).includes(o.material)){(G_.get(o.material)||G_.set(o.material,[]).get(o.material)).push(o)}
  G_.forEach((L,mt)=>{const P=[],N=[];for(const o of L){o.updateMatrix();let q=o.geometry.clone().applyMatrix4(o.matrix);if(q.index)q=q.toNonIndexed();P.push(q.attributes.position.array);N.push(q.attributes.normal.array);baj.remove(o)}const u=A=>{const r=new Float32Array(A.reduce((n,a)=>n+a.length,0));let i=0;for(const a of A){r.set(a,i);i+=a.length}return new T.BufferAttribute(r,3)},ge=new T.BufferGeometry();ge.setAttribute('position',u(P));ge.setAttribute('normal',u(N));const o=new T.Mesh(ge,mt);o.frustumCulled=false;baj.add(o)})}
 rt=new T.WebGLRenderTarget(64,64,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:true,stencilBuffer:false})}
// ---- EL CRISTAL
const FC=`precision highp float;varying vec3 vP,vW;uniform sampler2D uA;uniform vec2 uR;uniform float uF,uT;uniform vec2 uK[6];
void main(){vec2 p=vP.xz;float ho=9.;vec2 hd=vec2(0.);for(int i=0;i<6;i++){vec2 q=p-uK[i];float l=length(q);if(l<ho){ho=l;hd=q/max(l,1e-4);}}if(ho<.07)discard;
vec3 c=texture2D(uA,gl_FragCoord.xy/uR).rgb;c*=c;c=c*vec3(.8,.9,.92)*.86+vec3(.003,.008,.009);
vec3 V=normalize(cameraPosition-vW),R=vec3(-V.x,V.y,-V.z);
// lámpara y ventana reflejadas, y un barrido diagonal de brillo
float s1=pow(max(dot(R,normalize(vec3(.12,1.7,-.25)-vW)),0.),1500.),s2=pow(max(dot(R,normalize(vec3(-1.8,4.5,2.))),0.),600.),fr=.04+.96*pow(1.-clamp(V.y,0.,1.),4.);
float k=p.x*.8+p.y*.55+V.x*.7+V.z*.5,sh=smoothstep(.0,.05,k-.12)*smoothstep(.34,.2,k-.12)+.6*smoothstep(.0,.03,k-.42)*smoothstep(.1,.06,k-.42);
c+=vec3(1.,.9,.72)*s1*.3+vec3(.6,.82,.95)*s2*.22+vec3(.32,.5,.52)*(fr*.3+sh*.028);
// marco de latón con los minutos, y aros en las troneras
float bx=${HW}-abs(p.x),bz=${HL}-abs(p.y),b=min(bx,bz),al=bx<bz?p.y:p.x;float ti=step(abs(fract(al/.0423+.5)-.5),.1),tg=step(abs(fract(al/.2115+.5)-.5),.045);
vec3 la=vec3(.36,.215,.07)*(.65+.5*smoothstep(-.02,.02,b)+.25*sin(al*3.+V.x*4.));la=mix(la,vec3(.02,.012,.004),max(ti*step(.008,b),tg));
c=mix(c,la,smoothstep(.0205,.019,b));c=mix(c,vec3(.01,.006,.002),smoothstep(.0045,.002,abs(b-.0225)));
float an=dot(hd,normalize(vec2(-.6,-.8)));c=mix(c,vec3(.4,.24,.08)*(.6+.55*an),smoothstep(.0885,.087,ho));c=mix(c,vec3(.01,.006,.002),smoothstep(.0035,.0015,abs(ho-.0895)));
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <encodings_fragment>
}`;
const M4=()=>new T.Matrix4();
function arma(){g=new T.Group();H.tb.add(g);const std=o=>new T.MeshStandardMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,roughness:.55,metalness:.15,envMapIntensity:.5,...o});
 const pl=(w,h,m,y,o)=>{const q=new T.Mesh(new T.PlaneGeometry(w,h).rotateX(-PI/2),m);q.position.y=y;q.renderOrder=o;q.receiveShadow=true;g.add(q);return q},ins=(geo,m,n,o)=>{const q=new T.InstancedMesh(geo,m,n);q.frustumCulled=false;q.renderOrder=o;q.receiveShadow=true;g.add(q);return q};
 dentro();{const PK=[];for(const z of[-1,0,1])for(const x of[-1,1])PK.push(new T.Vector2(x*(HW+(z?.026:.056)),z*(HL+.026)));
 cri=pl(PW*2,PL*2,new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,uniforms:{uA:{value:rt.texture},uR:{value:new T.Vector2(1,1)},uF:U_.uF,uT:U_.uT,uK:{value:PK}},vertexShader:'varying vec3 vP,vW;void main(){vP=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:FC}),.0011,.1);
 cri.onBeforeRender=rn=>{const t=rn.getRenderTarget(),u=cri.material.uniforms.uR.value;t?u.set(t.width,t.height):rn.getDrawingBufferSize(u)};
 // las sombras de las bolas y el taco caen sobre el cristal
 pl(PW*2,PL*2,new T.ShadowMaterial({transparent:true,opacity:.42,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),.0012,.12)}
 // tiempo que te queda: sector que se vacía
 arco=pl(RR*2,RR*2,new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,uniforms:{k:{value:0},f:{value:0},t:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float k,f,t;void main(){float r=length(v),a=atan(v.x,v.y)/6.28318;a=a<0.?a+1.:a;float s=smoothstep(.79,.8,r)*smoothstep(.835,.825,r)*step(a,k);vec3 c=mix(vec3(.55,.8,.35),vec3(.95,.2,.08),smoothstep(.5,.2,k));float g=f*(.10+.05*sin(t*5.))*smoothstep(.84,.2,r);gl_FragColor=vec4(mix(c,vec3(1.,.32,.08),step(s,.01)),max(s*.85,g));}'}),.0013,.3);
 ag1=pl(.12,.3,std({map:texAguja(0),color:'#a89f8c',roughness:.6}),.0014,.35);ag1.geometry.translate(0,0,-.1);ag2=pl(.1,.5,std({map:texAguja(1),roughness:.4}),.0015,.36);ag2.geometry.translate(0,0,-.17);
 pl(RR*2,RR*2,std({map:texAro(),color:'#8f8676',roughness:.5,metalness:.25,envMapIntensity:.6}),.0016,.4);
 hue=ins(new T.PlaneGeometry(.152,.152).rotateX(-PI/2),std({map:texHueco()}),4,.45);
 // cada tapa son dos hojas ancladas en su borde de afuera
 const h1=new T.PlaneGeometry(.076,.152).rotateX(-PI/2);h1.translate(.038,0,0);const uv=h1.attributes.uv;for(let i=0;i<4;i++)uv.setX(i,uv.getX(i)*.5);tap=ins(h1,std({map:texTapa(),color:'#8a7f6e',roughness:.5,metalness:.25,envMapIntensity:.6,side:T.DoubleSide}),8,.5);
 // engranajes que salen: cuerpo con radios y su contorno
 const s=new T.Shape(),n=12;for(let i=0;i<n;i++)for(const[u,q]of[[0,.82],[.2,1.08],[.5,1.08],[.7,.82]]){const a=(i+u)/n*2*PI,k=ZQ*q;(i||u)?s.lineTo(Math.cos(a)*k,Math.sin(a)*k):s.moveTo(Math.cos(a)*k,Math.sin(a)*k)}s.closePath();
 const cu=new T.ExtrudeGeometry(s,{depth:.04,bevelEnabled:true,bevelThickness:.004,bevelSize:.003,bevelSegments:2}).rotateX(-PI/2),ej=new T.CylinderGeometry(ZQ*.3,ZQ*.36,.07,14).toNonIndexed().translate(0,.035,0),cr=[0,1].map(i=>new T.BoxGeometry(ZQ*1.35,.006,.011).toNonIndexed().rotateY(i*PI/2).translate(0,.047,0));
 const jun=(L,cols)=>{const P=[],N=[],C=[];L.forEach((q,i)=>{const c=new T.Color(cols[i]);P.push(...q.attributes.position.array);N.push(...q.attributes.normal.array);for(let k=0;k<q.attributes.position.count;k++)C.push(c.r,c.g,c.b)});const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(P,3));o.setAttribute('normal',new T.Float32BufferAttribute(N,3));o.setAttribute('color',new T.Float32BufferAttribute(C,3));return o};
 const ge=jun([cu.index?cu.toNonIndexed():cu,ej,...cr],['#8a5a1c','#2c2621','#d8b060','#d8b060']);sal=ins(ge,new T.MeshStandardMaterial({vertexColors:true,metalness:.35,roughness:.5,envMapIntensity:.7}),4,0);sal.castShadow=true;
 som=ins(ge,new T.MeshBasicMaterial({color:'#050403',side:T.BackSide}),4,0);som.receiveShadow=false;
 const v=lz(64,64,x=>{const q=x.createRadialGradient(32,32,1,32,32,31);q.addColorStop(0,'rgba(255,255,255,.9)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,64,64)}),V=new T.BufferGeometry();V.setAttribute('position',new T.BufferAttribute(new Float32Array(48*3).fill(-9),3));vap=new T.Points(V,new T.PointsMaterial({map:v,color:'#e8ddc8',size:.16,transparent:true,opacity:.42,depthWrite:false}));vap.frustumCulled=false;vap.renderOrder=5;vap.userData.p=[];g.add(vap);ok=1}
const POS=[[-.3,-.27],[.3,-.27],[-.3,.27],[.3,.27]];
function coloca(){const m=M4(),q=new T.Quaternion(),e=new T.Euler(),s=new T.Vector3(),p=new T.Vector3();

 POS.forEach(([x,z],i)=>{const ab=Math.max(0,Math.min(1,abre*1.5-i*.12)),su=Math.max(0,Math.min(1,sube*1.3-i*.09)),k=su*su*(3-2*su);m.compose(p.set(x,.0018,z),q.identity(),s.set(1,1,1));hue.setMatrixAt(i,m);
  for(const l of[0,1]){m.compose(p.set(x+(l?.076:-.076),.0021,z),q.setFromEuler(e.set(0,l?PI:0,0)),s.set(Math.max(.001,1-ab*.93),1,1));tap.setMatrixAt(i*2+l,m)}
  const a=(i%3?-1:1)*giro*.9+(1-k)*5,y=.003-(1-k)*.085,v=k>.02?1:.0001;m.compose(p.set(x,y,z),q.setFromEuler(e.set(0,a,0)),s.set(v,v,v));sal.setMatrixAt(i,m);m.compose(p.set(x,y-.001,z),q,s.set(v*1.085,v*1.06,v*1.085));som.setMatrixAt(i,m)});
 for(const o of[hue,tap,sal,som])o.instanceMatrix.needsUpdate=true}
window.RELOJ={POS,get on(){return!!(g&&g.visible)},get fuera(){return abre>.5},
pon(si,fuera,h){if(h){H=h;T=h.THREE}if(!si){if(g)g.visible=false;ani=met=0;return}if(!ok)arma();quieto=H.quieto();g.visible=true;g.userData.o=0;met=0;cam_='';ani=0;abre=sube=fuera?1:0;vel=fuera?2.4:1;sal.visible=som.visible=!!fuera;arco.material.uniforms.f.value=fuera?1:0;coloca()},
sale(){sal.visible=som.visible=true;ani=.001;met=0;if(quieto){ani=0;abre=sube=1;vel=2.4;arco.material.uniforms.f.value=1;coloca()}},
// se guardan: bajan girando y las escotillas se cierran
mete(){if(!g)return;ani=0;if(quieto){abre=sube=0;vel=1;sal.visible=som.visible=false;arco.material.uniforms.f.value=0;coloca();return}met=.001},
// dibuja el interior con la misma cámara, a media resolución, antes que el resto
antes(rn,cam){if(!g||!g.visible||!ade)return;const b=antes_||(antes_=new T.Vector2());rn.getDrawingBufferSize(b);const k=Math.min(.7,900/Math.max(b.x,b.y)),w=Math.max(8,b.x*k|0),h=Math.max(8,b.y*k|0);if(rt.width!=w||rt.height!=h){rt.setSize(w,h);cam_=''}
 const t=quieto||!mov?cam.matrixWorld.elements.concat(cam.projectionMatrix.elements).map(v=>v.toFixed(4)).join():'';if(t&&t==cam_)return;cam_=t;mov=0;H.tb.updateMatrixWorld(true);baj.matrixAutoUpdate=false;baj.matrix.copy(H.tb.matrixWorld);baj.matrixWorldNeedsUpdate=true;U_.uO.value.setFromMatrixPosition(H.tb.matrixWorld);
 const o=rn.getRenderTarget(),a=rn.autoClear;rn.autoClear=true;rn.setRenderTarget(rt);rn.render(ade,cam);rn.setRenderTarget(o);rn.autoClear=a},
paso(dt,e){if(!g||!g.visible)return;if(!e.ver){g.visible=!1;g.userData.o=1;return}t0+=dt;const U=arco.material.uniforms;U.t.value=quieto?0:t0;
 if(ani){ani+=dt;abre=Math.min(1,ani/.55);const s=Math.max(0,Math.min(1,(ani-.45)/1.1));if(!sube&&s&&e.chispa)for(const[x,z]of POS)for(let i=0;i<9;i++)e.chispa(x,z,'#ffc766',(Math.random()-.5)*1.1,(Math.random()-.5)*1.1);sube=s;vel=1+1.4*s+5*Math.sin(s*PI);U.f.value=s;if(Math.random()<dt*26&&ani<2)for(const[x,z]of POS)vap.userData.p.push([x+(Math.random()-.5)*.06,.03,z+(Math.random()-.5)*.06,.9]);if(ani>2.1){ani=0;vel=2.4}}
 if(met){met+=dt;sube=1-Math.min(1,met/.6);abre=1-Math.max(0,Math.min(1,(met-.5)/.4));U.f.value=sube;vel=1+2*sube;if(met>1){met=0;abre=sube=0;vel=1;sal.visible=som.visible=false}}
 {const P=vap.userData.p,A=vap.geometry.attributes.position;for(let i=P.length;i--;){const q=P[i];q[3]-=dt;q[1]+=dt*.34;if(q[3]<=0)P.splice(i,1)}if(P.length>48)P.splice(0,P.length-48);vap.visible=P.length>0;if(P.length){for(let i=0;i<48;i++){const q=P[i];A.setXYZ(i,q?q[0]:0,q?q[1]:-9,q?q[2]:0)}A.needsUpdate=true}}
 // la maquinaria avanza a golpes de segundero; al rebobinar corre al revés
 if(!quieto){const s=t0%1,p=s<.22?1-Math.pow(1-s/.22,3):1;giro+=0;const an=Math.floor(t0);if(e.atras)giro-=dt*7;else if(ani||vel>1.5)giro+=dt*vel*.55;else{if(an!=seg){seg=an}giro+=dt*(s<.22?1.9:.06)}}
 U_.uF.value=U.f.value;U_.uT.value=quieto?0:t0;
 if(!quieto||cam_==''){mov=1;for(const w of ruedas){const a=w.f+giro*w.v*.35;w.o.rotation.y=a;if(w.o.userData.q)w.o.userData.q.rotation.y=a}const v=quieto?.4:Math.sin(t0*PI*2.2)*1.15*(e.atras?1.7:1);vol.rotation.y=v;esp.scale.setScalar(1+v*.045);esp.rotation.y=v*.35;
  dentro.p.forEach((o,i)=>{const k=sube*sube*(3-2*sube);o.position.y=-(1-k)*.085+.043;o.rotation.y=(i%3?-1:1)*giro*.9+(1-k)*5;o.visible=k<.98})}
 U.k.value=e.k==null?0:e.k;ag2.rotation.y=e.k==null?-giro*.35:-(e.k)*2*PI;ag1.rotation.y=.87-giro*.03;coloca()}}
})();
