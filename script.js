(() => {
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => setTimeout(() => loader?.classList.add('hide'), 650));
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
  const menuBtn = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  menuBtn?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
  }), {threshold:.12});
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const img = lightbox.querySelector('img');
    document.querySelectorAll('[data-lightbox]').forEach(el => el.addEventListener('click', () => {
      img.src = el.dataset.lightbox; lightbox.classList.add('open'); document.body.style.overflow = 'hidden';
    }));
    const close = () => { lightbox.classList.remove('open'); img.src = ''; document.body.style.overflow = ''; };
    lightbox.querySelector('.lightbox-close').addEventListener('click', close);
    lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }
  const visitDate = document.getElementById('visit-date');
  if (visitDate) visitDate.min = new Date().toISOString().slice(0,10);
  document.querySelectorAll('.wa-form').forEach(form => form.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(form);
    const fields = [];
    const name = data.get('name'); const phone = data.get('phone');
    if (name) fields.push(`Name: ${name}`);
    if (phone) fields.push(`Phone: ${phone}`);
    if (data.get('email')) fields.push(`Email: ${data.get('email')}`);
    if (data.get('project')) fields.push(`Project: ${data.get('project')}`);
    if (data.get('request')) fields.push(`Request: ${data.get('request')}`);
    if (data.get('date')) fields.push(`Preferred date: ${data.get('date')}`);
    if (data.get('time')) fields.push(`Preferred time: ${data.get('time')}`);
    if (data.get('message')) fields.push(`Message: ${data.get('message')}`);
    const message = encodeURIComponent(`Hello Adithi Group, I would like to enquire.\n\n${fields.join('\n')}`);
    window.open(`https://wa.me/919845559955?text=${message}`, '_blank', 'noopener');
  }));
})();
