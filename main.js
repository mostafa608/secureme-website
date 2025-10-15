document.addEventListener("DOMContentLoaded", () => {
  // simple fade-in for main content and nav
  const elements = document.querySelectorAll("main, .card, .hero, .features");
  elements.forEach((el, i) => {
    el.style.opacity = 0;
    el.style.transform = "translateY(10px)";
    setTimeout(() => {
      el.style.transition = "all 500ms cubic-bezier(.2,.9,.3,1)";
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }, 100 + i*80);
  });

  // mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  toggle && toggle.addEventListener('click', ()=> {
    if (links.style.display === 'flex') links.style.display = 'none';
    else links.style.display = 'flex';
  });
});