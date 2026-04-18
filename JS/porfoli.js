/* CURSOR */
const cur = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
(function animate() {
  rx += (mx - rx) * .15; ry += (my - ry) * .15;
  cur.style.left = mx + 'px'; cur.style.top = my + 'px';
  ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
  requestAnimationFrame(animate);
})();
document.querySelectorAll('a, button, .project-card, .skill-group, .stat-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cur.style.width = '18px'; cur.style.height = '18px';
    ring.style.width = '52px'; ring.style.height = '52px'; ring.style.opacity = '.3';
  });
  el.addEventListener('mouseleave', () => {
    cur.style.width = '10px'; cur.style.height = '10px';
    ring.style.width = '36px'; ring.style.height = '36px'; ring.style.opacity = '.5';
  });
});

/* NAV SCROLL */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

/* MOBILE NAV */
const toggle = document.getElementById('navToggle');
const links  = document.getElementById('navLinks');
toggle.addEventListener('click', () => {
  links.classList.toggle('open');
  const spans = toggle.querySelectorAll('span');
  const open  = links.classList.contains('open');
  spans[0].style.transform = open ? 'translateY(6.5px) rotate(45deg)' : '';
  spans[1].style.opacity   = open ? '0' : '1';
  spans[2].style.transform = open ? 'translateY(-6.5px) rotate(-45deg)' : '';
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open');
  toggle.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
}));

/* TYPEWRITER */
const phrases = [
  'Python Developer & Problem Solver.',
  'Building real-world software solutions.',
  'Learning. Building. Iterating.',
  'Cybersecurity enthusiast in the making.'
];
let pi = 0, ci = 0, deleting = false;
const tw = document.getElementById('typewriter');
function type() {
  const word = phrases[pi];
  tw.textContent = deleting ? word.slice(0, ci--) : word.slice(0, ci++);
  if (!deleting && ci > word.length)      { deleting = true; setTimeout(type, 1400); return; }
  if (deleting  && ci < 0)               { deleting = false; pi = (pi+1) % phrases.length; ci = 0; }
  setTimeout(type, deleting ? 45 : 85);
}
setTimeout(type, 800);

/* SCROLL REVEAL */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      /* Animate skill bars */
      e.target.querySelectorAll('.skill-bar').forEach(b => {
        b.style.width = b.dataset.width + '%';
      });
      /* Animate progress fills */
      e.target.querySelectorAll('.progress-fill').forEach(b => {
        b.style.width = b.dataset.width + '%';
      });
      /* Also trigger if the bar is inside a revealed parent */
      if (e.target.classList.contains('skill-group')) {
        e.target.querySelectorAll('.skill-bar').forEach(b => b.style.width = b.dataset.width + '%');
      }
      if (e.target.classList.contains('progress-section')) {
        e.target.querySelectorAll('.progress-fill').forEach(b => b.style.width = b.dataset.width + '%');
      }
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* STAGGER hero reveals */
document.querySelectorAll('#hero .reveal').forEach((el, i) => {
  el.style.transitionDelay = (i * .15) + 's';
  el.classList.add('visible');
});
