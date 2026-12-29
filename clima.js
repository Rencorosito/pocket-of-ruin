// CLIMA DE LA MESA: paño mojado (pesada), paño congelado (hielo) y brillo de agua en los charcos.
// CLIMA.pon(tipo,charcos) lo coloca; CLIMA.paso(dt,bolas,v) lo mueve. El dibujo fijo se hornea una vez en una textura.
(()=>{
let T,H,g,pl,mt,hn,rt,qs,qc,tr,tx,tc,tipo='',gotas,deco={},nieve,bruma,bor,t0=0,ult={},fade=0,quieto=false,tin=0;
const HW=.635,HL=1.27,PW=.68,PL=1.315,OX=.83,OZ=1.47,NG=8,rn=Math.random;
const PK=[];for(const x of[-1,1])for(const z of[-1,0,1])PK.push([x*(HW+(z?.026:.056)),z*(HL+.026)]);
// el azar sale de una textura chica, no de una fórmula: con la fórmula algunos teléfonos redondean distinto y el dibujo salía cortado en cuadros
const RUIDO=`uniform sampler2D uN;vec4 h4(vec2 p){return texture2D(uN,(mod(floor(p+.5),64.)+.5)/64.);}
float h1(vec2 p){return h4(p).r;}
vec2 h2(vec2 p){return h4(p).gb;}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return no(p)*.5+no(p*2.03+3.1)*.27+no(p*4.1+9.7)*.15+no(p*8.3)*.08;}
vec3 vo(vec2 p){vec2 n=floor(p),f=fract(p);float a=9.,b=9.;float id=0.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 q=vec2(float(i),float(j)),o=h2(n+q)*.86,r=q+o-f;float d=length(r);if(d<a){b=a;a=d;id=h4(n+q).a;}else if(d<b)b=d;}return vec3(b-a,a,id);}`;
// ---- horneado. agua: r = charco, g = relieve, b = borde · hielo: r = grieta, g = escarcha, b = nube, a = grieta honda
const HORNO=`precision highp float;varying vec2 vP;uniform float uM;uniform vec3 uC[5];uniform float uS;${RUIDO}
void main(){vec2 p=vP+uS;float borde=min(${HW.toFixed(3)}-abs(vP.x),${HL.toFixed(3)}-abs(vP.y));
if(uM<1.5){float w=uM>.5?smoothstep(.6,.72,no(p*3.6)*.66+no(p*7.3+3.)*.28+no(p*15.)*.06+smoothstep(.14,.0,borde)*.07):0.;for(int i=0;i<5;i++)if(uC[i].z>0.){float d=distance(vP,uC[i].xy)/uC[i].z+(no(vP*13.+float(i)*4.)-.5)*.3;w=max(w,1.-smoothstep(.72,.95,d));}
gl_FragColor=vec4(w,fb(p*5.),smoothstep(0.,.5,w)*(1.-smoothstep(.5,1.,w)),1.);}
else{vec2 q=p+vec2(no(p*5.),no(p*5.+9.))*.09;vec3 v=vo(q*2.5),u=vo(q*6.5+4.);float mk=smoothstep(.36,.56,no(p*2.2+2.));
float c=(1.-smoothstep(.0,.035,v.x))*mix(.35,1.,mk)+(1.-smoothstep(.0,.05,u.x))*.55*smoothstep(.5,.68,no(p*3.1+20.));
float f=smoothstep(.21,.0,borde+(fb(p*7.)-.5)*.2);f=max(f,smoothstep(.6,.8,fb(p*3.3+30.))*.55);
vec3 v2=vo(q*2.5+.05);gl_FragColor=vec4(min(c,1.),f,fb(p*4.+12.),(1.-smoothstep(.0,.12,v2.x))*mk);}}`;
const VS=`varying vec2 vP;varying vec3 vW;void main(){vP=position.xz;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS=`precision highp float;varying vec2 vP;varying vec3 vW;uniform sampler2D uH,uR;uniform float uM,uT;uniform vec3 uG[${NG}];uniform vec2 uK[6];uniform sampler2D uN;
float hs(vec2 p){vec4 t=texture2D(uN,(mod(floor(p+.5),64.)+.5)/64.);return fract(t.r+t.g/255.);}
void main(){vec2 uv=vP/vec2(${(PW*2).toFixed(3)},${(PL*2).toFixed(3)})+.5;vec4 b=texture2D(uH,uv);vec2 e=vec2(.006,0.);float r0=texture2D(uR,uv).r;
float hoyo=1.;for(int i=0;i<6;i++)hoyo*=smoothstep(.062,.085,distance(vP,uK[i]));
vec3 V=normalize(cameraPosition-vW);vec2 n=vec2(0.);float a;vec3 c,l=vec3(0.);
if(uM<1.5){float w=b.r;
// ondas de cada gota
for(int i=0;i<${NG};i++){float s=uT-uG[i].z;if(s>0.&&s<2.4){vec2 q=vP-uG[i].xy;float d=length(q)+1e-4,k=d-s*.23;n+=q/d*sin(k*95.)*exp(-abs(k)*24.)*exp(-s*1.7)*1.1;}}
n+=(vec2(texture2D(uH,uv+e.xy+vec2(uT*.004,0.)).g,texture2D(uH,uv+e.yx+vec2(0.,uT*.005)).g)-b.g)*.42;
n+=vec2(texture2D(uR,uv+e.xy*1.6).r-texture2D(uR,uv-e.xy*1.6).r,texture2D(uR,uv+e.yx*1.6).r-texture2D(uR,uv-e.yx*1.6).r)*.55;
vec2 gw=vec2(texture2D(uH,uv+e.xy).r-texture2D(uH,uv-e.xy).r,texture2D(uH,uv+e.yx).r-texture2D(uH,uv-e.yx).r);
vec3 N=normalize(vec3(n.x*.5-gw.x*.22,1.,n.y*.5-gw.y*.22)),R=reflect(-V,N);
float s1=pow(max(dot(R,normalize(vec3(.12,1.7,-.25)-vW)),0.),240.),s2=pow(max(dot(R,normalize(vec3(-1.8,4.5,2.))),0.),160.),fr=.05+.95*pow(1.-max(dot(N,V),0.),4.);
float ven=smoothstep(.1,.0,abs(fract(R.x*1.7+.2)-.5)-.2)*smoothstep(.15,.6,R.y);
float mo=uM>.5?1.:0.;a=mo*.12+w*.34;c=mix(vec3(.004,.02,.02),vec3(.008,.045,.055),w);
l=vec3(1.,.9,.72)*s1*(w*.38+mo*.05)+vec3(.62,.82,.95)*s2*(w*.55+mo*.04)+vec3(.3,.5,.56)*(fr*.35+ven*.03)*w+vec3(.4,.64,.7)*(b.b*.05+min(length(n),1.)*.09*(w+.35*mo))+vec3(.3,.5,.55)*r0*.05*mo;}
else{vec2 par=V.xz/max(V.y,.3)*.012;vec4 h=texture2D(uH,uv-par/vec2(${(PW*2).toFixed(3)},${(PL*2).toFixed(3)}));
n=(vec2(texture2D(uH,uv+e.xy).b,texture2D(uH,uv+e.yx).b)-b.b)*.8+(vec2(texture2D(uH,uv+e.xy).r,texture2D(uH,uv+e.yx).r)-b.r)*.25;
vec3 N=normalize(vec3(n.x,1.,n.y)),R=reflect(-V,N);float s1=pow(max(dot(R,normalize(vec3(.12,1.7,-.25)-vW)),0.),60.),s2=pow(max(dot(R,normalize(vec3(-1.8,4.5,2.))),0.),40.);
float fr=b.g;c=mix(vec3(.018,.085,.15),vec3(.055,.18,.26),smoothstep(.3,.7,h.b));c*=1.-.5*h.a;c=mix(c,vec3(.36,.58,.68),b.r*.7);c=mix(c,vec3(.36,.52,.6),fr*.72);c=mix(c,vec3(.42,.62,.72),r0*.6);
a=mix(.82,.95,max(max(fr,b.r),r0));
vec2 ce=floor(vP*95.);float z=hs(ce),br=step(.986,z)*pow(.5+.5*sin(uT*1.7+z*900.+dot(V.xz,vec2(40.,31.))),9.)*smoothstep(.5,.1,length(fract(vP*95.)-.5));
l=vec3(1.,.95,.86)*s1*.2*(1.-fr*.7)+vec3(.7,.9,1.)*s2*.13+vec3(.85,.96,1.)*br*1.5;}
a*=hoyo;gl_FragColor=vec4(c*a+l*hoyo,a);
#include <tonemapping_fragment>
#include <encodings_fragment>
}`;
const lejosTronera=(x,z,d=.13)=>PK.every(p=>Math.hypot(p[0]*1.06-x,p[1]*1.04-z)>d);
// punto al azar sobre la madera de las bandas (arriba) o en su canto (afuera)
function orilla(canto){for(let k=0;k<40;k++){const L=rn()*(OX+OZ)<OZ,s=rn()<.5?-1:1,u=rn()*2-1,f=canto?0:.018+rn()*.075,x=L?s*(OX-f):u*OX*.94,z=L?u*OZ*.96:s*(OZ-f);if(canto||lejosTronera(x,z,.17))return[x,z,L?s:0,L?0:s]}return[OX,0,1,0]}
function arma(){g=new T.Group();H.tb.add(g);g.visible=false;
 rt=new T.WebGLRenderTarget(512,1024,{depthBuffer:false});rt.texture.generateMipmaps=false;
 const da=new Uint8Array(64*64*4);for(let i=0,q=1234567;i<da.length;i++){q=(q*48271)%2147483647;da[i]=q>>>12&255}const azar=new T.DataTexture(da,64,64,T.RGBAFormat);azar.wrapS=azar.wrapT=T.RepeatWrapping;azar.minFilter=azar.magFilter=T.NearestFilter;azar.generateMipmaps=false;azar.needsUpdate=true;
 const pg=new T.PlaneGeometry(PW*2,PL*2).rotateX(-Math.PI/2);
 hn=new T.ShaderMaterial({uniforms:{uN:{value:azar},uM:{value:0},uS:{value:0},uC:{value:Array.from({length:5},()=>new T.Vector3())}},vertexShader:`varying vec2 vP;void main(){vP=position.xz;gl_Position=vec4(position.x/${PW.toFixed(3)},position.z/${PL.toFixed(3)},0.,1.);}`,fragmentShader:HORNO,depthTest:false,depthWrite:false,side:T.DoubleSide,toneMapped:false});
 qs=new T.Scene();const q=new T.Mesh(pg,hn);q.frustumCulled=false;qs.add(q);qc=new T.Camera();
 tr=document.createElement('canvas');tr.width=160;tr.height=320;tc=tr.getContext('2d');tc.lineCap='round';tx=new T.CanvasTexture(tr);tx.flipY=false;tx.generateMipmaps=false;tx.minFilter=T.LinearFilter;
 mt=new T.ShaderMaterial({uniforms:{uN:{value:azar},uH:{value:rt.texture},uR:{value:tx},uM:{value:0},uT:{value:0},uG:{value:Array.from({length:NG},()=>new T.Vector3(0,0,-9))},uK:{value:PK.map(p=>new T.Vector2(p[0],p[1]))}},vertexShader:VS,fragmentShader:FS,transparent:true,premultipliedAlpha:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3});
 pl=new T.Mesh(pg,mt);pl.position.y=.0021;pl.renderOrder=.5;g.add(pl)}
const M4=()=>new T.Matrix4(),Q=()=>new T.Quaternion();
function inst(geo,m,n,f){const o=new T.InstancedMesh(geo,m,n),a=M4(),e=new T.Euler();for(let i=0;i<n;i++){const[p,r,s]=f(i);a.compose(new T.Vector3(...p),Q().setFromEuler(e.set(...r)),new T.Vector3(...s));o.setMatrixAt(i,a)}o.frustumCulled=false;g.add(o);return o}
function decora(k){if(deco[k])return;const d=deco[k]=[];
 if(k=='pesada'){// gotitas sobre la madera y goteo
  const m=new T.MeshPhysicalMaterial({color:'#9fc4c8',roughness:.02,metalness:0,clearcoat:1,transparent:true,opacity:.5,envMapIntensity:2.2,depthWrite:false});
  d.push(inst(new T.SphereGeometry(1,8,6),m,150,()=>{const[x,z]=orilla(0),r=.004+rn()*rn()*.013;return[[x,.0555,z],[0,rn()*6,0],[r*(1+rn()*.6),r*.55,r]]}));
  gotas=Array.from({length:12},(_,i)=>({k:i<8?0:1,y:-9,e:rn()*3,x:0,z:0,v:0}));const o=new T.InstancedMesh(new T.CylinderGeometry(.0022,.0036,1,5),new T.MeshBasicMaterial({color:'#bfe3ea',transparent:true,opacity:.75}),12);o.frustumCulled=false;g.add(o);d.push(o);gotas.o=o}
 else{// nieve en la madera, carámbanos en el borde, copos y neblina
  const nv=new T.MeshStandardMaterial({color:'#8fa9b8',roughness:.9,emissive:'#3f6a86',emissiveIntensity:.2});const mo=Array.from({length:17},()=>orilla(0));d.push(inst(new T.IcosahedronGeometry(1,1),nv,238,i=>{const[x,z,a]=mo[i%17],u=(rn()+rn()-1)*.17,k=1-Math.abs(u)/.2,r=.012+k*(.012+rn()*.02),e=.022+rn()*.03;return a?[[a*(OX-e),.048,Math.max(-1.4,Math.min(1.4,z+u))],[0,rn()*6,0],[r,.006+k*.016,r]]:[[Math.max(-.77,Math.min(.77,x+u)),.048,Math.sign(z)*(OZ-e)],[0,rn()*6,0],[r,.006+k*.016,r]]}));
  const ic=new T.MeshPhysicalMaterial({color:'#c4e8fb',roughness:.08,clearcoat:1,transparent:true,opacity:.82,envMapIntensity:1.8,emissive:'#3a7ea8',emissiveIntensity:.28,flatShading:true}),co=new T.ConeGeometry(1,1,6).translate(0,.5,0);
  d.push(inst(co,ic,96,()=>{const[x,z,a,b]=orilla(1),l=.05+rn()*rn()*.24,r=.008+l*.055;return[[x+a*.004,-.012,z+b*.004],[Math.PI,rn()*3,0],[r,l,r]]}));
  // cristales en las esquinas
  d.push(inst(co,ic,40,i=>{const s=[[-1,-1],[1,-1],[-1,1],[1,1]][i%4],u=rn()*.16,v=i%8<4;return[[s[0]*(OX-.03-(v?u:0)),.045,s[1]*(OZ-.03-(v?0:u))],[(rn()-.5)*1.1,rn()*3,(rn()-.5)*1.1],[.009+rn()*.008,.035+rn()*.06,.009+rn()*.008]]}));
  const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),q=x.createRadialGradient(32,32,1,32,32,31);q.addColorStop(0,'#fff');q.addColorStop(.35,'#ffffff90');q.addColorStop(1,'#fff0');x.fillStyle=q;x.fillRect(0,0,64,64);const bl=new T.CanvasTexture(c);
  const N=110,p=new Float32Array(N*3);for(let i=0;i<N;i++){p[i*3]=(rn()*2-1)*1.3;p[i*3+1]=rn()*1.5;p[i*3+2]=(rn()*2-1)*1.8}const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(p,3));nieve=new T.Points(G,new T.PointsMaterial({map:bl,size:.02,color:'#eaf8ff',transparent:true,opacity:.85,depthWrite:false}));nieve.frustumCulled=false;nieve.renderOrder=4;g.add(nieve);d.push(nieve);
  bruma=[];for(let i=0;i<7;i++){const s=new T.Sprite(new T.SpriteMaterial({map:bl,color:'#a8d4ea',transparent:true,opacity:.1,depthWrite:false}));s.scale.set(1.1,.5,1);s.renderOrder=3;s.userData={f:rn()*6,x:(rn()*2-1)*.8,z:(i/6*2-1)*1.4};g.add(s);bruma.push(s);d.push(s)}}}
window.CLIMA={get tipo(){return tipo},
pon(k,charcos,h){charcos=charcos||[];if(h){H=h;T=h.THREE}if(!H)return;const f=H.fmat,c=H.cmat;if(!bor)bor={fr:f.roughness,fe:f.envMapIntensity,cr:c.roughness,ce:c.envMapIntensity};
 f.roughness=bor.fr;f.envMapIntensity=bor.fe;c.roughness=bor.cr;c.envMapIntensity=bor.ce;if(tin){[f,c].forEach((m,i)=>m.color.equals(tin[i][1])&&m.color.copy(tin[i][0]));tin=0}tipo=k;document.body.dataset.cl=k||'';quieto=H.quieto();
 if(!k&&!charcos.length){if(g)g.visible=false;return}if(!g)arma();
 const an=[f.color.clone(),c.color.clone()];
 // el paño: empapado se oscurece y brilla; congelado se aclara
 if(k=='pesada'){f.color.multiply(new T.Color(.46,.8,.72));c.color.multiply(new T.Color(.5,.72,.7));f.roughness=.8;f.envMapIntensity=.14;c.roughness=.5;c.envMapIntensity=.5;decora(k)}
 if(k=='hielo'){f.color.lerp(new T.Color('#7fb2cc'),.55);c.map?c.color.setRGB(1.15,1.25,2.3):c.color.set('#6793a8');c.roughness=.45;c.envMapIntensity=.55;decora(k)}
 if(k)tin=[[an[0],f.color.clone()],[an[1],c.color.clone()]];
 for(const d in deco)deco[d].forEach(o=>o.visible=d==k);
 hn.uniforms.uM.value=mt.uniforms.uM.value=k=='hielo'?2:k?1:0;hn.uniforms.uS.value=(h&&h.sem||0)%50;hn.uniforms.uC.value.forEach((v,i)=>{const q=charcos[i];q?v.set(q.x,q.y,q.r):v.set(0,0,0)});CLIMA.ch=charcos;
 const r=H.rn,a=r.getRenderTarget(),e=r.autoClear;r.setRenderTarget(rt);r.autoClear=true;r.render(qs,qc);r.setRenderTarget(a);r.autoClear=e;
 tc.globalCompositeOperation='source-over';tc.fillStyle='#000';tc.fillRect(0,0,160,320);tx.needsUpdate=true;ult={};for(const v of mt.uniforms.uG.value)v.z=-9;g.visible=true},
// b = bolas; ver = se dibuja la mesa; chispa(x,z,color,vx,vz) = partícula del juego
paso(dt,b,ver,chispa){if(!g)return;const on=(tipo||CLIMA.ch&&CLIMA.ch.length)&&ver;g.visible=!!on;if(!on)return;t0+=dt;const U=mt.uniforms;U.uT.value=t0;
 // huellas: rayones que se quedan en el hielo, estelas que se borran en el agua
 let toca=0;const X=x=>(x/(PW*2)+.5)*160,Y=z=>(z/(PL*2)+.5)*320;
 if(tipo){if(tipo=='pesada'&&(fade+=dt)>.09){fade=0;tc.fillStyle='rgba(0,0,0,.09)';tc.fillRect(0,0,160,320);toca=1}
  for(const q of b){if(q.in){delete ult[q.n];continue}const u=ult[q.n],d=u?Math.hypot(q.x-u[0],q.y-u[1]):0;if(u&&d>.004&&d<.35){const v=d/Math.max(dt,.008);tc.strokeStyle=tipo=='hielo'?`rgba(255,255,255,${Math.min(.75,.3+v*.14)})`:'rgba(255,255,255,.55)';tc.lineWidth=tipo=='hielo'?1.3+rn()*.7:8.5;tc.beginPath();tc.moveTo(X(u[0]),Y(u[1]));tc.lineTo(X(q.x),Y(q.y));tc.stroke();toca=1;
    if(!quieto&&chispa&&v>.9&&rn()<Math.min(.8,v*.16)){const ux=(q.x-u[0])/d,uz=(q.y-u[1])/d,s=(rn()-.5)*1.1;chispa(q.x-ux*.03,q.y-uz*.03,tipo=='hielo'?'#e6f6ff':'#9ccfdb',-ux*.25+uz*s*.5,-uz*.25-ux*s*.5)}ult[q.n]=[q.x,q.y]}else if(!u||d>=.35)ult[q.n]=[q.x,q.y]}
  if(toca)tx.needsUpdate=true}
 // ondas sueltas en los charcos
 const cae=(x,z)=>{const G=U.uG.value;let m=0;for(let i=1;i<NG;i++)if(G[i].z<G[m].z)m=i;G[m].set(x,z,t0)};
 if(!tipo){if(!quieto&&rn()<dt*1.1){const q=CLIMA.ch[rn()*CLIMA.ch.length|0],a=rn()*6.28,r=rn()*q.r*.6;cae(q.x+Math.cos(a)*r,q.y+Math.sin(a)*r)}for(const q of b)if(!q.in&&(q.vx||q.vy)&&Math.hypot(q.vx||0,q.vy||0)>.12&&CLIMA.ch.some(c=>Math.hypot(c.x-q.x,c.y-q.y)<c.r)&&rn()<dt*14)cae(q.x,q.y);return}
 if(quieto){if(gotas)gotas.o.visible=false;if(nieve)nieve.visible=tipo=='hielo';return}
 if(tipo=='pesada'){const o=gotas.o,a=M4(),q=Q(),s=new T.Vector3(),p=new T.Vector3();gotas.forEach((d,i)=>{if(d.y<-5){d.e-=dt;if(d.e<=0){d.v=.2;if(d.k){const[x,z,l,m]=orilla(1);d.x=x+l*.006;d.z=z+m*.006;d.y=-.03}else{d.x=(rn()*2-1)*.58;d.z=(rn()*2-1)*1.2;d.y=1.5}}}
   else{d.v+=9.8*dt*(d.k?.5:.8);d.y-=d.v*dt;const f=d.k?-.85:.004;if(d.y<=f){if(!d.k){cae(d.x,d.z);for(let j=0;j<3;j++)chispa&&chispa(d.x,d.z,'#b8e0e8',(rn()-.5)*.5,(rn()-.5)*.5);if(rn()<.3)H.snd(900+rn()*700,.05,.012,'sine',380)}d.y=-9;d.e=d.k?1+rn()*4:.25+rn()*1.6}}
   const l=d.y<-5?.0001:Math.min(.11,.014+d.v*.017);a.compose(p.set(d.x,d.y+l/2,d.z),q,s.set(1,l,1));o.setMatrixAt(i,a)});o.instanceMatrix.needsUpdate=true}
 else{const p=nieve.geometry.attributes.position,A=p.array;for(let i=0;i<p.count;i++){const j=i*3;A[j+1]-=dt*(.05+.05*(i%5)/4);A[j]+=Math.sin(t0*.7+i)*dt*.035;A[j+2]+=Math.cos(t0*.5+i*1.7)*dt*.03;if(A[j+1]<.01){A[j+1]=1.4;A[j]=(rn()*2-1)*1.3;A[j+2]=(rn()*2-1)*1.8}}p.needsUpdate=true;
  for(const s of bruma){const u=s.userData;s.position.set(u.x+Math.sin(t0*.13+u.f)*.55,.09+Math.sin(t0*.21+u.f)*.03,u.z+Math.cos(t0*.11+u.f)*.2);s.material.opacity=.075+.045*Math.sin(t0*.3+u.f)}}}
}
})();
