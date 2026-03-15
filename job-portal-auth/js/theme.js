// Theme manager using body.dark-mode and localStorage
(function(){
  const KEY = 'jobportal_theme';
  const DARK_CLASS = 'dark-mode';
  const toggle = () => {
    const isDark = document.body.classList.toggle(DARK_CLASS);
    updateToggle(isDark);
    try{ localStorage.setItem(KEY, isDark ? 'dark' : 'light'); }catch(e){}
  };

  const updateToggle = (isDark) => {
    const btn = document.getElementById('themeToggle');
    if(!btn) return;
    btn.textContent = isDark ? '☀️' : '🌙';
    btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  };

  // apply saved or system preference
  const applySaved = () => {
    try{
      const saved = localStorage.getItem(KEY);
      if(saved === 'dark'){
        document.body.classList.add(DARK_CLASS);
        updateToggle(true);
        return;
      }
      if(saved === 'light'){
        document.body.classList.remove(DARK_CLASS);
        updateToggle(false);
        return;
      }
    }catch(e){}
    // fallback to prefers-color-scheme
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.body.classList.toggle(DARK_CLASS, prefersDark);
    updateToggle(prefersDark);
  };

  document.addEventListener('DOMContentLoaded', ()=>{
    applySaved();
    const btn = document.getElementById('themeToggle');
    if(btn) btn.addEventListener('click', (e)=>{ e.preventDefault(); toggle(); });
  });
})();
