// CUARTO DE EL OCHO: el fondo de la fosa.
// La foto mira desde la esquina (-x,+z): pared del fondo a la izquierda (cristales, túnel con jaula, pilar de runas moradas) = N; pared de la derecha
// (segundo túnel con el jefe, runas rojas) = E. O es la roca pegada a la izquierda de la foto y S la de la derecha: casi no salen y se inventaron con lo mismo.
// Texturas: ocho_camara.py (cámara de la foto) -> ocho_piso.py, ocho_muros.py, ocho_jefe.py, ocho_atlas.py. El relieve de la roca viene de oc_alto.
// Las luces de color (cristales, runas, neón) son "virtuales": van pintadas en paredes y piso, y para los objetos se suman en el shader (LUZ, igual que en ocho_lib.py).
CUARTOS.ocho={
 tex:['oc_muro_n','oc_muro_e','oc_muro_s','oc_muro_o','oc_piso','oc_alto','oc_atlas','oc_roca','oc_jefe'],
 fondo:'#0c060a',niebla:.012,linea:.0075,
 puntos:[{p:[-1.7,1.1,-1.3],c:'#e9d2ff',i:.8,d:6},{p:[1.7,1.1,.9],c:'#ffd9d2',i:.8,d:6}],
 foto:{p:[-2.332,1.811,2.885],t:[-1.736,1.392,2.2],fov:45.38},
 arma(h){
 const{THREE,put,tx,IMG,brillo,PISO:F}=h,PI=Math.PI,X0=-2.7,X1=3.6,Z0=-4.3,Z1=3.2,TT=2.5,V=(x,y,z)=>new THREE.Vector3(x,y,z);
 let sem=11;const az=(a=0,b=1)=>{sem=(sem*16807)%2147483647;return a+(b-a)*sem/2147483647};
 // punto del mundo que en la foto cae en el píxel (u,v), sobre el plano eje=val
 const CP=V(-2.3318,1.8112,2.8848),FW=V(.59612,-.41864,-.68511),RI=V(.75438,0,.65640),UP=V(.27480,.90815,-.31582),W=(u,v,eje,val)=>{const d=FW.clone().addScaledVector(RI,(u-672)/903.98).addScaledVector(UP,(378-v)/903.98);return CP.clone().addScaledVector(d,(val-CP[eje])/d[eje])};
 // ---------- luz virtual ----------
 const LUZ=[[-1.05,.55,-3.55,1.9,.85,3.4,1.15],[1.75,.85,-3.2,1.25,.4,1.7,1.2],[3,.35,.75,3.4,.2,.15,1.1],[-.95,-.25,.35,1.1,.16,2.5,.8],[-.35,-.35,1.75,.05,.75,2.1,.62],[1.15,-.35,1.35,1.7,.1,.75,.65],[2.1,-.1,-.6,1.5,.11,.13,1.15],[-2.2,.1,1.6,.85,.42,1.75,.85],[1,.3,2.7,1.25,.24,1.25,.9]];
 // moja = brillo húmedo; am = luz pareja; ri = filo de color de la luz más cercana en las caras de canto
 const ilum=(m,moja=0,am=.11,ri=.5)=>{m.onBeforeCompile=s=>{const f=n=>n.toFixed(3),va='varying vec3 vBk;varying vec3 vCo;varying vec3 vPw;varying vec3 vNw;\n';
   s.vertexShader=va+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
 {vec3 N=normalize(normal),P=position,o=vec3(0.),t=vec3(0.),d,c;float q;
 ${LUZ.map(l=>`d=vec3(${l.slice(0,3).map(f)})-P;q=length(d);c=vec3(${l.slice(3,6).map(f)})*exp(-q*q*${f(.9/l[6]/l[6])});o+=c*(.22+.78*max(0.,dot(N,d)/max(q,.02)));t+=c;`).join('\n ')}
 o+=vec3(${f(am)})+vec3(.36,.34,.31)*max(0.,dot(N,normalize(vec3(-.35,.75,.45))));
 float k=smoothstep(2.35,1.25,P.y)*mix(.42,1.,smoothstep(${f(F-.02)},${f(F+.2)},P.y));vBk=o*k;vCo=(t+vec3(.05,.03,.07))*k;vPw=P;vNw=N;}`);
   s.fragmentShader=va+s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 {vec3 N=normalize(vNw),E=normalize(cameraPosition-vPw);float r=pow(1.-max(0.,dot(N,E)),3.);totalEmissiveRadiance+=diffuseColor.rgb*(vBk+vCo*r*${f(ri*3)});${moja?`
 float s=max(0.,dot(N,normalize(E+normalize(vec3(-.35,.8,.3))))),w=smoothstep(.03,.22,diffuseColor.r)*${f(moja)};totalEmissiveRadiance+=((vBk*.5+vec3(.07,.055,.06))*(pow(s,60.)+.22*pow(s,14.))+vCo*pow(1.-max(0.,dot(N,E)),4.)*.22)*w;`:''}}`)};return m};
 const at=tx('oc_atlas'),mat=ilum(new THREE.MeshLambertMaterial({map:at,color:'#7c7876'})),carne=ilum(new THREE.MeshLambertMaterial({map:at,color:'#7c7f86'}),1.5,.14),
  piedra=ilum(new THREE.MeshLambertMaterial({map:tx('oc_roca'),color:'#74727a'}),0,.10,.8),
  neon=(r,g,b)=>new THREE.MeshBasicMaterial({color:new THREE.Color(r,g,b),toneMapped:false}),violeta=neon(1.15,.34,1.6),rosa=neon(1.0,.26,.72),roja=neon(1.9,.2,.13),nucleo=neon(1.5,.9,2.2),tubo=neon(1.5,.6,2.1);
 // ---------- atlas ----------
 const Z={carne:[2,1,508,158],craneo2:[515,3,250,250],hierro:[3,163,250,90],hueso:[772,4,248,248],ojo:[1,257,254,254],craneo:[258,258,252,252],cristal:[516,260,248,248],chapa:[772,260,248,120],negro:[790,400,80,80]};
 const uv=(g,z,f)=>{const q=Z[z],a=g.attributes.uv,p=g.attributes.position;for(let i=0;i<a.count;i++){let[u,v]=f?f(p.getX(i),p.getY(i),p.getZ(i),a.getX(i),a.getY(i)):[a.getX(i),a.getY(i)];u=Math.min(1,Math.max(0,u));v=Math.min(1,Math.max(0,v));a.setXY(i,(q[0]+u*q[2])/1024,1-(q[1]+(1-v)*q[3])/512)}return g};
 const SC={contorno:false},S0={contorno:false,sombra:false};
 const hacia=(a,b)=>new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize()),V(1,1,1));
 const vara=(L,a,b,r1,r2,z,n=5,o=S0,m=mat)=>{const g=new THREE.CylinderGeometry(r2,r1,a.distanceTo(b),n,1);uv(g,z,(x,y,w,u,v)=>[v*.6+az(0,.01),u]);put(L,g.applyMatrix4(hacia(a,b)),m,o)};
 // ---------- cascarón: 4 paredes con relieve ----------
 {const c=document.createElement('canvas');c.width=96;c.height=160;const x=c.getContext('2d');x.drawImage(IMG.oc_alto,0,0);var AL=x.getImageData(0,0,96,160).data}
 const alto=(n,u,v)=>{const x=Math.min(94.99,Math.max(0,u*96-.5)),y=Math.min(38.99,Math.max(0,v*40-.5)),i=x|0,j=y|0,a=x-i,b=y-j,q=(i,j)=>AL[((n*40+j)*96+i)*4]/255*1.95-1.25;return(q(i,j)*(1-a)+q(i+1,j)*a)*(1-b)+(q(i,j+1)*(1-a)+q(i+1,j+1)*a)*b};
 const M=[['n',X0,Z0,1,0,X1-X0],['e',X1,Z0,0,1,Z1-Z0],['s',X1,Z1,-1,0,X1-X0],['o',X0,Z1,0,-1,Z1-Z0]];
 const enMuro=(n,u,y,s=0)=>{const[,ox,oz,dx,dz,l]=M[n],e=alto(n,u/l,(TT-y)/(TT-F))+s;return V(ox+u*dx-dz*e,y,oz+u*dz+dx*e)};
 M.forEach(([k,ox,oz,dx,dz,l],n)=>{const nx=60,ny=25,g=new THREE.PlaneGeometry(1,1,nx,ny),p=g.attributes.position,a=g.attributes.uv;for(let i=0;i<p.count;i++){const u=a.getX(i),v=a.getY(i),q=enMuro(n,u*l,F+v*(TT-F));p.setXYZ(i,q.x,v<.001?F-.02:q.y,q.z)}g.computeVertexNormals();
  const t=tx('oc_muro_'+k);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;put('NESO'[n],g,new THREE.MeshBasicMaterial({map:t,toneMapped:false}),S0)});
 {const t=tx('oc_piso');t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;const m=new THREE.MeshBasicMaterial({map:t,toneMapped:false}),f=n=>n.toFixed(3);
  // la baba brilla de verdad: el alfa de oc_piso dice dónde está mojado y las luces virtuales se reflejan en ondas que cambian con la cámara
  m.onBeforeCompile=s=>{s.vertexShader='varying vec3 vPw;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvPw=(modelMatrix*vec4(position,1.)).xyz;');
   s.fragmentShader='varying vec3 vPw;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 {float w=smoothstep(.25,.9,(1.-diffuseColor.a)*2.);vec3 E=normalize(cameraPosition-vPw),d,c=vec3(0.);vec2 p=vPw.xz;p+=.12*sin(p.yx*vec2(5.1,6.3)+1.);
 vec3 N=normalize(vec3(.13*sin(p.x*9.+p.y*4.)+.10*sin(p.y*17.-p.x*6.)+.05*sin(p.x*41.+p.y*23.),1.,.13*sin(p.y*8.-p.x*5.)+.10*sin(p.x*15.+p.y*7.)+.05*sin(p.y*38.-p.x*19.)));float q;
 ${[[-1.05,1.1,-3.3,.55,.3,1],[1.75,1,-1.5,.9,.45,1],[2.9,.5,.75,1,.12,.08],[-2,.2,1.6,.5,.25,1],[1,.6,2.6,.8,.2,.75],[-1.6,2.6,.6,.5,.42,.5]].map(l=>`d=vec3(${l.slice(0,3).map(f)})-vPw;q=length(d);c+=vec3(${l.slice(3).map(f)})*pow(max(0.,dot(N,normalize(d/q+E))),150.)*exp(-q*.35);`).join('\n ')}
 diffuseColor.rgb+=w*(c*.7+vec3(.05,.012,.045)*pow(1.-max(0.,dot(N,E)),3.));}`)};
  put('piso',new THREE.PlaneGeometry(8.7,9.8),m,{x:.45,y:F,z:-.5,rx:-PI/2})}
 // ---------- ayudas de cosas ----------
 const suelo=(u,v,r=0)=>{const p=W(u,v,'y',F+r);return p},enP=(u,v,eje,val)=>W(u,v,eje,val);
 // raíz que se afina: pts = vectores; con torcido y bultos
 const raiz=(L,pts,r0,r1,o={})=>{pts=pts.slice();r1*=.45;
  if(o.nace!=null){const p=pts[0],n=o.nace,u=n==0?p.x-X0:n==1?p.z-Z0:n==2?X1-p.x:Z1-p.z,a=enMuro(n,u,p.y+.32,-.12);pts.unshift(a,V(a.x*.45+p.x*.55,p.y+.2,a.z*.45+p.z*.55))}   // sale de la pared
  if(o.muere){const p=pts[pts.length-1];pts.push(V(p.x+(p.x>0?-.05:.05),(p.y+F)/2,p.z+.03),V(p.x+(p.x>0?-.12:.12),F+.015,p.z+.10))}                                  // llega al piso
  if(!o.hija&&r0>.028){const k=o.fina?1:r0>.05?3:2;for(let i=0;i<k;i++){const cc=new THREE.CatmullRomCurve3(pts,false,'centripetal'),t=.3+.55*(i+az(.1,.7))/k,q=cc.getPointAt(t),T=cc.getTangentAt(t),b=V(az(-1,1),az(-.5,.3),az(-1,1)).addScaledVector(T,.9).normalize(),l=az(.2,.42)*(r0>.05?1.35:1),r=(r0+(r1-r0)*t)*.55,A=[q],y=v=>(v.y=Math.max(F+.012,v.y),v);
   for(let j=1;j<5;j++)A.push(y(q.clone().addScaledVector(b,l*j/4).add(V(az(-.05,.05),(q.y<F+.12?0:-.035*j*j)+az(-.02,.02),az(-.05,.05)))));raiz(L,A,r,.004,{hija:1,k:5,paso:.07,fina:r<.012})}}
  const c=new THREE.CatmullRomCurve3(pts,false,'centripetal'),l=c.getLength(),n=Math.max(6,Math.round(l/(o.paso||.085))),k=o.k||6,fr=c.computeFrenetFrames(n,false),P=[],U=[],I=[],f=az(0,6);
  for(let i=0;i<=n;i++){const t=i/n,q=c.getPointAt(t),r=(r0+(r1-r0)*Math.pow(t,.85))*(1+.13*Math.sin(t*l*13+f)+.07*Math.sin(t*l*29+f))*Math.min(1,.35+t*5);for(let j=0;j<=k;j++){const a=j/k*PI*2+t*l*1.3,b=i?r*(1+.13*Math.cos(3*a+f)):.002,N=fr.normals[i],B=fr.binormals[i];P.push(q.x+(N.x*Math.cos(a)+B.x*Math.sin(a))*b,q.y+(N.y*Math.cos(a)+B.y*Math.sin(a))*b,q.z+(N.z*Math.cos(a)+B.z*Math.sin(a))*b);const u=(t*l*.8+f)%2;U.push(u>1?2-u:u,j/k)}}
  for(let i=0;i<n;i++)for(let j=0;j<k;j++){const a=i*(k+1)+j,b=a+k+1;I.push(a,a+1,b,b,a+1,b+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();put(L,uv(g,'carne'),carne,o.fina?S0:{sombra:false})};
 // ojo que mira hacia d; ojos con tallo
 const gOjo=uv(new THREE.SphereGeometry(1,12,9).rotateX(PI/2),'ojo',(x,y,z)=>{const q=Math.acos(Math.max(-1,Math.min(1,z)))/PI*1.55,r=Math.hypot(x,y)||1;return[.5+x/r*Math.min(.49,q*.5),.5+y/r*Math.min(.49,q*.5)]});
 const ojo=(L,p,r,d)=>{const g=gOjo.clone().applyMatrix4(new THREE.Matrix4().compose(p,new THREE.Quaternion().setFromUnitVectors(V(0,0,1),d.clone().normalize()),V(r,r,r)));put(L,g,carne,{sombra:false})};
 const tallo=(L,b,p,r,d)=>{const m=b.clone().lerp(p,.5).add(V(az(-.05,.05),0,az(-.05,.05)));raiz(L,[b,m,p.clone().addScaledVector(d.clone().normalize(),-r*.7)],r*.5,r*.34,{paso:.05,k:5});ojo(L,p,r,d)};
 const alCentro=p=>V(-p.x*.6-.9,.9,-p.z*.6+1.4);
 // roca: envolvente de puntos al azar = caras planas y cantos vivos; las grandes llevan pedazos pegados
 const casco=(rx,ry,rz,n)=>{const P=[],G=[],UV=[],a=V(),b=V(),c=V(),N=V(),ox=az(),oy=az();for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,t=i*2.4+az(-.5,.5),r=Math.sqrt(1-y*y),d=V(Math.cos(t)*r,y,Math.sin(t)*r),m=Math.max(Math.abs(d.x),Math.abs(d.y),Math.abs(d.z));P.push(d.multiplyScalar(az(.78,1.02)*(.45+.5/m)).multiply(V(rx,ry,rz)))}
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){N.crossVectors(b.subVectors(P[j],P[i]),c.subVectors(P[k],P[i])).normalize();const d=N.dot(P[i]);let m=0,q=0;for(let l=0;l<n;l++)if(l!=i&&l!=j&&l!=k){if(N.dot(P[l])>d)m++;else q++}if(m&&q)continue;const T=m?[i,k,j]:[i,j,k],ax=Math.abs(N.x),ay=Math.abs(N.y),az_=Math.abs(N.z);
   for(const t of T){const p=P[t];G.push(p.x,p.y,p.z);UV.push(...(ay>ax&&ay>az_?[p.x+ox,p.z+oy]:ax>az_?[p.z+ox,p.y+oy]:[p.x+ox,p.y+oy]).map(v=>v*.8))}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(G,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));g.computeVertexNormals();return g};
 const roca=(L,x,y,z,rx,ry,rz,sd,o={})=>{sem=sd*7919+3;const t=rx>.17?3:rx>.13?2:1,q={rx:o.rx||0,rz:o.rz||0,ry:az(0,6),...(o.c===0?SC:{})};put(L,casco(rx,ry,rz,t>1?17:11),piedra,{x,y,z,...q});
  for(let i=1;i<t;i++){const a=az(0,6.28),k=az(.42,.68);put(L,casco(rx*k,ry*k*az(.8,1.25),rz*k,13),piedra,{x:x+Math.cos(a)*rx*.62,y:y-ry*az(.1,.45),z:z+Math.sin(a)*rz*.62,...q,ry:az(0,6)})}};
 // punta de roca o cristal astillado, de a (raíz) hacia b
 const punta=(L,a,b,r,m=mat,o=SC)=>{const n=6,k=5,R_=[],l=a.distanceTo(b),G=[],UV=[],T=(i,j)=>R_[i][j%n];let dx=0,dz=0;for(let i=0;i<=k;i++){const t=i/k;dx+=az(-.16,.16)*r;dz+=az(-.16,.16)*r;const q=r*Math.pow(1-t,.8)*az(.72,1.25);R_.push(Array.from({length:n},(_,j)=>{const w=j/n*6.283+az(-.22,.22),e=q*az(.72,1.18);return V(Math.cos(w)*e+dx,(t-.5)*l+(i&&i<k?az(-.06,.06)*l:0),Math.sin(w)*e*.62+dz)}))}
  for(let i=0;i<k;i++)for(let j=0;j<n;j++)for(const[p,q]of[[i,j],[i+1,j],[i,j+1],[i,j+1],[i+1,j],[i+1,j+1]]){const v=T(p,q);G.push(v.x,v.y,v.z);m==piedra?UV.push(q*.12,v.y*.9):UV.push(q/n,p/k)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(G,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));if(m==mat)uv(g,'cristal');g.computeVertexNormals();put(L,g.applyMatrix4(hacia(a,b)),m,o)};
 // cadena de eslabones reales por una curva
 const esl=uv(new THREE.TorusGeometry(.5,.165,3,8),'hierro',(x,y,z,u,v)=>[u,v]);esl.scale(.70,1.12,.95);
 const cadena=(L,pts,e=.125)=>{const c=pts.length>2?new THREE.CatmullRomCurve3(pts):new THREE.LineCurve3(...pts),n=Math.max(2,Math.round(c.getLength()/(e*.80))),q=new THREE.Quaternion(),t=new THREE.Quaternion();for(let i=0;i<n;i++){const u=(i+.5)/n,g=esl.clone(),p=c.getPointAt(u);q.setFromUnitVectors(V(0,1,0),c.getTangentAt(u));t.setFromAxisAngle(V(0,1,0),(i%2?PI/2:0)+.5);g.applyQuaternion(q.multiply(t));g.scale(e,e,e);g.translate(p.x,p.y,p.z);put(L,g,mat,S0)}};
 const cuelga=(L,p,l,e)=>cadena(L,[p,V(p.x+az(-.03,.03),p.y-l,p.z+az(-.03,.03))],e);
 const cristal=(L,a,b,r,m=mat)=>punta(L,a,b,r,m,m==mat?SC:S0);
 // ---------- huesos ----------
 const hueso=(L,x,y,z,l,ry,r=.014,q={})=>{const s=h.mueble(L,{x,y,z,ry,rx:q.rx||0,rz:q.rz||0});s.put(uv(new THREE.CylinderGeometry(r,r*.85,l,5).rotateZ(PI/2),'hueso'),mat);for(const e of[-1,1])for(const k of[-1,1])s.put(uv(new THREE.SphereGeometry(r*1.45,6,4),'hueso'),mat,{x:e*l/2,z:k*r*1.0,...SC})};
 const gCr=(()=>{const g=new THREE.SphereGeometry(1,20,15),p=g.attributes.position,S=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
  for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const fr=S(-.1,.55,z),ba=S(.1,-.75,y),s=Math.sign(x);
   let X=x*.102*(1-.30*fr*ba),Y=y*.108-S(-.1,.4,z)*ba*.046,Q=z*.132;const fz=.85*S(.05,-.6,y)*S(.0,.35,z);Q+=fz*(.098*Math.sqrt(Math.max(0,1-(X/.085)**2))-Q);Q+=.010*Math.exp(-(((Math.abs(X)-.045)/.03)**2+((Y-.030)/.013)**2))*fr;X+=s*.017*Math.exp(-(((Y+.040)/.018)**2+((Q-.07)/.035)**2));X-=s*.014*Math.exp(-(((Y-.0)/.03)**2+((Q-.055)/.03)**2));
   Q-=.05*fr*Math.exp(-Math.pow(((Math.abs(X)-.042)/.021)**2+((Y+.010)/.022)**2,1.5))+.02*fr*Math.exp(-((X/.012)**2+((Y+.052)/.016)**2));if(z<0)Y+=.035*S(-.35,-1,y);p.setXYZ(i,X,Y,Q)}g.computeVertexNormals();
  const q=g.toNonIndexed(),P=q.attributes.position,U=q.attributes.uv,Z1_=Z.craneo,Z2=Z.craneo2;for(let i=0;i<P.count;i+=3){const c=(P.getZ(i)+P.getZ(i+1)+P.getZ(i+2))/3>.045;for(let j=i;j<i+3;j++){const x=P.getX(j),y=P.getY(j),z=P.getZ(j),b=c?Z1_:Z2,u=c?.5+x*4.3:.5+Math.atan2(x,-z)/(PI*1.45),v=c?.51+y*2.95:.62+y*3.2;U.setXY(j,(b[0]+Math.min(.99,Math.max(.01,u))*b[2])/1024,1-(b[1]+(1-Math.min(.99,Math.max(.01,v)))*b[3])/512)}}return q})();
 const craneo=(L,x,y,z,ry,e=1,rx=0,rz=0)=>{const s=h.mueble(L,{x,y,z,ry,e,rx,rz});s.put(gCr.clone(),mat,{sombra:false});if(y<F+.2)h.sombra(x,z,.26*e,.28*e);
  const j=new THREE.BoxGeometry(.108,.036,.09,4,1,2),p=j.attributes.position;for(let i=0;i<p.count;i++){const q=(p.getZ(i)+.045)/.09,a=Math.abs(p.getX(i))/.054;p.setX(i,p.getX(i)*(1.1-.38*q));p.setZ(i,p.getZ(i)-.022*a*a*q);p.setY(i,p.getY(i)+(1-q)*.024)}j.computeVertexNormals();s.put(uv(j,'craneo',(a,b,c)=>c>.01?[.5+a*4.6,.115+b*2.2]:[.5+a,.92]),mat,{y:-.160,z:.050,rx:.12,sombra:false})};
 const costillas=(L,x,y,z,ry,e=1,n=6)=>{const s=h.mueble(L,{x,y,z,ry,e});for(let i=0;i<n;i++){const q=.105-.012*Math.abs(i-2),g=uv(new THREE.TorusGeometry(q,.0095,3,9,PI*1.12),'hueso');s.put(g,mat,{x:i*.052-.13,y:.045,ry:PI/2,rz:.0,rx:0,e:[1,1.05,1],...S0})}s.put(uv(new THREE.CylinderGeometry(.015,.015,.42,5).rotateZ(PI/2),'hueso'),mat,{x:.02,y:.016,z:-.02,sombra:false});s.put(uv(new THREE.BoxGeometry(.24,.014,.03),'hueso'),mat,{x:0,y:.155,...S0})};
 // ================= PARED N =================
 // peñascos al pie de los cristales y a los lados del túnel (px de la foto -> piso)
 const R=[ // lado,x,z,rx,ry,rz,semilla,alza
  ['N',-1.72,-3.74,.34,.6,.28,1,.05],['N',-2.15,-3.55,.5,.95,.5,2,.1],['N',-.98,-3.72,.24,.46,.24,3,.05],['N',-.72,-3.52,.2,.30,.2,4,.02],['N',-.55,-3.28,.15,.14,.14,5,0],['N',-2.45,-2.95,.3,.42,.34,6,0],['N',-2.12,-2.75,.24,.3,.24,7,0],
  ['N',1.78,-4.05,.24,.5,.26,9,.05],['N',2.3,-3.95,.3,.24,.24,10,0],['N',3.2,-3.95,.4,.5,.34,11,0],['N',2.75,-3.35,.26,.2,.24,12,0],['N',-2.5,-3.95,.4,1.5,.45,13,.3],['N',.2,-4.35,.24,.2,.2,14,0],['N',1.35,-4.3,.2,.16,.2,15,0],
  ['E',3.35,-2.55,.42,.6,.45,16,0],['E',3.0,-2.75,.2,.2,.24,17,0],['E',3.4,.28,.32,.48,.34,18,0],['E',3.15,.02,.2,.27,.22,19,0],['E',3.35,1.95,.4,.8,.42,20,.05],['E',3.05,2.5,.44,.62,.4,21,0],['E',3.3,-1.0,.24,.2,.3,22,0],['E',2.62,2.28,.2,.16,.2,23,0],
  ['S',2.62,2.95,.5,.6,.36,24,0],['S',1.62,2.88,.4,.42,.34,25,0],['S',3.1,3.0,.5,1.4,.4,26,.2],['S',.55,2.98,.3,.5,.26,27,0],['S',-.05,2.92,.24,.2,.22,28,0],['S',-1.75,2.95,.36,.75,.32,29,.05],['S',-2.35,2.9,.45,1.3,.42,30,.2],['S',-1.35,2.8,.2,.18,.18,31,0],['S',2.75,2.35,.24,.2,.22,32,0],
  ['O',-2.42,2.05,.36,.7,.44,33,.05],['O',-2.5,.75,.4,1.0,.5,34,.1],['O',-2.3,1.45,.2,.2,.24,35,0],['O',-2.5,-.45,.36,.62,.5,36,0],['O',-2.5,-1.05,.34,.85,.4,37,.1],['O',-2.35,-2.75,.3,.6,.34,38,0],['O',-2.2,.15,.17,.13,.2,39,0]];
 for(const[L,x,z,a,b,c,s,al]of R){roca(L,x,F+b*.55+al-.06,z,a,b,c,s);h.sombra(x,z,a*2,c*2)}
 // piedras sueltas bajas
 for(const[u,v,r]of[[285,705,.1],[355,650,.12],[133,438,.17],[122,455,.09],[330,372,.09],[205,350,.12],[1128,512,.13],[1138,590,.08],[1120,578,.05],[1155,672,.12],[420,690,.09],[262,385,.07],[470,292,.09]]){const p=suelo(u,v);roca('piso',p.x,F+r*.28,p.z,r,r*.62,r*.85,40+u%97);h.sombra(p.x,p.z,r*2,r*1.8)}
 for(const[x,z,r]of[[-1.9,.95,.1],[-1.5,2.45,.12],[.1,2.5,.08],[1.35,2.3,.1],[2.05,-1.9,.1],[.55,-2.85,.11],[-.6,-2.7,.07],[2.7,.1,.09],[1.75,-2.6,.07],[-2.0,1.75,.07],[1.9,1.2,.06]])roca('piso',x,F+r*.28,z,r,r*.6,r*.9,140+(x*31+z*17|0),{}),h.sombra(x,z,r*2,r*1.8);
 for(const[u,v,a,b,s]of[[14,640,.30,.42,61],[40,735,.26,.30,62],[1330,640,.3,.3,63]]){const p=suelo(u,v);roca('piso',p.x,F+b*.5-.03,p.z,a,b,a*1.2,s);h.sombra(p.x,p.z,a*2,a*2)}
 // estalactitas y cornisa de roca
 for(const[L,x,y,z,r,l]of[['N',-.62,1.28,-3.75,.13,.62],['N',-.2,1.4,-3.95,.09,.4],['N',2.15,1.45,-3.95,.12,.5],['N',.9,1.62,-4.05,.08,.3],['E',3.35,1.5,.1,.13,.85],['E',3.4,1.6,-.4,.09,.42],['E',3.4,1.5,-2.5,.12,.6],['S',.2,1.3,3.0,.1,.5],['S',1.7,1.4,2.95,.13,.6],['O',-2.5,1.35,1.2,.13,.6],['O',-2.5,1.4,-.6,.1,.45]]){punta(L,V(x,y+l*.55,z),V(x+az(-.05,.05),y-l*.6,z),r*1.25,piedra,{sombra:false});punta(L,V(x+r*1.6,y+l*.55,z+az(-.1,.1)),V(x+r*1.7,y-l*.1,z),r*.8,piedra,S0);punta(L,V(x-r*1.5,y+l*.6,z+az(-.1,.1)),V(x-r*1.4,y+l*.05,z),r*.7,piedra,S0)}
 // salientes: bloques encajados en la pared para que haya cornisas y huecos de verdad
 {const NO=[[0,1.0,2.3,-.3,1.1],[0,3.7,6.3,-.5,1.5],[1,4.5,5.8,-.7,1.0],[2,.5,3.1,-.1,.95],[3,3.2,4.1,0,.9]];let sd=300;for(let n=0;n<4;n++)for(let i=0;i<17;i++){sem=(++sd)*7919+3;const l=M[n][5],u=.4+(l-.8)*((i*.618+az(0,.1))%1),y=F+.35+(i%5)*.42+az(-.12,.12),e=alto(n,u/l,(TT-y)/(TT-F)),r=az(.17,.36);if([-.45,-.25,0,.25,.45].some(d=>[-.3,0,.3].some(g=>alto(n,(u+d)/l,(TT-y+g)/(TT-F))<-.12))||NO.some(q=>q[0]==n&&u>q[1]-r&&u<q[2]+r&&y>q[3]-r&&y<q[4]+r))continue;const p=enMuro(n,u,y,-r*.5);roca('NESO'[n],p.x,p.y,p.z,r,r*az(.5,.8),r*.9,sd)}}
 // cristales: racimo encendido, colgantes del borde y puntas en el piso
 {const c=W(160,160,'z',-3.62),K=(u,v,u2,v2,r,z=-3.55,m)=>cristal('N',W(u,v,'z',z),W(u2,v2,'z',z+.06),r,m);
  // cornisa de roca de donde cuelgan, en arco sobre la luz
  for(const[u,v,z,a,b,q,s]of[[52,92,-3.35,.26,.22,.26,81],[92,66,-3.5,.30,.17,.28,82],[142,52,-3.6,.30,.14,.28,83],[196,50,-3.65,.32,.15,.28,84],[236,62,-3.65,.16,.13,.2,85]]){const p=W(u,v,'z',z);roca('N',p.x,p.y,p.z,a,b,q,s)}
  for(const[u,v,v2,r,d,z]of[[50,84,168,.10,-3],[64,84,196,.12,5,-3.35],[80,78,146,.08,-3],[94,72,176,.10,6,-3.4],[112,64,150,.10,-5,-3.45],[126,62,128,.075,3],[143,58,112,.09,-3],[162,56,118,.085,3],[180,56,106,.08,-3],[197,56,126,.095,5,-3.6],[213,58,140,.10,5,-3.6],[227,58,176,.13,10,-3.6],[240,64,128,.08,4,-3.6]])K(u,v,u+d,v2,r,z||-3.5);
  for(const[u,v,u2,v2,r,z]of[[132,214,116,168,.055,-3.5],[143,218,136,180,.05,-3.45],[186,216,199,166,.06,-3.5],[176,218,181,186,.045,-3.42],[200,214,218,180,.04,-3.5]])K(u,v,u2,v2,r,z);
  K(159,180,157,152,.024,-3.42,nucleo);K(166,178,170,160,.015,-3.42,nucleo);
  brillo('N',c.x,c.y-.02,c.z+.42,'#5c2fa0',1.8,.05);brillo('N',c.x,c.y,c.z+.4,'#8a62c0',.42,.08);
  const b=suelo(208,300);for(const[dx,dz,l,r,i]of[[0,0,.34,.05,.1],[.1,.04,.22,.04,.5],[-.1,.03,.2,.035,-.5],[.03,.1,.15,.03,.2]])cristal('N',V(b.x-.35+dx,F,b.z+.5+dz),V(b.x-.35+dx+i*.18,F+l,b.z+.52+dz),r)}
 // ---------- runas: trazos de neón pegados al relieve (px de la foto sobre el plano de la pared) ----------
 const runa=(n,L,m,trazos,r=.005)=>{for(const t of trazos){const P=t.map(([u,v])=>{const p=n==0?W(u,v,'z',Z0):W(u,v,'x',X1);return enMuro(n,n==0?p.x-X0:p.z-Z0,p.y,.05)});for(let i=0;i<P.length-1;i++)put(L,new THREE.CylinderGeometry(r,r,P[i].distanceTo(P[i+1])*1.06,4,1,true).applyMatrix4(hacia(P[i],P[i+1])),m,S0)}};
 const aro=(x,y,r,n=9)=>Array.from({length:n+1},(_,i)=>[x+r*Math.cos(i/n*PI*2),y+r*Math.sin(i/n*PI*2)]);
 runa(0,'N',rosa,[[[563,147],[575,157],[563,168],[551,157],[563,147]],[[563,168],[563,192]],[[551,181],[575,181]],[[554,189],[572,189]],[[575,157],[581,166]],[[603,129],[610,142],[603,151],[596,142],[603,129]],[[603,151],[603,160]],[[594,165],[612,163]],[[603,165],[602,195]],[[593,182],[613,179]]]);
 runa(1,'E',violeta,[aro(684,133,9),aro(684,133,4.5,7),[[684,143],[682,176]],[[669,163],[697,161]],[[690,170],[697,176]]]);
 runa(1,'E',roja,[[[1160,204],[1158,214],[1167,229]],[[1184,210],[1177,221],[1167,229]],[[1171,206],[1167,229]],[[1154,221],[1163,229],[1178,230]],aro(1173,202,3.5,6),[[1160,236],[1163,238]],[[1158,245],[1169,245],[1169,253],[1157,254],[1159,260],[1167,262]],aro(1161,268,7,8),[[1151,284],[1154,294],[1151,304]],[[1164,284],[1160,292],[1164,302]],[[1155,311],[1163,315]]],.006);
 {const p=W(1168,218,'x',3.2);brillo('E',p.x,p.y,p.z,'#b01a10',2.3,.05);const q=W(684,140,'x',3.3);brillo('E',q.x,q.y,q.z,'#8a3aa0',1.7,.04);const s=W(585,165,'z',-3.7);brillo('N',s.x,s.y,s.z,'#6a2c70',1.6,.04)}
 // runas inventadas del S y del O
 const glifo=(n,L,m,u0,y0,e)=>{const t=[[[0,.2],[.1,.08],[0,-.04],[-.1,.08],[0,.2]],[[0,-.04],[0,-.26]],[[-.11,-.13],[.11,-.13]],[[-.08,-.2],[.08,-.2]]];for(const l of t){const P=l.map(([a,b])=>enMuro(n,u0+a*e,y0+b*e,.055));for(let i=0;i<P.length-1;i++)put(L,new THREE.CylinderGeometry(.006,.006,P[i].distanceTo(P[i+1])*1.06,4,1,true).applyMatrix4(hacia(P[i],P[i+1])),m,S0)}};
 glifo(2,'S',violeta,2.35,.42,1.25);glifo(2,'S',violeta,2.8,.3,1);glifo(2,'S',violeta,1.95,.25,.9);brillo('S',1.2,.35,2.65,'#9a2c70',2,.05);glifo(3,'O',violeta,3.4,.45,1.1);glifo(3,'O',violeta,3.8,.35,.9);brillo('O',-2.2,.4,-.35,'#5a2a80',1.6,.05);
 // cristales del SO
 for(const[x,z,y,l,r,a,b]of[[-2.2,1.62,-.5,.66,.13,.25,.05],[-2.12,1.84,-.55,.46,.10,.3,.3],[-2.1,1.42,-.6,.48,.10,.3,-.3],[-2.25,1.74,-.1,.5,.08,.05,.15],[-2.0,1.74,-.8,.34,.075,.35,.2],[-1.98,1.5,-.8,.26,.06,.4,-.2],[-2.15,1.3,-.8,.4,.08,.2,-.35]])cristal('O',V(x,y-.1,z),V(x+a*l,y+l,z+b*l),r);cristal('O',V(-1.99,-.36,1.60),V(-1.96,-.17,1.62),.024,nucleo);brillo('O',-1.92,-.25,1.62,'#9a55ff',1.5,.05);
 // ---------- cadenas ----------
 const tiraN=(P,z,e)=>cadena('N',P.map(([u,v])=>W(u,v,'z',z)),e),tiraE=(P,x,e)=>cadena('E',P.map(([u,v])=>W(u,v,'x',x)),e),sube=(p,y=2.35)=>V(p.x-.05,y,p.z);
 {const a=W(100,0,'z',-2.75);cadena('N',[sube(a),a,W(115,60,'z',-2.75),W(132,120,'z',-2.75),W(143,185,'z',-2.75),W(158,258,'z',-2.75)],.15);
  tiraN([[70,-30],[117,35],[163,62],[213,81],[260,85],[307,75],[360,43],[393,0],[415,-45]],-3.1,.135);
  const b=W(275,20,'z',-4.0);cadena('N',[sube(b),b,W(288,95,'z',-4.0),W(301,176,'z',-4.0)],.125);const c=W(398,0,'z',-3.6);cadena('N',[sube(c),c,W(408,90,'z',-3.6),W(417,164,'z',-3.6)],.12);
  tiraE([[975,-45],[998,0],[1028,40],[1077,75],[1140,85],[1207,71],[1257,48],[1307,15],[1345,-30]],2.85,.135);
  const d=W(1168,0,'x',2.8);cadena('E',[sube(d),d,W(1148,90,'x',2.8),W(1135,150,'x',2.8),W(1120,232,'x',2.8)],.14);const e=W(1323,0,'x',2.8);cadena('E',[sube(e),e,W(1307,70,'x',2.8),W(1280,155,'x',2.8),W(1247,275,'x',2.8)],.15);
  cadena('E',[V(3.2,1.9,-3.4),V(3.1,1.35,-2.6),V(3.1,1.3,-1.9),V(3.2,1.9,-1.2)],.135);cadena('N',[V(1.2,1.95,-3.5),V(1.9,1.45,-3.45),V(2.5,1.95,-3.5)],.13);
  cadena('S',[V(-2.3,1.8,2.75),V(-1.2,1.15,2.7),V(.0,1.05,2.7),V(1.1,1.75,2.75)],.135);cuelga('S',V(1.9,2.1,2.7),1.7,.15);cuelga('S',V(-.6,2.1,2.8),1.5,.135);cadena('S',[V(1.9,1.7,2.7),V(2.4,1.25,2.6),V(3.1,1.8,2.5)],.13);
  cadena('O',[V(-2.3,1.8,-2.4),V(-2.25,1.15,-1.2),V(-2.25,1.1,-.2),V(-2.3,1.8,1.0)],.135);cuelga('O',V(-2.25,2.1,1.15),1.6,.15);cuelga('O',V(-2.2,2.1,-1.7),1.4,.135)}
 // soga de carne colgada junto al pilar
 raiz('N',[V(1.62,2.2,-3.9),...[[499,10],[505,45],[510,72],[504,98],[511,125],[509,145]].map(([u,v])=>W(u,v,'z',-3.9))],.035,.012,{fina:1});
 // ---------- lámpara ----------
 {const a=W(552,88,'y',1.02),b=W(770,116,'y',1.02);a.z=Math.max(a.z,-3.0);const m=a.clone().lerp(b,.5),l=a.distanceTo(b),s=h.mueble('E',{x:m.x,y:1.02,z:m.z,ry:Math.atan2(b.x-a.x,b.z-a.z),rz:0});
  const tr=(w0,w1,y0,y1,L0,L1)=>{const g=new THREE.BoxGeometry(1,1,1,1,1,4),p=g.attributes.position;for(let i=0;i<p.count;i++){const t=p.getY(i)>0;p.setXYZ(i,p.getX(i)*(t?w1:w0),t?y1:y0,p.getZ(i)*(t?L1:L0))}g.computeVertexNormals();return uv(g,'chapa',(x,y,z,u,v)=>[z/L0+.5,(y1>.13?.75:0)+(t=>t)(.95-Math.abs(x)*4.2)*(y1>.13?.25:1)])};
  s.put(tr(.36,.17,0,.12,l*1.06,l*.98),mat);s.put(tr(.17,.15,.12,.19,l*.94,l*.92),mat);s.put(uv(new THREE.BoxGeometry(.30,.01,l),'negro'),mat,{y:-.004,...S0});for(const e of[-1,1])s.put(new THREE.CylinderGeometry(.012,.012,l*.97,7).rotateX(PI/2),tubo,{x:e*.178,y:-.03,...S0});
  for(const e of[-1,1]){s.put(uv(new THREE.CylinderGeometry(.03,.03,.05,7).rotateX(PI/2),'hierro'),mat,{y:-.03,z:e*l*.485,...S0});const p=a.clone().lerp(b,.5+e*.33);p.y=1.2;cadena('E',[p,V(p.x,2.3,p.z)],.10)}
  for(const t of[.2,.5,.8]){const p=a.clone().lerp(b,t);brillo('E',p.x,.95,p.z,'#7a3598',1.45,.03)}}
 // ---------- raíces ----------
 const PN=(P,z)=>P.map(([u,v])=>W(u,v,'z',z)),PS=(P,r=.03)=>P.map(([u,v])=>suelo(u,v,r));
 // la grande de la izquierda: baja por la roca de los cristales y se abre en el charco
 raiz('N',[...PN([[44,150],[58,177],[86,215],[92,235],[79,256],[74,284],[86,310],[108,333]],-2.72),...PS([[128,372],[150,407],[170,428],[177,447],[166,466],[147,484],[149,506]],.05)],.056,.018,{k:7,nace:0});raiz('N',[...PN([[52,150],[66,190],[78,232],[92,262],[84,300],[98,330]],-2.68),...PS([[120,368],[135,405],[120,440],[132,470]],.05)],.036,.012,{nace:0});
 raiz('N',[...PN([[84,300],[80,340]],-2.7),...PS([[86,400],[104,420],[88,450],[77,470]],.03)],.04,.012);raiz('N',[...PS([[132,384],[180,416],[220,427],[285,431]],.03)],.04,.01);raiz('N',PS([[190,420],[225,432],[212,448],[210,462]],.02),.024,.008);raiz('N',PS([[125,350],[150,360],[156,385]],.1),.035,.012);
 raiz('N',PN([[112,152],[108,190],[122,232],[118,262]],-3.05),.035,.014,{nace:0,muere:1});
 // la de delante a la izquierda (sale de la pared O y corre por el piso)
 raiz('O',[enMuro(3,2.1,1.1,.02),enMuro(3,2.45,.6,.05),V(-2.2,.1,.35),V(-2.14,-.4,-.1),V(-2.1,-.72,-.42),suelo(120,640,.06),suelo(150,650,.05)],.085,.075,{k:7});
 raiz('piso',[suelo(28,560,-.10),suelo(58,592,.0),...PS([[95,622],[150,648],[188,668],[225,690],[269,672],[308,668],[346,694],[385,686],[435,674]],.045)],.085,.014,{k:7});raiz('piso',PS([[200,664],[240,664],[265,658],[300,640],[318,618],[345,606],[378,603]],.04),.05,.01);raiz('piso',PS([[225,655],[244,634],[246,615],[232,602],[240,592],[260,584]],.035),.04,.011);raiz('piso',PS([[150,655],[185,705],[206,728],[246,754],[262,790]],.04),.06,.018);
 raiz('O',PS([[60,520],[92,590],[125,592],[134,612]],.06),.035,.012);
 // la roja de la derecha
 raiz('E',[...[[1262,60],[1243,140],[1236,195],[1226,248],[1192,292]].map(([u,v])=>W(u,v,'x',3.2)),...[[1186,325],[1152,352]].map(([u,v])=>W(u,v,'x',2.98)),...PS([[1138,388],[1112,422],[1070,436],[1040,430]],.05)],.062,.014,{k:7,nace:1});
 raiz('E',PS([[1145,392],[1100,396],[1072,412],[1040,404],[1010,410]],.035),.04,.01);raiz('E',PS([[1130,405],[1150,425],[1147,448],[1165,462]],.035),.034,.01);raiz('E',[...[[1190,296],[1203,340],[1196,372]].map(([u,v])=>W(u,v,'x',2.9))],.032,.012,{muere:1});
 raiz('E',[[1243,262],[1262,285],[1284,292],[1300,312],[1294,352],[1300,372]].map(([u,v])=>W(u,v,'x',3.05)),.036,.012,{nace:1,muere:1});raiz('E',[[1132,270],[1112,300],[1118,330],[1100,366],[1088,380]].map(([u,v])=>W(u,v,'x',3.05)),.03,.01,{nace:1,muere:1});raiz('E',[[1175,40],[1180,95],[1206,120],[1236,142]].map(([u,v])=>W(u,v,'x',3.15)),.024,.03,{nace:1});
 raiz('piso',PS([[1050,500],[1078,510],[1100,528],[1136,530],[1165,553],[1205,552],[1216,582],[1241,602],[1236,628],[1195,632],[1140,634],[1112,628],[1075,618]],.035),.028,.012,{k:6});raiz('piso',PS([[1172,556],[1150,566],[1122,570],[1100,566]],.03),.03,.01);raiz('piso',PS([[1060,540],[1085,542],[1115,536],[1140,528]],.03),.012,.024);raiz('piso',PS([[1214,634],[1222,655],[1205,668]],.03),.022,.008);
 // pilar del fondo y túneles
 raiz('N',[[628,70],[622,120],[634,170],[646,205],[640,240],[655,268],[676,282]].map(([u,v])=>W(u,v,'z',-3.95)),.05,.022,{nace:0,muere:1});raiz('N',[[522,150],[518,190],[528,225],[533,255],[526,280]].map(([u,v])=>W(u,v,'z',-3.95)),.024,.012,{nace:0,muere:1});raiz('N',[V(2.6,1.6,-3.9),V(2.95,1.1,-3.55),V(2.85,.4,-3.3),V(3.0,-.2,-3.2),V(2.7,F+.05,-3.0),V(2.2,F+.03,-2.85)],.05,.012);
 raiz('N',PS([[330,325],[370,312],[420,306],[470,296],[520,290]],.03),.024,.012);raiz('N',PS([[300,345],[345,330],[390,322],[430,310]],.03),.03,.01);
 // S y O
 raiz('S',[V(1.2,1.7,3.0),V(1.05,1.0,2.85),V(1.25,.3,2.8),V(1.0,-.4,2.75),V(.85,F+.05,2.55),V(.4,F+.05,2.3),V(-.1,F+.03,2.4),V(-.5,F+.02,2.25)],.085,.014,{k:7});raiz('S',[V(1.0,-.4,2.75),V(1.2,F+.05,2.45),V(1.6,F+.04,2.35),V(1.95,F+.02,2.5)],.05,.01);raiz('S',[V(-1.3,1.6,3.0),V(-1.05,.8,2.9),V(-1.2,.0,2.85),V(-.95,-.6,2.7),V(-1.05,F+.04,2.4),V(-1.45,F+.03,2.2),V(-1.5,F+.02,1.85)],.06,.012);
 raiz('O',[enMuro(3,4.9,1.4,.03),enMuro(3,4.6,.8,.05),V(-2.25,.2,-1.15),V(-2.15,-.4,-1.0),V(-2.0,F+.06,-1.2),V(-1.75,F+.04,-1.55),V(-1.85,F+.03,-1.85)],.07,.014);raiz('O',[enMuro(3,.9,1.3,.03),enMuro(3,.7,.6,.05),enMuro(3,.95,0,.08),V(-2.1,-.6,2.35),V(-1.85,F+.05,2.2),V(-1.5,F+.03,2.35)],.055,.012);
 // raicillas que trepan por las paredes: caminan al azar pegadas al relieve y se parten
 const trepa=(n,u,y,r,l,d=0)=>{const L='NESO'[n],P=[],m=M[n][5];let a=az(-.5,.5);for(let i=0;i<=l;i++){P.push(enMuro(n,u,Math.max(F+.03,y),.012+r*.3));a=a*.6+az(-.75,.75);u=Math.min(m-.35,Math.max(.35,u+a*.17));y-=az(.09,.2);if(d<1&&i>1&&i%3==0)trepa(n,u,y,r*.6,l*.5|0,1);if(y<F)break}if(P.length>2)raiz(L,P,r,r*.3,{fina:1,k:5,paso:.12})};
 for(const[n,u,y,r,l]of[[3,.8,1.3,.034,12],[3,1.7,.9,.026,9],[3,2.9,1.5,.04,13],[3,4.1,1.2,.03,11],[3,4.35,1.4,.038,13],[3,6.4,1.0,.03,10],[2,.7,1.4,.036,12],[2,1.6,1.1,.028,10],[2,3.3,1.5,.034,13],[2,5.5,1.4,.036,13],[2,5.0,1.7,.022,7],[1,.5,1.3,.034,12],[1,1.4,1.5,.03,10],[1,6.3,1.3,.034,12],[0,.5,1.4,.034,12]])trepa(n,u,y,r,l);
 // ---------- ojos con tallo ----------
 const OJ=(L,b,u,v,z,r)=>{const p=typeof z=='object'?W(u,v,...z):W(u,v,'z',z);tallo(L,b,p,r,CP.clone().sub(p).add(V(1.4,-.5,0)))};
 OJ('N',W(90,262,'z',-2.72),125,253,-2.85,.062);{const b=suelo(230,360,.06);OJ('N',b,232,326,b.z,.046)}{const b=suelo(178,640,.03);OJ('piso',b,169,548,b.z,.066);const c=suelo(196,646,.03);OJ('piso',c,205,581,c.z,.042)}
 OJ('N',W(568,285,'z',-3.7).setY(F),565,208,-3.75,.045);OJ('E',W(722,285,'x',3.0).setY(F),720,232,['x',2.95],.045);OJ('N',W(395,290,'z',-4.2).setY(F),390,262,-4.15,.045);
 for(const[L,x,z,y,r]of[['S',.55,2.45,-.42,.06],['S',.72,2.5,-.6,.04],['S',-1.55,2.55,-.5,.055],['O',-2.05,.35,-.35,.055],['O',-2.0,-1.3,-.45,.05],['E',2.75,-2.3,-.45,.05]]){const p=V(x,y,z);tallo(L,V(x-.03,F,z+.02),p,r,V(-x,.7,-z))}
 // ---------- jaulas ----------
 // pajarera
 const jaula=(L,x,z,e,ry,rz)=>{const s=h.mueble(L,{x,y:F+.01,z,e,ry,rz}),n=12,g=(r,y,t=.011)=>s.put(uv(new THREE.TorusGeometry(r,t,4,18).rotateX(PI/2),'hierro'),mat,{y,...S0});g(.3,.02,.016);g(.3,.3);g(.3,.62,.015);
  for(let i=0;i<n;i++){const a=i/n*PI*2,c=Math.cos(a),k=Math.sin(a);s.put(uv(new THREE.CylinderGeometry(.0085,.0085,.62,4),'hierro'),mat,{x:c*.3,y:.31,z:k*.3,...S0});s.put(uv(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V(c*.3,.62,k*.3),V(c*.26,.86,k*.26),V(0,.92,0)),5,.0085,4),'hierro'),mat,S0)}
  s.put(uv(new THREE.CylinderGeometry(.3,.3,.012,16),'hierro'),mat,{y:.01,...S0});s.put(uv(new THREE.SphereGeometry(.03,7,5),'hierro'),mat,{y:.92,...S0});s.put(uv(new THREE.TorusGeometry(.045,.012,4,10),'hierro'),mat,{y:.98,...S0});h.sombra(x,z,.6*e,.6*e)};
 {const b=suelo(272,308);b.z=Math.max(b.z,-4.15);const q=W(272,300,'z',-3.95);jaula('N',q.x,-3.95,1.02,.2,-.09)}
 jaula('O',-2.42,-2.12,.85,.4,.07);
 // jaula de barrotes: caja de ancho a, alto b, fondo c
 const reja=(L,x,y,z,a,b,c,ry,rx,rz,n=5,t=.022)=>{const s=h.mueble(L,{x,y,z,ry,rx,rz}),B=(w,hh,d,X,Y,Q,g=t)=>s.put(uv(new THREE.BoxGeometry(w||g,hh||g,d||g),'hierro'),mat,{x:X,y:Y,z:Q,...(w==a||hh==b||d==c?{sombra:false}:S0)});
  for(const i of[-1,1])for(const j of[-1,1]){B(a,0,0,0,i*b/2,j*c/2,t*1.7);B(0,b,0,i*a/2,0,j*c/2,t*1.7);B(0,0,c,i*a/2,j*b/2,0,t*1.7)}
  for(let i=1;i<=n;i++){const f=i/(n+1)-.5;for(const j of[-1,1]){B(0,b,0,f*a,0,j*c/2,t*.8);B(0,b,0,j*a/2,0,f*c,t*.8);B(0,0,c,f*a,j*b/2,0,t*.8)}}for(const j of[-1,1]){B(a,0,0,0,.02,j*c/2,t);B(0,0,c,j*a/2,.02,0,t)}for(const f of[-.17,.17])B(a,0,0,0,b/2,f*c,t)};
 {const m=suelo(1232,488);reja('E',m.x+.02,F+.30,m.z-.02,.5,.54,.5,.42,0,-.10,4);h.sombra(m.x+.12,m.z,.75,.75)}
 {const p=W(452,247,'z',-4.05);reja('N',p.x,p.y+.0,-4.05,.46,.44,.3,-.05,.05,-.2,4,.02);h.sombra(p.x,-4.05,.5,.3)}
 reja('S',-.35,F+.26,2.72,.5,.5,.42,.3,0,.0,4,.02);h.sombra(-.35,2.72,.6,.5);
 // ---------- esqueletos, cráneos y huesos ----------
 {const c=suelo(183,378),r=suelo(236,388);craneo('N',c.x,F+.11,c.z,1.0,1.05,-.5,.35);const a=Math.atan2(-(r.z-c.z),r.x-c.x);costillas('N',r.x,F+.02,r.z,a,1.35,6);
  const H=(u,v,u2,v2,k=.015)=>{const p=suelo(u,v,.03),q=suelo(u2,v2,.03);hueso('N',(p.x+q.x)/2,F+.03,(p.z+q.z)/2,p.distanceTo(q),Math.atan2(-(q.z-p.z),q.x-p.x),k)};H(193,385,206,412);H(207,414,266,410);H(270,366,322,374,.013);H(268,402,322,394,.013);H(262,372,284,388,.02);h.sombra(r.x,r.z,.7,.5)}
 {const p=suelo(684,275);p.x=Math.min(p.x,2.75);p.z=Math.max(p.z,-3.15);craneo('N',p.x,F+.24,p.z,-.6,1.0,.1);costillas('N',p.x,F+.02,p.z+.1,.6,1.1,5);hueso('N',p.x-.25,F+.03,p.z+.25,.32,.5);hueso('N',p.x+.2,F+.03,p.z+.3,.3,-.6)}
 const S2=(L,u,v,ry,e=1,rx=0,rz=0)=>{const p=suelo(u,v);craneo(L,p.x,F+.16*e,p.z,ry,e,rx,rz);};
 S2('piso',1135,458,-1.15,1,0,.06);S2('piso',1168,533,-.95,1,-.1,-.1);S2('E',1052,384,-.9,1.05,.1);{const p=suelo(1206,545),a=suelo(1168,533);p.add(a.sub(p).setLength(-.13));costillas('piso',p.x,F+.01,p.z,-.4,1.0,6);h.sombra(p.x,p.z,.4,.3)}
 const HP=(u,v,u2,v2,k=.014)=>{const p=suelo(u,v,.03),q=suelo(u2,v2,.03);hueso('piso',(p.x+q.x)/2,F+.028,(p.z+q.z)/2,p.distanceTo(q),Math.atan2(-(q.z-p.z),q.x-p.x),k)};
 HP(95,497,158,466,.016);HP(92,484,150,472,.016);HP(286,616,316,602);HP(1183,585,1200,612);HP(1172,612,1180,658,.017);HP(1125,672,1158,664,.017);
 craneo('S',.0,F+.16,2.35,PI-.2,1,.05);craneo('S',-1.95,F+.16,2.45,PI-.9,1);costillas('S',1.45,F+.02,2.45,.3,1.25,6);craneo('S',1.1,F+.16,2.4,PI+.3,1,.2,.5);hueso('piso',-.35,F+.028,2.15,.3,.7);hueso('piso',1.75,F+.028,2.05,.32,-.5);hueso('piso',.75,F+.028,2.2,.26,1.9);craneo('O',-2.05,F+.16,.75,PI/2,1);hueso('piso',-1.85,F+.028,1.25,.3,1.2);hueso('piso',2.2,F+.028,-1.9,.3,.4);hueso('piso',-.2,F+.028,-2.6,.28,-.4);craneo('N',.62,F+.16,-3.2,.15,.95,.0,.15);
 // neblina de los túneles
 for(const[L,x,y,z,c,t]of[['O',-2.7,-.45,-2.2,'#17141c',1.5],['N',.6,-.35,-4.0,'#1a181f',2.4],['N',1.3,-.5,-3.9,'#17151b',2.0],['E',3.1,-.4,-1.4,'#241014',2.4],['E',3.2,-.45,-.5,'#260e11',1.9],['S',-.7,-.5,2.7,'#17141c',1.5]])brillo(L,x,y,z,c,t,.1);
 // ---------- el Ocho ----------
 h.jefe('oc_jefe',2.42,-.72,2.35);
 }};
