// animations.js - All Lusion-style animations in one file
function initGSAP() {
    gsap.registerPlugin(ScrollTrigger);

    // Hero cinematic entrance
    gsap.from("#hero-title", { y: 120, opacity: 0, duration: 1.4, ease: "power4.out" });
    gsap.from("#hero-subtitle", { y: 80, opacity: 0, duration: 1.4, delay: 0.3, ease: "power4.out" });
    gsap.from("#hero-illustration", { scale: 0.6, rotation: -12, opacity: 0, duration: 2, ease: "elastic.out(1,0.5)" });

    // Floating orbs
    gsap.to(".orb", {
        y: -120,
        x: 80,
        rotation: 180,
        duration: 25,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true
    });

    // Every cinema card & module reveals on scroll
    document.querySelectorAll('.cinema-card, .module').forEach((el, i) => {
        gsap.from(el, {
            scrollTrigger: { trigger: el, start: "top 85%" },
            y: 100,
            opacity: 0,
            duration: 1,
            delay: i * 0.08,
            ease: "power3.out"
        });
    });

    // Scroll progress bar
    const progressBar = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const height = document.documentElement.scrollHeight - window.innerHeight;
        progressBar.style.width = `${(scrollY / height) * 100}%`;
    });

    console.log('%c🎥 GSAP + ScrollTrigger animations loaded (Lusion style)', 'background:#7b61ff;color:#fff;padding:2px 6px');
}

// Make it globally available
window.initGSAP = initGSAP;
function initGSAP() { /* same as before */ }

function initMagneticHover() {
    // Magnetic buttons
    document.querySelectorAll('.magnetic-btn').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width * 20 - 10;
            const y = (e.clientY - rect.top) / rect.height * 20 - 10;
            btn.style.transform = `translate(${x}px, ${y}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0,0)';
        });
    });

    // 3D tilt on cards
    document.querySelectorAll('.cinema-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width * 15 - 7.5;
            const y = (e.clientY - rect.top) / rect.height * 15 - 7.5;
            card.style.transform = `perspective(1000px) rotateX(${-y}deg) rotateY(${x}deg)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        });
    });

    // Custom cursor
    const cursor = document.getElementById('custom-cursor');
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
}

window.initGSAP = initGSAP;
window.initMagneticHover = initMagneticHover;