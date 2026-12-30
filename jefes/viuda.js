// ============ LA VIUDA ============
// Vestido y velo se deforman en el shader (arrastre, giro, viento); lo rígido es una sola malla con huesos y un atlas pintado.
{
const V=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],D=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],U=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]};
const PI=Math.PI,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),su=x=>{x=cl(x);return x*x*(3-2*x)},esc=(a,b,x)=>su((x-a)/(b-a)),mz=(a,b,k)=>a+(b-a)*k,m3=(a,b,k)=>[mz(a[0],b[0],k),mz(a[1],b[1],k),mz(a[2],b[2],k)];
const interp=(T,x)=>{let i=1;while(i<T.length-1&&(T[1][0]>T[0][0]?x>T[i][0]:x<T[i][0]))i++;const a=T[i-1],b=T[i],k=cl((x-a[0])/(b[0]-a[0]));return a.slice(1).map((v,j)=>mz(v,b[j+1],k))};
const voltea=t=>{t.p=[t.p[0],t.p[2],t.p[1]];t.u=[t.u[0],t.u[2],t.u[1]];if(t.w)t.w=[t.w[0],t.w[2],t.w[1]];return t};
// polígono en abanico que mira en dirección contraria a "de"
const poli=(L,ps,us,de)=>{for(let i=1;i<ps.length-1;i++){const k=[0,i,i+1],p=k.map(j=>ps[j]),n=X(V(p[1],p[0]),V(p[2],p[0]));if(Math.hypot(...n)<1e-10)continue;const c=[0,1,2].map(q=>(p[0][q]+p[1][q]+p[2][q])/3),t={p,u:k.map(j=>us[j]||us[0]),w:k.map(j=>ps[j].w)};if(D(n,V(c,de))<0)voltea(t);L.push(t)}};
// tubo por estaciones [x,y,z,ancho,grueso]
const tubo=(L,es,n,arriba,uv,gira=.5)=>{const R=es.map((s,i)=>{const a=es[Math.max(0,i-1)],b=es[Math.min(es.length-1,i+1)],t=U(V(b,a)),A=U(X(arriba,t)),B=U(X(t,A));return Array.from({length:n},(_,k)=>{const w=(k+gira)/n*2*PI,q=n==4?1.3:1,c=Math.cos(w)*s[3]*q,d=Math.sin(w)*s[4]*q;return[0,1,2].map(j=>s[j]+A[j]*c+B[j]*d)})}),m=es.length-1;
 for(let i=0;i<m;i++){const ce=[0,1,2].map(j=>(es[i][j]+es[i+1][j])/2);for(let k=0;k<n;k++){const j=(k+1)%n;poli(L,[R[i][k],R[i][j],R[i+1][j],R[i+1][k]],[uv(k/n,i/m),uv((k+1)/n,i/m),uv((k+1)/n,(i+1)/m),uv(k/n,(i+1)/m)],ce)}}
 poli(L,R[0],[uv(.5,.02)],es[1]);poli(L,R[m],[uv(.5,.98)],es[m-1])};
// anillos elípticos alrededor de y: [y,rx,rzFrente,rzAtrás,z0]
const loft=(L,an,n,uv,yf)=>{const p=(r,i)=>{const a=i/n*2*PI,s=Math.sin(a),c=Math.cos(a);return[s*r[1],r[0]+(yf?yf(a,r):0),c*(c>0?r[2]:r[3])+(r[4]||0)]};for(let r=0;r<an.length-1;r++)for(let i=0;i<n;i++)poli(L,[p(an[r],i),p(an[r],i+1),p(an[r+1],i+1),p(an[r+1],i)],[uv(i/n,r/(an.length-1)),uv((i+1)/n,r/(an.length-1)),uv((i+1)/n,(r+1)/(an.length-1)),uv(i/n,(r+1)/(an.length-1))],[0,(an[r][0]+an[r+1][0])/2,((an[r][4]||0)+(an[r+1][4]||0))/2])};
const mueve=(L,f)=>L.map(t=>({p:t.p.map(f),u:t.u}));
// lleva un punto y un giro de mano a donde mira la cara
const alo=(E,p)=>{const a=E.my||0,c=Math.cos(a),s=Math.sin(a),z=p[2]-.03;return[p[0]*c+z*s,p[1]-(E.mp||0)*z,.03+z*c-p[0]*s]},gir=(E,q)=>[q[0],q[1]+(E.my||0),q[2]];
let K; // piezas vivas del cuerpo

