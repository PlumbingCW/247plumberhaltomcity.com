(function(){
var d=document,h=d.documentElement;
function $(s,c){return (c||d).querySelector(s)}
var btn=$('.hamburger'),dr=$('.mob-drawer'),ov=$('.overlay'),cl=$('.mob-close');
function openM(){dr.classList.add('open');ov.classList.add('open');h.classList.add('menu-open');btn.setAttribute('aria-expanded','true');dr.setAttribute('aria-hidden','false');}
function closeM(){dr.classList.remove('open');ov.classList.remove('open');h.classList.remove('menu-open');btn.setAttribute('aria-expanded','false');dr.setAttribute('aria-hidden','true');}
if(btn&&dr&&ov){btn.addEventListener('click',openM);ov.addEventListener('click',closeM);if(cl)cl.addEventListener('click',closeM);
d.addEventListener('keydown',function(e){if(e.key==='Escape')closeM()});
dr.addEventListener('click',function(e){if(e.target.closest('a'))closeM()});
window.addEventListener('resize',function(){if(window.innerWidth>768)closeM()});}
var qs=d.querySelectorAll('.faq-q');
for(var i=0;i<qs.length;i++){qs[i].addEventListener('click',function(){
var q=this,a=q.parentNode.parentNode.querySelector('.faq-a'),o=q.getAttribute('aria-expanded')==='true';
q.setAttribute('aria-expanded',o?'false':'true');a.style.maxHeight=o?'0px':a.scrollHeight+'px';});}
})();
