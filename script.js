document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = contactForm.querySelector('input[name="name"]').value;
        const email = contactForm.querySelector('input[name="email"]').value;
        const message = contactForm.querySelector('textarea[name="message"]').value;

        // In a real application, you would send this data to a server.
        // For this example, we'll just log it to the console.
        console.log('Form submitted:', { name, email, message });

        alert('Thank you for your message!');
        contactForm.reset();
    });
});