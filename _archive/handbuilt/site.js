(function () {
  // Mobile menu
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Reveal sections on scroll (falls back to visible if unsupported)
  var items = document.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  // Enquiry form: static site, so it opens the visitor's email app with the details filled in
  var form = document.getElementById('enquiry');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var err = document.getElementById('form-err');
      var f = form.elements;
      var missing = [];
      if (!f.name.value.trim()) missing.push('full name');
      if (!/^\S+@\S+\.\S+$/.test(f.email.value.trim())) missing.push('a valid work email');
      if (!f.type.value) missing.push('enquiry type');
      if (!f.message.value.trim()) missing.push('message');
      if (missing.length) { err.textContent = 'Please add ' + missing.join(', ') + '.'; return; }
      err.textContent = '';
      var subject = 'Enquiry: ' + f.type.value + ' - ' + f.name.value.trim();
      var body = 'Name: ' + f.name.value.trim() + '\nEmail: ' + f.email.value.trim() +
        '\nOrganisation: ' + (f.org.value.trim() || '-') + '\nEnquiry type: ' + f.type.value +
        '\n\n' + f.message.value.trim();
      window.location.href = 'mailto:enterprise@lojicli.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }
})();
