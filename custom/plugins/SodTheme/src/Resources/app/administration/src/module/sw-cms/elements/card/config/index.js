import template from './sw-cms-el-config-card.html.twig';

const { Component, Mixin } = Shopware;

Component.register('sw-cms-el-config-card', {
    template,

    mixins: [
        Mixin.getByName('cms-element')
    ],

    inject: ['repositoryFactory'],

    data() {
        return {
            mediaModalIsOpen: false
        };
    },

    computed: {
        elementConfig() {
            return this.element.config;
        },

        previewSource() {
    if (this.element.data && this.element.data.image) {
        return this.element.data.image.url;
    }

    if (this.element.config.image.value) {
        return this.element.config.image.value;
    }

    return null;
}
    },
    methods: {
    async onImageUpload({ targetId }) {
        this.element.config.image.value = targetId;

        const mediaRepository = this.repositoryFactory.create('media');
        const media = await mediaRepository.get(targetId, Shopware.Context.api);

        this.element.data = {
            ...this.element.data,
            image: media
        };
    },

    onImageRemove() {
        this.element.config.image.value = null;
        this.element.data.image = null;
    },

    onSelectionChange(mediaEntity) {
        const media = mediaEntity[0];

        this.element.config.image.value = media.id;

        this.element.data = {
            ...this.element.data,
            image: media
        };
    },

    onCloseModal() {
        this.mediaModalIsOpen = false;
    }
}
    
});