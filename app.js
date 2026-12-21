const seed=[
 {id:1,title:"Silvaaxc Tools V2",type:"Textura",edition:"Bedrock",description:"Um visual renovado para suas ferramentas, com detalhes em ciano e azul para personalizar sua experiência no Minecraft.",image:"",download:"",date:"21 dez, 2026"},
 {id:2,title:"Interface Clean UI",type:"Textura",edition:"Bedrock",description:"Uma interface limpa e moderna para deixar os menus do jogo mais organizados.",image:"",download:"",date:"20 dez, 2026"},
 {id:3,title:"Blocos Animados",type:"Addon",edition:"Bedrock",description:"Efeitos e animações para deixar a interação com os blocos mais dinâmica.",image:"",download:"",date:"19 dez, 2026"},
 {id:4,title:"Cherry Valley",type:"Mundo",edition:"Java e Bedrock",description:"Explore um vale tranquilo com cerejeiras, paisagens abertas e construções para descobrir.",image:"",download:"",date:"18 dez, 2026"},
 {id:5,title:"Crystal Shaders",type:"Shader",edition:"Java",description:"Iluminação, atmosfera e cores aprimoradas para uma experiência visual diferente.",image:"",download:"",date:"17 dez, 2026"},
 {id:6,title:"Survival Expansion",type:"Mod",edition:"Java",description:"Novas possibilidades para expandir sua aventura de sobrevivência.",image:"",download:"",date:"16 dez, 2026"}
];
let posts=JSON.parse(localStorage.getItem("sallcraft_posts")||"null")||seed;
let favorites=JSON.parse(localStorage.getItem("sallcraft_favs")||"[]");
let currentPage="home", currentEdition="", currentCategory="Todos", query="";
const $=s=>document.querySelector(s);
const grid=$("#cardsGrid");
function persist(){localStorage.setItem("sallcraft_posts",JSON.stringify(posts));localStorage.setItem("sallcraft_favs",JSON.stringify(favorites))}
function filtered(){return posts.filter(p=>{
 const editionOk=!currentEdition||p.edition===currentEdition||p.edition==="Java e Bedrock";
 const categoryOk=currentCategory==="Todos"||p.type===currentCategory;
 const pageOk=currentPage!=="favorites"||favorites.includes(p.id);
 const qOk=(p.title+" "+p.type+" "+p.edition+" "+p.description).toLowerCase().includes(query.toLowerCase());
 return editionOk&&categoryOk&&pageOk&&qOk;
})}
function render(){
 const list=filtered();grid.innerHTML="";
 $("#sectionTitle").textContent=currentPage==="favorites"?"Seus favoritos":currentEdition?`Minecraft ${currentEdition}`:currentCategory==="Todos"?"Conteúdos em destaque":`${currentCategory}s`;
 $("#crumbCurrent").textContent=currentPage==="favorites"?"Favoritos":currentEdition?`Minecraft ${currentEdition}`:"Início";
 $("#resultCount").textContent=String(list.length).padStart(2,"0")+" conteúdos";
 $("#emptyState").classList.toggle("hidden",list.length!==0);
 list.forEach(p=>{
  const card=document.createElement("article");card.className="content-card";
  const img=p.image?`<img src="${escapeHtml(p.image)}" alt="">`:`<div class="image-placeholder">✧</div>`;
  card.innerHTML=`<div class="card-image">${img}<span class="type-pill">${escapeHtml(p.type.toUpperCase())}</span><button class="heart ${favorites.includes(p.id)?"saved":""}" data-heart="${p.id}" aria-label="Favoritar">${favorites.includes(p.id)?"♥":"♡"}</button></div><div class="card-body"><div class="card-meta">${escapeHtml(p.edition.toUpperCase())}　·　${escapeHtml(p.date||"RECENTE")}</div><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.description||"Confira os detalhes deste conteúdo.")}</p><div class="card-bottom"><span>SAIBA MAIS</span><b>VER DETALHES ↗</b></div></div>`;
  card.addEventListener("click",e=>{if(!e.target.closest("[data-heart]"))openDetail(p.id)});grid.appendChild(card);
 });
 document.querySelectorAll(".nav-item").forEach(n=>n.classList.toggle("active",(n.dataset.page||"")===(currentPage==="favorites"?"favorites":currentPage==="home"&&!currentEdition?"home":"")||n.dataset.filter===currentEdition));
 document.querySelectorAll(".category").forEach(n=>n.classList.toggle("active",n.dataset.category===currentCategory));
}
function escapeHtml(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function openDetail(id){
 const p=posts.find(x=>x.id===id);if(!p)return;
 $("#detailContent").innerHTML=`<div class="detail-image">${p.image?`<img src="${escapeHtml(p.image)}" alt="">`:""}</div><div class="eyebrow">${escapeHtml(p.type.toUpperCase())} · ${escapeHtml(p.edition.toUpperCase())}</div><h2>${escapeHtml(p.title)}</h2><p class="detail-description">${escapeHtml(p.description||"Sem descrição.")}</p><div class="detail-actions">${p.download?`<a class="download-link" href="${escapeHtml(p.download)}" target="_blank" rel="noopener">Baixar conteúdo ↗</a>`:""}<button class="delete-btn" id="deletePost">Excluir publicação</button></div>`;
 $("#detailModal").classList.remove("hidden");
 $("#deletePost").onclick=()=>{if(confirm("Excluir esta publicação?")){posts=posts.filter(x=>x.id!==id);favorites=favorites.filter(x=>x!==id);persist();$("#detailModal").classList.add("hidden");render()}};
}
document.addEventListener("click",e=>{
 const heart=e.target.closest("[data-heart]");if(heart){e.stopPropagation();const id=Number(heart.dataset.heart);favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];persist();render();return}
 if(e.target.matches("[data-close]"))e.target.closest(".modal-backdrop").classList.add("hidden");
 if(e.target.classList.contains("modal-backdrop"))e.target.classList.add("hidden");
});
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>{currentPage=b.dataset.page;currentEdition="";currentCategory="Todos";render();$("#sidebar").classList.remove("open")}));
document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{currentPage="home";currentEdition=b.dataset.filter;currentCategory="Todos";render();$("#sidebar").classList.remove("open")}));
document.querySelectorAll("[data-category]").forEach(b=>b.addEventListener("click",()=>{currentCategory=b.dataset.category;currentPage="home";render()}));
$("#searchInput").addEventListener("input",e=>{query=e.target.value;render()});
$("#favoritesShortcut").onclick=()=>{currentPage="favorites";currentEdition="";currentCategory="Todos";render()};
$("#clearFilters").onclick=()=>{currentPage="home";currentEdition="";currentCategory="Todos";query="";$("#searchInput").value="";render()};
$("#exploreBtn").onclick=()=>$("#latest").scrollIntoView({behavior:"smooth"});
$("#mobileMenu").onclick=()=>$("#sidebar").classList.toggle("open");
$("#adminOpen").onclick=()=>$("#adminModal").classList.remove("hidden");
$("#adminForm").addEventListener("submit",e=>{
 e.preventDefault();const f=new FormData(e.currentTarget);
 posts.unshift({id:Date.now(),title:f.get("title"),type:f.get("type"),edition:f.get("edition"),description:f.get("description"),image:f.get("image"),download:f.get("download"),date:new Date().toLocaleDateString("pt-BR",{day:"2-digit",month:"short",year:"numeric"})});
 persist();e.currentTarget.reset();$("#adminModal").classList.add("hidden");currentPage="home";currentEdition="";currentCategory="Todos";render();
});
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#searchInput").focus()}if(e.key==="Escape")document.querySelectorAll(".modal-backdrop").forEach(m=>m.classList.add("hidden"))});
render();
