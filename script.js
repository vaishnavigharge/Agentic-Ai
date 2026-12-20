(function(){
  var WA='918975934779';
  var header=document.querySelector('header.site');
  var menu=document.getElementById('menu');
  document.getElementById('yr').textContent=new Date().getFullYear();

  // header style on scroll
  function onScroll(){header.classList.toggle('scrolled',window.scrollY>30);}
  onScroll();window.addEventListener('scroll',onScroll,{passive:true});

  // mobile menu
  document.getElementById('burger').addEventListener('click',function(){menu.classList.toggle('open');});
  menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open');});});

  // scrollspy
  var links=[].slice.call(menu.querySelectorAll('a[href^="#"]'));
  var secs=links.map(function(a){return document.querySelector(a.getAttribute('href'));});
  var spy=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting){
        links.forEach(function(l){l.classList.toggle('active',l.getAttribute('href')==='#'+e.target.id);});
      }
    });
  },{rootMargin:'-45% 0px -50% 0px'});
  secs.forEach(function(s){if(s)spy.observe(s);});

  // reveal on scroll
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});

  // count-up stats
  var co=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting)return;
      var el=e.target,end=+el.getAttribute('data-count'),t0=null;
      var suf=el.hasAttribute('data-plus')?'+':el.hasAttribute('data-pct')?'%':'';
      function step(t){
        if(!t0)t0=t;
        var p=Math.min((t-t0)/1200,1);
        el.textContent=Math.round(end*p)+(p===1?suf:'');
        if(p<1)requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      co.unobserve(el);
    });
  },{threshold:.5});
  document.querySelectorAll('[data-count]').forEach(function(el){co.observe(el);});

  // enquiry form -> WhatsApp
  var form=document.getElementById('enquiry');
  form.addEventListener('submit',function(ev){
    ev.preventDefault();
    var d=new FormData(form);
    var text='Hello, I want to enroll in the Agentic AI Engineer program.\nName: '+d.get('name')+'\nPhone: '+d.get('phone')+'\nMessage: '+(d.get('msg')||'-');
    window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(text),'_blank');
  });
})();
