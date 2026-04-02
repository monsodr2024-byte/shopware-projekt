import Plugin from 'src/plugin-system/plugin.class';

export default class BowHeroSliderPlugin extends Plugin {
    static options = {
        slideSelector: '.bow-hero-slider__slide',
        navPrevSelector: '.bow-hero-slider__nav--prev',
        navNextSelector: '.bow-hero-slider__nav--next',
        dotSelector: '.bow-hero-slider__dot',
        animatedWrapperSelector: '.bow-hero-slider__animated-wrapper',
        animatedWordSelector: '.bow-hero-slider__animated-word'
    };

    init() {
        this.slides = this.el.querySelectorAll(this.options.slideSelector);
        this.navPrev = this.el.querySelector(this.options.navPrevSelector);
        this.navNext = this.el.querySelector(this.options.navNextSelector);
        this.dots = this.el.querySelectorAll(this.options.dotSelector);

        this.currentIndex = 0;
        this.slideCount = this.slides.length;
        this.autoplayTimer = null;

        // Get settings from data attributes
        this.sliderEnabled = this.el.dataset.sliderEnabled === 'true';
        this.autoplay = this.el.dataset.autoplay === 'true';
        this.autoplaySpeed = parseInt(this.el.dataset.autoplaySpeed) || 5000;
        this.loop = this.el.dataset.loop === 'true';
        this.transitionEffect = this.el.dataset.transition || 'fade';
        this.transitionSpeed = parseInt(this.el.dataset.transitionSpeed) || 500;

        this._registerEvents();
        this._initAnimations();

        if (this.sliderEnabled && this.autoplay) {
            this._startAutoplay();
        }
    }

    _registerEvents() {
        if (this.navPrev) {
            this.navPrev.addEventListener('click', this._prevSlide.bind(this));
        }

        if (this.navNext) {
            this.navNext.addEventListener('click', this._nextSlide.bind(this));
        }

        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this._goToSlide(index));
        });

        // Pause autoplay on hover
        if (this.autoplay) {
            this.el.addEventListener('mouseenter', () => this._stopAutoplay());
            this.el.addEventListener('mouseleave', () => this._startAutoplay());
        }

        // Touch support
        let touchStartX = 0;
        let touchEndX = 0;

        this.el.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        this.el.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this._handleSwipe(touchStartX, touchEndX);
        }, { passive: true });
    }

    _handleSwipe(startX, endX) {
        const diff = startX - endX;
        const threshold = 50;

        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                this._nextSlide();
            } else {
                this._prevSlide();
            }
        }
    }

    _prevSlide() {
        let newIndex = this.currentIndex - 1;

        if (newIndex < 0) {
            newIndex = this.loop ? this.slideCount - 1 : 0;
        }

        this._goToSlide(newIndex);
    }

    _nextSlide() {
        let newIndex = this.currentIndex + 1;

        if (newIndex >= this.slideCount) {
            newIndex = this.loop ? 0 : this.slideCount - 1;
        }

        this._goToSlide(newIndex);
    }

    _goToSlide(index) {
        if (index === this.currentIndex) return;

        // Remove active class from current slide
        this.slides[this.currentIndex].classList.remove('is-active');
        this.dots[this.currentIndex]?.classList.remove('is-active');

        // Update index
        this.currentIndex = index;

        // Add active class to new slide
        this.slides[this.currentIndex].classList.add('is-active');
        this.dots[this.currentIndex]?.classList.add('is-active');

        // Restart animation for new slide
        this._restartSlideAnimation(this.currentIndex);

        // Reset autoplay timer
        if (this.autoplay) {
            this._stopAutoplay();
            this._startAutoplay();
        }
    }

    _startAutoplay() {
        if (this.autoplayTimer) return;

        this.autoplayTimer = setInterval(() => {
            this._nextSlide();
        }, this.autoplaySpeed);
    }

    _stopAutoplay() {
        if (this.autoplayTimer) {
            clearInterval(this.autoplayTimer);
            this.autoplayTimer = null;
        }
    }

    _initAnimations() {
        this.slides.forEach((slide, index) => {
            if (index === 0 || !this.sliderEnabled) {
                this._initSlideAnimation(slide);
            }
        });
    }

    _initSlideAnimation(slide) {
        const wrapper = slide.querySelector(this.options.animatedWrapperSelector);
        if (!wrapper) return;

        const words = wrapper.querySelectorAll(this.options.animatedWordSelector);
        if (words.length === 0) return;

        const animationType = wrapper.dataset.animation || 'typewriter';
        const speed = parseInt(wrapper.dataset.speed) || 100;

        if (animationType === 'typewriter') {
            this._typewriterAnimation(wrapper, words, speed);
        } else if (animationType === 'fade') {
            this._fadeAnimation(wrapper, words);
        } else if (animationType === 'slide') {
            this._slideAnimation(wrapper, words);
        } else {
            // Simple rotation for other types
            this._rotateAnimation(wrapper, words);
        }
    }

    _restartSlideAnimation(slideIndex) {
        const slide = this.slides[slideIndex];
        this._initSlideAnimation(slide);
    }

    _typewriterAnimation(wrapper, words, speed) {
        let currentWordIndex = 0;

        // Store original texts
        const originalTexts = Array.from(words).map(w => w.textContent || '');

        const animateWord = () => {
            const currentWord = words[currentWordIndex];
            const text = originalTexts[currentWordIndex] || '';

            // Skip if no text
            if (!text) {
                currentWordIndex = (currentWordIndex + 1) % words.length;
                setTimeout(animateWord, 200);
                return;
            }

            let charIndex = 0;

            // Show current word
            words.forEach(w => w.classList.remove('is-active'));
            currentWord.classList.add('is-active');
            currentWord.textContent = '';

            // Type characters
            const typeInterval = setInterval(() => {
                if (charIndex < text.length) {
                    currentWord.textContent += text[charIndex];
                    charIndex++;
                }

                if (charIndex >= text.length) {
                    clearInterval(typeInterval);

                    // Wait, then delete and move to next word
                    setTimeout(() => {
                        const deleteInterval = setInterval(() => {
                            if (currentWord.textContent.length > 0) {
                                currentWord.textContent = currentWord.textContent.slice(0, -1);
                            }

                            if (currentWord.textContent.length === 0) {
                                clearInterval(deleteInterval);
                                currentWordIndex = (currentWordIndex + 1) % words.length;
                                setTimeout(animateWord, 200);
                            }
                        }, speed / 2);
                    }, 2000);
                }
            }, speed);
        };

        animateWord();
    }

    _fadeAnimation(wrapper, words) {
        let currentWordIndex = 0;

        const cycle = () => {
            words.forEach(w => w.classList.remove('is-active'));
            words[currentWordIndex].classList.add('is-active');
            currentWordIndex = (currentWordIndex + 1) % words.length;
        };

        setInterval(cycle, 3000);
    }

    _slideAnimation(wrapper, words) {
        // Similar to fade but with CSS slide effect
        this._fadeAnimation(wrapper, words);
    }

    _rotateAnimation(wrapper, words) {
        this._fadeAnimation(wrapper, words);
    }
}
