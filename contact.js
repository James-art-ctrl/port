const contactForm = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    formMsg.style.color = 'red';
    formMsg.textContent = 'Please fill in all fields.';
    return;
  }

  // Simulate submission
  formMsg.style.color = 'green';
  formMsg.textContent = 'Thank you! Your message has been sent.';

  contactForm.reset();
});
