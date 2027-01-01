
"use strict";
const CATS=["NOT A PFP","NOT FOR SALE","NOT FOR TRAINING","NOT FOR PROFILING","NOT FOR IMPERSONATION","NOT YOUR AUDIENCE"];
let currentCat=CATS[0];
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/* typewriter headline: fixed line boxes, zero layout shift */
(function(){
  const lines=Array.from(document.querySelectorAll(".tw-line"));
  if(!lines.length)return;
  const full=lines.map(el=>el.dataset.text||"");
  function render(counts,active){
    lines.forEach((el,i)=>{
      el.querySelector(".tw-text").textContent=full[i].slice(0,counts[i]);
      el.classList.toggle("active",i===active);
      el.classList.toggle("done",counts[i]>=full[i].length&&i!==active);
    });
  }
  if(reduced){render(full.map(t=>t.length),-1);return;}
  let counts=[0,0,0],line=0,phase="type",timer=0;
  function tick(){
    if(document.hidden){timer=setTimeout(tick,500);return;}
    if(phase==="type"){
      if(counts[line]<full[line].length){counts[line]++;render(counts,line);timer=setTimeout(tick,full[line][counts[line]-1]===" "?120:72);return;}
      if(line<2){line++;render(counts,line);timer=setTimeout(tick,260);return;}
      phase="hold";render(counts,2);timer=setTimeout(tick,2800);return;
    }
    if(phase==="hold"){phase="erase";timer=setTimeout(tick,80);return;}
    if(line>=0){
      if(counts[line]>0){counts[line]--;render(counts,line);timer=setTimeout(tick,28);return;}
      line--;if(line>=0){render(counts,line);timer=setTimeout(tick,120);return;}
    }
    counts=[0,0,0];line=0;phase="type";render(counts,0);timer=setTimeout(tick,650);
  }
  render(counts,0);timer=setTimeout(tick,450);
})();

