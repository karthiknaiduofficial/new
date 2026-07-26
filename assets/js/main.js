(function(){
"use strict";
var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- theme toggle (persisted, respects system preference) ---- */
var root=document.documentElement;
try{
  var saved=localStorage.getItem('aibs-theme');
  if(saved){root.setAttribute('data-theme',saved);}
  else if(window.matchMedia('(prefers-color-scheme: dark)').matches){root.setAttribute('data-theme','dark');}
}catch(e){}
var tbtn=document.getElementById('theme');
if(tbtn){
  tbtn.addEventListener('click',function(){
    root.classList.add('theme-anim');
    var next=root.getAttribute('data-theme')==='dark'?'light':'dark';
    root.setAttribute('data-theme',next);
    try{localStorage.setItem('aibs-theme',next);}catch(e){}
    setTimeout(function(){root.classList.remove('theme-anim');},320);
  });
}

/* ---- offset-aware smooth scroll for every in-page anchor ---- */
function navH(){ var n=document.getElementById('nav'); return (n?n.getBoundingClientRect().height:64)+12; }
function scrollToId(id){
  var el=document.getElementById(id); if(!el)return;
  var y=el.getBoundingClientRect().top+window.pageYOffset-navH();
  window.scrollTo({top:y,behavior:reduced?'auto':'smooth'});
}
document.querySelectorAll('a[href^="#"]').forEach(function(a){
  a.addEventListener('click',function(e){
    var id=a.getAttribute('href').slice(1);
    if(!id){ e.preventDefault(); window.scrollTo({top:0,behavior:reduced?'auto':'smooth'}); return; }
    var el=document.getElementById(id);
    if(el){ e.preventDefault(); scrollToId(id);
      if(history.replaceState) history.replaceState(null,'','#'+id); }
  });
});

/* hero headline word cascade */
(function(){
  var h=document.getElementById('heroline');
  var words=h.textContent.trim().split(/\s+/);
  h.innerHTML=words.map(function(w,i){
    return '<span class="w" style="animation-delay:'+(0.08+i*0.055)+'s">'+w+'</span>';
  }).join(' ');
})();

/* scroll progress + nav state */
var nav=document.getElementById('nav'), prog=document.getElementById('progress');
addEventListener('scroll',function(){
  var st=scrollY, dh=document.documentElement.scrollHeight-innerHeight;
  prog.style.width=(dh>0?(st/dh*100):0)+'%';
  nav.classList.toggle('scrolled',st>40);
},{passive:true});

/* mobile menu */
var mt=document.getElementById('mtoggle'), mm=document.getElementById('mmenu');
mt.addEventListener('click',function(){
  var open=mm.classList.toggle('open');
  mt.setAttribute('aria-expanded',open);
  document.body.style.overflow=open?'hidden':'';
});
mm.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){
  mm.classList.remove('open');document.body.style.overflow='';mt.setAttribute('aria-expanded','false');
},true)});

/* reveal on scroll */
var els=[].slice.call(document.querySelectorAll('.rise'));
if(reduced){els.forEach(function(e){e.classList.add('in')})}
else{
  var io=new IntersectionObserver(function(en){
    en.forEach(function(e,i){if(e.isIntersecting){
      setTimeout(function(){e.target.classList.add('in')},(i%5)*70);
      io.unobserve(e.target);
    }});
  },{rootMargin:'0px 0px -8% 0px',threshold:.08});
  els.forEach(function(e){io.observe(e)});
}

/* ladder cascade */
var lad=document.getElementById('ladder');
new IntersectionObserver(function(en,o){en.forEach(function(e){
  if(e.isIntersecting){lad.classList.add('in');o.unobserve(lad)}
})},{threshold:.3}).observe(lad);

