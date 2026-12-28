// VIDA DEL BAR: lámpara que se mece, polvo en la luz, humo, polilla, goteo, brillos, y visitas raras (rata, cucaracha, ojos, temblor).
// Todo sale de t/dt y de un azar propio. Para otros: BAR.vida.suceso('rata'|'cucaracha'|'ojos'|'temblor'|'neon'|'parpadeo'|'brillo'|'polilla'), BAR.vida.empuja(fuerza) mece la lámpara, BAR.vida.luz 0..1
{
let T,sc,B,h,V=null,sem=4711;
const PI=Math.PI,az=(a=0,b=1)=>{sem=(sem*48271)%2147483647;return a+(b-a)*sem/2147483647},lim=(x,a=0,b=1)=>x<a?a:x>b?b:x,su=(a,b,x)=>{x=lim((x-a)/(b-a));return x*x*(3-2*x)};
const son=(...a)=>{try{h.snd(...a)}catch(e){}};
// escalones de brillo [segundo, fuerza]: así parpadea un bombillo viejo
const pasos=(L,x)=>{let v=L[0][1];for(let i=0;i<L.length&&x>=L[i][0];i++)v=L[i][1];return v};
const ENC=[[0,.12],[.07,.95],[.13,.1],[.27,.75],[.33,.2],[.46,1.12],[.62,1]],FALLA=[[0,.45],[.06,1],[.14,.25],[.2,.9],[.3,.15],[.48,1.1],[.6,1]],NEO=[[0,.1],[.05,.9],[.1,.05],[.32,.8],[.36,.1],[.44,1],[.9,.3],[.95,1.15],[1.05,.1],[1.12,1]];
const NC=46,NL=22,CU=0,RA=9,PO=19,GO=22,CA=30; // cubitos: cucaracha 9, rata 10, polilla 3, gota+salpicadura 8, cascotes 16
const CE=[0,0,0],CB=[1,.7,.34],CR=[1,.34,.08],CD=[1,.93,.72],CO=[.95,.72,.16],CX=[1,.62,.3],PES=[1.2,1.45,2.2];
let mtx,q,e,p,s,col,wp;
const cubo=(i,x,y,z,a,b,c,rx=0,ry=0,rz=0)=>{p.set(x,y,z);e.set(rx,ry,rz,'YXZ');q.setFromEuler(e);s.set(a,b,c);V.cub.setMatrixAt(i,mtx.compose(p,q,s))},nada=(i,n=1)=>{for(let k=0;k<n;k++)cubo(i+k,0,-9,0,0,0,0)};
// luces chicas: tipo 0 halo, 1 destello, 2 ojo
const luz=(i,x,y,z,t,c,k,tipo,o=1)=>{const L=V.lp,j=i*3;L.pos[j]=x;L.pos[j+1]=y;L.pos[j+2]=z;L.col[j]=c[0]*k;L.col[j+1]=c[1]*k;L.col[j+2]=c[2]*k;L.dat[j]=k>0?t:0;L.dat[j+1]=tipo;L.dat[j+2]=o};
// un cuerpo: varias formas en una sola malla, con color por vértice
const cuerpo=(partes,mat,pa)=>{const P=[],C=[],m=new T.Matrix4(),v=new T.Vector3(),c=new T.Color();for(const[g,k,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0]of partes){const G=g.index?g.toNonIndexed():g,a=G.attributes.position;m.compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz));c.set(k).convertSRGBToLinear();
  for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(m);P.push(v.x,v.y,v.z);const f=az(.9,1.1);C.push(c.r*f,c.g*f,c.b*f)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.computeVertexNormals();const o=new T.Mesh(g,mat);o.castShadow=o.receiveShadow=true;pa.add(o);return o};

