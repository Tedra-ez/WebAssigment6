
function $(s,r=document){return r.querySelector(s)}
function $all(s,r=document){return [...r.querySelectorAll(s)]}

const citySelect = $("#citySelect");
const styleSelect = $("#styleSelect");
const planWrap = $("#planWrap");

function populateCities(){
  if (!citySelect) return;
  (window.DESTS||[]).forEach(d=>{
    const opt = document.createElement("option");
    opt.value = d.city;
    opt.textContent = `${d.city}, ${d.country}`;
    citySelect.appendChild(opt);
  });
}
populateCities();

function genPlan(city, style){
  const bank = {
    classic: ["City tour", "Museum visit", "Iconic landmark", "Historic quarter", "Sunset viewpoint", "Local market"],
    foodie: ["Street food walk", "Cafe hopping", "Local bakery", "Night market", "Cooking class", "Farmers' market"],
    budget: ["Free walking tour", "Public park", "Neighborhood stroll", "Gallery free day", "Picnic", "Community event"],
    adventure: ["Hike", "Bike ride", "Kayak/boat", "Cliff viewpoint", "Hidden trail", "Surf/board"]
  };
  const items = bank[style] || bank.classic;
  const days = [1,2,3].map(day => {
    const start = (day-1)*2;
    return { day, activities: items.slice(start, start+2) };
  });
  return { city, style, days };
}

function renderPlan(plan){
  planWrap.innerHTML = "";
  plan.days.forEach(d=>{
    const card = document.createElement("div");
    card.className = "p-3 border rounded-3";
    card.innerHTML = `<h6 class="mb-2">Day ${d.day}</h6>`;
    const ul = document.createElement("ul");
    ul.className = "mb-0";
    d.activities.forEach(a=>{
      const li = document.createElement("li");
      li.textContent = a;
      ul.appendChild(li);
    });
    card.appendChild(ul);
    planWrap.appendChild(card);
  });
}

let currentPlan = null;
$("#genBtn")?.addEventListener("click", ()=>{
  const city = citySelect.value || (window.DESTS?.[0]?.city || "Paris");
  const style = styleSelect.value || "classic";
  currentPlan = genPlan(city, style);
  renderPlan(currentPlan);
});

function savePlan(){
  if (!currentPlan) return;
  const key = "travel_plans";
  const cur = JSON.parse(localStorage.getItem(key) || "[]");
  cur.push({ ...currentPlan, ts: new Date().toISOString() });
  localStorage.setItem(key, JSON.stringify(cur));
  renderSavedPlans();
}
$("#savePlanBtn")?.addEventListener("click", savePlan);

function renderSavedPlans(){
  const wrap = $("#savedPlans");
  if (!wrap) return;
  const key = "travel_plans";
  const cur = JSON.parse(localStorage.getItem(key) || "[]");
  wrap.innerHTML = "";
  cur.forEach((p, idx)=>{
    const item = document.createElement("div");
    item.className = "d-flex align-items-center justify-content-between border rounded-3 p-2";
    item.innerHTML = `<span>${p.city} — ${p.style} (${new Date(p.ts).toLocaleDateString()})</span>
      <button class="btn btn-sm btn-outline-primary" data-idx="${idx}">Load</button>`;
    wrap.appendChild(item);
  });
  wrap.addEventListener("click",(e)=>{
    const btn = e.target.closest("button[data-idx]");
    if(!btn) return;
    const idx = Number(btn.dataset.idx);
    const list = JSON.parse(localStorage.getItem(key) || "[]");
    currentPlan = list[idx];
    renderPlan(currentPlan);
  }, { once:true });
}
renderSavedPlans();

$("#clearPlansBtn")?.addEventListener("click", ()=>{
  localStorage.removeItem("travel_plans");
  renderSavedPlans();
});

const CITY_COORDS = {
  "Paris": [48.8566, 2.3522],
  "Tokyo": [35.6762, 139.6503],
  "New York": [40.7128, -74.0060],
  "Istanbul": [41.0082, 28.9784],
  "Rome": [41.9028, 12.4964],
  "Cape Town": [-33.9249, 18.4241],
  "Sydney": [-33.8688, 151.2093]
};

$("#weatherBtn")?.addEventListener("click", async ()=>{
  const city = citySelect.value || "Paris";
  const coords = CITY_COORDS[city] || CITY_COORDS["Paris"];
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords[0]}&longitude=${coords[1]}&hourly=temperature_2m&forecast_days=1`;
  const wrap = $("#weatherWrap");
  wrap.textContent = "Loading weather…";
  try{
    const res = await fetch(url);
    if (!res.ok) throw new Error("API error "+res.status);
    const data = await res.json();
    const temps = data?.hourly?.temperature_2m?.slice(8, 21) || []; // daytime hours
    const avg = temps.reduce((a,b)=>a+b,0)/Math.max(temps.length,1);
    wrap.innerHTML = `<div class="alert alert-info mb-0">
      Avg daytime temp in <b>${city}</b> today: <b>${avg.toFixed(1)}°C</b>
    </div>`;
  } catch(err){
    wrap.innerHTML = `<div class="alert alert-danger">Failed to load weather. ${err.message}</div>`;
  }
});