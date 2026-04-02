import Plugin from 'src/plugin-system/plugin.class';

/**
 * BOW Lucide Icons Plugin
 * 
 * Lädt und initialisiert Lucide Icons via CDN für Service Cards
 * Doku: https://lucide.dev/guide/packages/lucide
 */
export default class BowLucideIconsPlugin extends Plugin {
    static options = {
        iconSelector: '[data-lucide]',
        cdnUrl: 'https://unpkg.com/lucide@latest'
    };

    init() {
        this._loadLucide();
    }

    /**
     * Lädt das Lucide Script und initialisiert die Icons
     */
    async _loadLucide() {
        // Prüfe ob bereits geladen
        if (window.lucide) {
            this._createIcons();
            return;
        }

        // Lucide via CDN laden
        try {
            await this._loadScript(this.options.cdnUrl);
            this._createIcons();
        } catch (error) {
            console.warn('Lucide Icons konnten nicht geladen werden:', error);
        }
    }

    /**
     * Lädt ein Script dynamisch
     */
    _loadScript(src) {
        return new Promise((resolve, reject) => {
            // Prüfe ob Script bereits existiert
            if (document.querySelector(`script[src="${src}"]`)) {
                resolve();
                return;
            }

            const script = document.createElement('script');
            script.src = src;
            script.async = true;
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    /**
     * Initialisiert alle Lucide Icons auf der Seite
     */
    _createIcons() {
        if (window.lucide && typeof window.lucide.createIcons === 'function') {
            window.lucide.createIcons();
        }
    }
}
