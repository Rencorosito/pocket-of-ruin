// ============ EL COBRADOR ============
// Esqueleto alto de frac burdeos, chistera gastada y una pluma fuente gigante por taco (y por bastón).
// Toda la ropa y los huesos salen en pocas mallas "skinned": una por material para el cuerpo entero, más un solo contorno.
{
const V=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],D=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],U=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]},PI=Math.PI;
let T,h,B;const su=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},mz=(a,b,k)=>a+(b-a)*k,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const zona=(N,x,y,w,a)=>(u,v)=>[(x+.5+cl(u,0,1)*(w-1))/N,1-(y+.5+(1-cl(v,0,1))*(a-1))/N];
const voltea=t=>{t.p=[t.p[0],t.p[2],t.p[1]];t.u=[t.u[0],t.u[2],t.u[1]];return t};
// polígono plano en abanico; "de" = punto interior: la cara mira en dirección contraria (o hacia él con al=1)
const poli=(L,ps,uvf,de,al)=>{for(let i=1;i<ps.length-1;i++){const p=[ps[0],ps[i],ps[i+1]],n=X(V(p[1],p[0]),V(p[2],p[0]));if(Math.hypot(...n)<1e-9)continue;const c=[0,1,2].map(k=>(p[0][k]+p[1][k]+p[2][k])/3),mal=(D(n,V(c,de))<0)!==!!al,N=U(mal?n.map(v=>-v):n),t={p,u:p.map((q,j)=>uvf(q,N,j))};if(mal)voltea(t);L.push(t)}};
// tubo por estaciones [x,y,z,mitadAncho,mitadGrueso]; arriba = dirección del grueso; n lados
const tubo=(L,es,n,arriba,uv,gira=.5)=>{const R=es.map((s,i)=>{const a=es[Math.max(0,i-1)],b=es[Math.min(es.length-1,i+1)],t=U(V(b,a));let A=U(X(arriba,t)),B=U(X(t,A));return Array.from({length:n},(_,k)=>{const w=(k+gira)/n*6.2832,k4=n==4?1.414:1,c=Math.cos(w)*s[3]*k4,d=Math.sin(w)*s[4]*k4;return[s[0]+A[0]*c+B[0]*d,s[1]+A[1]*c+B[1]*d,s[2]+A[2]*c+B[2]*d]})}),m=es.length-1,Q=[];
 let vol=0;const tri=(a,b,c,ua,ub,uc)=>{vol+=D(a,X(b,c));Q.push({p:[a,b,c],u:[ua,ub,uc]})};
 const o=es[0];for(let i=0;i<m;i++)for(let k=0;k<n;k++){const j=(k+1)%n,a=R[i][k],b=R[i][j],c=R[i+1][j],d=R[i+1][k],u0=k/n,u1=(k+1)/n,v0=i/m,v1=(i+1)/m;tri(a,b,c,uv(u0,v0),uv(u1,v0),uv(u1,v1));tri(a,c,d,uv(u0,v0),uv(u1,v1),uv(u0,v1))}
 for(let k=1;k<n-1;k++){tri(R[0][0],R[0][k+1],R[0][k],uv(.2,.02),uv(.5,.02),uv(.8,.02));tri(R[m][0],R[m][k],R[m][k+1],uv(.2,.98),uv(.5,.98),uv(.8,.98))}
 if(vol<0)Q.forEach(voltea);L.push(...Q)};

const mueve=(L,f)=>L.map(t=>({p:t.p.map(f),u:t.u})),esp=es=>es.map(s=>[-s[0],...s.slice(1)]);
const elip=(es,uv)=>(L,n=14)=>{for(let j=0;j<es.length-1;j++)for(let i=0;i<n;i++){const f=(e,k)=>{const[y,rx,rz,zc=0,a0=0,a1=2*PI]=e,a=a0+(a1-a0)*k/n;return[Math.sin(a)*rx,y,Math.cos(a)*rz+zc]},a=es[j],b=es[j+1],p=[f(a,i),f(a,i+1),f(b,i+1),f(b,i)];poli(L,p,q=>{const c=p.indexOf(q);return uv((i+(c==1||c==2))/n,(j+(c>1))/(es.length-1),q)},[0,(a[0]+b[0])/2,((a[3]||0)+(b[3]||0))/2])}};

