function $(s, r=document){ return r.querySelector(s); }
function $all(s, r=document){ return [...r.querySelectorAll(s)]; }
function setYear(){ $("#year").textContent = "© " + new Date().getFullYear() + " · Travel Guide"; }
setYear();

(function initTheme(){
  const saved = localStorage.getItem("theme") || "light";
  if (saved === "dark") document.body.classList.add("dark");
})();
$("#themeToggle")?.addEventListener("click", ()=>{
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark":"light");
});

(function navActive(){
  const page = document.body.dataset.page;
  $all(".nav-link").forEach(a=>{
    const href = a.getAttribute("href")||"";
    if (href.includes(page)) a.classList.add("active");
  });
})();

const DESTS = [
  { id:1, city:"Paris", country:"France", region:"Europe", rating:4.9, budget:120, img:"https://picsum.photos/seed/paris/480/300", desc:"Art, cafes, and the Eiffel Tower." },
  { id:2, city:"Tokyo", country:"Japan", region:"Asia", rating:4.8, budget:90, img:"https://picsum.photos/seed/tokyo/480/300", desc:"Neon streets and ancient temples." },
  { id:3, city:"New York", country:"USA", region:"Americas", rating:4.7, budget:110, img:"https://picsum.photos/seed/nyc/480/300", desc:"Skylines, parks, and museums." },
  { id:4, city:"Istanbul", country:"Turkey", region:"Asia", rating:4.6, budget:70, img:"https://picsum.photos/seed/istanbul/480/300", desc:"Bridges of cultures, bazaars." },
  { id:5, city:"Rome", country:"Italy", region:"Europe", rating:4.7, budget:80, img:"https://picsum.photos/seed/rome/480/300", desc:"Ancient ruins & pasta." },
  { id:6, city:"Cape Town", country:"South Africa", region:"Africa", rating:4.5, budget:60, img:"https://picsum.photos/seed/capetown/480/300", desc:"Mountains, ocean, vineyards." },
  { id:7, city:"Sydney", country:"Australia", region:"Oceania", rating:4.6, budget:100, img:"https://picsum.photos/seed/sydney/480/300", desc:"Harbour life & beaches." }
];

window.DESTS = DESTS;

const destGrid = $("#destGrid");
let modal, modalEls = {};

function renderDestinations(list){
  if(!destGrid) return;
  destGrid.innerHTML = "";
  list.forEach(d => {
    const col = document.createElement("div");
    col.className = "col-12 col-sm-6 col-lg-4";
    col.innerHTML = `
      <div class="card h-100 card-zoom">
        <img src="${d.img}" class="card-img-top" alt="${d.city}">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${d.city}, ${d.country}</h5>
          <p class="card-text small flex-grow-1">${d.desc}</p>
          <div class="d-flex align-items-center justify-content-between">
            <span class="badge-pill">${d.rating} ⭐</span>
            <div class="btn-group">
              <button class="btn btn-sm btn-outline-primary" data-action="view" data-id="${d.id}">View</button>
              <button class="btn btn-sm btn-primary" data-action="fav" data-id="${d.id}">❤</button>
            </div>
          </div>
        </div>
      </div>`;
    destGrid.appendChild(col);
  });
}

function initHome(){
  if(!destGrid) return;
  renderDestinations(DESTS);
  modal = new bootstrap.Modal($("#destModal"));
  modalEls = {
    title: $("#modalTitle"),
    img: $("#modalImg"),
    desc: $("#modalDesc"),
    region: $("#modalRegion"),
    budget: $("#modalBudget"),
    rating: $("#modalRating"),
    favBtn: $("#favBtn")
  };

  const searchInput = $("#searchInput");
  searchInput?.addEventListener("keyup", (e)=>{
    filterAndRender();
  });

  $("#regionSelect")?.addEventListener("change", filterAndRender);
  $("#sortSelect")?.addEventListener("change", filterAndRender);

  $("#resetBtn")?.addEventListener("click", ()=>{
    if (searchInput) searchInput.value = "";
    $("#regionSelect").value = "all";
    $("#sortSelect").value = "default";
    renderDestinations(DESTS);
  });

  destGrid.addEventListener("click", (e)=>{
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const dest = DESTS.find(x=>x.id===id);
    if (!dest) return;
    const action = btn.dataset.action;
    if (action==="view") openModal(dest);
    if (action==="fav") addToFavorites(dest);
  });
}

function filterAndRender(){
  const q = ($("#searchInput")?.value||"").toLowerCase().trim();
  const region = $("#regionSelect")?.value || "all";
  const sort = $("#sortSelect")?.value || "default";

  let list = DESTS.filter(d => 
    d.city.toLowerCase().includes(q) ||
    d.country.toLowerCase().includes(q) ||
    d.desc.toLowerCase().includes(q)
  );
  if (region!=="all") list = list.filter(d=>d.region===region);

  switch (sort){
    case "rating-desc": list.sort((a,b)=>b.rating-a.rating); break;
    case "price-asc": list.sort((a,b)=>a.budget-b.budget); break;
    default: break;
  }
  renderDestinations(list);
}

function openModal(d){
  modalEls.title.textContent = `${d.city}, ${d.country}`;
  modalEls.img.src = d.img;
  modalEls.desc.textContent = d.desc;
  modalEls.region.textContent = d.region;
  modalEls.budget.textContent = d.budget;
  modalEls.rating.textContent = d.rating;
  modalEls.favBtn.onclick = ()=> addToFavorites(d);
  modal.show();
}

function addToFavorites(item){
  const key="travel_favs";
  const cur = JSON.parse(localStorage.getItem(key) || "[]");
  if (!cur.some(x=>x.id===item.id)){
    cur.push(item);
    localStorage.setItem(key, JSON.stringify(cur));
    alert("Added to favorites ✔");
  } else {
    alert("Already in favorites");
  }
}

if (document.body.dataset.page === "home") initHome();