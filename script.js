document.addEventListener('DOMContentLoaded', () => {
    const easing = 'cubicBezier(0.45, 0, 0.15, 1)';

    anime.timeline({
        easing,
        duration: 900
    })
        .add({
            targets: '.hero-text .eyebrow',
            translateY: [30, 0],
            opacity: [0, 1]
        })
        .add({
            targets: '.hero-text h1',
            translateY: [40, 0],
            opacity: [0, 1],
            offset: '-=600'
        })
        .add({
            targets: '.hero-text p',
            translateY: [40, 0],
            opacity: [0, 1],
            offset: '-=600'
        })
        .add({
            targets: '.hero .btn',
            translateY: [30, 0],
            opacity: [0, 1],
            delay: anime.stagger(120),
            offset: '-=700'
        })
        .add({
            targets: '.hero-visual',
            translateY: [40, 0],
            opacity: [0, 1],
            offset: '-=700'
        });

    anime({
        targets: '.sphere-main',
        translateX: [-12, 12],
        translateY: [-10, 16],
        scale: [0.95, 1.05],
        direction: 'alternate',
        easing: 'easeInOutSine',
        duration: 6000,
        loop: true
    });

    anime({
        targets: '.sphere-secondary',
        translateX: [8, -6],
        translateY: [-4, 12],
        scale: [0.9, 1.1],
        direction: 'alternate',
        easing: 'easeInOutSine',
        duration: 5000,
        loop: true
    });

    anime({
        targets: '.sphere-tertiary',
        translateX: [-6, 10],
        translateY: [4, -8],
        scale: [0.85, 1.05],
        direction: 'alternate',
        easing: 'easeInOutSine',
        duration: 5200,
        loop: true
    });

    anime({
        targets: '.aurora',
        opacity: [
            { value: 0.85, duration: 4000 },
            { value: 0.55, duration: 4500 }
        ],
        translateX: () => anime.random(-40, 40),
        translateY: () => anime.random(-30, 30),
        easing: 'easeInOutQuad',
        duration: 6000,
        direction: 'alternate',
        loop: true
    });

    const animated = new Set();
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && !animated.has(entry.target)) {
                animated.add(entry.target);
                const mode = entry.target.dataset.animate;

                if (mode === 'fade-in') {
                    anime({
                        targets: entry.target,
                        opacity: [0, 1],
                        translateY: [50, 0],
                        duration: 900,
                        easing
                    });
                } else if (mode === 'slide-up') {
                    anime({
                        targets: entry.target,
                        opacity: [0, 1],
                        translateY: [70, 0],
                        duration: 1000,
                        easing
                    });
                } else if (mode === 'float-in') {
                    anime({
                        targets: entry.target,
                        opacity: [0, 1],
                        translateY: [80, 0],
                        scale: [0.92, 1],
                        duration: 1200,
                        easing
                    });
                } else if (mode === 'stagger') {
                    anime({
                        targets: entry.target.closest('.project-carousel').querySelectorAll('[data-animate="stagger"]'),
                        opacity: [0, 1],
                        translateY: [60, 0],
                        delay: anime.stagger(160),
                        duration: 900,
                        easing
                    });
                }
            }
        });
    }, {
        threshold: 0.2
    });

    document.querySelectorAll('[data-animate]').forEach((element) => observer.observe(element));
});