function cuerpo(h_,R){h=h_;T=h.THREE;B={};const az=h.azar,M=R.M;
 const hu=[],PZ=[];const id=o=>{let i=hu.indexOf(o);return i<0?hu.push(o)-1:i};
 const ES=[1,1.1,1.06],pv=[0,.035,.02];
 // pieza: articulación, triángulos, material, grueso del contorno (0 = sin él)
 const pon=(o,L,m,w=1)=>{if(o==R.cabeza)L=L.esc?L:mueve(L,p=>p.map((x,i)=>x*ES[i]));if(o==R.mandibula)L=mueve(L,p=>p.map((x,i)=>(x+pv[i])*ES[i]-pv[i]));PZ.push([id(o),L,m,w])};
 const mez=(a,b,k)=>a.map((x,i)=>x+(b[i]-x)*k),rgb=c=>`rgb(${c.map(x=>Math.max(0,Math.min(255,x|0))).join()})`;
 const HU=[226,212,172],MU=[116,88,58],NE=[16,14,9];
 const FX=x=>(x+.162)/.324*72,FY=y=>(.315-y)/.414*92; // cara: 4.5 mm por pixel
 const hueso=h.px(256,256,(g)=>{
  const P=(x,y,c)=>{g.fillStyle=rgb(c);g.fillRect(x,y,1,1)};
  const gr=[];for(let i=0;i<4096;i++)gr.push(az(-1,1));const ru=(x,y)=>gr[((x>>2)*7+(y>>2)*61)&4095]*10+gr[((x>>1)*13+(y>>1)*37)&4095]*9+gr[(x*3+y*97)&4095]*6;
  for(let y=0;y<256;y++)for(let x=0;x<256;x++)P(x,y,HU.map(v=>v+ru(x,y)));
  // cara de frente
  const oj=(x,y)=>{const ax=Math.abs(x);return Math.max(Math.abs(ax-.064)/.043,Math.abs(y-.131)/.038)};
  for(let j=0;j<92;j++)for(let i=0;i<72;i++){const x=(i+.5)/72*.324-.162,y=.315-(j+.5)/92*.414,ax=Math.abs(x);let c=HU.map(v=>v+ru(i,j)*1.1),k=0;
   const o=oj(x,y);if(o<1.28)k=Math.max(k,.62*(1.28-o)/.28);if(y<.05&&y>.02)k=Math.max(k,.3+.5*(ax>.056)*1);
   const nz=Math.hypot(ax/.03,(y-.075)/.045);if(nz<1.15)k=Math.max(k,.5*(1.15-nz)/.6);
   if(y>.2)k=Math.max(k,Math.min(.6,(y-.2)*12));if(ax>.115&&y>.12)k=Math.max(k,.32);
   if(y<-.028&&y>-.044)k=Math.max(k,.4);if(y<-.07)k=Math.max(k,.3);
   if(y>.17&&y<.186&&ax>.03&&ax<.1)k=-.22;if(y>.074&&y<.09&&ax>.085)k=-.2;if(y<-.05&&y>-.064&&ax<.03)k=-.15;
   c=k<0?mez(c,[255,246,214],-k*2):mez(c,MU,k);P(i,j,c)}
  const raya=(pts,al=.75)=>{for(let s=0;s<pts.length-1;s++){const[a,b]=pts[s],[c,d]=pts[s+1],n=Math.ceil(Math.max(Math.abs(c-a),Math.abs(d-b)))||1;for(let i=0;i<=n;i++){const x=Math.round(a+(c-a)*i/n),y=Math.round(b+(d-b)*i/n);g.fillStyle=`rgba(58,36,20,${al})`;g.fillRect(x,y,1,1)}}};
  const rc=(...q)=>raya(q.map(([x,y])=>[FX(x),FY(y)]));
  rc([.045,.25],[.052,.222],[.040,.207],[.05,.192],[.044,.178]);rc([.052,.222],[.07,.212],[.076,.2]);rc([-.112,.215],[-.098,.2],[-.103,.185]);rc([-.09,.088],[-.082,.074],[-.088,.062]);rc([.03,-.05],[.024,-.062],[.029,-.078]);
  // manchas viejas
  for(const[x,y,w,a,k]of[[-.07,.205,5,3,.28],[.1,.2,4,4,.25],[-.02,.19,3,2,.2],[-.055,-.066,5,3,.3],[.11,.085,3,3,.25]]){g.fillStyle=`rgba(120,74,40,${k})`;g.fillRect(FX(x)|0,FY(y)|0,w,a);g.fillRect((FX(x)|0)+1,(FY(y)|0)-1,w-2,a+2)}
  // cara de lado (x=76..148): z -.17...155
  for(let j=0;j<92;j++)for(let i=0;i<72;i++){const y=.315-(j+.5)/92*.414;let k=y>.2?Math.min(.6,(y-.2)*12):y<.05&&y>0?.35:0;P(76+i,j,mez(HU.map(v=>v*.95+ru(i+9,j)),MU,k))}
  raya([[96,30],[99,36],[97,41],[102,47],[101,52]]);raya([[99,36],[106,39]]);
  // hueso largo (152..184 x 0..64): puntas sucias, vetas y grietas
  for(let j=0;j<64;j++)for(let i=0;i<32;i++){const e=Math.min(j,63-j)/63;let k=e<.05?.62:e<.12?.34:e<.17?.12:0;if(i%16>12&&k<.3)k+=.2;P(152+i,j,mez(HU.map(v=>v+ru(i,j+100)),MU,k))}
  raya([[158,18],[159,26],[157,31]],.6);raya([[172,36],[171,43],[174,50]],.6);raya([[180,14],[179,20]],.5);
  // costilla (188..220 x 0..32): arriba clara, abajo sucia
  for(let j=0;j<32;j++)for(let i=0;i<32;i++){const s=i%8;P(188+i,j,mez(HU.map(v=>v+4+ru(i+50,j)),MU,(s>5?.3:0)+(j<5?.45:j<9?.2:0)+(j>28?.3:0)))}
  // diente (224..232 x 0..14): raíz oscura y borde
  for(let j=0;j<14;j++)for(let i=0;i<8;i++){let k=(i==0||i==7)?.5:0;if(j<3)k=Math.max(k,.62-j*.18);if(j==13)k=.3;P(224+i,j,mez([240,229,190].map(v=>v+ru(i,j)*.6),[104,74,40],k))}
  // hueco (236..252 x 0..32): del borde sucio a negro
  for(let j=0;j<32;j++)for(let i=0;i<16;i++)P(236+i,j,j<5?mez(MU,NE,.2+j*.12):mez([44,24,14],[12,6,4],Math.min(1,(j-5)/9)));
  // párpado (188..220 x 40..64)
  for(let j=0;j<24;j++)for(let i=0;i<32;i++)P(188+i,40+j,j>20?[40,22,13]:j==18&&i>4&&i<27?mez(HU,MU,.9):mez(HU.map(v=>v*.74+ru(i,j+30)*.6),MU,j<4?.75-j*.1:j<9?.34:.2+(i<4||i>27?.3:0)));
 });
 const ZL=zona(256,152,0,32,64),ZC=zona(256,188,0,32,32),ZD=zona(256,224,0,8,14),ZH=zona(256,236,0,16,32),ZP=zona(256,188,40,32,24);
 const uCara=(dx=0,dy=0,dz=0)=>(p,n)=>{const x=p[0]+dx,y=p[1]+dy,z=p[2]+dz;return n[2]<-.2||Math.abs(n[0])>Math.abs(n[2])*1.5?[(76.5+(z+.17)/.325*71)/256,1-Math.max(.5,Math.min(91.5,FY(y)))/256]:[Math.max(.5,Math.min(71.5,FX(x)))/256,1-Math.max(.5,Math.min(91.5,FY(y)))/256]};
 const negro=()=>ZH(.5,.02);


 // =============== TELAS: un atlas de 256 ===============
 const FXx=x=>(x+.19)/.38*96,FYy=y=>(.5-y)/.6*128;
 const tela=h.px(256,256,g=>{const q=[];for(let i=0;i<4096;i++)q.push(az(-1,1));const n=(x,y,s,k=0)=>q[(((x/s)|0)*17+((y/s)|0)*71+k)&4095],P=(x,y,c)=>{g.fillStyle=rgb(c);g.fillRect(x,y,1,1)};
  const llena=(x0,y0,w,a,f)=>{for(let y=0;y<a;y++)for(let x=0;x<w;x++)P(x0+x,y0+y,f(x,y))};
  // paño burdeos: pliegues, polvo y brillo gastado
  llena(0,0,128,128,(x,y)=>{let c=[74,23,50];const pl=Math.sin(x*.42+Math.sin(y*.05)*2.2)*.5+Math.sin(x*.17+y*.03)*.5;c=c.map((v,i)=>v*(1+pl*.17)+n(x,y,1,3)*6+n(x,y,3,9)*6);if(pl>.72)c=mez(c,[142,56,78],.3);if(n(x,y,6,21)>.8)c=mez(c,[48,14,32],.35);if(y>116)c=mez(c,[46,14,28],(y-116)/16);return c});
  // delantera: chaleco, camisa en V
  llena(128,0,96,128,(x,y)=>{const X_=(x+.5)/96*.38-.19,Y=.5-(y+.5)/128*.6,ax=Math.abs(X_),v=(Y-.215)*.36;let c;
   if(Y>.215&&ax<v){c=[196,188,168].map(k=>k+n(x,y,2,5)*8);if(ax>v-.008)c=[150,138,120];if(x%6==0)c=c.map(k=>k-14)}
   else if(Y>.2&&ax<v+.034&&Y<.46){c=[104,56,48].map(k=>k+n(x,y,2,1)*8);if(ax>v+.028||ax<v+.006)c=[196,150,74]}
   else{c=[82,44,42].map(k=>k+n(x,y,1,7)*6+n(x,y,4,2)*7);if((x+y)%6==0&&(x-y+96)%6==0)c=[150,104,62];if(ax<.003)c=[44,22,22];if(Math.abs(Y-.06)<.004&&ax>.045&&ax<.11)c=[196,150,74];if(Y<.055&&Y>.03&&ax>.045&&ax<.11)c=c.map(k=>k*.8)}
   if(ax>.13)c=mez(c,[34,14,20],.5);return c});
  // solapa bordada en oro
  llena(0,128,64,96,(x,y)=>{const s=16,cx=(x%s)-7.5,cy=((y+((x/s|0)%2)*8)%s)-7.5,r=Math.hypot(cx,cy),a=Math.atan2(cy,cx),e=Math.abs(((r-a*1.1+20)%4.2)-2.1);let c=[74,26,34].map(v=>v+n(x,y,2)*8);if(e<.95&&r<7.6)c=[206,158,76].map(v=>v+n(x,y,1,4)*22);else if((x+y*3)%11==0)c=[150,106,54];return c});
  // pantalón negro con raya fina
  llena(64,128,48,64,(x,y)=>{let c=[50,47,56].map(v=>v+n(x,y,1)*4+n(x,y,5,3)*6);if(x%8==0)c=[78,72,80];if(y<4||y>60)c=c.map(v=>v*.7);return c});
  llena(112,128,16,16,(x,y)=>[196,188,170].map(v=>v+n(x,y,2,5)*9));                       // camisa
  llena(112,146,16,16,(x,y)=>[128,30,46].map((v,i)=>v+(x%4==0?16:0)+n(x,y,1,8)*5));          // forro de raso
  llena(112,164,16,28,(x,y)=>(x+y)%5==0?[128,132,150]:[56,58,72].map(v=>v+n(x,y,2)*6));      // corbata
  // fieltro de la chistera
  llena(130,128,64,64,(x,y)=>{let c=[76,63,62].map(v=>v+n(x,y,1)*5+n(x,y,4,7)*8);const b=Math.sin(x/64*2*PI*3)*.5+.5;c=mez(c,[118,100,94],b*.34);if(y<3)c=[168,150,134];if(n(x,y,3,33)>.86)c=mez(c,[58,46,42],.5);return c});
  for(const p of[[[140,140],[143,148],[141,156],[145,160]],[[176,170],[172,176],[174,184]]])for(let i=0;i<p.length-1;i++)for(let k=0;k<9;k++){g.fillStyle='rgba(44,32,30,.8)';g.fillRect(mz(p[i][0],p[i+1][0],k/9)|0,mz(p[i][1],p[i+1][1],k/9)|0,1,1)}
  llena(196,128,48,12,(x,y)=>y==0||y==11?[60,20,26]:[138,52,52].map(v=>v+n(x,y,2)*8-(y>7?18:0)));  // cinta
  llena(196,142,48,10,(x,y)=>[88,72,70].map(v=>v+n(x,y,2)*8+(y<2?44:0)));                       // ala
  llena(196,154,16,16,(x,y)=>[40,28,30].map(v=>v+n(x,y,2)*5));                                   // por dentro
  // libreta: hojas con cuentas y tapa
  llena(0,226,48,30,(x,y)=>{let c=[158,144,112].map(v=>v+n(x,y,3)*6);if(y%5==3&&x>4&&x<44)c=mez(c,[90,110,140],.45);if(Math.abs(x-24)<1.5)c=[150,128,92];if(y%5==1&&x>5&&x<20+n(1,y,1)*4)c=[52,40,40];if(y%5==1&&x>28&&x<40)c=n(x,y,1)>0?[60,44,40]:c;if(y%10==6&&x>36&&x<42)c=[176,36,28];return c});
  llena(50,226,16,16,(x,y)=>[96,58,34].map(v=>v+n(x,y,2)*8));
  // billete
  llena(68,226,40,20,(x,y)=>{const e=Math.min(x,y,39-x,19-y);let c=e<1?[60,84,52]:e<2?[196,206,160]:[122,158,100].map(v=>v+n(x,y,1)*10);const r=Math.hypot((x-19.5)/1.15,y-9.5);if(r<6)c=[206,214,168];if(r<4.2)c=[84,112,70];return c});
  // papel del embargo
  g.fillStyle='#8f7f58';g.fillRect(112,200,64,48);g.fillStyle='#4a3c26';for(let y=0;y<4;y++)g.fillRect(118,205+y*4,40-(y*13%17),1);g.save();g.translate(144,230);g.rotate(-.14);g.strokeStyle=g.fillStyle='#a01008';g.lineWidth=2;g.strokeRect(-28,-9,56,18);g.font='bold 12px monospace';g.textAlign='center';g.textBaseline='middle';g.fillText($L('EMBARGO'),0,1,52);g.restore();
  llena(180,200,16,16,(x,y)=>[122,46,30].map(v=>v+n(x,y,2)*10));                                 // madera del sello
 });
 const z=(...a)=>zona(256,...a),TA=z(0,0,128,128),TB=z(0,128,64,96),TP=z(64,128,48,64),TC=z(112,128,16,16),TF=z(112,146,16,16),TK=z(112,164,16,28),TS=z(130,128,64,64),TV=z(196,128,48,12),TW=z(196,142,48,10),TI=z(196,154,16,16),TL=z(0,226,48,30),TT_=z(50,226,16,16),T$=z(68,226,40,20),TE=z(112,200,64,48),TM=z(180,200,16,16),TN=(x,y)=>[(128+cl(FXx(x),.5,95.5))/256,1-cl(FYy(y),.5,127.5)/256];
 const MH=h.mat('cob_hueso',{color:'#e6dcc6',map:hueso,roughness:.75}),MT=h.mat('cob_tela',{color:'#ffffff',map:tela,roughness:.88}),MO=h.mat('cob_oro',{color:'#dca545',metalness:.45,roughness:.36,emissive:'#5a3408',emissiveIntensity:.45,envMapIntensity:1.1}),MN=h.mat('cob_laca',{color:'#24212b',metalness:.25,roughness:.22,envMapIntensity:1.3});
 const u0=()=>[.5,.5];
 const bola=(L,x,y,Z,r,uv=u0,n=6,rz=r)=>tubo(L,[[x,y-r*.92,Z,r*.4,r*.4],[x,y-r*.4,Z,r*.95,rz*.95],[x,y+r*.4,Z,r*.95,rz*.95],[x,y+r*.92,Z,r*.4,r*.4]],n,[0,0,1],uv);
 // tubo de grueso parejo que sigue una lista de puntos
 const cordon=(L,ps,r,n=4,uv=u0)=>tubo(L,ps.map(p=>[...p,r,r]),n,[.13,.2,1],uv);
 // =============== CALAVERA ===============
 {const L=[],uf=uCara(),de=[0,.12,-.04],esq=p=>[-p[0],p[1],p[2]];
 const v={T0:[0,.287,.055],T1:[.06,.285,.05],T2:[.1,.278,.012],F0:[0,.232,.122],F1:[.058,.232,.113],F2:[.106,.23,.076],F3:[.13,.225,.005],
  B0:[0,.176,.143],B1:[.03,.178,.149],B2:[.074,.186,.148],B3:[.112,.177,.122],B4:[.13,.17,.07],
  S0:[.024,.147,.137],S1:[.037,.163,.143],S2:[.084,.170,.140],S3:[.106,.156,.122],S4:[.107,.118,.113],S5:[.090,.095,.124],S6:[.043,.092,.133],S7:[.023,.110,.133],
  N0:[0,.15,.143],N1:[0,.107,.160],N2:[.013,.086,.150],NB:[.022,.060,.142],N4:[0,.066,.148],N5:[0,.045,.153],
  Ca:[.054,.066,.139],Cb:[.08,.074,.135],C1:[.112,.094,.121],C2:[.135,.108,.078],C3:[.139,.082,.072],C4:[.098,.055,.114],C5:[.122,.060,.082],
  Mb:[.022,.046,.145],M1:[.049,.044,.134],M0:[0,.018,.140],Mc:[.024,.018,.137],Md:[.053,.021,.119],H1:[.084,.052,.055],H2:[.060,.024,.080],
  E0:[.131,.18,-.01],E1:[.132,.1,-.012],E2:[.132,.08,-.012]};
 const caras='T0 T1 F1 F0|T1 T2 F2 F1|T2 F3 F2|F0 F1 B1 B0|F1 B2 B1|F1 F2 B3 B2|F2 F3 B4 B3|B0 B1 S1 S0 N0|B1 B2 S2 S1|B2 B3 S3 S2|S3 B3 B4 C2 S4|N0 S0 S7 N1|N1 S7 S6 N2|N2 S6 NB|S6 S5 Cb Ca|NB S6 Ca M1 Mb|S5 S4 C1 Cb|S4 C2 C1|C1 C2 C3|C1 C3 C5 C4|C1 C4 Cb|Cb C4 Ca|Mb N5 M0 Mc|Mb Mc Md M1|NB N4 N5 Mb|B4 F3 E0|B4 E0 E1 C2|C2 E1 E2 C3|C3 E2 H1 C5'.split('|').map(s=>s.split(' ').map(k=>v[k]));
 const osc='C4 C5 H1|C4 H1 H2 Ca|Ca H2 Md M1'.split('|').map(s=>s.split(' ').map(k=>v[k]));
 for(const s of[0,1]){const f=s?q=>q.map(esq):q=>q;for(const c of caras)poli(L,f(c),uf,de);for(const c of osc)poli(L,f(c),(p)=>ZH(.5,p[2]>.1?.93:.7),[0,.12,.06]);
  // cuencas: borde → hundido → fondo
  const b=f([0,1,2,3,4,5,6,7].map(i=>v['S'+i])),cx=(s?-1:1)*.065,cy=.131,an=(k,z)=>b.map(p=>[cx+(p[0]-cx)*k,cy+(p[1]-cy)*k,z?z:p[2]-.012]),a=an(.9),c=an(.66,.062);
  for(let i=0;i<8;i++){const j=(i+1)%8,ce=[cx,cy,.11];poli(L,[b[i],b[j],a[j],a[i]],(p,n,q)=>ZH(.5,.96),ce,1);const p4=[a[i],a[j],c[j],c[i]];poli(L,p4,p=>ZH(.5,p[2]>.08?.8:.35),ce,1);poli(L,[c[i],c[j],[cx,cy,.058]],()=>ZH(.5,.2),ce,1)}}
 {const n=[v.N1,v.N2,v.NB,v.N4,esq(v.NB),esq(v.N2)],fo=n.map(p=>[p[0]*.7,p[1]*.9+.008,.09]);for(let i=0;i<6;i++){const j=(i+1)%6;poli(L,[n[i],n[j],fo[j],fo[i]],p=>ZH(.5,p[2]>.12?.78:.1),[0,.075,.12],1);poli(L,[fo[i],fo[j],[0,.075,.088]],negro,[0,.075,.12],1)}}
 // bóveda del cráneo
 const W=12,H=7,pt=(i,j)=>{const a=i/W*6.2832,b=j/H*Math.PI,s=Math.sin(b);let x=Math.sin(a)*s*.128,y=.172+Math.cos(b)*.133,z=-.02+Math.cos(a)*s*.138;if(y<.24)z=Math.min(z,.046);if(y<.1)x*=.82;return[x,Math.max(.045,y),z]};
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const p=[pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)];poli(L,j==0?[p[0],p[2],p[3]]:p,(q,n)=>q[2]>.03&&q[1]<.2?negro():uf(q,n),[0,.17,-.02])}
 // boca por dentro: negro, detrás de los dientes
 poli(L,[[-.088,.05,.036],[.088,.05,.036],[.084,-.05,.026],[-.084,-.05,.026]],negro,[0,0,-.2]);poli(L,[[-.055,.022,.112],[.055,.022,.112],[.075,.03,.03],[-.075,.03,.03]],negro,[0,.2,.06]);
 pon(R.cabeza,L,MH)}
 // dientes: arriba en la calavera, abajo en la mandíbula
 const ar=[[.0098,.139,.06,.0185],[.0285,.134,.3,.0178],[.0445,.121,.75,.016],[.0545,.104,1.15,.0155]];
 const diente=(L,x,z,ry,w,y0,y1,s,o,abajo)=>{const c=Math.cos(ry*s),q=Math.sin(ry*s),f=(a,y,d)=>[s*x+o[0]+a*c+d*q,y+o[1],z+o[2]-a*q+d*c],a=w/2-.0007,P=[],k=.86;for(const[y,e,d]of[[y0,k,.005],[y0+(y1-y0)*.6,1,.0075],[y1,.93,.005]])P.push([f(-a*e,y,d),f(a*e,y,d),f(a*e,y,-.007),f(-a*e,y,-.007)]);const ce=f(0,(y0+y1)/2,0);for(let r=0;r<2;r++)for(let i=0;i<4;i++){const j=(i+1)%4,V0=[1,.45,0][r],V1=[1,.45,0][r+1],uu=[[0,V0],[1,V0],[1,V1],[0,V1]];const t=[P[r][i],P[r][j],P[r+1][j],P[r+1][i]];poli(L,t,p=>{const n=t.indexOf(p);return ZD(...(i==0?uu[n]:[.1,uu[n][1]]))},ce)}poli(L,P[2],()=>ZD(.5,.25),ce)};
 {const L=[];for(const s of[-1,1])ar.forEach(([x,z,r,w],i)=>diente(L,x,z,r,w,.024+i*.001,-.0075+i*.003,s,[0,0,0]));pon(R.cabeza,L,MH)}
 // =============== MANDÍBULA ===============
 {const o=[0,-.035,-.02],L=[],K=[],uf=uCara(0,.035,.02),m=p=>[p[0],p[1]+o[1],p[2]+o[2]];
 const E=[[[0,-.036,.133],[0,-.084,.131],[0,-.08,.098],[0,-.036,.114]],[[.036,-.034,.126],[.035,-.086,.122],[.026,-.08,.094],[.03,-.034,.108]],[[.066,-.024,.100],[.064,-.066,.094],[.050,-.062,.078],[.053,-.024,.086]],[[.094,-.004,.070],[.094,-.046,.046],[.080,-.042,.042],[.080,-.004,.062]],[[.105,.036,.060],[.107,-.012,.008],[.092,-.012,.010],[.091,.036,.056]],[[.108,.064,.046],[.110,.062,.006],[.096,.062,.008],[.095,.064,.044]]].map(e=>e.map(m));
 for(const s of[1,-1]){const Q=E.map(e=>e.map(p=>[p[0]*s,p[1],p[2]]));for(let i=0;i<5;i++)for(let k=0;k<4;k++){const j=(k+1)%4,a=Q[i],b=Q[i+1],ce=[0,1,2].map(d=>(a[0][d]+a[2][d]+b[0][d]+b[2][d])/4);poli(L,[a[k],a[j],b[j],b[k]],k==2?()=>ZH(.5,.9):uf,ce)}poli(L,Q[5],uf,m([s*.1,.03,.03]));
  ar.forEach(([x,z,r,w],i)=>diente(L,x*.97,z-.006,r,w*.97,-.038+i*.002,-.0095+i*.003,s,o))}
 poli(L,[[-.055,-.05,.09],[.055,-.05,.09],[.08,-.03,.03],[-.08,-.03,.03]].map(m),negro,m([0,-.2,.06])); // piso de la boca
 pon(R.mandibula,L,MH)}

 // tapa entre la frente y la bóveda (se ve cuando se quita la chistera)
 {const L=[],a=[[0,.288,.056],[.06,.286,.051],[.1,.279,.013],[.13,.226,.005]],m=[[0,.309,-.02],[.06,.297,-.022],[.104,.268,-.03],[.131,.21,-.035]],b=[[0,.301,-.07],[.06,.274,-.085],[.1,.228,-.085],[.125,.175,-.06]],uf=uCara(),c=[0,.15,-.03];for(const s of[1,-1])for(let i=0;i<3;i++)for(const[A,C]of[[a,m],[m,b]])poli(L,[A[i],A[i+1],C[i+1],C[i]].map(p=>[p[0]*s,p[1],p[2]]),uf,c);pon(R.cabeza,L,MH)}
 // =============== OJOS VERDES ===============
 {const lum=h.px(32,4,g=>{for(let x=0;x<32;x++){const k=x/31;g.fillStyle=rgb(k<.55?mez([3,16,5],[16,120,30],k/.55):mez([16,120,30],[205,255,150],(k-.55)/.45));g.fillRect(x,0,1,4)}}),ML=new T.MeshBasicMaterial({map:lum});h.caliente(ML,1.7);B.luz=ML;const lu=k=>()=>[k*.96+.02,.5];
  // resplandor pegado al hueco y globo que se mueve
  B.ojos=[-1,1].map(s=>{const L=[],c=[s*.065,.131,.071],n=10;for(let i=0;i<n;i++){const f=(i,k,Z)=>[c[0]+Math.sin(i/n*2*PI)*.037*k,c[1]+Math.cos(i/n*2*PI)*.034*k,Z],a=f(i,1,.108),b=f(i+1,1,.108),d=f(i+1,.55,.074),e=f(i,.55,.074);poli(L,[a,b,d,e],p=>p==a||p==b?[.06,.5]:[.5,.5],[c[0],c[1],.2],1);poli(L,[e,d,c],()=>[.6,.5],[c[0],c[1],.2],1)}pon(R.cabeza,L,ML,0);
   const o=h.g(R.cabeza,s*.064,.131*ES[1],.106),Q=[],q=[];for(let i=0;i<8;i++)for(let j=0;j<4;j++){const f=(i,j)=>{const a=i/8*2*PI,b=j/4*PI*.6;return[Math.sin(b)*Math.sin(a)*.021,Math.sin(b)*Math.cos(a)*.021,Math.cos(b)*.021]},k=[1,.93,.8,.62][j],p=[f(i,j),f(i+1,j),f(i+1,j+1),f(i,j+1)];poli(Q,j?p:[p[0],p[2],p[3]],lu(k),[0,0,0])}pon(o,Q,ML,0);return o})}
 // =============== CUELLO, CAMISA, CORBATA ===============
 {const L=[];for(let i=0;i<4;i++)tubo(L,[[0,-.05+i*.036,-.012,.03,.03],[0,-.034+i*.036,-.012,.024,.024],[0,-.02+i*.036,-.012,.03,.03]],6,[0,0,1],ZL);pon(R.cuello,L,MH,.8)}
 const t0=.02;
 {const L=[];// núcleo del chaleco y la camisa
  elip([[-.075,.148,.112,.004],[.0,.143,.112,.004],[.08,.147,.116,.004],[.17,.158,.124,.004],[.27,.168,.128,.002],[.37,.165,.115,-.002],[.44,.12,.088,-.008],[.475,.066,.066,-.01]],(u,v,p)=>TN(p[2]<-.02?.18:p[0],p[1]))(L,12);
  // cuello duro con puntas dobladas
  elip([[.455,.07,.07,-.008],[.5,.064,.064,-.01],[.545,.062,.062,-.012]].map(e=>[...e,.32,2*PI-.32]),(u,v)=>TC(u,v))(L,10);
  for(const s of[1,-1])poli(L,[[s*.018,.535,.052],[s*.05,.52,.046],[s*.074,.462,.07],[s*.02,.475,.084]],p=>TC(.5,.6),[0,.5,-.1]);
  // corbata de seda: nudo y pala
  tubo(L,[[0,.488,.066,.024,.012],[0,.468,.082,.03,.018],[0,.44,.095,.019,.012]],6,[0,0,1],TK);
  tubo(L,[[0,.445,.094,.018,.008],[0,.38,.118,.034,.013],[0,.29,.135,.042,.012],[0,.225,.135,.03,.007],[0,.2,.132,.004,.004]],6,[0,0,1],TK);
  // pañuelo negro que envuelve el cuello
  elip([[.452,.082,.08,-.008],[.478,.086,.084,-.01],[.5,.072,.07,-.012]].map(e=>[...e,.75,2*PI-.75]),(u,v)=>TK(u,v))(L,10);
  pon(R.torso,L,MT);
  const O=[];for(let i=0;i<4;i++)bola(O,0,.165-i*.052,.128-i*.002,.0085);tubo(O,[[0,.36,.13,.009,.008],[0,.345,.137,.013,.008],[0,.33,.138,.009,.008]],4,[0,0,1],u0); // botones y alfiler
  cordon(O,[[.0,.062,.128],[.03,.03,.126],[.065,.022,.112],[.098,.05,.1]],.0042,3);cordon(O,[[.0,.062,.128],[-.03,.034,.126],[-.062,.028,.114],[-.092,.05,.103]],.0042,3); // cadena del reloj
  pon(R.torso,O,MO,0)}
 // =============== FRAC ===============
 // sección del frac: y, radio x, radio z, centro z, ángulo donde abre
 const FR=[[-.085,.178,.138,-.002,.88],[-.02,.165,.13,-.002,.66],[.06,.162,.13,-.002,.52],[.14,.174,.138,-.002,.5],[.23,.19,.146,-.004,.56],[.32,.204,.144,-.006,.62],[.4,.198,.122,-.01,.66],[.445,.15,.1,-.014,.72],[.475,.096,.09,-.016,.85]];
 const sec=y=>{let i=0;while(i<FR.length-2&&FR[i+1][0]<y)i++;const a=FR[i],b=FR[i+1],k=cl((y-a[0])/(b[0]-a[0]),0,1);return a.map((v,j)=>mz(v,b[j],k))},sup=(y,a,o=0)=>{const[,rx,rz,zc]=sec(y);return[Math.sin(a)*(rx+o),y,Math.cos(a)*(rz+o)+zc]};
 {const L=[],O=[],G=[];elip(FR.map(e=>[e[0],e[1],e[2],e[3],e[4],2*PI-e[4]]),(u,v)=>TA(u,v))(L,16);
  for(const s of[1,-1]){const f=(y,a,o)=>{const p=sup(y,a,o);return[p[0]*s,p[1],p[2]]},ab=y=>sec(y)[4];
   // solapa en pico: [altura, ancho en radianes desde la abertura]
   const so=[[.04,.02],[.1,.17],[.17,.34],[.24,.5],[.31,.64],[.345,.78]],cu=[[.335,.42],[.385,.62],[.43,.6],[.47,.6]];
   const tira=(S,o)=>{for(let i=0;i<S.length-1;i++)for(let k=0;k<2;k++){const g=(j,k)=>f(S[j][0]+(S==so&&j==5?-.022*(2-k):0),ab(S[j][0])-.05+S[j][1]*k/2,o+.004*(1-k/2)),p=[g(i,k),g(i,k+1),g(i+1,k+1),g(i+1,k)];poli(G,p,q=>{const c=p.indexOf(q);return TB((k+(c==1||c==2))/2*.9,(S==so?0:.55)+(i+(c>1))/S.length*.7)},[0,S[i][0],-.02])}};
   tira(so,.013);tira(cu,.017);
   cordon(O,so.map(([y,w])=>f(y,ab(y)-.05+w,.013)),.0062);cordon(O,[f(.345,ab(.345)+.73,.013),f(.323,ab(.32)+.3,.017)],.006);cordon(O,[f(.335,ab(.335)+.0,.019),...cu.map(([y,w])=>f(y,ab(y)-.05+w,.018))],.006);
   cordon(O,[[-.085,.02],[-.02,0],[.04,0]].map(([y,w])=>f(y,ab(y)+w,.004)),.0065); // ribete del borde
   for(const y of[.02,.085,.15])bola(O,...f(y,ab(y)+.42,.008),.0125);
   // hombrera
   tubo(L,[[s*.1,.452,-.012,.055,.022],[s*.17,.452,-.008,.066,.03],[s*.222,.43,-.004,.05,.034]],6,[0,1,0],TA);
  }
  // cuello del frac por detrás
  elip([[.44,.155,.112,-.014],[.5,.1,.098,-.014],[.525,.094,.094,-.014],[.49,.082,.08,-.014]].map(e=>[...e,1.25,2*PI-1.25]),(u,v)=>TB(u,v*.4))(L,10);
  pon(R.torso,L,MT);pon(R.torso,G,MT,.5);pon(R.torso,O,MO,0);
  const Q=[];for(const s of[1,-1])bola(Q,s*.05,-.005,-.137,.013);cordon(Q,[[-.045,.02,-.135],[0,.018,-.14],[.045,.02,-.135]],.005,3);pon(R.torso,Q,MO,0)}
 // =============== COLAS DEL FRAC: cinco eslabones por lado ===============
 {const Y=[.05,-.1,-.26,-.43,-.6],rx=[.168,.192,.212,.228,.24],rz=[.133,.155,.172,.186,.196],a0=[.95,1.02,1.12,1.24,1.42];B.colas=[-1,1].map(s=>{let pa=R.cad;const bo=Y.map((y,j)=>{pa=h.g(pa,j?0:s*.13,j?y-Y[j-1]:y,j?0:-.05);return pa}),ix=bo.map(id),n=5;
   const q=(j,i,o)=>{const a=a0[j]+(3.06-a0[j])*i/n,p=[s*Math.sin(a)*(rx[j]+o),Y[j]+(j==4?-.05*Math.sin((i/n)*2.4+.5):0),Math.cos(a)*(rz[j]+o)-.008+Math.sin(i*2.1)*.008*j/4];p.b=ix[j];p.o=[s*.13,Y[j],-.05];return p},L=[],O=[];
   for(let j=0;j<4;j++)for(let i=0;i<n;i++){const p=[q(j,i,0),q(j,i+1,0),q(j+1,i+1,0),q(j+1,i,0)],r=[q(j,i,-.012),q(j,i+1,-.012),q(j+1,i+1,-.012),q(j+1,i,-.012)],ce=[0,(Y[j]+Y[j+1])/2,0];poli(L,p,w=>{const c=p.indexOf(w);return TA((i+(c==1||c==2))/n*.6+(s>0?.35:0),1-(j+(c>1))/4*.95)},ce);poli(L,r,w=>TF((i%2+(r.indexOf(w)%3?1:0))/2,.5),ce,1)}
   const borde=(ps,de)=>{for(let k=0;k<ps.length-1;k++)poli(O,[ps[k][0],ps[k+1][0],ps[k+1][1],ps[k][1]],u0,de)},dos=(j,i,di,dj)=>{const A=q(j,i,.006),C=q(j,i,.006),a=a0[j]+(3.06-a0[j])*i/n+di;if(di){C[0]=s*Math.sin(a)*(rx[j]+.006);C[2]=Math.cos(a)*(rz[j]+.006)-.008}C[1]+=dj;return[A,C]};
   borde([0,1,2,3,4].map(j=>dos(j,0,.085,0)),[0,-.2,0]);borde([0,1,2,3,4].map(j=>dos(j,n,-.07,0)),[0,-.2,0]);borde([0,1,2,3,4,5].map(i=>dos(4,i,0,.02)),[0,-.55,0]);
   for(let j=0;j<4;j++)for(const i of[0,n]){const r=[q(j,i,.006),q(j+1,i,.006),q(j+1,i,-.012),q(j,i,-.012)];poli(O,r,u0,i?[s*.1,r[0][1],-.2]:[s*.1,r[0][1],-.1])}
   for(let i=0;i<n;i++)poli(O,[q(4,i,.006),q(4,i+1,.006),q(4,i+1,-.012),q(4,i,-.012)],u0,[0,0,0]);
   pon(R.cad,L,MT);pon(R.cad,O,MO,0);return{b:bo,x:0,v:0,r:0,w:0,l:[0,0,0,0]}})}
 // =============== PANTALÓN Y ZAPATOS ===============
 {const L=[];elip([[-.13,.05,.06,0],[-.1,.12,.095,0],[-.03,.142,.108,0],[.05,.128,.096,.002],[.09,.116,.086,.002]],TP)(L,12);pon(R.cad,L,MT);
  // forros de los bolsillos, para cuando no queda nada
  B.forros=[-1,1].map(s=>{const g=h.g(R.cad,s*.128,-.0,.062),L=[];tubo(L,[[0,.01,0,.03,.008],[s*.018,-.03,.014,.045,.012],[s*.03,-.09,.022,.05,.016],[s*.03,-.13,.022,.028,.012]],6,[s*.6,0,1],TC);pon(g,L,MT);return g})}
 R.piernas.forEach(p=>{const e=p.e,mu=M.muslo,ca=M.canilla;{const L=[];tubo(L,[[0,.02,0,.076,.084],[e*.004,-.06,0,.08,.086],[0,-mu*.5,.004,.066,.07],[0,-mu+.03,.006,.056,.06],[0,-mu-.03,.004,.05,.052]],8,[0,0,1],TP);pon(p.ingle,L,MT)}
  {const L=[];tubo(L,[[0,.04,.008,.05,.05],[0,-.02,.01,.056,.06],[0,-ca*.5,-.004,.054,.06],[0,-ca+.06,0,.055,.064],[0,-ca+.005,.008,.062,.074]],8,[0,0,1],TP);pon(p.rodilla,L,MT)}
  {const L=[],y=-M.pie;tubo(L,[[0,y+.05,-.062,.03,.045],[0,y+.05,-.04,.04,.05],[0,y+.048,.04,.043,.047],[0,y+.036,.11,.05,.035],[0,y+.03,.17,.044,.029],[0,y+.03,.215,.022,.02]],8,[0,1,0],u0);tubo(L,[[0,y+.013,-.075,.04,.013],[0,y+.013,-.02,.042,.013]],4,[0,1,0],u0);pon(p.pie,L,MN);
   const O=[];tubo(O,[[0,y+.082,.052,.02,.006],[0,y+.076,.078,.02,.006]],4,[0,1,0],u0);pon(p.pie,O,MO,0)}});
 // =============== MANGAS Y MANOS ===============
 R.brazos.forEach(b=>{const e=b.e,t=M.brazo,a=M.ante;
  {const L=[];tubo(L,[[0,.052,0,.03,.032],[0,.034,0,.066,.068],[0,-.03,0,.071,.073],[0,-.1,0,.061,.063],[0,-.17,.002,.062,.06],[0,-t+.05,0,.053,.056],[0,-t-.012,0,.047,.05]],8,[0,0,1],TA);pon(b.hombro,L,MT)}
  {const L=[],O=[],H=[];tubo(L,[[0,.04,0,.03,.03],[0,.012,0,.054,.056],[0,-.05,0,.053,.055],[0,-a*.55,0,.05,.05],[0,-a+.115,0,.052,.05]],8,[0,0,1],TA);
   tubo(L,[[0,-a+.125,0,.064,.06],[0,-a+.12,0,.07,.066],[0,-a+.04,0,.076,.07],[0,-a+.036,0,.05,.046]],8,[0,0,1],TB);                       // vuelta bordada
   tubo(L,[[0,-a+.05,0,.05,.045],[0,-a+.012,0,.056,.048],[0,-a+.01,0,.03,.03]],8,[0,0,1],TC);pon(b.codo,L,MT);                               // puño blanco
   for(const[y,r]of[[-a+.123,.072],[-a+.04,.078]])tubo(O,[[0,y+.007,0,r,r-.005],[0,y-.007,0,r+.001,r-.004]],8,[0,0,1],u0);bola(O,e*.05,-a+.08,-.056,.011);bola(O,e*.05,-a+.025,.03,.008);pon(b.codo,O,MO,0);
   tubo(H,[[0,-a+.03,0,.024,.02],[0,-a-.004,0,.03,.02]],6,[0,0,1],ZL);pon(b.codo,H,MH,.6)}
  const L=[];tubo(L,[[0,0,-.012,.026,.014],[0,.002,.012,.034,.0155],[0,0,.034,.032,.013]],6,[0,1,0],ZL);
  for(let i=0;i<4;i++){const x=(i-1.5)*.023;tubo(L,[[x*.72,.002,.026,.0098,.0105],[x*.98,.003,.07,.0095,.0095],[x,0,.086,.0112,.011]],4,[0,1,0],ZL)}
  tubo(L,[[-e*.02,-.002,.006,.011,.011],[-e*.043,-.004,.03,.0115,.011]],5,[0,1,0],ZL);pon(b.muneca,L,MH,.75);
  b.dedos.forEach((f,i)=>{const p=i==4,la=p?.034:.04,A=[],Q=[],lb=[.036,.044,.041,.032,.034][e>0?i:i<4?3-i:4];tubo(A,[[0,0,-.002,.0108,.0105],[0,.002,la*.5,.0082,.0082],[0,0,la,.0105,.01]],4,[0,1,0],ZL);tubo(Q,[[0,0,-.002,.0098,.0095],[0,.001,lb*.5,.0082,.008],[0,0,lb*.7,.009,.0085],[0,-.002,lb+.008,.0036,.0034]],4,[0,1,0],ZL);pon(f.a,A,MH,.75);pon(f.b,Q,MH,.75)})});
 // =============== CHISTERA (en su propio grupo: se la puede quitar) ===============
 {const s=B.som=h.g(R.gorro),L=[],y=.012;elip([[y,.137,.148],[y+.05,.133,.144]],(u,v)=>TV((u*3)%1.001,v))(L,16);
  elip([[y+.05,.129,.14],[y+.11,.123,.133],[y+.17,.128,.138],[y+.228,.146,.156],[y+.238,.142,.152]],(u,v)=>TS(u,v))(L,16);poli(L,Array.from({length:16},(_,i)=>[Math.sin(i/8*PI)*.142,y+.238,Math.cos(i/8*PI)*.152]),p=>TS(.5+p[0]*2,.7+p[2]*1.8),[0,y,0]);
  const al=(r,y0,d)=>i=>{const a=i/16*2*PI,S=Math.sin(a),C=Math.cos(a);return[S*(.137+r),y+y0+S*S*d*.042-C*C*d*.014,C*(.148+r)]},A=[al(0,.006,0),al(.034,.002,.5),al(.062,.012,1),al(.064,.0,1),al(.034,-.012,.5),al(-.006,-.006,0)];
  for(let i=0;i<16;i++){for(let r=0;r<5;r++){const p=[A[r](i),A[r](i+1),A[r+1](i+1),A[r+1](i)];poli(L,p,q=>r>2?TI(.5,.5):TW((i%4)/4,r==0?.3:r==1?.6:1),r==2?[0,p[0][1],0]:[p[0][0]*.95,p[0][1]+(r<2?-1:1),p[0][2]*.95])}
   const I=[al(-.006,-.006,0)(i),al(-.006,-.006,0)(i+1)],c=I.map(q=>[q[0]*.92,y+.2,q[2]*.92]);poli(L,[I[0],I[1],c[1],c[0]],()=>TI(.5,.5),[0,y+.1,0],1);poli(L,[c[0],c[1],[0,y+.2,0]],()=>TI(.2,.2),[0,y,0],1)}
  pon(s,L,MT);const O=[];tubo(O,[[.134,y+.026,.03,.02,.006],[.137,y+.026,.052,.02,.006]],4,[1,0,0],u0);pon(s,O,MO,0);
  // recibo prendido en la cinta
  const Q=[];tubo(Q,[[-.137,y+.02,.03,.024,.003],[-.15,y+.085,.028,.026,.003]],4,[1,0,0],()=>TE(.1,.5));pon(s,Q,MT,.5)}
 // =============== LA PLUMA FUENTE ===============
 {const g=R.taco,O=[],N=[];
  // plumín: hoja curva con canal, ranura y orificio
  const pl=[[.0,.002,.002],[.03,.009,.004],[.07,.02,.008],[.105,.0285,.012],[.135,.027,.013],[.165,.02,.014]];tubo(O,pl.map(([Z,w,g])=>[0,0,Z,w,g]),8,[0,1,0],u0);
  for(const s of[1,-1]){tubo(N,[[0,s*.0045,.028,.0016,.002],[0,s*.012,.1,.0018,.002]],4,[0,1,0],u0);tubo(N,[[0,s*.0105,.1,.004,.004],[0,s*.0125,.108,.0065,.004],[0,s*.012,.117,.004,.004]],6,[0,1,0],u0)}
  tubo(N,[[0,0,.15,.02,.02],[0,0,.2,.024,.024],[0,0,.27,.029,.029]],8,[0,1,0],u0);tubo(N,[[0,0,.29,.031,.031],[0,0,.6,.0345,.0345],[0,0,.84,.0345,.0345]],8,[0,1,0],u0);tubo(N,[[0,0,.9,.037,.037],[0,0,1.1,.037,.037],[0,0,1.33,.032,.032]],8,[0,1,0],u0);
  const an=(z0,z1,r)=>tubo(O,[[0,0,z0,r*.96,r*.96],[0,0,z0+.004,r,r],[0,0,z1-.004,r,r],[0,0,z1,r*.96,r*.96]],8,[0,1,0],u0);an(.262,.296,.0345);an(.835,.862,.04);an(.868,.905,.0415);an(1.325,1.36,.036);tubo(O,[[0,0,1.36,.03,.03],[0,0,1.4,.029,.029],[0,0,1.435,.02,.02],[0,0,1.45,.006,.006]],8,[0,1,0],u0);
  tubo(O,[[0,.036,1.3,.007,.01],[0,.049,1.27,.0085,.006],[0,.047,1.08,.0065,.005],[0,.043,1.05,.011,.009],[0,.04,1.035,.006,.005]],5,[0,1,0],u0); // gancho
  pon(g,O,MO);pon(g,N,MN)}
 // =============== COSAS QUE SACA DEL FRAC ===============
 const mano=R.brazos[0];B.cosas={};
 const cosa=(n,pa,x,y,Z)=>B.cosas[n]=h.g(pa,x,y,Z);
 {// libreta abierta sobre la palma (la palma mira hacia -y)
  const g=cosa('libreta',mano.muneca,.0,-.03,.09),L=[];for(const s of[1,-1]){const f=(x,o,Z)=>[s*x,-.012-Math.sin(x/.105*2.2)*.012-o,Z],a=.095;for(let i=0;i<3;i++){const x0=i*.034,x1=x0+.034,p=[f(x0,.0,-a),f(x1,.0,-a),f(x1,.0,a),f(x0,.0,a)];poli(L,p,q=>TL(.5-q[0]/.102*.48,.5+q[2]/a*.48),[s*.05,.2,0])}
   const c=[[s*.108,.006,-a-.006],[s*.108,.006,a+.006],[0,.006,a+.006],[0,.006,-a-.006]],d=c.map(p=>[p[0],-.008,p[2]]);poli(L,c,()=>TT_(.5,.5),[s*.05,-.1,0]);poli(L,d,()=>TT_(.5,.5),[s*.05,.1,0]);for(let i=0;i<3;i++)poli(L,[c[i],c[(i+1)%4],d[(i+1)%4],d[i]],()=>TT_(.3,.5),[s*.05,0,0])}
  pon(g,L,MT)}
 {// sello de goma
  const g=cosa('sello',mano.muneca,0,-.035,.062),L=[],O=[];g.rotation.x=0;tubo(L,[[-.0,0,0,.012,.012],[-.035,0,0,.017,.017],[-.06,0,0,.012,.012]],6,[0,1,0],TM);tubo(L,[[0,0,0,.013,.013],[.07,0,0,.013,.013],[.085,0,0,.03,.03]],6,[0,1,0],TM);tubo(L,[[.085,0,0,.055,.042],[.12,0,0,.055,.042]],4,[0,1,0],TM);tubo(O,[[.12,0,0,.057,.044],[.13,0,0,.057,.044]],4,[0,1,0],u0);pon(g,L,MT);pon(g,O,MO,0)}
 {// abanico de billetes
  const g=cosa('billetes',mano.muneca,0,-.03,.085),L=[];for(let i=0;i<5;i++){const a=(i-2)*.3,c=Math.cos(a),s=Math.sin(a),y=-i*.005,f=(x,Z)=>[x*c+Z*s,y,-x*s+Z*c],p=[f(-.036,-.02),f(.036,-.02),f(.036,.13),f(-.036,.13)];for(const k of[1,-1]){const q=p.map(w=>[w[0],w[1]+k*.0012,w[2]]);poli(L,q,w=>{const c=q.indexOf(w);return T$(c>1?1:0,c==1||c==2?1:0)},[0,y-k,0])}}pon(g,L,MT,.6)}
 {const g=cosa('moneda',R.raiz,0,0,0),L=[];tubo(L,[[0,0,-.004,.026,.026],[0,0,.004,.026,.026]],10,[0,1,0],u0);pon(g,L,MO,.7)}
 {const g=cosa('pila',mano.muneca,.0,-.0,.06),L=[];for(let i=0;i<5;i++){const x=(i%2)*.004;tubo(L,[[x,-.016-i*.011,0,.026,.026],[x,-.025-i*.011,0,.026,.026]],8,[0,0,1],u0)}pon(g,L,MO,.7)}
 {const g=cosa('papel',R.raiz,0,0,0),L=[],p=[[-.105,0,.08],[.105,0,.08],[.105,.0,-.08],[-.105,0,-.08]];poli(L,p,q=>{const c=p.indexOf(q);return TE(c==1||c==2?1:0,c>1?1:0)},[0,-1,0]);pon(g,L,MT,.6)}
 for(const n in B.cosas)B.cosas[n].scale.setScalar(1e-4);B.forros.forEach(g=>g.scale.setScalar(1e-4));
 // =============== TODO A POCAS MALLAS ===============
 const sk=new T.Skeleton(hu,hu.map(()=>new T.Matrix4())),malla=(P,N,W,I,m)=>{const g=new T.BufferGeometry(),n=P.length/3,pe=new Float32Array(n*4);for(let i=0;i<n;i++)pe[i*4]=1;const A=(k,d,c)=>g.setAttribute(k,new T.Float32BufferAttribute(d,c));A('position',P,3);A('normal',N,3);if(W)A('uv',W,2);g.setAttribute('skinIndex',new T.Uint16BufferAttribute(I,4));g.setAttribute('skinWeight',new T.BufferAttribute(pe,4));const o=new T.SkinnedMesh(g,m);o.frustumCulled=false;R.raiz.add(o);o.bind(sk,new T.Matrix4());return o};
 const G=new Map(),cP=[],cN=[],cI=[];
 for(const[ix,L,m,w]of PZ){let g=G.get(m);if(!g)G.set(m,g={P:[],N:[],W:[],I:[]});const ns=L.map(t=>U(X(V(t.p[1],t.p[0]),V(t.p[2],t.p[0])))),K={},cv=p=>Math.round(p[0]*4e3)+','+Math.round(p[1]*4e3)+','+Math.round(p[2]*4e3);
  if(w)L.forEach((t,i)=>t.p.forEach(p=>{const c=cv(p),k=K[c]||(K[c]=[]);if(!k.some(n=>D(n,ns[i])>.96))k.push(ns[i])}));
  L.forEach((t,i)=>t.p.forEach((p,j)=>{const o=p.o,b=p.b==null?ix:p.b,x=o?V(p,o):p;g.P.push(x[0],x[1],x[2]);g.N.push(...ns[i]);g.W.push(...t.u[j]);g.I.push(b,0,0,0);if(w){const k=K[cv(p)];let s=[0,0,0];for(const n of k)s=[s[0]+n[0],s[1]+n[1],s[2]+n[2]];s=U(s);cP.push(x[0],x[1],x[2]);cN.push(s[0]*w,s[1]*w,s[2]*w);cI.push(b,0,0,0)}}))}
 for(const[m,g]of G){const o=malla(g.P,g.N,g.W,g.I,m);if(m!=B.luz)o.castShadow=o.receiveShadow=true}
 // el largo de la normal lleva el grueso: así lo escondido (escala casi 0) no deja punto negro
 const o=malla(cP,cN,null,cI,new T.ShaderMaterial({side:T.BackSide,vertexShader:`#include <common>
#include <skinning_pars_vertex>
void main(){
#include <skinbase_vertex>
vec3 transformed=position;vec3 objectNormal=normal;
#include <skinnormal_vertex>
#include <skinning_vertex>
vec4 p=modelViewMatrix*vec4(transformed,1.);p.xyz+=normalize(normalMatrix*objectNormal+vec3(1e-7))*min(1.,length(objectNormal))*.0062*(.55+.13*-p.z);gl_Position=projectionMatrix*p;}`,fragmentShader:'void main(){gl_FragColor=vec4(.02,.012,.014,1.);}'}));o.userData.cont=1;
 R.B=B;v1=new T.Vector3();v2=new T.Vector3();v3=new T.Vector3();v4=new T.Vector3();q1=new T.Quaternion();q2=new T.Quaternion();q3=new T.Quaternion();e1=new T.Euler();ejeZ=new T.Vector3(0,0,1)}
