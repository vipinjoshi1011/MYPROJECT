// Small JS for nav toggle, contact handling, and dynamic values
document.addEventListener('DOMContentLoaded',function(){
  // year
  document.getElementById('year').textContent = new Date().getFullYear();

  // nav toggle for mobile
  var nav = document.getElementById('nav');
  var navToggle = document.getElementById('navToggle');
  navToggle.addEventListener('click', function(){
    if(nav.style.display === 'flex') nav.style.display = '';
    else nav.style.display = 'flex';
  });

  // contact form — open mailto with pre-filled message
  var form = document.getElementById('contactForm');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var name = encodeURIComponent(document.getElementById('name').value.trim());
    var email = encodeURIComponent(document.getElementById('email').value.trim());
    var message = encodeURIComponent(document.getElementById('message').value.trim());
    if(!name||!email||!message){
      alert('Please fill all fields.');
      return;
    }
    var subject = encodeURIComponent('Enquiry from website — '+name);
    var body = encodeURIComponent('Name: '+name+'\nEmail: '+email+'\n\nMessage:\n'+decodeURIComponent(message));
    // This opens the user's default mail client. For proper server submit, replace with API endpoint.
    window.location.href = 'mailto:Rivaazproduction@gmail.com?subject='+subject+'&body='+body;
  });

  // WhatsApp float — update number here if needed
  var waNumber = '+91-9837620620'; // Replace with full international number, e.g. 919876543210
  var waLink = 'https://wa.me/'+waNumber;
  var waEl = document.getElementById('whatsappFloat');
  var waAside = document.getElementById('waLink');
  if(waEl) waEl.href = waLink;
  if(waAside) waAside.href = waLink;

  // Hero slideshow: rotate .hero-slides .slide by toggling .active
  (function(){
    var slides = document.querySelectorAll('.hero-slides .slide');
    if(!slides || slides.length === 0) return;
    var idx = 0;
    var interval = null;
    var delay = 5000;
    slides[idx].classList.add('active');

    function next(){
      slides[idx].classList.remove('active');
      idx = (idx + 1) % slides.length;
      slides[idx].classList.add('active');
    }

    function start(){
      if(interval) return;
      interval = setInterval(next, delay);
    }

    function stop(){
      if(!interval) return;
      clearInterval(interval);
      interval = null;
    }

    // start autoplay
    start();

    // Pause on hover / touch for better UX
    var hero = document.querySelector('.hero');
    if(hero){
      hero.addEventListener('mouseenter', stop);
      hero.addEventListener('mouseleave', start);
      // mobile: pause on touchstart, resume on touchend
      hero.addEventListener('touchstart', function(){ stop(); }, {passive:true});
      hero.addEventListener('touchend', function(){ start(); }, {passive:true});
    }
  })();

  // Contact popup toggle: click to open/close, update ARIA, close on outside click / Escape
  (function(){
    var actions = document.querySelector('.contact-actions');
    var toggle = actions ? actions.querySelector('.contact-toggle') : null;
    var popup = document.getElementById('contact-popup');
    if(!actions || !toggle || !popup) return;

    // initialize ARIA state
    toggle.setAttribute('aria-expanded', 'false');
    popup.setAttribute('aria-hidden', 'true');

    function open(){
      actions.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      popup.setAttribute('aria-hidden', 'false');
    }

    function close(){
      actions.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      popup.setAttribute('aria-hidden', 'true');
    }

    toggle.addEventListener('click', function(e){
      e.stopPropagation();
      if(actions.classList.contains('open')) close(); else open();
    });

    // prevent clicks inside popup from bubbling to document (which would close it)
    popup.addEventListener('click', function(e){ e.stopPropagation(); });

    // close when clicking outside
    document.addEventListener('click', function(e){
      if(!actions.contains(e.target)) close();
    });

    // close on Escape
    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape' || e.key === 'Esc') close();
    });
  })();

  // Films carousel: auto-scroll a track that shows 3 items by default
  (function(){
    var track = document.querySelector('.films-track');
    if(!track) return;
    var items = track.querySelectorAll('.film-item');
    if(!items || items.length <= 3) return; // need more than visible to scroll

    var idx = 0;
    var interval = null;
    var delay = 3000;

    function itemWidth(){
      return items[0].getBoundingClientRect().width + 12; // include gap
    }

    function scrollToIndex(i){
      var left = Math.round(i * itemWidth());
      track.scrollTo({left:left, behavior:'smooth'});
    }

    function next(){
      idx++;
      var maxIdx = items.length - 3; // show 3 at a time
      if(idx > maxIdx) {
        idx = 0;
        track.scrollTo({left:0, behavior:'smooth'});
      } else {
        scrollToIndex(idx);
      }
    }

    function startCarousel(){ if(interval) return; interval = setInterval(next, delay); }
    function stopCarousel(){ if(!interval) return; clearInterval(interval); interval = null; }

    // start autoplay
    startCarousel();

    // pause on hover/touch
    track.addEventListener('mouseenter', stopCarousel);
    track.addEventListener('mouseleave', startCarousel);
    track.addEventListener('touchstart', stopCarousel, {passive:true});
    track.addEventListener('touchend', startCarousel, {passive:true});

    // recompute on resize
    window.addEventListener('resize', function(){
      // ensure we keep alignment after resize
      scrollToIndex(idx);
    }, {passive:true});
  })();

  // Auto-open package details on hover and focus for accessibility
  (function(){
    var cards = document.querySelectorAll('.package-card');
    if(!cards || cards.length === 0) return;

    cards.forEach(function(card){
      var details = card.querySelector('details');
      if(!details) return;

      // mouse hover opens details
      card.addEventListener('mouseenter', function(){ details.open = true; });
      card.addEventListener('mouseleave', function(){ details.open = false; });

      // keyboard accessibility: open on focus within, close on focusout
      card.addEventListener('focusin', function(){ details.open = true; });
      card.addEventListener('focusout', function(e){
        // close only when focus leaves the card entirely
        if(!card.contains(e.relatedTarget)) details.open = false;
      });
    });
  })();

});