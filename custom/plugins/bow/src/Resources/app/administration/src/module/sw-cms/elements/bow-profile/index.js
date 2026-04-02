import './component';
import './config';
import './preview';

/**
 * BOW Profile CMS Element
 * 
 * Modernes Profil-Element mit:
 * - Layout-Varianten (Avatar/Card/Hero)
 * - Bild-Overlay mit Transparenz
 * - Google ProfilePage Schema Markup (JSON-LD)
 * - Umfangreiche Styling-Optionen
 */
Shopware.Service('cmsService').registerCmsElement({
    name: 'bow-profile',
    label: 'sw-cms.elements.bowProfile.label',
    component: 'sw-cms-el-bow-profile',
    configComponent: 'sw-cms-el-config-bow-profile',
    previewComponent: 'sw-cms-el-preview-bow-profile',
    defaultConfig: {
        // === Person Data ===
        personName: {
            source: 'static',
            value: 'Max Mustermann'
        },
        personAlternateName: {
            source: 'static',
            value: '' // Social Media Alias
        },
        personDescription: {
            source: 'static',
            value: 'Geschäftsführer & Gründer'
        },
        personBio: {
            source: 'static',
            value: 'Hier steht eine kurze Beschreibung der Person. Erfahrungen, Expertise und Leidenschaft für das Unternehmen.'
        },
        personEmail: {
            source: 'static',
            value: ''
        },
        personPhone: {
            source: 'static',
            value: ''
        },
        personWebsite: {
            source: 'static',
            value: ''
        },

        // === Social Links (JSON Array) ===
        socialLinks: {
            source: 'static',
            value: JSON.stringify([])
        },

        // === Image ===
        media: {
            source: 'static',
            value: null,
            entity: {
                name: 'media'
            }
        },

        // === Schema Markup ===
        // ProfilePage = Hauptprofil der Seite (nur 1x pro Seite!)
        // Person = Einfaches Person-Schema (für mehrere Profile)
        schemaType: {
            source: 'static',
            value: 'none' // 'none', 'profilePage', 'person'
        },
        personIdentifier: {
            source: 'static',
            value: '' // Internal ID for schema
        },

        // === Layout ===
        layoutType: {
            source: 'static',
            value: 'card' // 'avatar', 'card', 'hero'
        },
        contentAlignment: {
            source: 'static',
            value: 'center' // 'left', 'center', 'right'
        },
        imagePosition: {
            source: 'static',
            value: 'top' // 'top', 'left', 'right' (for card layout)
        },
        imageFocusPoint: {
            source: 'static',
            value: 'top center' // CSS object-position for card/avatar images
        },

        // === Avatar Layout Specific ===
        avatarSize: {
            source: 'static',
            value: '120px'
        },
        avatarBorderWidth: {
            source: 'static',
            value: '4px'
        },
        avatarBorderColor: {
            source: 'static',
            value: '#0a74da'
        },

        // === Hero Layout Specific ===
        heroHeight: {
            source: 'static',
            value: '400px'
        },
        heroImagePosition: {
            source: 'static',
            value: 'center center' // CSS background-position
        },

        // === Image Overlay ===
        overlayEnabled: {
            source: 'static',
            value: true
        },
        overlayColor: {
            source: 'static',
            value: 'rgba(0, 0, 0, 0.5)'
        },
        overlayGradient: {
            source: 'static',
            value: '' // e.g. 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)'
        },

        // === Container Styling ===
        containerBackgroundColor: {
            source: 'static',
            value: '#ffffff'
        },
        containerPadding: {
            source: 'static',
            value: '32px'
        },
        containerBorderRadius: {
            source: 'static',
            value: '16px'
        },
        containerBorderWidth: {
            source: 'static',
            value: '0'
        },
        containerBorderColor: {
            source: 'static',
            value: '#e5e7eb'
        },
        containerShadow: {
            source: 'static',
            value: '0 4px 20px rgba(0, 0, 0, 0.08)'
        },

        // === Name Styling ===
        nameColor: {
            source: 'static',
            value: '#1a1a1a'
        },
        nameFontSize: {
            source: 'static',
            value: '1.75rem'
        },
        nameFontWeight: {
            source: 'static',
            value: '700'
        },

        // === Role/Description Styling ===
        roleColor: {
            source: 'static',
            value: '#0a74da'
        },
        roleFontSize: {
            source: 'static',
            value: '1rem'
        },
        roleFontWeight: {
            source: 'static',
            value: '600'
        },

        // === Bio Styling ===
        bioColor: {
            source: 'static',
            value: '#4b5563'
        },
        bioFontSize: {
            source: 'static',
            value: '1rem'
        },
        bioLineHeight: {
            source: 'static',
            value: '1.6'
        },

        // === Contact Info Styling ===
        contactColor: {
            source: 'static',
            value: '#6b7280'
        },
        contactIconColor: {
            source: 'static',
            value: '#0a74da'
        },

        // === Social Links Styling ===
        socialIconSize: {
            source: 'static',
            value: '24px'
        },
        socialIconColor: {
            source: 'static',
            value: '#6b7280'
        },
        socialIconColorHover: {
            source: 'static',
            value: '#0a74da'
        },
        socialIconBackground: {
            source: 'static',
            value: 'transparent'
        },
        socialIconBackgroundHover: {
            source: 'static',
            value: 'rgba(10, 116, 218, 0.1)'
        },
        socialIconBorderRadius: {
            source: 'static',
            value: '50%'
        },

        // === Hover Effects ===
        hoverTransition: {
            source: 'static',
            value: '0.3s'
        },
        hoverScale: {
            source: 'static',
            value: '1' // e.g. '1.02' for slight zoom
        },
        hoverShadow: {
            source: 'static',
            value: ''
        }
    }
});