BAR.parte({n:'vida',arma(H){h=H;T=h.THREE;sc=h.sc;B=h.BAR;mtx=new T.Matrix4();q=new T.Quaternion();e=new T.Euler();p=new T.Vector3();s=new T.Vector3();col=new T.Color();wp=new T.Vector3();
 const{bola,cil,g,contorno}=h,add={transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false};
 V={ax:0,az:0,vx:0,vz:0,cal:new Map(),luz:1,neo:1,ev:{},prox:3,bolsa:[],ult:'',lam:[-.62,1.97,-1.02],esc:{value:900},vis:0};
 const tam=o=>{o.frustumCulled=false;o.onBeforeRender=(rn,_,cam)=>{V.esc.value=rn.domElement.height};return o};
 // ---- cono de luz de la lámpara
 {const G=new T.CylinderGeometry(.15,.62,1.25,20,1,true);G.translate(0,-.625,0);const m=V.cono=new T.Mesh(G,new T.ShaderMaterial({...add,side:T.DoubleSide,uniforms:{k:{value:1},t:{value:0}},
  vertexShader:'varying vec3 n,v,o;void main(){o=position;vec4 a=modelViewMatrix*vec4(position,1.);v=-a.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*a;}',
  fragmentShader:'varying vec3 n,v,o;uniform float k,t;void main(){float y=-o.y/1.25,f=abs(dot(normalize(n),normalize(v)));float a=f*f*(3.-2.*f)*pow(clamp(1.-y,0.,1.),1.5)*smoothstep(0.,.05,y);float r=atan(o.x,o.z);a*=.88+.12*sin(r*5.+t*.35)*sin(r*3.-t*.22);gl_FragColor=vec4(vec3(1.,.76,.42)*a*k*.24,1.);}'}));m.renderOrder=5;m.frustumCulled=false}
 // ---- polvo: flota y brilla dentro del cono; una parte solo cae del techo cuando tiembla
 {const n=110,P=new Float32Array(n*3),D=new Float32Array(n*2);for(let i=0;i<n;i++){P[i*3]=az();P[i*3+1]=az();P[i*3+2]=az();D[i*2]=az();D[i*2+1]=i<72?0:1}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('d',new T.BufferAttribute(D,2));
  V.pol=tam(new T.Points(G,new T.ShaderMaterial({...add,uniforms:{t:{value:0},te:{value:9},l:{value:new T.Vector3()},k:{value:1},H:V.esc,A:{value:1}},
   vertexShader:`attribute vec2 d;uniform float t,te,k,H,A;uniform vec3 l;varying float a;void main(){vec3 p=position;float r=d.x*6.28;
    if(d.y<.5){p.y=fract(p.y-t*(.008+.014*d.x));vec3 w=vec3((p.x*2.-1.)*1.25*A,.95+p.y*1.45,-1.6+p.z*2.3);w.x+=sin(t*.31+r)*.09+sin(t*.13+r*3.)*.06;w.z+=cos(t*.23+r*2.)*.07;float c=length(w.xz-l.xz)/(.17+max(0.,l.y-w.y)*.38);
     a=(.2+.95*(1.-smoothstep(.6,1.15,c))*step(w.y,l.y))*smoothstep(0.,.08,p.y)*smoothstep(1.,.9,p.y)*(.55+.45*sin(t*(.7+d.x)+r))*k;p=w;}
    else{float z=max(0.,te-d.x*.7);p=vec3((p.x*2.-1.)*.95*A+sin(z*2.+r)*.04*z,2.42-z*.42-.25*(1.-exp(-z*3.))-p.y*.12,-1.15+p.z*1.1);a=smoothstep(0.,.15,z)*smoothstep(3.,1.2,z)*.75*k;}
    vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=a>.01?projectionMatrix*v:vec4(2.,2.,2.,1.);gl_PointSize=max(1.5,(.0055+.005*d.x)*H*.5*projectionMatrix[1][1]/-v.z);}`,
   fragmentShader:'varying float a;void main(){gl_FragColor=vec4(vec3(1.,.85,.6)*a*.55,1.);}'})));V.pol.renderOrder=6;sc.add(V.pol)}
 // ---- cenicero con cigarrillo y su humo
 {const G=V.cen=g(sc,.2,1,.36),mt=new T.MeshStandardMaterial({flatShading:true,vertexColors:true,roughness:.6});
  const o=cuerpo([[cil(.05,.04,.022,8),'#8b8570',0,.011,0],[cil(.041,.041,.002,8),'#1d1a16',0,.0225,0],[bola(.024,6,4),'#8a857a',-.008,.022,.005,1,.35,1],[cil(.0065,.0065,.026,6),'#c08a48',.052,.034,.012,1,1,1,0,.2,PI/2-.2],[cil(.0065,.0065,.036,6),'#e6dcc0',.022,.029,.018,1,1,1,0,.2,PI/2-.2],[cil(.006,.004,.02,5),'#b07a3c',-.022,.031,-.014,1,1,1,.5,0,.7],[cil(.006,.004,.018,5),'#c9b78e',-.004,.03,-.022,1,1,1,-.7,0,-.5]],mt,G);contorno([o],G,.0045);
  const S=22,P=[],D=[],I=[];for(let r=0;r<2;r++)for(let i=0;i<=S;i++)for(const l of[-1,1]){P.push(0,0,0);D.push(i/S,l,r);if(i<S&&l<0){const a=r*(S+1)*2+i*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}}
  const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('d',new T.Float32BufferAttribute(D,3));q.setIndex(I);
  V.hum=new T.Mesh(q,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,toneMapped:false,uniforms:{t:{value:0},g:{value:0},k:{value:1}},
   vertexShader:'attribute vec3 d;uniform float t,g;varying vec2 u;varying float r;void main(){float v=d.x,q=d.z*2.4;r=d.z;u=vec2(d.y,v);float w=.004+.034*v*(.65+.35*sin(v*9.-t*1.1+q*2.));vec3 p=vec3((sin(v*7.-t*1.3+q)*.03+sin(v*15.-t*2.1+q)*.013)*v*(1.+g*2.5)+(d.z-.5)*.05*v+g*.1*v*v,v*(.42+.06*d.z),sin(v*5.-t+q)*.03*v);vec4 a=modelViewMatrix*vec4(p,1.);a.x+=d.y*w;gl_Position=projectionMatrix*a;}',
   fragmentShader:'varying vec2 u;varying float r;uniform float t,k;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.2)))*43758.5);}void main(){vec2 c=vec2(floor(u.x*4.+.5)/4.,floor(u.y*44.)/44.);float s=max(0.,1.-abs(c.x)),n=h(vec2(floor(u.x*3.),floor(u.y*22.-t*5.)+r*9.));float a=s*(.62+.38*n)*pow(clamp(1.-u.y,0.,1.),1.3)*smoothstep(0.,.05,u.y)*(.6-.16*r)*k;gl_FragColor=vec4(.80,.77,.68,a);}'}));
  V.hum.position.set(-.002,.034,.022);V.hum.frustumCulled=false;V.hum.renderOrder=7;G.add(V.hum)}
 // ---- luces chicas: halos, destellos en las botellas y ojos, en un solo dibujo
 {const L=V.lp={pos:new Float32Array(NL*3),col:new Float32Array(NL*3),dat:new Float32Array(NL*3)},G=L.G=new T.BufferGeometry();for(const[k,a]of[['position',L.pos],['c',L.col],['d',L.dat]])G.setAttribute(k,new T.BufferAttribute(a,3).setUsage(T.DynamicDrawUsage));
  const o=tam(new T.Points(G,new T.ShaderMaterial({...add,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{H:V.esc},vertexShader:'attribute vec3 c,d;uniform float H;varying vec3 k;varying vec2 f;void main(){k=c;f=d.yz;vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=d.x>0.?projectionMatrix*v:vec4(2.,2.,2.,1.);gl_PointSize=d.x*H*.5*projectionMatrix[1][1]/-v.z;}',
   fragmentShader:`varying vec3 k;varying vec2 f;void main(){vec2 u=gl_PointCoord*2.-1.;float a;
    if(f.x<.5){a=max(0.,1.-length(u));a*=a;}
    else if(f.x<1.5){u=abs(floor(u*5.5+.5)/5.5);a=max(0.,1.-u.x*1.05-u.y*7.)+max(0.,1.-u.y*1.05-u.x*7.)+max(0.,.5-length(u))*1.2;a=min(a,1.);}
    else if(f.x>2.5){u=floor(u*9.+.5)/9.;gl_FragColor=vec4(0.,0.,0.,f.y*smoothstep(1.,.25,length(u*vec2(1.,1.35))));return;}
    else{u=floor(u*6.)/6.+.083;a=step(abs(u.y)*1.15,f.y*(1.-u.x*u.x*.95))*step(length(u),1.);a*=1.-step(abs(u.x),.17)*step(abs(u.y),.72*f.y);a*=.75+.25*step(u.y,0.);}
    if(a<.01)discard;gl_FragColor=vec4(k*a,0.);}`})));o.renderOrder=8;sc.add(o)}
 // ---- cubitos: patas, cola, alas, gotas y cascotes, en un solo dibujo
 {const o=V.cub=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({roughness:.7,flatShading:true}),NC);o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.frustumCulled=false;o.castShadow=true;const c=(i,n,k)=>{for(let j=0;j<n;j++)o.setColorAt(i+j,col.set(k).convertSRGBToLinear())};
  c(CU,9,'#2a130a');c(RA,4,'#c0a090');c(RA+4,6,'#bd9a8c');c(PO,2,'#e2d2a6');c(PO+2,1,'#2e2012');c(GO,8,'#bcd8d8');for(let i=0;i<16;i++)c(CA+i,1,['#8a866a','#5c5a44','#a49c7c'][i%3]);V.cas=[];for(let i=0;i<16;i++)V.cas.push([az(-.8,.8),az(0,.5),az(-.95,.5),az(.008,.02),az(-6,6),az(-6,6),az(-.3,.3)]);nada(0,NC);sc.add(o)}
 // ---- rata y cucaracha
 {const mt=new T.MeshStandardMaterial({flatShading:true,vertexColors:true,roughness:.85}),R=V.rat=g(sc),c='#a0958a',o=cuerpo([[bola(1,8,6),c,0,.046,-.025,.036,.04,.066],[bola(1,7,5),'#aca092',0,.05,.045,.026,.028,.036],[cil(.004,.021,.05,6),'#a89c8a',0,.046,.082,1,1,1,PI/2],[bola(.0065,5,4),'#d8a89c',0,.046,.108],...[-1,1].flatMap(e=>[[bola(1,6,4),'#c9a094',e*.021,.079,.036,.015,.017,.006],[bola(.0062,5,4),'#080605',e*.019,.057,.066]])],mt,R);contorno([o],R,.0045);R.visible=false;
  const m2=new T.MeshStandardMaterial({flatShading:true,vertexColors:true,roughness:.35}),C=V.cuc=g(sc),k=cuerpo([[bola(1,8,6),'#5e2a12',0,.011,-.006,.0135,.0085,.026],[bola(1,7,5),'#8a4a1e',0,.0125,.013,.0115,.007,.011],[bola(1,6,4),'#2c120a',0,.01,.026,.007,.006,.007],[h.caja(.0015,.002,.036),'#2c120a',0,.0195,-.008]],m2,C);contorno([k],C,.0025);C.visible=false}
 // ---- charquito bajo la llave
 {V.cha=new T.Mesh(new T.CircleGeometry(.05,14),new T.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{x:{value:9}},vertexShader:'varying vec2 u;void main(){u=position.xy/.05;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float x;void main(){float r=length(u),b=1.-step(.86+.1*sin(atan(u.y,u.x)*3.+1.),r),o=smoothstep(.16,.04,abs(r-x*1.7))*smoothstep(.6,.1,x);float l=step(.35,u.x*-.5+u.y*.8)*step(r,.72);vec3 c=mix(vec3(.05,.06,.05),vec3(.62,.72,.68),max(o,l*.35));gl_FragColor=vec4(c,b*.8);}'}));V.cha.rotation.x=-PI/2;V.cha.scale.y=.6;V.cha.renderOrder=2;sc.add(V.cha)}
 B.vida={suceso:n=>{V.ev[n]=null;lanza(n,B.S.t)},empuja:f=>{V.vz+=f},luz:1,V}},
