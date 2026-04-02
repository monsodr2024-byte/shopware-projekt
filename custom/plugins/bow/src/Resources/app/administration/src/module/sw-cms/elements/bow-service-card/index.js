import './component';
import './config';
import './preview';

/**
 * BOW Service Card CMS Element
 * 
 * Konfigurierbare Service-Card mit:
 * - Icon (Emoji, SVG oder Bild)
 * - Icon Position (oben-links, oben-rechts, inline)
 * - Titel & Beschreibung
 * - Link
 * - Farben: Background, Border, Hover, Shadow
 */
Shopware.Service('cmsService').registerCmsElement({
    name: 'bow-service-card',
    label: 'sw-cms.elements.bowServiceCard.label',
    component: 'sw-cms-el-bow-service-card',
    configComponent: 'sw-cms-el-config-bow-service-card',
    previewComponent: 'sw-cms-el-preview-bow-service-card',
    defaultConfig: {
        // === Content ===
        title: {
            source: 'static',
            value: 'Service Titel'
        },
        subtitle: {
            source: 'static',
            value: 'Kategorie'
        },
        content: {
            source: 'static',
            value: 'Beschreibung des Services oder der Leistung.'
        },
        url: {
            source: 'static',
            value: ''
        },
        linkText: {
            source: 'static',
            value: 'Mehr erfahren →'
        },
        linkStyle: {
            source: 'static',
            value: 'link' // 'link' or 'button'
        },
        buttonBgColor: {
            source: 'static',
            value: '#0066cc'
        },
        buttonTextColor: {
            source: 'static',
            value: '#ffffff'
        },
        buttonBorderColor: {
            source: 'static',
            value: '#0066cc'
        },
        buttonHoverBgColor: {
            source: 'static',
            value: '#0052a3'
        },
        buttonBorderRadius: {
            source: 'static',
            value: '2rem'
        },
        newTab: {
            source: 'static',
            value: false
        },

        // === Icon ===
        iconType: {
            source: 'static',
            value: 'emoji' // 'emoji', 'lucide', 'image', 'none'
        },
        iconEmoji: {
            source: 'static',
            value: '📊'
        },
        iconLucide: {
            source: 'static',
            value: 'rocket' // Lucide Icon Name (z.B. rocket, heart, star)
        },
        iconMedia: {
            source: 'static',
            value: null,
            entity: {
                name: 'media'
            }
        },
        iconPosition: {
            source: 'static',
            value: 'top-left' // 'top-left', 'top-right', 'inline', 'none'
        },
        iconSize: {
            source: 'static',
            value: '4rem'
        },

        // === Colors ===
        backgroundColor: {
            source: 'static',
            value: '#ffffff'
        },
        borderColor: {
            source: 'static',
            value: '#e5e7eb'
        },
        borderWidth: {
            source: 'static',
            value: '1px'
        },
        borderRadius: {
            source: 'static',
            value: '1rem'
        },
        shadowColor: {
            source: 'static',
            value: 'rgba(0, 0, 0, 0.04)'
        },
        shadowSize: {
            source: 'static',
            value: '0 6px 18px'
        },
        hoverShadowColor: {
            source: 'static',
            value: 'rgba(34, 211, 238, 0.15)'
        },
        hoverBorderColor: {
            source: 'static',
            value: '#22d3ee'
        },

        // === Icon Background (Gradient) ===
        iconBgGradientStart: {
            source: 'static',
            value: '#22d3ee'
        },
        iconBgGradientEnd: {
            source: 'static',
            value: '#8b5cf6'
        },

        // === Text Colors ===
        titleColor: {
            source: 'static',
            value: '#0f172a'
        },
        subtitleColor: {
            source: 'static',
            value: '#0f9ab1'
        },
        textColor: {
            source: 'static',
            value: '#64748b'
        },
        linkColor: {
            source: 'static',
            value: '#369ec4'
        },

        // === Layout ===
        cardHeight: {
            source: 'static',
            value: 'auto' // 'auto', '280px', '320px', etc.
        },
        verticalAlign: {
            source: 'static',
            value: null
        },

        // === Card Image ===
        cardImageSource: {
            source: 'static',
            value: 'none' // 'none', 'category', 'custom'
        },
        cardImageMedia: {
            source: 'static',
            value: null,
            entity: {
                name: 'media'
            }
        },
        cardImageCategory: {
            source: 'static',
            value: null
        },
        cardImagePosition: {
            source: 'static',
            value: 'above-title' // 'above-title', 'between-title-text', 'below-text'
        },
        cardImageHeight: {
            source: 'static',
            value: '180px'
        },
        cardImageObjectFit: {
            source: 'static',
            value: 'cover' // 'cover', 'contain', 'fill'
        }
    }
});
