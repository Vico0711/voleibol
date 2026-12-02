(()=>{"use strict";
const W=960,H=540,GY=470,HIP=392,D=11;
const $=s=>document.querySelector(s);
const cv=$("#cv"),c=cv.getContext("2d");cv.width=W*2;cv.height=H*2;c.scale(2,2);
const bg=document.createElement("canvas");bg.width=W*2;bg.height=H*2;
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const lerp=(a,b,k)=>a+(b-a)*k,sm=k=>k*k*(3-2*k),cl=(v,a,b)=>Math.min(Math.max(v,a),b);

/* ---------- Fondo: gimnasio, cancha y red ---------- */
function makeBg(){const b=bg.getContext("2d");b.scale(2,2);
 let g=b.createLinearGradient(0,0,0,430);g.addColorStop(0,"#0a1a33");g.addColorStop(1,"#1f5078");b.fillStyle=g;b.fillRect(0,0,W,430);
 for(let r=0;r<5;r++){b.fillStyle="rgba(6,14,28,"+(.62-r*.09)+")";b.fillRect(0,236+r*38,W,38);
  for(let x=(r%2)*7;x<W;x+=14){b.fillStyle="hsla("+(rnd()*360|0)+",45%,55%,"+(.18+r*.04)+")";b.beginPath();b.arc(x,246+r*38+rnd()*6,4.5,0,7);b.fill();}}
 g=b.createLinearGradient(0,170,0,218);g.addColorStop(0,"#e8590c");g.addColorStop(1,"#c2410c");b.fillStyle=g;b.fillRect(40,172,880,46);
 b.fillStyle="#fff";b.font="700 22px system-ui,sans-serif";b.textAlign="center";b.fillText("VOLEIBOL  ·  FUNDAMENTOS TÉCNICOS",W/2,203);b.textAlign="left";
 [120,320,520,720,860].forEach(x=>{const r=b.createRadialGradient(x,0,0,x,0,170);r.addColorStop(0,"rgba(255,255,255,.4)");r.addColorStop(1,"rgba(255,255,255,0)");b.fillStyle=r;b.fillRect(x-170,0,340,200);});
 g=b.createLinearGradient(0,430,0,H);g.addColorStop(0,"#d39a5a");g.addColorStop(1,"#8f5628");b.fillStyle=g;b.fillRect(0,430,W,H-430);
 b.strokeStyle="rgba(60,30,10,.18)";b.lineWidth=1;
 for(let y=440;y<H;y+=11){b.beginPath();b.moveTo(0,y);b.lineTo(W,y);b.stroke();}
 for(let x=-400;x<1400;x+=90){b.beginPath();b.moveTo(x,430);b.lineTo((x-W/2)*2.2+W/2,H);b.stroke();}
 g=b.createLinearGradient(0,430,0,H);g.addColorStop(0,"rgba(255,255,255,.16)");g.addColorStop(1,"rgba(255,255,255,0)");b.fillStyle=g;b.fillRect(0,430,W,H-430);
 b.fillStyle="#fff";
 b.beginPath();b.moveTo(203,434);b.lineTo(209,434);b.lineTo(196,H);b.lineTo(186,H);b.fill();
 b.beginPath();b.moveTo(352,434);b.lineTo(357,434);b.lineTo(350,H);b.lineTo(342,H);b.fill();
 b.fillRect(205,516,W,4);b.fillRect(205,434,W,2);
 b.fillStyle="#9aa3ad";b.fillRect(687,240,6,196);b.fillRect(623,226,6,244);
 b.fillStyle="rgba(255,255,255,.08)";b.beginPath();b.moveTo(626,232);b.lineTo(690,246);b.lineTo(690,344);b.lineTo(626,330);b.fill();
 b.strokeStyle="rgba(255,255,255,.4)";b.lineWidth=.7;
 for(let i=1;i<10;i++){const k=i/10;b.beginPath();b.moveTo(lerp(626,690,k),lerp(232,246,k));b.lineTo(lerp(626,690,k),lerp(330,344,k));b.stroke();}
 for(let j=1;j<9;j++){const k=j/9;b.beginPath();b.moveTo(626,lerp(232,330,k));b.lineTo(690,lerp(246,344,k));b.stroke();}
 b.strokeStyle="#fff";b.lineWidth=5;b.beginPath();b.moveTo(626,233);b.lineTo(690,247);b.stroke();
 const v=b.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.95);v.addColorStop(0,"rgba(0,0,0,0)");v.addColorStop(1,"rgba(0,0,0,.5)");b.fillStyle=v;b.fillRect(0,0,W,H);
}
makeBg();

/* ---------- Poses (relativas a la cadera) ----------
 [dy, cabeza x,y, hombro x,y, brazo A codo,mano, brazo B codo,mano, pierna A rodilla,pie, pierna B rodilla,pie] */
const STAND=[0,0,-94,0,-56,-6,-34,-4,-12,6,-34,4,-12,4,38,10,78,-4,38,-10,78];
const READY=[10,8,-86,6,-50,20,-34,32,-42,22,-32,34,-40,22,32,14,68,6,32,-12,68];
const SETUP=[8,4,-88,2,-52,20,-78,10,-108,28,-74,20,-104,18,34,8,70,2,34,-14,70];
const SETEXT=[0,4,-96,2,-58,22,-92,16,-122,30,-88,24,-118,8,40,8,78,-2,40,-10,78];
const PLOW=[22,18,-76,10,-42,30,-22,62,-3,33,-24,60,-5,30,24,18,56,8,26,-14,56];
const PUP=[8,10,-88,6,-52,30,-38,56,-48,33,-36,58,-45,14,36,8,70,0,36,-10,70];
const SPREP=[0,0,-94,0,-56,-12,-44,-6,-26,14,-46,28,-52,4,38,10,78,-4,38,-10,78];
const STOSS=[0,0,-95,2,-57,-16,-58,-28,-72,18,-82,24,-110,4,38,10,78,-4,38,-10,78];
const SBACK=[0,-2,-95,-2,-56,-10,-86,-24,-96,12,-60,6,-40,4,38,10,78,-4,38,-10,78];
const SHIT=[-6,4,-98,4,-60,12,-92,20,-124,4,-58,8,-38,6,42,6,84,-4,42,-8,84];
const SFOL=[0,8,-92,6,-54,16,-66,26,-50,8,-50,12,-32,12,40,20,78,-4,38,-12,78];

/* ---------- Escenas ---------- */
const S=[
{name:"Toque de dedos",cx:330,
 keys:[[0,READY],[.28,SETUP],[.5,SETUP],[.62,SETEXT],[1,SETEXT]],
 ball:[[.08,.5,140,-30,342,288,60],[.52,.9,342,288,600,120,100]],
 focus:[.4,.78,"Triángulo de manos: pulgares e índices"],
 cues:[[0,.3,"Posición base: rodillas flexionadas y manos arriba."],[.3,.6,"Las manos forman un triángulo sobre la frente."],[.6,1,"Extiende brazos y piernas: el balón sale con control."]],
 q:"¿Cuándo conviene usar el toque de dedos?",
 o:["En balones altos, por encima de la frente, sobre todo para colocar","En balones bajos y fuertes que llegan a ras de suelo","Solo para golpear el balón sobre la red al atacar"],a:0,
 f:"Los balones altos se juegan con los dedos sobre la cabeza; los bajos, con los antebrazos."},
{name:"Toque de antebrazos",cx:330,
 keys:[[0,READY],[.3,PLOW],[.5,PLOW],[.66,PUP],[1,PUP]],
 ball:[[.05,.5,960,150,392,408,90],[.52,.9,392,408,610,130,120]],
 focus:[.38,.72,"Plataforma: antebrazos juntos"],
 cues:[[0,.3,"Recibe el balón en posición baja y estable."],[.3,.65,"Brazos extendidos y juntos forman una plataforma."],[.65,1,"El contacto es con los antebrazos, no con las manos."]],
 q:"¿Cómo deben estar los brazos al golpear con los antebrazos?",
 o:["Doblados y separados para amortiguar","Extendidos y juntos, formando una plataforma al frente","Por encima de la cabeza con los dedos abiertos"],a:1,
 f:"Los brazos extendidos y juntos crean una superficie estable para dirigir el balón."},
{name:"Saque",cx:120,hand:true,
 keys:[[0,SPREP],[.2,SPREP],[.32,STOSS],[.45,SBACK],[.58,SHIT],[.7,SFOL],[1,SFOL]],
 ball:[[.32,.48,144,282,146,150,0,"o"],[.48,.58,146,150,140,262,0,"i"],[.58,1,140,262,900,440,200]],
 focus:[.5,.78,"Contacto con la palma de la mano"],
 cues:[[0,.3,"Detrás de la línea de fondo, con el balón en la mano."],[.3,.58,"Lanzamiento estable y brazo armado hacia atrás."],[.58,1,"Golpe con la palma: el balón debe pasar sobre la red."]],
 q:"¿Desde dónde se ejecuta el saque?",
 o:["Desde detrás de la línea de fondo","Desde la línea central de la cancha","Desde cualquier punto de la zona de ataque"],a:0,
 f:"El saque se hace desde la zona de saque, detrás de la línea de fondo, y el balón debe pasar sobre la red."}];

/* ---------- Dibujo ---------- */
function pose(keys,u){let i=0;while(i<keys.length-2&&u>keys[i+1][0])i++;const a=keys[i],b=keys[i+1];const k=sm(cl((u-a[0])/(b[0]-a[0]),0,1));return a[1].map((v,j)=>lerp(v,b[1][j],k));}
function ballPos(s,u,p){const g=s.ball;
 if(u<g[0][0])return s.hand?[s.cx+p[11],HIP+p[0]+p[12]]:[g[0][2],g[0][3]];
 let i=0;while(i<g.length-1&&u>=g[i+1][0])i++;const q=g[i];
 let k=cl((u-q[0])/(q[1]-q[0]),0,1);if(q[7]==="o")k=1-(1-k)*(1-k);if(q[7]==="i")k*=k;
 return[lerp(q[2],q[4],k),lerp(q[3],q[5],k)-q[6]*4*k*(1-k)];}
function limb(x1,y1,x2,y2,w,col){c.strokeStyle=col;c.lineWidth=w;c.lineCap="round";c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}
function rr(x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function player(cx,p){
 const hx=cx,hy=HIP+p[0],X=i=>hx+p[i],Y=i=>hy+p[i];
 const SK="#e2b08a",SKD="#be8c66",JR="#e8590c",SH="#14233f",SHD="#0d182c";
 const sx=X(3),sy=Y(4)+6;
 c.fillStyle="rgba(0,0,0,.3)";c.beginPath();c.ellipse(hx+8,GY+5,48,9,0,0,7);c.fill();
 const leg=(a,b,d,e,col,sc)=>{const kx=X(a),ky=Y(b),fx=X(d),fy=Y(e);
  limb(hx,hy,kx,ky,19,col);limb(kx,ky,fx,fy,13,col);
  c.fillStyle="#f4f4f4";c.beginPath();c.ellipse(fx+6,fy+2,13,6,0,0,7);c.fill();
  limb(hx,hy,lerp(hx,kx,.5),lerp(hy,ky,.5),23,sc);};
 const arm=(a,b,d,e,col)=>{const ex=X(a),ey=Y(b),hxx=X(d),hyy=Y(e);
  limb(sx,sy,ex,ey,12,col);limb(ex,ey,hxx,hyy,10,col);c.fillStyle=col;c.beginPath();c.arc(hxx,hyy,6.5,0,7);c.fill();};
 leg(17,18,19,20,SKD,SHD);arm(9,10,11,12,SKD);
 limb(hx,hy-2,sx,sy,36,JR);limb(hx-5,hy-2,sx-5,sy,10,"rgba(255,255,255,.18)");
 limb(hx,hy+4,hx,hy+12,32,SH);
 c.fillStyle="#fff";c.font="700 16px system-ui,sans-serif";c.textAlign="center";c.fillText("7",lerp(hx,sx,.5)+2,lerp(hy,sy,.5)+6);c.textAlign="left";
 leg(13,14,15,16,SK,SH);
 limb(sx,sy-4,X(1),Y(2)+8,10,SK);
 const gx=X(1),gy=Y(2);
 c.fillStyle="#2a1b12";c.beginPath();c.arc(gx-13,gy+3,5.5,0,7);c.fill();
 c.fillStyle=SK;c.beginPath();c.arc(gx,gy,13,0,7);c.fill();
 c.fillStyle="#2a1b12";c.beginPath();c.arc(gx,gy,13.6,Math.PI*.92,Math.PI*2.12);c.closePath();c.fill();
 c.fillStyle="#2a1b12";c.beginPath();c.arc(gx+6,gy-1,1.8,0,7);c.fill();
 arm(5,6,7,8,SK);}
function ball(x,y,ang,al){c.save();c.translate(x,y);c.globalAlpha=al;const r=13;
 const g=c.createRadialGradient(-4,-5,2,0,0,r);g.addColorStop(0,"#fffbe6");g.addColorStop(1,"#e9c46a");
 c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill();
 c.save();c.clip();c.rotate(ang);c.strokeStyle="#1c6fd1";c.lineWidth=2.6;
 for(let i=0;i<3;i++){c.rotate(2.0944);c.beginPath();c.arc(-r*1.1,0,r*1.02,-.85,.85);c.stroke();}c.restore();
 c.strokeStyle="rgba(0,0,0,.35)";c.lineWidth=1;c.beginPath();c.arc(0,0,r,0,7);c.stroke();c.restore();}

/* ---------- Estado y bucle ---------- */
let t=0,cur=0,play=false,last=0,clk=0,started=false,done=false;const ans=[null,null,null];
const poster=$("#poster"),panel=$("#panel"),endc=$("#end"),pp=$("#pp"),fill=$("#fill"),chips=[...document.querySelectorAll(".ch")];

function frame(){
 const s=S[cur],u=cl((t-cur*D)/D,0,1),p=pose(s.keys,u),b=ballPos(s,u,p);
 c.drawImage(bg,0,0,W,H);
 c.fillStyle="rgba(0,0,0,.25)";c.beginPath();c.ellipse(b[0],GY+8,11*cl(1-(GY-b[1])/600,.3,1),3.5,0,0,7);c.fill();
 player(s.cx,p);
 const b2=ballPos(s,Math.max(u-.012,0),p);
 if(Math.hypot(b[0]-b2[0],b[1]-b2[1])>3)for(let i=4;i>0;i--){const q=ballPos(s,Math.max(u-i*.012,0),p);ball(q[0],q[1],u*30,.1*(5-i)*.6);}
 ball(b[0],b[1],u*30,1);
 const f=s.focus;
 if(u>=f[0]&&u<=f[1]){const hx=s.cx+p[7],hy=HIP+p[0]+p[8],r=24+4*Math.sin(clk*7);
  c.strokeStyle="#ffd43b";c.lineWidth=3;c.beginPath();c.arc(hx,hy,r,0,7);c.stroke();
  c.font="600 15px system-ui,sans-serif";const w=c.measureText(f[2]).width+24,lx=cl(hx+34,10,W-w-10),ly=Math.max(hy-70,40);
  c.strokeStyle="#ffd43b";c.lineWidth=1.5;c.beginPath();c.moveTo(hx+r*.7,hy-r*.7);c.lineTo(lx+10,ly+30);c.stroke();
  rr(lx,ly,w,30,9);c.fillStyle="#ffd43b";c.fill();c.fillStyle="#1b1b1b";c.fillText(f[2],lx+12,ly+20);}
 c.font="700 16px system-ui,sans-serif";const ct=(cur+1)+"/3 · "+s.name,cw=c.measureText(ct).width+28;
 rr(16,16,cw,32,10);c.fillStyle="rgba(5,12,24,.75)";c.fill();c.fillStyle="#ffd43b";c.fillText(ct,30,38);
 const cue=s.cues.find(q=>u>=q[0]&&u<=q[1])||s.cues[s.cues.length-1];
 c.font="600 19px system-ui,sans-serif";const w=c.measureText(cue[2]).width+36;
 rr(W/2-w/2,488,w,38,12);c.fillStyle="rgba(5,12,24,.8)";c.fill();c.fillStyle="#fff";c.textAlign="center";c.fillText(cue[2],W/2,513);c.textAlign="left";}
function sync(){fill.style.width=Math.min(t/(3*D)*100,100)+"%";chips.forEach((b,i)=>b.classList.toggle("on",started&&i===cur));pp.textContent=play?"⏸ Pausar":"▶ Reproducir";}
function loop(ts){const dt=Math.min((ts-last)/1000||0,.1);last=ts;clk=ts/1000;
 if(play){t+=dt;if(t>=(cur+1)*D){t=(cur+1)*D;play=false;ask();}}
 frame();sync();requestAnimationFrame(loop);}

/* ---------- Preguntas ---------- */
function ask(){const s=S[cur];done=false;
 $("#qn").textContent="⏸ Pausa "+(cur+1)+" de 3 · "+s.name;$("#qt").textContent=s.q;$("#qf").textContent="";$("#nx").hidden=true;
 const box=$("#qo");box.innerHTML="";
 s.o.forEach((txt,i)=>{const b=document.createElement("button");b.className="opt";b.textContent=txt;b.onclick=()=>pick(i);box.appendChild(b);});
 panel.hidden=false;}
function pick(i){if(done)return;done=true;const s=S[cur],ok=i===s.a;ans[cur]=ok;
 [...$("#qo").children].forEach((b,j)=>{b.disabled=true;if(j===s.a)b.classList.add("ok");else if(j===i)b.classList.add("no");});
 $("#qf").textContent=(ok?"✅ ¡Correcto! ":"❌ No es esa. ")+s.f;
 $("#nx").textContent=cur<2?"Continuar el video ▶":"Ver resultado";$("#nx").hidden=false;}
$("#nx").onclick=()=>{panel.hidden=true;if(cur<2){cur++;play=true;}else finish();};
function finish(){const n=ans.filter(Boolean).length;$("#sc").textContent=n;
 $("#endmsg").textContent=n===3?"¡Excelente! Dominas los tres fundamentos.":n===2?"¡Muy bien! Repasa el fundamento que fallaste.":"Vuelve a ver el video y atiende a los puntos resaltados.";
 play=false;t=3*D;cur=2;endc.hidden=false;}

/* ---------- Controles ---------- */
function go(i){started=true;poster.hidden=true;panel.hidden=true;endc.hidden=true;cur=i;t=i*D;play=true;}
function reset(){t=0;cur=0;play=false;started=false;ans.fill(null);panel.hidden=true;endc.hidden=true;poster.hidden=false;}
$("#start").onclick=()=>go(0);
$("#again").onclick=()=>{reset();go(0);};
$("#rs").onclick=reset;
pp.onclick=()=>{if(!started){go(0);return;}if(!panel.hidden||!endc.hidden)return;play=!play;};
chips.forEach(b=>{b.onclick=()=>go(+b.dataset.i);});
requestAnimationFrame(loop);
})();
