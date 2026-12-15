// Phone menu toggle. The only script on the site.
document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded', function () {
  var b = document.querySelector('.menu-button'), h = document.querySelector('.head');
  if (!b || !h) return;
  b.addEventListener('click', function () {
    var open = h.classList.toggle('open');
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
});
