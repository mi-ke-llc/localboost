(() => {
  const form = document.getElementById('inquiry');
  const card = form.closest('.form-card');
  const status = document.getElementById('submission');
  const help = document.getElementById('delivery-help');
  const receipt = document.getElementById('receipt');
  const button = form.querySelector('button[type="submit"]');
  let pending = false;
  let timer;

  form.addEventListener('submit', (event) => {
    if (pending) {
      event.preventDefault();
      return;
    }
    pending = true;
    const fallback = new URL('https://docs.google.com/forms/d/e/1FAIpQLSeLoI-qS5aKMuYhyGt1M7BgBDZkvijTXVS_tZduPVqwcOPsUQ/viewform');
    fallback.searchParams.set('usp', 'pp_url');
    for (const [name, value] of new FormData(form)) {
      if (name.startsWith('entry.') && value) fallback.searchParams.set(name, value);
    }
    document.getElementById('finish-in-google').href = fallback.toString();
    help.hidden = true;
    form.target = 'inquiry-receipt';
    button.disabled = true;
    button.textContent = 'Sending inquiry…';
    timer = window.setTimeout(() => {
      pending = false;
      button.disabled = false;
      button.textContent = 'Send inquiry';
      help.hidden = false;
    }, 25000);
  });

  receipt.addEventListener('load', () => {
    if (!pending) return;
    window.clearTimeout(timer);
    pending = false;
    document.getElementById('contact-confirmation').textContent =
      form.querySelector('input[type="email"]').value;
    form.hidden = true;
    help.hidden = true;
    card.classList.add('is-complete');
    status.hidden = false;
    document.getElementById('success-title').focus();
  });

  document.getElementById('new-inquiry').addEventListener('click', () => {
    form.reset();
    form.hidden = false;
    status.hidden = true;
    card.classList.remove('is-complete');
    button.disabled = false;
    button.textContent = 'Send inquiry';
    form.querySelector('input').focus();
  });
})();
