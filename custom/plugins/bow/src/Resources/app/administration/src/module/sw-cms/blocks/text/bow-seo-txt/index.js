import './component';
import './preview';

Shopware.Service('cmsService').registerCmsBlock({
    name: 'bow-seo-txt',
    label: 'sw-cms.blocks.text.bowSeoText.label',
    category: 'text',
    component: 'sw-cms-block-bow-seo-txt',
    previewComponent: 'sw-cms-preview-bow-seo-txt',
    defaultConfig: {
        marginBottom: '20px',
        marginTop: '20px',
        marginLeft: '20px',
        marginRight: '20px',
        sizingMode: 'boxed'
    },
    slots: {}
});