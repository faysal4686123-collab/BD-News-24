const menuBtn=document.getElementById('menuBtn');
const mainNav=document.getElementById('mainNav');
menuBtn?.addEventListener('click',()=>mainNav.classList.toggle('open'));
document.getElementById('searchToggle')?.addEventListener('click',()=>document.getElementById('searchBar').classList.toggle('open'));
function searchNews(){const q=(document.getElementById('searchInput').value||'').trim().toLowerCase();document.querySelectorAll('#newsGrid .news-card').forEach(card=>{const text=(card.innerText+' '+card.dataset.title).toLowerCase();card.style.display=!q||text.includes(q)?'':'none';});}
document.getElementById('searchBtn')?.addEventListener('click',searchNews);
document.getElementById('searchInput')?.addEventListener('keydown',e=>{if(e.key==='Enter')searchNews();});
