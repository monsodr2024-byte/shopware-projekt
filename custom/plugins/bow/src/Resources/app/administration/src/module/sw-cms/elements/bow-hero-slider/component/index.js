import template from './sw-cms-el-bow-hero-slider.html.twig';
import './sw-cms-el-bow-hero-slider.scss';

const { Component, Mixin } = Shopware;

Component.register('sw-cms-el-bow-hero-slider', {
    template,

    mixins: [
        Mixin.getByName('cms-element')
    ],

    computed: {
        slides() {
            const value = this.element?.config?.slides?.value;
            if (!value) return [];
            if (typeof value === 'string') {
                try {
                    return JSON.parse(value);
                } catch (e) {
                    return [];
                }
            }
            return value;
        },

        currentSlide() {
            return this.slides[0] || {};
        },

        sliderEnabled() {
            return this.element?.config?.sliderEnabled?.value && this.slides.length > 1;
        },

        containerStyles() {
            const slide = this.currentSlide;
            const styles = {
                minHeight: slide.minHeight || '500px',
                justifyContent: this.getFlexAlignment(slide.verticalAlignment),
                textAlign: slide.contentAlignment || 'center'
            };

            if (slide.backgroundType === 'color' && slide.backgroundColor) {
                styles.backgroundColor = slide.backgroundColor;
            } else if (slide.backgroundType === 'gradient' && slide.backgroundGradient) {
                styles.background = slide.backgroundGradient;
            }

            return styles;
        },

        headlineStyles() {
            return {
                color: this.element?.config?.headlineColor?.value || '#1a1a1a',
                fontSize: this.element?.config?.headlineFontSize?.value || '48px'
            };
        },

        subheadlineStyles() {
            return {
                color: this.element?.config?.subheadlineColor?.value || '#666666',
                fontSize: this.element?.config?.subheadlineFontSize?.value || '16px'
            };
        },

        descriptionStyles() {
            return {
                color: this.element?.config?.descriptionColor?.value || '#333333',
                fontSize: this.element?.config?.descriptionFontSize?.value || '18px'
            };
        }
    },

    created() {
        this.createdComponent();
    },

    methods: {
        createdComponent() {
            this.initElementConfig('bow-hero-slider');
        },

        getFlexAlignment(value) {
            const map = {
                'top': 'flex-start',
                'center': 'center',
                'bottom': 'flex-end'
            };
            return map[value] || 'center';
        }
    }
});
