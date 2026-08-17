(function() {
    const loadingScreen = document.getElementById('loadingScreen');
    const backToTop = document.getElementById('backToTop');
    const scrollBar = document.getElementById('scrollProgressBar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const projectFilter = document.getElementById('projectFilter');
    const customCursor = document.getElementById('customCursor');
    const customCursorTrail = document.getElementById('customCursorTrail');

    document.addEventListener('DOMContentLoaded', () => {
        if (loadingScreen) {
            setTimeout(() => loadingScreen.classList.add('hidden'), 600);
        }

        initHamburger();
        initScrollProgress();
        initBackToTop();
        initCounters();
        initProjectFilter();
        initCustomCursor();
    });

    function initHamburger() {
        if (!hamburger || !navMenu) return;
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('open');
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                hamburger.classList.remove('active');
            });
        });
    }

    function initScrollProgress() {
        if (!scrollBar) return;
        window.addEventListener('scroll', () => {
            const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollAmount = window.scrollY;
            const width = documentHeight > 0 ? (scrollAmount / documentHeight) * 100 : 0;
            scrollBar.style.width = Math.min(100, Math.max(0, width)) + '%';
        });
    }

    function initBackToTop() {
        if (!backToTop) return;
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        });

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    function initCounters() {
        const counters = document.querySelectorAll('.stat-number');
        if (!counters.length) return;

        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const counter = entry.target;
                const targetValue = Number(counter.dataset.target || counter.textContent.replace(/[^\d]/g, '')) || 0;
                let currentValue = 0;
                const duration = 1200;
                const step = Math.max(Math.round(targetValue / (duration / 16)), 1);

                const updateValue = () => {
                    currentValue += step;
                    if (currentValue >= targetValue) {
                        counter.textContent = targetValue.toLocaleString('ar-EG');
                    } else {
                        counter.textContent = currentValue.toLocaleString('ar-EG');
                        requestAnimationFrame(updateValue);
                    }
                };

                updateValue();
                obs.unobserve(counter);
            });
        }, {
            threshold: 0.7
        });

        counters.forEach(counter => observer.observe(counter));
    }

    function initProjectFilter() {
        if (!projectFilter) return;
        const buttons = projectFilter.querySelectorAll('.filter-btn');
        const cards = document.querySelectorAll('.project-card-full');
        if (!buttons.length || !cards.length) return;

        const filterCards = category => {
            cards.forEach(card => {
                const cardCategory = card.dataset.category;
                card.style.display = category === 'all' || cardCategory === category ? '' : 'none';
            });
        };

        buttons.forEach(button => {
            button.addEventListener('click', () => {
                buttons.forEach(item => item.classList.remove('active'));
                button.classList.add('active');
                filterCards(button.dataset.filter);
            });
        });
    }

    function initCustomCursor() {
        if (!customCursor || !customCursorTrail) return;
        if ('ontouchstart' in window || window.innerWidth < 768) {
            customCursor.style.display = 'none';
            customCursorTrail.style.display = 'none';
            return;
        }

        document.addEventListener('mousemove', event => {
            customCursor.style.transform = `translate3d(${event.clientX - 10}px, ${event.clientY - 10}px, 0)`;
            customCursorTrail.style.transform = `translate3d(${event.clientX - 5}px, ${event.clientY - 5}px, 0)`;
        });

        const hoverElements = document.querySelectorAll('a, button, .btn, .project-btn');
        hoverElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                customCursor.classList.add('cursor-hover');
            });
            element.addEventListener('mouseleave', () => {
                customCursor.classList.remove('cursor-hover');
            });
        });
    }
})();