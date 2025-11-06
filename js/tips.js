
function $(s,r=document){return r.querySelector(s)}
function $all(s,r=document){return [...r.querySelectorAll(s)]}

const DEFAULT_TIPS = [
  "Scan reviews & maps before booking.",
  "Keep digital copies of documents.",
  "Learn 3 local phrases for greetings & thanks.",
  "Use offline maps and pin your hotel.",
  "Carry a reusable water bottle."
];

function renderTips(){
  const list = $("#tipsList");
  list.innerHTML = "";
  DEFAULT_TIPS.forEach(t=>{
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.textContent = t;
    list.appendChild(li);
  });
  const extras = JSON.parse(localStorage.getItem("user_tips")||"[]");
  extras.forEach(t=>{
    const li = document.createElement("li");
    li.className = "list-group-item list-group-item-success";
    li.textContent = t.text + " — " + t.name;
    list.appendChild(li);
  });
}
renderTips();

function renderFavorites(){
  const wrap = $("#favList");
  const items = JSON.parse(localStorage.getItem("travel_favs") || "[]");
  wrap.innerHTML = "";
  if (items.length===0){
    wrap.innerHTML = '<p class="text-muted">No favorites yet.</p>';
    return;
  }
  items.forEach(d=>{
    const col = document.createElement("div");
    col.className = "col-12 col-md-6";
    col.innerHTML = `
      <div class="card h-100 card-zoom">
        <img src="${d.img}" class="card-img-top" alt="${d.city}">
        <div class="card-body">
          <h5 class="card-title">${d.city}, ${d.country}</h5>
          <span class="badge-pill">${d.rating} ⭐</span>
        </div>
      </div>`;
    wrap.appendChild(col);
  });
}
renderFavorites();

$("#clearFavsBtn")?.addEventListener("click", ()=>{
  localStorage.removeItem("travel_favs");
  renderFavorites();
});

const form = $("#tipForm");
const nameInput = $("#tipName");
const tipText = $("#tipText");
const tipStatus = $("#tipStatus");

form?.addEventListener("submit", (e)=>{
  e.preventDefault();
  let valid = true;
  if (!nameInput.value.trim()){ nameInput.classList.add("is-invalid"); valid=false; }
  else nameInput.classList.remove("is-invalid");
  if (!tipText.value.trim()){ tipText.classList.add("is-invalid"); valid=false; }
  else tipText.classList.remove("is-invalid");
  if (!valid){
    tipStatus.textContent = "Please correct the errors.";
    tipStatus.className = "text-danger";
    return;
  }
  const payload = { name: nameInput.value.trim(), text: tipText.value.trim(), ts: Date.now() };
  const current = JSON.parse(localStorage.getItem("user_tips") || "[]");
  current.push(payload);
  localStorage.setItem("user_tips", JSON.stringify(current));
  tipStatus.textContent = "Thanks for your tip!";
  tipStatus.className = "text-success";
  form.reset();
  renderTips();
});
