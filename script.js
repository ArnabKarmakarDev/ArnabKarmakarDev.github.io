const nav=document.querySelector('#navigation');
const menu=document.querySelector('.mobile-toggle');
menu.addEventListener('click',()=>{
  const open=menu.getAttribute('aria-expanded')!=='true';
  menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');nav.classList.toggle('open',open);
});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');nav.classList.remove('open');
}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu.click();menu.focus();}});
const filterButtons=[...document.querySelectorAll('.filter')];
const cards=[...document.querySelectorAll('.project-card')];
const status=document.querySelector('#filter-status');
filterButtons.forEach(button=>button.addEventListener('click',()=>{
  filterButtons.forEach(b=>{const on=b===button;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
  const tag=button.dataset.filter;let count=0;
  cards.forEach(card=>{const show=tag==='all'||card.dataset.category===tag;card.hidden=!show;if(show)count++;});
  status.textContent=count+' projects shown.';
}));
if('IntersectionObserver'in window){
  const links=[...nav.querySelectorAll('a')];
  const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+e.target.id));}});},{rootMargin:'-25% 0px -55% 0px'});
  links.forEach(a=>{const target=document.querySelector(a.getAttribute('href'));if(target)observer.observe(target);});
}
