document.addEventListener('DOMContentLoaded', () => {
  document.body.style.background = `linear-gradient(rgba(0,0,0,0), rgba(0,0,0,0)), url('assets/hero.png') center/cover no-repeat fixed`;
});

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const trigger = window.innerHeight * 0.3; // 30% viewport
  const maxOpacity = 0.5; // overlay tối đa

  const opacity = Math.min(scrollY / trigger * maxOpacity, maxOpacity);
  document.body.style.background = `linear-gradient(rgba(0,0,0,${opacity}), rgba(0,0,0,${opacity})), url('assets/hero.png') center/cover no-repeat fixed`;
});