/* deterministic pseudo random */
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
/* pixel bust plate renderer: heavy clean, one stamp, plate fully inside frame */
function drawPlate(ctx,W,opts){
  const o=Object.assign({cat:CATS[0],serial:"#0001",seed:7,scan:-1,pulse:0,head:"#ffffff",dark:false,stamp:true,layer:"all"},opts||{});
  const u=W/100;
  ctx.clearRect(0,0,W,W);
  const L=o.layer;
  if(L==="all"||L==="bg"){
  ctx.fillStyle=o.dark?"#160a2e":"#925cff";ctx.fillRect(0,0,W,W);
  /* fine grid */
  ctx.strokeStyle=o.dark?"rgba(196,181,253,.14)":"rgba(255,255,255,.16)";ctx.lineWidth=Math.max(1,u*.14);
  for(let i=0;i<=20;i++){const p=i*5*u;ctx.beginPath();ctx.moveTo(p,0);ctx.lineTo(p,W);ctx.stroke();ctx.beginPath();ctx.moveTo(0,p);ctx.lineTo(W,p);ctx.stroke();}
  }
  if(L==="all"||L==="ring"){
  /* refusal ring */
  ctx.strokeStyle=o.dark?"rgba(146,92,255,.85)":"rgba(12,8,24,.9)";ctx.lineWidth=2.6*u;
  ctx.beginPath();ctx.arc(50*u,44*u,31*u,0,Math.PI*2);ctx.stroke();
  ctx.strokeStyle=o.dark?"rgba(255,255,255,.5)":"rgba(255,255,255,.65)";ctx.lineWidth=.7*u;
  ctx.beginPath();ctx.arc(50*u,44*u,34.5*u,0,Math.PI*2);ctx.stroke();
  /* ring tick marks so rotation reads clearly */
  ctx.strokeStyle=o.dark?"#c4b5fd":"#0c0818";ctx.lineWidth=1.5*u;ctx.lineCap="butt";
  for(let i=0;i<24;i++){const a=i/24*Math.PI*2,big=i%6===0,r1=(big?35.6:36.6)*u,r2=38.6*u;
    ctx.beginPath();ctx.moveTo(50*u+Math.cos(a)*r1,44*u+Math.sin(a)*r1);ctx.lineTo(50*u+Math.cos(a)*r2,44*u+Math.sin(a)*r2);ctx.stroke();}
  }
  if(L==="all"||L==="bust"){
  /* pixel bust, monumental */
  const G=44,cell=84*u/G,x0=8*u,y0=3*u,rand=rng(o.seed*7919+13);
  const shades=o.dark?[o.head,"#ede9fe","#c4b5fd","#ffffff"]:[o.head,"#f5f3ff","#e9e4ff","#ffffff"];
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
    if(shoulders)fill=o.dark?(rand()>0.9?"#925cff":"#0c0818"):(rand()>0.9?"#7c3aed":"#0c0818");
    else fill=shades[Math.floor(rand()*shades.length)];
    if(edge&&rand()>0.74)fill=rand()>0.5?"#ffffff":"#0c0818";
    ctx.fillStyle=fill;
    ctx.fillRect(x0+gx*cell,y0+gy*cell,cell+0.5,cell+0.5);
  }
  /* collar V */
  ctx.fillStyle=o.dark?"#925cff":"#ffffff";
  ctx.beginPath();ctx.moveTo(43.5*u,63*u);ctx.lineTo(56.5*u,63*u);ctx.lineTo(50*u,72*u);ctx.closePath();ctx.fill();
  /* cracks on empty face */
  ctx.strokeStyle=o.dark?"rgba(146,92,255,.9)":"rgba(12,8,24,.75)";ctx.lineWidth=.55*u;ctx.lineCap="round";
  const crack=[[43,22,45.5,30,43.8,38],[55,20,53.6,27],[58,30,56.4,38,57.6,44]];
  crack.forEach(c=>{ctx.beginPath();ctx.moveTo(c[0]*u,c[1]*u);for(let i=2;i<c.length;i+=2)ctx.lineTo(c[i]*u,c[i+1]*u);ctx.stroke();});
  }
  /* scanline sweep */
  if(o.scan>=0){
    const sy=o.scan*W,grad=ctx.createLinearGradient(0,sy-9*u,0,sy+9*u);
    grad.addColorStop(0,"rgba(146,92,255,0)");grad.addColorStop(.5,o.dark?"rgba(146,92,255,.4)":"rgba(255,255,255,.32)");grad.addColorStop(1,"rgba(146,92,255,0)");
    ctx.fillStyle=grad;ctx.fillRect(0,sy-9*u,W,18*u);
    ctx.fillStyle=o.dark?"#925cff":"#ffffff";ctx.fillRect(0,sy,W,Math.max(1.5,.35*u));
  }
  /* ONE stamp */
  if(o.stamp&&L==="all")drawStamp(ctx,W,o.cat,o.pulse,0,o.dark);
  if(L!=="all"&&L!=="bg")return;
  /* plate footer, fully inside */
  ctx.fillStyle="#0c0818";ctx.fillRect(0,87*u,W,13*u);
  ctx.fillStyle="#925cff";ctx.fillRect(0,86.4*u,W,.6*u);
  ctx.textBaseline="alphabetic";
  ctx.fillStyle="#ffffff";ctx.font=(6.2*u)+'px Anton, sans-serif';ctx.textAlign="left";
  ctx.fillText("PUNK",5*u,94.6*u);
  const pw=ctx.measureText("PUNK").width;
  ctx.strokeStyle="#925cff";ctx.lineWidth=.28*u;ctx.strokeText("NOT",5*u+pw,94.6*u);
  ctx.fillStyle="#c4b5fd";ctx.font="600 "+(2.15*u)+'px "IBM Plex Mono", monospace';
  ctx.fillText("NO FACE · NO RANK · NO PERSONA",5.2*u,98.2*u);
  ctx.fillStyle="#ffffff";ctx.font=(5.6*u)+'px Anton, sans-serif';ctx.textAlign="right";
  ctx.fillText(o.serial,95*u,94.6*u);
  ctx.fillStyle="#c4b5fd";ctx.font="600 "+(2.15*u)+'px "IBM Plex Mono", monospace';
  ctx.fillText("PROOF OF REFUSAL",95*u,98.2*u);
}
function drawStamp(ctx,W,cat,pulse,pop,dark,swing){
  const u=W/100;
  ctx.save();
  ctx.translate(50*u,57*u);ctx.rotate(-0.105+(swing||0));
  const grow=1+(pulse||0)*0.03+(pop||0);
  ctx.scale(grow,grow);
  const fs=(cat.length>16?6.4:cat.length>12?7.4:8.6)*u;
  ctx.font=fs+'px Anton, sans-serif';ctx.textAlign="center";ctx.textBaseline="middle";
  const tw=ctx.measureText(cat).width,bw=tw+9*u,bh=fs*1.72;
  ctx.fillStyle=dark?"rgba(146,92,255,.3)":"rgba(255,255,255,.88)";ctx.fillRect(-bw/2,-bh/2,bw,bh);
  ctx.strokeStyle=dark?"#925cff":"#0c0818";ctx.lineWidth=1.15*u;ctx.strokeRect(-bw/2,-bh/2,bw,bh);
  ctx.lineWidth=.4*u;ctx.strokeRect(-bw/2+1.6*u,-bh/2+1.6*u,bw-3.2*u,bh-3.2*u);
  ctx.fillStyle=dark?"#ffffff":"#0c0818";ctx.fillText(cat,0,fs*0.04);
  ctx.restore();
}
/* hero living specimen */
const heroCanvas=document.querySelector("#specimen-canvas");
let heroCtx=null,heroSize=0,basePlate=null,ringLayer=null,bustLayer=null,heroVisible=true,stampPopAt=-1e9;
function layerCanvas(layer){
  const c=document.createElement("canvas");c.width=heroSize;c.height=heroSize;
  drawPlate(c.getContext("2d"),heroSize,{cat:currentCat,serial:"#0001",seed:7,stamp:false,layer:layer});
  return c;
}
function buildBase(){
  basePlate=layerCanvas("bg");ringLayer=layerCanvas("ring");bustLayer=layerCanvas("bust");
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
  /* real object motion, camera and plate stay fixed.
     reduced-motion keeps a slow gentle version instead of freezing. */
  const amp=reduced?0.35:1,sp=reduced?0.45:1;
  heroCtx.drawImage(basePlate,0,0);
  /* ring rotates around bust centre */
  heroCtx.save();
  heroCtx.translate(50*u,44*u);heroCtx.rotate(amp*t*0.000055*sp);heroCtx.translate(-50*u,-44*u);
  heroCtx.drawImage(ringLayer,0,0);
  heroCtx.restore();
  /* bust itself: bob, head tilt, shoulder breathing */
  const bob=Math.sin(t*0.0016*sp)*1.7*u*amp;
  const tilt=Math.sin(t*0.0011*sp)*0.038*amp;
  const breatheY=1+Math.sin(t*0.0021*sp)*0.014*amp;
  const breatheX=1+Math.sin(t*0.0021*sp+0.6)*0.008*amp;
  heroCtx.save();
  heroCtx.translate(50*u,86*u+bob);heroCtx.rotate(tilt);heroCtx.scale(breatheX,breatheY);heroCtx.translate(-50*u,-86*u);
  heroCtx.drawImage(bustLayer,0,0);
  heroCtx.restore();
  /* scanline sweep, eased, with rest between passes */
  if(!reduced){
    const cycle=(t%4400)/4400;
    if(cycle<0.72){
      const p=easeInOut(cycle/0.72),sy=p*W;
      const grad=heroCtx.createLinearGradient(0,sy-9*u,0,sy+9*u);
      grad.addColorStop(0,"rgba(255,255,255,0)");grad.addColorStop(.5,"rgba(255,255,255,.34)");grad.addColorStop(1,"rgba(255,255,255,0)");
      heroCtx.fillStyle=grad;heroCtx.fillRect(0,sy-9*u,W,18*u);
      heroCtx.fillStyle="#ffffff";heroCtx.fillRect(0,sy,W,Math.max(1.5,.32*u));
    }
  }
  /* stamp pulse + selection pop, easeOutBack */
  const pulse=Math.sin(t*0.0026*sp)*amp;
  const swing=Math.sin(t*0.0019*sp+0.8)*0.065*amp;
  let pop=0;
  const pt=(t-stampPopAt)/460;
  if(pt>=0&&pt<1)pop=0.085*Math.sin(Math.PI*pt)*(1-0.35*pt);
  drawStamp(heroCtx,W,currentCat,pulse,pop,false,swing);
  frameNo++;fpsCount++;
  if(t-lastRoAt>120){
    lastRoAt=t;
    const cycle=reduced?0:(t%4400)/4400;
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
    new IntersectionObserver(es=>{heroVisible=es[0].isIntersecting;},{rootMargin:"240px"}).observe(heroCanvas);
  }
  (function loop(t){
    if(heroVisible&&!document.hidden)drawHero(t);
    requestAnimationFrame(loop);
  })(0);
  let rz;window.addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(()=>{sizeHero();drawHero(performance.now());},140);},{passive:true});
}
/* wall cells */
document.querySelectorAll(".cell canvas").forEach(cv=>{
  const cat=cv.dataset.cat,serial=cv.dataset.serial,seed=+cv.dataset.seed,dark=cv.dataset.dark==="1";
  cv.width=400;cv.height=400;
  const render=()=>drawPlate(cv.getContext("2d"),400,{cat:cat,serial:serial,seed:seed,dark:dark,head:"#ffffff"});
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
    CATS.map((_,j)=>j===i?"1":"0").join("")+"&amp;seal=planned · tap to open terminal";
    miniTerm.classList.remove("swap");void miniTerm.offsetWidth;miniTerm.classList.add("swap");}
}

