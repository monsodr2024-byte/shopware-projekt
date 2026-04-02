import './component';
import './preview';

Shopware.Service('cmsService').registerCmsBlock({
    name: 'bow-hero-slider',
    label: 'sw-cms.blocks.bowHeroSlider.label',
    category: 'text',
    component: 'sw-cms-block-bow-hero-slider',
    previewComponent: 'sw-cms-preview-bow-hero-slider',
    defaultConfig: {
        marginBottom: '0',
        marginTop: '0',
        marginLeft: '0',
        marginRight: '0',
        sizingMode: 'full_width'
    },
    slots: {
        'hero-slider': 'bow-hero-slider'
    }
});
