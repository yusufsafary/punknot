
"use strict";
const CATS=["NOT A PFP","NOT FOR SALE","NOT FOR TRAINING","NOT FOR PROFILING","NOT FOR IMPERSONATION","NOT YOUR AUDIENCE"];
let currentCat=CATS[0];
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/* deterministic pseudo random */
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
/* pixel bust plate renderer: heavy clean, one stamp, plate fully inside frame */
function drawPlate(ctx,W,opts){
  const o=Object.assign({cat:CATS[0],serial:"#0001",seed:7,scan:-1,pulse:0,head:"#6b6b6b",dark:false,stamp:true},opts||{});
  const u=W/100;
  ctx.clearRect(0,0,W,W);
  ctx.fillStyle=o.dark?"#101010":"#f4f4f2";ctx.fillRect(0,0,W,W);
  /* fine grid */
  ctx.strokeStyle=o.dark?"rgba(255,255,255,.10)":"rgba(10,10,10,.09)";ctx.lineWidth=Math.max(1,u*.14);
  for(let i=0;i<=20;i++){const p=i*5*u;ctx.beginPath();ctx.moveTo(p,0);ctx.lineTo(p,W);ctx.stroke();ctx.beginPath();ctx.moveTo(0,p);ctx.lineTo(W,p);ctx.stroke();}
  /* refusal ring */
  ctx.strokeStyle=o.dark?"rgba(255,255,255,.30)":"rgba(10,10,10,.28)";ctx.lineWidth=2.6*u;
  ctx.beginPath();ctx.arc(50*u,44*u,31*u,0,Math.PI*2);ctx.stroke();
  ctx.strokeStyle=o.dark?"rgba(255,255,255,.45)":"rgba(10,10,10,.35)";ctx.lineWidth=.7*u;
  ctx.beginPath();ctx.arc(50*u,44*u,34.5*u,0,Math.PI*2);ctx.stroke();
  /* pixel bust, monumental */
  const G=44,cell=84*u/G,x0=8*u,y0=3*u,rand=rng(o.seed*7919+13);
  const shades=o.dark?[o.head,"#767676","#969696","#666666"]:[o.head,"#595959","#7a7a7a","#4d4d4d"];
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
    if(shoulders)fill=o.dark?(rand()>0.92?"#3a3a3a":"#1c1c1c"):(rand()>0.92?"#2e2e2e":"#0d0d0d");
    else fill=shades[Math.floor(rand()*shades.length)];
    if(edge&&rand()>0.74)fill=rand()>0.5?"#ffffff":"#0a0a0a";
    ctx.fillStyle=fill;
    ctx.fillRect(x0+gx*cell,y0+gy*cell,cell+0.5,cell+0.5);
  }
  /* collar V */
  ctx.fillStyle=o.dark?"#0a0a0a":"#ffffff";
  ctx.beginPath();ctx.moveTo(43.5*u,63*u);ctx.lineTo(56.5*u,63*u);ctx.lineTo(50*u,72*u);ctx.closePath();ctx.fill();
  /* cracks on empty face */
  ctx.strokeStyle=o.dark?"rgba(255,255,255,.75)":"rgba(10,10,10,.8)";ctx.lineWidth=.55*u;ctx.lineCap="round";
  const crack=[[43,22,45.5,30,43.8,38],[55,20,53.6,27],[58,30,56.4,38,57.6,44]];
  crack.forEach(c=>{ctx.beginPath();ctx.moveTo(c[0]*u,c[1]*u);for(let i=2;i<c.length;i+=2)ctx.lineTo(c[i]*u,c[i+1]*u);ctx.stroke();});
  /* scanline sweep */
  if(o.scan>=0){
    const sy=o.scan*W,grad=ctx.createLinearGradient(0,sy-9*u,0,sy+9*u);
    grad.addColorStop(0,"rgba(10,10,10,0)");grad.addColorStop(.5,o.dark?"rgba(255,255,255,.26)":"rgba(10,10,10,.20)");grad.addColorStop(1,"rgba(10,10,10,0)");
    ctx.fillStyle=grad;ctx.fillRect(0,sy-9*u,W,18*u);
    ctx.fillStyle=o.dark?"rgba(255,255,255,.9)":"rgba(10,10,10,.85)";ctx.fillRect(0,sy,W,Math.max(1.5,.35*u));
  }
  /* ONE stamp */
  if(o.stamp)drawStamp(ctx,W,o.cat,o.pulse,0,o.dark);
  /* plate footer, fully inside */
  /* plate footer, fully inside */
  ctx.fillStyle="#0a0a0a";ctx.fillRect(0,87*u,W,13*u);
  ctx.fillStyle="#ffffff";ctx.fillRect(0,86.4*u,W,.6*u);
  ctx.textBaseline="alphabetic";
  ctx.fillStyle="#ffffff";ctx.font=(6.2*u)+'px Anton, sans-serif';ctx.textAlign="left";
  ctx.fillText("PUNK",5*u,94.6*u);
  const pw=ctx.measureText("PUNK").width;
  ctx.strokeStyle="#ffffff";ctx.lineWidth=.28*u;ctx.strokeText("NOT",5*u+pw,94.6*u);
  ctx.fillStyle="#a3a3a3";ctx.font="600 "+(2.15*u)+'px "IBM Plex Mono", monospace';
  ctx.fillText("NO FACE · NO RANK · NO PERSONA",5.2*u,98.2*u);
  ctx.fillStyle="#ffffff";ctx.font=(5.6*u)+'px Anton, sans-serif';ctx.textAlign="right";
  ctx.fillText(o.serial,95*u,94.6*u);
  ctx.fillStyle="#a3a3a3";ctx.font="600 "+(2.15*u)+'px "IBM Plex Mono", monospace';
  ctx.fillText("PROOF OF REFUSAL",95*u,98.2*u);
}
function drawStamp(ctx,W,cat,pulse,pop,dark){
  const u=W/100;
  ctx.save();
  ctx.translate(50*u,57*u);ctx.rotate(-0.105);
  const grow=1+(pulse||0)*0.014+(pop||0);
  ctx.scale(grow,grow);
  const fs=(cat.length>16?6.4:cat.length>12?7.4:8.6)*u;
  ctx.font=fs+'px Anton, sans-serif';ctx.textAlign="center";ctx.textBaseline="middle";
  const tw=ctx.measureText(cat).width,bw=tw+9*u,bh=fs*1.72;
  ctx.fillStyle=dark?"rgba(10,10,10,.35)":"rgba(255,255,255,.22)";ctx.fillRect(-bw/2,-bh/2,bw,bh);
  ctx.strokeStyle=dark?"#ffffff":"#0a0a0a";ctx.lineWidth=1.15*u;ctx.strokeRect(-bw/2,-bh/2,bw,bh);
  ctx.lineWidth=.4*u;ctx.strokeRect(-bw/2+1.6*u,-bh/2+1.6*u,bw-3.2*u,bh-3.2*u);
  ctx.fillStyle=dark?"#ffffff":"#0a0a0a";ctx.fillText(cat,0,fs*0.04);
  ctx.restore();
}
/* hero living specimen */
const heroCanvas=document.querySelector("#specimen-canvas");
let heroCtx=null,heroSize=0,basePlate=null,heroVisible=true,stampPopAt=-1e9;
function buildBase(){
  basePlate=document.createElement("canvas");
  basePlate.width=heroSize;basePlate.height=heroSize;
  drawPlate(basePlate.getContext("2d"),heroSize,{cat:currentCat,serial:"#0001",seed:7,stamp:false});
}
function sizeHero(){
  if(!heroCanvas)return;
  const r=heroCanvas.getBoundingClientRect(),dpr=Math.min(1.75,window.devicePixelRatio||1);
  const next=Math.max(320,Math.round(r.width*dpr));
  heroCanvas.width=next;heroCanvas.height=next;
  heroCtx=heroCanvas.getContext("2d");
  if(next!==heroSize){heroSize=next;buildBase();}
}
const easeInOut=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
let frameNo=0,lastRoAt=0,fpsCount=0,fpsAt=performance.now(),fpsVal=60;
const roScan=document.querySelector("#ro-scan"),roFrame=document.querySelector("#ro-frame"),
      frameCoord=document.querySelector("#frame-coord"),scanPct=document.querySelector("#scan-pct"),fpsEl=document.querySelector("#scan-fps");