/* interactive super terminal */
const conLog=document.querySelector("#console-log"),conForm=document.querySelector("#console-form"),
      conInput=document.querySelector("#console-input"),conSugg=document.querySelector("#console-sugg");
const COMMANDS=["help","status","allocation","mint","cat 01","cat 02","cat 03","cat 04","cat 05","cat 06","seal","blank","flags","invariant","wall","clear"];
let conHistory=[],conHistIdx=-1,conBooted=false;
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function logLine(html,cls){
  if(!conLog)return;
  const d=document.createElement("div");d.className="ln "+(cls||"out");d.innerHTML=html;
  conLog.appendChild(d);
  while(conLog.children.length>140)conLog.removeChild(conLog.firstChild);
  conLog.scrollTop=conLog.scrollHeight;
}
function flagsBits(){const i=Math.max(0,CATS.indexOf(currentCat));return CATS.map((_,j)=>j===i?"1":"0").join("");}
function statusLines(){
  const i=Math.max(0,CATS.indexOf(currentCat)),m=CAT_META[i];
  logLine("plate <b>#0001</b> · state <b>BLANK / LIQUID</b> · seal <b>PLANNED</b>");
  logLine("refusal <b>"+esc(currentCat)+"</b> · "+m.code+"/06 · flags "+flagsBits()+" · hash "+m.hash);
  logLine("face ABSENT · streak DAY 000 · chain INK · archive PRE-MINT","dim");
  logLine("mint <b>FREE</b> · team <b>111</b> · GTD <b>555 FCFS</b> · WL <b>1,556 FCFS</b> · supply <b>2,222</b>");
}
function runCommand(raw,echo){
  const input=(raw||"").trim().toLowerCase().replace(/\s+/g," ");
  if(echo!==false)logLine(esc(raw.trim()||""),"cmd");
  if(!input)return;
  conHistory.push(input);conHistIdx=conHistory.length;
  const catMatch=input.match(/^cat\.?\s?0?([1-6])$/);
  if(input==="help"){
    logLine("<b>help</b> · command index");
    logLine("<b>status</b> · plate, refusal, flags, hash");
    logLine("<b>allocation</b> · free mint split &nbsp; <b>mint</b> · mint status");
    logLine("<b>cat 01-06</b> · set refusal category, syncs scanner + stamp + wall");
    logLine("<b>seal</b> · sealing status &nbsp; <b>blank</b> · blank state");
    logLine("<b>flags</b> · consent flag bits &nbsp; <b>invariant</b> · blank + sealed = 2,222");
    logLine("<b>wall</b> · jump to archive grid &nbsp; <b>clear</b> · wipe terminal","dim");
  }else if(input==="status"){statusLines();
  }else if(input==="allocation"||input==="mint"){
    logLine("supply <b>2,222</b> · mint price <b>FREE</b> · schedule <b>UNANNOUNCED</b>");
    logLine("team <b>111</b> free · GTD <b>555</b> FCFS free · WL <b>1,556</b> FCFS free");
  }else if(catMatch){
    const name=CATS[+catMatch[1]-1];
    selectCat(name,"terminal");
    logLine("refusal set → <b>"+esc(name)+"</b> · stamp, scanner, flags, wall synced");
  }else if(input==="seal"){
    logLine("seal status <b>PLANNED</b> · sealing opens after mint · no burn, backing locks inside NFT wallet");
    const sb=document.querySelector(".seal");if(sb)sb.click();
  }else if(input==="blank"){
    logLine("state <b>BLANK / LIQUID</b> · unit moves freely · reroll open · streak not started");
  }else if(input==="flags"){
    logLine("consent flags <b>"+flagsBits()+"</b> · active bit = "+CAT_META[Math.max(0,CATS.indexOf(currentCat))].code+" "+esc(currentCat));
    CATS.forEach((c,j)=>logLine((j===CATS.indexOf(currentCat)?"■ ":"□ ")+CAT_META[j].code+" "+esc(c),j===CATS.indexOf(currentCat)?"out":"dim"));
  }else if(input==="invariant"){
    logLine("invariant <b>BLANK 0 + SEALED 0 = 2,222</b> · open 2,222 · capacity fixed, states move inside");
  }else if(input==="wall"){
    logLine("archive grid ↓ 16 preview plates · tap a plate, refusal syncs back here");
    const w=document.querySelector("#wall");
    if(w)w.scrollIntoView({behavior:reduced?"auto":"smooth",block:"start"});
  }else if(input==="clear"){
    if(conLog)conLog.innerHTML="";
    logLine("terminal cleared · type <b>help</b>","dim");
  }else{
    const near=COMMANDS.filter(c=>c.startsWith(input.split(" ")[0]));
    logLine("unknown command: "+esc(input),"err");
    logLine(near.length?"did you mean <b>"+near.join("</b> · <b>")+"</b>?":"type <b>help</b> for command index","dim");
  }
  renderSugg("");
}
function renderSugg(prefix){
  if(!conSugg)return;
  const p=(prefix||"").trim().toLowerCase();
  conSugg.innerHTML="";
  COMMANDS.forEach(c=>{
    const b=document.createElement("button");b.type="button";b.textContent=c;
    if(p&&c.startsWith(p))b.classList.add("match");
    b.addEventListener("click",()=>{runCommand(c);if(conInput){conInput.value="";conInput.focus({preventScroll:true});}});
    conSugg.appendChild(b);
  });
}
if(conForm&&conInput){
  conForm.addEventListener("submit",e=>{
    e.preventDefault();
    runCommand(conInput.value);
    conInput.value="";renderSugg("");
  });
  conInput.addEventListener("input",()=>renderSugg(conInput.value));
  conInput.addEventListener("keydown",e=>{
    if(e.key==="ArrowUp"){e.preventDefault();if(conHistIdx>0){conHistIdx--;conInput.value=conHistory[conHistIdx]||"";}}
    else if(e.key==="ArrowDown"){e.preventDefault();if(conHistIdx<conHistory.length-1){conHistIdx++;conInput.value=conHistory[conHistIdx]||"";}else{conHistIdx=conHistory.length;conInput.value="";}}
    else if(e.key==="Tab"){
      const p=conInput.value.trim().toLowerCase();
      const m=COMMANDS.filter(c=>c.startsWith(p));
      if(m.length){e.preventDefault();conInput.value=m[0];renderSugg(m[0]);}
    }
  });
  renderSugg("");
  logLine("PUNKNOT consent terminal · archive PRE-MINT · chain INK","dim");
  logLine("type <b>help</b> · or tap a command chip below");
  statusLines();
  conBooted=true;
}
const miniBtn=document.querySelector("#mini-term");
if(miniBtn)miniBtn.addEventListener("click",()=>{
  const t=document.querySelector("#terminal");
  if(t)t.scrollIntoView({behavior:reduced?"auto":"smooth",block:"start"});
  setTimeout(()=>{if(conInput)conInput.focus({preventScroll:true});},reduced?60:650);
});
/* category selection */
const chips=document.querySelectorAll(".chip"),term=document.querySelector("#term-refusal"),
      termOut=document.querySelector("#terminal-out"),termRows=document.querySelectorAll(".term-row"),
      cells=document.querySelectorAll(".cell");
