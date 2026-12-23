const form = document.querySelector('#inquiry');
const result = document.querySelector('#result');
const brief = document.querySelector('#brief');
const status = document.querySelector('#status');
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  brief.value = ['LocalBoost Social inquiry', 'Restaurant: ' + data.get('restaurant'), 'Contact: ' + data.get('contact'), 'Location and profiles: ' + data.get('location'), 'Brand details: ' + (data.get('details') || 'To be provided'), 'Photo visit: ' + (data.has('photos') ? 'Interested' : 'Not requested'), 'Package: $75/month'].join('\n');
  document.querySelector('#email').href = 'mailto:localboostsocial757@gmail.com?subject=' + encodeURIComponent('LocalBoost Social inquiry — ' + data.get('restaurant')) + '&body=' + encodeURIComponent(brief.value);
  result.hidden = false;
  status.textContent = 'Your inquiry is ready. Select Email inquiry to open your email app and send it.';
});
document.querySelector('#copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(brief.value); status.textContent = 'Copied to clipboard.'; }
  catch { brief.focus(); brief.select(); status.textContent = 'Select and copy the inquiry text.'; }
});
document.querySelector('#download').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([brief.value], {type:'text/plain'}));
  const link = document.createElement('a');
  link.href = url; link.download = 'localboost-inquiry.txt'; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
