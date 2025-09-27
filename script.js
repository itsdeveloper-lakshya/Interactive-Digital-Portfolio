/* Basic interactive behavior: typing animation, smooth scroll, mobile menu, reveal-on-scroll, form mailto */

/* TYPING EFFECT (simple) */
const phrases = [
  "AI-ML Enthusiast",
  "Machine Learning | Deep Learning",
  "Building practical AI solutions",
  "Full Stack & ML"
];
let current = 0, idx = 0;
const typedEl = document.getElementById('typed');
const cursor = document.querySelector('.cursor');

function type(){
  const word = phrases[current];
  if(!typedEl) return;
  typedEl.textContent = word.slice(0, idx++);
  if(idx > word.length){
    setTimeout(()=>{ idx = 0; current = (current + 1) % phrases.length; type(); }, 1000);
  }else{
    setTimeout(type, 90);
  }
}
type();

/* Set current year */
document.getElementById('year').textContent = new Date().getFullYear();

/* SMOOTH SCROLL for internal links */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    const target = document.querySelector(this.getAttribute('href'));
    if(target){
      e.preventDefault();
      target.scrollIntoView({behavior:'smooth', block:'start'});
      // close mobile nav
      if(navLinks.classList.contains('mobile-open')) toggleMobile();
    }
  });
});

/* HAMBURGER / MOBILE NAV */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

function toggleMobile(){
  navLinks.classList.toggle('mobile-open');
  hamburger.classList.toggle('open');
}
hamburger.addEventListener('click', toggleMobile);

/* Reveal on scroll (IntersectionObserver) */
const reveals = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      // if you want one-time reveal, unobserve
      obs.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});

reveals.forEach(r => obs.observe(r));

/* Contact form: open mail client with prefilled mail (no backend) */
const contactForm = document.getElementById('contactForm');
const sendBtn = document.getElementById('sendBtn');
sendBtn && sendBtn.addEventListener('click', (e)=>{
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('message').value.trim();
  if(!name || !email || !msg){ alert('Please fill all fields.'); return; }
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
  window.location.href = `mailto:lakshyag057@gmail.com?subject=${subject}&body=${body}`;
});

/* Resume button placeholder - you can replace href with real PDF link */
const resumeBtn = document.getElementById('resumeBtn');
resumeBtn.addEventListener('click', (e)=>{
  e.preventDefault();
  alert('Resume link not added yet. Replace the placeholder in index.html with your resume PDF link.');
});