function drawHero(t){
  if(!heroCtx||!basePlate)return;
  const W=heroSize,u=W/100;
  heroCtx.clearRect(0,0,W,W);
  /* breathing: cached plate, transform only */
  const breathe=reduced?1:1+0.0055*Math.sin(t/2600);
  heroCtx.save();
  heroCtx.translate(W/2,W/2);heroCtx.scale(breathe,breathe);heroCtx.translate(-W/2,-W/2);
  heroCtx.drawImage(basePlate,0,0);
  heroCtx.restore();
  /* scanline sweep, eased, with rest between passes */
  if(!reduced){
    const cycle=(t%6800)/6800;
    if(cycle<0.72){
      const p=easeInOut(cycle/0.72),sy=p*W;
      const grad=heroCtx.createLinearGradient(0,sy-9*u,0,sy+9*u);
      grad.addColorStop(0,"rgba(10,10,10,0)");grad.addColorStop(.5,"rgba(10,10,10,.20)");grad.addColorStop(1,"rgba(10,10,10,0)");
      heroCtx.fillStyle=grad;heroCtx.fillRect(0,sy-9*u,W,18*u);
      heroCtx.fillStyle="rgba(10,10,10,.85)";heroCtx.fillRect(0,sy,W,Math.max(1.5,.32*u));
    }
  }
  /* stamp pulse + selection pop, easeOutBack */
  const pulse=reduced?0:Math.sin(t/820);
  let pop=0;
  const pt=(t-stampPopAt)/460;
  if(!reduced&&pt>=0&&pt<1)pop=0.085*Math.sin(Math.PI*pt)*(1-0.35*pt);
  drawStamp(heroCtx,W,currentCat,pulse,pop);
  frameNo++;fpsCount++;
  if(t-lastRoAt>120){
    lastRoAt=t;
    const cycle=reduced?0:(t%6800)/6800;
    const pct=cycle<0.72?Math.round(easeInOut(cycle/0.72)*100):100;
    if(roScan)roScan.textContent="Y "+String(pct).padStart(3,"0")+"% · X 050%";
    if(roFrame)roFrame.textContent="F"+String(frameNo%100000).padStart(5,"0");
    if(frameCoord)frameCoord.textContent="SCAN Y:"+String(pct).padStart(3,"0")+"%";
    if(scanPct)scanPct.textContent=String(pct).padStart(3,"0")+"%";
    if(t-fpsAt>=1000){fpsVal=Math.min(120,Math.round(fpsCount*1000/(t-fpsAt)));fpsCount=0;fpsAt=t;}
    if(fpsEl)fpsEl.textContent=fpsVal+" FPS";
  }
}
if(heroCanvas){
  sizeHero();drawHero(0);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{buildBase();drawHero(performance.now());});
  if("IntersectionObserver" in window){
    new IntersectionObserver(es=>{heroVisible=es[0].isIntersecting;},{rootMargin:"80px"}).observe(heroCanvas);
  }
  if(!reduced){
    (function loop(t){
      if(heroVisible&&!document.hidden)drawHero(t);
      requestAnimationFrame(loop);
    })(0);
  }
  let rz;window.addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(()=>{sizeHero();drawHero(performance.now());},140);},{passive:true});
}
/* wall cells */
document.querySelectorAll(".cell canvas").forEach(cv=>{
  const cat=cv.dataset.cat,serial=cv.dataset.serial,seed=+cv.dataset.seed,dark=cv.dataset.dark==="1";
  cv.width=400;cv.height=400;
  const render=()=>drawPlate(cv.getContext("2d"),400,{cat:cat,serial:serial,seed:seed,dark:dark,head:dark?"#8a8a8a":"#6b6b6b"});
  render();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(render);
});

