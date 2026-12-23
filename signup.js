(() => {
  const form = document.getElementById('inquiry');
  const status = document.getElementById('submission');
  const receipt = document.getElementById('receipt');
  const button = form.querySelector('button[type="submit"]');
  let submitted = false;
  let timer;

  form.addEventListener('submit', () => {
    if (submitted) return;
    submitted = true;
    form.target = 'inquiry-receipt';
    button.disabled = true;
    button.textContent = 'Sending inquiry…';
    status.hidden = false;
    timer = window.setTimeout(() => {
      button.disabled = false;
      button.textContent = 'Try sending again';
      submitted = false;
    }, 25000);
  });
  receipt.addEventListener('load', () => {
    if (!submitted) return;
    window.clearTimeout(timer);
    receipt.hidden = false;
    form.hidden = true;
  });
  document.getElementById('edit-inquiry').addEventListener('click', () => {
    window.clearTimeout(timer);
    submitted = false;
    form.hidden = false;
    status.hidden = true;
    receipt.hidden = true;
    receipt.src = 'about:blank';
    button.disabled = false;
    button.textContent = 'Send inquiry';
  });
})();
