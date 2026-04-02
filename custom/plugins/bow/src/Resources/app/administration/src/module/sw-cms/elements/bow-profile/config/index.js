import template from './sw-cms-el-config-bow-profile.html.twig';
import './sw-cms-el-config-bow-profile.scss';

const { Component, Mixin } = Shopware;

Component.register('sw-cms-el-config-bow-profile', {
    template,

    inject: ['repositoryFactory'],

    emits: ['element-update'],

    mixins: [
        Mixin.getByName('cms-element')
    ],

    data() {
        return {
            mediaModalIsOpen: false
        };
    },

    computed: {
        mediaRepository() {
            return this.repositoryFactory.create('media');
        },

        uploadTag() {
            return `cms-element-bow-profile-config-${this.element.id}`;
        },

        previewSource() {
            if (this.element?.data?.media?.id) {
                return this.element.data.media;
            }
            return this.element?.config?.media?.value;
        },

        socialLinks: {
            get() {
                const value = this.element?.config?.socialLinks?.value;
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
            set(value) {
                this.element.config.socialLinks.value = JSON.stringify(value);
            }
        },

        layoutTypeOptions() {
            return [
                { value: 'avatar', label: this.$tc('sw-cms.elements.bowProfile.config.layout.avatar') },
                { value: 'card', label: this.$tc('sw-cms.elements.bowProfile.config.layout.card') },
                { value: 'hero', label: this.$tc('sw-cms.elements.bowProfile.config.layout.hero') }
            ];
        },

        contentAlignmentOptions() {
            return [
                { value: 'left', label: this.$tc('sw-cms.elements.bowProfile.config.alignment.left') },
                { value: 'center', label: this.$tc('sw-cms.elements.bowProfile.config.alignment.center') },
                { value: 'right', label: this.$tc('sw-cms.elements.bowProfile.config.alignment.right') }
            ];
        },

        imagePositionOptions() {
            return [
                { value: 'top', label: this.$tc('sw-cms.elements.bowProfile.config.imagePosition.top') },
                { value: 'left', label: this.$tc('sw-cms.elements.bowProfile.config.imagePosition.left') },
                { value: 'right', label: this.$tc('sw-cms.elements.bowProfile.config.imagePosition.right') }
            ];
        },

        imageFocusPointOptions() {
            return [
                { value: 'top center', label: this.$tc('sw-cms.elements.bowProfile.config.imageFocusPoint.top') },
                { value: 'center center', label: this.$tc('sw-cms.elements.bowProfile.config.imageFocusPoint.center') },
                { value: 'bottom center', label: this.$tc('sw-cms.elements.bowProfile.config.imageFocusPoint.bottom') },
                { value: 'left center', label: this.$tc('sw-cms.elements.bowProfile.config.imageFocusPoint.left') },
                { value: 'right center', label: this.$tc('sw-cms.elements.bowProfile.config.imageFocusPoint.right') },
                { value: 'top left', label: this.$tc('sw-cms.elements.bowProfile.config.imageFocusPoint.topLeft') },
                { value: 'top right', label: this.$tc('sw-cms.elements.bowProfile.config.imageFocusPoint.topRight') },
                { value: 'bottom left', label: this.$tc('sw-cms.elements.bowProfile.config.imageFocusPoint.bottomLeft') },
                { value: 'bottom right', label: this.$tc('sw-cms.elements.bowProfile.config.imageFocusPoint.bottomRight') }
            ];
        },

        socialPlatformOptions() {
            return [
                { value: 'linkedin', label: 'LinkedIn' },
                { value: 'xing', label: 'Xing' },
                { value: 'twitter', label: 'X (Twitter)' },
                { value: 'facebook', label: 'Facebook' },
                { value: 'instagram', label: 'Instagram' },
                { value: 'youtube', label: 'YouTube' },
                { value: 'tiktok', label: 'TikTok' },
                { value: 'github', label: 'GitHub' },
                { value: 'website', label: 'Website' }
            ];
        }
    },

    created() {
        this.createdComponent();
    },

    methods: {
        createdComponent() {
            this.initElementConfig('bow-profile');
        },

        async onImageUpload({ targetId }) {
            const mediaEntity = await this.mediaRepository.get(targetId);

            this.element.config.media.value = mediaEntity.id;
            this.element.config.media.source = 'static';

            this.updateElementData(mediaEntity);

            this.$emit('element-update', this.element);
        },

        onImageRemove() {
            this.element.config.media.value = null;

            this.updateElementData();

            this.$emit('element-update', this.element);
        },

        onCloseModal() {
            this.mediaModalIsOpen = false;
        },

        onSelectionChanges(mediaEntity) {
            const media = mediaEntity[0];
            this.element.config.media.value = media.id;
            this.element.config.media.source = 'static';

            this.updateElementData(media);

            this.$emit('element-update', this.element);
        },

        updateElementData(media = null) {
            const mediaId = media === null ? null : media.id;
            if (!this.element.data) {
                this.element.data = { mediaId, media };
                return;
            }

            this.element.data.mediaId = mediaId;
            this.element.data.media = media;
        },

        onOpenMediaModal() {
            this.mediaModalIsOpen = true;
        },

        addSocialLink() {
            const links = [...this.socialLinks];
            links.push({
                platform: 'linkedin',
                url: ''
            });
            this.socialLinks = links;
        },

        removeSocialLink(index) {
            const links = [...this.socialLinks];
            links.splice(index, 1);
            this.socialLinks = links;
        },

        updateSocialLink(index, field, value) {
            const links = [...this.socialLinks];
            links[index] = { ...links[index], [field]: value };
            this.socialLinks = links;
        }
    }
});
