document.addEventListener('DOMContentLoaded', () => {
    initFadeAnimations();
    initAOS();
});

function initFadeAnimations() {
    document.querySelectorAll('.fade-in-text').forEach((el, i) => {
        setTimeout(() => el.classList.add('active'), i * 200);
    });
}

function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function toggleLike(btn) {
    btn.classList.toggle('liked');
}

function initAOS() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('aos-animate');
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('.aos').forEach(el => observer.observe(el));
}
