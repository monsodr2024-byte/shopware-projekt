import template from './sw-cms-el-bow-headline.html.twig';
import './sw-cms-el-bow-headline.scss';

const { Mixin } = Shopware;

/**
 * BOW Headline Element - Admin Preview Component
 */
Shopware.Component.register('sw-cms-el-bow-headline', {
    template,

    mixins: [
        Mixin.getByName('cms-element')
    ],

    computed: {
        badgeEnabled() {
            return this.element.config?.badgeEnabled?.value ?? false;
        },

        badgeText() {
            return this.element.config?.badgeText?.value || '';
        },

        badgeIcon() {
            return this.element.config?.badgeIcon?.value || '';
        },

        badgeStyles() {
            const config = this.element.config || {};
            const styles = {
                color: config.badgeTextColor?.value || '#ffffff',
                backgroundColor: config.badgeBackgroundColor?.value || '#0a74da',
                fontSize: config.badgeFontSize?.value || '14px',
                fontWeight: config.badgeFontWeight?.value || '600',
                textTransform: config.badgeTextTransform?.value || 'uppercase',
                letterSpacing: config.badgeLetterSpacing?.value || '1px',
                borderRadius: config.badgeBorderRadius?.value || '20px'
            };

            if (config.badgeBorderEnabled?.value) {
                styles.border = `${config.badgeBorderWidth?.value || '1px'} solid ${config.badgeBorderColor?.value || '#0a74da'}`;
            }

            return styles;
        },

        headlineText() {
            return this.element.config?.headlineText?.value || 'Ihre Überschrift';
        },

        headlineTag() {
            return this.element.config?.headlineTag?.value || 'h2';
        },

        headlineStyles() {
            const config = this.element.config || {};
            const styles = {
                fontWeight: config.headlineFontWeight?.value || '700',
                lineHeight: config.headlineLineHeight?.value || '1.2',
                letterSpacing: config.headlineLetterSpacing?.value || '0px',
                textTransform: config.headlineTextTransform?.value || 'none'
            };

            if (config.headlineFontSize?.value) {
                styles.fontSize = config.headlineFontSize?.value;
            }

            if (config.headlineColorType?.value === 'gradient') {
                const start = config.headlineGradientStart?.value || '#0a74da';
                const end = config.headlineGradientEnd?.value || '#00c4cc';
                const direction = config.headlineGradientDirection?.value || '90deg';
                styles.background = `linear-gradient(${direction}, ${start}, ${end})`;
                styles.webkitBackgroundClip = 'text';
                styles.webkitTextFillColor = 'transparent';
                styles.backgroundClip = 'text';
            } else {
                styles.color = config.headlineColor?.value || '#1a1a1a';
            }

            return styles;
        },

        sublineEnabled() {
            return this.element.config?.sublineEnabled?.value ?? false;
        },

        sublineText() {
            return this.element.config?.sublineText?.value || '';
        },

        sublineTag() {
            return this.element.config?.sublineTag?.value || 'p';
        },

        sublineStyles() {
            const config = this.element.config || {};
            const styles = {
                fontWeight: config.sublineFontWeight?.value || '400',
                lineHeight: config.sublineLineHeight?.value || '1.5'
            };

            if (config.sublineFontSize?.value) {
                styles.fontSize = config.sublineFontSize?.value;
            }

            if (config.sublineMaxWidth?.value) {
                styles.maxWidth = config.sublineMaxWidth?.value;
            }

            if (config.sublineColorType?.value === 'gradient') {
                const start = config.sublineGradientStart?.value || '#666666';
                const end = config.sublineGradientEnd?.value || '#999999';
                const direction = config.sublineGradientDirection?.value || '90deg';
                styles.background = `linear-gradient(${direction}, ${start}, ${end})`;
                styles.webkitBackgroundClip = 'text';
                styles.webkitTextFillColor = 'transparent';
                styles.backgroundClip = 'text';
            } else {
                styles.color = config.sublineColor?.value || '#666666';
            }

            return styles;
        },

        dividerEnabled() {
            return this.element.config?.dividerEnabled?.value ?? false;
        },

        dividerPosition() {
            return this.element.config?.dividerPosition?.value || 'after-headline';
        },

        dividerStyles() {
            const config = this.element.config || {};
            const styles = {
                width: config.dividerWidth?.value || '60px',
                height: config.dividerHeight?.value || '4px',
                borderRadius: config.dividerBorderRadius?.value || '2px'
            };

            if (config.dividerGradient?.value) {
                const start = config.dividerGradientStart?.value || '#0a74da';
                const end = config.dividerGradientEnd?.value || '#00c4cc';
                styles.background = `linear-gradient(90deg, ${start}, ${end})`;
            } else {
                styles.backgroundColor = config.dividerColor?.value || '#0a74da';
            }

            return styles;
        },

        alignment() {
            return this.element.config?.alignment?.value || 'center';
        },

        verticalAlignment() {
            return this.element.config?.verticalAlignment?.value || 'flex-start';
        },

        wrapperStyles() {
            const alignment = this.alignment;
            let textAlign = alignment;
            let alignItems = 'center';

            if (alignment === 'left') {
                alignItems = 'flex-start';
            } else if (alignment === 'right') {
                alignItems = 'flex-end';
            }

            return {
                textAlign,
                alignItems,
                justifyContent: this.verticalAlignment,
                height: '100%'
            };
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
