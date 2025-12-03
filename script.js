// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form submission handling
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        platform: document.getElementById('platform').value,
        followers: document.getElementById('followers').value,
        message: document.getElementById('message').value
    };

    // Here you can add your form submission logic
    // For now, we'll just show a success message

    // Create WhatsApp message
    const whatsappMessage = `New Demo Request from Landing Page%0A%0A` +
        `Name: ${formData.name}%0A` +
        `Phone: ${formData.phone}%0A` +
        `Email: ${formData.email}%0A` +
        `Platform: ${formData.platform}%0A` +
        `Followers: ${formData.followers}%0A` +
        `Message: ${formData.message}`;

    // Replace with your WhatsApp number (format: country code + number, no + or spaces)
    const whatsappNumber = '919999999999'; // REPLACE WITH YOUR ACTUAL NUMBER

    // Show success message
    alert('Thank you! We will contact you within 24 hours to schedule your demo.');

    // Optional: Open WhatsApp with pre-filled message (uncomment if you want this)
    // window.open(`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`, '_blank');

    // Optional: Send to your backend endpoint
    // fetch('YOUR_BACKEND_ENDPOINT', {
    //     method: 'POST',
    //     headers: {
    //         'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify(formData)
    // })
    // .then(response => response.json())
    // .then(data => {
    //     console.log('Success:', data);
    //     alert('Thank you! We will contact you within 24 hours to schedule your demo.');
    //     this.reset();
    // })
    // .catch((error) => {
    //     console.error('Error:', error);
    //     alert('Something went wrong. Please try again or contact us directly.');
    // });

    // Reset form
    this.reset();
});

// Add scroll effect to navbar
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
    }
});

// Add animation on scroll for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll(
        '.problem-card, .feature-detail-card, .step-card, .faq-item, .pricing-card'
    );

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Mobile menu toggle (if you add a hamburger menu later)
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

// Add click tracking for analytics (optional)
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
    button.addEventListener('click', function(e) {
        // Add your analytics tracking here
        const buttonText = this.textContent.trim();
        console.log('Button clicked:', buttonText);

        // Example: Google Analytics tracking
        // if (typeof gtag !== 'undefined') {
        //     gtag('event', 'click', {
        //         'event_category': 'CTA',
        //         'event_label': buttonText
        //     });
        // }
    });
});

// Phone number formatting
document.getElementById('phone').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 10) {
        value = value.slice(0, 10);
    }
    e.target.value = value;
});

// Add loading state to form button
document.getElementById('contactForm').addEventListener('submit', function() {
    const submitButton = this.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;

    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;

    // Re-enable after 2 seconds (adjust based on your actual submission)
    setTimeout(() => {
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 2000);
});
