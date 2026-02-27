const themeToggle = document.getElementById('themeToggle');
const body = document.body;

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark');
    themeToggle.textContent = body.classList.contains('dark') ? '☀️' : '🌙';
  });
}

const topBtn = document.querySelector('.back-to-top');
if (topBtn) {
  window.addEventListener('scroll', () => {
    topBtn.style.opacity = window.scrollY > 300 ? '1' : '0';
    topBtn.style.pointerEvents = window.scrollY > 300 ? 'auto' : 'none';
  });

  topBtn.addEventListener('click', e => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}