// Smooth scroll for all navigation links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');

        if (targetId.startsWith('#')) {
            e.preventDefault();

            const target = document.querySelector(targetId);

            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Get Started Button
const btn = document.querySelector('.btn');

if (btn) {
    btn.addEventListener('click', function(e) {
        e.preventDefault();

        const contact = document.querySelector('#contact');

        if (contact) {
            contact.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
}

// Contact Form
const form = document.querySelector('form');

if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        alert("Thank you! Your message has been sent successfully.");
        form.reset();
    });
}