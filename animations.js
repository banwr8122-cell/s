(function() {
    document.addEventListener('DOMContentLoaded', () => {
        const aosElements = document.querySelectorAll('[data-aos]');
        if (!aosElements.length) return;

        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const element = entry.target;
                const delay = element.dataset.aosDelay || 0;
                element.style.transitionDelay = `${delay}ms`;
                element.classList.add('aos-animate');
                obs.unobserve(element);
            });
        }, {
            threshold: 0.15
        });

        aosElements.forEach(element => {
            element.classList.add('aos-init');
            observer.observe(element);
        });
    });
})();