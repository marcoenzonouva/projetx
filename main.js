// Mobile menu
function toggleMenu(){
  var m = document.getElementById('mobMenu');
  if(!m) return;
  m.classList.toggle('open');
}
function closeMenu(){
  var m = document.getElementById('mobMenu');
  if(m) m.classList.remove('open');
}

// Animated service images + logo behind section titles
var BG_SLIDES = [
  { src: 'img-load-unload.jpg', label: 'Load & Unload' },
  { src: 'img-pack-unpack.jpg', label: 'Pack & Unpack' },
  { src: 'img-cleaning.jpg', label: 'Cleaning Help' },
  { src: 'img-furniture.jpg', label: 'Furniture Assembly' },
  { src: 'img-junk.jpg', label: 'Junk Removal' },
  { src: 'img-sameday.jpg', label: 'Same-Day Help' },
  { src: 'logo.jpg', label: 'Uptime Moving & Co.', isLogo: true }
];

function initTitleSliders(){
  var targets = document.querySelectorAll('.sec-header, .quote-head, .page-hero');
  targets.forEach(function(el, idx){
    if(el.querySelector('.sec-bg-slider')) return;

    var slider = document.createElement('div');
    slider.className = 'sec-bg-slider';
    slider.setAttribute('aria-hidden', 'true');

    var start = idx % BG_SLIDES.length;

    BG_SLIDES.forEach(function(slide, i){
      var div = document.createElement('div');
      div.className = 'bg-slide' + (i === start ? ' is-active' : '');
      if(slide.isLogo){
        div.style.background = 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 50%, #E8622A 160%)';
        div.style.display = 'flex';
        div.style.alignItems = 'center';
        div.style.justifyContent = 'center';
        var img = document.createElement('img');
        img.src = slide.src;
        img.alt = '';
        img.style.cssText = 'height:70px;width:auto;opacity:0.9;filter:drop-shadow(0 4px 16px rgba(0,0,0,0.3))';
        div.appendChild(img);
      } else {
        div.style.backgroundImage = 'url(' + slide.src + ')';
      }
      slider.appendChild(div);
    });

    var overlay = document.createElement('div');
    overlay.className = 'bg-overlay';
    slider.appendChild(overlay);

    var label = document.createElement('div');
    label.className = 'bg-label show';
    label.textContent = BG_SLIDES[start].label;
    slider.appendChild(label);

    var logoMark = document.createElement('img');
    logoMark.className = 'bg-logo-mark show';
    logoMark.src = 'logo.jpg';
    logoMark.alt = '';
    slider.appendChild(logoMark);

    el.insertBefore(slider, el.firstChild);

    var current = start;
    var interval = 4200 + (idx % 3) * 400;
    setTimeout(function(){
      setInterval(function(){
        var slides = slider.querySelectorAll('.bg-slide');
        var prev = slides[current];
        prev.classList.remove('is-active');
        prev.classList.add('is-exit');
        setTimeout(function(){ prev.classList.remove('is-exit'); }, 1300);

        current = (current + 1) % slides.length;
        slides[current].classList.add('is-active');

        label.classList.remove('show');
        logoMark.classList.remove('show');
        setTimeout(function(){
          label.textContent = BG_SLIDES[current].label;
          label.classList.add('show');
          logoMark.classList.add('show');
        }, 350);
      }, interval);
    }, idx * 600);
  });
}

// Scroll reveal with IntersectionObserver
function initReveal(){
  var els = document.querySelectorAll('.reveal, .img-reveal');
  if(!('IntersectionObserver' in window)){
    els.forEach(function(el){ el.classList.add('visible'); });
    return;
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  },{ threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(function(el){ io.observe(el); });
}

// Pill toggle
function togglePill(el){
  el.classList.toggle('on');
  var input = el.querySelector('input');
  if(input) input.checked = el.classList.contains('on');
}

// Quote form
function sendQuote(e){
  e.preventDefault();
  var form = document.getElementById('quoteForm');
  if(!form) return;
  var name = form.querySelector('[name="name"]').value;
  var phone = form.querySelector('[name="phone"]').value;
  var email = form.querySelector('[name="email"]').value;
  var date = form.querySelector('[name="date"]').value;
  var time = (form.querySelector('[name="time"]') || {}).value || 'Not specified';
  var from = (form.querySelector('[name="from"]') || {}).value || 'Not specified';
  var to = (form.querySelector('[name="to"]') || {}).value || 'Not specified';
  var property = (form.querySelector('[name="property"]') || {}).value || '';
  var rooms = (form.querySelector('[name="rooms"]') || {}).value || '';
  var movers = (form.querySelector('[name="movers"]') || {}).value || '';
  var details = (form.querySelector('[name="details"]') || {}).value || 'None';
  var svcs = [];
  form.querySelectorAll('[name="svc"]:checked').forEach(function(x){ svcs.push(x.value); });
  var svcStr = svcs.length ? svcs.join(', ') : 'Not specified';
  var body =
    'NEW QUOTE REQUEST — Uptime Moving & Co.%0A%0A' +
    'Name: ' + encodeURIComponent(name) + '%0A' +
    'Phone: ' + encodeURIComponent(phone) + '%0A' +
    'Email: ' + encodeURIComponent(email) + '%0A' +
    'Moving Date: ' + encodeURIComponent(date) + '%0A' +
    'Preferred Time: ' + encodeURIComponent(time) + '%0A' +
    'From: ' + encodeURIComponent(from) + '%0A' +
    'To: ' + encodeURIComponent(to) + '%0A' +
    'Property: ' + encodeURIComponent(property) + '%0A' +
    'Rooms: ' + encodeURIComponent(rooms) + '%0A' +
    'Movers Needed: ' + encodeURIComponent(movers) + '%0A' +
    'Services: ' + encodeURIComponent(svcStr) + '%0A' +
    'Details: ' + encodeURIComponent(details);
  window.location.href = 'mailto:quote@uptimemoving.com?subject=New Quote Request — ' + encodeURIComponent(name) + '&body=' + body;
  var wrap = document.getElementById('qformWrap');
  var success = document.getElementById('qSuccess');
  if(wrap) wrap.style.display = 'none';
  if(success) success.style.display = 'block';
}

// Contact form
function sendContact(){
  var n = document.getElementById('cname');
  var em = document.getElementById('cemail');
  var ph = document.getElementById('cphone');
  var msg = document.getElementById('cmsg');
  if(!n || !msg || !n.value || !msg.value){
    alert('Please fill in your name and message.');
    return;
  }
  window.location.href =
    'mailto:info@uptimemoving.com?subject=Message from ' + encodeURIComponent(n.value) +
    '&body=' + encodeURIComponent(
      'Name: ' + n.value + '\nEmail: ' + (em ? em.value : '') +
      '\nPhone: ' + (ph ? ph.value : '') + '\n\nMessage:\n' + msg.value
    );
}

// Navbar shadow on scroll
window.addEventListener('scroll', function(){
  var nav = document.getElementById('navbar');
  if(nav){
    nav.style.boxShadow = window.scrollY > 40
      ? '0 4px 30px rgba(0,0,0,0.15)'
      : '0 2px 20px rgba(0,0,0,0.1)';
  }
}, { passive: true });

document.addEventListener('DOMContentLoaded', function(){
  initTitleSliders();
  initReveal();
});
