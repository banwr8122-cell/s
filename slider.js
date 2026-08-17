(function() {
    document.addEventListener('DOMContentLoaded', () => {
        const slider = document.getElementById('testimonialsSlider');
        const dotsContainer = document.getElementById('sliderDots');
        const prevBtn = document.getElementById('prevSlide');
        const nextBtn = document.getElementById('nextSlide');

        if (!slider || !dotsContainer || !prevBtn || !nextBtn) return;

        const slides = Array.from(slider.querySelectorAll('.testimonial-slide'));
        let currentIndex = 0;
        let autoPlay = null;

        function renderDots() {
            dotsContainer.innerHTML = '';
            slides.forEach((_, index) => {
                const dot = document.createElement('button');
                dot.type = 'button';
                dot.className = index === 0 ? 'dot active' : 'dot';
                dot.addEventListener('click', () => setSlide(index));
                dotsContainer.appendChild(dot);
            });
        }

        function setSlide(index) {
            slides.forEach((slide, idx) => {
                slide.classList.toggle('active', idx === index);
            });
            const dots = Array.from(dotsContainer.children);
            dots.forEach((dot, idx) => dot.classList.toggle('active', idx === index));
            currentIndex = index;
        }

        function nextSlide() {
            const nextIndex = (currentIndex + 1) % slides.length;
            setSlide(nextIndex);
        }

        prevBtn.addEventListener('click', () => {
            const nextIndex = currentIndex === 0 ? slides.length - 1 : currentIndex - 1;
            setSlide(nextIndex);
            resetAutoPlay();
        });

        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoPlay();
        });

        function resetAutoPlay() {
            if (autoPlay) clearInterval(autoPlay);
            autoPlay = setInterval(nextSlide, 6000);
        }

        renderDots();
        setSlide(0);
        resetAutoPlay();
    });
})();