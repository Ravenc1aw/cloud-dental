// Shared header, call-to-action and footer. Edit once, updates every page.
const A = '<span class="arr" aria-hidden="true">→</span>';
const page = location.pathname.split('/').pop() || 'index.html';
const link = (href, label) => `<li><a href="${href}"${page === href ? ' aria-current="page"' : ''}>${label}</a></li>`;

document.getElementById('site-header').innerHTML = `
<div class="container"><nav class="nav" id="nav" aria-label="Main">
  <a class="logo" href="index.html">cloud dental<small>A little care goes a long way</small></a>
  <button class="menu-btn" id="menu" aria-expanded="false">Menu</button>
  <ul>${link('services.html','Our services')}${link('work.html','Our work')}${link('contact.html','Get in touch')}<li class="m-only"><a class="btn sm" href="book.html">Book a visit ${A}</a></li></ul>
  <a class="btn" href="book.html">Book a visit ${A}</a>
</nav></div>`;

const cta = document.getElementById('site-cta');
if (cta) cta.innerHTML = `
<section class="cta"><div class="container">
  <div><p class="eyebrow">Let’s make room for your smile</p><h2>Your next chapter<br>starts with a smile.</h2></div>
  <div><p class="sub">Questions, a check-up, or a whole new start. We’d love to hear from you.</p>
  <a class="btn wide" href="contact.html">Contact us ${A}</a></div>
</div></section>`;

document.getElementById('site-footer').innerHTML = `
<footer><div class="container"><span>Copyright © ${new Date().getFullYear()} Cloud Dental</span><span>Built by Elvis</span></div></footer>`;

document.getElementById('menu').addEventListener('click', e => {
  const open = document.getElementById('nav').classList.toggle('open');
  e.currentTarget.setAttribute('aria-expanded', open);
});

// Forms: front-end only, shows a confirmation. Connect to your backend later.
document.querySelectorAll('form').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  f.querySelector('.ok').style.display = 'block';
  f.querySelector('button[type=submit]').disabled = true;
}));

// Work page filters
document.querySelectorAll('.chip').forEach(c => c.addEventListener('click', () => {
  document.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === c));
  document.querySelectorAll('[data-cat]').forEach(card => {
    card.hidden = c.dataset.f !== 'all' && card.dataset.cat !== c.dataset.f;
  });
}));