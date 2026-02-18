document.addEventListener('DOMContentLoaded', () => {
    // Navigation Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navbar = document.querySelector('.navbar');

    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Simple hamburger animation toggle could go here
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // Dynamic Navbar Color based on Section
    // navbar is already defined above
    const sections = document.querySelectorAll('section, header, div.marquee-wrapper');

    const observerOptions = {
        root: null,
        threshold: 0.1, // Trigger when 10% of target is visible
        rootMargin: "-5% 0px -95% 0px" // Check near the top of the viewport
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Check if the section has explicit theme preference
                if (entry.target.classList.contains('light-bg')) {
                    navbar.classList.add('nav-dark-text');
                } else if (entry.target.classList.contains('dark-bg')) {
                    navbar.classList.remove('nav-dark-text');
                } else {
                    // Default logic if no class
                    // Assume 'section' usually light, 'header' (hero) usually dark
                    if (entry.target.tagName === 'HEADER' || entry.target.classList.contains('marquee-wrapper')) {
                        navbar.classList.remove('nav-dark-text');
                    } else {
                        navbar.classList.add('nav-dark-text');
                    }
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // Keep sticky background effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            // When scrolled on any page, generally enforce dark text for readability on the white nav background
            // UNLESS we are over a dark section? No, "scrolled" style is white background, so text MUST be dark.
            navbar.classList.add('nav-dark-text');
        } else {
            navbar.classList.remove('scrolled');
            // Re-trigger observer check for top of page logic? 
            // Actually, letting observer handle color is better, but 'scrolled' adds a white background.
            // If white background, we NEED dark text.
        }
    });

    // Smooth Scroll for Internal Links (Safari support)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