let v1,v2,v3,v4,q1,q2,q3,e1,ejeZ;

// =============== ACTUACIÓN ===============
const mix=(a,b,w)=>{for(let i=0;i<a.length;i++)a[i]=mz(a[i],b[i],w);return a};
// lleva la mano i a un sitio del cuerpo
const lleva=(P,i,w,p,r,c,codo)=>{const m=P.mano[i];m.p=mix(m.p.slice(),p,w);m.r=mix(m.r.slice(),r,w);if(c!=null){const a=Array.isArray(m.cierre)?m.cierre:Array(5).fill(m.cierre),b=Array.isArray(c)?c:Array(5).fill(c);m.cierre=a.map((x,j)=>mz(x,b[j],w))}if(codo)m.codo=mix(m.codo.slice(),codo,w)};
// punto de la cabeza (del cuadro anterior) en el espacio del cuerpo
const cab=(x,y,z)=>{const R=JF.R,v=v1.set(x,y,z);R.cabeza.localToWorld(v);R.raiz.worldToLocal(v);return[v.x,v.y,v.z]};
const aTi=E=>Math.atan2(Math.sin(Math.atan2(E.cam[0]*4-E.x,E.cam[1]*4-E.z)-E.yaw),Math.cos(Math.atan2(E.cam[0]*4-E.x,E.cam[1]*4-E.z)-E.yaw));
const teMira=(P,E,a=2.0)=>{P.mira=[E.cam[0]*4,a,E.cam[1]*4]};
const usa=(E,n,w)=>{E.pr[n]=Math.max(E.pr[n]||0,w)};
const ALA=[-.9,1.57,1.2],SOLAPA=[-.62,1.45,1.35],INDICE=[1,1,1,.02,.75];
const pluma=(E,w,dir,d)=>{E.pl={w,dir,d}};
// si le toca tirar a mitad de un gesto, la base salta el reloj del gesto: aquí se congela donde iba y se deshace suave
const copia=P=>({q:['torso','cuello','cabeza','cad','cadR','gorro'].map(n=>[n,P[n].slice()]),m:P.mano.map(m=>({p:[...m.p],r:[...m.r],codo:[...m.codo],c:m.cierre})),tp:P.taco.p.slice(),boca:P.boca,mira:P.mira});
const corta=(n,f,fin,ap)=>(P,k,w,E)=>{const q=E.gesto;if(q.tc==null&&E.apunta&&k-(q.k0||0)>.06){q.tc=E.t;fin&&fin(n,E,q)}if(q.tc==null){q.k0=k;return f(P,k,w,E)}
 const k0=q.k0||0,c=1-su((E.t-q.tc)/.3);if(c<=0||!k0)return;const o=copia(P),me=(a,b)=>a.map((x,i)=>x+(b[i]-x)*c),l5=x=>Array.isArray(x)?x:[x,x,x,x,x];f(P,k0,su(Math.min(k0/.18,(1-k0)/.25)),E);
 for(const[n,v]of o.q)P[n]=me(v,P[n]);P.mano.forEach((m,i)=>{const a=o.m[i];m.p=me(a.p,m.p);m.r=me(a.r,m.r);m.codo=me(a.codo,m.codo);m.cierre=me(l5(a.c),l5(m.cierre))});P.taco.p=me(o.tp,P.taco.p);P.boca=o.boca+(P.boca-o.boca)*c;P.mira=o.mira;ap(P,E,c)};
