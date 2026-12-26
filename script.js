const form = document.getElementById('form');
const status = document.getElementById('status');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const button = form.querySelector('button');
  button.disabled = true;
  status.className = '';
  status.textContent = 'Sending';
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) throw new Error(response.status);
    form.reset();
    status.textContent = 'Message sent';
  } catch {
    status.className = 'error';
    status.textContent = 'Message not sent. Write to serbinovoleg@gmail.com';
  }
  button.disabled = false;
});

// Analytics only on the published site, so local previews are not counted
if (['o3hw.com', 'www.o3hw.com'].includes(location.hostname)) {
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=G-LQ5M96VYTC';
  document.head.append(tag);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', 'G-LQ5M96VYTC');
}

// project filter
const filters = document.querySelectorAll('.filters button');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(b => b.setAttribute('aria-pressed', b === button));
  document.querySelectorAll('.card').forEach(card => {
    card.hidden = button.dataset.filter !== 'all' && card.dataset.cat !== button.dataset.filter;
  });
}));
