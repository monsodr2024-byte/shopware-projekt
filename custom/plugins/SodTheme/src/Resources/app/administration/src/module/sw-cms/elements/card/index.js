import './component';
import './config';

Shopware.Service('cmsService').registerCmsElement({
    name: 'card',
    label: 'Custom Card',
    component: 'sw-cms-el-card',
    configComponent: 'sw-cms-el-config-card',
    previewComponent: 'sw-cms-el-preview-card',
    defaultConfig: {
        image: {
            source: 'static',
            value: ''
        },
        category: {
            source: 'static',
            value: 'Category'
        },
        title: {
            source: 'static',
            value: 'Title'
        },
        date: {
            source: 'static',
            value: 'Date'
        },
        location: {
            source: 'static',
            value: 'Location'
        },
        duration: {
            source: 'static',
            value: 'Duration'
        },
        price: {
            source: 'static',
            value: '0'
        }
    }
});