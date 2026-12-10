document.addEventListener("DOMContentLoaded",()=>{
 const toggle=document.querySelector(".menu-toggle"), nav=document.querySelector(".topbar nav");
 if(toggle&&nav) toggle.addEventListener("click",()=>nav.classList.toggle("open"));
 const grid=document.getElementById("indicatorGrid"), table=document.getElementById("indicatorTable");
 if(!grid||!window.indicators)return;
 const statusText={safe:"Стійкий",risk:"Зона ризику",danger:"Вразливий"};
 function render(filter="all"){
  const items=indicators.filter(x=>filter==="all"||x.status===filter);
  grid.innerHTML=items.map(x=>`<a class="indicator-card ${x.status}" href="#row-${x.id}"><div class="indicator-top"><span class="indicator-code">${x.id.toUpperCase()}</span><span class="status-pill">${statusText[x.status]}</span></div><div class="indicator-value">${x.value}</div><h3>${x.name}</h3><p>${x.desc}</p><div class="indicator-bottom"><span>${x.period}</span><b>Деталі ↗</b></div></a>`).join("");
 }
 render();
 document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");render(btn.dataset.filter)}));
 table.innerHTML=indicators.map(x=>`<tr id="row-${x.id}"><td><b>${x.name}</b><small>${x.period}</small></td><td class="table-value">${x.value}</td><td>${x.threshold}</td><td><span class="table-status ${x.status}">${statusText[x.status]}</span></td><td>${x.desc}</td></tr>`).join("");
});