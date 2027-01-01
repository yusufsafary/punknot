
"use strict";
const CATS=["NOT A PFP","NOT FOR SALE","NOT FOR TRAINING","NOT FOR PROFILING","NOT FOR IMPERSONATION","NOT YOUR AUDIENCE"];
let currentCat=CATS[0];
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/* deterministic pseudo random */
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
/* pixel bust plate renderer: heavy clean, one stamp, plate fully inside frame */
function drawPlate(ctx,W,opts){
  const o=Object.assign({cat:CATS[0],serial:"#0001",seed:7,scan:-1,pulse:0,head:"#5d6675",dark:false},opts||{});
  const u=W/100;
  ctx.clearRect(0,0,W,W);
  ctx.fillStyle=o.dark?"#171126":"#efe4cb";ctx.fillRect(0,0,W,W);
  /* fine grid */
  ctx.strokeStyle=o.dark?"rgba(196,181,253,.10)":"rgba(19,14,32,.09)";ctx.lineWidth=Math.max(1,u*.14);
  for(let i=0;i<=20;i++){const p=i*5*u;ctx.beginPath();ctx.moveTo(p,0);ctx.lineTo(p,W);ctx.stroke();ctx.beginPath();ctx.moveTo(0,p);ctx.lineTo(W,p);ctx.stroke();}
  /* refusal ring */
  ctx.strokeStyle="rgba(217,35,35,.30)";ctx.lineWidth=2.6*u;
  ctx.beginPath();ctx.arc(50*u,44*u,31*u,0,Math.PI*2);ctx.stroke();
  ctx.strokeStyle=o.dark?"rgba(255,46,136,.5)":"rgba(109,40,255,.35)";ctx.lineWidth=.7*u;
  ctx.beginPath();ctx.arc(50*u,44*u,34.5*u,0,Math.PI*2);ctx.stroke();
  /* pixel bust, monumental */
  const G=44,cell=84*u/G,x0=8*u,y0=3*u,rand=rng(o.seed*7919+13);
  const shades=[o.head,"#525b69","#687180","#49515e"];
  for(let gy=0;gy<G;gy++)for(let gx=0;gx<G;gx++){
    const nx=(gx+0.5)/G,ny=(gy+0.5)/G;
    const taper=1-Math.max(0,ny-0.44)*1.05;
    const headEq=((nx-0.5)/(0.212*Math.max(0.62,taper)))**2+((ny-0.325)/0.265)**2;
    const head=headEq<1;
    const neck=nx>0.44&&nx<0.56&&ny>=0.54&&ny<0.66;
    const shHalf=0.335+Math.max(0,(ny-0.635))*0.42;
    const shoulders=ny>=0.635&&ny<0.985&&Math.abs(nx-0.5)<Math.min(0.465,shHalf);
    if(!head&&!neck&&!shoulders)continue;
    const edge=headEq>0.86&&head;
    let fill;
    if(shoulders)fill=rand()>0.92?"#241a3d":"#161020";
    else fill=shades[Math.floor(rand()*shades.length)];
    if(edge&&rand()>0.74)fill=rand()>0.5?"#ff2e88":"#d92323";
    ctx.fillStyle=fill;
    ctx.fillRect(x0+gx*cell,y0+gy*cell,cell+0.5,cell+0.5);
  }
  /* collar V */
  ctx.fillStyle=o.dark?"#efe4cb":"#f7f0dc";
  ctx.beginPath();ctx.moveTo(43.5*u,63*u);ctx.lineTo(56.5*u,63*u);ctx.lineTo(50*u,72*u);ctx.closePath();ctx.fill();
  /* cracks on empty face */
  ctx.strokeStyle="rgba(19,14,32,.75)";ctx.lineWidth=.55*u;ctx.lineCap="round";
  const crack=[[43,22,45.5,30,43.8,38],[55,20,53.6,27],[58,30,56.4,38,57.6,44]];
  crack.forEach(c=>{ctx.beginPath();ctx.moveTo(c[0]*u,c[1]*u);for(let i=2;i<c.length;i+=2)ctx.lineTo(c[i]*u,c[i+1]*u);ctx.stroke();});
  /* scanline sweep */
  if(o.scan>=0){
    const sy=o.scan*W,grad=ctx.createLinearGradient(0,sy-9*u,0,sy+9*u);
    grad.addColorStop(0,"rgba(109,40,255,0)");grad.addColorStop(.5,"rgba(255,46,136,.30)");grad.addColorStop(1,"rgba(109,40,255,0)");
    ctx.fillStyle=grad;ctx.fillRect(0,sy-9*u,W,18*u);
    ctx.fillStyle="rgba(255,46,136,.85)";ctx.fillRect(0,sy,W,Math.max(1.5,.35*u));
  }
  /* ONE stamp */
  ctx.save();
  ctx.translate(50*u,57*u);ctx.rotate(-0.105);
  const fs=(o.cat.length>16?6.4:o.cat.length>12?7.4:8.6)*u*(1+o.pulse*0.012);
  ctx.font=fs+'px Anton, sans-serif';ctx.textAlign="center";ctx.textBaseline="middle";
  const tw=ctx.measureText(o.cat).width,bw=tw+9*u,bh=fs*1.72;
  ctx.fillStyle="rgba(247,240,220,.14)";ctx.fillRect(-bw/2,-bh/2,bw,bh);
  ctx.strokeStyle="#d92323";ctx.lineWidth=1.15*u;ctx.strokeRect(-bw/2,-bh/2,bw,bh);
  ctx.lineWidth=.4*u;ctx.strokeRect(-bw/2+1.6*u,-bh/2+1.6*u,bw-3.2*u,bh-3.2*u);
  ctx.fillStyle="#d92323";ctx.fillText(o.cat,0,fs*0.04);
  ctx.restore();
  /* plate footer, fully inside */
  ctx.fillStyle="#130e20";ctx.fillRect(0,87*u,W,13*u);
  ctx.fillStyle="#d92323";ctx.fillRect(0,86.4*u,W,.6*u);
  ctx.textBaseline="alphabetic";
  ctx.fillStyle="#f7f0dc";ctx.font=(6.2*u)+'px Anton, sans-serif';ctx.textAlign="left";
  ctx.fillText("PUNK",5*u,94.6*u);
  const pw=ctx.measureText("PUNK").width;
  ctx.fillStyle="#ff453a";ctx.fillText("NOT",5*u+pw,94.6*u);
  ctx.fillStyle="#c4b5fd";ctx.font="600 "+(2.15*u)+'px "IBM Plex Mono", monospace';
  ctx.fillText("NO FACE · NO RANK · NO PERSONA",5.2*u,98.2*u);
  ctx.fillStyle="#ff453a";ctx.font=(5.6*u)+'px Anton, sans-serif';ctx.textAlign="right";
  ctx.fillText(o.serial,95*u,94.6*u);
  ctx.fillStyle="#c4b5fd";ctx.font="600 "+(2.15*u)+'px "IBM Plex Mono", monospace';
  ctx.fillText("PROOF OF REFUSAL",95*u,98.2*u);
}
/* hero living specimen */
const heroCanvas=document.querySelector("#specimen-canvas");
let heroCtx=null,heroSize=0;
function sizeHero(){
  if(!heroCanvas)return;
  const r=heroCanvas.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1);
  heroSize=Math.max(320,Math.round(r.width*dpr));
  heroCanvas.width=heroSize;heroCanvas.height=heroSize;
  heroCtx=heroCanvas.getContext("2d");
}
function drawHero(t){
  if(!heroCtx)return;
  const cycle=reduced?-1:((t/6400)%1.35);
  const scan=cycle<0||cycle>1?-1:cycle;
  const pulse=reduced?0:Math.sin(t/760);
  drawPlate(heroCtx,heroSize,{cat:currentCat,serial:"#0001",seed:7,scan:scan,pulse:pulse});
}
if(heroCanvas){
  sizeHero();drawHero(0);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>drawHero(0));
  let last=0;
  if(!reduced)(function loop(t){if(t-last>50){drawHero(t);last=t;}requestAnimationFrame(loop);})(0);
  let rz;window.addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(()=>{sizeHero();drawHero(0);},160);});
}
/* wall cells */
document.querySelectorAll(".cell canvas").forEach(cv=>{
  const cat=cv.dataset.cat,serial=cv.dataset.serial,seed=+cv.dataset.seed,dark=cv.dataset.dark==="1";
  cv.width=480;cv.height=480;
  const render=()=>drawPlate(cv.getContext("2d"),480,{cat:cat,serial:serial,seed:seed,dark:dark,head:dark?"#7c7396":"#5d6675"});
  render();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(render);
});
/* category selection */
const chips=document.querySelectorAll(".chip"),term=document.querySelector("#term-refusal"),
      termOut=document.querySelector("#terminal-out"),termRows=document.querySelectorAll(".term-row"),
      cells=document.querySelectorAll(".cell");
