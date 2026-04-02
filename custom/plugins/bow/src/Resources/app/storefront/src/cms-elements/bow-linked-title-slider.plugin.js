import Plugin from 'src/plugin-system/plugin.class';

export default class BowLinkedTitleSliderPlugin extends Plugin {
    static options = {
        speed: 5000,
        fadeInDuration: 1000 // Duration in milliseconds for the fade-in effect
    };

    init() {
        const container = this.el.getElementsByClassName('bow-linked-title-slider-container')[0];
        const slides = container.querySelectorAll('.bow-linked-title-slider-item-container');

        let index = 0;
        let intervalId;

        slides.forEach((slide, i) => {
            slide.style.left = `${i}00%`;
        });

        // Gradually fade in the slider container
        this.fadeIn(container, this.options.fadeInDuration);

        const scrollToSlide = slide => {
            if (slide >= slides.length) {
                slide -= slides.length;
            } else if (slide < 0) {
                slide += slides.length;
            }

            slides.forEach((ele, i) => {
                ele.style.left = `${i - slide}00%`;
            });

            index = slide;
        }

        const setSliding = () => {
            if (intervalId) {
                clearInterval(intervalId);
            }
            intervalId = setInterval(() => {
                scrollToSlide(++index);
            }, this.options.speed);
        }

        // Handle hover
        container.addEventListener('mouseenter', () => { clearInterval(intervalId); });
        container.addEventListener('mouseleave', () => { setSliding(); });

        setSliding();
    }

    fadeIn(element, duration) {
        let opacity = 0;
        const intervalTime = 50; // Adjust the interval as needed
        const increment = intervalTime / duration;

        const fadeInterval = setInterval(() => {
            opacity = Math.min(opacity + increment, 1);
            element.style.opacity = opacity;

            if (opacity >= 1) {
                clearInterval(fadeInterval);
            }
        }, intervalTime);
    }
}