function selectCat(name,source){
  currentCat=name;
  chips.forEach(x=>x.classList.toggle("on",x.textContent.trim()===name));
  termRows.forEach(x=>x.classList.toggle("on",x.dataset.cat===name));
  cells.forEach(x=>x.classList.toggle("on",x.dataset.cat===name));
  if(term)term.textContent=name;
  if(termOut){termOut.innerHTML="&gt; REFUSAL SET: <b>"+name+"</b> · STATE: BLANK / LIQUID · SEAL: PLANNED<span class=\"cursor\"></span>";
    termOut.classList.remove("swap");void termOut.offsetWidth;termOut.classList.add("swap");}
  updateReadout(name);
  if(conBooted&&source!=="terminal")logLine("sync ← "+(source||"ui")+" · refusal <b>"+esc(name)+"</b> · flags "+flagsBits(),"dim");
  stampPopAt=performance.now();
  drawHero(performance.now());
}
chips.forEach(c=>c.addEventListener("click",()=>selectCat(c.textContent.trim(),"hero chip")));
updateReadout(currentCat);
termRows.forEach(r=>r.addEventListener("click",()=>selectCat(r.dataset.cat,"category row")));
cells.forEach(cell=>cell.addEventListener("click",()=>{selectCat(cell.dataset.cat,"wall plate");window.scrollTo({top:0,behavior:reduced?"auto":"smooth"});}));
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

