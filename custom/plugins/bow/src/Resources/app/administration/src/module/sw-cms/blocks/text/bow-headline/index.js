import './component';
import './preview';

/**
 * BOW Headline Block
 */
Shopware.Service('cmsService').registerCmsBlock({
    name: 'bow-headline',
    label: 'sw-cms.blocks.text.bowHeadline.label',
    category: 'text',
    component: 'sw-cms-block-bow-headline',
    previewComponent: 'sw-cms-preview-bow-headline',
    defaultConfig: {
        marginBottom: '20px',
        marginTop: '20px',
        marginLeft: '20px',
        marginRight: '20px',
        sizingMode: 'boxed'
    },
    slots: {
        headline: 'bow-headline'
    }
});
