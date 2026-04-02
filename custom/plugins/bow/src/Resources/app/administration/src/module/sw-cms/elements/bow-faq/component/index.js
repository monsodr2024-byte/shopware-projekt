import template from './sw-cms-el-bow-faq.html.twig';
import './sw-cms-el-bow-faq.scss';

const { Component, Mixin } = Shopware;

/**
 * BOW FAQ Element - Admin Component
 */
Component.register('sw-cms-el-bow-faq', {
    template,

    mixins: [
        Mixin.getByName('cms-element')
    ],

    computed: {
        faqItems() {
            try {
                const items = this.element.config.faqItems.value;
                return typeof items === 'string' ? JSON.parse(items) : items;
            } catch (e) {
                return [];
            }
        },

        styles() {
            return {
                '--bow-faq-container-bg': this.element.config.containerBackgroundColor.value || 'transparent',
                '--bow-faq-container-padding': this.element.config.containerPadding.value || '0',
                '--bow-faq-container-radius': this.element.config.containerBorderRadius.value || '0',
                '--bow-faq-item-spacing': this.element.config.itemSpacing.value || '12px',
                '--bow-faq-item-bg': this.element.config.itemBackgroundColor.value || '#ffffff',
                '--bow-faq-item-border': this.element.config.itemBorderColor.value || '#e5e7eb',
                '--bow-faq-item-border-width': this.element.config.itemBorderWidth.value || '1px',
                '--bow-faq-item-radius': this.element.config.itemBorderRadius.value || '12px',
                '--bow-faq-question-color': this.element.config.questionColor.value || '#1a1a1a',
                '--bow-faq-question-size': this.element.config.questionFontSize.value || '1.1rem',
                '--bow-faq-question-weight': this.element.config.questionFontWeight.value || '600',
                '--bow-faq-answer-color': this.element.config.answerColor.value || '#4b5563',
                '--bow-faq-answer-size': this.element.config.answerFontSize.value || '1rem'
            };
        }
    },

    created() {
        this.createdComponent();
    },

    methods: {
        createdComponent() {
            this.initElementConfig('bow-faq');
        }
    }
});
