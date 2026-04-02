import './component';
import './config';
import './preview';

/**
 * BOW Headline CMS Element
 * 
 * Umfassendes Headline-Element mit:
 * - Badge (Icon, Text, Styling)
 * - Hauptüberschrift (H1-H6, Farbe/Gradient)
 * - Subline (H1-H6, Farbe/Gradient)
 * - Unterstrich/Divider (Farbe, Stärke, Länge, Position)
 * - Ausrichtung & Animation
 */
Shopware.Service('cmsService').registerCmsElement({
    name: 'bow-headline',
    label: 'sw-cms.elements.bowHeadline.label',
    component: 'sw-cms-el-bow-headline',
    configComponent: 'sw-cms-el-config-bow-headline',
    previewComponent: 'sw-cms-el-preview-bow-headline',
    defaultConfig: {
        // === Badge Settings ===
        badgeEnabled: {
            source: 'static',
            value: false
        },
        badgeText: {
            source: 'static',
            value: ''
        },
        badgeIcon: {
            source: 'static',
            value: '' // z.B. 'star', 'heart', 'check'
        },
        badgeTextColor: {
            source: 'static',
            value: '#ffffff'
        },
        badgeBackgroundColor: {
            source: 'static',
            value: '#0a74da'
        },
        badgeBorderEnabled: {
            source: 'static',
            value: false
        },
        badgeBorderColor: {
            source: 'static',
            value: '#0a74da'
        },
        badgeBorderWidth: {
            source: 'static',
            value: '1px'
        },
        badgeBorderRadius: {
            source: 'static',
            value: '20px'
        },
        badgeFontSize: {
            source: 'static',
            value: '14px'
        },
        badgeFontWeight: {
            source: 'static',
            value: '600'
        },
        badgeTextTransform: {
            source: 'static',
            value: 'uppercase'
        },
        badgeLetterSpacing: {
            source: 'static',
            value: '1px'
        },
        badgePosition: {
            source: 'static',
            value: 'top' // 'top', 'inline-left'
        },

        // === Headline Settings ===
        headlineText: {
            source: 'static',
            value: 'Ihre Überschrift'
        },
        headlineTag: {
            source: 'static',
            value: 'h2'
        },
        headlineColorType: {
            source: 'static',
            value: 'solid' // 'solid' oder 'gradient'
        },
        headlineColor: {
            source: 'static',
            value: '#1a1a1a'
        },
        headlineGradientStart: {
            source: 'static',
            value: '#0a74da'
        },
        headlineGradientEnd: {
            source: 'static',
            value: '#00c4cc'
        },
        headlineGradientDirection: {
            source: 'static',
            value: '90deg'
        },
        headlineFontSize: {
            source: 'static',
            value: '' // leer = Standard vom Tag
        },
        headlineFontWeight: {
            source: 'static',
            value: '700'
        },
        headlineLineHeight: {
            source: 'static',
            value: '1.2'
        },
        headlineLetterSpacing: {
            source: 'static',
            value: '0px'
        },
        headlineTextTransform: {
            source: 'static',
            value: 'none'
        },

        // === Subline Settings ===
        sublineEnabled: {
            source: 'static',
            value: false
        },
        sublineText: {
            source: 'static',
            value: 'Ihre Subline'
        },
        sublineTag: {
            source: 'static',
            value: 'p'
        },
        sublineColorType: {
            source: 'static',
            value: 'solid'
        },
        sublineColor: {
            source: 'static',
            value: '#666666'
        },
        sublineGradientStart: {
            source: 'static',
            value: '#666666'
        },
        sublineGradientEnd: {
            source: 'static',
            value: '#999999'
        },
        sublineGradientDirection: {
            source: 'static',
            value: '90deg'
        },
        sublineFontSize: {
            source: 'static',
            value: ''
        },
        sublineFontWeight: {
            source: 'static',
            value: '400'
        },
        sublineLineHeight: {
            source: 'static',
            value: '1.5'
        },
        sublineMaxWidth: {
            source: 'static',
            value: '' // z.B. '600px' für bessere Lesbarkeit
        },

        // === Divider/Unterstrich Settings ===
        dividerEnabled: {
            source: 'static',
            value: false
        },
        dividerPosition: {
            source: 'static',
            value: 'after-subline' // 'after-badge', 'after-headline', 'after-subline'
        },
        dividerAlignment: {
            source: 'static',
            value: 'center' // 'left', 'center', 'right'
        },
        dividerColor: {
            source: 'static',
            value: '#0a74da'
        },
        dividerGradient: {
            source: 'static',
            value: false
        },
        dividerGradientStart: {
            source: 'static',
            value: '#0a74da'
        },
        dividerGradientEnd: {
            source: 'static',
            value: '#00c4cc'
        },
        dividerWidth: {
            source: 'static',
            value: '60px'
        },
        dividerHeight: {
            source: 'static',
            value: '4px'
        },
        dividerBorderRadius: {
            source: 'static',
            value: '2px'
        },

        // === Layout Settings ===
        anchorId: {
            source: 'static',
            value: ''
        },
        alignment: {
            source: 'static',
            value: 'center' // 'left', 'center', 'right'
        },
        verticalAlignment: {
            source: 'static',
            value: 'flex-start' // 'flex-start', 'center', 'flex-end'
        },
        verticalSpacing: {
            source: 'static',
            value: 'medium' // 'small', 'medium', 'large'
        },
        badgeSpacing: {
            source: 'static',
            value: '16px'
        },
        headlineSpacing: {
            source: 'static',
            value: '16px'
        },
        dividerSpacing: {
            source: 'static',
            value: '20px'
        },

        // === Animation Settings ===
        animationEnabled: {
            source: 'static',
            value: false
        },
        animationType: {
            source: 'static',
            value: 'fade-up' // 'fade-up', 'fade-in', 'slide-left', 'slide-right'
        },
        animationDelay: {
            source: 'static',
            value: '0'
        }
    }
});
