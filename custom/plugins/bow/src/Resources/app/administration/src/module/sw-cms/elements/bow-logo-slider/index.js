import './component';
import './config';
import './preview';

/**
 * BOW Logo Slider CMS Element
 * 
 * Konfigurierbarer Logo-Slider/Carousel/Grid mit:
 * - Logo Größe (Höhe/Breite)
 * - Display Mode (Slider, Carousel, Static Grid)
 * - Hover-Effekte (Scale, Opacity, Grayscale)
 * - Autoplay & Geschwindigkeit
 * - Responsive Einstellungen
 * - Navigation & Pagination
 */
Shopware.Service('cmsService').registerCmsElement({
    name: 'bow-logo-slider',
    label: 'sw-cms.elements.bowLogoSlider.label',
    component: 'sw-cms-el-bow-logo-slider',
    configComponent: 'sw-cms-el-config-bow-logo-slider',
    previewComponent: 'sw-cms-el-preview-bow-logo-slider',
    defaultConfig: {
        // === Media/Logos ===
        sliderItems: {
            source: 'static',
            value: [],
            required: true,
            entity: {
                name: 'media'
            }
        },

        // === Display Mode ===
        displayMode: {
            source: 'static',
            value: 'slider' // 'slider', 'carousel', 'static'
        },

        // === Logo Size ===
        logoHeight: {
            source: 'static',
            value: '80px'
        },
        logoMaxWidth: {
            source: 'static',
            value: '180px'
        },
        objectFit: {
            source: 'static',
            value: 'contain' // 'contain', 'cover', 'scale-down'
        },

        // === Layout/Grid ===
        logosPerRow: {
            source: 'static',
            value: 5
        },
        logosPerRowTablet: {
            source: 'static',
            value: 3
        },
        logosPerRowMobile: {
            source: 'static',
            value: 2
        },
        logoGap: {
            source: 'static',
            value: '32px'
        },

        // === Animation ===
        autoplay: {
            source: 'static',
            value: true
        },
        speed: {
            source: 'static',
            value: 4000
        },
        pauseOnHover: {
            source: 'static',
            value: true
        },
        transitionDuration: {
            source: 'static',
            value: '500ms'
        },

        // === Hover Effects ===
        hoverEffect: {
            source: 'static',
            value: 'scale' // 'none', 'scale', 'opacity', 'shadow', 'lift'
        },
        grayscale: {
            source: 'static',
            value: true
        },
        hoverScale: {
            source: 'static',
            value: '1.1'
        },
        hoverOpacity: {
            source: 'static',
            value: '0.7'
        },

        // === Navigation ===
        showNavigation: {
            source: 'static',
            value: true
        },
        showDots: {
            source: 'static',
            value: false
        },
        navigationPosition: {
            source: 'static',
            value: 'sides' // 'sides', 'bottom'
        },

        // === Styling ===
        backgroundColor: {
            source: 'static',
            value: 'transparent'
        },
        padding: {
            source: 'static',
            value: '20px 0'
        },
        borderRadius: {
            source: 'static',
            value: '0px'
        },

        // === Links ===
        openInNewTab: {
            source: 'static',
            value: true
        }
    }
});
