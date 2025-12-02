document.addEventListener('DOMContentLoaded', () => {
    // 1. Intersection Observer for Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Trigger Counter if it's a counter element
                if (entry.target.classList.contains('counter-box')) {
                    startCounters(entry.target);
                    observer.unobserve(entry.target); // Run once
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-up, .fade-in, .slide-in-left, .slide-in-right, .pop-in, .counter-box').forEach(el => {
        observer.observe(el);
    });

    // 2. Parallax Effect for Hero
    const heroBg = document.querySelector('.parallax-bg');
    if (heroBg) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
        });
    }

    // 3. Number Counter Logic
    function startCounters(container) {
        const counters = container.querySelectorAll('.counter-value');
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps

            let current = 0;
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.innerText = Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target;
                    // Add '+' if needed
                    if (counter.getAttribute('data-plus')) {
                        counter.innerText += '+';
                    }
                }
            };
            updateCounter();
        });
    }

    // 4. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            item.classList.toggle('active');
        });
    });

    // 5. Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    // 6. Why Section Fade-in
    const observeFadeSections = () => {
        const targets = document.querySelectorAll('.section-why');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.2,
            }
        );

        targets.forEach((el) => observer.observe(el));
    };
    observeFadeSections();
    // 7. SNS Section Fade-in
    const observeSnsSections = () => {
        const targets = document.querySelectorAll('.section-sns');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.2,
            }
        );

        targets.forEach((el) => observer.observe(el));
    };
    observeSnsSections();
    // 8. FAQ & Final CTA Section Fade-in
    const observeFinalSections = () => {
        const targets = document.querySelectorAll('.section-faq, .section-cta-final');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.2,
            }
        );

        targets.forEach((el) => observer.observe(el));
    };
    observeFinalSections();
});
