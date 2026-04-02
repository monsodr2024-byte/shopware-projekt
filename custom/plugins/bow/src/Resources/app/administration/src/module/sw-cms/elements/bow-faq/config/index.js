import template from './sw-cms-el-config-bow-faq.html.twig';
import './sw-cms-el-config-bow-faq.scss';

const { Component, Mixin } = Shopware;

/**
 * BOW FAQ Element - Config Component
 */
Component.register('sw-cms-el-config-bow-faq', {
    template,

    mixins: [
        Mixin.getByName('cms-element')
    ],

    data() {
        return {
            activeTab: 'content',
            editingIndex: null,
            editQuestion: '',
            editAnswer: ''
        };
    },

    computed: {
        faqItems: {
            get() {
                try {
                    const items = this.element.config.faqItems.value;
                    return typeof items === 'string' ? JSON.parse(items) : items;
                } catch (e) {
                    return [];
                }
            },
            set(value) {
                this.element.config.faqItems.value = JSON.stringify(value);
                this.$emit('element-update', this.element);
            }
        },

        iconTypeOptions() {
            return [
                { value: 'chevron', label: 'Chevron (Pfeil)' },
                { value: 'plus', label: 'Plus/Minus' },
                { value: 'arrow', label: 'Pfeil' },
                { value: 'none', label: 'Kein Icon' }
            ];
        },

        iconPositionOptions() {
            return [
                { value: 'left', label: 'Links' },
                { value: 'right', label: 'Rechts' }
            ];
        },

        fontWeightOptions() {
            return [
                { value: '400', label: 'Normal (400)' },
                { value: '500', label: 'Medium (500)' },
                { value: '600', label: 'Semi-Bold (600)' },
                { value: '700', label: 'Bold (700)' }
            ];
        }
    },

    created() {
        this.createdComponent();
    },

    methods: {
        createdComponent() {
            this.initElementConfig('bow-faq');
        },

        addFaqItem() {
            const items = [...this.faqItems];
            items.push({
                question: 'Neue Frage',
                answer: 'Antwort hier eingeben...'
            });
            this.faqItems = items;
        },

        removeFaqItem(index) {
            const items = [...this.faqItems];
            items.splice(index, 1);
            this.faqItems = items;

            if (this.editingIndex === index) {
                this.editingIndex = null;
            }
        },

        startEditing(index) {
            this.editingIndex = index;
            this.editQuestion = this.faqItems[index].question;
            this.editAnswer = this.faqItems[index].answer;
        },

        saveEditing() {
            if (this.editingIndex !== null) {
                const items = [...this.faqItems];
                items[this.editingIndex] = {
                    question: this.editQuestion,
                    answer: this.editAnswer
                };
                this.faqItems = items;
                this.editingIndex = null;
            }
        },

        cancelEditing() {
            this.editingIndex = null;
            this.editQuestion = '';
            this.editAnswer = '';
        },

        moveItem(index, direction) {
            const items = [...this.faqItems];
            const newIndex = index + direction;

            if (newIndex >= 0 && newIndex < items.length) {
                [items[index], items[newIndex]] = [items[newIndex], items[index]];
                this.faqItems = items;
            }
        },

        updateItemQuestion(index, value) {
            const items = [...this.faqItems];
            items[index] = { ...items[index], question: value };
            this.faqItems = items;
        },

        updateItemAnswer(index, value) {
            const items = [...this.faqItems];
            items[index] = { ...items[index], answer: value };
            this.faqItems = items;
        },

        onBlur() {
            this.$emit('element-update', this.element);
        }
    }
});
