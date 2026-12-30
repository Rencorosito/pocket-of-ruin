// ============ LA BANQUERA ============
// Vieja encorvada con capucha de lino, chal granate y una caja registradora de latón atada al pecho.
// Todo el cuerpo son 3 mallas con huesos (tela, piel, latón) más un contorno: pocos dibujos y las telas se doblan con los brazos.
{
const PI=Math.PI,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),su=x=>{x=cl(x);return x*x*(3-2*x)},mz=(a,b,k)=>a+(b-a)*k,mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
const curva=(t,x)=>{let i=1;while(i<t.length-1&&(t[0][0]<t[1][0]?x>t[i][0]:x<t[i][0]))i++;const a=t[i-1],b=t[i],k=cl((x-a[0])/(b[0]-a[0]));return a.slice(1).map((v,j)=>v+(b[j+1]-v)*k)};
const en=(k,a,b)=>su((k-a)/(b-a)),pul=(k,a,b,c,d)=>en(k,a,b)*(1-en(k,c,d)); // sube entre a y b, baja entre c y d
const son=(...q)=>{try{if(typeof snd=='function')snd(...q)}catch(e){}};
let T,S; // S = estado de la caja y de las telas

function cuerpo(h,R){
 T=h.THREE;const{raiz,cad,torso,cuello,cabeza,mandibula,brazos}=R,M=R.M,az=h.azar;
 // ---------- texturas ----------
 const rgb=c=>`rgb(${c.map(x=>cl(x,0,255)|0).join()})`,mezc=(a,b,k)=>a.map((x,i)=>x+(b[i]-x)*k),RU=[];for(let i=0;i<4096;i++)RU.push(az(-1,1));
 const n=(x,y,s,k=0)=>RU[(((x/s)|0)*17+((y/s)|0)*71+k*37)&4095],pin=(g,X,Y,W,H,f)=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++){g.fillStyle=rgb(f(x,y));g.fillRect(X+x,Y+y,1,1)}};
 const pli=(x,p,k)=>Math.sin(x*p+k)*.6+Math.sin(x*p*2.3+k*2)*.4;
 const Ttela=h.px(256,256,g=>{
  // lino: tejido cruzado, pliegues pintados en los mismos valles de la malla, costura de la visera y ruedo sucio
  pin(g,0,0,128,96,(x,y)=>{const q=Math.abs(x/127*2-1)*18,f=su((y-14)/60);let c=[116,112,101].map(v=>v+n(x,y,1)*7+n(x,y,4,2)*7+(x%3==0?-7:0)+(y%3==0?-7:0));
   for(const u of[7,10,13,16]){const d=q-u;c=mezc(c,[44,39,36],Math.exp(-((d/(d<0?.5:.85))**2))*.85*f);c=mezc(c,[150,146,132],Math.exp(-(((d+1.15)/.5)**2))*.4*f)}
   if(q<6)c=mezc(c,[58,50,44],Math.max(0,Math.sin(q*2.1+.6))*.3*f+su((y-66)/28)*.35);if(Math.abs(q-8.2)<.2)c=mezc(c,y%5<2?[60,52,45]:[134,128,114],.6);
   if(n(x,y,8,7)>.62)c=mezc(c,[84,70,54],.4);if(q>6&&y>78)c=mezc(c,[70,56,42],su((y-78)/16)*.75+n(x,y,2,5)*.12);if(y<5)c=(x%4==0?[84,74,62]:[118,112,97]).map(v=>v+n(x,y,1)*8);return c});
  pin(g,128,0,128,96,(x,y)=>{let c=[68,30,42].map(v=>v+n(x,y,1,3)*6+n(x,y,3,4)*7+pli(x+y*.35,.24,2)*18);if(n(x,y,7,8)>.7)c=mezc(c,[50,30,30],.35);if(y>=80)c=x%4<2?[92,38,42]:[52,20,28];return c});
  pin(g,0,96,192,160,(x,y)=>{const f=Math.abs(x-96)/96,cen=f<.21+Math.sin(y*.13)*.012;let c=(cen?[72,64,46]:[48,23,34]).map(v=>v+n(x,y,1,5)*5+n(x,y,4,6)*8+pli(x,.42,3)*(cen?16:15));if(Math.abs(f-.21)<.015)c=mezc(c,[30,16,16],.7);c=mezc(c,[34,26,22],su((y-90)/80)*.6);if(y>146)c=mezc(c,[78,60,42],.35+n(x,y,3,8)*.3);return c});
  pin(g,192,96,64,80,(x,y)=>{let c=[88,72,56].map(v=>v+n(x,y,1,9)*7+n(x,y,3,1)*9+pli(y+x*.4,.5,1)*12);if(y>66)c=mezc(c,[66,46,34],(y-66)/14);if(y%20<2)c=mezc(c,[70,52,38],.5);return c});
  pin(g,192,176,64,40,(x,y)=>{let c=[82,48,28].map(v=>v+n(x,y,1,2)*8+n(x,y,4,3)*8);const q=x%32;if(q<3||q>28)c=mezc(c,[44,26,16],.7);if((q==6||q==25)&&y%5<3)c=[146,104,62];return c});
  pin(g,192,216,64,40,(x,y)=>[40,30,24].map(v=>v+n(x,y,2,4)*5));
 });
 const PF=[[.27,.074,.086],[.215,.085,.107],[.16,.084,.112],[.12,.083,.108],[.08,.074,.105],[.05,.063,.105],[.02,.054,.1],[-.02,.043,.096],[-.058,.026,.088]];
 // cara: u = ángulo (-105..105), v = altura (.27..-.06)
 const Tpiel=h.px(192,128,g=>{const CA=[184,144,116],SO=[92,48,42];
  pin(g,0,0,128,128,(x,y)=>{const a=(x/127*2-1)*105*PI/180,Y=.27-y/127*.33,X=Math.sin(a)*curva(PF,Y)[0],ax=Math.abs(X);let c=CA.map(v=>v+n(x,y,1)*6+n(x,y,4,2)*7),k=0;const G=(cx,cy,sx,sy)=>Math.exp(-(((ax-cx)/sx)**2)-((Y-cy)/sy)**2);
   k+=.85*G(.036,.137,.021,.015)+.5*G(.052,.064,.014,.02)+.28*G(.0,.07,.012,.008);k+=su((Y-.17)/.05)*.45;k+=Math.max(0,ax-.066)*18;
   if(Y>.172&&Y<.215&&y%5==0&&ax<.055)k+=.38;                                          // arrugas de la frente
   const nl=ax-(.02+(.088-Y)*.55);if(Y<.09&&Y>.032&&Math.abs(nl)<.0025)k+=.6;               // surcos de la nariz
   if(ax>.058&&ax<.075&&Y>.115&&Y<.16&&((Y-.137)*(ax-.05)*60+x*.0|0)==0&&y%5<1)k+=.45;     // patas de gallo
   if(Y<.034&&Y>.018&&x%5==0&&ax<.03)k+=.35;if(Y>.052&&Y<.07&&x%5==2&&ax<.03)k+=.35;       // arrugas de la boca
   if(Y<.122&&Y>.112&&ax>.02&&ax<.05)k+=.25;
   c=mezc(c,SO,cl(k));c=mezc(c,[50,30,28],su((Y-.128)/.045)*.62);const l=G(.056,.106,.013,.009)+G(0,.098,.012,.012)+G(0,-.042,.016,.012)*.8;c=mezc(c,[216,174,138],cl(l)*.55);
   const m=.045+.012*(ax/.04)**2;if(Math.abs(Y-m)<.0065&&ax<.035)c=mezc(c,[122,38,40],.75);if(n(x,y,3,9)>.9&&Y>.1)c=mezc(c,[120,74,48],.5);return c});
  pin(g,128,0,64,64,(x,y)=>{let c=[168,128,102].map(v=>v+n(x,y,1,4)*8+n(x,y,3,5)*8);if(y%10<2)c=mezc(c,[128,80,64],.55);if(x%16<2)c=mezc(c,[134,84,78],.45);return c});
  pin(g,128,64,32,32,(x,y)=>[30,10,12]);pin(g,160,64,16,32,(x,y)=>[222,206,150].map(v=>v+n(x,y,2)*10-(y<8?50:0)));pin(g,176,64,16,32,()=>[236,218,166]);
  pin(g,128,96,32,32,(x,y)=>[158,112,92].map(v=>v+n(x,y,2,8)*10-(y%8<2?36:0)));pin(g,160,96,32,32,(x,y)=>[128,122,112].map(v=>v+n(x,y,2)*9))});
 const Tlat=h.px(128,128,g=>{const L=[108,95,52];
  pin(g,0,0,64,64,(x,y)=>{let c=L.map(v=>v+n(x,y,1)*9+n(x,y,5,2)*13);const b=Math.min(x,y,63-x,63-y);if(b<3)c=mezc(c,[190,164,98],.55);if(b==4||b==5)c=mezc(c,[84,52,20],.75);const r=Math.hypot(x-32,y-32);if(Math.abs(r-15-Math.sin(Math.atan2(y-32,x-32)*6)*4)<1.3||Math.abs(r-6)<1.2)c=mezc(c,[84,52,20],.7);return c});
  pin(g,64,0,64,64,(x,y)=>L.map(v=>v+n(x,y,1,3)*9+n(x,y,3,4)*9+(n(x,y,7,5)>.45?-34:0)));
  pin(g,0,64,32,32,()=>[34,24,16]);pin(g,32,64,32,32,(x,y)=>{const r=Math.hypot(x-16,y-16);let c=[250,196,72];if(r>12.5)c=[196,132,40];else if(r>10.5)c=[255,226,132];if(r<9&&(Math.abs(x-16)<2||Math.abs(Math.abs(y-16)-5)<1.5&&Math.abs(x-16)<6))c=[164,104,30];return c.map(v=>v+n(x,y,1,6)*6)});
  pin(g,64,64,32,32,(x,y)=>{const r=Math.hypot(x-16,y-16);return r>13?[150,104,44]:Math.abs(x-16)<2&&Math.abs(y-16)<7?[50,34,26]:[196,180,140]});pin(g,96,64,32,32,(x,y)=>[122,48,30].map(v=>v+n(x,y,2)*12))});
 // letrero: tres banderas arriba y el total abajo
 const cv=document.createElement('canvas');cv.width=96;cv.height=64;const cg=cv.getContext('2d'),Tl=new T.CanvasTexture(cv);Tl.encoding=T.sRGBEncoding;Tl.magFilter=T.NearestFilter;
 const letrero=(a,b)=>{cg.fillStyle='#efe2ba';cg.fillRect(0,0,96,36);cg.fillStyle='#7a1a14';cg.font='bold 34px "Roboto Condensed",Arial,sans-serif';cg.textAlign='center';cg.textBaseline='middle';for(let i=0;i<3;i++)cg.fillText(a[i]||'',16+i*32,20);cg.fillStyle='#10201a';cg.fillRect(0,36,96,28);cg.fillStyle='#ffcf5a';cg.font='bold 19px "Roboto Condensed",Arial,sans-serif';cg.fillText(b,48,55,86);Tl.needsUpdate=true};letrero('½X',$L('DEBES'));
 const mats={tela:h.mat('ba_tela',{map:Ttela,side:T.DoubleSide,roughness:.95}),piel:h.mat('ba_piel',{map:Tpiel,roughness:.7}),laton:h.mat('ba_laton',{map:Tlat,roughness:.5,metalness:.4,envMapIntensity:.9,emissive:'#3a2408',emissiveIntensity:.35}),letra:new T.MeshBasicMaterial({map:Tl,color:'#c8bda8'})};
 const zo=(W,H,x,y,w,a)=>(u,v)=>[(x+.5+cl(u)*(w-1))/W,1-(y+.5+(1-cl(v))*(a-1))/H];
 const Z={lino:zo(256,256,0,0,128,96),chal:zo(256,256,128,0,128,96),tun:zo(256,256,0,96,192,160),man:zo(256,256,192,96,64,80),cue:zo(256,256,192,176,64,40),osc:zo(256,256,192,216,64,40),
  cara:zo(192,128,0,0,128,128),pi:zo(192,128,128,0,64,64),boca:zo(192,128,128,64,32,32),di:zo(192,128,160,64,16,32),ojo:zo(192,128,176,64,16,32),par:zo(192,128,128,96,32,32),una:zo(192,128,160,96,32,32),
  la:zo(128,128,0,0,64,64),li:zo(128,128,64,0,64,64),ne:zo(128,128,0,64,32,32),mo:zo(128,128,32,64,32,32),te:zo(128,128,64,64,32,32),ro:zo(128,128,96,64,32,32)};
 // ---------- huesos propios ----------
 const g=h.g,caja=g(torso,0,.2,.135),gav=g(caja,0,-.139,.247),mon=g(gav,0,-.02,-.12),man=g(caja,-.165,-.02,.11),ban=[-1,0,1].map(i=>g(caja,i*.082,.115,.048)),tec=[],velo=g(cabeza,0,.08,-.02),ojos=[-1,1].map(e=>g(cabeza,e*.036,.137,.081)),par=[-1,1].map(e=>g(cabeza,e*.036,.137,.081)),fal=[0,1,2,3,4,5,6,7].map(k=>g(raiz,Math.sin(k*PI/4)*.3,.03,Math.cos(k*PI/4)*.3)),zap=[-1,1].map(e=>g(raiz,e*.1,0,.02)),vue=brazos.map(b=>g(b.codo,0,-.17,0));
 const NT=[[.2075,-.04,.937,.351],[.185,0,.8,.6],[.15,.035,.6,.8]];NT.forEach(([z,y,a,b])=>{for(let i=0;i<4;i++){const q=g(caja,-.084+i*.056,y+b*.008,z+a*.008);q.rotation.x=Math.atan2(a,b);tec.push({o:q,z:q.position.z,y:q.position.y,a,b,p:0})}});
 raiz.updateMatrixWorld(true);
 // ---------- constructor ----------
 const HU=[],hu=o=>{let i=HU.indexOf(o);if(i<0){i=HU.length;HU.push(o)}return i},L={tela:[],piel:[],laton:[],letra:[]},C={p:[],n:[],i:[],w:[]};for(const k in L)L[k]={p:[],u:[],i:[],w:[]};
 const v=new T.Vector3(),a_=new T.Vector3(),b_=new T.Vector3();
 // t = triángulos [[p,p,p],[uv,uv,uv]] en el espacio de ref; w(p) = pesos [[hueso,peso],…] con p en el espacio del cuerpo
 const pon=(m,ref,t,w,sin)=>{if(window.CNT)CNT.push([t.length,sin?1:2,t.length*(sin?1:2)]);const D=L[m],K={},ks=[];for(const[p,u]of t){const q=p.map(e=>v.set(...e).applyMatrix4(ref.matrixWorld).toArray());a_.set(q[1][0]-q[0][0],q[1][1]-q[0][1],q[1][2]-q[0][2]);b_.set(q[2][0]-q[0][0],q[2][1]-q[0][1],q[2][2]-q[0][2]);a_.cross(b_);const l=a_.length();if(l<1e-11)continue;a_.multiplyScalar(1/l);
   for(let k=0;k<3;k++){let W=(w?w(q[k]):[[ref,1]]).filter(e=>e[1]>.001).slice(0,4);const s=W.reduce((x,e)=>x+e[1],0);const I=[0,0,0,0],J=[0,0,0,0];W.forEach((e,j)=>{I[j]=hu(e[0]);J[j]=e[1]/s});D.p.push(...q[k]);D.u.push(...u[k]);D.i.push(...I);D.w.push(...J);
    if(!sin){const e=q[k].map(x=>Math.round(x*4e3)).join(),b=K[e]||(K[e]=[]);if(!b.some(x=>x[0]*a_.x+x[1]*a_.y+x[2]*a_.z>.96))b.push([a_.x,a_.y,a_.z]);ks.push(b);C.p.push(...q[k]);C.i.push(...I);C.w.push(...J)}}}
  for(const b of ks){let x=0,y=0,z=0;for(const e of b){x+=e[0];y+=e[1];z+=e[2]}const l=Math.hypot(x,y,z)||1;C.n.push(x/l,y/l,z/l)}};
 const M4=new T.Matrix4(),QQ=new T.Quaternion(),EE=new T.Euler();
 const G=(geo,z,x=0,y=0,zz=0,rx=0,ry=0,rz=0,s=[1,1,1])=>{M4.compose(new T.Vector3(x,y,zz),QQ.setFromEuler(EE.set(rx,ry,rz)),new T.Vector3(...(Array.isArray(s)?s:[s,s,s])));const e=geo.index?geo.toNonIndexed():geo,P=e.attributes.position,U=e.attributes.uv,t=[];for(let i=0;i<P.count;i+=3)t.push([[0,1,2].map(k=>v.fromBufferAttribute(P,i+k).applyMatrix4(M4).toArray()),[0,1,2].map(k=>z(U.getX(i+k),U.getY(i+k)))]);return t};
 const{caja:cj,cil,bola}=h;
 // superficie por filas; mira hacia afuera de ce(punto) (o hacia dentro con al)
 const lam=(F,cer,uv,ce,al)=>{const t=[],N=F[0].length,tri=(a,b,c,ua,ub,uc)=>{const A=b.map((x,i)=>x-a[i]),B=c.map((x,i)=>x-a[i]),no=[A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]],m=[0,1,2].map(i=>(a[i]+b[i]+c[i])/3),o=ce(m),d=no[0]*(m[0]-o[0])+no[1]*(m[1]-o[1])+no[2]*(m[2]-o[2]);t.push(d<0!=!!al?[[a,c,b],[ua,uc,ub]]:[[a,b,c],[ua,ub,uc]])};
  for(let i=0;i<F.length-1;i++)for(let j=0;j<(cer?N:N-1);j++){const k=(j+1)%N,a=F[i][j],b=F[i][k],c=F[i+1][k],d=F[i+1][j];tri(a,b,c,uv(i,j),uv(i,j+1),uv(i+1,j+1));tri(a,c,d,uv(i,j),uv(i+1,j+1),uv(i+1,j))}return t};
 const eje=(x=0,z=0)=>m=>[x,m[1],z];
 // tubo recto por estaciones [y,rx,rz,x,z]
 const tubo=(es,N,z,rep=1)=>lam(es.map(e=>Array.from({length:N},(_,j)=>{const a=j/N*2*PI;return[(e[3]||0)+Math.sin(a)*e[1],e[0],(e[4]||0)+Math.cos(a)*e[2]]})),1,(i,j)=>z(j/N*rep%1.0001,1-i/(es.length-1)),m=>{const e=curva(es.map(q=>[q[0],q[3]||0,q[4]||0]),m[1]);return[e[0],m[1],e[1]]});

 // ---------- cara ----------
 const NA=[[.17,.002],[.15,.012],[.138,.022],[.126,.029],[.112,.033],[.098,.044],[.087,.04],[.078,.014],[.066,.002]];
 const AN=[105,82,64,50,39,30,22,14,6,0].map(q=>-q);[6,14,22,30,39,50,64,82,105].forEach(q=>AN.push(q));
 const gau=(x,y,cx,cy,sx,sy)=>Math.exp(-(((Math.abs(x)-cx)/sx)**2)-((y-cy)/sy)**2);
 const cara=(a,y)=>{const[w,d]=curva(PF,y),r=a*PI/180,x=w*Math.sin(r);let z=d*Math.cos(r);if(Math.abs(a)<70){z+=.009*gau(x,y,.034,.165,.026,.009)-.021*gau(x,y,.036,.138,.017,.012)+.012*gau(x,y,.054,.106,.015,.011)-.014*gau(x,y,.048,.066,.013,.016)+curva(NA,y)[0]*Math.exp(-((x/.0125)**2))*(y<.17&&y>.064?1:0)+.011*gau(x,y,.015,.09,.006,.007)+.022*gau(x,y,0,-.045,.017,.013)+.004*gau(x,y,0,.045,.03,.016)}return[x,y,z]};
 const boca=(a,s)=>{const x=curva(PF,.045)[0]*Math.sin(a*PI/180),q=cl(1-(x/.037)**2);return .045+.012*Math.min(1.6,(x/.04)**2)+s*.0055*q};
 const uC=(a,y)=>Z.cara((a/105+1)/2,(y+.06)/.33),cB=()=>[0,.08,-.02];
 {const Y1=[.27,.24,.215,.195,.178,.163,.15,.138,.126,.112,.098,.087,.078,.068,'m'],Y2=['m',.03,.012,-.008,-.026,-.044,-.058],f=(Y,s)=>Y.map(y=>AN.map(a=>cara(a,y=='m'?boca(a,s):y)));
  const F1=f(Y1,1),F2=f(Y2,-1);F2.push(AN.map(a=>{const p=cara(a,-.058);return[p[0]*.7,-.045,p[2]*.35]}));
  const u=(F,k)=>(i,j)=>uC(AN[j],F[i][j][1]);pon('piel',cabeza,lam(F1,0,u(F1),cB),null,1);
  const base=cabeza.matrixWorld.elements[13];pon('piel',cabeza,lam(F2,0,u(F2),cB),p=>{const y=p[1]-base,an=Math.abs(Math.atan2(p[0],p[2]))*180/PI,k=(1-su((an-34)/26))*1+(y<.02?.35*(1-su((an-60)/50)):0),w=cl(k);return[[mandibula,w],[cabeza,1-w]]});
  pon('piel',cabeza,G(bola(1,8,6),Z.boca,0,.045,.05,0,0,0,[.044,.036,.038]),p=>[[mandibula,p[1]-base<.045?1:.0],[cabeza,p[1]-base<.045?0:1]],1);
  // dientes, uno de oro
  [[-.025,.010,-.1],[-.0135,.012,.08],[-.001,.0105,0],[.0225,.012,-.12]].forEach(([x,a,r])=>pon('piel',cabeza,G(cj(.0095,a,.005),Z.di,x,.05+x*x*8,.099-x*x*22,0,x*14,r),null,1));
  pon('laton',cabeza,G(cj(.0105,.0135,.006),Z.mo,.0108,.0495,.1005,0,.15,.05),null,1);
  [[-.018,.009],[-.006,.011],[.013,.01]].forEach(([x,a])=>pon('piel',cabeza,G(cj(.009,a,.005),Z.di,x,.037+x*x*8,.095-x*x*22,0,x*14,x*5),()=>[[mandibula,1]],1));
  ojos.forEach((o,i)=>{pon('piel',o,G(bola(.0135,8,6),Z.ojo),null,1);pon('piel',o,G(bola(.0062,6,4),Z.boca,0,0,.0092),null,1);pon('piel',par[i],G(new T.SphereGeometry(.0158,8,4,0,2*PI,0,PI/2),Z.par,0,0,0,.2),null,1)});
  // cejas de pelo gris
  for(const e of[-1,1])pon('piel',cabeza,G(cj(.034,.006,.01),Z.una,e*.036,.166,.112,0,e*.32,e*-.28),null,1)}
 const brillo=new T.MeshBasicMaterial({color:'#ffd67a'});h.caliente(brillo,1.5);ojos.forEach(o=>{const q=h.m(o,bola(.0036,5,4),brillo,.002,.003,.0142);q.castShadow=false});
 // cuello con tendones
 const yT=torso.matrixWorld.elements[13],yC=cabeza.matrixWorld.elements[13];
 pon('piel',torso,tubo([[.36,.05,.042],[.42,.04,.036],[.47,.034,.033],[.52,.033,.034],[.59,.04,.04]],8,Z.pi),p=>{const k=su((p[1]-yT-.42)/.13);return[[torso,1-k],[cuello,k*(1-k)],[cabeza,k*k]]});
 for(const e of[-1,1])pon('piel',torso,tubo([[.40,.007,.007,e*.012,.05],[.47,.007,.007,e*.024,.04],[.56,.006,.006,e*.034,.03]],4,Z.par),p=>{const k=su((p[1]-yT-.42)/.13);return[[torso,1-k],[cabeza,k]]});
 // ---------- capucha ----------
 {const PH=[[.322,0],[.316,.05],[.298,.088],[.26,.115],[.2,.128],[.12,.134],[.04,.142],[-.04,.163],[-.1,.195],[-.17,.24]],an=[0,12,24,34,41,47,54,60,67,79,85,92,107,113,120,138,146,154,180].map(q=>q*PI/180),A=[...an.slice(1).reverse().map(q=>-q),...an],NF=8,al=A.map(()=>az(-.02,.02));
  // columnas 7,10,13,16 = valles de los pliegues; 8 = costura de la visera
  const pl=[0,.004,-.002,.003,.006,.004,.008,-.02,.012,.006,-.026,.01,.008,-.028,.01,.008,-.026,.01,0];
  const fila=d=>Array.from({length:NF},(_,i)=>A.map((a,j)=>{const m=Math.abs(j-18),aa=Math.abs(a)*180/PI,fin=mz(.186-.026*(aa/36)**2+(j%2)*.003,-.13+(m%3==1?.022:-.012)+al[j]-.05*Math.exp(-(((aa-56)/9)**2)),su((aa-36)/17)),s=i/(NF-1),y=.322-(.322-fin)*Math.pow(s,1.45);let r=curva(PH,y)[0];const f=su(s*1.25-.15);r+=pl[m]*(m==8?.5+.5*f:f)*(j<18?1.15:.9);if(i==NF-1)r+=m<7?.01:.006;const rz=Math.cos(a)>0?1.2:1.12,z=Math.cos(a)*r*rz+(m<5?.012*s*s:0);return[Math.sin(a)*r*(1-d),y-d*.05,z*(1-d)-.018]}));
  const w=p=>{const y=p[1]-yC,k=su((.1-y)/.22);return[[cabeza,1-k],[velo,k*.62],[torso,k*.38]]},ce=()=>[0,.12,-.03],F0=fila(0);
  pon('tela',cabeza,lam(F0,0,(i,j)=>Z.lino(j/(A.length-1),1-i/(NF-1)),ce),w);pon('tela',cabeza,lam(fila(.07).slice(3).map(q=>q.slice(8,29)),0,()=>Z.osc(.5,.5),ce,1),w,1);
  // ruedo cosido de la abertura
  pon('tela',cabeza,G(h.tubo(F0[NF-1].slice(12,25),.0085,16,4),u=>Z.lino(u*2%1.0001,.985)),w,1)}
 // ---------- torso y chal ----------
 pon('tela',torso,tubo([[.44,.07,.06],[.41,.13,.085],[.33,.16,.105],[.15,.155,.11],[-.02,.165,.125],[-.1,.17,.13]],14,(u,q)=>Z.tun(.5+Math.min(u,1-u),.8+q*.2)),p=>{const k=su((p[1]-yT+.05)/.14);return[[torso,k],[cad,1-k]]},1);
 {const PC=[[.475,.062,.058],[.455,.115,.08],[.43,.19,.1],[.39,.25,.118],[.3,.285,.14],[.2,.3,.152],[.1,.3,.158],[.055,.31,.166]],Y=PC.map(q=>q[0]),A=[];for(let i=0;i<=26;i++)A.push(mz(24,336,i/26)*PI/180);const jit=A.map(()=>az(-.022,.014));
  const F=(d)=>PC.map(([y,rx,rz],i)=>A.map((a,j)=>{const at=Math.max(0,-Math.cos(a)),f=i/7,ri=1+Math.sin(a*11+.4)*.035*f+(j%2?.012:-.012)*f,ab=i>4?1+.0*f:1;return[Math.sin(a)*rx*ri*(1-d),y+(i==7?jit[j]:0)-(1-Math.abs(Math.sin(a)))*.0-at*(i>5?.05*(i-5):0),Math.cos(a)*rz*ri*(1-d)*ab-at*(i>0&&i<6?.045:.02)]}));
  const w=p=>{const y=p[1]-yT,ax=Math.abs(p[0]),b=brazos[p[0]>0?1:0].hombro,k=.86*su((ax-.12)/.13)*su((.5-y)/.1);return[[torso,1-k],[b,k]]};
  pon('tela',torso,lam(F(0),0,(i,j)=>Z.chal(1-Math.abs(1-j/13),1-i/7),eje(0,-.03)),w);
  // vuelta gruesa del cuello
  const co=[];for(let i=0;i<=12;i++){const a=mz(30,330,i/12)*PI/180;co.push([Math.sin(a)*.1,.462+Math.cos(a)*-.012,Math.cos(a)*.085-.012])}pon('tela',torso,G(h.tubo(co,.022,10,5),(u,q)=>Z.chal(u,.3+q*.4)))}
 // ---------- falda: túnica y sobrefalda rota ----------
 {const we=p=>{const t=cl(1-p[1]/.9),k=Math.pow(t,1.25),a=((Math.atan2(p[0],p[2])/(PI/4))%8+8)%8,i=a|0,f=a-i;return[[cad,1-k],[fal[i],k*(1-f)],[fal[(i+1)%8],k*f]]};
  const PR=[[.93,.165,.125],[.84,.195,.16],[.68,.225,.2],[.48,.26,.245],[.28,.295,.285],[.12,.325,.315],[.018,.345,.335]],N=30,ji=Array.from({length:N},()=>az(0,.03));
  const F=PR.map(([y,rx,rz],i)=>Array.from({length:N},(_,j)=>{const a=j/N*2*PI,f=i/6,r=1+(Math.sin(a*9+1)*.07+(j%2?.055:-.055))*f;return[Math.sin(a)*rx*r,y+(i==6?ji[j]:0),Math.cos(a)*rz*r]}));
  pon('tela',raiz,lam(F,1,(i,j)=>Z.tun(.5+Math.min(j/N,1-j/N),1-i/6),eje()),we);
  const A=[],Q=26;for(let i=0;i<=Q;i++)A.push(mz(38,322,i/Q)*PI/180);const jo=A.map((_,j)=>(j%3==1?-.09:j%5==2?.05:0)+az(-.035,.035)),PS=[[.95,.18,.14],[.86,.215,.18],[.7,.25,.225],[.55,.28,.265],[.4,.305,.3]];
  pon('tela',raiz,lam(PS.map(([y,rx,rz],i)=>A.map((a,j)=>{const f=i/4,r=1+(Math.sin(a*8)*.05+(j%2?.05:-.05))*f;return[Math.sin(a)*rx*r,y+(i==4?jo[j]:0),Math.cos(a)*rz*r]})),0,(i,j)=>Z.chal(1-Math.abs(1-j/13),.95-i/4*.72),eje()),we)}
 zap.forEach(z=>pon('piel',z,G(bola(1,7,5),Z.boca,0,.035,.05,0,0,0,[.048,.042,.12]),null,1));
 // ---------- brazos y manos ----------
 brazos.forEach((b,i)=>{const e=b.e,B=M.brazo,A=M.ante;
  pon('tela',b.hombro,tubo([[.02,.045,.045],[-.08,.058,.058],[-B+.05,.05,.052],[-B-.02,.044,.046]],8,Z.man),null,1);
  {const N=11,jj=Array.from({length:N},()=>az(-.03,.02));pon('tela',b.hombro,lam([[.038,.045],[.012,.068],[-.09,.077],[-.2,.083]].map(([y,r],q)=>Array.from({length:N},(_,k)=>{const a=k/N*2*PI,m=r*(1+(k%2?.05:-.05)*q/3);return[Math.sin(a)*m,y+(q==3?jj[k]:0),Math.cos(a)*m]})),1,(q,k)=>Z.chal(k/N,.95-q/3*.95),eje()))}
  pon('tela',b.codo,tubo([[.03,.046,.046],[-.05,.052,.052],[-.12,.062,.062]],9,Z.man));
  const N=11,j=Array.from({length:N},()=>az(-.03,.018)),fi=[[-.118,.0615],[-.165,.07],[-.205,.08],[-.235,.088]],w=p=>{const y=b.codo.matrixWorld.elements[13]-p[1],k=su((y-.1)/.13);return[[b.codo,1-k],[vue[i],k]]};
  const F=d=>fi.map(([y,r],q)=>Array.from({length:N},(_,k)=>{const a=k/N*2*PI,m=r*(1+(k%2?.06:-.06)*q/3)-d;return[Math.sin(a)*m,y+(q==3?j[k]:0),Math.cos(a)*m]}));
  pon('tela',b.codo,lam(F(0),1,(q,k)=>Z.man(k/N,.6-q/3*.6),eje()),w);pon('tela',b.codo,lam(F(.006),1,()=>Z.osc(.5,.5),eje(),1),w,1);
  pon('piel',b.codo,tubo([[-.08,.027,.03],[-.2,.021,.025],[-A+.03,.018,.024],[-A-.012,.019,.026]],7,Z.pi));
  pon('laton',b.codo,G(new T.TorusGeometry(.027,.006,3,7),Z.li,0,-A+.032,0,PI/2));
  // palma huesuda: cuña de la muñeca a los nudillos, con tendones
  const pa=[[-.022,.017,.015],[.02,.032,.0155],[.06,.041,.014],[.092,.041,.0115]].map(([z,x,y])=>[[-x,y*.55,z],[-x*.5,y,z],[x*.5,y,z],[x,y*.55,z],[x*.9,-y,z],[-x*.9,-y,z]]);
  pon('piel',b.muneca,lam(pa,1,(q,k)=>Z.pi(k/6,q/3),m=>[0,0,m[2]]));pon('piel',b.muneca,G(cj(.07,.02,.004),Z.pi,0,0,.091));
  for(let k=0;k<4;k++)pon('piel',b.muneca,G(cj(.006,.007,.075),Z.par,(k-1.5)*.017,.0145,.045,0,(k-1.5)*.1,0),null,1);
  b.dedos.forEach((d,k)=>{const p=k==4,r=p?.0112:[.0092,.0102,.0102,.0092][k],la=p?.034:.04,lb=p?.036:[.034,.042,.042,.034][k];
   pon('piel',d.a,G(bola(r*1.32,5,3),Z.pi),null,1);pon('piel',d.a,G(cil(r*.86,r,la,5,1),Z.pi,0,0,la/2,PI/2));
   pon('piel',d.b,G(bola(r*1.2,5,3),Z.pi),null,1);pon('piel',d.b,G(cil(r*.55,r*.88,lb,5,1),Z.pi,0,0,lb/2,PI/2));pon('piel',d.b,G(cj(r*1.1,.0035,.02),Z.una,0,r*.35,lb+.002,.12),null,1);
   if(i?k==1||k==3:k==0||k==2||k==3){pon('laton',d.a,G(new T.TorusGeometry(r*1.15,.0038,3,6),Z.mo,0,0,.021),null,1);pon(k==2||k==1?'tela':'laton',d.a,G(cj(.012,.008,.012),k==2||k==1?((u,q)=>Z.chal(.1,.95)):Z.mo,0,r+.004,.021))}})});
 // ---------- collar de monedas ----------
 {const co=[];for(let i=0;i<=10;i++){const a=mz(-1.35,1.35,i/10);co.push([Math.sin(a)*.088,.375+(1-Math.cos(a))*.1,.055+Math.cos(a)*.068])}pon('laton',torso,G(h.tubo(co,.0045,10,3),Z.li),null,1);
  co.forEach((p,i)=>{if(i<1||i>9)return;const a=mz(-1.35,1.35,i/10),r=i%2?.016:.022;pon('laton',torso,G(cil(r,r,.006,7),Z.mo,p[0]*1.05,p[1]-r*.95,p[2]+.012,PI/2-.15,0,-a*.8))})}
 // ---------- correas ----------
 for(const e of[-1,1]){const P=[[e*.115,.24,.15],[e*.122,.36,.135],[e*.125,.435,.075],[e*.12,.462,-.005],[e*.1,.43,-.1],[e*.03,.3,-.19],[e*-.06,.14,-.205],[e*-.14,.03,-.15]],F=P.map((p,i)=>{const l=i>4?[.7,.7*e*-1,0]:[1,0,0],o=.02,q=[p[0]-l[0]*o,p[1]-l[1]*o,p[2]],r=[p[0]+l[0]*o,p[1]+l[1]*o,p[2]],k=[0,p[1]*.0+(i<2?p[1]:i>5?p[1]:.25),-.03],n_=[0,p[1]-k[1],p[2]-k[2]],L_=Math.hypot(...n_)||1,d=n_.map(x=>x/L_*.009);return[q.map((x,j)=>x+d[j]),r.map((x,j)=>x+d[j]),r,q]});
  pon('tela',torso,lam(F,1,(i,j)=>Z.cue(j%4==0||j==1?.0+(j==1?.45:.02):.05,i/7),m=>{let b=P[0],q=9;for(const p of P){const d=(p[0]-m[0])**2+(p[1]-m[1])**2+(p[2]-m[2])**2;if(d<q){q=d;b=p}}return b}),p=>{const k=su((yT+.36-p[1])/.1)*(p[2]>.1?1:0);return[[torso,1-k],[caja,k]]})}
 // ---------- caja registradora ----------
 {const P=(z,geo,...q)=>pon('laton',caja,G(geo,z,...q)),X=(z,w,a,d,x,y,zz)=>P(z,cj(w,a,d),x,y,zz);
  X(Z.li,.34,.014,.256,0,-.177,.128);X(Z.li,.345,.014,.262,0,-.101,.13);for(const e of[-1,1]){X(Z.la,.014,.066,.25,e*.16,-.139,.125);for(const z of[.02,.235])P(Z.li,bola(.014,6,4),e*.15,-.19,z)}X(Z.ne,.31,.066,.01,0,-.139,.006);
  const pf=[[0,-.095],[.222,-.095],[.215,-.06],[.2,-.02],[.17,.02],[.13,.05],[.1,.064],[0,.064]],ex=(w,k)=>{const s=new T.Shape(pf.map(([z,y])=>new T.Vector2(z*k,(y+.02)*k-.02)));const q=new T.ExtrudeGeometry(s,{depth:w,bevelEnabled:false});q.rotateY(-PI/2);q.translate(w/2,0,0);return q};
  // frente curvo con ranuras oscuras detrás de cada fila de teclas
  P((u,q)=>Z.li(Math.abs(u)*4%1,Math.abs(q)*4%1),ex(.27,1));for(const e of[-1,1])P((u,q)=>Z.la(cl(Math.abs(u)/.23),cl((q+.1)/.17)),ex(.016,1.06),e*.142);
  for(let i=0;i<4;i++)NT.forEach(([z,y,a,b],k)=>pon('laton',caja,G(cj(.014,k==2?.044:.046,.004),Z.ne,-.084+i*.056,y,z,-Math.atan2(b,a)),null,1));
  X(Z.la,.268,.072,.074,0,.098,.046);X(Z.li,.292,.012,.092,0,.067,.05);X(Z.li,.286,.012,.09,0,.137,.048);for(const e of[-1,1]){X(Z.li,.02,.074,.012,e*.124,.1,.086);P(Z.li,bola(.013,6,5),e*.132,.152,.048)}
  X(Z.li,.236,.008,.01,0,.126,.086);X(Z.li,.236,.008,.01,0,.078,.086);for(let i=0;i<2;i++)X(Z.li,.008,.012,.02,(i-.5)*.082,.146,.048);
  pon('letra',caja,G(new T.PlaneGeometry(.228,.046),(u,q)=>[u,q*.4375],0,.102,.0845),null,1);
  P(Z.li,cil(.034,.034,.014,10),-.155,-.02,.11,0,0,PI/2);
  tec.forEach(t=>{pon('laton',t.o,G(cil(.0195,.0175,.012,7),Z.te,0,.008,0),null,1);pon('laton',t.o,G(cil(.007,.007,.03,4,1),Z.li,0,-.01,0),null,1)});
  ban.forEach((b,i)=>{pon('laton',b,G(cj(.076,.062,.007),Z.li));pon('letra',b,G(new T.PlaneGeometry(.068,.054),(u,q)=>[(i+u)/3,.4375+q*.5625],0,0,.0042),null,1);pon('laton',b,G(cj(.01,.05,.005),Z.li,0,-.05,0),null,1)});
  pon('laton',man,G(cil(.014,.014,.03,8),Z.li,-.01,0,0,0,0,PI/2));pon('laton',man,G(cj(.01,.075,.016),Z.li,-.022,.03,0));pon('laton',man,G(cil(.012,.015,.045,7),Z.ro,-.047,.062,0,0,0,PI/2));pon('laton',man,G(bola(.015,6,5),Z.ro,-.072,.062,0));
  const D=(z,...q)=>pon('laton',gav,G(cj(q[0],q[1],q[2]),z,q[3],q[4],q[5]));D(Z.la,.306,.06,.012,0,0,.004);D(Z.li,.29,.006,.215,0,-.026,-.108);for(const e of[-1,0,1])D(Z.li,.006,.036,.21,e*.143,-.008,-.108);D(Z.li,.29,.036,.006,0,-.008,-.212);pon('laton',gav,G(bola(.014,7,5),Z.ro,0,0,.018));
  for(let i=0;i<15;i++){const x=(i%5-2)*.054+az(-.008,.008);pon('laton',mon,G(cil(.021,.021,.007,6),Z.mo,x,.006+(i/5|0)*.008,az(-.07,.09),az(-.25,.25),az(0,3),az(-.3,.3)),null,1)}}
 // ---------- mallas ----------
 raiz.updateMatrixWorld(true);const esq=new T.Skeleton(HU,HU.map(o=>o.matrixWorld.clone().invert()));
 const arma=(D,mat)=>{const q=new T.BufferGeometry(),f=(k,a,c,X=Float32Array)=>q.setAttribute(k,new T.BufferAttribute(new X(a),c));f('position',D.p,3);if(D.u)f('uv',D.u,2);f('skinIndex',D.i,4,Uint16Array);f('skinWeight',D.w,4);if(D.n)f('normal',D.n,3);else q.computeVertexNormals();const o=new T.SkinnedMesh(q,mat);o.frustumCulled=false;raiz.add(o);o.bind(esq,new T.Matrix4());return o};
 for(const k in L){const o=arma(L[k],mats[k]);o.castShadow=o.receiveShadow=k!='letra'}
 const mc=new T.MeshBasicMaterial({color:'#030403',side:T.BackSide});mc.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nmvPosition.xyz+=normalize(transformedNormal*-1.)*.0078*(.55+.13*-mvPosition.z);gl_Position=projectionMatrix*mvPosition;')};arma(C,mc).userData.cont=1;
 // ---------- monedas sueltas (la 0 es la de la mano) ----------
 const geM=cil(.021,.021,.007,10);{const U=geM.attributes.uv;for(let i=0;i<U.count;i++)U.setXY(i,...Z.mo(U.getX(i),U.getY(i)))}const NM=26,im=new T.InstancedMesh(geM,mats.laton,NM);im.frustumCulled=false;im.castShadow=true;im.count=0;raiz.add(im);
 // ---------- taco industrial ----------
 {const q=R.taco,A=h.mat('ba_t1',{color:'#cfa768'}),B=h.mat('ba_t2',{color:'#5e2a1c'}),O=h.mat('ba_t3',{color:'#d8a040',metalness:.4,roughness:.4}),c=(a,b,l,m,z)=>h.m(q,cil(a,b,l,6),m,0,0,z,-PI/2);c(.0105,.0065,.8,A,.42);c(.0068,.0068,.02,h.mat('ba_t4',{color:'#e9e2cc'}),.011);c(.0165,.0115,.58,B,1.13);for(const z of[.83,1.03,1.2])c(.0165,.0165,.022,O,z);c(.0185,.0185,.035,O,1.435);h.fija(q)}
 S={R,ap:0,caja,gav,mon,man,ban,tec,velo,ojos,par,fal,zap,vue,im,letrero,cx:R.cad,gx:0,gv:0,go:0,ma:0,mv:0,mo:null,ba:[0,0,0],bo:0,bt:-9,lle:1,ll:1,vo:Array.from({length:NM},()=>({v:0,p:[0,0,0],d:[0,0,0],r:0,s:0})),H:fal.map(()=>[0,0,0,0]),yp:0,tw:0,tv:0,vz:0,vv:0,vx:0,vw:0,fin:0,prox:1,q:[0,0,0,0],par_:0,
  v:new T.Vector3(),w:new T.Vector3(),m:new T.Matrix4(),e:new T.Euler(),qa:new T.Quaternion(),uno:new T.Vector3(1,1,1),ya:{}};
}

