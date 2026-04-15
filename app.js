// Wait for DOM
document.addEventListener('DOMContentLoaded', () => {
    
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // 1. Initial Hero Animations
    const tl = gsap.timeline();

    tl.to('.hero-bg', {
        scale: 1,
        duration: 2,
        ease: 'power2.out'
    })
    .from('#hero-title', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    }, '-=1.2')
    .from('#hero-subline', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    }, '-=0.8')
    .from('.hero-actions', {
        y: 20,
        opacity: 0,
        duration: 0.8
    }, '-=0.6')
    .from('#hero-card', {
        x: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'elastic.out(1, 0.8)'
    }, '-=1');

    // 2. Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('main-nav');
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // 3. Service Cards Reveal
    gsap.from('.service-card', {
        scrollTrigger: {
            trigger: '#services',
            start: 'top 80%',
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out'
    });

    // 4. Counter Animation
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = +counter.innerText;
        
        ScrollTrigger.create({
            trigger: counter,
            onEnter: () => {
                let count = 0;
                const updateCount = () => {
                    const speed = target / 50;
                    if (count < target) {
                        count += speed;
                        counter.innerText = Math.ceil(count) + (target === 99 ? '%' : '+');
                        setTimeout(updateCount, 20);
                    } else {
                        counter.innerText = target + (target === 99 ? '%' : '+');
                    }
                };
                updateCount();
            }
        });
    });

    // 5. Booking Form Submission (Demo)
    const bookingForm = document.getElementById('quick-book');
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = bookingForm.querySelector('button');
        btn.innerText = 'Checking...';
        
        setTimeout(() => {
            btn.innerText = 'Spot Found! Redirecting...';
            btn.style.background = '#2de2c5';
            btn.style.color = '#0a2e2e';
        }, 1500);
    });
});