// la mano del taco: nunca encima de la mesa mientras camina, y se abre a un lado al bajar o subir el taco para librar cadera y cara
const libra=(P,E,dt,ab)=>{const m=P.mano[1],c=Math.cos(E.yaw),s=Math.sin(E.yaw),X=E.x+(E.ax_||0),Z=E.z+(E.az_||0),x=X+m.p[0]*c+m.p[2]*s,z=Z-m.p[0]*s+m.p[2]*c,a=.88-Math.abs(x),b=1.53-Math.abs(z),o=E.lb||(E.lb=[0,0]),q=1-Math.exp(-dt*8),f=1-su(E.tiro||0),en=a>0&&b>0,dx=en&&a<b?Math.sign(x)*a:0,dz=en&&a>=b?Math.sign(z)*b:0;o[0]+=(dx*c-dz*s-o[0])*q;o[1]+=(dx*s+dz*c-o[1])*q;m.p=[m.p[0]+o[0]*f+ab*su((E.tiro||0)*3),m.p[1],m.p[2]+o[1]*f]};
// al tirar se corre a un lado para que el taco pase junto a la cadera y no por dentro del cuerpo. L = distancia a la línea del tiro
const hazte=(E,dt,L)=>{const a=E.apunta;if(!a||E.meta!=null||a.t>.6)return;const x=E.x+(E.ax_||0)-a.x,z=E.z+(E.az_||0)-a.z,e=(x*a.dz-z*a.dx+L)*Math.min(1,dt*9);if(e>0){E.ax_=(E.ax_||0)-a.dz*e;E.az_=(E.az_||0)+a.dx*e}};
// deja el papel del embargo en la banda, frente a él
const deja=E=>{const R=JF.R;v1.set(-.1,.94,.46);R.raiz.localToWorld(v1);E.papel={x:v1.x,z:v1.z,y:v1.y,t:E.t,a:E.yaw+.1}};