// ---------- ayudas de pose ----------
const loc=(o,x,y,z)=>{S.v.set(x,y,z).applyMatrix4(o.matrixWorld);S.R.raiz.worldToLocal(S.v);return S.v.toArray()},reg=(x,y,z)=>loc(S.caja,x,y,z);
// mano i a un punto con giro, cierre y codo, mezclada con w
const mano=(P,i,p,r,c,w,codo)=>{const m=P.mano[i];m.p=mix(m.p,p,w);m.r=mix(m.r,r,w);const a=Array.isArray(m.cierre)?m.cierre:Array(5).fill(m.cierre),b=Array.isArray(c)?c:Array(5).fill(c);m.cierre=mix(a,b,w);if(codo)m.codo=mix(m.codo,codo,w)};
// deja la punta de los dedos en p, apuntando con giro ry e inclinación rx
const punta=(p,rx,ry,l=.16)=>[p[0]-Math.sin(ry)*Math.cos(rx)*l,p[1]+Math.sin(rx)*l,p[2]-Math.cos(ry)*Math.cos(rx)*l];
const IND=[.95,.95,.9,.08,.7],PINZA=[.95,.9,.75,.62,.75]; // mano 0: índice = dedo 3
const una=(E,n,f)=>{const q=E.gesto;if(q&&!(q.h||(q.h={}))[n]){q.h[n]=1;f()}}; // una sola vez por gesto
const kaching=(t,b)=>{S.letrero(t,b);S.bo=1;S.bt=S.t;S.ba.fill(0);son(1568,.09,.03,'triangle',1568);setTimeout(()=>son(2093,.28,.03,'triangle',2080),90)};
const abre=k=>{S.go=k};
const suelta=(p,d)=>{for(let i=1;i<S.vo.length;i++){const m=S.vo[i];if(m.v<=0){m.v=1.7;m.p=p.slice();m.d=d;m.r=Math.random()*6;m.s=8+Math.random()*14;return}}};
const risa=(P,k,w,f=30)=>{const a=Math.abs(Math.sin(k*f));P.boca=Math.max(P.boca,w*(.35+.6*a));P.torso[0]+=w*(-.12+.05*a);P.cabeza[0]-=w*(.18+.1*a);P.cad[1]+=w*.012*a};

