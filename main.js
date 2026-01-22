document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  document.getElementById('formMessage').textContent =
    "Merci pour votre message, je vous répondrai bientôt.";
  this.reset();
});
