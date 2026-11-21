(function () {
  var btn = document.querySelector('button[aria-controls="mnav"]');
  var mnav = document.getElementById('mnav');
  if (btn && mnav) btn.addEventListener('click', function () {
    var open = mnav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  var els = document.querySelectorAll('.rv, .rv-x');
  if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); }
  else {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    els.forEach(function (e) { io.observe(e); });
  }
  var form = document.getElementById('enquiry');
  if (form) form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var f = form.elements, err = document.getElementById('form-err'), ok = document.getElementById('form-ok');
    var btn = form.querySelector('button[type="submit"]'), miss = [];
    ok.hidden = true;
    if (f._gotcha && f._gotcha.value) return;
    if (!f.name.value.trim()) miss.push('full name');
    if (!/^\S+@\S+\.\S+$/.test(f.email.value.trim())) miss.push('a valid work email');
    if (!f.topic.value) miss.push('enquiry type');
    if (!f.message.value.trim()) miss.push('message');
    if (miss.length) { err.textContent = 'Please add ' + miss.join(', ') + '.'; return; }
    err.textContent = '';
    btn.disabled = true;
    var payload = {
      access_key: '33b14ca3-e50d-4d01-9c80-599a03b04ff0',
      subject: 'lojicli.com enquiry: ' + f.topic.value + ' - ' + f.name.value.trim(),
      from_name: 'lojicli.com website',
      name: f.name.value.trim(),
      email: f.email.value.trim(),
      organisation: f.organisation.value.trim() || '-',
      enquiry_type: f.topic.value,
      message: f.message.value.trim(),
      botcheck: ''
    };
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function (res) {
        if (res && res.success) { form.reset(); ok.hidden = false; }
        else { err.textContent = 'Sorry, your enquiry could not be sent. Please email enterprise@lojicli.com instead.'; }
      })
      .catch(function () { err.textContent = 'Sorry, your enquiry could not be sent. Please check your connection or email enterprise@lojicli.com instead.'; })
      .then(function () { btn.disabled = false; });
  });
})();