const gestos={
 // teclea y saltan las banderas
 teclea(P,k,w,E){const n=[0,1,2,3],i=Math.min(3,k/.72*4|0),f=k<.72?(k/.72*4)%1:1,t=[2,5,8,7][i],q=S.tec[t],de=S.tec[[2,2,5,8][i]].o.position,vi_=su(f/.38),y={x:mz(de.x,q.o.position.x,vi_),y:mz(de.y,q.o.position.y,vi_),z:mz(de.z,q.o.position.z,vi_)},go=k<.72?Math.sin(PI*f):0,tp=reg(y.x,y.y+.02+.05*(1-go),y.z+.03+.03*(1-go));
  if(go>.75){q.p=1;una(E,'t'+i,()=>son(500+i*70,.03,.02,'square',300))}mano(P,0,punta(tp,.55,2.3),[.55,2.3,0],IND,w,[-.7,-.5,.1]);P.cabeza[0]+=.18*w*(k<.72);if(k>.76)una(E,'x',()=>kaching(...(S.vacia?['$0!',$L('NADA')]:[['½X',$L('MULTI')],['+$$',$L('CARGO')],[$L('IVA'),$L('MÁS IVA')],['$$$',$L('MÍO')]][Math.random()*4|0])));P.cabeza[2]+=.12*w*pul(k,.74,.8,.92,1);P.boca=Math.max(P.boca,.4*pul(k,.76,.82,.9,1))},
 // da vueltas a la manivela
 manivela(P,k,w,E){const a=en(k,.12,.85)*PI*6,u=.062;S.mo=a;const r=reg(-.215,-.02+Math.cos(a)*u,.11+Math.sin(a)*u);mano(P,0,[r[0]-.035,r[1],r[2]-.06],[0,0,PI/2],.85,w,[-.9,-.2,-.3]);P.torso[0]+=Math.sin(a)*.04*w;P.torso[1]+=.12*w;P.cabeza[2]+=Math.sin(a)*.05*w;if(k>.82)una(E,'x',()=>{kaching(S.vacia?'$0!':'+3%',S.vacia?$L('NADA'):$L('CUOTA'))});for(let i=1;i<6;i++)if(a>i*PI)una(E,i,()=>son(240,.03,.018,'square',160))},
 // abre el cajón, saca una moneda, la mira y la guarda
 cajon(P,k,w,E){S.go=pul(k,.1,.24,.86,.96);una(E,'a',()=>son(180,.12,.03,'sawtooth',90));const d=reg(-.05,-.09,.33),a=reg(-.1,.2,.33),t=en(k,.34,.5)*(1-en(k,.72,.84)),p=mix(d,a,t);S.mn=k>.33&&k<.82&&!S.vacia?1:0;mano(P,0,punta(p,mz(1.0,.1,t),mz(.7,.9,t),.14),[mz(1,.1,t),mz(.7,.9,t),0],PINZA,w,[-.9,.0,-.1]);P.cabeza[0]+=w*mz(.3,.12,t);P.cabeza[2]+=.14*w*t;P.torso[0]+=.06*w;if(k>.9)una(E,'c',()=>son(120,.08,.035,'square',70))},
 // muerde una moneda de oro
 muerde(P,k,w,E){const b=loc(S.R.cabeza,0,.043,.135),t=pul(k,.14,.3,.66,.8),d=[b[0]-.12,b[1]-.02,b[2]+.16],p=mix(d,b,t);S.mn=1;mano(P,0,punta(p,-.35,1.1,.125),[-.35,1.1,.5],PINZA,w,[-.9,-.4,.1]);const m=pul(k,.3,.34,.6,.66);P.boca=Math.max(P.boca,.5*pul(k,.16,.28,.31,.35));P.cabeza[1]+=Math.sin(k*46)*.09*m;P.cabeza[2]+=.16*m;if(k>.34)una(E,'x',()=>son(1200,.05,.025,'square',700));if(k>.7){P.cabeza[0]+=.12*w;P.cabeza[2]-=.15*w}},
 // cuenta con los dedos
 cuenta(P,k,w){const n=k*6.5,c=[3,2,1,0,4].map((_,j)=>j==4?mz(.9,.05,en(n,4.2,4.6)):mz(.95,.04,en(n,.6+(3-j)*.9,1+(3-j)*.9)));const b=Math.abs(Math.sin(n*PI))*.015;mano(P,0,[-.24,1.3+b,.4],[-1.25,.35,.1],c,w,[-.8,-.6,.1]);P.cabeza[2]+=.13*w;P.cabeza[1]-=.25*w;P.cabeza[0]+=.1*w+Math.sin(n*PI)*.03*w;P.boca=Math.max(P.boca,.18*w*(Math.sin(n*PI*2)>0))},
 // se frota las manos alrededor del taco
 frota(P,k,w){const s=Math.sin(k*34)*.035;mano(P,1,[.24,1.2,.33],[0,-.25,-PI/2],.95,w,[.8,-.4,-.3]);mano(P,0,[.13+s*.4,1.225+s,.4],[.1,.95,1.2],[.45,.4,.4,.35,.3],w,[-.8,-.3,.3]);P.torso[0]+=.08*w;P.cabeza[2]+=Math.sin(k*17)*.06*w;P.cabeza[0]+=.05*w;P.boca=Math.max(P.boca,.22*w)},
 // palma arriba: paga
 cobra(P,k,w){const c=.12+.75*Math.pow(Math.max(0,Math.sin(k*19)),1.5);mano(P,0,[-.2,1.16,.5],[-.15,.15,PI*.98],[c,c*.95,c*.85,c*.75,.15],w,[-.8,-.7,-.1]);P.torso[0]+=.1*w;P.cabeza[2]-=.16*w;P.cabeza[0]-=.06*w},
 // tira una moneda a la mesa: compra
 compra(P,k,w,E){const t=.36,b=en(k,.2,t),p=[-.2,1.18+.09*b-.05*pul(k,.1,.22,.26,t),.42];S.mn=k<t?1:0;mano(P,0,p,[-.35,.35,.5+.9*(1-b)],k<t?[.9,.85,.8,.7,.75]:[.2,.15,.15,.15,.1],w,[-.8,-.5,0]);if(k>t)una(E,'x',()=>{son(1900,.2,.03,'triangle',2300);const m=S.vo[0];const q=loc(S.R.brazos[0].muneca,.02,-.03,.12);S.v.set((Math.random()-.5)*.5,.02,(Math.random()-.5)*.9);S.R.raiz.worldToLocal(S.v);const T_=.75;m.v=1.5;m.p=q;m.d=[(S.v.x-q[0])/T_,(S.v.y-q[1])/T_+4.9*T_*.6,(S.v.z-q[2])/T_];m.s=26;m.r=0;m.pi=S.v.y});if(k>.7)una(E,'y',()=>kaching('-12',$L('MÍA')));P.cabeza[0]-=.2*w*pul(k,t,.46,.55,.7);P.torso[0]+=.05*w;P.boca=Math.max(P.boca,.35*pul(k,.72,.8,.92,1))},
 // abraza la caja
 abraza(P,k,w,E){S.go=0;const s=Math.sin(k*40)*.004;mano(P,0,reg(-.1,.03+s,.275),[0,PI/2,PI/2],[.35,.3,.3,.4,.2],w,[-.9,.1,.5]);const c=reg(.21,.02,.12);mano(P,1,[c[0]+.03,Math.max(1.06,c[1]),c[2]],[0,-.2,-PI/2],.95,w,[.8,-.6,-.3]);P.torso[1]-=.38*w;P.torso[0]+=.16*w;P.cabeza[1]+=.3*w;P.cabeza[0]-=.12*w;P.cad[1]-=.03*w;P.cabeza[2]+=Math.sin(k*30)*.03*w;P.boca=Math.max(P.boca,.3*pul(k,.1,.2,.3,.5));una(E,'x',()=>son(110,.09,.03,'square',70))},
 // regaña con el índice: multa
 multa(P,k,w){mano(P,0,[-.22+Math.sin(k*32)*.035,1.34,.38],[-1.15,.2,Math.sin(k*32)*.35],IND,w,[-.8,-.6,.1]);P.cabeza[1]+=Math.sin(k*32+1)*.1*w;P.cabeza[2]+=.1*w;P.torso[0]+=.06*w},
 // se asoma, desconfiada
 sospecha(P,k,w){const l=Math.sin(k*2*PI);P.torso[0]+=.17*w;P.torso[1]+=l*.2*w;P.cabeza[1]+=l*.35*w;P.cabeza[2]+=l*.12*w;P.cad[2]+=.03*w;S.ent=Math.max(S.ent,.55*w);mano(P,0,reg(-.02,.16,.1),[.1,.9,.2],.35,w,[-.9,.1,.1])},
 carcajada(P,k,w,E){risa(P,k,w,34);const c=loc(S.R.torso,-.13,.16,.42);mano(P,0,[c[0],c[1]+Math.sin(k*34)*.012,c[2]],[.2,.8,.6],[.4,.4,.35,.3,.3],w,[-.9,-.1,.2])},
 // el cajón se abre solo y está vacío
 vacio(P,k,w,E){S.vacia=1;S.lle=0;S.go=en(k,.02,.1);una(E,'x',()=>{kaching('$0!',$L('VACÍA'));son(90,.3,.05,'sawtooth',50)});const s=k<.7?Math.sin(k*34)*.07:0;mano(P,0,punta(reg(-.03+s,-.12,.34),1.05,.5,.15),[1.05,.5,0],[.5,.4,.5,.4,.3],w*(1-en(k,.7,.8)),[-.9,0,0]);P.cabeza[0]+=.34*w*(1-en(k,.68,.8));P.cabeza[1]+=s*3*w;P.boca=Math.max(P.boca,.8*pul(k,.7,.78,.92,1));P.torso[0]+=.08*w},
 // se hunde sobre la caja
 hunde(P,k,w,E){S.finq=1;S.go=1;S.vacia=1;S.lle=0;una(E,'x',()=>{S.letrero('NO$',$L('PAGADO'));S.bo=1;S.bt=S.t+3;for(let i=0;i<9;i++)suelta(loc(S.R.torso,(i-4)*.02,.36,.14),[(Math.random()-.5)*.8,.5+Math.random()*.6,.3+Math.random()*.5]);son(220,.7,.03,'triangle',60)});P.cabeza[1]+=Math.sin(k*14)*.2*w;P.boca=Math.max(P.boca,.5*pul(k,.02,.12,.3,.5))},
 // el cajón escupe monedas
 lluvia(P,k,w,E){S.go=pul(k,.04,.1,.93,1);risa(P,k,w,40);una(E,'x',()=>kaching('$$$',$L('¡MÍO!')));const n=k*30|0;if(k>.08&&k<.8)una(E,'m'+n,()=>{suelta(reg((Math.random()-.5)*.2,-.11,.33),[(Math.random()-.5)*1.3,1.9+Math.random()*1.1,.35+Math.random()*.9]);if(n%3==0)son(1500+Math.random()*900,.06,.015,'triangle',1800)});mano(P,0,[-.4,1.52+Math.sin(k*22)*.05,.24],[-.9,-.3,.4],[.15,.1,.1,.15,.1],w,[-.9,-.5,-.2]);mano(P,1,[.38,1.2+Math.sin(k*22)*.03,.2],[0,0,-PI/2],.95,w);P.torso[0]-=.08*w}
};

