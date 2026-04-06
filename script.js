function handleSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  if (!name || !email) {
    alert('Please enter your name and email to continue.');
    return;
  }
  alert(`Thank you, ${name}!\nWe have received your message and will contact you soon at ${email}.`);
  event.target.reset();
}
