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
    var f = form.elements, err = document.getElementById('form-err'), miss = [];
    if (f._gotcha && f._gotcha.value) return;
    if (!f.name.value.trim()) miss.push('full name');
    if (!/^\S+@\S+\.\S+$/.test(f.email.value.trim())) miss.push('a valid work email');
    if (!f.topic.value) miss.push('enquiry type');
    if (!f.message.value.trim()) miss.push('message');
    if (miss.length) { err.textContent = 'Please add ' + miss.join(', ') + '.'; return; }
    err.textContent = '';
    var subject = 'Enquiry: ' + f.topic.value + ' - ' + f.name.value.trim();
    var body = 'Name: ' + f.name.value.trim() + '\nEmail: ' + f.email.value.trim() + '\nOrganisation: ' +
      (f.organisation.value.trim() || '-') + '\nEnquiry type: ' + f.topic.value + '\n\n' + f.message.value.trim();
    window.location.href = 'mailto:enterprise@lojicli.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
})();