mide(aco){if(!V)return;V.aco=aco;V.cen.position.set(aco?-1.35:-.11,h.MESA.y+(aco?.012:0),aco?.45:.47);V.cen.children.forEach(o=>o.visible=o==V.hum||!aco);V.pol.material.uniforms.A.value=aco?1.7:1;V.ev.cucaracha=V.ev.rata=V.ev.ojos=null},
entra(S){if(!V)return;V.vis++;V.ev={};V.prox=S.t+3.2;V.vz=.55;V.vx=.2;V.ax=V.az=0;V.dedo=S.dedo;V.tq=null;if(V.vis==1||!B.quieto())V.clic=1},
anima(t,dt,S){if(!V)return;const Q=B.quieto(),x0=t-(S.entro||0),E=V.ev;
 // alguien tocó la pantalla: los bichos huyen
 let susto=0;if(S.dedo!==V.dedo||S.toco&&S.toco!==V.tq){V.dedo=S.dedo;V.tq=S.toco;susto=1;V.gol=1}V.gol=(V.gol||0)*Math.exp(-dt*1.6);
 if(!Q&&t>V.prox){V.prox=t+az(4,7.6);if(!V.bolsa.length){const b=V.bolsa=['neon','cucaracha','brillo','ojos','polilla','parpadeo','rata','brillo','neon','cucaracha','temblor','ojos','polilla'];for(let i=b.length-1;i>0;i--){const j=az(0,i+1)|0,x=b[i];b[i]=b[j];b[j]=x}if(b[b.length-1]==V.ult)b.unshift(b.pop())}lanza(V.ult=V.bolsa.pop(),t)}
 // ---- luz de la lámpara y del neón
 let L=1,N=1;if(!Q){L=x0<.9?pasos(ENC,x0):1+.03*Math.sin(t*2.1)*Math.sin(t*5.3)-.05*(Math.sin(t*.9)>.985);N=x0<.55?0:x0<1.6?pasos(NEO,x0-.55):1-.05*(Math.sin(t*61)>.2);if(E.parpadeo){const x=t-E.parpadeo.t;x<.7?L*=pasos(FALLA,x):E.parpadeo=null}if(E.neon){const x=t-E.neon.t;x<1.3?N*=pasos(NEO,x):E.neon=null}
  if(V.clic){V.clic=0;son(1900,.02,.02,'square',700)}}
 V.luz=B.vida.luz=L;V.neo=N;const U=B.luces,fz=(l,k)=>{if(l){if(l.userData.i==null)l.userData.i=l.intensity;l.intensity=l.userData.i*k}};fz(U.amb,.5+.5*L);fz(U.foco,.22+.78*L);fz(U.estante,L);fz(U.neon,N);
 if(B.lampara){brasa(B.lampara.bombillo,.12+.88*L)}if(B.neon)brasa(B.neon.material,.14+.86*N);
 // ---- la lámpara es un péndulo
 let tem=0;if(E.temblor){const x=t-E.temblor.t;if(x>3.2)E.temblor=null;else tem=su(0,.12,x)*(1-su(.7,1.5,x))}
 if(Q)V.ax=V.az=0;else{V.vx+=(-7*V.ax-.35*V.vx+Math.sin(t*1.1)*.05+tem*Math.sin(t*31)*2.2)*dt;V.vz+=(-7*V.az-.35*V.vz+Math.sin(t*2.35)*.075+tem*Math.sin(t*23)*3)*dt;V.ax=lim(V.ax+V.vx*dt,-.3,.3);V.az=lim(V.az+V.vz*dt,-.3,.3)}
 sc.position.set(tem*Math.sin(t*71)*.0035,tem*Math.sin(t*83)*.0055,0);
 const l=V.lam,P=B.lampara;if(P){P.rotation.set(V.ax,0,V.az);if(V.cono.parent!=P){P.add(V.cono);V.cono.position.set(0,-.44,0)}l[0]=P.position.x+Math.sin(V.az)*.46;l[1]=P.position.y-.46;l[2]=P.position.z-Math.sin(V.ax)*.46}else if(V.cono.parent!=sc){sc.add(V.cono);V.cono.position.set(...l)}
 for(const k in U){const u=U[k];if(k!='foco'&&k!='estante')continue;const b=u.userData.p||(u.userData.p=u.position.clone()),f=k=='foco'?.28:.45;u.position.set(b.x+Math.sin(V.az)*f,b.y,b.z-Math.sin(V.ax)*f)}
 V.cono.material.uniforms.k.value=L;V.cono.material.uniforms.t.value=t;let u=V.pol.material.uniforms;u.t.value=t;u.te.value=E.temblor?t-E.temblor.t:9;u.l.value.set(l[0],l[1],l[2]);u.k.value=.35+.65*L;u=V.hum.material.uniforms;u.t.value=t;u.g.value=V.gol*.5+tem*.4;u.k.value=.6+.4*L;
 // ---- luces chicas. 16 bombillo, 0 sombra de los ojos, 1 brasa, 2-3 ojos, 4-9 brillos, 10-15 chispas del neón
 luz(16,l[0],l[1]-.02,l[2]+.05,.5,CB,.34*L,0);const c=V.cen.position,br=.55+.45*Math.sin(t*.8)*Math.sin(t*2.3);luz(1,c.x+.003,c.y+.033,c.z+.024,.034,CR,.75+.25*br,0);
 brillos(t,E,L,Q);ojos(t,E,susto);chispas(t,E);for(const k in V.lp.G.attributes)V.lp.G.attributes[k].needsUpdate=true;
 polilla(t,dt,E,susto,Q);gota(t,Q);cascotes(t,E);cucaracha(t,dt,E,susto);rata(t,dt,E,susto);V.cub.instanceMatrix.needsUpdate=true}});

