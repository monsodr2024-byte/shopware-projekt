import template from './el-config-bow-service-card.html.twig';
import './el-config-bow-service-card.scss';

const { Component, Mixin } = Shopware;

/**
 * Configuration Panel für BOW Service Card Element
 */
Component.register('sw-cms-el-config-bow-service-card', {
    template,

    mixins: [
        Mixin.getByName('cms-element')
    ],

    inject: ['repositoryFactory'],

    data() {
        return {
            mediaModalIsOpen: false,
            cardImageMediaModalIsOpen: false,
            initialFolderId: null,
            categorySearchTerm: '',
            categoryResults: []
        };
    },

    computed: {
        mediaRepository() {
            return this.repositoryFactory.create('media');
        },

        categoryRepository() {
            return this.repositoryFactory.create('category');
        },

        uploadTag() {
            return `cms-element-bow-service-card-${this.element.id}`;
        },

        cardImageUploadTag() {
            return `cms-element-bow-service-card-image-${this.element.id}`;
        },

        iconPositionOptions() {
            return [
                { value: 'top-left', label: this.$tc('sw-cms.elements.bowServiceCard.config.iconPosition.topLeft') },
                { value: 'top-right', label: this.$tc('sw-cms.elements.bowServiceCard.config.iconPosition.topRight') },
                { value: 'inline', label: this.$tc('sw-cms.elements.bowServiceCard.config.iconPosition.inline') },
                { value: 'none', label: this.$tc('sw-cms.elements.bowServiceCard.config.iconPosition.none') }
            ];
        },

        iconTypeOptions() {
            return [
                { value: 'emoji', label: this.$tc('sw-cms.elements.bowServiceCard.config.iconType.emoji') },
                { value: 'lucide', label: this.$tc('sw-cms.elements.bowServiceCard.config.iconType.lucide') },
                { value: 'image', label: this.$tc('sw-cms.elements.bowServiceCard.config.iconType.image') },
                { value: 'none', label: this.$tc('sw-cms.elements.bowServiceCard.config.iconType.none') }
            ];
        },

        linkStyleOptions() {
            return [
                { value: 'link', label: this.$tc('sw-cms.elements.bowServiceCard.config.linkStyle.link') },
                { value: 'button', label: this.$tc('sw-cms.elements.bowServiceCard.config.linkStyle.button') }
            ];
        },

        currentLinkStyle() {
            return this.element.config.linkStyle?.value || 'link';
        },

        cardHeightOptions() {
            return [
                { value: 'auto', label: 'Auto' },
                { value: '200px', label: '200px' },
                { value: '250px', label: '250px' },
                { value: '280px', label: '280px' },
                { value: '320px', label: '320px' },
                { value: '350px', label: '350px' }
            ];
        },

        cardImageSourceOptions() {
            return [
                { value: 'none', label: this.$tc('sw-cms.elements.bowServiceCard.config.cardImageSource.none') },
                { value: 'category', label: this.$tc('sw-cms.elements.bowServiceCard.config.cardImageSource.category') },
                { value: 'custom', label: this.$tc('sw-cms.elements.bowServiceCard.config.cardImageSource.custom') }
            ];
        },

        cardImagePositionOptions() {
            return [
                { value: 'above-title', label: this.$tc('sw-cms.elements.bowServiceCard.config.cardImagePosition.aboveTitle') },
                { value: 'between-title-text', label: this.$tc('sw-cms.elements.bowServiceCard.config.cardImagePosition.betweenTitleText') },
                { value: 'below-text', label: this.$tc('sw-cms.elements.bowServiceCard.config.cardImagePosition.belowText') }
            ];
        },

        cardImageObjectFitOptions() {
            return [
                { value: 'cover', label: this.$tc('sw-cms.elements.bowServiceCard.config.cardImageObjectFit.cover') },
                { value: 'contain', label: this.$tc('sw-cms.elements.bowServiceCard.config.cardImageObjectFit.contain') },
                { value: 'fill', label: this.$tc('sw-cms.elements.bowServiceCard.config.cardImageObjectFit.fill') }
            ];
        },

        currentCardImageSource() {
            return this.element.config.cardImageSource?.value || 'none';
        },

        currentCardImagePosition() {
            return this.element.config.cardImagePosition?.value || 'above-title';
        },

        cardImagePreviewSource() {
            if (this.element.data?.cardImageMedia?.id) {
                return this.element.data.cardImageMedia;
            }
            return this.element.config.cardImageMedia?.value || null;
        },

        categoryCriteria() {
            const criteria = new Shopware.Data.Criteria();
            criteria.addAssociation('media');
            criteria.setLimit(25);
            return criteria;
        },

        previewSource() {
            if (this.element.data && this.element.data.iconMedia && this.element.data.iconMedia.id) {
                return this.element.data.iconMedia;
            }
            return this.element.config.iconMedia.value;
        }
    },

    created() {
        this.createdComponent();
    },

    methods: {
        createdComponent() {
            this.initElementConfig('bow-service-card');
        },

        async onImageUpload({ targetId }) {
            const mediaEntity = await this.mediaRepository.get(targetId, Shopware.Context.api);
            this.element.config.iconMedia.value = mediaEntity.id;
            this.updateElementData(mediaEntity);
            this.$emit('element-update', this.element);
        },

        onImageRemove() {
            this.element.config.iconMedia.value = null;
            this.updateElementData();
            this.$emit('element-update', this.element);
        },

        onCloseModal() {
            this.mediaModalIsOpen = false;
        },

        onSelectionChanges(mediaEntity) {
            const media = mediaEntity[0];
            this.element.config.iconMedia.value = media.id;
            this.updateElementData(media);
            this.$emit('element-update', this.element);
        },

        updateElementData(media = null) {
            // Vue 3: Direct assignment instead of $set
            if (!this.element.data) {
                this.element.data = {};
            }
            this.element.data.iconMediaId = media === null ? null : media.id;
            this.element.data.iconMedia = media;
        },

        onOpenMediaModal() {
            this.mediaModalIsOpen = true;
        },

        // === Card Image Methoden ===
        async onCardImageUpload({ targetId }) {
            const mediaEntity = await this.mediaRepository.get(targetId, Shopware.Context.api);
            if (!this.element.config.cardImageMedia) {
                this.element.config.cardImageMedia = { source: 'static', value: null, entity: { name: 'media' } };
            }
            this.element.config.cardImageMedia.value = mediaEntity.id;
            if (!this.element.data) this.element.data = {};
            this.element.data.cardImageMedia = mediaEntity;
            this.$emit('element-update', this.element);
        },

        onCardImageRemove() {
            if (!this.element.config.cardImageMedia) {
                this.element.config.cardImageMedia = { source: 'static', value: null, entity: { name: 'media' } };
            }
            this.element.config.cardImageMedia.value = null;
            if (!this.element.data) this.element.data = {};
            this.element.data.cardImageMedia = null;
            this.$emit('element-update', this.element);
        },

        onOpenCardImageMediaModal() {
            this.cardImageMediaModalIsOpen = true;
        },

        onCloseCardImageMediaModal() {
            this.cardImageMediaModalIsOpen = false;
        },

        onCardImageMediaSelectionChange(mediaEntity) {
            const media = mediaEntity[0];
            if (!this.element.config.cardImageMedia) {
                this.element.config.cardImageMedia = { source: 'static', value: null, entity: { name: 'media' } };
            }
            this.element.config.cardImageMedia.value = media.id;
            if (!this.element.data) this.element.data = {};
            this.element.data.cardImageMedia = media;
            this.cardImageMediaModalIsOpen = false;
            this.$emit('element-update', this.element);
        },

        async onCategoryChange(categoryId) {
            if (!this.element.config.cardImageCategory) {
                this.element.config.cardImageCategory = { source: 'static', value: null };
            }
            this.element.config.cardImageCategory.value = categoryId;

            // Lade Kategorie-Entity um das Bild zu bekommen
            if (categoryId) {
                const criteria = new Shopware.Data.Criteria();
                criteria.addAssociation('media');
                const category = await this.categoryRepository.get(categoryId, Shopware.Context.api, criteria);
                if (!this.element.data) this.element.data = {};
                this.element.data.cardImageCategory = category;
            } else {
                if (this.element.data) {
                    this.element.data.cardImageCategory = null;
                }
            }
            this.$emit('element-update', this.element);
        },

        onInputChange(field, value) {
            // Ensure config field exists (for fields added after element creation)
            if (!this.element.config[field]) {
                this.element.config[field] = { source: 'static', value: null };
            }
            if (this.element.config[field].value !== value) {
                this.element.config[field].value = value;
                this.$emit('element-update', this.element);
            }
        },

        onLinkStyleChange(value) {
            if (!this.element.config.linkStyle) {
                this.element.config.linkStyle = { source: 'static', value: 'link' };
            }
            this.element.config.linkStyle.value = value;
            this.$emit('element-update', this.element);
        }
    }
});
