const form = document.querySelector('#inquiry');
if (form) {
  const result = document.querySelector('#result');
  const brief = document.querySelector('#brief');
  const status = document.querySelector('#status');
  const email = document.querySelector('#email');
  form.addEventListener('input', () => {
    result.hidden = true;
    status.textContent = '';
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const field = name => String(data.get(name) || '').trim() || 'To be provided';
    brief.value = [
      'LocalBoost Social inquiry',
      'Restaurant: ' + field('restaurant'),
      'Contact: ' + field('contact'),
      'Email: ' + field('email'),
      'Location: ' + field('location'),
      'Menu or website: ' + field('menu'),
      'Social profiles: ' + field('social'),
      'Brand details: ' + field('details'),
      'Photo visit: ' + (data.has('photos') ? 'Interested' : 'Not requested'),
      'Package: $75/month'
    ].join('\n');
    email.href = 'mailto:localboostsocial757@gmail.com?subject=' +
      encodeURIComponent('LocalBoost Social inquiry - ' + field('restaurant')) +
      '&body=' + encodeURIComponent(brief.value);
    result.hidden = false;
    status.textContent = 'Open your email app and send the message to complete your inquiry. You can also copy or download it.';
    result.scrollIntoView({behavior: 'smooth', block: 'nearest'});
  });
  document.querySelector('#copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(brief.value);
      status.textContent = 'Inquiry copied. Paste it into an email to localboostsocial757@gmail.com.';
    } catch {
      brief.focus();
      brief.select();
      status.textContent = 'Select and copy the inquiry text.';
    }
  });
  document.querySelector('#download').addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([brief.value], {type: 'text/plain'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'localboost-inquiry.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}
