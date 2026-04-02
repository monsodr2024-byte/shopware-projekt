import './component';
import './preview';

/**
 * BOW Service Card Block
 * Ein einzelnes Service Card Element
 */
Shopware.Service('cmsService').registerCmsBlock({
    name: 'bow-service-card',
    label: 'sw-cms.blocks.text.bowServiceCard.label',
    category: 'text',
    component: 'sw-cms-block-bow-service-card',
    previewComponent: 'sw-cms-preview-bow-service-card',
    defaultConfig: {
        marginBottom: '20px',
        marginTop: '20px',
        marginLeft: '20px',
        marginRight: '20px',
        sizingMode: 'boxed'
    },
    slots: {
        card: 'bow-service-card'
    }
});