// un gesto cortado para tirar: lo que quedaba de él se va en 0,35 s. guarda() en cada gesto, resta() al final de la capa
const canal=P=>[P.cad,P.cadR,P.torso,P.cuello,P.cabeza,P.mano[0].p,P.mano[0].r,P.mano[0].codo,P.mano[1].p,P.mano[1].r],guarda=(P,E,b)=>{E.qda={t:E.t,d:canal(P).map((a,i)=>a.map((v,j)=>v-b[i][j]))}},
 resta=(P,E)=>{const q=E.qda,u=q&&!E.gesto?1-su((E.t-q.t)/.35):0;if(u>0)canal(P).forEach((a,i)=>a.forEach((v,j)=>{a[j]+=q.d[i][j]*u}))};
for(const n in gestos){const f=gestos[n];gestos[n]=(P,k,w,E)=>{const b=canal(P).map(a=>a.slice());f(P,k,w,E);guarda(P,E,b)}}

JEFES.banquera={medidas:{cintura:.92,torso:.44,hombro:.185,cuello:.085,brazo:.32,ante:.325,cadera:.085,muslo:.42,canilla:.4,pie:.08},sinPiernas:true,
 paso:.4,zancada:.5,alza:.3,pausa:5,cadaOcio:12,tiro:{inclina:.7,puente:.92,codoAgarre:[1,.65,-.25]},voz:{f:205,ty:'sawtooth',v:.016},cuerpo,gestos,
 capa(P,t,dt,E){S.t=t;S.mn=0;if(E.gesto&&E.apunta&&(E.meta==null||E.falta<.35))E.gesto=null;/* al llegar a tirar se corta el gesto; lo que quedaba se va de a poco */S.go=S.vacia?.35:0;S.mo=null;S.ent=0;const c=cl(E.v/.35),o=E.osc||0,ti=su(E.tiro),f=S.fin=mz(S.fin,S.finq?1:0,1-Math.exp(-dt*2));
  P.torso[0]+=.29+.03*c;P.cuello[0]+=.34;P.torso[2]-=o*.07*c;P.cadR[2]+=o*.045*c;P.cad[0]+=o*.022*c;P.torso[1]*=.7;P.cabeza[2]+=o*.05*c+Math.sin(t*.6)*.035;P.cabeza[1]+=Math.sin(t*.83)*.05-(E.my||0)*.36;P.cabeza[0]-=.32*(1-ti);
  // al tirar sube un poco la cadera para que la caja libre la mesa
  P.cad[1]+=.12*ti;P.cuello[0]-=.1*ti;
  // manos de avara: una siempre sobre la caja
  const q=Math.sin(t*2.3)*.5+.5;P.mano[0]={p:reg(-.205,-.015+Math.sin(t*1.1)*.008,.07),r:[.15,.12,1.35],cierre:[.35+q*.12,.32+q*.2,.3+(1-q)*.2,.28+(1-q)*.1,.25],codo:[-.35,-1,-.45]};
  P.mano[1].p=[.31,1.08+o*.015*c,.2];P.mano[1].codo=[.3,-1,-.5];
  resta(P,E);
  if(E.ev=='gana'&&E.t-E.evT>2.5)P.boca=Math.max(P.boca,.15);
  if(f>.01){P.cad[1]-=.08*f;P.cad[2]-=.07*f;P.torso[0]+=.12*f;P.cuello[0]+=.22*f;P.cabeza[0]+=.5*f;P.cabeza[1]*=1-f*.7;P.mano[0].p[1]-=.02*f;P.mano[1].p[1]-=.06*f}},
 pasa(ev,x,E){if(ev=='entra'){S.vacia=0;S.lle=1;S.finq=0;S.fin=0;S.letrero('½X',$L('DEBES'))}},
 al(t,dt,E,P,R){const s=S,ti=su(E.tiro),k8=1-Math.exp(-dt*10);dt=Math.min(dt,.05);
  // caja: se endereza contra la inclinación y sube al tirar
  s.caja.rotation.x=-P.torso[0]*mz(.72,1,ti);s.caja.rotation.z=-P.torso[2]*.7;const zc=.135-.02*cl(s.gx)+.045*ti,yc=(1.225-R.cad.position.y)/Math.cos(P.torso[0])+zc*Math.tan(P.torso[0]);/* altura fija sobre la baranda: el taco pasa por debajo */const ap=s.ap=mz(s.ap,(E.apunta?E.meta==null?E.tiro<.78:E.falta<.3:E.tiro>.2)?1:0,1-Math.exp(-dt*13));/* al bajar o subir el taco se aparta la caja hacia el otro lado y vuelve */s.caja.rotation.y=-.35*ap;s.caja.rotation.z-=.12*ap;s.caja.position.set(.045*ti-.27*ap,mz(.275+.055*cl(s.gx)+.085*s.fin,yc,ti)+.03*ap*ti+Math.abs(E.osc)*.004,zc);
  const go=E.estado=='tira'?0:s.go;s.gv+=((go-s.gx)*(go>s.gx?260:420)-s.gv*(go>s.gx?17:34))*dt;s.gx=cl(s.gx+s.gv*dt,0,1.08);s.gav.position.z=.247+s.gx*.145;s.gav.rotation.x=s.vacia?s.gx*.16:0;s.ll=mz(s.ll,s.lle,k8);s.mon.scale.setScalar(Math.max(.001,s.ll));
  if(s.mo!=null)s.ma=s.mo;else s.ma-=s.ma*(1-Math.exp(-dt*5))*(Math.abs(s.ma%(2*PI))>.02?0:1);s.man.rotation.x=s.ma;
  if(s.bo&&t-s.bt>(s.vacia?4:2.6))s.bo=0;for(let i=0;i<3;i++){const q=s.bo&&t-s.bt>i*.07?1:0,a=s.ba[i];s.ba[i]=mz(a,q,1-Math.exp(-dt*(q?22:9)));s.ban[i].position.y=.112+.064*s.ba[i]+(q?Math.sin((t-s.bt)*30)*.012*Math.exp(-(t-s.bt)*5):0)}
  for(const q of s.tec){q.p=Math.max(0,q.p-dt*7);const d=q.p*.012;q.o.position.y=q.y-q.b*d;q.o.position.z=q.z-q.a*d}
  // ojos: siguen lo que mira y parpadean; se entrecierran al desconfiar
  const pa=t%4.3<.13||t%11<.1?1:0,ce=Math.max(pa,s.ent,E.tiro*.35,s.fin*.6,E.gesto&&E.gesto.n=='carcajada'?.6:0);s.par_=mz(s.par_,ce,1-Math.exp(-dt*28));for(let i=0;i<2;i++){s.par[i].rotation.x=-.28+s.par_*.8;s.ojos[i].rotation.set(.05,Math.sin(t*.9)*.18+Math.sin(t*2.7)*.06,0)}
  // telas con inercia
  const c=Math.cos(E.yaw),n=Math.sin(E.yaw),X_=E.rx??E.x,Z_=E.rz??E.z,vx=(X_-(s.xa??X_))/Math.max(dt,.01),vz=(Z_-(s.za??Z_))/Math.max(dt,.01);s.xa=X_;s.za=Z_;const lx=vx*c-vz*n,lz=vx*n+vz*c;let dy=E.yaw-s.yp;dy=Math.atan2(Math.sin(dy),Math.cos(dy));s.yp=E.yaw;s.tv+=(-s.tw*70-s.tv*8)*dt;s.tw=cl(s.tw-dy*.75+s.tv*dt,-.6,.6);
  const pi=[0,1].map(i=>{const p=R.piernas[i],x=p.p[0]-X_,z=p.p[1]-Z_,X=x*c-z*n,Z=x*n+z*c;s.zap[i].position.set(X*.85,p.y,Z+.09);s.zap[i].rotation.set(p.al||0,(p.yaw||E.yaw)-E.yaw,0);return[X,Z,p.y]});
  for(let k=0;k<8;k++){const a=k*PI/4,sx=Math.sin(a),sz=Math.cos(a),H=s.H[k];let em=0;for(const q of pi){const d=q[0]*sx+q[1]*sz;em=Math.max(em,(d-.1)*.55+q[2]*.9)}em=cl(em,0,.12);const bx=cl(-lx*.11,-.09,.09)+sx*em+E.osc*.03*cl(E.v/.3)+Math.sin(t*1.3+k)*.004,bz=cl(-lz*.11,-.09,.09)+sz*em+P.cad[2]*.4;
   H[2]+=((bx-H[0])*95-H[2]*9)*dt;H[3]+=((bz-H[1])*95-H[3]*9)*dt;H[0]+=H[2]*dt;H[1]+=H[3]*dt;const b=a+s.tw;s.fal[k].position.set(Math.sin(b)*.3+H[0],.03+Math.max(0,em)*.12-s.fin*0,Math.cos(b)*.3+H[1]);s.fal[k].rotation.y=s.tw}
  s.vv+=((-lz*.25-(P.cabeza[0]+E.mp)*.5-s.vz)*80-s.vv*9)*dt;s.vz+=s.vv*dt;s.vw+=((E.osc*.09-dy/Math.max(dt,.01)*.05-s.vx)*80-s.vw*8)*dt;s.vx+=s.vw*dt;s.velo.rotation.set(cl(s.vz,-.5,.4),-E.my*.35,cl(s.vx,-.4,.4));
  // las mangas cuelgan hacia el piso
  for(let i=0;i<2;i++){const b=R.brazos[i].codo;b.getWorldQuaternion(s.qa).invert();s.v.set(0,-1,0).applyQuaternion(s.qa);s.v.y=0;s.vue[i].position.lerp(s.w.set(s.v.x*.052,-.17,s.v.z*.052),1-Math.exp(-dt*9))}
  // monedas en el aire
  let m=0;const im=s.im,mete=(p,rx,ry,rz)=>{s.m.compose(s.v.set(p[0],p[1],p[2]),s.qa.setFromEuler(s.e.set(rx,ry,rz)),s.uno);im.setMatrixAt(m++,s.m)};
  if(s.mn){R.brazos[0].muneca.updateMatrixWorld(true);const p=loc(R.brazos[0].dedos[3].b,.006,-.008,.036);mete(p,PI/2,0,.2)}
  for(const q of s.vo)if(q.v>0){q.v-=dt;q.d[1]-=9.8*dt*.6;for(let i=0;i<3;i++)q.p[i]+=q.d[i]*dt;q.r+=q.s*dt;const y=q.pi||(q.p[2]>.42?.87:.012);if(q.p[1]<y&&q.d[1]<0){q.p[1]=y;q.d[1]*=-.32;q.d[0]*=.5;q.d[2]*=.5;q.s*=.35;if(Math.abs(q.d[1])<.25){q.d[1]=q.d[0]=q.d[2]=0;q.r=0;q.s=0}}mete(q.p,q.r,q.r*.3,0)}
  im.count=m;im.visible=m>0;if(m)im.instanceMatrix.needsUpdate=true},
 reac:{entra:{g:'teclea',d:2.4},metes:['abraza','abraza','sospecha'],metesVarias:{g:'abraza',d:2.4},fallas:['carcajada','cobra','frota',{g:'teclea',d:2}],falta:{g:'multa',d:2},blanca:{g:'carcajada',d:2.2},tuOcho:{g:'sospecha',d:2.8},suTurno:['frota','cuenta'],mete:[{g:'teclea',d:1.9},{g:'manivela',d:2},{g:'cajon',d:2.4}],falla:['multa','sospecha'],suFalta:'abraza',suOcho:{g:'frota',d:2.2},jugada:{g:'compra',d:2.4},fase2:{g:'manivela',d:2.4},quiebra:{g:'vacio',d:3.4},gana:{g:'lluvia',d:4.6},pierde:{g:'hunde',d:3}},
 ocio:['teclea','manivela','cajon','muerde','cuenta','frota','cobra'],
 frases:{
  entra:[$L('Abrí una cuenta a tu nombre. Ya debe.'),$L('Pasa. Respirar aquí tiene comisión.'),$L('Tu multi vale la mitad. Es la tarifa.'),$L('La caja abre. Tu suerte cierra.')],
  metes:[$L('Eso lo voy a tener que declarar.'),$L('Disfrútalo. Es un adelanto.'),$L('Ay, mi caja. Mi cajita.'),$L('Lo anoto. Con intereses.'),$L('Gánalo tú, que yo lo guardo.'),$L('Cuidado, eso era casi mío.'),$L('Una bola. Menos gastos de manejo.'),$L('No te acostumbres a los números negros.')],
  metesVarias:[$L('¿Varias? Eso paga impuesto de lujo.'),$L('¡Despacio, que me descuadras la caja!'),$L('Tanta ganancia junta es sospechosa.'),$L('A eso le llamo fraude.')],
  fallas:[$L('Mala inversión.'),$L('Ese tiro no tenía fondos.'),$L('Fallar también genera comisión.'),$L('Tu crédito baja. Yo lo oigo.'),$L('Yo ahorro hasta el hilo. Tú, ni un tiro.'),$L('Eso se llama pérdida. Me encanta.'),$L('Cárgalo a tu cuenta. Ya lo hice.')],
  falta:[$L('Multa. Con recargo.'),$L('Las reglas también se cobran.'),$L('Firma aquí por los daños.'),$L('Falta tuya, ganancia mía.')],
  blanca:[$L('Hasta la blanca embargaste. Qué derroche.'),$L('Tiraste el capital por el hoyo.'),$L('Eso es enterrar los ahorros.'),$L('La blanca al hoyo. Ni yo cobro tan rápido.')],
  tuOcho:[$L('Te falta una cuota. La más cara.'),$L('La 8 no acepta pagos parciales.'),$L('No me cierres la cuenta todavía.')],
  suTurno:[$L('Permiso. Vengo a cobrar.'),$L('Ahora trabaja mi dinero.'),$L('Mira y aprende a ahorrar tiros.'),$L('Cuarenta años sin gastar un tiro.'),$L('Con calma. La mora corre sola.'),$L('A ver qué te puedo descontar.')],
  mete:[$L('Tres por ciento. Gracias por su pago.'),$L('Ka-ching. Qué música.'),$L('Depósito recibido.'),$L('Eso va a mi caja, no a la tuya.'),$L('Poquito a poco se vacía un bolsillo.'),$L('Cobrado, sellado y archivado.')],
  falla:[$L('Un gasto menor.'),$L('Lo deduzco de tus ganancias.'),$L('La mesa me debe una.'),$L('Bah. Error de redondeo.'),$L('Ese tiro lo pagas tú, igual.'),$L('Hasta los bancos tropiezan.')],
  suFalta:[$L('Eso no sale en el informe.'),$L('Costos operativos. Nada más.'),$L('Ni una palabra al auditor.')],
  suOcho:[$L('Queda la 8. Ve sacando la billetera.'),$L('Último cobro y cierro caja.'),$L('Una bola más y te embargo.')],
  jugada:[$L('Esta la compro yo. Sin recibo.'),$L('Todo tiene precio. Esa bola también.'),$L('Pago al contado. Me duele, pero pago.'),$L('Una menos para mí. Negocio redondo.')],
  fase2:[$L('Sube la tasa. Me quedo con el 25%.'),$L('De cada tiro, una parte es mía.'),$L('Leíste la letra chica, ¿verdad?')],
  quiebra:[$L('¿Vacía? No. ¡No! ¡Cuenta otra vez!'),$L('Mis ahorros. Mis cuarenta años.'),$L('Sin fondos. Yo. Qué vergüenza.')],
  gana:[$L('Cuenta saldada. La tuya, claro.'),$L('¡Todo mío! Hasta el cambio.'),$L('Fue un placer descontarte.')],
  pierde:[$L('Me dejaste en ceros.'),$L('Cierro la caja. Apaga la luz, que cuesta.'),$L('Llévatelo. Pero quiero recibo.')],
  ocio:[$L('Los intereses no duermen.'),$L('Pensar es gratis. Por ahora.'),$L('Diecisiete, dieciocho... me falta una.'),$L('Esta moneda es buena. Tú, no sé.'),$L('Cada minuto suma. Para mí.'),$L('Quien ahorra ríe último. Ja.'),$L('¿Oyes? Es tu saldo, bajando.'),$L('La luz de esta mesa la pago yo.')]}};
}
