import './component';
import './preview';

Shopware.Service('cmsService').registerCmsBlock({
    name: 'three-card',
    label: '3 Card Block',
    category: 'text',
    component: 'sw-cms-block-three-card',
    previewComponent: 'sw-cms-preview-three-card',
    defaultConfig: {
        marginBottom: '20px',
        marginTop: '20px',
        marginLeft: '20px',
        marginRight: '20px',
        sizingMode: 'boxed'
    },
    slots: {
    left: {
        type: 'card',
        default: {
            config: {
                image: { source: 'static', value: '' },
                category: { source: 'static', value: 'Category' },
                title: { source: 'static', value: 'Title' },
                date: { source: 'static', value: 'Date' },
                location: { source: 'static', value: 'Location' },
                duration: { source: 'static', value: 'Duration' },
                price: { source: 'static', value: '0' }
            }
        }
    },
    center: {
        type: 'card',
        default: {
            config: {
                image: { source: 'static', value: '' },
                category: { source: 'static', value: 'Category' },
                title: { source: 'static', value: 'Title' },
                date: { source: 'static', value: 'Date' },
                location: { source: 'static', value: 'Location' },
                duration: { source: 'static', value: 'Duration' },
                price: { source: 'static', value: '0' }
            }
        }
    },
    right: {
        type: 'card',
        default: {
            config: {
                image: { source: 'static', value: '' },
                category: { source: 'static', value: 'Category' },
                title: { source: 'static', value: 'Title' },
                date: { source: 'static', value: 'Date' },
                location: { source: 'static', value: 'Location' },
                duration: { source: 'static', value: 'Duration' },
                price: { source: 'static', value: '0' }
            }
        }
    }
}
});