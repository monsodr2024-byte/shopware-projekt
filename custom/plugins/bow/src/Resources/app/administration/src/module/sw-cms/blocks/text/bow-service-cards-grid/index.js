import './component';
import './preview';

/**
 * BOW Service Cards Grid Block
 * 4 Service Cards in einem Grid
 */
Shopware.Service('cmsService').registerCmsBlock({
    name: 'bow-service-cards-grid',
    label: 'sw-cms.blocks.text.bowServiceCardsGrid.label',
    category: 'text',
    component: 'sw-cms-block-bow-service-cards-grid',
    previewComponent: 'sw-cms-preview-bow-service-cards-grid',
    defaultConfig: {
        marginBottom: '20px',
        marginTop: '20px',
        marginLeft: '20px',
        marginRight: '20px',
        sizingMode: 'boxed'
    },
    slots: {
        card1: 'bow-service-card',
        card2: 'bow-service-card',
        card3: 'bow-service-card',
        card4: 'bow-service-card'
    }
});
