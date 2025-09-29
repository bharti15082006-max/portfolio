// Toggle navigation menu on small screens
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', !isExpanded);
  navLinks.classList.toggle('show');
});

// Simple form submission simulation
const form = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // Basic form validation (already handled by HTML required attribute)
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if(name && email && message) {
    formMessage.textContent = 'Thank you for your message! I will get back to you soon.';
    form.reset();
  } else {
    formMessage.textContent = 'Please fill in all fields.';
  }
});