// material caliente: la base le cambia el color al prender el HDR, así que se guarda el último color ajeno
function brasa(m,k){if(!m)return;let o=V.cal.get(m);if(!o)V.cal.set(m,o={b:m.color.clone(),u:new T.Color(-1,0,0)});if(!m.color.equals(o.u))o.b.copy(m.color);m.color.copy(o.b).multiplyScalar(k);o.u.copy(m.color)}
function lanza(n,t){const E=V.ev;if(E[n])return;const o=E[n]={t};
 if(n=='neon')son(110,.35,.012,'sawtooth',96);else if(n=='parpadeo'){V.vz+=.12;son(1500,.02,.012,'square',500)}
 else if(n=='temblor'){son(46,1.3,.09,'sine',30)}
 else if(n=='brillo')o.y=az()<.5?1:0;
 else if(n=='ojos'){const L=V.aco?[[2.0,1.95,-1.9,.1,'x'],[-.45,1.26,-1.9,.1,'x'],[.45,1.26,-1.9,.1,'x']]:[[-.4,1.265,-1.9,.085,'x'],[.41,1.265,-1.9,.085,'x']];o.p=L[(V.no=(V.no||0)+1)%L.length];o.d=az(3.1,4)}
 else if(n=='polilla')o.s=az()<.5?-1:1;
 else if(n=='cucaracha'){const e_=az()<.5?-1:1,X=V.aco?2.05:.66;o.s=e_;o.x=-e_*X;o.X=X;o.z=.695;o.v=0;o.f=0;o.r=e_>0?PI/2:-PI/2;o.a=V.aco?[-e_*az(.5,.9),e_*az(.1,.6)]:e_>0?[-.13,.235]:[.235,-.13];o.pa=0;o.i=0;o.o=o.r}
 else if(n=='rata'){const e_=az()<.5?-1:1;o.s=e_;o.x=-e_*1.36;o.a=-e_*az(.42,.62);o.pa=0;o.f=0;o.v=0;o.g=e_>0?PI/2:-PI/2;o.k=0;o.al=0}}

