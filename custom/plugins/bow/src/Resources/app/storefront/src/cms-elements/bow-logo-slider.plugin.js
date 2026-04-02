import Plugin from 'src/plugin-system/plugin.class';

/**
 * BOW Logo Slider Plugin
 * 
 * Unterstützt drei Display Modi:
 * - slider: Standard Slider mit Navigation
 * - carousel: Endlos-Carousel mit CSS Animation
 * - static: Statisches Grid ohne Animation
 * 
 * Konfiguration wird via data-Attribute vom Twig-Template übergeben.
 */
export default class BowLogoSliderPlugin extends Plugin {
    static options = {
        speed: 5000,
        autoplay: true,
        pauseOnHover: true
    };

    init() {
        // Check if new or old template structure
        const isNewStructure = this.el.hasAttribute('data-bow-logo-slider');

        if (isNewStructure) {
            this.initNewSlider();
        } else {
            this.initLegacySlider();
        }
    }

    /**
     * Neuer Slider mit erweiterter Konfiguration
     * Logik ist hauptsächlich im Template eingebettet,
     * hier nur für erweiterte Interaktionen
     */
    initNewSlider() {
        const displayMode = this.el.dataset.displayMode || 'slider';

        // Für carousel und static ist keine zusätzliche JS-Logik nötig
        // Die Animation wird via CSS gehandhabt
        if (displayMode === 'carousel' || displayMode === 'static') {
            return;
        }

        // Slider-Logik ist im Template-Script eingebettet
        // Hier können zusätzliche Features hinzugefügt werden
    }

    /**
     * Legacy Slider für Rückwärtskompatibilität
     */
    initLegacySlider() {
        const container = this.el.getElementsByClassName('bow-logo-slider-container')[0];
        if (!container) return;

        const slides = container.getElementsByClassName('bow-logo-slider-inner')[0];
        if (!slides) return;

        let index = 0;
        let intervalId;

        // Fade in slider
        container.style.opacity = '1';

        const scrollToSlide = slide => {
            const breakpoint = (window.innerWidth < 481)
                ? 'small'
                : (window.innerWidth < 1081)
                    ? 'medium'
                    : 'large';

            if (breakpoint === 'medium' && slides.children.length <= 3 ||
                breakpoint === 'large' && slides.children.length <= 5) {
                return;
            }

            if (slide < 0) {
                slide += slides.children.length;
            } else if (breakpoint === 'small' && slide >= slides.children.length) {
                slide -= slides.children.length;
            } else if (breakpoint === 'medium' && slide >= slides.children.length - 2) {
                slide -= slides.children.length - 2;
            } else if (breakpoint === 'large' && slide >= slides.children.length - 4) {
                slide -= slides.children.length - 4;
            }

            let ident = 20;
            if (breakpoint === 'small') {
                ident = 100;
            } else if (breakpoint === 'medium') {
                ident = 33.3333;
            }

            slides.style.left = `${slide * -ident}%`;

            index = slide;
        }

        const setSliding = () => {
            if (intervalId) {
                clearInterval(intervalId);
            }
            setTimeout(() => {
                scrollToSlide(++index);
            }, this.options.speed / 2);
            intervalId = setInterval(() => {
                scrollToSlide(++index);
            }, this.options.speed);
        }

        // Handle hover
        container.addEventListener('mouseenter', () => { clearInterval(intervalId); })
        container.addEventListener('mouseleave', () => { setSliding(); });

        // Set control buttons
        const prevBtn = this.el.getElementsByClassName('controls-prev')[0];
        const nextBtn = this.el.getElementsByClassName('controls-next')[0];

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                setSliding();
                scrollToSlide(--index);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                setSliding();
                scrollToSlide(++index);
            });
        }

        setSliding();
    }
}