JEFES.viuda={sinPiernas:true,medidas:{cintura:1.12,torso:.44,hombro:.158,cuello:.1,brazo:.31,ante:.3,cadera:.08},ruta:{x:1.24,z:1.88},paso:.52,pausa:5,cadaOcio:13,voz:{f:205,ty:'sine',v:.035},tiro:{inclina:.95,puente:.95,codoAgarre:[1,.65,-.25]},
cuerpo(h,R){const T=h.THREE,az=h.azar,N=256;
 // =============== PINTURA ===============
 const pinta=(w,a,f)=>h.px(w,a,g=>{const I=g.createImageData(w,a),d=I.data;for(let y=0;y<a;y++)for(let x=0;x<w;x++){const c=f(x,y),i=(y*w+x)*4;d[i]=cl(c[0],0,255);d[i+1]=cl(c[1],0,255);d[i+2]=cl(c[2],0,255);d[i+3]=c[3]==null?255:c[3]*255}g.putImageData(I,0,0)});
 const q_=Array.from({length:4096},()=>az(-1,1)),ru=(x,y,s,k=0)=>q_[(((x/s)|0)*17+((y/s)|0)*71+k)&4095],mas=(c,v)=>c.map(q=>q+v);
 const PIEL=[226,217,204],SOM=[104,82,104],NEG=[14,8,16];
 const FX0=-.088,FXW=.176,FY1=.222,FYH=.282,FW=88,FH=140;
 const cara=(i,j)=>{const x=FX0+(i+.5)/FW*FXW,y=FY1-(j+.5)/FH*FYH,ax=Math.abs(x);let c=mas(PIEL,ru(i,j,3)*6+ru(i,j,1,9)*4),k=0;
  k=Math.max(k,.75*esc(1,0,Math.hypot((ax-.053)/.02,(y-.03)/.036)));                 // mejilla hundida
  k=Math.max(k,.55*esc(.058,.08,ax));if(y>.165)k=Math.max(k,.5*esc(.165,.2,y));if(y<-.03)k=Math.max(k,.35*esc(-.03,-.055,y));
  k=Math.max(k,.5*esc(.004,0,Math.abs(ax-.0125-(.05-y)*.12))*(y<.052&&y>.02));       // surco de la boca
  if(ax<.012&&y>.04&&y<.052)k=Math.max(k,ax>.003&&ax<.009?.95:.4);                  // nariz por debajo
  c=m3(c,SOM,k);
  const o=Math.hypot((ax-.0345)/.0245,(y-.104)/.021);if(o<1.3)c=m3(c,[62,38,58],esc(1.3,.98,o));if(o<1)c=m3(c,NEG,esc(1,.72,o));
  if(Math.abs(y-(.133+(ax-.03)*-.32-(ax<.024?(.024-ax)*.25:0)))<.0024&&ax>.012&&ax<.06)c=m3(c,[52,40,52],.85); // cejas finas y tristes
  const la=.0075*(1-(ax/.031)**2);if(ax<.031&&y>.012-la*.95&&y<.012+la*.85+(ax<.008?-.001:0))c=[116+ru(i,j,2)*8,38,54];if(ax<.034&&Math.abs(y-.012)<.0011)c=NEG;
  for(const[lx,a,b]of[[.031,.09,-.022],[.041,.088,.03]])if(y<a&&y>b&&Math.abs(ax-lx-Math.sin(y*90+(x>0?1:0))*.0013)<.0017*(1-.5*(a-y)/(a-b)))c=m3(c,[26,12,28],.86);          // lágrimas negras
  if(x>.012&&y>.14&&Math.abs(x-.026-Math.sin(y*210)*.004)<.0011)c=m3(c,SOM,.8);     // grieta de porcelana
  return c};
 const LISO={negro:[14,9,17],perla:[236,226,208],oro:[196,156,84],plata:[158,150,172],rosaC:[214,52,66],rosaM:[168,30,48],rosaO:[104,16,34],hoja:[66,92,54],marfil:[240,228,204],lacre:[34,26,40],vino:[92,30,46],azul:[86,74,112]},LK=Object.keys(LISO);
 const tex=pinta(N,N,(x,y)=>{
  if(x<FW&&y<FH)return cara(x,y);
  if(y>=240){const c=LISO[LK[x>>4]];return c?mas(c,ru(x,y,2)*9*(c[0]>30?1:.3)):NEG}
  if(x>=96&&x<176&&y<96){const u=(x-96)/80,q=x-96;let c=[38,32,47];const pl=q%10;c=mas(c,pl<2?20:pl>7?-14:0);const dx=(q+((y/14|0)%2?5:0))%10-5,dy=y%14-7;if(Math.abs(dx)*1.4+Math.abs(dy)<4.2)c=mas(c,13);if(Math.min(u,1-u)<.03)c=[118,104,136];return mas(c,ru(x,y,1)*6-(y>80?14:0))} // corpiño: ballenas y damasco
  if(x>=180&&x<244&&y<96){const p=(x-180)%8;return mas([40,34,50],(p<2?20:p>5?-14:0)+ru(x,y,2)*8+(y<8||y>88?22:0))}   // manga
  if(x>=96&&x<128&&y>=100&&y<164){const v=(y-100)/63,e=Math.min(v,1-v);return m3(mas([222,212,196],ru(x,y,2)*9),SOM,(e<.07?.6:e<.15?.3:0)+((x&15)>12?.2:0))}                          // hueso
  if(x>=132&&x<196&&y>=100&&y<164){const s=ru(x,0,2,5)*26+ru(x,y,1)*7;return mas([98,88,106],s+((x-132)%9<2?-34:0))}  // pelo cano
  if(x>=200&&x<232&&y>=100&&y<132){const a=(x-216)/15,b=(y-116)/15;if(Math.hypot(a/.62,(b+.28)/.42)<1&&b<.1||Math.hypot(a/.75,(b-.75)/.5)<1||Math.abs(a)<.18&&b<.4&&b>0)return[238,226,204];return[112,58,72]} // camafeo
  return NEG});
 const zona=(x,y,w,a)=>(u,v)=>[(x+.5+cl(u)*(w-1))/N,1-(y+.5+cl(v)*(a-1))/N],liso=k=>{const p=[((LK.indexOf(k)<<4)+8)/N,1-248/N];return()=>p};
 const ZT=zona(96,0,80,96),ZM=zona(180,0,64,96),ZH=zona(96,100,32,64),ZP=zona(132,100,64,64),ZCA=zona(200,100,32,32),uCara=p=>[(cl((p[0]-FX0)/FXW*FW,.5,FW-.5))/N,1-cl((FY1-p[1])/FYH*FH,.5,FH-.5)/N],NE=liso('negro');

 // =============== MATERIALES: borde morado y deformación ===============
 const un=K={uT:{value:0},uLa:{value:new T.Vector2()},uLv:{value:new T.Vector2()},uTw:{value:0},uFl:{value:-1.1},uIn:{value:0},uHm:{value:new T.Matrix4()},uGr:{value:0},uDo:{value:0},uV:{value:0}};
 const FALDA=`float h_=clamp(-position.y/1.1,0.,1.),a_=atan(position.x,position.z),c_=cos(uTw*h_*h_),s_=sin(uTw*h_*h_);vec3 transformed=position;transformed.xz=mat2(c_,-s_,s_,c_)*transformed.xz;
 float o_=sin(a_*5.+uT*1.25+h_*3.)*.5+sin(a_*3.-uT*.85+h_*5.);transformed.xz*=1.+h_*h_*(o_*(.018+uV*.045)+uIn*.22*(1.+.4*sin(a_*4.+uT*5.)));transformed.xz+=uLa*h_*h_;transformed.y+=uIn*.05*h_*h_*(1.+sin(a_*6.+uT*4.));
 if(transformed.y<uFl){float q_f=uFl-transformed.y;transformed.xz*=1.+q_f*.42;transformed.y=uFl+min(.12,q_f*.3)*(.5+.5*sin(a_*12.+position.y*26.));}`;
 const VELO=`vec3 transformed=mix(position,(uHm*vec4(position,1.)).xyz,aW.x);float f_=aW.y,a_=atan(position.x,position.z);vec2 d_=normalize(position.xz+vec2(1e-4));
 transformed.xz+=uLv*f_*f_+d_*(sin(uT*1.6+position.y*8.+a_*3.)*.011*f_*(1.+uV*2.)+uIn*f_*(.2+.07*sin(uT*6.+a_*5.+position.y*9.)));transformed.y+=uIn*f_*f_*(.24+.06*sin(uT*5.+a_*3.));if(position.z>0.)transformed.z+=uGr*f_*.34;
 {float g_=-uDo*smoothstep(.24,-.02,position.y)*smoothstep(.06,-.05,position.z),k_=cos(g_),n_=sin(g_);transformed.yz=vec2(transformed.y*k_-transformed.z*n_,transformed.y*n_+transformed.z*k_);}// doblada, la cola del velo cae sobre la falda en vez de quedar tiesa en el aire
`;
 const PU='uniform float uT,uTw,uFl,uIn,uGr,uDo,uV;uniform vec2 uLa,uLv;uniform mat4 uHm;\n';
 const viste=(m,de,rim,tram)=>{m.onBeforeCompile=s=>{if(de){Object.assign(s.uniforms,un);s.vertexShader=PU+(de==VELO?'attribute vec2 aW;\n':'')+s.vertexShader.replace('#include <begin_vertex>',de)}
   if(tram)s.fragmentShader=s.fragmentShader.replace('#include <alphatest_fragment>','{vec2 t_=mod(floor(gl_FragCoord.xy),4.);float t1=mod(t_.x+t_.y*2.,4.)*4.+mod(floor(t_.x*.5)+t_.y*3.,4.);if(diffuseColor.a<(t1+.5)/16.)discard;diffuseColor.a=1.;}');
   if(rim)s.fragmentShader=s.fragmentShader.replace('#include <output_fragment>',`outgoingLight+=vec3(${rim})*pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),2.2);\n#include <output_fragment>`)};return m};
 const std=o=>new T.MeshStandardMaterial({roughness:.8,metalness:0,flatShading:true,envMapIntensity:.45,...o});
 const MR=viste(std({map:tex}),'','.10,.06,.15'),LI=(d)=>viste(new T.MeshBasicMaterial({color:'#060308',side:T.BackSide,fog:false}),d);

 // =============== MALLAS ===============
 // lista de [hueso,triángulos] → una malla con huesos (y su contorno)
 const hu=[],inv=[],PZ=[],EZ=[],hueso=(o,x=0,y=0,z=0)=>{hu.push(o);inv.push(new T.Matrix4().makeTranslation(x,y,z));return hu.length-1};
 const ix=new Map(),id=o=>{if(!ix.has(o))ix.set(o,hueso(o));return ix.get(o)},pieza=(o,L,en=PZ)=>en.push([id(o),L]);
 const piel=(PZ,mat,linea)=>{const P=[],Nn=[],W=[],I=[],Q=[],PE=[];for(const[b,L]of PZ){const M={},ky=p=>p.map(v=>Math.round(v*4e3)).join(),ns=L.map(t=>U(X(V(t.p[1],t.p[0]),V(t.p[2],t.p[0]))));L.forEach((t,i)=>t.p.forEach(p=>{const k=M[ky(p)]||(M[ky(p)]=[]);if(!k.some(n=>D(n,ns[i])>.96))k.push(ns[i])}));
   L.forEach((t,i)=>t.p.forEach((p,j)=>{P.push(p[0],p[1],p[2]);Nn.push(...ns[i]);W.push(...t.u[j]);const w=t.w&&t.w[j];if(w){I.push(w[0],w[1],w[3]||0,0);const c=w[4]||0;Q.push((1-w[2])*(1-c),w[2]*(1-c),c,0)}else{I.push(b,0,0,0);Q.push(1,0,0,0)}const n=U(M[ky(p)].reduce((a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],[0,0,0]));PE.push(p[0]+n[0]*linea,p[1]+n[1]*linea,p[2]+n[2]*linea)}))}
  const hz=(pos,m)=>{const g=new T.BufferGeometry(),A=(k,d,n)=>g.setAttribute(k,new T.Float32BufferAttribute(d,n));A('position',pos,3);A('normal',Nn,3);A('uv',W,2);A('skinWeight',Q,4);g.setAttribute('skinIndex',new T.Uint16BufferAttribute(I,4));const o=new T.SkinnedMesh(g,m);o.frustumCulled=false;o.bind(sk,new T.Matrix4());R.raiz.add(o);return o};const a=hz(P,mat);a.castShadow=a.receiveShadow=true;if(linea)hz(PE,LI(''));return a};
 const geo=L=>{const P=[],W=[];for(const t of L)t.p.forEach((p,i)=>{P.push(p[0],p[1],p[2]);W.push(...t.u[i])});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(W,2));g.computeVertexNormals();return g};
 // contorno propio (el de h.fija comparte material entre jefes)
 const linea=(p,L,w)=>{const M={},ky=p=>p.map(v=>Math.round(v*4e3)).join(),P=[];for(const t of L){const n=U(X(V(t.p[1],t.p[0]),V(t.p[2],t.p[0])));for(const q of t.p){const k=M[ky(q)]||(M[ky(q)]=[]);if(!k.some(o=>D(o,n)>.96))k.push(n)}}for(const t of L)for(const q of t.p){const n=U(M[ky(q)].reduce((a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],[0,0,0]));P.push(q[0]+n[0]*w,q[1]+n[1]*w,q[2]+n[2]*w)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));p.add(new T.Mesh(g,LI('')))};
 // rosa: tres copas lobuladas; lleva +y a la dirección d
 const rosa=(p,r,d,hojas=1)=>{const L=[],C=[['rosaO','rosaM',1,0,0],['rosaM','rosaC',.74,.26,.6],['rosaM','rosaC',.44,.5,1.1]];for(const[b,t,k,y,g]of C){const n=8,f=(i,q,yy)=>{const a=i/n*2*PI+g,l=q*r*k*(i%2?.86:1.08);return[Math.sin(a)*l,(y+yy)*r,Math.cos(a)*l]};for(let i=0;i<n;i++){const ce=[0,(y+.2)*r,0];poli(L,[f(i,.5,-.15),f(i+1,.5,-.15),f(i+1,1,.38),f(i,1,.38)],[liso(b)()],ce);poli(L,[f(i,1,.38),f(i+1,1,.38),f(i+1,.55,.3),f(i,.55,.3)],[liso(i%2?t:b)()],[0,-9,0]);poli(L,[f(i,.55,.3),f(i+1,.55,.3),[0,(y+.34)*r,0]],[liso('rosaO')()],[0,-9,0])}}
  if(hojas)for(const a of[.5,2.6,4.6]){const s=Math.sin(a)*r,c=Math.cos(a)*r;tubo(L,[[s*.6,-.02*r,c*.6,.12*r,.07*r],[s*1.25,.02*r,c*1.25,.4*r,.07*r],[s*1.85,.0,c*1.85,.05*r,.03*r]],4,[0,1,0],liso('hoja'))}
  const y=U(d),x=U(X(Math.abs(y[1])>.9?[0,0,1]:[0,1,0],y)),z=X(x,y);return mueve(L,q=>[0,1,2].map(i=>p[i]+x[i]*q[0]+y[i]*q[1]+z[i]*q[2]))};

 // =============== CARA: máscara demacrada con mandíbula y comisuras que se mueven ===============
 const E=1.17,bCab=id(R.cabeza),bMan=hueso(R.mandibula,0,-.035,-.02),com=[-1,1].map(s=>h.g(R.cabeza,s*.03*E,.012*E,.1*E)),bCom=com.map((g,i)=>hueso(g,(i?-1:1)*.03*E,-.012*E,-.1*E));
 {const L=[],AN=[[.212,.045],[.195,.062],[.17,.073],[.14,.076],[.11,.079],[.085,.0785],[.06,.072],[.03,.063],[0,.055],[-.025,.044],[-.042,.031],[-.054,.016]],FR=[[.212,.062],[.195,.082],[.17,.1],[.14,.108],[.11,.108],[.06,.106],[.02,.106],[-.02,.103],[-.042,.1],[-.054,.088]],ga=(x,y,a,b)=>Math.exp(-x*x/a/a-y*y/b/b);
 const fz=(x,y)=>{const ax=Math.abs(x);let z=0;z+=.005*ga(ax-.03,y-.13,.024,.009);z-=.021*ga(ax-.0345,y-.104,.017,.0145);z+=.008*ga(ax-.057,y-.077,.014,.012);z-=.015*ga(ax-.05,y-.03,.014,.024);z-=.006*ga(ax-.07,y-.14,.012,.022);
  if(y<.128&&y>.036)z+=(.006+.021*esc(.125,.056,y))*esc(.036,.05,y)*Math.exp(-((ax/(.0075+.004*esc(.09,.055,y)))**2));z+=.005*ga(ax,y-.012,.024,.012);z+=.009*ga(ax,y+.036,.017,.012);return z};
 const CO=[-1,-.84,-.68,-.54,-.42,-.3,-.19,-.09,0,.09,.19,.3,.42,.54,.68,.84,1],FI=[.212,.195,.17,.148,.133,.121,.111,.102,.093,.083,.072,.061,.051,.042,.031,.021,.012,.012,.003,-.008,-.022,-.034,-.045,-.054];
 const pt=(s,j)=>{const y=FI[j],w=interp(AN,y)[0],x=s*w*(1-.06*(1-Math.abs(s))),z=interp(FR,y)[0]*(1-.62*Math.pow(Math.abs(s),2.5))+fz(x,y),ax=Math.abs(x),jw=j<17?0:mz(1-esc(.021,.036,ax),1,cl((.012-y)/.022)),q=[x*E,y*E,z*E],c=.95*ga(ax-.03,y-.012,.011,.012);q.w=[bCab,bMan,jw,bCom[x>0?1:0],c];q.o=[x,y];return q};
 for(let j=0;j<FI.length-1;j++){if(j==16)continue;for(let i=0;i<CO.length-1;i++){const p=[pt(CO[i],j),pt(CO[i+1],j),pt(CO[i+1],j+1),pt(CO[i],j+1)];poli(L,p,p.map(q=>uCara(q.o)),[0,.08,-.25])}}
 pieza(R.cabeza,L);
 // por dentro de la boca, dientes largos
 const B=[];poli(B,[[-.055,.06,.075],[.055,.06,.075],[.05,-.045,.072],[-.05,-.045,.072]],[NE()],[0,0,-1]);
 const di=(y0,y1,z,n)=>{const Q=[];for(let i=0;i<n;i++){const f=k=>{const x=(k/n-.5)*.052;return[x,z-x*x*9]},[a,za]=f(i+.08),[b,zb]=f(i+.92);poli(Q,[[a,y0,za],[b,y0,zb],[b-.0008,y1,zb],[a+.0008,y1,za]],[ZH(.1,.02),ZH(.3,.02),ZH(.3,.5),ZH(.1,.5)],[0,y0,-1])}return Q};
 pieza(R.cabeza,[...B,...di(.027,.0135,.115,7)]);pieza(R.mandibula,mueve(di(-.004,.0115,.112,6),p=>[p[0],p[1]-.035,p[2]-.02]));
 // cráneo de atrás y pelo cano partido al medio
 const C=[];const n=10,m=7,e=(i,j)=>{const a=i/n*2*PI,b=j/m*PI*.86,s=Math.sin(b);return[Math.sin(a)*s*.093,.143+Math.cos(b)*.112,Math.min(Math.cos(a)*s*.118-.012,.052)]};for(let j=0;j<m;j++)for(let i=0;i<n;i++)poli(C,[e(i,j),e(i+1,j),e(i+1,j+1),e(i,j+1)],[ZP(i/n,j/m),ZP((i+1)/n,j/m),ZP((i+1)/n,(j+1)/m),ZP(i/n,(j+1)/m)],[0,.14,-.02]);
 for(const s of[-1,1])tubo(C,[[s*.003,.252,.062,.02,.014],[s*.03,.238,.092,.024,.015],[s*.062,.205,.093,.024,.015],[s*.087,.16,.066,.022,.014],[s*.095,.115,.03,.02,.013],[s*.085,.075,-.01,.012,.01]],6,[0,0,1],(u,v)=>ZP(u,v));
 // un mechón suelto
 tubo(C,[[.082,.17,.082,.006,.004],[.088,.1,.078,.005,.004],[.079,.03,.076,.004,.003],[.086,-.03,.072,.001,.001]],4,[0,0,1],ZP);
 for(const[x,y,z,r,d]of[[0,.272,.075,.034,[0,.8,.7]],[-.066,.252,.066,.03,[-.6,.8,.6]],[.066,.252,.066,.03,[.6,.8,.6]]])C.push(...rosa([x,y,z],r,d));
 pieza(R.cabeza,C)}
 // =============== CUELLO, CORPIÑO ===============
 {const L=[];loft(L,[[.03,.036,.036,.036,.004],[-.06,.04,.04,.04]],8,ZH);loft(L,[[.018,.047,.046,.044],[-.005,.044,.043,.042],[-.05,.05,.05,.05]],10,ZM);
 // camafeo en la garganta
 const c=[0,-.022,.054],f=(k,r,z)=>[Math.sin(k/10*2*PI)*r*.82+c[0],Math.cos(k/10*2*PI)*r+c[1],c[2]+z];for(let i=0;i<10;i++){poli(L,[f(i,.027,0),f(i+1,.027,0),f(i+1,.021,.009),f(i,.021,.009)],[liso(i%2?'oro':'marfil')()],c);poli(L,[f(i,.021,.009),f(i+1,.021,.009),[c[0],c[1],c[2]+.011]],[i,i+1].map(k=>ZCA(.5+Math.sin(k/10*2*PI)*.48,.5-Math.cos(k/10*2*PI)*.48)).concat([ZCA(.5,.5)]),c)}
 pieza(R.cuello,L)}
 {const L=[],uT=(u,v)=>ZT((u+.5)%1||0,v),C=[[.485,.05,.046,.05],[.452,.1,.06,.066,-.004],[.415,.148,.074,.08,-.006],[.34,.137,.094,.092],[.255,.124,.106,.086],[.17,.108,.09,.08],[.085,.09,.074,.07],[.005,.082,.066,.064]];loft(L,C,12,(u,v)=>ZT(u*2%1.0001,v));
 // peto en punta
 loft(L,[[.03,.088,.074,.07],[-.03,.108,.092,.094],[-.075,.136,.112,.128]],16,(u,v)=>ZT(u*3%1.0001,.6+v*.4),(a,r)=>r[0]<-.05?-.075*Math.pow(Math.max(0,Math.cos(a)),6)-.012*Math.cos(a*8):0);
 // cinta de la cintura, botones de perla, canesú
 for(let i=0;i<9;i++){const y=.43-i*.048,z=interp(C.map(r=>[r[0],r[2]+(r[4]||0)]),y)[0];tubo(L,[[0,y,z-.002,.009,.009],[0,y,z+.008,.0055,.0055]],6,[0,1,0],liso('perla'))}
 for(const s of[-1,1])tubo(L,[[s*.118,.405,.052,.005,.004],[s*.085,.35,.092,.006,.004],[s*.04,.305,.107,.006,.004],[0,.288,.112,.005,.004]],4,[0,0,1],liso('azul'));
 L.push(...rosa([-.078,.352,.096],.036,[-.25,.25,1]));tubo(L,[[-.076,.33,.1,.003,.003],[-.066,.27,.115,.003,.003],[-.07,.235,.11,.002,.002]],4,[0,0,1],liso('hoja'));
 pieza(R.torso,L)}
 // =============== MANGAS Y MANOS DE HUESO ===============
 R.brazos.forEach((b,s)=>{const e=b.e,a=R.M.brazo,t=R.M.ante,L=[],Q=[];
  tubo(L,[[0,.035,0,.03,.03],[0,.015,0,.056,.054],[0,-.05,0,.062,.06],[0,-.1,0,.047,.046],[0,-.118,0,.039,.038],[0,-.2,0,.037,.036],[0,-a,0,.034,.034]],7,[0,0,1],ZM);pieza(b.hombro,L);
  tubo(Q,[[0,.02,0,.03,.03],[0,-.06,0,.035,.034],[0,-t*.6,0,.028,.026],[0,-t+.045,0,.026,.022],[0,-t+.02,0,.03,.026]],7,[0,0,1],ZM);tubo(Q,[[0,-t+.05,0,.031,.027],[0,-t+.036,0,.031,.027]],8,[0,0,1],liso('azul'));tubo(Q,[[0,-t+.03,0,.014,.012],[0,-t-.012,0,.016,.012]],6,[0,0,1],ZH);pieza(b.codo,Q);
  const M=[];tubo(M,[[0,0,-.02,.017,.012],[0,.002,.012,.027,.012],[0,.002,.045,.031,.0105],[0,0,.07,.036,.0095]],6,[0,1,0],ZH);for(let i=0;i<4;i++){const x=(i-1.5)*.022;tubo(M,[[x*.6,.009,.01,.0052,.0045],[x*.98,.0085,.066,.0062,.0062],[x*1.04,.001,.086,.0085,.0085]],4,[0,1,0],ZH)}tubo(M,[[-e*.02,-.002,.005,.009,.008],[-e*.037,-.003,.026,.0095,.009]],5,[0,1,0],ZH);pieza(b.muneca,M);
  b.dedos.forEach((f,i)=>{const p=i==4,la=p?.034:.04,A=[],B=[],lb=[.036,.046,.042,.036,.032][e>0?i:i<4?3-i:4];tubo(A,[[0,0,.001,.0086,.0084],[0,.002,la*.5,.0058,.0056],[0,0,la,.0086,.008]],4,[0,1,0],ZH);tubo(B,[[0,0,0,.0078,.0076],[0,.001,lb*.35,.0054,.0052],[0,0,lb*.58,.007,.0068],[0,-.001,lb*.85,.005,.0046]],4,[0,1,0],ZH);tubo(B,[[0,.001,lb*.8,.0052,.0044],[0,-.002,lb+.016,.0012,.0012]],4,[0,1,0],liso('vino'));pieza(f.a,A);pieza(f.b,B)});
  // puño de encaje
  const n=12,P=(i,k)=>{const w=i/n*2*PI,r=k?.062+(i%2)*.012:.028;return[Math.sin(w)*r,-t+.034-(k?.062:0),Math.cos(w)*r*.9]},Z=[];for(let i=0;i<n;i++)poli(Z,[P(i,0),P(i+1,0),P(i+1,1),P(i,1)],[[i/3,1],[(i+1)/3,1],[(i+1)/3,.34],[i/3,.34]],[0,-t,0]);pieza(b.codo,Z,EZ)});
 {const Z=[],n=16,P=(i,k)=>{const w=i/n*2*PI,r=[.046,.06][k]+(k?(i%2)*.008:0);return[Math.sin(w)*r,[.012,.034][k],Math.cos(w)*r]};for(let i=0;i<n;i++)poli(Z,[P(i,0),P(i+1,0),P(i+1,1),P(i,1)],[[i/4,1],[(i+1)/4,1],[(i+1)/4,.5],[i/4,.5]],[0,.02,0]);pieza(R.cuello,Z,EZ);
  // canesú de encaje sobre el pecho
  const S=[],G=[[.44,.112,.072,.08,-.004],[.4,.158,.086,.09,-.004],[.3,.146,.118,.1]];const m=20,f=(r,i)=>{const a=i/m*2*PI,c=Math.cos(a),q=G[r];return[Math.sin(a)*q[1],q[0]-(r==2?(i%2)*.016:0),c*(c>0?q[2]:q[3])]};for(let r=1;r<2;r++)for(let i=0;i<m;i++)poli(S,[f(r,i),f(r,i+1),f(r+1,i+1),f(r+1,i)],[[i/2,1],[(i+1)/2,1],[(i+1)/2,.34],[i/2,.34]],[0,.35,0]);pieza(R.torso,S,EZ)}
 const sk=new T.Skeleton(hu,inv);piel(PZ,MR,.0055);
 // encaje chico: red arriba, ondas abajo (transparente fuera)
 const enc=(cl_,al)=>pinta(64,64,(x,y)=>{const q=x%16-7.5,b=42+Math.sqrt(Math.max(0,1-(q/8)**2))*20,bo=b-y;if(bo<0)return[...cl_,0];const fl=Math.hypot(q,y-46),on=bo<3||y<4||Math.abs(y-30)<1.6||(x+y)%6<1.5||(x-y+64)%6<1.5||fl<5.5&&fl>3.2||fl<1.6;return[...mas(cl_,on?ru(x,y,2)*10:-50),on?1:al]});
 const ME=viste(std({map:enc([112,101,130],.3),side:T.DoubleSide,alphaTest:.02}),'','.1,.07,.14',1);piel(EZ,ME,0);

 // =============== FALDA ===============
 {const n=40,PF=[[.012,.084,.068,.066,0],[-.03,.106,.09,.1,0],[-.09,.142,.118,.2,0],[-.18,.175,.144,.245,0],[-.32,.206,.172,.262,0],[-.48,.235,.2,.292,0],[-.64,.263,.226,.33,0],[-.78,.289,.25,.375,0],[-.9,.313,.27,.425,0],[-1.01,.338,.29,.485,0],[-1.105,.362,.31,.55,0]],P=[],W=[],I=[];
 PF.forEach((r,j)=>{for(let i=0;i<=n;i++){const a=i/n*2*PI,s=Math.sin(a),c=Math.cos(a),hh=j/10,f=1+[1,-.35,-.75,.25][i%4]*(.02+.055*hh)*(j?1:0)+Math.sin(a*3+1)*.02*hh;P.push(s*r[1]*f,r[0],(c>0?r[2]*Math.pow(c,.9):-r[3]*Math.pow(-c,.85))*f);W.push(i/4,1-j/10)}});
 for(let j=0;j<10;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+1,c=a+n+1,d=c+1;I.push(a,c,b,b,c,d)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(W,2));g.setIndex(I);g.computeVertexNormals();
 const MF=viste(std({map:pinta(64,256,(x,y)=>{const u=x/64,v=y/255,pl=Math.cos((u)*2*PI);let c=mas([36,30,45],pl*13+ru(x,(y/9)|0,2)*8+ru(x,y,1)*5+v*6);
   const orla=(y0,al)=>{const t=y-y0;if(t<0||t>=al)return;const q=(x+4)%16-7.5,w=Math.hypot(q,(t-al*.45));if(t<2||w<5.2&&w>3.4||w<1.5||t>al-9+Math.abs(q)*.7&&t<al-6+Math.abs(q)*.7)c=[122+ru(x,y,2)*9,110,142];else if((x+y)%5<1||(x-y+320)%5<1)c=[70,61,84];else c=[24,19,30]};orla(176,22);orla(226,26);
   if(y>251-Math.abs((x+4)%16-7.5)*.9)return[...c.slice(0,3),0];return c}),alphaTest:.5}),FALDA,'.13,.075,.2');
 const o=h.m(R.cad,g,MF);o.frustumCulled=false;const g2=g.clone(),p=g2.attributes.position,q=g.attributes.normal;for(let i=0;i<p.count;i++){const w=.009;p.setXYZ(i,p.getX(i)+q.getX(i)*w,Math.max(-1.105,p.getY(i)+q.getY(i)*w),p.getZ(i)+q.getZ(i)*w)}const l=new T.Mesh(g2,LI(FALDA));l.frustumCulled=false;R.cad.add(l)}

 // =============== VELO ===============
 const y0=R.M.torso+.03+R.M.cuello;K.y0=y0;
 {const n=40,m=13,A=2.42,P=[],W=[],Q=[],I=[];
 // perfil por ángulo: atrás largo, hombros cortos, dos caídas al frente
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const s=i/n*2-1,a=s*A,v=j/m,fr=su((Math.abs(a)-1.3)/.9),la=su(1-Math.abs(a)/1.25),fin=-.3*(1-la)*(1-fr)-.86*la-.43*fr,
   ca=Math.min(1,v/.3),y=v<.3?.292-.17*(1-Math.cos(ca*PI/2))*1:mz(.122,fin,(v-.3)/.7),S=Math.sin(a),C=-Math.cos(a);
   let rx,rz;if(v<.3){const k=Math.sin(ca*PI/2);rx=.124*k;rz=(C>0?.128:.138)*k}else{const T1=[[.122,.124,.128,.138],[.0,.122,.12,.138],[-.075,.142,.112,.13],[-.115,.232,.124,.128],[-.2,.25,.15,.14],[-.35,.24,.158,.16],[-.6,.235,.15,.255],[-.9,.27,.15,.34]],q=interp(T1,y);rx=q[0];rz=C>0?q[1]:q[2]}
   const pl=1+[1,-.6,-.9,.5][i%4]*.045*esc(.3,.9,v),x=S*rx*pl,z=C*rz*pl+(v<.3?-.0:0)+(v<.32?.004:0);
   // al frente se abre para dejar la cara libre
   P.push(x+(fr>0&&y<.12&&y>-.1?Math.sign(a)*.012*fr:0),y0+y,z);W.push(i/n,1-v);Q.push(1-esc(.02,-.13,y),esc(-.09,-.75,y)*(la>.05?1:.8)+.15*esc(.1,-.1,y))}
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+1,c=a+n+1,d=c+1;I.push(a,b,c,b,d,c)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(W,2));g.setAttribute('aW',new T.Float32BufferAttribute(Q,2));g.setIndex(I);g.computeVertexNormals();
 const MV=viste(std({map:pinta(256,256,(x,y)=>{const d=Math.min(x,255-x),b=255-y,e=Math.min(d*1.15,b),t=(d*1.15<b?y:x)%16-7.5,bo=3+Math.abs(t)*.55;let c=[42,35,52],a=.76;
   if(b<bo)return[150,134,172,0];if(e<30){const w=Math.hypot(t,e-15);c=[28,22,36];a=.74;if(e<bo+2.4||Math.abs(e-27)<1.3||w<6&&w>4||w<1.8){c=[142,128,162];a=1}else if((x+y)%5<1.4){c=[72,62,86];a=.9}}
   else{const fx=x%43-21,fy=(y+((x/43|0)%2)*24)%48-24,an=Math.atan2(fy,fx),r=Math.hypot(fx,fy),k=6+2.6*Math.cos(an*5);if(r<k&&r>k-2.4||r<1.8){c=[88,76,106];a=.98}else if(x%8<1||y%8<1){c=[58,49,70];a=.88}}
   return[...mas(c,ru(x,y,2)*6),a]}),side:T.DoubleSide,alphaTest:.02}),VELO,'.13,.08,.19',1);
 const o=h.m(R.torso,g,MV);o.frustumCulled=false}
 // tul corto sobre los ojos: se levanta
 const tul=K.tul=h.g(R.cabeza,0,.262,.062);{const n=10,m=5,P=[],W=[],I=[];for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const a=(i/n*2-1)*1.32,v=j/m,r=.1+.052*su(v*1.6);P.push(Math.sin(a)*(r-.012),-.175*v*(1-.25*(a/1.32)**2)+.012*Math.sin(v*PI),Math.cos(a)*(r)*.98-.07);W.push(i/n*4,1-v)}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+1,c=a+n+1,d=c+1;I.push(a,c,b,b,c,d)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(W,2));g.setIndex(I);g.computeVertexNormals();
 const o=h.m(tul,g,viste(std({map:pinta(32,64,(x,y)=>{const b=63-y;if(b<4+Math.abs(x%16-7.5)*.3)return[96,84,112,b<1?0:b<3?.9:.35];if((x%16==8)&&(y%16==8))return[60,46,72,.9];return[60,48,72,(x+y)%8<1||(x-y+64)%8<1?.42:.07]}),side:T.DoubleSide,alphaTest:.02}),'','',1));o.castShadow=false}

 // =============== OJOS ===============
 const MO=new T.MeshBasicMaterial({color:'#cdbfb4'}),MP=new T.MeshBasicMaterial({color:'#ff2a3c'});h.caliente(MP,1.7);K.MP=MP;
 K.ojos=[-1,1].map(s=>{const g=h.g(R.cabeza,s*.0345*E,.104*E,.082*E),b=new T.Mesh(new T.IcosahedronGeometry(.0145,1),MO),p=new T.Mesh(new T.OctahedronGeometry(.0068,1),MP);p.position.z=.0125;g.add(b,p);return g});K.com=com;K.cx=com.map(g=>g.position.clone());

 // =============== TACO, PROPS, PÉTALOS ===============
 {const L=[],a=liso('plata');tubo(L,[[0,0,0,.0055,.0055],[0,0,.012,.006,.006]],8,[0,1,0],liso('azul'));tubo(L,[[0,0,.012,.0062,.0062],[0,0,.035,.0066,.0066]],8,[0,1,0],liso('marfil'));tubo(L,[[0,0,.035,.0068,.0068],[0,0,.75,.0115,.0115]],8,[0,1,0],liso('lacre'));tubo(L,[[0,0,.75,.0125,.0125],[0,0,1.41,.0165,.0165]],8,[0,1,0],liso('lacre'));for(const z of[.72,.98,1.02,1.405])tubo(L,[[0,0,z,.0165,.0165],[0,0,z+.022,.0175,.0175]],8,[0,1,0],a);
 const T_=[];for(let i=0;i<=10;i++){const w=i*1.35,z=.56+i*.042;T_.push([Math.cos(w)*.0175,Math.sin(w)*.0175,z,.0042,.0042]);if(i%2)tubo(L,[[Math.cos(w)*.019,Math.sin(w)*.019,z,.0045,.0045],[Math.cos(w)*.037,Math.sin(w)*.037,z-.008,.0006,.0006]],4,[0,0,1],a)}tubo(L,T_,4,[0,0,1],liso('hoja'));L.push(...rosa([0,.024,.555],.034,[0,1,-.35]));
 h.m(R.taco,geo(L),MR);linea(R.taco,L,.005)}
 {const g=K.rosa=h.g(R.brazos[0].agarre),L=rosa([.12,0,.0],.036,[1,.0,.15]);tubo(L,[[-.09,.0,.0,.004,.004],[0,0,0,.004,.004],[.12,0,0,.004,.004]],4,[0,1,0],liso('hoja'));h.m(g,geo(L),MR);linea(g,L,.0045);g.visible=false}
 {const g=K.pan=h.g(R.brazos[0].agarre),P=[],W=[],I=[],n=6;for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const x=i/n*2-1,z=j/n*2-1,r=Math.max(Math.abs(x),Math.abs(z));P.push(x*.105+.01,-.016-Math.abs(x*z)*.03+Math.sin(i*2.1+j)*.014*r,z*.1+.03);W.push(Math.abs(x)>Math.abs(z)?j/n*3:i/n*3,1-r)}for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;I.push(a,a+n+1,a+1,a+1,a+n+1,a+n+2)}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('uv',new T.Float32BufferAttribute(W,2));q.setIndex(I);q.computeVertexNormals();h.m(g,q,viste(std({map:enc([232,224,230],.92),side:T.DoubleSide,alphaTest:.02}),'','',1));g.visible=false}
 {const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,0,-.016,.011,.004,0,-.011,.004,0,0,-.001,.015],3));g.setIndex([0,2,1,1,2,3]);const o=K.pet=new T.InstancedMesh(g,new T.MeshBasicMaterial({side:T.DoubleSide}),24);o.frustumCulled=false;o.matrixAutoUpdate=false;const c=new T.Color(),M=new T.Matrix4().makeScale(0,0,0);for(let i=0;i<24;i++){o.setColorAt(i,c.set('#a01c2e'));o.setMatrixAt(i,M)}R.raiz.add(o);K.pp=Array.from({length:24},()=>({v:0,p:[0,0,0],d:[0,0,0],s:0,m:0,f:0}));K.pi=0;K.ob=new T.Object3D();K.co=c;K.v3=new T.Vector3()}
 Object.assign(K,{R,la:[0,0],lv:[0,0],va:[0,0],vv:[0,0],tw:0,tv:0,inf:0,infM:0,ox:null,velo:0,risa:0,ojo:0,sueno:0,prox:0,un})},