function brillos(t,E,L,Q){const b=B.botellas;for(let i=4;i<10;i++)luz(i,0,0,0,0,CE,0,1);if(!b||!b.length||Q)return;
 // uno suelto cada tanto, siempre en otra botella
 const n=Math.floor(t/1.9),x=(t-n*1.9)/.55,w=b[(n*7+3)%b.length];if(x<1&&w)luz(4,w[0]-.012,w[1],w[2]+.01,.075*Math.sin(x*PI),CD,.85*L,1);
 if(E.brillo){const y=t-E.brillo.t;if(y>1.7){E.brillo=null;return}let j=5;const h0=E.brillo.y?1.9:1.55;for(let i=0;i<b.length&&j<10;i++){const a=b[i];if(Math.abs(a[1]-h0)>.12||Math.abs(a[0])>.9)continue;const z=(y-(a[0]+.85)*.7)/.42;if(z>0&&z<1)luz(j++,a[0]-.012,a[1],a[2]+.01,.1*Math.sin(z*PI),CD,.95,1)}}}
function ojos(t,E,su_){const o=E.ojos;if(!o){luz(0,0,0,0,0,CE,0,3);luz(2,0,0,0,0,CE,0,2);luz(3,0,0,0,0,CE,0,2);return}if(su_)o.d=Math.min(o.d,t-o.t+.5);const x=t-o.t,a=o.p,ab=su(.45,.75,x)*(1-su(o.d-.5,o.d-.38,x));luz(0,a[0]+(a[4]=='x'?0:.02),a[1],a[2]+(a[4]=='x'?.02:0),a[3]*4.6,CE,1,3,.9*su(0,.5,x)*(1-su(o.d-.35,o.d,x)));if(x>o.d){E.ojos=null;return}
 let k=ab;for(let i=0;i<3;i++)k*=1-Math.exp(-Math.pow((x-PES[i])/.05,2));const m=(su(1.3,1.45,x)-su(1.9,2.0,x)*2)*.008;
 for(let s_=0;s_<2;s_++){const d=(s_-.5)*a[3];luz(2+s_,a[0]+(a[4]=='x'?d+m:0),a[1],a[2]+(a[4]=='z'?d+m:0),a[3]*.62,CO,ab>.02?.85:0,2,Math.max(.02,k))}}
