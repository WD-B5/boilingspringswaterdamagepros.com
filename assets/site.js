(function(){var t=document.querySelector('.navtoggle'),m=document.getElementById('mobmenu');if(!t||!m)return;
function set(o){m.classList.toggle('open',o);t.setAttribute('aria-expanded',o?'true':'false');t.setAttribute('aria-label',o?'Close menu':'Open menu');document.documentElement.style.overflow=o?'hidden':'';}
t.addEventListener('click',function(){set(!m.classList.contains('open'));});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){set(false);}});
var mq=window.matchMedia('(min-width:901px)');var f=function(e){if(e.matches){set(false);}};
if(mq.addEventListener){mq.addEventListener('change',f);}else{mq.addListener(f);}
m.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('a')){set(false);}});})();
