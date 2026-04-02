import './component';
import './config';
import './preview';

Shopware.Service('cmsService').registerCmsElement({
    name: 'bow-linked-box',
    label: 'sw-cms.elements.text.label',
    component: 'sw-cms-el-bow-linked-box',
    configComponent: 'sw-cms-el-config-bow-linked-box',
    previewComponent: 'sw-cms-el-preview-bow-linked-box',
    defaultConfig: {
        title: {
            source: 'static',
            value: 'BOW Linked Box'
        },
        content: {
            source: 'static',
            value: 'BOW Linked Box Desc'
        },
        url: {
            source: 'static',
            value: 'https://bow-agentur.de'
        },
        newTab: {
            source: 'static',
            value: false
        },
        media: {
            source: 'static',
            value: null,
            required: true,
            entity: {
                name: 'media'
            }
        }
    }
});