function chispas(t,E){const o=E.neon,n=B.neonGrupo;for(let i=0;i<6;i++){const x=o?t-o.t-.44:-1,y=x-(i>2?.62:0);if(!o||!n||y<0||y>.6){luz(10+i,0,0,0,0,CE,0,0);continue}const f=n.position,a=i*2.4+o.t;luz(10+i,f.x+.12+Math.sin(a)*y*.3,f.y-.06+(.5+.3*Math.cos(a))*y-2.6*y*y,f.z+.06+y*.12,.028,CX,1.3*(1-y/.6),0)}}
function polilla(t,dt,E,su_,Q){if(Q){nada(PO,3);return}const l=V.lam,o=E.polilla,w=t*2.3,r=.19+.06*Math.sin(t*.83);let x=l[0]+Math.sin(w)*r,y=l[1]-.1+Math.sin(t*3.1)*.06+Math.sin(t*1.27)*.07,z=l[2]+.12+Math.cos(w)*r;
 // paseo: baja del bombillo, cruza frente al Cantinero y vuelve a chocar con la luz
 if(o){const v=(t-o.t)/5.2;if(v>=1){E.polilla=null;V.vz+=.16;V.vx+=.1}else{const k=su(0,.22,v)*(1-su(.8,.99,v)),a=v*PI*2*o.s,X=.12*o.s+Math.sin(a)*.42,Y=1.5+Math.cos(a*2)*.12,Z=-.28+Math.cos(a)*.12;x+=(X-x)*k;y+=(Y-y)*k;z+=(Z-z)*k}}
 x+=Math.sin(t*13.7)*.008;y+=Math.sin(t*17.3)*.011;const b=V.pb||(V.pb=[x,y,z,0]),dx=x-b[0],dz=z-b[2],d=Math.atan2(dx,dz);let g=d-b[3];g-=Math.round(g/PI/2)*PI*2;b[3]+=g*Math.min(1,dt*9);b[0]=x;b[1]=y;b[2]=z;const A=b[3],f=.25+Math.sin(t*27)*.85,sx=Math.cos(A),sz=-Math.sin(A);
 for(let e_=0;e_<2;e_++){const k=e_?1:-1,c=Math.cos(f)*.021;cubo(PO+e_,x+sx*k*c,y+Math.sin(f)*.021,z+sz*k*c,.034,.002,.027,.3,A+k*.6,k*f)}cubo(PO+2,x,y,z,.01,.01,.044,.3,A,0)}
