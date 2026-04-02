import './component';
import './preview';

/**
 * BOW Logo Slider Block
 * 
 * Verwendet das bow-logo-slider Element mit erweiterten Konfigurationsmöglichkeiten
 */
Shopware.Service('cmsService').registerCmsBlock({
    name: 'bow-logo-slider',
    label: 'sw-cms.blocks.image.bowLogoSlider.label',
    category: 'image',
    component: 'sw-cms-block-bow-logo-slider',
    previewComponent: 'sw-cms-preview-bow-logo-slider',
    defaultConfig: {
        marginBottom: '20px',
        marginTop: '20px',
        marginLeft: '0',
        marginRight: '0',
        sizingMode: 'full_width'
    },
    slots: {
        logoSlider: 'bow-logo-slider'
    }
});