JEFES.cobrador={
medidas:{cintura:1.02,torso:.47,hombro:.2,cuello:.09,brazo:.32,ante:.3,cadera:.088,muslo:.47,canilla:.45,pie:.08},
paso:.74,zancada:1.35,alza:1.1,pausa:4.5,cadaOcio:12,voz:{f:92,ty:'sawtooth',v:.02},tiro:{inclina:.8},
cuerpo,
capa(P,t,dt,E){E.pr=E.pr||{};for(const n in E.pr)E.pr[n]=0;E.sm=0;E.fo=0;E.pl=null;E.ojo=1;E.par=E.par||0;
 const an=E.an=E.quieto?0:mz(E.an||0,su(E.v/.45),1-Math.exp(-dt*7)),q=1-an;
 // erguido, mentón en alto, una mano en la solapa; al caminar esa mano va a la espalda baja o acompaña
 P.torso[0]-=.045-an*.03;P.torso[2]=E.osc*.035*an+Math.sin(t*.7)*.012*q;P.cabeza[2]=-P.torso[2]*.7+Math.sin(t*.31)*.04*q;P.cabeza[0]-=.03;P.cadR[2]=-E.osc*.03*an;
 lleva(P,0,q,[-.185+Math.sin(t*1.7)*.002,1.27+Math.sin(t*1.7)*.004,.155],SOLAPA,[.75,.7,.6,.5,.15],[-1,-.55,-.1]);
 lleva(P,0,an*.6,[-.33,1.0,.1-E.osc*.2],[1.1-E.osc*.3,0,.2],.35);
 P.mano[1].p=[.37,1.08+Math.abs(E.osc)*.03*an,.17+E.osc*.08*an];P.mano[1].codo=[.8,-.5,-.5];
 P.gorro[2]=.05;P.gorro[0]=-.02;hazte(E,dt,.25);libra(P,E,dt,.3);},
gestos:{
 // se quita la chistera con una reverencia burlona
 saluda(P,k,w,E){w=su(Math.min(k/.15,(1-k)/.14));const a=su((k-.2)/.16)*(1-su((k-.7)/.15));lleva(P,0,w,mix(cab(-.21,.27,.05),[-.44,1.14,.34],a),mix(ALA.slice(),[-.1,.9,1.2],a),[.55,.5,.45,.4,.5],[-1,.1,0]);E.sm=su(a*8);E.smR=[.55*a,0,-.75*a];P.torso[0]+=.42*a*w;P.cabeza[0]+=.12*a*w;P.cad[2]-=.06*a;if(a<.4)teMira(P,E)},
 toca(P,k,w,E){const a=Math.sin(cl((k-.2)/.55,0,1)*PI);lleva(P,0,w,cab(-.2,.25,.09),ALA,[.6,.5,.35,.2,.4],[-1,.1,0]);P.gorro[0]+=.2*a;P.gorro[3]+=.012*a;P.cabeza[0]+=.2*a;teMira(P,E)},
 // firma en el aire con el índice
 firma(P,k,w,E){const u=cl((k-.18)/.6,0,1)*3.2,x=u<2.5?-.36+u*.17:.06-(u-2.5)*.5,y=u<2.5?1.5+Math.sin(u*9)*.055:1.42-(u-2.5)*.02;lleva(P,0,w,[x-.02,y,.42],[-1.0,.15,.1],INDICE,[-1,-.4,-.1]);P.mira=null;P.cabeza[1]+=(x+.1)*.8*w;P.cabeza[0]+=.05;P.torso[1]+=(x+.1)*.35*w;E.ojo=.75},
 // paga: frota pulgar y dedos
 paga(P,k,w,E){const s=Math.sin(E.t*15),a=aTi(E);teMira(P,E);lleva(P,0,w,[-.34+Math.sin(a)*.15,1.5+Math.sin(E.t*4)*.012,.36],[-1.05,.35+a*.5,-2.6],[.74,.7,.62+s*.12,.6-s*.12,.8+s*.22],[-1,-.6,-.2]);P.cabeza[2]+=.16*w;P.torso[0]+=.08*w;P.torso[2]+=.05*w},
 // saca la libreta y repasa las cuentas
 libreta(P,k,w,E){const s=su((k-.06)/.14)*(1-su((k-.74)/.1));lleva(P,0,w,mix([-.12,1.26,.2],[-.17,1.25,.34],s),[-.02,.3,PI-.12],[.1,.1,.1,.1,.5],[-1,-.7,-.1]);usa(E,'libreta',su(s*2));P.mira=null;P.cabeza[0]+=.42*w;P.cabeza[1]+=(-.3+Math.sin(k*22)*.12)*w;P.boca=Math.max(P.boca,.12*w*(Math.sin(E.t*11)>.3));if(k>.66&&k<.82)P.cabeza[0]-=.34*w},
 // se inclina y te señala
 senala(P,k,w,E){const a=cl(aTi(E),-1,1),g=su((k-.24)/.09),j=Math.sin(cl((k-.42)/.36,0,1)*PI*3)*.03;teMira(P,E);P.torso[0]+=(.3*g-.1*(1-g))*w;P.torso[1]+=(a*.3+.3*g)*w;P.cabeza[1]-=.25*g*w;P.cabeza[0]-=.2*w*g;lleva(P,0,w,mix([-.36,1.62,.16],[-.3+Math.sin(a)*.5,1.35+j,.2+Math.cos(a)*.5],g),mix([-1.4,a,.1],[.04-j*4,a,.15],g),INDICE,[-1,-.5,-.2]);E.ojo=1.15},
 niega(P,k,w,E){const s=Math.sin(E.t*9);teMira(P,E);lleva(P,0,w,[-.3+s*.02,1.5,.3],[-1.45,.1,s*.32],INDICE,[-1,-.7,-.1]);P.cabeza[1]+=Math.sin(E.t*9-.6)*.17*w;P.cabeza[0]+=.06},
 // lanza una moneda, la atrapa y la revisa
 moneda(P,k,w,E){const n=3,u=cl((k-.15)/.66,0,.999)*n,f=u%1,y=Math.sin(f*PI),gol=f<.12||f>.9?1:0;const p=[-.3,1.24-gol*.03,.34];lleva(P,0,w,p,[-.1,.3,PI-.25],[.35,.3,.25,.2,.1],[-1,-.6,-.2]);usa(E,'moneda',w>.6?1:0);E.mo=[-.27,1.29+y*.42,.42,f*PI*5];P.mira=null;P.cabeza[0]+=(.32-y*.42)*w;P.cabeza[1]-=.22*w},
 // cuenta las monedas de una pila en la palma
 cuenta(P,k,w,E){const s=Math.sin(E.t*8);lleva(P,0,w,[-.18,1.3+Math.abs(s)*.012,.34],[-.05,.3,PI],[.35,.3,.3,.35,.35+s*.25],[-1,-.7,-.1]);usa(E,'pila',w>.5?1:0);P.mira=null;P.cabeza[0]+=(.36+Math.abs(s)*.06)*w;P.cabeza[1]-=.25*w;P.boca=Math.max(P.boca,.3*w*(s>.2))},
 // se abanica con billetes
 billetes(P,k,w,E){const s=Math.sin(E.t*10);teMira(P,E);usa(E,'billetes',su((w-.3)*2));lleva(P,0,w,[-.25+s*.02,1.5,.27],[-1.25+s*.22,.75,.5],[.55,.5,.5,.55,.6],[-1,-.5,-.1]);P.cabeza[0]-=.14*w;P.cabeza[2]+=.1*w;P.torso[0]-=.05*w},
 // su jugada: golpea el sello en la banda y deja el papel
 embargo(P,k,w,E){const al=su(k/.25)*(1-su((k-.33)/.07)),ba=su((k-.33)/.07),sac=ba*Math.exp(-Math.max(0,k-.4)*26)*Math.sin((k-.4)*150);teMira(P,E,1.6);const W=su(k/.12)*(1-su((k-.78)/.2));
  lleva(P,0,W,mix([-.24,1.12,.3],[-.27,1.78,.24],al).map((x,i)=>mz(x,[-.14,1.055,.44][i],ba)),mix([0,0,-1.57],[-.7,0,-1.35],al),.9,[-1,-.1,-.1]);usa(E,'sello',W>.4&&k<.86?1:0);P.torso[0]+=(-.12*al+.42*ba)*W;P.torso[1]+=.14*ba*W;P.cad[1]+=sac*.012-.03*ba*W;P.cabeza[0]+=(-.1*al-.2*ba)*W;P.gorro[3]+=Math.max(0,sac)*.03;P.boca=Math.max(P.boca,.5*al);E.ojo=1+.35*ba;
  if(k>.4&&!E.gesto.pum){E.gesto.pum=1;deja(E)}},
 // risa de calavera: sin voz, solo castañeteo
 risa(P,k,w,E){const s=Math.abs(Math.sin(E.t*13)),j=Math.sin(E.t*26);teMira(P,E);P.boca=Math.max(P.boca,(.25+.75*s)*w);P.torso[0]-=.14*w-s*.05*w;P.cabeza[0]-=(.26-s*.1)*w;P.cabeza[2]+=j*.022*w;P.cad[1]+=s*.008*w;P.gorro[3]+=s*.014*w;P.gorro[2]+=j*.04*w;lleva(P,0,w,[-.13,1.17+s*.012,.21],[-.1,1.3,1.4],.25,[-1,-.3,0]);E.ojo=1-.35*w},
 // se lustra las falanges en la solapa y las admira
 unas(P,k,w,E){const m=su((k-.52)/.12),s=Math.sin(E.t*12)*(1-m);lleva(P,0,w,mix([-.16+s*.035,1.33+s*.012,.19],[-.27,1.5,.36],m),mix([-.3,1.4,1.5],[-1.2,2.6,0],m),mz(.8,.35,m),[-1,-.4,-.1]);P.mira=null;P.cabeza[0]+=(.2-m*.1)*w;P.cabeza[1]+=(-.2-m*.15)*w;P.cabeza[2]-=.14*w*m},
 // revisa el plumín como si la culpa fuera suya
 plumin(P,k,w,E){const m=su((k-.15)/.15);P.mano[1].p=mix(P.mano[1].p,[.34,1.2,.33],w);pluma(E,w,[.35,-.92,-.12],.45);lleva(P,0,w*m,[.02+Math.sin(E.t*9)*.012,1.5,.36],[-.7,.75,.6],[1,.9,.5,.3,.5],[-.8,-.8,.1]);P.mira=null;P.cabeza[1]+=.5*w;P.cabeza[0]+=.12*w;P.cabeza[2]+=.13*w*m;E.ojo=1-.35*w},
 // golpea el piso con la pluma, impaciente
 golpea(P,k,w,E){const c=Math.max(0,Math.sin(k*PI*6));P.mano[1].p[1]+=c*.09*w;E.alz=c*.09*w;teMira(P,E);P.cabeza[0]+=(.1-c*.05)*w;P.cabeza[2]-=.1*w;lleva(P,0,w,[-.29,1.04,.0],[.5,2.3,.3],.4,[-1,0,-.5])},
 encoge(P,k,w,E){teMira(P,E);lleva(P,0,w,[-.44,1.28,.24],[-.2,-.5,PI-.3],.12,[-.6,-1,-.2]);P.cabeza[2]+=.2*w;P.torso[2]-=.05*w;P.cad[1]+=.008*w},
 // los bolsillos al revés
 quiebra(P,k,w,E){const s=su((k-.12)/.14)*(1-su((k-.9)/.1));E.fo=s;P.mira=null;const a=su((k-.45)/.12);if(a>.5)teMira(P,E);lleva(P,0,w,mix([-.24,1.05-s*.06,.2],[-.45,1.2,.24],a),mix([1.2,.3,.2],[-.1,-.4,PI-.3],a),mz(.6,.1,a),[-1,-.4,-.3]);P.cabeza[0]+=(.5-.42*a)*w;P.cabeza[1]+=Math.sin(k*20)*.14*(1-a)*w;P.torso[0]+=.12*(1-a)*w;P.boca=Math.max(P.boca,.75*w*(k<.75));P.gorro[2]+=.12*w;E.ojo=1-.3*w},
 // pierde: chistera al pecho y cabeza baja
 pierde(P,k,w,E){w=su(Math.min(k/.1,(1-k)/.1));const a=su((k-.12)/.14)*(1-su((k-.79)/.1));lleva(P,0,w,mix(cab(-.21,.27,.05),[-.2,1.27,.3],a),mix(ALA.slice(),[-.2,1.3,1.3],a),[.6,.55,.5,.45,.5],[-1,-.2*a,0]);E.sm=su(a*8);E.smR=[1.45*a,0,0];P.mira=null;P.cabeza[0]+=.42*a*w;P.torso[0]+=.12*a*w;P.cad[1]-=.02*a;E.ojo=1-.55*a},
 // gana: brazos abiertos con la pluma en alto
 gana(P,k,w,E){const s=Math.sin(E.t*3.2);teMira(P,E,2.6);lleva(P,0,w,[-.6,1.62+s*.03,.16],[-.75,-.9,PI-.5],.06,[-.6,-1,-.2]);P.mano[1].p=mix(P.mano[1].p,[.56,1.66-s*.03,.16],w);P.mano[1].r=mix(P.mano[1].r,[-.3,0,-1.1],w);P.mano[1].codo=[.6,-1,-.2];pluma(E,w,[-.5,-.84,.18],.62);P.torso[0]-=.16*w;P.cabeza[0]-=.14*w;P.boca=Math.max(P.boca,(.35+.4*Math.abs(Math.sin(E.t*11)))*w);E.ojo=1.25}
},
reac:{entra:{g:'saluda',d:3},metes:['niega','libreta','plumin','golpea'],metesVarias:['libreta','niega'],fallas:['paga','senala','risa','billetes','moneda'],falta:['senala','risa'],blanca:['risa','firma'],tuOcho:['libreta','golpea'],suTurno:['toca','unas','firma'],mete:['billetes','unas','paga','moneda'],falla:['plumin','encoge'],suFalta:['encoge','plumin'],suOcho:['billetes','risa'],jugada:{g:'embargo',d:2.6},fase2:{g:'senala',d:2.4},quiebra:{g:'quiebra',d:3.6},gana:{g:'gana',d:6},pierde:{g:'pierde',d:7}},
ocio:['libreta','moneda','cuenta','unas','golpea','firma','paga'],
pasa(n,x,E){if(n=='metes'||n=='metesVarias')E.lat=E.t},
// =============== LO QUE CUELGA Y LO QUE ARRASTRA ===============
al(t,dt,E,P,R){const B=R.B,tw=su(E.tiro),d=Math.min(dt,.05);
 // velocidad en el espacio del cuerpo
 const vx=E.ox==null?0:(E.x-E.ox)/dt,vz=E.ox==null?0:(E.z-E.oz)/dt,gi=E.oy==null?0:Math.atan2(Math.sin(E.yaw-E.oy),Math.cos(E.yaw-E.oy))/dt;E.ox=E.x;E.oz=E.z;E.oy=E.yaw;const c=Math.cos(E.yaw),s=Math.sin(E.yaw),vf=vx*s+vz*c,vl=vx*c-vz*s,vivo=E.quieto?0:1;
 // colas: resorte por lado que nunca deja que la pierna la atraviese
 B.colas.forEach((q,i)=>{const e=i?1:-1,p=R.piernas[i];v1.setFromMatrixPosition(p.rodilla.matrixWorld);R.cad.worldToLocal(v1);const li=Math.atan2(-v1.z-.0,-.02-v1.y)*.95-.03,me=.03+tw*.1+P.torso[0]*.12+vivo*(cl(vf*.42,-.05,.5)+(i?E.osc:-E.osc)*.13*Math.min(1,E.v*2)),ro=e*(.03+Math.abs(vf)*.05)+vivo*cl(-gi*.13-vl*.28,-.4,.4);
  q.v+=((me-q.x)*70-q.v*7)*d;q.x+=q.v*d;if(q.x<li){q.x=li;q.v=Math.max(q.v,.2)}q.w+=((ro-q.r)*60-q.w*6)*d;q.r+=q.w*d;if(e*q.r<-.05){q.r=-e*.05;q.w*=-.2}
  let a=q.x,r=q.r;q.b.forEach((b,j)=>{if(j>3)return;q.l[j]+=(a-q.l[j])*(1-Math.exp(-d*(16-j*3)));const x=j?q.l[j]-q.l[j-1]:0;b.rotation.set(j?cl(x*1.1+q.v*.012,-.35,.35)+(j==3?.05:0):q.l[0]*.92,0,j?r*.12:r*.6)})});
 // chistera: puesta o en la mano
 E.sm*=1-su(tw*2.5);if(E.sm>0){const m=R.brazos[0];m.muneca.updateMatrixWorld(true);v1.set(0,-.012,.075);m.muneca.localToWorld(v1);R.raiz.worldToLocal(v1);q1.setFromEuler(e1.set(...E.smR));v2.set(.2,-.0,0).applyQuaternion(q1).add(v1);R.raiz.localToWorld(v2);R.gorro.updateWorldMatrix(true,false);R.gorro.worldToLocal(v2);R.raiz.getWorldQuaternion(q2).multiply(q1);R.gorro.getWorldQuaternion(q3);q3.invert().multiply(q2);B.som.position.set(0,0,0).lerp(v2,E.sm);B.som.quaternion.identity().slerp(q3,E.sm)}else{B.som.position.set(0,0,0);B.som.quaternion.identity()}
 // la pluma: bastón que se clava en el piso y salta al siguiente apoyo
 const ve=R.taco.visible;R.taco.scale.setScalar(ve?1:1e-4);if(ve){const m=R.brazos[1];m.muneca.updateMatrixWorld(true);v1.setFromMatrixPosition(m.agarre.matrixWorld);R.raiz.worldToLocal(v1);const X0=E.rx==null?E.x:E.rx,Z0=E.rz==null?E.z:E.rz,ix=X0+.4*c+.26*s,iz=Z0-.4*s+.26*c;if(!E.ba)E.ba={x:ix,z:iz,k:1,ax:ix,az:iz};const b=E.ba,di=Math.hypot(b.x-ix,b.z-iz);
  if(b.k>=1&&di>(E.v>.15?.24:.07)){b.k=0;b.ax=b.x;b.az=b.z}if(b.k<1){b.k=Math.min(1,b.k+dt/.34);const k=su(b.k),l=.2*su(E.v/.4)/Math.max(.3,E.v);b.x=mz(b.ax,ix+vx*l,k);b.z=mz(b.az,iz+vz*l,k)}if(di>.9){b.x=ix;b.z=iz}
  {const a=.87-Math.abs(b.x),l=1.52-Math.abs(b.z);if(a>0&&l>0){if(a<l)b.x+=Math.sign(b.x)*a;else b.z+=Math.sign(b.z)*l}} // no se clava dentro de la mesa

  v2.set(b.x,0,b.z);R.raiz.worldToLocal(v2);v2.y=.004+Math.sin(PI*Math.min(1,b.k))*.09+(E.alz||0);E.alz=0;v2.sub(v1);let L=v2.length();v2.divideScalar(L||1);let g=1.45-L;if(E.pl){v3.set(...E.pl.dir).normalize();v2.lerp(v3,E.pl.w).normalize();g=mz(g,E.pl.d,E.pl.w)}
  R.taco.position.copy(v1).addScaledVector(v2,-g);R.taco.quaternion.setFromUnitVectors(ejeZ,v2);
  // al bajar o subir la pluma la punta se abre hacia afuera: si no, le cruza la cara
  if(tw>0){q1.setFromAxisAngle(ejeZ,-.3*su(tw*3));R.taco.position.sub(v1).applyQuaternion(q1).add(v1);R.taco.quaternion.premultiply(q1)}}
 // la cabeza se nivela con el piso mientras tira: girada en el cuello inclinado parecía rota
 if(tw>0&&P.mira){const C=R.cabeza;v3.setFromMatrixPosition(C.matrixWorld);R.raiz.worldToLocal(v3);v2.set(...P.mira);R.raiz.worldToLocal(v2);v2.sub(v3);const k=E.hy==null?1:1-Math.exp(-dt*6);E.hy=mz(E.hy||0,cl(Math.atan2(v2.x,v2.z),-.95,.95),k);E.hp=mz(E.hp||0,cl(-Math.atan2(v2.y-.15,Math.hypot(v2.x,v2.z)),-.2,.42),k);
  R.raiz.getWorldQuaternion(q1);R.cuello.getWorldQuaternion(q2).invert().multiply(q1).multiply(q3.setFromEuler(e1.set(E.hp,E.hy,-.07,'YXZ')));C.quaternion.slerp(q2,tw);C.updateMatrixWorld(true)}else E.hy=null;
 // cosas de la mano y del piso
 for(const n in B.cosas){let w=(E.pr[n]||0)*(1-tw);const g=B.cosas[n];if(n=='papel'){const p=E.papel,a=p?E.t-p.t:99;w=a<5?su(a*12)*(1-su((a-4.4)/.6)):0;if(w>0){v1.set(p.x,p.y,p.z);R.raiz.worldToLocal(v1);g.position.copy(v1);g.rotation.y=p.a-E.yaw}}if(n=='moneda'&&w>0&&E.mo){g.position.set(E.mo[0],E.mo[1],E.mo[2]);g.rotation.set(E.mo[3],.3,0)}g.scale.setScalar(Math.max(1e-4,w))}
 B.forros.forEach(g=>g.scale.set(Math.max(1e-4,E.fo),Math.max(1e-4,E.fo),Math.max(1e-4,E.fo)));
 // ojos: laten, parpadean apagándose y se encienden cuando cobra
 E.pn=E.pn||t+2;let o=E.ojo*(1+Math.sin(t*2.3)*.05);if(!E.quieto){if(t>E.pn+.16)E.pn=t+2.5+Math.random()*4;else if(t>E.pn)o*=.12}B.ojos.forEach(g=>g.scale.set(Math.max(.3,Math.min(o,1.2)),o,1))},
frases:{
 entra:[$L('Vengo por lo mío. Con intereses.'),$L('Tu deuda y yo llegamos juntos.'),$L('Buenas noches. Traje la cuenta.'),$L('Tu firma tiembla, pero sirve.')],
 metes:[$L('Eso lo anoto. En lápiz.'),$L('Un abono. Qué detalle.'),$L('Bien. Todavía no alcanza.'),$L('Pagos chicos, memoria larga.'),$L('No sonrías. Es un anticipo.'),$L('Hoy sí viniste a pagar.'),$L('Esa bola estaba a mi nombre.'),$L('Disfrútala. Se deprecia.')],
 metesVarias:[$L('¿De dónde sacaste tanto?'),$L('Eso es liquidar por adelantado.'),$L('Voy a necesitar otra hoja.'),$L('Tanta suerte paga impuesto.')],
 fallas:[$L('Tiro sin bola. Recargo por mora.'),$L('Fallar también se factura.'),$L('El paño no acepta excusas.'),$L('Gracias por tu aporte.'),$L('Mi parte, por favor. En billetes.'),$L('Otra cuota por mirar.'),$L('Cada error tuyo me compra un botón.'),$L('Sigue así y me jubilo.')],
 falta:[$L('Falta. Léete la letra chica.'),$L('Eso está en la cláusula nueve.'),$L('Incumplimiento de contrato.'),$L('Tu falta, mi comisión.')],
 blanca:[$L('Hundiste la blanca. Qué generosidad.'),$L('Eso no salda nada. Lo empeora.'),$L('Hasta la blanca huye de tu deuda.'),$L('La blanca no es forma de pago.')],
 tuOcho:[$L('Solo te queda la ocho. Tiembla.'),$L('La última cuota es la más cara.'),$L('A esa firma siempre le tiembla el pulso.')],
 suTurno:[$L('Permíteme. Voy a ejecutar.'),$L('Mi turno. Tinta fresca.'),$L('Ahora cobro yo.'),$L('Firmo aquí, aquí y allá.'),$L('Aparta. Esto es un trámite.'),$L('Le pego fuerte. Así se cobra.'),$L('Veamos qué te puedo quitar.')],
 mete:[$L('Cobrado.'),$L('Una menos en mi lista.'),$L('Eso cubre los gastos de envío.'),$L('Firmado y sellado.'),$L('Así suena un pago puntual.'),$L('Archivada. Siguiente.'),$L('Yo nunca perdono una bola.')],
 falla:[$L('Error de imprenta.'),$L('La pluma está seca.'),$L('Queda pendiente. Como tú.'),$L('Lo paso a cuenta nueva.'),$L('No se lo digas a la gerencia.'),$L('Redondeo a mi favor.'),$L('Esa bola pidió prórroga.')],
 suFalta:[$L('Eso no consta en actas.'),$L('Tacha eso. Yo no firmé.'),$L('Una errata. Nada más.')],
 suOcho:[$L('Falta la ocho y cierro tu carpeta.'),$L('Último sello y nos despedimos.'),$L('Ve buscando un aval.')],
 jugada:[$L('Embargo. Por ahí ya no pasas.'),$L('Sello, firma y clausura.'),$L('Queda retenido. Pide cita.'),$L('Por orden de mi propia firma.')],
 fase2:[$L('Subió la tasa. Lee la letra chica.'),$L('Se acabó el plazo amable.'),$L('Del diez al veinticinco. Es la mora.')],
 quiebra:[$L('¿Bolsillos vacíos? ¿Los míos?'),$L('Cuarenta años cobrando para esto.'),$L('No tengo ni para la tinta.')],
 gana:[$L('Cuenta cerrada. Contigo adentro.'),$L('Todo tuyo ahora es mío. Firma aquí.'),$L('Un placer hacer negocios contigo.')],
 pierde:[$L('Deuda saldada. Qué palabra tan fea.'),$L('Te doy recibo. Nunca di uno.'),$L('Y yo todavía debo lo mismo.')],
 ocio:[$L('Tómate tu tiempo. Corre por hora.'),$L('El reloj también cobra.'),$L('Yo fui el primero en no pagar.'),$L('Tengo tu nombre subrayado.'),$L('¿Esa bola tiene garantía?'),$L('Me gusta tu abrigo. Lo tasaré.'),$L('El silencio genera intereses.'),$L('Cuarenta años y nadie da propina.')]}
};
{const G=JEFES.cobrador.gestos;for(const n in G)G[n]=corta(n,G[n],(n,E,q)=>{if(n=='embargo'&&!q.pum)deja(E)},(P,E,c)=>{E.sm*=c;E.fo*=c;E.ojo=1+(E.ojo-1)*c;for(const x in E.pr)E.pr[x]*=c;if(E.pl)E.pl.w*=c})}
}