function gota(t,Q){const X=-.995,Z=-1.655,Y0=1.455,Y1=1.045,C=5.3;V.cha.position.set(X,Y1-.001,Z);if(Q){nada(GO,8);V.cha.material.uniforms.x.value=9;return}
 // se hincha, cae, salpica
 const n=Math.floor(t/C),x=t-n*C,ca=2.6,T1=Math.sqrt((Y0-Y1)*2/9.8),y=x-ca;if(y<0){const k=su(.8,ca,x);cubo(GO,X,Y0-k*.008,Z,.013*k,.019*k,.013*k,0,.7,0)}else if(y<T1)cubo(GO,X,Y0-.008-4.9*y*y,Z,.011,.026,.011,0,.7,0);else nada(GO);
 const z=y-T1;V.cha.material.uniforms.x.value=z>0?z:9;if(z>0&&V.ng!=n){V.ng=n;if(n%3==0)son(820,.05,.012,'sine',1500)}
 for(let i=0;i<7;i++){if(z<0||z>.34){nada(GO+1+i);continue}const a=i*.9+n,v=.16+.05*(i%3),k=.011*(1-z/.36);cubo(GO+1+i,X+Math.sin(a)*v*z,Y1+(1.05+.25*(i%2))*z-4.9*z*z,Z+Math.cos(a)*v*z*.8,k,k,k,a,a,0)}}
function cascotes(t,E){const o=E.temblor;for(let i=0;i<16;i++){const c=V.cas[i],x=o?t-o.t-.15-c[1]:-1;if(x<0||x>2.6){nada(CA+i);continue}
 // caen, rebotan una vez y se desvanecen achicándose
 const H=2.4,su0=c[2]>-.42?1.004:1.04,t1=Math.sqrt((H-su0)*2/9.8),yb=x-t1;let y,X=c[0]*(V.aco?1.7:1),Z=c[2]<-.42?-1.5+(c[2]+.95)*.12:c[2],g=x;if(yb<0)y=H-4.9*x*x;else{const v=1.1,tb=v*2/9.8,k=Math.min(yb,tb);y=su0+v*k-4.9*k*k;X+=c[6]*k;g=t1+k}const k=c[3]*(1-su(1.7,2.5,x));cubo(CA+i,X,y+k*.4,Z,k,k*.7,k,c[4]*g,c[5]*g,0)}}
