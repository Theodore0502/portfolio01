document.addEventListener('DOMContentLoaded', () => {
  document.body.style.background = `linear-gradient(rgba(0,0,0,0), rgba(0,0,0,0)), url('assets/hero.png') center/cover no-repeat fixed`;

  // --- Logic Đa ngôn ngữ (Bilingual) ---
  const savedLang = localStorage.getItem('site_lang') || 'vi';
  setLanguage(savedLang);

  const langBtns = document.querySelectorAll('.lang-btn');
  langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      setLanguage(lang);
    });
  });
});

function setLanguage(lang) {
  document.documentElement.lang = lang;
  localStorage.setItem('site_lang', lang);
  
  const langBtns = document.querySelectorAll('.lang-btn');
  langBtns.forEach(btn => {
    if (btn.dataset.lang === lang) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const trigger = window.innerHeight * 0.3; // 30% viewport
  const maxOpacity = 0.5; // overlay tối đa

  const opacity = Math.min(scrollY / trigger * maxOpacity, maxOpacity);
  document.body.style.background = `linear-gradient(rgba(0,0,0,${opacity}), rgba(0,0,0,${opacity})), url('assets/hero.png') center/cover no-repeat fixed`;
});