/* hero technical readout */
const CAT_META=CATS.map((c,i)=>{
  let h=2166136261;for(const ch of c){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)>>>0;}
  return {code:"CAT."+String(i+1).padStart(2,"0"),hash:"0x"+h.toString(16).padStart(8,"0")+"…0001",bits:i};
});
const roCat=document.querySelector("#ro-cat"),roCode=document.querySelector("#ro-code"),
      roHash=document.querySelector("#ro-hash"),roFlags=document.querySelector("#ro-flags"),
      miniTerm=document.querySelector("#mini-term");
function updateReadout(name){
  const i=Math.max(0,CATS.indexOf(name)),m=CAT_META[i];
  if(roCat)roCat.textContent=name;
  if(roCode)roCode.textContent=m.code+" / 06";
  if(roHash)roHash.textContent=m.hash;
  if(roFlags)Array.from(roFlags.children).forEach((el,j)=>el.classList.toggle("on",j===i));
  if(miniTerm){miniTerm.innerHTML="&gt; consent://plate/0001?cat=<b>"+m.code.toLowerCase()+"</b>&amp;state=blank&amp;flags="+
    CATS.map((_,j)=>j===i?"1":"0").join("")+"&amp;seal=planned";
    miniTerm.classList.remove("swap");void miniTerm.offsetWidth;miniTerm.classList.add("swap");}
}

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
  if(termOut){termOut.innerHTML="&gt; REFUSAL SET: <b>"+name+"</b> · STATE: BLANK / LIQUID · SEAL: PLANNED<span class=\"cursor\"></span>";
    termOut.classList.remove("swap");void termOut.offsetWidth;termOut.classList.add("swap");}
  updateReadout(name);
  stampPopAt=performance.now();
  if(reduced)drawHero(performance.now());
}
chips.forEach(c=>c.addEventListener("click",()=>selectCat(c.textContent.trim())));
updateReadout(currentCat);
termRows.forEach(r=>r.addEventListener("click",()=>selectCat(r.dataset.cat)));
cells.forEach(cell=>cell.addEventListener("click",()=>{selectCat(cell.dataset.cat);window.scrollTo({top:0,behavior:reduced?"auto":"smooth"});}));
/* counters: easeOutExpo, start when visible */
document.querySelectorAll("[data-count]").forEach(el=>{
  const target=+el.dataset.count;
  const run=()=>{
    if(reduced){el.textContent=target.toLocaleString("en-US");return;}
    const start=performance.now(),dur=1500;
    (function tick(now){
      const p=Math.min(1,(now-start)/dur);
      const e=p===1?1:1-Math.pow(2,-10*p);
      el.textContent=Math.round(target*e).toLocaleString("en-US");
      if(p<1)requestAnimationFrame(tick);
    })(start);
  };
  if("IntersectionObserver" in window&&!reduced){
    const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){run();io.disconnect();}},{threshold:.35});
    io.observe(el);
  }else run();
});
/* seal + checker, honest pre-mint */
const seal=document.querySelector(".seal"),result=document.querySelector(".result");
function setResult(msg){if(!result)return;result.textContent=msg;result.classList.remove("swap");void result.offsetWidth;result.classList.add("swap");}
if(seal)seal.addEventListener("click",()=>{seal.textContent="SEAL OPENS AFTER MINT";setResult("Registry opens after mint. No wallet connection runs on this page yet.");});
const check=document.querySelector(".check");
if(check)check.addEventListener("submit",e=>{e.preventDefault();const v=check.querySelector("input").value.trim();
  setResult(/^0x[a-fA-F0-9]{40}$/.test(v)?"Address format valid. Registry lookup opens after mint.":"Enter a valid EVM wallet address.");});
