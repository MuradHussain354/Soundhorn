document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Sticky Navbar
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 0';
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.1)';
        } else {
            navbar.style.padding = '16px 0';
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.05)';
        }
    });

    // Initialize Swiper for Portfolio
   if (typeof Swiper !== 'undefined') {
    const swiper = new Swiper('.portfolio-slider', {
        slidesPerView: 1,
        spaceBetween: 30,

        // Infinite loop
        loop: true,
        loopAdditionalSlides: 10,

        autoplay: {
            delay: 1500,
            disableOnInteraction: false,
        },

        speed: 600,

        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },

        breakpoints: {
            640: { slidesPerView: 2 },
            992: { slidesPerView: 3 },
            1200: { slidesPerView: 4 }
        }
    });
}

    // Initialize AOS Animations
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 100
        });
    }

    // EmailJS Form Submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm && typeof emailjs !== 'undefined') {
        emailjs.init("1Zy7etV5kz6jkl6gr"); // Replace with actual EmailJS public key
        
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.textContent = 'Sending...';
            
            emailjs.sendForm('service_eszcnbp', 'template_ix25phf', this)
                .then(() => {
                    alert('Message sent successfully!');
                    contactForm.reset();
                }, (error) => {
                    alert('Failed to send message. Please try again.');
                    console.error(error);
                })
                .finally(() => {
                    btn.textContent = originalText;
                });
        });
    }
});