// dirección que gira de a poco hacia otra
const gira=(a,b,k)=>{let d=b-a;d-=Math.round(d/PI/2)*PI*2;return a+d*Math.min(1,k)};
function cucaracha(t,dt,E,su_){const o=E.cucaracha,G=V.cuc;G.visible=!!o;if(!o){nada(CU,9);return}
 if(su_&&!o.f){o.f=1;o.pa=0;const c=S0();if(c)o.s=c[0]>o.x?-1:1}let v=o.f?1.5:.3,d=o.s>0?PI/2:-PI/2;
 if(!o.f){if(o.pa>0){o.pa-=dt;v=0;d=o.r+Math.sin(t*2.2)*.02}else{d+=Math.sin(t*3.1)*.35+(o.z-.695)*o.s*6;if(o.i<2&&(o.x-o.a[o.i])*o.s>0){o.i++;o.pa=az(.7,1.3)}}}else d+=Math.sin(t*19)*.2;
 o.v+=(v-o.v)*Math.min(1,dt*14);o.r=gira(o.r,d,dt*(o.f?16:7));o.x+=Math.sin(o.r)*o.v*dt;o.z=lim(o.z+Math.cos(o.r)*o.v*dt,.655,.74);if(Math.abs(o.x)>o.X+.04){E.cucaracha=null;G.visible=false;nada(CU,9);return}
 o.k=(o.k||0)+o.v*dt*150;const y=h.MESA.y,a=o.r,co=Math.cos(a),se=Math.sin(a),W=1.08;G.position.set(o.x,y+Math.abs(Math.sin(o.k))*.001,o.z);G.rotation.y=a;G.scale.setScalar(W);
 for(let i=0;i<6;i++){const k=i%2?1:-1,j=(i>>1)-1,f=Math.sin(o.k+(i+(i>>1))%2*PI)*.4*Math.min(1,o.v*6),lx=k*.019*W,lz=(j*.011+f*.012)*W;cubo(CU+i,o.x+lx*co+lz*se,y+.007,o.z-lx*se+lz*co,.022*W,.0032,.0036,0,a-k*(j*.45+f),-k*.35)}
 for(let i=0;i<2;i++){const k=i?1:-1,g=k*(.42+.22*Math.sin(t*7+i*2.1)),l=.036*W,z0=.03*W;cubo(CU+6+i,o.x+se*z0+Math.sin(a+g)*l*.5,y+.016,o.z+co*z0+Math.cos(a+g)*l*.5,.002,.002,l,-.25,a+g,0)}nada(CU+8)}
const S0=()=>{const c=B.S.toco;return c&&c.p};
function rata(t,dt,E,su_){const o=E.rata,G=V.rat;G.visible=!!o;if(!o){nada(RA,10);return}if(su_&&!o.f){o.f=1;o.pa=0;o.i=1}
 let v=o.f?1.7:.62,d=o.s>0?PI/2:-PI/2;if(o.pa>0){o.pa-=dt;v=0;if(o.pa<1.1&&o.pa>.25)d=o.s*.55;if(o.pa<=0&&!o.ch){o.ch=1}}else if(!o.i&&(o.x-o.a)*o.s>0){o.i=1;o.pa=1.7;son(2600,.05,.008,'sine',3300)}
 o.v+=(v-o.v)*Math.min(1,dt*11);o.g=gira(o.g,d,dt*8);o.x+=o.s*o.v*dt;if(o.x*o.s>1.36){E.rata=null;G.visible=false;nada(RA,10);return}o.k+=o.v*dt*48;o.al+=((o.pa>.1?1:0)-o.al)*Math.min(1,dt*8);
 // sube y baja por los costados del mueble
 const b=su(1.36,1.2,Math.abs(o.x)),co=Math.cos(o.g),se=Math.sin(o.g),gal=Math.abs(Math.sin(o.k*.5))*.014*Math.min(1,o.v*2),y=.78+.257*b+Math.sin(b*PI)*.05+gal,z=-1.462,inc=-o.al*.42-(b<1?(o.x*o.s<0?1:-1)*.6*Math.sin(b*PI):0)+Math.sin(o.k)*.09*Math.min(1,o.v*2);
 G.position.set(o.x,y+o.al*.012,z);G.rotation.set(inc,o.g,0,'YXZ');const W=1.2;G.scale.set(W,W*(1+.02*Math.sin(t*16)),W);
 for(let i=0;i<4;i++){const k=i%2?1:-1,de=i<2,f=Math.sin(o.k+(de?0:PI)+k*.5)*.03*Math.min(1,o.v*2),lx=k*.026*W,lz=((de?.03:-.05)+f)*W,up=de?o.al*.04:0;cubo(RA+i,o.x+lx*co+lz*se,y+.012+up,z-lx*se+lz*co,.014,.028,.018,f*8,o.g,0)}
 let px_=o.x-se*.085*W,pz=z-co*.085*W,a=o.g+PI;for(let i=0;i<6;i++){a+=Math.sin(t*5-i*.9)*.16*(.4+i*.2);const l=.034,nx=px_+Math.sin(a)*l,nz=pz+Math.cos(a)*l,w=.0135-i*.0017;cubo(RA+4+i,(px_+nx)/2,y+.03-i*.0035,(pz+nz)/2,w,w,l+.004,0,a,0);px_=nx;pz=nz}}
}