/* v13: scroll progress + specimen pointer parallax, transform only */
(function(){
  const bar=document.createElement("div");bar.id="scroll-progress";document.body.appendChild(bar);
  let ticking=false;
  const upd=()=>{const h=document.documentElement;const max=h.scrollHeight-h.clientHeight;
    bar.style.transform="scaleX("+(max>0?Math.min(1,h.scrollTop/max):0)+")";ticking=false;};
  window.addEventListener("scroll",()=>{if(!ticking){ticking=true;requestAnimationFrame(upd);}},{passive:true});
  upd();
  if(reduced||!window.matchMedia("(pointer: fine)").matches)return;
  const frame=document.querySelector(".frame"),spec=document.querySelector(".specimen");
  if(!frame||!spec)return;
  let raf=0,tx=0,ty=0;
  spec.addEventListener("pointermove",e=>{
    const r=spec.getBoundingClientRect();
    tx=((e.clientX-r.left)/r.width-.5)*2;ty=((e.clientY-r.top)/r.height-.5)*2;
    if(!raf)raf=requestAnimationFrame(()=>{raf=0;
      frame.style.transform="perspective(1100px) rotateY("+(tx*2.4).toFixed(2)+"deg) rotateX("+(-ty*2.4).toFixed(2)+"deg) translateZ(0)";});
  },{passive:true});
  spec.addEventListener("pointerleave",()=>{frame.style.transform="";});
})();

