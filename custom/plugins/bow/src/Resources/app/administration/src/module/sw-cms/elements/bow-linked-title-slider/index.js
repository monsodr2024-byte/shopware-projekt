import './component';
import './config';
import './preview';

Shopware.Service('cmsService').registerCmsElement({
    name: 'bow-linked-title-slider',
    label: 'sw-cms.elements.imageSlider.label',
    component: 'sw-cms-el-bow-linked-title-slider',
    configComponent: 'sw-cms-el-config-bow-linked-title-slider',
    previewComponent: 'sw-cms-el-preview-bow-linked-title-slider',
    defaultConfig: {
        sliderItems: {
            source: 'static',
            value: [],
            required: true,
            entity: {
                name: 'media'
            }
        },
    },
    enrich: function enrich(elem, data) {
        if (Object.keys(data).length < 1) {
            return;
        }

        Object.keys(elem.config).forEach(configKey => {
            const entity = elem.config[configKey].entity;

            if (!entity) {
                return;
            }

            const entityKey = entity.name;
            if (!data[`entity-${entityKey}`]) {
                return;
            }

            elem.data[configKey] = [];
            elem.config[configKey].value.forEach(sliderItem => {
                if (!sliderItem.content) {
                    sliderItem.content = { value: '' }
                }
                elem.data[configKey].push({
                    newTab: sliderItem.newTab,
                    url: sliderItem.url,
                    content: sliderItem.content.value,
                    media: data[`entity-${entityKey}`].get(sliderItem.mediaId)
                });
            });
        });
    }
});
