import './component';
import './preview';

/**
 * BOW FAQ Block
 */
Shopware.Service('cmsService').registerCmsBlock({
    name: 'bow-faq',
    label: 'sw-cms.blocks.text.bowFaq.label',
    category: 'text',
    component: 'sw-cms-block-bow-faq',
    previewComponent: 'sw-cms-preview-bow-faq',
    defaultConfig: {
        marginBottom: '20px',
        marginTop: '20px',
        marginLeft: '20px',
        marginRight: '20px',
        sizingMode: 'boxed'
    },
    slots: {
        faq: 'bow-faq'
    }
});
