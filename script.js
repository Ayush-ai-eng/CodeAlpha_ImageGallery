const photos = [
  ["mountains","Snow ridge at sunrise",1036],["city","Night streets",1067],["water","Calm lake",1043],
  ["mountains","Valley trail",1018],["city","Old town rooftops",1031],["water","Rocky shore",1053],
  ["mountains","Peak above the clouds",1016],["city","Glass towers",1048],["water","Waves at dusk",1050],
  ["mountains","Pine forest slope",1039],["city","Bridge lights",1047],["water","River bend",1015]
];
const grid = document.getElementById("grid");
const lb = document.getElementById("lightbox"), lbImg = document.getElementById("lbImg"), lbCap = document.getElementById("lbCap");
let visible = [], current = 0, lastFocus;

photos.forEach(([cat, title, id], i) => {
  const b = document.createElement("button");
  b.className = "item"; b.dataset.cat = cat; b.dataset.index = i;
  b.innerHTML = `<img src="https://picsum.photos/id/${id}/600/450" alt="${title}" loading="lazy"><span>${title}</span>`;
  b.onclick = () => open(i);
  grid.appendChild(b);
});

function updateVisible(){ visible = [...grid.children].filter(el => !el.classList.contains("hide")).map(el => +el.dataset.index); }
updateVisible();

document.querySelectorAll(".filters button").forEach(btn => btn.onclick = () => {
  document.querySelector(".filters .active").classList.remove("active");
  btn.classList.add("active");
  const f = btn.dataset.filter;
  [...grid.children].forEach(el => el.classList.toggle("hide", f !== "all" && el.dataset.cat !== f));
  updateVisible();
});

function show(){
  const [, title, id] = photos[visible[current]];
  lbImg.src = `https://picsum.photos/id/${id}/1400/1050`; lbImg.alt = title;
  lbCap.textContent = `${title} (${current + 1} of ${visible.length})`;
}
function open(i){ lastFocus = document.activeElement; current = visible.indexOf(i); lb.hidden = false; show(); document.getElementById("close").focus(); }
function close(){ lb.hidden = true; lastFocus && lastFocus.focus(); }
function step(d){ current = (current + d + visible.length) % visible.length; show(); }

document.getElementById("prev").onclick = () => step(-1);
document.getElementById("next").onclick = () => step(1);
document.getElementById("close").onclick = close;
lb.onclick = e => { if (e.target === lb) close(); };
document.addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape") close();
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
});
