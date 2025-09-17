document.getElementById('contact-form').addEventListener('submit', function (event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
  
    // Simulate form submission (you can replace this with an actual API call)
    console.log('Form submitted:', { name, email, message });
    alert('Thank you for contacting us! We will get back to you soon.');
  });