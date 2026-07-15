
const shareData={title:"이관이 부사장 | ㈜명일엠에스",text:"㈜명일엠에스 이관이 부사장 전자명함",url:location.href};
async function shareCard(){try{if(navigator.share){await navigator.share(shareData)}else if(navigator.clipboard){await navigator.clipboard.writeText(location.href);alert("전자명함 주소가 복사되었습니다.")}else{prompt("아래 주소를 복사해 주세요.",location.href)}}catch(e){if(e.name!=="AbortError")prompt("아래 주소를 복사해 주세요.",location.href)}}
document.getElementById("shareTop").addEventListener("click",shareCard);
document.getElementById("shareBottom").addEventListener("click",shareCard);
const io=new IntersectionObserver((entries)=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")}),{threshold:.08});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
window.addEventListener("scroll",()=>{const h=document.documentElement;const p=(h.scrollTop/(h.scrollHeight-h.clientHeight))*100;document.getElementById("progressBar").style.width=p+"%"});


document.querySelectorAll(".tab-button").forEach(button=>{
  button.addEventListener("click",()=>{
    const target=button.dataset.tab;
    document.querySelectorAll(".tab-button").forEach(b=>b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach(p=>p.classList.remove("active"));
    button.classList.add("active");
    document.getElementById("tab-"+target).classList.add("active");
  });
});
