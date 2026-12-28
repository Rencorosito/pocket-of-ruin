// CUARTO: paredes, techo, repisa con botellas, caños, ventana tapiada, lavadero, luces.
// Todo lo quieto va en 5 mallas (muro, madera, metal, vidrio, papel) con color por vértice; así son muy pocos dibujos.
// Para otros: BAR.lampara (grupo, pivote en el techo; .bombillo = material), BAR.neon (malla del letrero; .material parpadea),
// BAR.botellas [[x,y,z]...] (hombro de cada botella), BAR.luces {amb,foco,estante,neon}; cada luz guarda su fuerza en userData.i
BAR.parte({n:'cuarto',arma(h){const{THREE:T,sc,px,azar,g,contorno,caliente,BAR:B}=h,V3=T.Vector3,PI=Math.PI;
 const TE=2.44,AT=-2,LA=2.62; // techo, pared de atrás, paredes de los lados
 // ---- pintura: ruido en cuadritos con pocos tonos
 const hex=c=>{c=parseInt(c.slice(1),16);return[c>>16,c>>8&255,c&255]};
 const ruido=(W,H,n)=>{const a=[];for(let i=0;i<W*H;i++)a.push(azar());const s=x=>x*x*(3-2*x);return(x,y)=>{const u=x/n*W,v=y/n*H,i=Math.floor(u),j=Math.floor(v),p=s(u-i),q=s(v-j),f=(a_,b)=>a[((b%H+H)%H)*W+(a_%W+W)%W];return(f(i,j)*(1-p)+f(i+1,j)*p)*(1-q)+(f(i,j+1)*(1-p)+f(i+1,j+1)*p)*q}};
 const pinta=(w,H,pal,f)=>px(w,H,c=>{const I=c.createImageData(w,H),P=pal.map(hex);for(let y=0;y<H;y++)for(let x=0;x<w;x++){const r=f(x,y),q=P[Math.max(0,Math.min(P.length-1,Math.floor(r*P.length)))],k=(y*w+x)*4;I.data[k]=q[0];I.data[k+1]=q[1];I.data[k+2]=q[2];I.data[k+3]=255}c.putImageData(I,0,0)});
 const n1=ruido(8,8,128),n2=ruido(20,20,128),n3=ruido(5,24,128);
 const tMuro=pinta(128,128,['#26261e','#37372c','#414134','#49483a','#504f3f','#585645','#656150'],(x,y)=>{const m=n1(x,y),d=n2(x,y),g_=n3(x*3,y*.25);let v=.2+m*.48+d*.2+(azar()-.5)*.1;if(g_>.7)v-=.14;const c=Math.abs(n2(x+40,y+9)-.5);if(c<.012&&m>.42)v=.04;if(m*.6+d*.4>.7)v+=.16;return v});
 const tMad=pinta(64,64,['#33241a','#453222','#543d2a','#614832','#6d533a','#7b6046'],(x,y)=>{const t=y>>4,o=t*23,l=n3((y%16)*8+t*37,x*1.1+o),s=n2(x*.7+o,y*6);let v=.24+l*.32+s*.3+(azar()-.5)*.1+[0,.07,-.06,.03][t];if(y%16==0)v*=.42;const a=(x+o*2)%64-30,b=y%16-8;if(a*a*.4+b*b<7)v*=.55;return v});
 const tMet=pinta(64,64,['#3a3833','#4c4a43','#5d5b52','#6c6a60','#5e4a3c','#6e4a38','#845640'],(x,y)=>{const m=n1(x*2,y*2),d=n2(x*2,y*2);let v=.12+d*.36+(azar()-.5)*.13;if(m*.6+d*.4>.63)v=.6+d*.3+(azar()-.5)*.2;return v});
 const tPap=px(64,64,c=>{const r=(q,...a)=>{c.fillStyle=q;c.fillRect(...a)};
  // cuatro etiquetas de 16x16
  [['#c4b48a','#6e2e22'],['#b8a676','#2c3a20'],['#c8bc98','#3a2416'],['#a88a54','#20140c']].forEach(([a,b],i)=>{const x=i*16;r(a,x,0,16,16);r(b,x,1,16,2);r(b,x,13,16,2);i==0?(r(b,x+5,5,6,5),r(a,x+6,6,1,2),r(a,x+9,6,1,2),r(b,x+6,10,4,2)):i==1?(r(b,x+7,4,2,8),r(b,x+4,7,8,2)):i==2?(r(b,x+3,5,10,1),r(b,x+4,8,8,1),r(b,x+3,11,10,1)):(r(b,x+6,4,4,3),r(b,x+6,8,4,4));for(let k=0;k<16;k++)r('rgba(60,40,15,.28)',x+azar(0,15)|0,azar(0,15)|0,1,1)});
  // afiche de la bola 8
  r('#a8935f',0,16,40,48);r('#5e2218',2,18,36,44);r('#b8a26c',4,20,32,40);for(let y=0;y<24;y++)for(let x=0;x<24;x++){const d=Math.hypot(x-11.5,y-11.5);if(d<11.5)r(d<5.2?'#d8c890':x+y<15&&d<10?'#38342a':'#15130f',8+x,24+y,1,1)}
  r('#15130f',18,31,4,1);r('#15130f',18,35,4,1);r('#15130f',18,39,4,1);r('#15130f',17,32,1,3);r('#15130f',22,32,1,3);r('#15130f',17,36,1,3);r('#15130f',22,36,1,3);r('#5e2218',9,51,22,2);r('#5e2218',13,55,14,2);
  for(let k=0;k<130;k++)r(k%3?'rgba(50,34,12,.3)':'rgba(215,190,130,.2)',azar(0,40)|0,16+azar(0,48)|0,1+(k%2),1);r('#c8b888',44,20,16,20)});
 // ---- lotes: se acumulan caras y al final sale una sola malla
 const lote=()=>({P:[],U:[],C:[]}),muro=lote(),mad=lote(),met=lote(),vid=lote(),pap=lote(),viga=lote(),mt=new T.Matrix4(),eu=new T.Euler(),qu=new T.Quaternion(),v=new V3(),K={};
 const col=c=>K[c]||(K[c]=typeof c=='string'?hex(c).map(x=>Math.pow(x/255,2.2)):[c,c,c]);
 const tri=(L,p,u,c)=>{for(let i=0;i<3;i++){L.P.push(p[i][0],p[i][1],p[i][2]);L.U.push(u[i][0],u[i][1]);const q=Array.isArray(c[0])?c[i]:c;L.C.push(q[0],q[1],q[2])}};
 const cara=(L,a,b,c,d,u,k)=>{const q=Array.isArray(k[0])?k:[k,k,k,k];tri(L,[a,b,c],[u[0],u[1],u[2]],[q[0],q[1],q[2]]);tri(L,[a,c,d],[u[0],u[2],u[3]],[q[0],q[2],q[3]])};
 // caja con la veta a lo largo del lado más largo; c = tono, r = giro
 const caja=(L,w,H,d,x,y,z,c=1,r=[0,0,0],es=.8)=>{const s=[w,H,d],G=new T.BoxGeometry(w,H,d),p=G.attributes.position,n=G.attributes.normal,I=G.index.array,o=azar(),o2=Math.floor(azar(0,4))/4;mt.compose(new V3(x,y,z),qu.setFromEuler(eu.set(...r)),new V3(1,1,1));c=col(c);
  for(let i=0;i<I.length;i+=3){const P=[],U=[];for(let k=0;k<3;k++){const j=I[i+k],l=[p.getX(j),p.getY(j),p.getZ(j)],N=[n.getX(j),n.getY(j),n.getZ(j)],e=[0,1,2].filter(a=>Math.abs(N[a])<.5).sort((a,b)=>s[b]-s[a]);U.push([(l[e[0]]+s[e[0]]/2)/es+o,(l[e[1]]+s[e[1]]/2)/es+o2+.02]);v.set(...l).applyMatrix4(mt);P.push([v.x,v.y,v.z])}tri(L,P,U,c)}};
 // sólido de torno: perfil [[radio,alto,color de la franja que sube desde aquí]...]
 const torno=(L,pf,n,x,y,z,o={})=>{const a0=o.a||0;mt.compose(new V3(x,y,z),qu.setFromEuler(eu.set(...(o.r||[0,0,0]))),new V3(1,1,1));const q=(r,yy,i)=>{const a=a0+i/n*PI*2;v.set(Math.sin(a)*r,yy,Math.cos(a)*r).applyMatrix4(mt);return[v.x,v.y,v.z]},es=o.es||.5;
  for(let j=0;j<pf.length-1;j++){const[r0,y0,c]=pf[j],[r1,y1]=pf[j+1],k=col(c==null?1:c);for(let i=0;i<n;i++){const U=[[i/n*(o.u||1),y0/es],[(i+1)/n*(o.u||1),y0/es],[(i+1)/n*(o.u||1),(y1+Math.abs(r1-r0))/es],[i/n*(o.u||1),(y1+Math.abs(r1-r0))/es]],A=q(r0,y0,i),Q=q(r0,y0,i+1),D=q(r1,y1,i+1),E=q(r1,y1,i);if(r0>1e-5)tri(L,[A,Q,D],[U[0],U[1],U[2]],k);if(r1>1e-5)tri(L,[A,D,E],[U[0],U[2],U[3]],k)}}};
 // caño en el plano de la pared: esquinas redondeadas y abrazaderas
 const cano=(pts,r,z,c=1,R=.1)=>{const Q=[],col_=[];pts.forEach((p,i)=>{if(!i||i==pts.length-1){Q.push(p);return}const a=pts[i-1],b=pts[i+1],u=[a[0]-p[0],a[1]-p[1]],w=[b[0]-p[0],b[1]-p[1]],lu=Math.hypot(...u),lw=Math.hypot(...w);for(const k of[0,1,2,3]){const t=k/3,s=(1-t)*(1-t),e=t*t;Q.push([p[0]+u[0]/lu*R*s+w[0]/lw*R*e,p[1]+u[1]/lu*R*s+w[1]/lw*R*e])}
   col_.push([p[0]+u[0]/lu*(R+.012),p[1]+u[1]/lu*(R+.012),Math.abs(u[0])>Math.abs(u[1])],[p[0]+w[0]/lw*(R+.012),p[1]+w[1]/lw*(R+.012),Math.abs(w[0])>Math.abs(w[1])])});
  let len=0;const n=8,an=Q.map((p,i)=>{const a=Q[Math.max(0,i-1)],b=Q[Math.min(Q.length-1,i+1)],d=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...d);if(i)len+=Math.hypot(p[0]-a[0],p[1]-a[1]);return{p,nx:-d[1]/l,ny:d[0]/l,s:len}});
  c=col(c);const pt=(e,i)=>{const a=(i+.5)/n*PI*2;return[e.p[0]+e.nx*Math.cos(a)*r,e.p[1]+e.ny*Math.cos(a)*r,z+Math.sin(a)*r]};
  for(let j=0;j<an.length-1;j++)for(let i=0;i<n;i++)cara(met,pt(an[j],i),pt(an[j],i+1),pt(an[j+1],i+1),pt(an[j+1],i),[[i/n*.5,an[j].s/.6],[(i+1)/n*.5,an[j].s/.6],[(i+1)/n*.5,an[j+1].s/.6],[i/n*.5,an[j+1].s/.6]],c);
  for(const[x,y,ho]of col_)torno(met,[[r,-.017,1.1],[r*1.38,-.017,1.25],[r*1.38,.017,1.1],[r,.017]],8,x,y,z,{r:[0,0,ho?PI/2:0],a:PI/8})};
 const G=g(sc),lin=[];
 // ---- PAREDES: cuadrícula con los rincones oscurecidos
 const pared=(o,U,Vv,nu,nv,f,es=3.2)=>{for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const p=(a,b)=>[o[0]+U[0]*a/nu+Vv[0]*b/nv,o[1]+U[1]*a/nu+Vv[1]*b/nv,o[2]+U[2]*a/nu+Vv[2]*b/nv],lu=Math.hypot(...U)/es/nu,lv=Math.hypot(...Vv)/es/nv,k=(a,b)=>{const t=f(a/nu,b/nv);return[t*1.02,t*1.02,t*.94]};
   cara(muro,p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),[[i*lu,j*lv],[(i+1)*lu,j*lv],[(i+1)*lu,(j+1)*lv],[i*lu,(j+1)*lv]],[k(i,j),k(i+1,j),k(i+1,j+1),k(i,j+1)])}};
 const bo=(x,w)=>Math.min(1,.42+x/w*.58);
 pared([-LA,0,AT],[LA*2,0,0],[0,TE,0],14,6,(a,b)=>bo(Math.min(a,1-a)*LA*2,.7)*bo((1-b)*TE,.45)*bo(b*TE,.9));
 pared([-LA,0,2.8],[0,0,AT-2.8],[0,TE,0],8,5,(a,b)=>bo((1-a)*4.8,.7)*bo((1-b)*TE,.45)*bo(b*TE,.9));
 pared([LA,0,AT],[0,0,2.8-AT],[0,TE,0],8,5,(a,b)=>bo(a*4.8,.7)*bo((1-b)*TE,.45)*bo(b*TE,.9));
 pared([-LA,TE,AT],[LA*2,0,0],[0,0,4.8],6,5,(a,b)=>.8*bo(b*4.8,.5));
 pared([-LA,0,2.8],[LA*2,0,0],[0,0,-4.8],4,4,()=>.4);
 // vigas del techo y zócalo
 for(const x of[-1.75,-.6,.6,1.75])caja(viga,.13,.13,4.7,x,TE-.055,.4,.55);caja(mad,LA*2,.1,.09,0,TE-.05,AT+.05,.5);caja(mad,LA*2,.12,.04,0,.06,AT+.02,.4);
 // ---- REPISA GRANDE
 const A=.88,Z=-1.83,F=-1.68,Y0=1.04,Y1=1.385,Y2=1.71,Y3=2.05;
 for(let i=0;i<9;i++){const x=(i-4)*A*2/9;caja(mad,A*2/9-.006,Y3-Y0,.03,x,(Y3+Y0)/2,AT+.03,[.27,.31,.44,.62,.66][Math.abs(i-4)],[0,0,0],.9)}
 for(const e of[-1,1]){caja(mad,.065,Y3-Y0+.04,.33,e*A,(Y3+Y0)/2,Z,1.15);caja(mad,.09,.08,.36,e*A,Y0+.04,Z,.95)}
 caja(mad,A*2+.16,.085,.38,0,Y3+.02,Z+.005,1.25);caja(mad,A*2+.1,.03,.4,0,Y3-.035,Z+.005,.8);
 for(const y of[Y1,Y2]){caja(mad,A*2-.06,.032,.29,0,y,Z+.01,1.1);caja(mad,A*2-.06,.05,.02,0,y-.004,F+.005,1.35)}
 // mueble de abajo con puertas
 caja(mad,2.5,.055,.6,0,Y0-.03,-1.71,1.2);caja(mad,2.42,.98,.5,0,.5,-1.74,.5);
 for(let i=0;i<6;i++){const x=(i-2.5)*.4;caja(mad,.36,.76,.03,x,.57,-1.485,.85,[0,0,0],.7);caja(mad,.24,.6,.02,x,.57,-1.468,.6);caja(met,.05,.022,.03,x+(i%2?-.13:.13),.72,-1.455,1.4)}
 // ---- BOTELLAS
 const BT=B.botellas=[],vi={v:['#386030','#27461f','#628a4a'],a:['#94692a','#6e4a1c','#b8924a'],r:['#7c3228','#56211a','#a05a46'],o:['#535c2a','#3c431e','#7e8848'],c:['#5c3a22','#402614','#865c38']};
 const bot=(t,x,y,z,s=1,f=0,et=0)=>{const[c,o,cl]=vi[t],r=.037*s,H=(f==1?.2:f==2?.255:.23)*s,b=f==1?.6:f==2?.5:.56,a=PI/8;
  torno(vid,[[0,0,o],[r*.96,0,o],[r,.012,c],[r,H*b,cl],[r*.42,H*(b+.16),c],[r*.36,H*.88,cl],[r*.5,H*.885,cl],[r*.5,H*.92,f==1?'#3a2010':'#a08448'],[r*.4,H*.925,f==1?'#7a5a34':'#c0a050'],[r*.38,H*1.0,'#d0b070'],[0,H]],8,x,y,z,{a});
  const R=r*1.05,y0=y+H*b*.22,y1=y+H*b*.86,U=[et/4+.004,.755,(et+1)/4-.004,.996];for(let i=-1;i<2;i++){const p=(j,yy)=>{const q=j*PI/4+a-PI/4;return[x+Math.sin(q)*R,yy,z+Math.cos(q)*R]},u=k=>U[0]+(U[2]-U[0])*(k+1)/3;cara(pap,p(i,y0),p(i+1,y0),p(i+1,y1),p(i,y1),[[u(i),U[1]],[u(i+1),U[1]],[u(i+1),U[3]],[u(i),U[3]]],[1,1,1])}
  BT.push([x,y+H*b*.95,z+r])};
 const fila=(s,y,x0)=>[...s].forEach((t,i)=>t!='.'&&bot(t,x0+i*.098+azar(-.008,.008),y,-1.785+azar(-.02,.02),azar(.96,1.1),Math.floor(azar(0,3)),Math.floor(azar(0,4))));
 fila('vovrar',Y2+.016,-.8);fila('avrocr',Y2+.016,.31);fila('vcora',Y1+.016,-.79);fila('ovrvc',Y1+.016,.4);
 // vasos sobre el mueble
 const vaso=(x,z,H=.105)=>torno(vid,[[.03,0,'#5c665a'],[.037,H*.3,'#7e8a7a'],[.041,H,'#c0c8b4'],[.033,H,'#4a5248'],[.028,H*.35,'#3c443a'],[0,H*.35]],8,x,Y0,z,{a:PI/8});
 for(const x of[-.78,-.68,-.58,-.47,.44,.55,.66,.77])vaso(x,-1.72+azar(-.03,.03),azar(.1,.125));bot('v',1.02,Y0-.002,-1.62,1.5,2,1);bot('c',1.15,Y0-.002,-1.66,1.25,1,2);
 // ---- CAÑOS
 const zc=-1.8;cano([[-.995,.2],[-.995,2.185],[1.0,2.185],[1.0,1.86],[1.93,1.86],[1.93,.3]],.044,zc,1.15,.095);
 cano([[-1.42,TE],[-1.42,1.95]],.034,-1.9,.9);cano([[1.42,TE],[1.42,2.12],[2.6,2.12]],.036,-1.86,.95,.08);cano([[-2.6,.62],[-1.3,.62],[-1.3,.1]],.04,-1.88,.8,.09);
 for(const[x,y,ho]of[[-.45,2.185,1],[.45,2.185,1],[-.995,1.25,0],[1.93,1.2,0]])torno(met,[[.044,-.02,1.2],[.06,-.02,1.35],[.06,.02,1.2],[.044,.02]],8,x,y,zc,{r:[0,0,ho?PI/2:0],a:PI/8});
 for(const x of[-.72,.72])caja(met,.022,.2,.022,x,2.33,zc,.8);
 // llave roja en el caño de la izquierda
 {const y=1.52,z=zc+.1;torno(met,[[.013,0,1],[.013,.075,1.2],[0,.075]],6,-.995,y,zc+.04,{r:[PI/2,0,0]});const c='#96402e';for(let i=0;i<8;i++){const a=(i+.5)/8*PI*2;caja(vid,.047,.016,.018,-.995+Math.sin(a)*.056,y+Math.cos(a)*.056,z,c,[0,0,-a])}for(const a of[0,PI/2])caja(vid,.1,.012,.012,-.995,y,z,'#6e3024',[0,0,a+.3])}
 // ---- CAJA DE LUZ, interruptor y cables (se ven acostado)
 caja(met,.42,.5,.13,-1.42,1.7,-1.93,'#b9c9ae');caja(met,.37,.44,.02,-1.42,1.7,-1.855,'#cddcc0');caja(met,.03,.08,.03,-1.27,1.7,-1.84,1.5);for(const y of[1.54,1.86])caja(met,.03,.06,.03,-1.61,y,-1.85,1.2);caja(pap,.09,.07,.004,-1.45,1.8,-1.843,1,[0,0,0],99);
 caja(vid,.15,.21,.05,-2.02,1.68,-1.97,'#8a8468');caja(vid,.09,.13,.02,-2.02,1.68,-1.94,'#a39c7c');caja(vid,.028,.055,.035,-2.02,1.7,-1.925,'#3a3428',[.4,0,0]);
 const cab=(p,r=.009)=>{for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);caja(vid,r*2,l+r,r*2,(a[0]+b[0])/2,(a[1]+b[1])/2,-1.965,'#1c1a14',[0,0,-Math.atan2(b[0]-a[0],b[1]-a[1])])}};
 cab([[-2.02,1.78],[-2.03,1.95],[-2.1,2.08],[-2.08,2.25],[-2.12,TE]]);cab([[-1.94,1.66],[-1.8,1.6],[-1.63,1.63]]);
 // ---- VENTANA TAPIADA en la pared izquierda
 {const x=-LA+.02,zz=-.85;caja(vid,.02,1.15,1.7,x,1.62,zz,'#050604');for(const e of[-1,1])caja(mad,.09,1.25,.1,x+.03,1.62,zz+e*.87,.8);caja(mad,.1,.1,1.9,x+.03,1.02,zz,.8);caja(mad,.1,.1,1.9,x+.03,2.23,zz,.7);
  [[2.1,.07],[1.87,-.1],[1.64,.05],[1.4,-.06],[1.17,.09]].forEach(([y,a],i)=>{caja(mad,.035,.15,1.86+azar(-.06,.1),x+.09+(i%2)*.02,y,zz+azar(-.05,.05),[1.25,1,1.35,1.05,1.2][i],[a,0,0]);for(const e of[-1,1])caja(met,.02,.022,.022,x+.12,y-a*e*.86,zz+e*.84,1.5)})}
 // ---- LAVADERO a la derecha
 {const x=1.62,y=1.06,z=-1.5,w=.78,d=.52,H=.34,c='#f0f2e0';for(const e of[-1,1]){caja(met,.03,H,d,x+e*w/2,y-H/2,z,c);caja(met,w,H,.03,x,y-H/2,z+e*d/2,c);caja(met,.05,.03,d+.07,x+e*w/2,y,z,1.35);caja(met,w+.07,.03,.05,x,y,z+e*d/2,1.35);for(const f of[-1,1])caja(met,.045,.75,.045,x+e*(w/2-.03),.37,z+f*(d/2-.03),.8)}
  caja(met,w,.02,d,x,y-.2,z,.35);torno(met,[[.022,0,1.4],[.022,.2,1.4],[0,.2]],6,x,y,z-.2);caja(met,.035,.035,.2,x,y+.2,z-.12,1.5);caja(met,.032,.05,.032,x,y+.175,z-.03,1.3);for(const e of[-1,1])caja(vid,.06,.02,.02,x+e*.1,y+.05,z-.2,e<0?'#8e2e1e':'#3c5a5c')}
 // afiche, clavado chueco
 {const q=(a,b)=>{const c=Math.cos(.05),s=Math.sin(.05);return[2.28+a*c-b*s,1.5+a*s+b*c,AT+.012]};cara(pap,q(-.17,-.205),q(.17,-.205),q(.17,.205),q(-.17,.205),[[0,0],[40/64,0],[40/64,.75],[0,.75]],[.85,.85,.85])}
 // ---- BANCO, abajo a la izquierda (acostado)
 {const x=-1.12,z=1.06;torno(vid,[[.12,.76,'#3a2416'],[.2,.78,'#4e2a20'],[.205,.82,'#663629'],[.17,.845,'#5a2e24'],[0,.848]],8,x,0,z,{a:.2});for(let i=0;i<4;i++){const a=i*PI/2+.5;caja(mad,.04,.78,.04,x+Math.sin(a)*.14,.39,z+Math.cos(a)*.14,.8)}}
 // ---- mallas
 const M=(k,o)=>new T.MeshStandardMaterial({flatShading:true,vertexColors:true,roughness:.92,metalness:0,...o}),mMad=M(0,{map:tMad}),mMet=M(0,{map:tMet,roughness:.62,metalness:.25}),mVid=M(0,{roughness:.36}),mPap=M(0,{map:tPap});
 const malla=(L,mt_,pa,li,som=true)=>{const q=new T.BufferGeometry(),f=(k,a,n)=>q.setAttribute(k,new T.BufferAttribute(new Float32Array(a),n));f('position',L.P,3);f('uv',L.U,2);f('color',L.C,3);q.computeVertexNormals();const o=new T.Mesh(q,mt_);o.receiveShadow=true;o.castShadow=som;pa.add(o);li&&li.push(o);return o};
 malla(muro,M(0,{map:tMuro,roughness:1}),G,0,false);malla(mad,mMad,G,lin);malla(viga,mMad,G,lin,false);malla(met,mMet,G,lin);malla(vid,mVid,G,lin);malla(pap,mPap,G,0,false);contorno(lin,G,.0055);
 // ---- LÁMPARA: cuelga del techo; el pivote está arriba para poder mecerla
 {const L=B.lampara=g(sc,-.62,TE,-1.02),a=lote(),b=lote();torno(a,[[.035,-.03,.8],[.04,0,.8],[0,0]],8,0,0,0);caja(a,.012,.3,.012,0,-.16,0,.35);torno(a,[[.03,-.36,.9],[.028,-.3,.9],[.012,-.285,.9],[0,-.285]],8,0,0,0);
  torno(a,[[.158,-.455,'#93a07c'],[.165,-.45,'#7c8c66'],[.13,-.4,'#8d9c74'],[.05,-.345,'#9aa880'],[.02,-.335]],10,0,0,0);torno(a,[[.045,-.35,'#fff0c0'],[.125,-.402,'#fff0c0'],[.158,-.455]],10,0,0,0);
  const ma=malla(a,mMet,L,0,false);contorno([ma],L,.006);torno(b,[[0,-.512],[.026,-.506],[.044,-.478],[.044,-.452],[.026,-.415],[.02,-.38]],8,0,0,0);
  const mb=new T.MeshBasicMaterial({color:'#ffcf86'});caliente(mb,2.4);malla(b,mb,L,0,false).receiveShadow=false;L.bombillo=mb}
 // ---- LETRERO DE NEÓN "BAR"
 {const N=this.N=g(sc),a=lote(),b=lote();caja(a,.46,.205,.025,0,0,0,'#2a2620');for(const e of[-1,1]){caja(a,.48,.018,.035,0,e*.105,0,1.1);caja(a,.018,.225,.035,e*.235,0,0,1.1);caja(a,.008,.14,.008,e*.17,.175,0,.6)}
  const l=[[[0,0],[0,2],[.75,2],[1,1.75],[1,1.3],[.75,1.05],[0,1.05]],[[.75,1.05],[1.1,.8],[1.1,.25],[.8,0],[0,0]],[[1.75,0],[2.35,2],[2.95,0]],[[1.98,.7],[2.72,.7]],[[3.55,0],[3.55,2],[4.35,2],[4.65,1.7],[4.65,1.3],[4.35,1],[3.55,1]],[[4.05,1],[4.7,0]]],e=.066;
  for(const q of l)for(let i=1;i<q.length;i++){const A_=q[i-1],B_=q[i],dx=B_[0]-A_[0],dy=B_[1]-A_[1],L=Math.hypot(dx,dy)*e;torno(b,[[0,-L/2-.006],[.0082,-L/2-.004],[.0082,L/2+.004],[0,L/2+.006]],5,((A_[0]+B_[0])/2-2.35)*e*1.15,((A_[1]+B_[1])/2-1)*e,.028,{r:[0,0,-Math.atan2(dx,dy)]})}
  // las letras se estiran 1.15 a lo ancho
  const ma=malla(a,mMet,N,0);contorno([ma],N,.006);const mn=new T.MeshBasicMaterial({color:'#ff3d22'});caliente(mn,2.8);B.neon=malla(b,mn,N,0,false);B.neon.receiveShadow=false;B.neonGrupo=N}
 // ---- LUCES
 sc.fog.color.set('#0a0b07');sc.background.set('#0a0b07');sc.fog.near=3.8;sc.fog.far=9;
 const luz=(k,l,x,y,z)=>{l.position.set(x,y,z);l.userData.i=l.intensity;sc.add(l);return B.luces[k]=l};
 luz('amb',new T.HemisphereLight('#e4e8da','#302f28',.8),0,3,0);
 const s=luz('foco',new T.SpotLight('#fff1e2',1.42,8,.86,.75,1),.55,2.95,1.35);s.target.position.set(0,1,-.35);s.castShadow=true;s.shadow.mapSize.set(1024,1024);s.shadow.camera.near=.5;s.shadow.camera.far=6;s.shadow.bias=-.002;sc.add(s.target);
 luz('estante',new T.PointLight('#ecdcaa',.75,3.2,1.4),-.35,2.1,-1.1);luz('neon',new T.PointLight('#ff4a2c',.55,2,1.6),.6,1.86,-1.35);
},mide(aco){const B=BAR,N=this.N;if(!N)return;if(aco){N.position.set(1.42,1.5,-1.93);B.luces.neon.position.set(1.42,1.5,-1.6);B.lampara.position.set(-1.02,2.44,-.8)}else{N.position.set(.6,1.775,-1.6);B.luces.neon.position.set(.6,1.75,-1.35);B.lampara.position.set(-.02,2.48,-1.25)}}});
