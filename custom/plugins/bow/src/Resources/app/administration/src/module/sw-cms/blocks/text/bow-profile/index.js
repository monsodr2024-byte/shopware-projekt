import './component';
import './preview';

Shopware.Service('cmsService').registerCmsBlock({
    name: 'bow-profile',
    label: 'sw-cms.blocks.bowProfile.label',
    category: 'text',
    component: 'sw-cms-block-bow-profile',
    previewComponent: 'sw-cms-preview-bow-profile',
    defaultConfig: {
        marginBottom: '20px',
        marginTop: '20px',
        marginLeft: '20px',
        marginRight: '20px',
        sizingMode: 'boxed'
    },
    slots: {
        profile: 'bow-profile'
    }
});
