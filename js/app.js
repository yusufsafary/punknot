
const chips=document.querySelectorAll(".chip"),stamp=document.querySelector(".stamp"),term=document.querySelector("#term-refusal");
function selectCat(name){chips.forEach(x=>x.classList.toggle("on",x.textContent.trim()===name));if(stamp)stamp.textContent=name;if(term)term.textContent=name;}
chips.forEach(c=>c.addEventListener("click",()=>selectCat(c.textContent.trim())));
document.querySelectorAll(".cell").forEach(cell=>cell.addEventListener("click",()=>{let s=cell.querySelector("span");if(s)selectCat(s.textContent.trim());window.scrollTo({top:0,behavior:"smooth"});}));
document.querySelectorAll("[data-count]").forEach(el=>{let target=+el.dataset.count,start=performance.now();function tick(now){let p=Math.min(1,(now-start)/1600);let e=1-Math.pow(1-p,3);el.textContent=Math.round(target*e).toLocaleString("en-US");if(p<1)requestAnimationFrame(tick);}requestAnimationFrame(tick);});
const seal=document.querySelector(".seal"),result=document.querySelector(".result");
if(seal)seal.addEventListener("click",()=>{seal.textContent="SEAL OPENS AFTER MINT";if(result)result.textContent="Registry opens after mint. No wallet connection runs on this page yet.";});
const check=document.querySelector(".check");
if(check)check.addEventListener("submit",e=>{e.preventDefault();let v=check.querySelector("input").value.trim();result.textContent=/^0x[a-fA-F0-9]{40}$/.test(v)?"Address format valid. Registry lookup opens after mint.":"Enter a valid EVM wallet address.";});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll("section,.machine").forEach(el=>{el.classList.add("rv");io.observe(el);});
