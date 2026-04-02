import template from './sw-cms-el-bow-profile.html.twig';
import './sw-cms-el-bow-profile.scss';

const { Component, Mixin } = Shopware;

Component.register('sw-cms-el-bow-profile', {
    template,

    mixins: [
        Mixin.getByName('cms-element')
    ],

    computed: {
        personName() {
            return this.element?.config?.personName?.value || 'Name';
        },

        personDescription() {
            return this.element?.config?.personDescription?.value || 'Position';
        },

        personBio() {
            return this.element?.config?.personBio?.value || '';
        },

        layoutType() {
            return this.element?.config?.layoutType?.value || 'card';
        },

        mediaUrl() {
            const media = this.element?.data?.media;
            if (media?.url) {
                return media.url;
            }
            return null;
        },

        containerStyles() {
            const config = this.element?.config || {};
            return {
                backgroundColor: config.containerBackgroundColor?.value || '#ffffff',
                padding: config.containerPadding?.value || '32px',
                borderRadius: config.containerBorderRadius?.value || '16px',
                borderWidth: config.containerBorderWidth?.value || '0',
                borderStyle: 'solid',
                borderColor: config.containerBorderColor?.value || '#e5e7eb',
                boxShadow: config.containerShadow?.value || '0 4px 20px rgba(0, 0, 0, 0.08)'
            };
        },

        avatarStyles() {
            const config = this.element?.config || {};
            return {
                width: config.avatarSize?.value || '120px',
                height: config.avatarSize?.value || '120px',
                borderWidth: config.avatarBorderWidth?.value || '4px',
                borderColor: config.avatarBorderColor?.value || '#0a74da'
            };
        },

        imageFocusPoint() {
            return this.element?.config?.imageFocusPoint?.value || 'top center';
        },

        heroStyles() {
            const config = this.element?.config || {};
            return {
                height: config.heroHeight?.value || '400px',
                backgroundPosition: config.heroImagePosition?.value || 'center center'
            };
        },

        overlayStyles() {
            const config = this.element?.config || {};
            if (!config.overlayEnabled?.value) {
                return { display: 'none' };
            }
            const gradient = config.overlayGradient?.value;
            if (gradient) {
                return { background: gradient };
            }
            return { backgroundColor: config.overlayColor?.value || 'rgba(0, 0, 0, 0.5)' };
        }
    }
});
