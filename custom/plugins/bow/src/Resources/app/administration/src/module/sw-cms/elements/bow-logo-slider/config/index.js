import template from './sw-cms-el-config-bow-logo-slider.html.twig';
import './sw-cms-el-config-bow-logo-slider.scss';

const { Mixin } = Shopware;
const { moveItem, object: { cloneDeep } } = Shopware.Utils;
const Criteria = Shopware.Data.Criteria;

/**
 * Configuration Panel für BOW Logo Slider Element
 * Verwendet das Standard-Pattern von sw-cms-el-config-image-slider
 */
Shopware.Component.register('sw-cms-el-config-bow-logo-slider', {
    template,

    inject: ['repositoryFactory'],

    emits: ['element-update'],

    mixins: [
        Mixin.getByName('cms-element')
    ],

    data() {
        return {
            mediaModalIsOpen: false,
            initialFolderId: null,
            entity: this.element,
            mediaItems: []
        };
    },

    computed: {
        mediaRepository() {
            return this.repositoryFactory.create('media');
        },

        uploadTag() {
            return `cms-element-bow-logo-slider-${this.element.id}`;
        },

        defaultFolderName() {
            return this.cmsPageState.pageEntityName;
        },

        displayModeOptions() {
            return [
                { value: 'slider', label: this.$tc('sw-cms.elements.bowLogoSlider.config.displayMode.slider') },
                { value: 'carousel', label: this.$tc('sw-cms.elements.bowLogoSlider.config.displayMode.carousel') },
                { value: 'static', label: this.$tc('sw-cms.elements.bowLogoSlider.config.displayMode.static') }
            ];
        },

        objectFitOptions() {
            return [
                { value: 'contain', label: 'Contain' },
                { value: 'cover', label: 'Cover' },
                { value: 'scale-down', label: 'Scale Down' }
            ];
        },

        hoverEffectOptions() {
            return [
                { value: 'none', label: this.$tc('sw-cms.elements.bowLogoSlider.config.hoverEffect.none') },
                { value: 'scale', label: this.$tc('sw-cms.elements.bowLogoSlider.config.hoverEffect.scale') },
                { value: 'opacity', label: this.$tc('sw-cms.elements.bowLogoSlider.config.hoverEffect.opacity') },
                { value: 'shadow', label: this.$tc('sw-cms.elements.bowLogoSlider.config.hoverEffect.shadow') },
                { value: 'lift', label: this.$tc('sw-cms.elements.bowLogoSlider.config.hoverEffect.lift') }
            ];
        },

        logosPerRowOptions() {
            return [
                { value: 2, label: '2' },
                { value: 3, label: '3' },
                { value: 4, label: '4' },
                { value: 5, label: '5' },
                { value: 6, label: '6' },
                { value: 7, label: '7' },
                { value: 8, label: '8' }
            ];
        },

        logoHeightOptions() {
            return [
                { value: '40px', label: '40px (XS)' },
                { value: '60px', label: '60px (S)' },
                { value: '80px', label: '80px (M)' },
                { value: '100px', label: '100px (L)' },
                { value: '120px', label: '120px (XL)' },
                { value: '150px', label: '150px (XXL)' }
            ];
        },

        speedOptions() {
            return [
                { value: 2000, label: '2s (Schnell)' },
                { value: 3000, label: '3s' },
                { value: 4000, label: '4s (Standard)' },
                { value: 5000, label: '5s' },
                { value: 6000, label: '6s (Langsam)' },
                { value: 8000, label: '8s (Sehr langsam)' }
            ];
        },

        items() {
            if (this.element.config && this.element.config.sliderItems && this.element.config.sliderItems.value) {
                return this.element.config.sliderItems.value;
            }
            return [];
        },

        isSliderMode() {
            return this.element.config.displayMode?.value !== 'static';
        }
    },

    created() {
        this.createdComponent();
    },

    methods: {
        async createdComponent() {
            this.initElementConfig('bow-logo-slider');
            await this.initSliderItems();
        },

        async initSliderItems() {
            if (this.element.config.sliderItems.source !== 'default' &&
                this.element.config.sliderItems.value.length > 0) {

                const mediaIds = this.element.config.sliderItems.value
                    .map((configElement) => configElement.mediaId)
                    .filter(id => id);

                if (mediaIds.length === 0) {
                    this.mediaItems = [];
                    return;
                }

                const criteria = new Criteria(1, 100);
                criteria.setIds(mediaIds);

                const searchResult = await this.mediaRepository.search(criteria);

                this.mediaItems = mediaIds
                    .map((mediaId) => {
                        return searchResult.get(mediaId);
                    })
                    .filter((mediaItem) => mediaItem !== null);

                // Collect IDs of media that no longer exists (don't modify during iteration)
                const missingMediaIds = this.element.config.sliderItems.value
                    .filter(item => item.mediaId && searchResult.get(item.mediaId) === null)
                    .map(item => item.mediaId);

                // Remove items with missing media
                if (missingMediaIds.length > 0) {
                    this.element.config.sliderItems.value = this.element.config.sliderItems.value
                        .filter(item => !missingMediaIds.includes(item.mediaId));
                }

                this.updateMediaDataValue();
            }
        },

        async onImageUpload(mediaItem) {
            const resolvedMediaItem = await this.getMediaItem(mediaItem);

            if (!resolvedMediaItem) {
                return;
            }

            const sliderItems = this.element.config.sliderItems;
            if (sliderItems.source === 'default') {
                sliderItems.value = [];
                sliderItems.source = 'static';
            }

            // Check if mediaItem already exists in mediaItems
            const mediaItemExists = this.mediaItems.find((item) => {
                return item.id === resolvedMediaItem.id;
            });

            // Remove previous mediaItem if it already exists
            if (mediaItemExists) {
                this.mediaItems = this.mediaItems.filter((item) => {
                    return item.id !== resolvedMediaItem.id;
                });

                sliderItems.value = sliderItems.value.filter((item) => {
                    return item.mediaId !== resolvedMediaItem.id;
                });
            }

            sliderItems.value.push({
                mediaUrl: resolvedMediaItem.url,
                mediaId: resolvedMediaItem.id,
                url: null,
                newTab: true
            });

            this.mediaItems.push(resolvedMediaItem);

            this.updateMediaDataValue();
            this.emitUpdateEl();
        },

        async getMediaItem(mediaItem) {
            if (!mediaItem?.targetId) {
                return mediaItem;
            }
            return this.mediaRepository.get(mediaItem.targetId);
        },

        onItemRemove(mediaItem, index) {
            const key = mediaItem.id;
            const { value } = this.element.config.sliderItems;

            this.element.config.sliderItems.value = value.filter((item, i) => {
                return item.mediaId !== key || i !== index;
            });

            this.mediaItems = this.mediaItems.filter((item, i) => {
                return item.id !== key || i !== index;
            });

            this.updateMediaDataValue();
            this.emitUpdateEl();
        },

        onCloseMediaModal() {
            this.mediaModalIsOpen = false;
        },

        onMediaSelectionChange(mediaItems) {
            const sliderItems = this.element.config.sliderItems;
            if (sliderItems.source === 'default') {
                sliderItems.value = [];
                sliderItems.source = 'static';
            }

            mediaItems.forEach((item) => {
                this.element.config.sliderItems.value.push({
                    mediaUrl: item.url,
                    mediaId: item.id,
                    url: null,
                    newTab: true
                });
            });

            this.mediaItems.push(...mediaItems);

            this.updateMediaDataValue();
            this.emitUpdateEl();
        },

        onItemSort(dragData, dropData) {
            moveItem(this.mediaItems, dragData.position, dropData.position);
            moveItem(this.element.config.sliderItems.value, dragData.position, dropData.position);

            this.updateMediaDataValue();
            this.emitUpdateEl();
        },

        updateMediaDataValue() {
            if (this.element.config.sliderItems.value) {
                const sliderItems = cloneDeep(this.element.config.sliderItems.value);

                sliderItems.forEach((sliderItem) => {
                    this.mediaItems.forEach((mediaItem) => {
                        if (sliderItem.mediaId === mediaItem.id) {
                            sliderItem.media = mediaItem;
                        }
                    });
                });

                if (!this.element.data) {
                    this.element.data = { sliderItems };
                    return;
                }

                this.element.data.sliderItems = sliderItems;
            }
        },

        onOpenMediaModal() {
            this.mediaModalIsOpen = true;
        },

        emitUpdateEl() {
            this.$emit('element-update', this.element);
        },

        onInputChange(field, value) {
            if (this.element.config[field]) {
                this.element.config[field].value = value;
                this.emitUpdateEl();
            }
        }
    }
});
