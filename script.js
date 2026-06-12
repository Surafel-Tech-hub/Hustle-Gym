/* ═══════════════════════════════════════════
   HUSTLE GYM — script.js
   Formspree endpoint: https://formspree.io/f/mkoajbja
═══════════════════════════════════════════ */

/* ── Mobile Menu ── */
function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

function closeMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
}

/* ── Active Nav Link on Scroll ── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
});

/* ── Contact Form — Formspree Submit ── */
async function submitForm() {
  const name    = document.getElementById('fname').value.trim();
  const email   = document.getElementById('femail').value.trim();
  const age     = document.getElementById('fage').value.trim();
  const service = document.getElementById('fservice').value;
  const message = document.getElementById('fmsg').value.trim();

  if (!name || !email || !age || !service) {
    alert('Please fill in all required fields.');
    return;
  }

  const btn = document.querySelector('.form-submit');
  btn.textContent = 'Sending...';
  btn.disabled = true;

  const formData = new FormData();
  formData.append('name',    name);
  formData.append('email',   email);
  formData.append('age',     age);
  formData.append('service', service);
  formData.append('message', message);

  try {
    const res = await fetch('https://formspree.io/f/mkoajbpy', {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    });

    if (res.ok) {
      btn.style.display = 'none';
      document.getElementById('successMsg').style.display = 'block';
      ['fname', 'femail', 'fage', 'fmsg'].forEach(id => {
        document.getElementById(id).value = '';
      });
      document.getElementById('fservice').selectedIndex = 0;
    } else {
      const data = await res.json();
      btn.textContent = 'Send Message';
      btn.disabled = false;
      alert(data.error || 'Something went wrong. Please try again.');
    }
  } catch (err) {
    btn.textContent = 'Send Message';
    btn.disabled = false;
    alert('Network error. Please check your connection and try again.');
  }
}