/* live UTC clock */
const clock=document.querySelector("#utc-clock");
let lastClock="";
function tickClock(){if(!clock)return;const d=new Date();
  const v="SYS.UTC "+String(d.getUTCHours()).padStart(2,"0")+":"+String(d.getUTCMinutes()).padStart(2,"0")+":"+String(d.getUTCSeconds()).padStart(2,"0");
  if(v!==lastClock){clock.textContent=v;lastClock=v;}}
tickClock();setInterval(tickClock,1000);
/* stagger reveal: JS-gated, IO-triggered, timed fallback so content never stays hidden */
document.documentElement.classList.add("js");
(function(){
  const groups=document.querySelectorAll(".stagger");
  groups.forEach(g=>{Array.from(g.children).forEach((el,i)=>el.style.setProperty("--i",i));});
  const reveal=el=>el.classList.add("in");
  if(reduced||!("IntersectionObserver" in window)){groups.forEach(reveal);return;}
  const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){reveal(e.target);io.unobserve(e.target);}});},{threshold:.06,rootMargin:"0px 0px -4% 0px"});
  groups.forEach(g=>io.observe(g));
  setTimeout(()=>groups.forEach(reveal),2200);
})();
/* page transition: quick fade on internal navigation */
if(!reduced){
  document.querySelectorAll('a[href^="/"]').forEach(a=>{
    a.addEventListener("click",e=>{
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==="_blank")return;
      const href=a.getAttribute("href");
      if(href===location.pathname||href.startsWith("/llms")||href.startsWith("/skill"))return;
      e.preventDefault();
      document.body.classList.add("leaving");
      setTimeout(()=>{location.href=href;},175);
    });
  });
  window.addEventListener("pageshow",()=>document.body.classList.remove("leaving"));
}
