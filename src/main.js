import "./style.css";
const toast=document.getElementById("toast");
let toastTimer;
function notify(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2200);}
document.querySelectorAll("[data-tab]").forEach(button=>button.addEventListener("click",()=>{document.querySelectorAll("[data-tab]").forEach(x=>x.classList.remove("active"));button.classList.add("active");const tab=button.dataset.tab;if(tab!=="Гараж")notify("Раздел «"+tab+"» будет открыт на следующем этапе.");}));
document.querySelectorAll(".top-icons button,.resource button,.events h3 button,.hero-actions button,.radio-options button,.genre").forEach(button=>button.addEventListener("click",()=>{if(button.classList.contains("genre")){document.querySelectorAll(".genre").forEach(x=>x.classList.remove("selected"));button.classList.add("selected");notify("Выбран жанр: "+button.querySelector("b").textContent);}else if(button.id==="play"){button.textContent=button.textContent==="Ⅱ"?"▶":"Ⅱ";}else notify("Эта функция будет подключена в следующем этапе.");}));
