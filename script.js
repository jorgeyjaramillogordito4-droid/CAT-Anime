const anime = [
  {id:1,title:"Attack on Titan",genre:"Action",year:"2013",rating:"9.1",image:"https://image.tmdb.org/t/p/w500/hTP1DtLGFamjfu8WqjnuQdP1n4i.jpg"},
  {id:2,title:"Jujutsu Kaisen",genre:"Action",year:"2020",rating:"8.6",image:"https://image.tmdb.org/t/p/w500/fHpKWq9ayzSk8nSwqRap3Q9b1gV.jpg"},
  {id:3,title:"One Piece",genre:"Adventure",year:"1999",rating:"9.0",image:"https://image.tmdb.org/t/p/w500/cMD9Ygz11zjJzAovURpO75Qg7rT.jpg"},
  {id:4,title:"Demon Slayer",genre:"Fantasy",year:"2019",rating:"8.7",image:"https://image.tmdb.org/t/p/w500/xUfRJu2B5q8x8g1A0A3Z3Yz9Z0J.jpg"},
  {id:5,title:"Your Name",genre:"Drama",year:"2016",rating:"8.8",image:"https://image.tmdb.org/t/p/w500/q719jXXEzOoYaps6apqyYd6x7aX.jpg"},
  {id:6,title:"Fullmetal Alchemist: Brotherhood",genre:"Adventure",year:"2009",rating:"9.1",image:"https://image.tmdb.org/t/p/w500/5ZFUEOULaVml7pQuXxhpR2SmVUw.jpg"},
  {id:7,title:"Cyberpunk: Edgerunners",genre:"Sci-Fi",year:"2022",rating:"8.3",image:"https://image.tmdb.org/t/p/w500/7N8pZad5Wq2w5b5W4j7y5n5b5b5.jpg"},
  {id:8,title:"Hunter x Hunter",genre:"Adventure",year:"2011",rating:"9.0",image:"https://image.tmdb.org/t/p/w500/ucpgmUR1h5Te1BYegkiZ6R9jzz.jpg"},
  {id:9,title:"Spy x Family",genre:"Action",year:"2022",rating:"8.5",image:"https://image.tmdb.org/t/p/w500/3r4LYFuXrg3G8fepysr4xSLWnQL.jpg"},
  {id:10,title:"Made in Abyss",genre:"Fantasy",year:"2017",rating:"8.4",image:"https://image.tmdb.org/t/p/w500/8N5xgZ2j2m9j5p1J5X8s7f5d5g.jpg"}
];
const grid=document.getElementById("animeGrid"), search=document.getElementById("searchInput"), empty=document.getElementById("emptyState");
let activeGenre="All", saved=JSON.parse(localStorage.getItem("animeverse-watchlist")||"[]");
function render(){
  const q=search.value.trim().toLowerCase();
  const filtered=anime.filter(a=>(activeGenre==="All"||a.genre===activeGenre)&&a.title.toLowerCase().includes(q));
  grid.innerHTML=filtered.map(a=>`<article class="anime-card"><div class="poster-wrap"><img src="${a.image}" alt="${a.title} poster" loading="lazy" onerror="this.src='https://placehold.co/400x570/172238/55d8e9?text=AnimeVerse'"><span class="rating">★ ${a.rating}</span><button class="save-btn ${saved.includes(a.id)?"saved":""}" data-save="${a.id}" aria-label="Save ${a.title}">${saved.includes(a.id)?"★":"☆"}</button></div><div class="card-info"><h3>${a.title}</h3><p>${a.genre} · ${a.year}</p></div></article>`).join("");
  empty.hidden=filtered.length!==0;
  renderWatchlist();
}
function renderWatchlist(){
 const box=document.getElementById("watchlistBox");
 const items=anime.filter(a=>saved.includes(a.id));
 if(!items.length){box.innerHTML='<span class="watchlist-icon">☆</span><div><strong>Your list is waiting</strong><p>Tap the bookmark on any anime card to save it here.</p></div>';return;}
 box.innerHTML=`<span class="watchlist-icon">★</span><div><strong>${items.map(a=>a.title).join(" · ")}</strong><p>${items.length} anime saved on this device. Tap a filled star to remove one.</p></div>`;
}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-save]");if(!b)return;const id=Number(b.dataset.save);saved=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];localStorage.setItem("animeverse-watchlist",JSON.stringify(saved));render();showToast(saved.includes(id)?"Added to your watchlist":"Removed from your watchlist");});
search.addEventListener("input",render);
document.getElementById("clearSearch").addEventListener("click",()=>{search.value="";render();search.focus();});
document.getElementById("genreFilters").addEventListener("click",e=>{const b=e.target.closest("[data-genre]");if(!b)return;activeGenre=b.dataset.genre;document.querySelectorAll(".chip").forEach(c=>c.classList.toggle("selected",c===b));render();});
document.getElementById("searchToggle").addEventListener("click",()=>{document.getElementById("searchPanel").scrollIntoView({behavior:"smooth"});setTimeout(()=>search.focus(),350);});
document.getElementById("menuToggle").addEventListener("click",()=>document.querySelector(".desktop-nav").classList.toggle("open"));
document.querySelectorAll(".desktop-nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".desktop-nav").classList.remove("open")));
let toastTimer;function showToast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),1800);}
document.getElementById("year").textContent=new Date().getFullYear();render();


// Playback preferences are stored locally. They become active in the video player once streaming is integrated.
const playbackDefaults = { autoplay: false, autoNext: false, skipIntro: false, skipOutro: false };
let playbackPreferences;
try {
  playbackPreferences = { ...playbackDefaults, ...JSON.parse(localStorage.getItem("animeverse-playback-settings") || "{}") };
} catch (error) {
  playbackPreferences = { ...playbackDefaults };
}
const playbackControls = {
  autoplay: document.getElementById("autoplayToggle"),
  autoNext: document.getElementById("autoNextToggle"),
  skipIntro: document.getElementById("skipIntroToggle"),
  skipOutro: document.getElementById("skipOutroToggle")
};
const settingsStatus = document.getElementById("settingsStatus");
Object.entries(playbackControls).forEach(([key, control]) => {
  if (!control) return;
  control.checked = Boolean(playbackPreferences[key]);
  control.addEventListener("change", () => {
    playbackPreferences[key] = control.checked;
    localStorage.setItem("animeverse-playback-settings", JSON.stringify(playbackPreferences));
    const enabledCount = Object.values(playbackPreferences).filter(Boolean).length;
    if (settingsStatus) settingsStatus.textContent = `${enabledCount} of 4 playback preferences turned on. Saved on this device.`;
  });
});
if (settingsStatus) {
  const enabledCount = Object.values(playbackPreferences).filter(Boolean).length;
  settingsStatus.textContent = enabledCount === 0
    ? "All playback preferences are OFF by default."
    : `${enabledCount} of 4 playback preferences are ON. Saved on this device.`;
}
