import Plugin from 'src/plugin-system/plugin.class';

/**
 * BowSmoothScrollPlugin
 * 
 * Elegantes Smooth-Scrolling für Anker-Links mit Header-Offset.
 * Fängt alle Klicks auf Links mit #anchor ab und scrollt sanft dorthin.
 */
export default class BowSmoothScrollPlugin extends Plugin {

    static options = {
        /** CSS-Selektor für den sticky Header (für Offset-Berechnung) */
        headerSelector: '.header-main, .nav-main, header.header-main',
        /** Zusätzlicher Abstand in px über dem Anker */
        extraOffset: 20,
        /** Scroll-Dauer als Referenz (wird von browser nativ gehandhabt) */
        scrollBehavior: 'smooth',
    };

    init() {
        this._registerEvents();
    }

    _registerEvents() {
        // Alle Anker-Links auf der Seite abfangen
        document.addEventListener('click', this._onAnchorClick.bind(this));

        // Hash beim Seitenload behandeln
        if (window.location.hash) {
            // Kleiner Delay, damit die Seite fertig gerendert ist
            window.requestAnimationFrame(() => {
                setTimeout(() => {
                    this._scrollToHash(window.location.hash);
                }, 100);
            });
        }
    }

    /**
     * @param {Event} event
     */
    _onAnchorClick(event) {
        const link = event.target.closest('a[href*="#"]');
        if (!link) return;

        const href = link.getAttribute('href');
        if (!href || href === '#') return;

        // Nur interne Anker (gleiche Seite)
        const url = new URL(href, window.location.origin);
        if (url.pathname !== window.location.pathname && url.origin === window.location.origin && href.charAt(0) !== '#') {
            return;
        }

        const hash = url.hash;
        if (!hash) return;

        const target = document.querySelector(hash);
        if (!target) return;

        event.preventDefault();

        this._scrollToElement(target);

        // URL-Hash setzen ohne Sprung
        window.history.pushState(null, '', hash);
    }

    /**
     * @param {string} hash
     */
    _scrollToHash(hash) {
        const target = document.querySelector(hash);
        if (!target) return;

        this._scrollToElement(target);
    }

    /**
     * @param {HTMLElement} target
     */
    _scrollToElement(target) {
        const headerOffset = this._getHeaderHeight();
        const extraOffset = this.options.extraOffset;
        const elementPosition = target.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - headerOffset - extraOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: this.options.scrollBehavior,
        });
    }

    /**
     * Berechnet die aktuelle Höhe des sticky Headers.
     * @returns {number}
     */
    _getHeaderHeight() {
        const selectors = this.options.headerSelector.split(',');
        
        for (const selector of selectors) {
            const header = document.querySelector(selector.trim());
            if (header) {
                const style = window.getComputedStyle(header);
                const position = style.position;
                
                if (position === 'fixed' || position === 'sticky') {
                    return header.offsetHeight;
                }
            }
        }

        return 0;
    }
}
