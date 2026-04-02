import template from './sw-cms-el-config-bow-headline.html.twig';
import './sw-cms-el-config-bow-headline.scss';

const { Component, Mixin } = Shopware;

/**
 * BOW Headline Element - Configuration Component
 */
Component.register('sw-cms-el-config-bow-headline', {
    template,

    emits: ['element-update'],

    mixins: [
        Mixin.getByName('cms-element')
    ],

    computed: {
        headlineTagOptions() {
            return [
                { value: 'h1', label: 'H1' },
                { value: 'h2', label: 'H2' },
                { value: 'h3', label: 'H3' },
                { value: 'h4', label: 'H4' },
                { value: 'h5', label: 'H5' },
                { value: 'h6', label: 'H6' }
            ];
        },

        sublineTagOptions() {
            return [
                { value: 'p', label: 'Paragraph (p)' },
                { value: 'h1', label: 'H1' },
                { value: 'h2', label: 'H2' },
                { value: 'h3', label: 'H3' },
                { value: 'h4', label: 'H4' },
                { value: 'h5', label: 'H5' },
                { value: 'h6', label: 'H6' },
                { value: 'span', label: 'Span' }
            ];
        },

        colorTypeOptions() {
            return [
                { value: 'solid', label: this.$tc('sw-cms.elements.bowHeadline.config.colorType.solid') },
                { value: 'gradient', label: this.$tc('sw-cms.elements.bowHeadline.config.colorType.gradient') }
            ];
        },

        gradientDirectionOptions() {
            return [
                { value: '0deg', label: '↑ Nach oben' },
                { value: '45deg', label: '↗ Diagonal rechts oben' },
                { value: '90deg', label: '→ Nach rechts' },
                { value: '135deg', label: '↘ Diagonal rechts unten' },
                { value: '180deg', label: '↓ Nach unten' },
                { value: '225deg', label: '↙ Diagonal links unten' },
                { value: '270deg', label: '← Nach links' },
                { value: '315deg', label: '↖ Diagonal links oben' }
            ];
        },

        alignmentOptions() {
            return [
                { value: 'left', label: this.$tc('sw-cms.elements.bowHeadline.config.alignment.left') },
                { value: 'center', label: this.$tc('sw-cms.elements.bowHeadline.config.alignment.center') },
                { value: 'right', label: this.$tc('sw-cms.elements.bowHeadline.config.alignment.right') }
            ];
        },

        verticalAlignmentOptions() {
            return [
                { value: 'flex-start', label: this.$tc('sw-cms.elements.bowHeadline.config.verticalAlignment.top') },
                { value: 'center', label: this.$tc('sw-cms.elements.bowHeadline.config.verticalAlignment.center') },
                { value: 'flex-end', label: this.$tc('sw-cms.elements.bowHeadline.config.verticalAlignment.bottom') }
            ];
        },

        fontWeightOptions() {
            return [
                { value: '300', label: 'Light (300)' },
                { value: '400', label: 'Normal (400)' },
                { value: '500', label: 'Medium (500)' },
                { value: '600', label: 'Semi-Bold (600)' },
                { value: '700', label: 'Bold (700)' },
                { value: '800', label: 'Extra-Bold (800)' },
                { value: '900', label: 'Black (900)' }
            ];
        },

        textTransformOptions() {
            return [
                { value: 'none', label: 'Normal' },
                { value: 'uppercase', label: 'GROSSBUCHSTABEN' },
                { value: 'lowercase', label: 'kleinbuchstaben' },
                { value: 'capitalize', label: 'Erster Buchstabe Groß' }
            ];
        },

        dividerPositionOptions() {
            return [
                { value: 'after-badge', label: this.$tc('sw-cms.elements.bowHeadline.config.dividerPosition.afterBadge') },
                { value: 'after-headline', label: this.$tc('sw-cms.elements.bowHeadline.config.dividerPosition.afterHeadline') },
                { value: 'after-subline', label: this.$tc('sw-cms.elements.bowHeadline.config.dividerPosition.afterSubline') }
            ];
        },

        spacingOptions() {
            return [
                { value: 'small', label: 'Klein' },
                { value: 'medium', label: 'Mittel' },
                { value: 'large', label: 'Groß' }
            ];
        },

        badgePositionOptions() {
            return [
                { value: 'top', label: 'Über der Überschrift' },
                { value: 'inline-left', label: 'Links neben der Überschrift' }
            ];
        },

        dividerAlignmentOptions() {
            return [
                { value: 'left', label: 'Links' },
                { value: 'center', label: 'Mittig' },
                { value: 'right', label: 'Rechts' }
            ];
        },

        animationTypeOptions() {
            return [
                { value: 'fade-up', label: 'Fade Up' },
                { value: 'fade-in', label: 'Fade In' },
                { value: 'slide-left', label: 'Slide from Left' },
                { value: 'slide-right', label: 'Slide from Right' },
                { value: 'zoom-in', label: 'Zoom In' }
            ];
        },

        iconOptions() {
            return [
                { value: '', label: 'Kein Icon' },
                { value: 'regular-star', label: '⭐ Stern' },
                { value: 'regular-heart', label: '❤️ Herz' },
                { value: 'regular-check-circle', label: '✓ Häkchen' },
                { value: 'regular-lightbulb', label: '💡 Glühbirne' },
                { value: 'regular-rocket', label: '🚀 Rakete' },
                { value: 'regular-fire', label: '🔥 Feuer' },
                { value: 'regular-bolt', label: '⚡ Blitz' },
                { value: 'regular-gem', label: '💎 Diamant' },
                { value: 'regular-trophy', label: '🏆 Pokal' },
                { value: 'regular-crown', label: '👑 Krone' }
            ];
        },

        borderWidthOptions() {
            return [
                { value: '1px', label: '1px' },
                { value: '2px', label: '2px' },
                { value: '3px', label: '3px' }
            ];
        },

        fontSizeOptions() {
            return [
                { value: '', label: 'Standard' },
                { value: '12px', label: '12px' },
                { value: '14px', label: '14px' },
                { value: '16px', label: '16px' },
                { value: '18px', label: '18px' },
                { value: '20px', label: '20px' },
                { value: '24px', label: '24px' },
                { value: '28px', label: '28px' },
                { value: '32px', label: '32px' },
                { value: '36px', label: '36px' },
                { value: '40px', label: '40px' },
                { value: '48px', label: '48px' },
                { value: '56px', label: '56px' },
                { value: '64px', label: '64px' },
                { value: '72px', label: '72px' }
            ];
        },

        dividerWidthOptions() {
            return [
                { value: '40px', label: '40px' },
                { value: '60px', label: '60px' },
                { value: '80px', label: '80px' },
                { value: '100px', label: '100px' },
                { value: '120px', label: '120px' },
                { value: '150px', label: '150px' },
                { value: '200px', label: '200px' },
                { value: '50%', label: '50%' },
                { value: '100%', label: '100%' }
            ];
        },

        dividerHeightOptions() {
            return [
                { value: '2px', label: '2px' },
                { value: '3px', label: '3px' },
                { value: '4px', label: '4px' },
                { value: '5px', label: '5px' },
                { value: '6px', label: '6px' },
                { value: '8px', label: '8px' }
            ];
        }
    },

    watch: {
        'element.config': {
            handler() {
                this.$emit('element-update', this.element);
            },
            deep: true
        }
    },

    created() {
        this.createdComponent();
    },

    methods: {
        createdComponent() {
            this.initElementConfig('bow-headline');
        }
    }
});
