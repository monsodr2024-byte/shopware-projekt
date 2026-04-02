import './component';
import './preview';

Shopware.Service('cmsService').registerCmsBlock({
    name: 'bow-stage-slider',
    label: 'sw-cms.blocks.textImage.bowStageSlider.label',
    category: 'text-image',
    component: 'sw-cms-block-bow-stage-slider',
    previewComponent: 'sw-cms-preview-bow-stage-slider',
    defaultConfig: {
        marginBottom: '20px',
        marginTop: '20px',
        marginLeft: '20px',
        marginRight: '20px',
        sizingMode: 'boxed'
    },
    slots: {
        slider: 'bow-linked-title-slider',
        boxLeft: 'bow-linked-box',
        boxCenter: 'bow-linked-box',
        boxRight: 'bow-linked-box'
    }
});
