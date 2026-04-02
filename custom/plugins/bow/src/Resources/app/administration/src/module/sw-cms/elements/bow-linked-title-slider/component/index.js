import template from './el-bow-linked-title-slider.html.twig';
import './el-bow-linked-title-slider.scss';

const { Component, Mixin, Filter } = Shopware;

Component.register('sw-cms-el-bow-linked-title-slider', {
    template,

    mixins: [
        Mixin.getByName('cms-element')
    ],

    props: {
        activeMedia: {
            type: [Object, null],
            required: false,
            default: null
        }
    },

    data() {
        return {
            sliderPos: 0,
            imgPath: '/administration/static/img/cms/preview_mountain_large.jpg',
            imgSrc: '',
            url: '',
            newTab: false,
            content: ''
        };
    },

    computed: {
        uploadTag() {
            return `cms-element-media-config-${this.element.id}`;
        },

        sliderItems() {
            if (this.element.data && this.element.data.sliderItems && this.element.data.sliderItems.length > 0) {
                return this.element.data.sliderItems;
            }

            return [];
        },

        assetFilter() {
            return Filter.getByName('asset');
        }
    },

    watch: {
        'element.data.sliderItems': {
            handler() {
                if (this.sliderItems.length > 0) {
                    const item = this.sliderItems[0];
                    this.imgSrc = item.media.url;
                    this.content = item.content;
                    this.url = item.url;
                    this.newTab = item.newTab;
                    this.$emit('active-image-change', item.media);
                } else {
                    this.imgSrc = this.assetFilter(this.imgPath);
                }
            },
            deep: true
        },

        activeMedia() {
            this.sliderPos = this.activeMedia.sliderIndex;
            this.imgSrc = this.activeMedia.url;
            this.content = this.activeMedia.content;
            this.newTab = this.activeMedia.newTab;
            this.url = this.activeMedia.url;
        }
    },

    created() {
        this.createdComponent();
    },

    methods: {
        createdComponent() {
            this.initElementConfig('bow-linked-title-slider');
            this.initElementData('bow-linked-title-slider');

            if (this.element.data && this.element.data.sliderItems && this.element.data.sliderItems.length > 0) {
                const item = this.sliderItems[0];
                this.imgSrc = item.media.url;
                this.content = item.content;
                this.newTab = item.newTab;
                this.url = item.url;
                this.$emit('active-image-change', this.sliderItems[this.sliderPos].media);
            } else {
                this.imgSrc = this.assetFilter(this.imgPath);
            }
        },

        setSliderArrowItem(direction = 1) {
            if (this.sliderItems.length < 2) {
                return;
            }

            this.sliderPos += direction;

            if (this.sliderPos < 0) {
                this.sliderPos = this.sliderItems.length - 1;
            }

            if (this.sliderPos > this.sliderItems.length - 1) {
                this.sliderPos = 0;
            }

            const item = this.sliderItems[this.sliderPos];

            this.imgSrc = item.media.url;
            this.content = item.content;
            this.newTab = item.newTab;
            this.url = item.url;
            this.$emit('active-image-change', item.media, this.sliderPos);
        }
    }
});