/* v21: hero command output sync + state machine terminal + allocation bars */
(function(){
  const out=document.querySelector("#hero-out");
  function syncOut(){
    if(!out)return;
    out.innerHTML="&gt; refusal=<b>"+esc(currentCat)+"</b> · state=BLANK · seal=PLANNED · flags="+flagsBits()+"<span class=\"cursor\"></span>";
    out.classList.remove("swap");void out.offsetWidth;out.classList.add("swap");
  }
  document.querySelectorAll(".chip").forEach(c=>c.addEventListener("click",syncOut));
  syncOut();

  const STATES={
    blank:{cmd:"$ state --show blank",big:"Blank <em>/ Liquid</em>",
      desc:"One unit, one empty bust. Choose a boundary, move freely, reroll, or exit before sealing.",
      meta:[["Liquidity","Open"],["Streak","Not started"],["Exit","Anytime"]]},
    sealed:{cmd:"$ state --show sealed",big:"Sealed <em>/ Committed</em>",
      desc:"Backing locks inside NFT wallet architecture. No burn. Streak clock starts, consent status turns readable.",
      meta:[["Liquidity","Locked"],["Streak","Running"],["Exit","Sealed"]]},
    broken:{cmd:"$ state --show broken",big:"Broken <em>/ Recorded</em>",
      desc:"Violation stays public. A NOT FOR SALE unit listed for sale cracks into Refusal Broken. History stays visible.",
      meta:[["Liquidity","Marked"],["Streak","Void"],["Exit","Recorded"]]}
  };
  const tabs=Array.from(document.querySelectorAll(".state-tab"));
  const body=document.querySelector("#state-body"),dots=Array.from(document.querySelectorAll(".state-progress i"));
  if(tabs.length&&body){
    let idx=0,auto=null,stopped=reduced;
    function show(i){
      idx=i;const key=tabs[i].dataset.state,s=STATES[key];
      tabs.forEach((t,j)=>{t.classList.toggle("on",j===i);t.setAttribute("aria-selected",j===i?"true":"false");});
      dots.forEach((d,j)=>d.classList.toggle("on",j===i));
      body.innerHTML='<p class="state-cmd"><b>&gt;</b> '+s.cmd+'</p>'+
        '<p class="state-big">'+s.big+'</p>'+
        '<p class="state-desc">'+s.desc+'</p>'+
        '<div class="state-meta">'+s.meta.map(m=>'<div><small>'+m[0]+'</small><b>'+m[1]+'</b></div>').join("")+'</div>';
      body.classList.remove("state-swap");void body.offsetWidth;body.classList.add("state-swap");
    }
    function cycle(){if(stopped)return;auto=setTimeout(()=>{show((idx+1)%3);cycle();},4200);}
    tabs.forEach((t,i)=>t.addEventListener("click",()=>{stopped=true;clearTimeout(auto);show(i);}));
    const term=document.querySelector(".state-term");
    if(term&&"IntersectionObserver" in window){
      new IntersectionObserver(es=>{if(es[0].isIntersecting&&!auto&&!stopped)cycle();},{threshold:.25}).observe(term);
    }else cycle();
    show(0);
  }
  const alloc=document.querySelector(".alloc-term");
  if(alloc){
    if(reduced||!("IntersectionObserver" in window))alloc.classList.add("in");
    else new IntersectionObserver((es,io)=>{if(es[0].isIntersecting){alloc.classList.add("in");io.disconnect();}},{threshold:.2}).observe(alloc);
  }
})();
