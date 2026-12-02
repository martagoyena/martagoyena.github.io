(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var home=document.getElementById('home'), human=document.getElementById('humanLayer');
  var panels=[].slice.call(document.querySelectorAll('.panel'));
  // --- interlaced stage: pointer decides how much of the human side shows between the technical strips
  var p=0.5,target=0.5,raf=null;
  function set(v){human.style.setProperty('--p',v.toFixed(3));}
  function tick(){p+=(target-p)*.1;set(p);raf=Math.abs(target-p)>.003?requestAnimationFrame(tick):null;}
  function go(t){target=Math.max(.08,Math.min(.92,t));if(!raf&&!reduce)raf=requestAnimationFrame(tick);else if(reduce){set(target);}}
  set(.5);
  if(!reduce){
    home.addEventListener('mousemove',function(e){go(e.clientX/window.innerWidth);});
    home.addEventListener('touchmove',function(e){go(e.touches[0].clientX/window.innerWidth);},{passive:true});
  }
  // --- routing: #about etc. opens a panel, no hash = home
  function route(){
    var id=(location.hash||'').slice(1), found=null;
    panels.forEach(function(el){var on=el.id==='p-'+id;el.hidden=!on;if(on)found=el;});
    document.body.classList.toggle('in-panel',!!found);
    if(found){found.scrollTop=0;found.querySelector('.panel-body').scrollTop=0;var h=found.querySelector('h2');h.setAttribute('tabindex','-1');h.focus({preventScroll:true});}
  }
  window.addEventListener('hashchange',route);route();
  document.addEventListener('click',function(e){var b=e.target.closest('[data-go="home"]');if(b){e.preventDefault();history.pushState('',document.title,location.pathname);route();}});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&location.hash){history.pushState('',document.title,location.pathname);route();}});
  // --- publication filters
  var btns=document.querySelectorAll('.filters button'),pubs=document.querySelectorAll('.pub');
  btns.forEach(function(b){b.addEventListener('click',function(){var f=b.getAttribute('data-filter');btns.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});pubs.forEach(function(q){q.hidden=!(f==='all'||q.getAttribute('data-type')===f);});});});
})();
