import './component';
import './preview';

Shopware.Service('cmsService').registerCmsBlock({
    name: 'bow-stage-slider-four-box',
    label: 'sw-cms.blocks.textImage.bowStageSliderFourBox.label',
    category: 'text-image',
    component: 'sw-cms-block-bow-stage-slider-four-box',
    previewComponent: 'sw-cms-preview-bow-stage-slider-four-box',
    defaultConfig: {
        marginBottom: '20px',
        marginTop: '20px',
        marginLeft: '20px',
        marginRight: '20px',
        sizingMode: 'boxed'
    },
    slots: {
        slider: 'bow-linked-title-slider',
        boxFirst: 'bow-linked-box',
        boxSecond: 'bow-linked-box',
        boxThird: 'bow-linked-box',
        boxFourth: 'bow-linked-box'
    }
});
