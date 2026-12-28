import "./style.css";

const toast=document.getElementById("toast");
let toastTimer;
const state={money:1248750,coins:8420,fuel:78,condition:42,repairs:0,races:0,cars:1,dayIncome:0};
function notify(message){
  toast.textContent=message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toast.classList.remove("show"),2400);
}
function formatMoney(value){return Math.round(value).toLocaleString("ru-RU")+" ₽";}
function update(){
  const resources=document.querySelectorAll(".resource b");
  if(resources[0])resources[0].textContent=formatMoney(state.money);
  if(resources[1])resources[1].textContent=state.coins.toLocaleString("ru-RU");
  if(resources[2])resources[2].textContent=state.fuel+" л";
  const goal=document.querySelector(".goal-progress b");
  if(goal)goal.textContent=Math.min(state.repairs+state.races,10)+" / 10";
  const bar=document.querySelector(".goal-progress i");
  if(bar)bar.style.width=Math.min((state.repairs+state.races)*10,100)+"%";
  const stats=document.querySelectorAll(".stats>div b");
  if(stats[0])stats[0].textContent=formatMoney(state.dayIncome);
  if(stats[2])stats[2].textContent=state.cars+" машина";
  const condition=document.querySelector(".car-condition");
  if(condition)condition.textContent="Состояние: "+state.condition+"%";
}
function action(button){
  const label=button.textContent.toLowerCase();
  if(label.includes("осмотр")){
    notify("Осмотр ВАЗ-2107: состояние "+state.condition+"%. Нужен ремонт кузова и двигателя.");
  }else if(label.includes("ремонт")){
    if(state.condition>=100){notify("Автомобиль уже полностью восстановлен!");return;}
    if(state.money<25000){notify("Недостаточно средств на ремонт.");return;}
    state.money-=25000;
    state.condition=Math.min(100,state.condition+20);
    state.repairs++;
    state.dayIncome+=5000;
    notify("Ремонт завершён! Состояние автомобиля: "+state.condition+"%. Потрачено 25 000 ₽.");
    update();
  }else if(label.includes("гонк")){
    if(state.fuel<10){notify("Недостаточно топлива. Заправь автомобиль.");return;}
    state.fuel-=10;
    state.races++;
    const reward=35000+Math.floor(Math.random()*15001);
    state.money+=reward;
    state.dayIncome+=reward;
    notify("Финиш! Ты заработал "+formatMoney(reward)+". Топливо: −10 л.");
    update();
  }else if(button.dataset.tab){
    const tab=button.dataset.tab;
    if(tab==="Гараж"){notify("Ты в гараже. Восстанавливай машину и зарабатывай.");return;}
    const messages={
      "Бизнес":"Автосалон: купи и продавай автомобили, чтобы увеличить доход.",
      "Персонал":"Персонал: найми механиков и управляющих на следующих этапах.",
      "Подработка":"Подработка: выполняй заказы и получай быстрые деньги.",
      "Коллекция":"Коллекция: здесь будут храниться все твои автомобили.",
      "Карта":"Карта мира: города и маршруты откроются по мере развития.",
      "Империя":"Империя откроется после развития бизнеса."
    };
    notify(messages[tab]||"Раздел скоро откроется.");
  }else if(button.classList.contains("genre")){
    document.querySelectorAll(".genre").forEach(x=>x.classList.remove("selected"));
    button.classList.add("selected");
    notify("Выбран жанр: "+button.querySelector("b").textContent);
  }else if(button.id==="play"){
    button.textContent=button.textContent==="Ⅱ"?"▶":"Ⅱ";
    notify(button.textContent==="Ⅱ"?"Радио включено":"Радио на паузе");
  }else if(button.closest(".resource")&&button.closest(".resource").classList.contains("fuel")){
    state.fuel=Math.min(100,state.fuel+22);
    state.money=Math.max(0,state.money-12000);
    update();notify("Заправка: +22 л. Списано 12 000 ₽.");
  }else{
    notify("Эта возможность появится в следующем обновлении.");
  }
}
document.querySelectorAll(".hero-actions button").forEach(button=>button.addEventListener("click",()=>action(button)));
document.querySelectorAll("[data-tab]").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll("[data-tab]").forEach(x=>x.classList.remove("active"));
  button.classList.add("active");action(button);
}));
document.querySelectorAll(".genre,.top-icons button,.resource button,.events h3 button,.radio-options button,.player-controls button").forEach(button=>button.addEventListener("click",()=>action(button)));
update();
