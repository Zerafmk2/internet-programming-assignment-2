// Theme toggle, simple nav toggle, form validation and small animations
document.addEventListener('DOMContentLoaded', function(){
  // Year stamps
  const year = new Date().getFullYear();
  ['year','year-c','year-e','year-s','year-a','year-contact'].forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.textContent = year;
  });

  // Nav toggle for small screens
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  if(navToggle && primaryNav){
    navToggle.addEventListener('click', ()=>{
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      const hidden = primaryNav.getAttribute('data-hidden') === 'true';
      primaryNav.setAttribute('data-hidden', String(!hidden));
    });
  }

  // Theme toggle
  const themeToggle = document.getElementById('theme-toggle');
  themeToggle?.addEventListener('click', ()=>{
    document.documentElement.classList.toggle('theme-dark');
    const pressed = themeToggle.getAttribute('aria-pressed') === 'true';
    themeToggle.setAttribute('aria-pressed', String(!pressed));
  });

  // Animate meters
  const meters = document.querySelectorAll('.meter span');
  meters.forEach(m => {
    const w = m.style.width;
    m.style.width = '0';
    setTimeout(()=> m.style.width = w, 300);
  });

  // Form validation + simulated submit
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      feedback.textContent = '';
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      if(name.length < 2){ feedback.textContent = 'Please enter your name (2+ characters).'; return; }
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ feedback.textContent = 'Please enter a valid email address.'; return; }
      if(message.length < 10){ feedback.textContent = 'Message must be at least 10 characters.'; return; }

      // Simulate send — in production wire to server or use form backend
      feedback.textContent = 'Sending message…';
      setTimeout(()=> {
        feedback.textContent = 'Thanks! Your message looks good. (This demo does not actually send email.)';
        form.reset();
      }, 900);
    });

    const resetBtn = document.getElementById('reset-btn');
    resetBtn?.addEventListener('click', ()=>{ form.reset(); feedback.textContent = ''; });
  }
});