// =============== POSTURA DE SIEMPRE: se desliza, no camina ===============
capa(P,t,dt,E){if(E.gesto&&E.apunta&&(E.meta==null||E.falta<.35))E.gesto=null;/* al llegar a tirar se corta el gesto; lo que quedaba se va de a poco */if(!E.vi)E.vi={q:0,prox:6,inc:0};const q=E.vi,an=Math.min(1,E.v/.5);K.velo=K.risa=K.sueno=0;K.infM=0;K.rv=K.pv=0;K.luz=0;
 if(E.apunta||E.tiro>0){q.q=0;q.prox=Math.max(q.prox,2.5)}/* tirando no se distrae */q.prox-=dt;if(q.prox<0){q.prox=9+Math.random()*7;q.q=3.4;q.lado=Math.random()<.5?-1:1}const fijo=q.q>0;if(fijo)q.q-=dt;
 const viva=fijo&&q.q>1.3?0:1;q.a=mz(q.a==null?1:q.a,viva,1-Math.exp(-dt*5));q.r=(q.r||0)+dt*q.a;const r=q.r;
 P.cad=[Math.sin(r*.6)*.012,.012+Math.sin(r*.95)*.012,0];P.cadR=[0,Math.sin(r*.45)*.05,Math.sin(r*.6)*.012];P.torso=[.0+an*.07+Math.sin(r*.95)*.012,Math.sin(r*.45+.6)*.05,-Math.sin(r*.6)*.03];P.cuello=[.04-an*.03,0,0];P.cabeza=[.04,0,Math.sin(r*.38)*.1];
 // quietud y de golpe te mira con la cabeza ladeada
 q.inc=mz(q.inc,fijo&&q.q<1.3&&q.q>.15?q.lado*.42:0,1-Math.exp(-dt*(fijo&&q.q>1.1?26:4)));P.cabeza[2]+=q.inc;if(fijo&&q.q<1.3){P.mira=[E.cam[0]*4,1.6,E.cam[1]*4];K.luz=.6}
 // una mano recogida en la cintura, la otra con el taco
 P.mano[0]={p:[-.05,1.13+Math.sin(r*.95)*.006,.17],r:[.1,PI/2-.25,.75],cierre:[.45,.4,.34,.25,.2],codo:[-.9,-.35,-.25]};
 P.mano[1]={p:[.34,1.14+Math.sin(r*.8)*.006,.25],r:[0,0,-PI/2],cierre:[.8,.88,.92,.95,.8],codo:[.75,-.45,-.45]};
 // derrota: se marchita y queda en el suelo
 if(E.mar!=null){E.mar=Math.min(1,E.mar+dt/2.6);const w=su(E.mar);P.cad[1]-=.36*w;P.cad[2]-=.14*w;P.torso[0]=mz(P.torso[0],.26,w);P.torso[2]+=.1*w;P.cuello[0]+=.12*w;P.cabeza[0]+=.16*w;P.cabeza[2]+=.38*w;P.mira=[E.x+Math.sin(E.yaw)*2,.2,E.z+Math.cos(E.yaw)*2];P.mano[0].p=m3(P.mano[0].p,[-.1,1.0,.2],w);P.mano[0].r=m3(P.mano[0].r,[-.1,1.3,1.2],w);P.mano[1].p=m3(P.mano[1].p,[.33,.86,.28],w);K.luz=-.9*w}
 // al tirar también dobla la cadera (alcanza el taco) y levanta la cara
 if(E.tiro>0){const w=su(E.tiro);P.cadR[0]+=.13*w;P.cuello[0]-=.12*w;P.cabeza[0]-=.1*w;P.cabeza[2]=mz(P.cabeza[2],.09,w)}
 const g=E.gesto;q.dt=dt;if(!g||(g.t+dt)/g.dur>=1)pule(P,E,null);
},
gestos:{
 // levanta el tul y se asoma
 asoma(P,k,w,E){const s=su((k-.16)/.2)*su((1-k)/.2);P.mano[0].p=m3(P.mano[0].p,alo(E,[-.075,1.79+s*.07,.26+s*.02]),w);P.mano[0].r=m3(P.mano[0].r,gir(E,[-.9,.75,.5]),w);P.mano[0].cierre=[.95,.8,.55,.5,.5];P.mano[0].codo=[-.9,-.6,.1];K.velo=s;P.cuello[0]+=.14*s;P.cabeza[2]-=.16*w;P.mira=[E.cam[0]*4,1.5,E.cam[1]*4];K.luz=s},
 // huele una rosa y deja caer los pétalos
 petalo(P,k,w,E){const a=su(k/.2)*(1-su((k-.48)/.14)),b=su((k-.48)/.14)*su((1-k)/.18);K.rv=k>.06&&k<.9;P.mano[0].p=m3(P.mano[0].p,m3(alo(E,[-.07,1.54+Math.sin(k*20)*.004,.27]),[-.27,1.38,.42],b/(a+b+.001)),w);P.mano[0].r=m3(P.mano[0].r,m3([-.1,1.35,1.2],[.1,.7,.2],b/(a+b+.001)),w);P.mano[0].cierre=b>.6?[.6,.5,.45,.4,.5]:.85;P.mano[0].codo=[-.9,-.5,0];P.cabeza[0]+=.22*a-.05*b;P.cabeza[2]+=.14*a-.2*b;K.ojo=a;P.torso[0]+=Math.sin(cl((k-.2)/.25)*PI)*-.05;if(b>.7&&Math.random()<.3)suelta(E,0,.02,'#b3202f')},
 // mano al corazón
 corazon(P,k,w){P.mano[0].p=m3(P.mano[0].p,[-.035,1.43,.155],w);P.mano[0].r=m3(P.mano[0].r,[-.25,PI/2-.15,PI/2-.1],w);P.mano[0].cierre=[.18,.14,.12,.1,.1];P.mano[0].codo=[-1,-.35,.05];P.cabeza[2]+=.24*w;P.cabeza[0]-=.1*w;P.torso[0]-=.05*w;K.ojo=.75*w},
 // ven: un dedo que llama despacio
 ven(P,k,w,E){const d=.5-.5*Math.cos(k*PI*6);P.mano[0].p=m3(P.mano[0].p,[-.2,1.43+d*.015,.44],w);P.mano[0].r=m3(P.mano[0].r,[-.75,.2,PI-.25],w);P.mano[0].cierre=[1,.98,.9,.1+d*1.05,.7];P.mano[0].codo=[-.7,-.8,0];P.torso[0]+=.13*w;P.cabeza[2]-=.26*w;P.mira=[E.cam[0]*4,1.4,E.cam[1]*4];K.risa=.6*w;K.luz=.5*w},
 // llora en el pañuelo... y sonríe
 llora(P,k,w,E){const a=su(k/.14)*(1-su((k-.62)/.08)),b=su((k-.66)/.05)*su((1-k)/.14),s=Math.sin(k*70)*a*w;K.pv=k>.05&&k<.95;P.mano[0].p=m3(P.mano[0].p,m3(alo(E,[-.06,1.66+s*.006,.4]),[-.2,1.42,.36],1-su((.78-k)/.14)),w);P.mano[0].r=m3(P.mano[0].r,gir(E,[-1.0,.95,.9]),w);P.mano[0].cierre=[.6,.55,.5,.45,.5];P.mano[0].codo=[-.9,-.7,.1];P.torso[0]+=(.17+Math.abs(s)*.03)*a;P.torso[2]+=s*.02;P.cabeza[0]+=.34*a-.1*b;P.cabeza[2]+=.12*a-.4*b;K.ojo=a;K.risa=b;P.boca=Math.max(P.boca,.22*b);K.luz=b;if(b>.1)P.mira=[E.cam[0]*4,1.6,E.cam[1]*4]},
 // luto: maldice con los dedos abiertos
 maldice(P,k,w,E){const s=su((k-.18)/.2),x=Math.sin(k*46)*.006*s*w;P.mano[0].p=m3(P.mano[0].p,m3([-.3,1.72,.12],[-.17+x,1.42,.5],s),w);P.mano[0].r=m3(P.mano[0].r,m3([-1.7,.2,.2],[-1.2,.05,.1],s),w);P.mano[0].cierre=[-.12,-.02+x*9,.02,-.1-x*9,-.25];P.mano[0].codo=[-1,-.3,-.1];P.torso[0]+=mz(-.1,.16,s)*w;P.torso[1]+=.2*w;P.cabeza[0]+=.2*w;P.cabeza[2]+=Math.sin(k*30)*.03*w;P.mira=[0,0,0];P.boca=Math.max(P.boca,.3*s*w);P.cad[1]+=.05*w;K.infM=.55*w*s;K.luz=1.6*w;if(s>.5&&w>.4)suelta(E,0,.9,'#a64dff')},
 // aplauso lento contra la mano del taco
 aplaude(P,k,w){const d=Math.pow(Math.abs(Math.cos(k*PI*4)),2.2);P.mano[1].p=m3(P.mano[1].p,[.22,1.24,.34],w);P.mano[0].p=m3(P.mano[0].p,[.13-.22*d,1.26+.04*d,.36],w);P.mano[0].r=m3(P.mano[0].r,[-.55,.35,PI/2],w);P.mano[0].cierre=[.12,.08,.06,.05,.1];P.mano[0].codo=[-.9,-.5,-.1];P.cabeza[2]+=.2*w;P.cabeza[0]+=(1-d)*.05*w;K.risa=.35*w},
 // cambia de fase: se eleva y el velo vuela
 vuela(P,k,w,E){const s=su(k/.35)*su((1-k)/.25);P.cad[1]+=.17*s;P.mano[0].p=m3(P.mano[0].p,[-.46,1.5+.1*s,.16],w);P.mano[0].r=m3(P.mano[0].r,[-.7,-.75,-.4],w);P.mano[0].cierre=[-.05,.05,0,-.1,-.2];P.mano[0].codo=[-.5,-.9,-.2];P.mano[1].p=m3(P.mano[1].p,[.46,1.42+.08*s,.18],w);P.torso[0]-=.13*s;P.cabeza[0]+=(k<.45?-.35:.24)*s;P.boca=Math.max(P.boca,.85*s*(k>.4?1:.2));P.mira=[E.cam[0]*4,1.3,E.cam[1]*4];K.infM=1.15*w;K.luz=1.8*s;if(s>.3&&Math.random()<.35)suelta(E,2,.5,'#b3202f')},
 // reverencia
 venia(P,k,w){const s=su((k-.15)/.25)*su((1-k)/.25);P.cad[1]-=.13*s;P.torso[0]+=.55*s;P.cabeza[0]+=.12*s-.25*su((k-.6)/.15)*s;P.mano[0].p=m3(P.mano[0].p,m3([-.03,1.42,.2],[-.46,1.02,.16],s),w);P.mano[0].r=m3(P.mano[0].r,m3([0,1.3,1.4],[.2,-.9,-.6],s),w);P.mano[0].cierre=.1;P.mano[1].p=m3(P.mano[1].p,[.38,1.04,.3],s);K.risa=w},
 // silencio
 calla(P,k,w,E){P.mano[0].p=m3(P.mano[0].p,alo(E,[-.012,1.6,.25]),w);P.mano[0].r=m3(P.mano[0].r,gir(E,[-1.32,.5,.35]),w);P.mano[0].cierre=[1.05,1.02,1,.0,.85];P.mano[0].codo=[-.7,-.9,0];P.cabeza[2]-=.14*w;P.cuello[0]+=.08*w;P.mira=[E.cam[0]*4,1.5,E.cam[1]*4];K.luz=.5*w},
 // acaricia el camafeo de la garganta
 camafeo(P,k,w){P.mano[0].p=m3(P.mano[0].p,[-.05+Math.sin(k*17)*.006,1.555,.16],w);P.mano[0].r=m3(P.mano[0].r,[-.6,1.15,1.1],w);P.mano[0].cierre=[.75,.6,.35,.28,.3];P.mano[0].codo=[-.9,-.6,0];P.cabeza[2]+=.24*w;P.cabeza[1]+=.24*w;P.cabeza[0]-=.06*w;K.ojo=.6*w},
 // la cabeza se inclina demasiado
 ladea(P,k,w,E){const s=k<.12?0:su((k-.12)/.05)*su((1-k)/.25);P.cabeza[2]+=.62*s;P.cuello[2]-=.12*s;P.cabeza[0]+=.08*s;P.mira=[E.cam[0]*4,1.5,E.cam[1]*4];K.risa=.4*su((k-.4)/.2)*w;K.luz=.9*s},
 // no, con el dedo y con la cabeza
 niega(P,k,w){P.mano[0].p=m3(P.mano[0].p,[-.2+Math.sin(k*19)*.035,1.55,.32],w);P.mano[0].r=m3(P.mano[0].r,[-1.35,Math.sin(k*19)*.25,Math.sin(k*19)*-.3],w);P.mano[0].cierre=[1,1,.98,.02,.85];P.mano[0].codo=[-.8,-.8,0];P.cabeza[1]+=Math.sin(k*19)*.2*w;P.cabeza[0]+=.1*w}
},
pasa(ev,x,E){if(ev=='pierde')E.mar=0},
reac:{entra:{g:'asoma',d:3},metes:['aplaude','ladea','camafeo'].map(g=>({g,d:2.4})),metesVarias:[{g:'aplaude',d:3},{g:'corazon',d:2.4}],fallas:[{g:'llora',d:4.2},{g:'petalo',d:3.8},{g:'calla',d:2.2}],falta:{g:'niega',d:2.2},blanca:[{g:'llora',d:4.2},{g:'niega',d:2.2}],tuOcho:{g:'ven',d:3},suTurno:{g:'ladea',d:1.6},mete:[{g:'corazon',d:2.2},{g:'petalo',d:3.6}],falla:[{g:'camafeo',d:2.4},{g:'ladea',d:2}],suFalta:{g:'corazon',d:2.2},suOcho:{g:'ven',d:2.8},jugada:{g:'maldice',d:2.8},fase2:{g:'vuela',d:3.6},fase3:{g:'vuela',d:3.6},quiebra:{g:'vuela',d:3.8},gana:{g:'venia',d:4}},
ocio:['asoma','petalo','ven','llora','camafeo','ladea','calla'],cadaOcio:13,
frases:{
 entra:[$L('Llegas a tiempo. Todavía hay café.'),$L('Pasa. El velorio es de quien pierda.'),$L('Mi marido también eligió ese lado.'),$L('Deja las flores. Toma un taco.')],
 metes:[$L('Ernesto también empezaba así.'),$L('Bonito. Se lo voy a contar a los cinco.'),$L('Disfrútala. Hasta las flores duran más.'),$L('A mi segundo marido le encantaba ese tiro.'),$L('Qué pulso. Qué lástima.'),$L('Esa bola ya descansa. Por ahora.'),$L('Te aplaudiría más, pero estoy de luto.')],
 metesVarias:[$L('¿Varias? Voy a encargar otra corona.'),$L('Así de bien iba Ramiro. Pobre Ramiro.'),$L('Cuánta prisa por llenar el hoyo.')],
 fallas:[$L('Mi más sentido pésame.'),$L('Ya, ya. Usa mi pañuelo.'),$L('Lo velamos un minuto y sigo yo.'),$L('Mi tercer marido fallaba más bonito.'),$L('Encendí una vela por ese tiro. Se apagó.'),$L('Ese tiro no dejó ni herederos.'),$L('No llores todavía. Guarda para el final.')],
 falta:[$L('Ni en los entierros hay tanto desorden.'),$L('Eso no se hace delante de una viuda.'),$L('Mal. Hasta las velas se dieron vuelta.')],
 blanca:[$L('La blanca se fue sin despedirse.'),$L('La única de blanco, y la entierras.'),$L('Le guardo un lugar junto a mis maridos.')],
 tuOcho:[$L('Solo te queda la negra. Es mi color.'),$L('La última siempre pesa más. Ven.'),$L('Ernesto llegó hasta aquí. Hasta aquí.')],
 suTurno:[$L('Con permiso. Y con dolor.'),$L('Aguántame el velo.'),$L('Este taco lo heredé. Cinco veces.'),$L('Silencio, por favor. Es un servicio.'),$L('Me toca. A todos nos toca.'),$L('Las viudas no temblamos.'),$L('Voy yo. Tú ve eligiendo flores.')],
 mete:[$L('Que en paz descanse.'),$L('Otra que ya no sufre.'),$L('Suave, como bajar un cajón.'),$L('Una más para el panteón.'),$L('Se fue tranquila. Yo la acompañé.'),$L('Esa iba con dedicatoria.'),$L('Lo siento tanto. Mentira.')],
 falla:[$L('Se me metió una lágrima en el ojo.'),$L('Fue la vela. Parpadeó.'),$L('No era su hora.'),$L('Hasta el duelo tiene sus días malos.'),$L('Ernesto, no me muevas la mesa.'),$L('La dejé ir. Yo sé soltar.')],
 suFalta:[$L('Perdón. Ando de luto.'),$L('Qué vergüenza. Que no se entere Ramiro.'),$L('Hoy no soy yo. Hace años que no.')],
 suOcho:[$L('Queda la negra. La guardé para mí.'),$L('Una más y apago las velas.'),$L('Ya casi. Ve pensando tu epitafio.')],
 jugada:[$L('Lo que viste luto, si cae, vuelve.'),$L('Maldita sea. No es una expresión.'),$L('Las que están de luto saben volver.'),$L('Lo que yo entierro no se queda abajo.')],
 fase2:[$L('Basta de llorar.'),$L('Ahora sí me puse seria.'),$L('Se acabó el café. Empieza el velorio.')],
 fase3:[$L('Ya no quedan velas para ti.'),$L('Que canten. Esto se cierra hoy.'),$L('Mis maridos se pusieron de pie.')],
 quiebra:[$L('Me dejas sin herencia. Otra vez.'),$L('Se me cayó el velo. Ya puedes ver.'),$L('Sin flores y sin velas. Qué pobreza.')],
 gana:[$L('Te guardé silla junto a mis maridos.'),$L('No te preocupes. Yo llevo las flores.'),$L('Lloré por todos. Por ti, un ratito.')],
 pierde:[$L('Por fin... alguien que me deja a mí.'),$L('Apaga las velas cuando salgas.'),$L('Ernesto, prepara la mesa. Perdí.')],
 ocio:[$L('Cinco maridos. Todos jugaban bien.'),$L('El humo de las velas te sienta bien.'),$L('¿Rosas o claveles? Pregunto por ti.'),$L('Ernesto pensaba igual de lento.'),$L('No llueve. Es la gotera de siempre.'),$L('Tómate tu tiempo. Ellos lo hicieron.'),$L('Detrás del velo se ve todo. Todo.'),$L('Esa corona ya tiene casi tu nombre.')]},

