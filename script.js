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

  // Course FAQ chat widget
  var chatWidget=document.getElementById('chat-widget');
  var chatToggle=document.getElementById('chat-toggle');
  var chatClose=document.getElementById('chat-close');
  var chatMessages=document.getElementById('chat-messages');
  var chatForm=document.getElementById('chat-form');
  var chatInput=document.getElementById('chat-input');

  function setChatOpen(open){
    chatWidget.hidden=!open;
    chatToggle.setAttribute('aria-expanded',String(open));
    chatToggle.setAttribute('aria-label',open?'Close course assistant':'Open course assistant');
    if(open)chatInput.focus();
  }

  function addChatMessage(text,from){
    var message=document.createElement('p');
    message.className='chat-message '+(from==='user'?'user-message':'bot-message');
    message.textContent=text;
    chatMessages.appendChild(message);
    chatMessages.scrollTop=chatMessages.scrollHeight;
  }

  function getChatReply(question){
    var q=question.toLowerCase();
    if(/fee|price|cost|pay|₹|rupee/.test(q))return 'The special enrollment fee is ₹9,999 (regularly ₹15,000). It includes live training, project reviews, notes, recordings, and the certificate.';
    if(/duration|long|weeks|months|schedule|timing|batch/.test(q))return 'The program runs for 16 weeks (4 months), with live classes and project work. Contact us on WhatsApp for upcoming batch timings.';
    if(/project|build|learn|curriculum|course|teach|cover/.test(q))return 'You will learn GenAI, RAG, agent tools, voice and multimodal workflows, and multi-agent systems. Projects include a RAG chatbot, shopping agent, voice assistant, and more.';
    if(/enroll|register|join|seat|admission|contact|whatsapp|call/.test(q))return 'To ask about enrollment or reserve a seat, call or WhatsApp us at 8975934779. You can also use the WhatsApp button beside this chat.';
    if(/certificate|certification/.test(q))return 'Yes. You will receive an Agentic AI Engineer certificate after completing the 16-week program and capstone.';
    return 'I can answer questions about fees, duration, projects, and enrollment. For more details, please message us on WhatsApp at 8975934779.';
  }

  function sendChatQuestion(question){
    var text=question.trim();
    if(!text)return;
    addChatMessage(text,'user');
    addChatMessage(getChatReply(text),'bot');
  }

  chatToggle.addEventListener('click',function(){setChatOpen(chatWidget.hidden);});
  chatClose.addEventListener('click',function(){setChatOpen(false);chatToggle.focus();});
  chatForm.addEventListener('submit',function(ev){
    ev.preventDefault();
    sendChatQuestion(chatInput.value);
    chatInput.value='';
    chatInput.focus();
  });
  chatWidget.querySelectorAll('[data-question]').forEach(function(button){
    button.addEventListener('click',function(){sendChatQuestion(button.getAttribute('data-question'));});
  });
  document.addEventListener('keydown',function(ev){
    if(ev.key==='Escape'&&!chatWidget.hidden){setChatOpen(false);chatToggle.focus();}
  });
})();
