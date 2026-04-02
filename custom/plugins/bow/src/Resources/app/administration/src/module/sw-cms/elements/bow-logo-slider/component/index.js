import template from './sw-cms-el-bow-logo-slider.html.twig';
import './sw-cms-el-bow-logo-slider.scss';

const { Component, Mixin } = Shopware;

/**
 * CMS Element Component für BOW Logo Slider
 * Zeigt die Vorschau im Erlebniswelten-Editor
 */
Component.register('sw-cms-el-bow-logo-slider', {
    template,

    mixins: [
        Mixin.getByName('cms-element')
    ],

    computed: {
        sliderItems() {
            const config = this.element.config;
            if (!config.sliderItems || !config.sliderItems.value || config.sliderItems.value.length === 0) {
                return [];
            }

            // Wenn data vorhanden (resolved media), nutze das
            if (this.element.data && this.element.data.sliderItems) {
                // Filter out null/undefined items
                return this.element.data.sliderItems.filter(item => item !== null && item !== undefined);
            }

            // Filter out items without mediaId or mediaUrl
            return config.sliderItems.value.filter(item => item && (item.mediaId || item.mediaUrl || item.url));
        },

        containerStyle() {
            const config = this.element.config;
            return {
                backgroundColor: config.backgroundColor?.value || 'transparent',
                padding: config.padding?.value || '20px 0',
                borderRadius: config.borderRadius?.value || '0px',
                gap: config.logoGap?.value || '32px'
            };
        },

        logoStyle() {
            const config = this.element.config;
            return {
                height: config.logoHeight?.value || '80px',
                maxWidth: config.logoMaxWidth?.value || '180px',
                objectFit: config.objectFit?.value || 'contain',
                filter: config.grayscale?.value ? 'grayscale(1)' : 'none',
                transition: `all ${config.transitionDuration?.value || '500ms'} ease`
            };
        },

        gridStyle() {
            const config = this.element.config;
            const perRow = config.logosPerRow?.value || 5;
            return {
                display: 'grid',
                gridTemplateColumns: `repeat(${perRow}, 1fr)`,
                gap: config.logoGap?.value || '32px',
                alignItems: 'center',
                justifyItems: 'center'
            };
        },

        displayMode() {
            return this.element.config.displayMode?.value || 'slider';
        },

        showNavigation() {
            return this.element.config.showNavigation?.value !== false && this.displayMode !== 'static';
        }
    },

    watch: {
        element: {
            handler() {
                this.initElementConfig('bow-logo-slider');
            },
            deep: true
        }
    },

    created() {
        this.initElementConfig('bow-logo-slider');
    }
});
