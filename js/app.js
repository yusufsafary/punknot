
const cats=["NOT A PFP","NOT FOR SALE","NOT FOR TRAINING","NOT FOR PROFILING","NOT FOR IMPERSONATION","NOT YOUR AUDIENCE"];
const chips=document.querySelectorAll(".chip"),stamp=document.querySelector(".stamp");
chips.forEach(c=>c.addEventListener("click",()=>{chips.forEach(x=>x.classList.remove("on"));c.classList.add("on");if(stamp)stamp.textContent=c.textContent.trim();}));
document.querySelectorAll("[data-count]").forEach(el=>{let target=+el.dataset.count,start=performance.now();function tick(now){let p=Math.min(1,(now-start)/1600);let e=1-Math.pow(1-p,3);el.textContent=Math.round(target*e).toLocaleString("en-US");if(p<1)requestAnimationFrame(tick);}requestAnimationFrame(tick);});
const seal=document.querySelector(".seal"),result=document.querySelector(".result");
if(seal)seal.addEventListener("click",()=>{seal.textContent="SEAL OPENS AFTER MINT";if(result)result.textContent="Registry opens after mint. No wallet connection runs on this page yet.";});
const check=document.querySelector(".check");
if(check)check.addEventListener("submit",e=>{e.preventDefault();let v=check.querySelector("input").value.trim();result.textContent=/^0x[a-fA-F0-9]{40}$/.test(v)?"Address format valid. Registry lookup opens after mint.":"Enter a valid EVM wallet address.";});