// =============== TELAS CON INERCIA, OJOS, PÉTALOS ===============
al(t,dt,E,P,R){const d=Math.min(dt,.05),s=Math.sin(E.yaw),c=Math.cos(E.yaw);if(E!==K.E){K.E=E;K.ox=E.x;K.oz=E.z;K.oy=E.yaw;for(const a of[K.la,K.lv,K.va,K.vv])a[0]=a[1]=0;K.tw=K.tv=K.inf=0;K.qs=null;K.pp.forEach(p=>p.v=0)}
 const vx=cl((E.x-K.ox)/Math.max(dt,.001),-2.5,2.5),vz=cl((E.z-K.oz)/Math.max(dt,.001),-2.5,2.5),w=cl(Math.atan2(Math.sin(E.yaw-K.oy),Math.cos(E.yaw-K.oy))/Math.max(dt,.001),-5,5);K.ox=E.x;K.oz=E.z;K.oy=E.yaw;
 const lx=vx*c-vz*s,lz=vx*s+vz*c,q=E.quieto?0:1;
 for(let n=0;n<2;n++){const h=d/2;for(let i=0;i<2;i++){const v=i?lz:lx;K.va[i]+=((cl(-v*.24,-.3,.24)*q-K.la[i])*30-K.va[i]*5.2)*h;K.la[i]+=K.va[i]*h;K.vv[i]+=((cl(-v*.36+(i?0:-w*.05),-.42,.3)*q-K.lv[i])*17-K.vv[i]*3.6)*h;K.lv[i]+=K.vv[i]*h}K.tv+=((cl(-w*.2,-.6,.6)*q-K.tw)*26-K.tv*4.4)*h;K.tw+=K.tv*h}
 K.inf+=(K.infM*q-K.inf)*(1-Math.exp(-d*4));
 const u=K.un;u.uT.value=t*(E.quieto?.2:1);u.uLa.value.set(K.la[0],K.la[1]);u.uLv.value.set(K.lv[0],Math.min(K.lv[1],.05));u.uTw.value=K.tw;u.uV.value=Math.min(1,E.v);u.uIn.value=K.inf;u.uFl.value=-(R.M.cintura+P.cad[1])+.008;u.uGr.value=Math.sin(cl(P.torso[0],0,1.4));u.uDo.value=cl(P.torso[0],0,1.3);
 R.cuello.updateMatrix();R.cabeza.updateMatrix();const m=u.uHm.value.multiplyMatrices(R.cuello.matrix,R.cabeza.matrix),y0=K.y0,e=m.elements;e[12]-=e[4]*y0;e[13]-=e[5]*y0;e[14]-=e[6]*y0;
 // los huesos del brazo giran con tope: al tomar y soltar el taco no dan tirones
 {const J=K.js||(K.js=R.brazos.flatMap(b=>[b.hombro,b.codo,b.muneca]));if(!K.qs)K.qs=J.map(o=>o.quaternion.clone());else J.forEach((o,i)=>{o.quaternion.copy(K.qs[i].rotateTowards(o.quaternion,(E.tiro>=.99?40:9)*d))})}
 // tul, sonrisa, párpados y brillo
 K.ve=mz(K.ve||0,K.velo,1-Math.exp(-d*12));K.tul.rotation.x=-1.15*K.ve+Math.sin(t*1.3)*.02+cl(K.lv[1],-.2,.1)*.4;K.ri=mz(K.ri||0,K.risa,1-Math.exp(-d*9));K.com.forEach((g,i)=>{g.position.copy(K.cx[i]);g.position.x+=(i?1:-1)*.013*K.ri;g.position.y+=.017*K.ri-.006*P.boca;g.position.z-=.007*K.ri});
 const pa=(t%4.7)<.13?1:0;K.oj=mz(K.oj||0,Math.max(pa,K.ojo||0),1-Math.exp(-d*22));K.ojo=0;const ab=E.mar!=null?1-.7*su(E.mar):1;K.ojos.forEach((g,i)=>{g.scale.y=Math.max(.06,(1-K.oj)*ab*(1+.1*cl(K.luz||0,0,1.5)));g.rotation.set(-.02,cl(Math.sin(t*.7+Math.floor(t*.6)*2.1)*.22,-.2,.2),0);g.children[1].scale.setScalar(1+.32*cl(K.lz||0,-1,1.6))});K.lz=mz(K.lz||0,K.luz||0,1-Math.exp(-d*10));
 for(const[g,v]of[[K.rosa,K.rv],[K.pan,K.pv]]){const u=g.userData;u.k=cl((u.k||0)+(v&&E.tiro<.1?d:-d)*6);g.visible=u.k>.02;g.scale.setScalar(Math.max(.02,su(u.k)))}
 // pétalos y chispas en el mundo
 const o=K.pet;o.matrix.copy(R.raiz.matrixWorld).invert();let viva=0;for(let i=0;i<24;i++){const p=K.pp[i],b=K.ob;if(p.v>0){viva=1;p.v-=d;if(p.m){p.p[0]+=p.d[0]*d;p.p[1]+=p.d[1]*d;p.p[2]+=p.d[2]*d;b.scale.setScalar(Math.max(0,Math.min(1,p.v*3))*1.15)}else{if(p.p[1]>-.835){p.p[0]+=(p.d[0]+Math.sin(t*3+p.f)*.12)*d;p.p[1]-=.34*d;p.p[2]+=(p.d[2]+Math.cos(t*2.6+p.f)*.1)*d;p.s+=d}b.scale.setScalar(Math.max(0,Math.min(1,p.v)))}b.position.set(...p.p);b.rotation.set(Math.sin(p.s*3+p.f)*.8,p.f+p.s*2,Math.cos(p.s*2.4)*.7)}else b.scale.setScalar(0);b.updateMatrix();o.setMatrixAt(i,b.matrix)}o.visible=!!viva;o.instanceMatrix.needsUpdate=true}
};
// un gesto que corta a otro arranca desde la pose que había; dedos y codos nunca saltan
function pule(P,E,src){const q=E.vi,dt=q.dt,A=P.mano[0],B=P.mano[1],ab=c=>Array.isArray(c)?c:[c,c,c,c,c];A.cierre=ab(A.cierre).slice();B.cierre=ab(B.cierre).slice();const C=[A.p,B.p,P.cabeza,P.torso,P.cuello,P.cad,P.cadR,A.r,B.r],S=[A.cierre,B.cierre,A.codo,B.codo];
 if(!q.o){q.o=C.map(c=>c.slice());q.d=C.map(()=>[0,0,0]);q.s=S.map(c=>c.slice());q.k=1;q.src=src}
 if(q.src!==src){q.src=src;q.k=0;C.forEach((c,i)=>c.forEach((v,j)=>{let x=q.o[i][j]-v;if(i>6)x=Math.atan2(Math.sin(x),Math.cos(x));q.d[i][j]=x}))}
 q.k=Math.min(1,q.k+dt/.5);const f=1-su(q.k);C.forEach((c,i)=>{for(let j=0;j<3;j++){c[j]+=q.d[i][j]*f;q.o[i][j]=c[j]}});
 S.forEach((c,i)=>{const m=(i<2?7:6)*dt;for(let j=0;j<c.length;j++)c[j]=q.s[i][j]+=cl(c[j]-q.s[i][j],-m,m)})}
{const G=JEFES.viuda.gestos;for(const n in G){const f=G[n];G[n]=(P,k,w,E)=>{f(P,k,w,E);pule(P,E,E.gesto)}}}
// suelta un pétalo (m chico: cae) o una chispa morada (m grande: va hacia la mesa) desde la mano o el velo
function suelta(E,de,m,color){const R=K.R,p=K.pp[K.pi],v=K.v3,r=()=>Math.random()-.5;if(de==2)v.set(r()*.6,1.2+Math.random()*.6,-.1+r()*.3).applyMatrix4(R.raiz.matrixWorld);else{const f=R.brazos[0].dedos[Math.random()*4|0];v.setFromMatrixPosition(f.b.matrixWorld)}
 p.p=[v.x,v.y,v.z];p.m=color=='#a64dff'?1:0;p.v=p.m?.75:5;p.f=Math.random()*6;p.s=0;const x=-E.x,z=-E.z,l=Math.hypot(x,z)||1;p.d=p.m?[x/l*.8+r()*.6,-.45+r()*.6,z/l*.8+r()*.6]:[r()*.2+(de==2?r()*.8:0),0,r()*.2];K.pet.setColorAt(K.pi,K.co.set(color));K.pet.instanceColor.needsUpdate=true;K.pi=(K.pi+1)%24}
}
