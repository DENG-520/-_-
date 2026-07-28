const btn=document.querySelector('.menu-btn');
const nav=document.querySelector('.gnav');
if(btn&&nav){
  const closeMenu=()=>{nav.classList.remove('open');btn.classList.remove('active');btn.setAttribute('aria-expanded','false');};
  btn.addEventListener('click',()=>{
    const isOpen=nav.classList.toggle('open');
    btn.classList.toggle('active',isOpen);
    btn.setAttribute('aria-expanded',String(isOpen));
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!btn.contains(e.target))closeMenu();});
  window.addEventListener('resize',()=>{if(window.innerWidth>950)closeMenu();});
}