/* count-up numbers */
var nums=[].slice.call(document.querySelectorAll('[data-count]'));
function countUp(el){
  var target=+el.getAttribute('data-count'), dur=900, t0=null;
  function step(t){
    if(!t0)t0=t;
    var p=Math.min(1,(t-t0)/dur), e=1-Math.pow(1-p,3);
    el.textContent=Math.round(target*e);
    if(p<1)requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
if(reduced){nums.forEach(function(n){n.textContent=n.getAttribute('data-count')})}
else{
  var nio=new IntersectionObserver(function(en){en.forEach(function(e){
    if(e.isIntersecting){countUp(e.target);nio.unobserve(e.target)}
  })},{threshold:.6});
  nums.forEach(function(n){nio.observe(n)});
}

/* active nav link */
var secs=['programmes','curriculum','campus','faculty','faq'].map(function(id){return document.getElementById(id)});
var links=document.querySelectorAll('#navlinks a');
var sio=new IntersectionObserver(function(en){
  en.forEach(function(e){
    if(e.isIntersecting){
      links.forEach(function(l){l.classList.toggle('active',l.getAttribute('href')==='#'+e.target.id)});
    }
  });
},{rootMargin:'-40% 0px -55% 0px'});
secs.forEach(function(s){sio.observe(s)});

/* FAQ accordion */
document.querySelectorAll('.faq').forEach(function(f){
  var q=f.querySelector('.faq-q'), a=f.querySelector('.faq-a');
  q.addEventListener('click',function(){
    var open=f.classList.toggle('open');
    q.setAttribute('aria-expanded',open);
    a.style.maxHeight=open?(a.scrollHeight+'px'):'0';
  });
});

/* constellation mesh, hero + cta */
function mesh(canvasId,density){
  if(reduced)return;
  var c=document.getElementById(canvasId); if(!c)return;
  var ctx=c.getContext('2d'), pts=[], W,H, raf, mx=-1e4, my=-1e4;
  function size(){
    var r=c.parentElement.getBoundingClientRect();
    W=c.width=r.width*devicePixelRatio; H=c.height=r.height*devicePixelRatio;
    c.style.width=r.width+'px'; c.style.height=r.height+'px';
  }
  function init(){
    size(); pts=[];
    var n=Math.max(26,Math.round(W*H/(devicePixelRatio*devicePixelRatio)/density));
    for(var i=0;i<n;i++)pts.push({
      x:Math.random()*W,y:Math.random()*H,
      vx:(Math.random()-.5)*.16*devicePixelRatio,
      vy:(Math.random()-.5)*.16*devicePixelRatio,
      s:(Math.random()<.18)
    });
  }
  function tick(){
    ctx.clearRect(0,0,W,H);
    var link=130*devicePixelRatio;
    for(var i=0;i<pts.length;i++){
      var p=pts[i];
      p.x+=p.vx;p.y+=p.vy;
      if(p.x<0||p.x>W)p.vx*=-1; if(p.y<0||p.y>H)p.vy*=-1;
      var dxm=p.x-mx,dym=p.y-my,dm=Math.sqrt(dxm*dxm+dym*dym);
      if(dm<150*devicePixelRatio&&dm>1){p.x+=dxm/dm*.35;p.y+=dym/dm*.35}
      for(var j=i+1;j<pts.length;j++){
        var q=pts[j],dx=p.x-q.x,dy=p.y-q.y,d=dx*dx+dy*dy;
        if(d<link*link){
          var o=(1-Math.sqrt(d)/link)*.09;
          ctx.strokeStyle='rgba(255,255,255,'+o+')';
          ctx.lineWidth=devicePixelRatio;
          ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();
        }
      }
      ctx.fillStyle=p.s?'rgba(14,165,212,.55)':'rgba(255,255,255,.28)';
      ctx.beginPath();ctx.arc(p.x,p.y,(p.s?2.1:1.4)*devicePixelRatio,0,6.284);ctx.fill();
    }
    raf=requestAnimationFrame(tick);
  }
  var vis=new IntersectionObserver(function(en){en.forEach(function(e){
    if(e.isIntersecting){cancelAnimationFrame(raf);tick()}
    else cancelAnimationFrame(raf);
  })},{threshold:0});
  c.parentElement.addEventListener('mousemove',function(e){
    var r=c.getBoundingClientRect();
    mx=(e.clientX-r.left)*devicePixelRatio; my=(e.clientY-r.top)*devicePixelRatio;
  });
  c.parentElement.addEventListener('mouseleave',function(){mx=my=-1e4});
  addEventListener('resize',function(){init()});
  init(); vis.observe(c);
}
mesh('mesh',26000);
mesh('mesh2',34000);

/* magnetic primary button in CTA */
(function(){
  if(reduced)return;
  var b=document.getElementById('magnet'); if(!b)return;
  b.addEventListener('mousemove',function(e){
    var r=b.getBoundingClientRect();
    var x=(e.clientX-r.left-r.width/2)/r.width, y=(e.clientY-r.top-r.height/2)/r.height;
    b.style.transform='translate('+(x*6)+'px,'+(y*5)+'px)';
  });
  b.addEventListener('mouseleave',function(){b.style.transform=''});
})();
})();