function selectCat(name){
  currentCat=name;
  chips.forEach(x=>x.classList.toggle("on",x.textContent.trim()===name));
  termRows.forEach(x=>x.classList.toggle("on",x.dataset.cat===name));
  cells.forEach(x=>x.classList.toggle("on",x.dataset.cat===name));
  if(term)term.textContent=name;
  if(termOut)termOut.innerHTML="&gt; REFUSAL SET: <b>"+name+"</b> · STATE: BLANK / LIQUID · SEAL: PLANNED";
  drawHero(performance.now());
}
chips.forEach(c=>c.addEventListener("click",()=>selectCat(c.textContent.trim())));
termRows.forEach(r=>r.addEventListener("click",()=>selectCat(r.dataset.cat)));
cells.forEach(cell=>cell.addEventListener("click",()=>{selectCat(cell.dataset.cat);window.scrollTo({top:0,behavior:reduced?"auto":"smooth"});}));
/* counters */
document.querySelectorAll("[data-count]").forEach(el=>{
  const target=+el.dataset.count;
  if(reduced){el.textContent=target.toLocaleString("en-US");return;}
  const start=performance.now();
  (function tick(now){const p=Math.min(1,(now-start)/1600),e=1-Math.pow(1-p,3);
    el.textContent=Math.round(target*e).toLocaleString("en-US");
    if(p<1)requestAnimationFrame(tick);})(start);
});
/* seal + checker, honest pre-mint */
const seal=document.querySelector(".seal"),result=document.querySelector(".result");
if(seal)seal.addEventListener("click",()=>{seal.textContent="SEAL OPENS AFTER MINT";if(result)result.textContent="Registry opens after mint. No wallet connection runs on this page yet.";});
const check=document.querySelector(".check");
if(check)check.addEventListener("submit",e=>{e.preventDefault();const v=check.querySelector("input").value.trim();
  result.textContent=/^0x[a-fA-F0-9]{40}$/.test(v)?"Address format valid. Registry lookup opens after mint.":"Enter a valid EVM wallet address.";});
/* live UTC clock */
const clock=document.querySelector("#utc-clock");
function tickClock(){if(!clock)return;const d=new Date();
  clock.textContent="SYS.UTC "+String(d.getUTCHours()).padStart(2,"0")+":"+String(d.getUTCMinutes()).padStart(2,"0")+":"+String(d.getUTCSeconds()).padStart(2,"0");}
tickClock();setInterval(tickClock,1000);
/* content always visible: no reveal hiding */
