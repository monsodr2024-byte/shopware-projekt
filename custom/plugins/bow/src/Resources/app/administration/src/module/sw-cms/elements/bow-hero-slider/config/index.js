import template from './sw-cms-el-config-bow-hero-slider.html.twig';
import './sw-cms-el-config-bow-hero-slider.scss';

const { Component, Mixin } = Shopware;

Component.register('sw-cms-el-config-bow-hero-slider', {
    template,

    inject: ['repositoryFactory'],

    emits: ['element-update'],

    mixins: [
        Mixin.getByName('cms-element')
    ],

    data() {
        return {
            activeSlideIndex: 0,
            activeTab: 'content',
            mediaModalIsOpen: false,
            currentMediaTarget: null, // 'background' für Hintergrundbild
            parsedSlides: null // Cache für geparste Slides
        };
    },

    computed: {
        mediaRepository() {
            return this.repositoryFactory.create('media');
        },

        uploadTag() {
            return `cms-element-bow-hero-slider-config-${this.element.id}`;
        },

        slides: {
            get() {
                const value = this.element?.config?.slides?.value;
                if (!value) return [];
                if (typeof value === 'string') {
                    try {
                        // Parse and return - Vue reactivity will handle updates
                        return JSON.parse(value);
                    } catch (e) {
                        return [];
                    }
                }
                return Array.isArray(value) ? value : [];
            },
            set(value) {
                // Deep clone to ensure no reference issues
                const clonedValue = JSON.parse(JSON.stringify(value));
                this.element.config.slides.value = JSON.stringify(clonedValue);
                this.$emit('element-update', this.element);
            }
        },

        currentSlide: {
            get() {
                const slides = this.slides;
                return slides[this.activeSlideIndex] || {};
            },
            set(value) {
                // Get fresh copy of slides, update the specific index
                const currentValue = this.element?.config?.slides?.value;
                let slides = [];
                if (typeof currentValue === 'string') {
                    try {
                        slides = JSON.parse(currentValue);
                    } catch (e) {
                        slides = [];
                    }
                } else if (Array.isArray(currentValue)) {
                    slides = JSON.parse(JSON.stringify(currentValue));
                }

                // Update the specific slide with a deep clone
                slides[this.activeSlideIndex] = JSON.parse(JSON.stringify(value));
                this.slides = slides;
            }
        },

        backgroundPreviewSource() {
            if (this.currentSlide.backgroundMediaId) {
                return this.currentSlide.backgroundMediaId;
            }
            return null;
        },

        headlineTagOptions() {
            return [
                { value: 'h1', label: 'H1' },
                { value: 'h2', label: 'H2' },
                { value: 'h3', label: 'H3' },
                { value: 'h4', label: 'H4' },
                { value: 'p', label: 'Paragraph' },
                { value: 'span', label: 'Span' }
            ];
        },

        animationTypeOptions() {
            return [
                { value: 'typewriter', label: 'Typewriter' },
                { value: 'fade', label: 'Fade' },
                { value: 'slide', label: 'Slide' },
                { value: 'highlight', label: 'Highlight' },
                { value: 'none', label: 'Keine Animation' }
            ];
        },

        backgroundTypeOptions() {
            return [
                { value: 'color', label: 'Farbe' },
                { value: 'gradient', label: 'Gradient' },
                { value: 'image', label: 'Bild' },
                { value: 'video', label: 'Video' }
            ];
        },

        layoutOptions() {
            return [
                { value: 'centered', label: 'Zentriert' },
                { value: 'left', label: 'Links' },
                { value: 'right', label: 'Rechts' },
                { value: 'split-left', label: 'Split (Text links)' },
                { value: 'split-right', label: 'Split (Text rechts)' }
            ];
        },

        alignmentOptions() {
            return [
                { value: 'left', label: 'Links' },
                { value: 'center', label: 'Zentriert' },
                { value: 'right', label: 'Rechts' }
            ];
        },

        verticalAlignmentOptions() {
            return [
                { value: 'top', label: 'Oben' },
                { value: 'center', label: 'Mitte' },
                { value: 'bottom', label: 'Unten' }
            ];
        },

        listStyleOptions() {
            return [
                { value: 'check', label: '✓ Häkchen' },
                { value: 'bullet', label: '• Punkte' },
                { value: 'number', label: '1. Zahlen' }
            ];
        },

        buttonVariantOptions() {
            return [
                { value: 'primary', label: 'Primary' },
                { value: 'secondary', label: 'Secondary (Outline)' },
                { value: 'ghost', label: 'Ghost (Text only)' }
            ];
        },

        uspLayoutOptions() {
            return [
                { value: 'horizontal', label: 'Horizontal' },
                { value: 'vertical', label: 'Vertikal' }
            ];
        },

        transitionEffectOptions() {
            return [
                { value: 'fade', label: 'Fade' },
                { value: 'slide', label: 'Slide' },
                { value: 'zoom', label: 'Zoom' }
            ];
        },

        lucideIconOptions() {
            return [
                { value: 'check', label: 'Check ✓' },
                { value: 'check-circle', label: 'Check Circle' },
                { value: 'star', label: 'Star ★' },
                { value: 'shield-check', label: 'Shield Check' },
                { value: 'award', label: 'Award' },
                { value: 'zap', label: 'Zap ⚡' },
                { value: 'heart', label: 'Heart ♥' },
                { value: 'thumbs-up', label: 'Thumbs Up' },
                { value: 'rocket', label: 'Rocket 🚀' },
                { value: 'clock', label: 'Clock' },
                { value: 'truck', label: 'Truck' },
                { value: 'headphones', label: 'Headphones' },
                { value: 'lock', label: 'Lock' },
                { value: 'credit-card', label: 'Credit Card' },
                { value: 'gift', label: 'Gift' },
                { value: 'percent', label: 'Percent' },
                { value: 'users', label: 'Users' },
                { value: 'globe', label: 'Globe' },
                { value: 'mail', label: 'Mail' },
                { value: 'phone', label: 'Phone' }
            ];
        }
    },

    created() {
        this.createdComponent();
    },

    methods: {
        createdComponent() {
            this.initElementConfig('bow-hero-slider');
        },

        generateId() {
            return 'id-' + Math.random().toString(36).substring(2, 11);
        },

        // Slide Management - Helper to get fresh slides array
        getFreshSlides() {
            const currentValue = this.element?.config?.slides?.value;
            if (typeof currentValue === 'string') {
                try {
                    return JSON.parse(currentValue);
                } catch (e) {
                    return [];
                }
            }
            return Array.isArray(currentValue) ? JSON.parse(JSON.stringify(currentValue)) : [];
        },

        addSlide() {
            const slides = this.getFreshSlides();
            slides.push({
                id: this.generateId(),
                subheadline: '',
                headline: 'Neue Überschrift',
                headlineTag: 'h2',
                animatedWords: '',
                animationType: 'typewriter',
                animationSpeed: 100,
                description: '',
                backgroundType: 'color',
                backgroundColor: '#f8f9fa',
                backgroundGradient: '',
                backgroundMediaId: null,
                backgroundVideoUrl: '',
                overlayColor: 'rgba(0,0,0,0.3)',
                overlayEnabled: false,
                layout: 'centered',
                contentAlignment: 'center',
                verticalAlignment: 'center',
                minHeight: '500px',
                usps: [],
                listItems: [],
                listStyle: 'check',
                buttons: [],
                trustBadgeEnabled: false,
                trustRating: '4.9',
                trustCount: '200+',
                trustText: 'Bewertungen'
            });
            this.slides = slides;
            this.activeSlideIndex = slides.length - 1;
        },

        removeSlide(index) {
            if (this.slides.length <= 1) return;
            const slides = this.getFreshSlides();
            slides.splice(index, 1);
            this.slides = slides;
            if (this.activeSlideIndex >= slides.length) {
                this.activeSlideIndex = slides.length - 1;
            }
        },

        duplicateSlide(index) {
            const slides = this.getFreshSlides();
            // Deep clone the slide to duplicate
            const original = slides[index];
            const copy = JSON.parse(JSON.stringify(original));
            copy.id = this.generateId();
            // Also regenerate IDs for nested arrays
            if (copy.usps && Array.isArray(copy.usps)) {
                copy.usps = copy.usps.map(usp => ({ ...usp, id: this.generateId() }));
            }
            if (copy.buttons && Array.isArray(copy.buttons)) {
                copy.buttons = copy.buttons.map(btn => ({ ...btn, id: this.generateId() }));
            }
            if (copy.listItems && Array.isArray(copy.listItems)) {
                copy.listItems = copy.listItems.map(item => ({ ...item, id: this.generateId() }));
            }
            slides.splice(index + 1, 0, copy);
            this.slides = slides;
            this.activeSlideIndex = index + 1;
        },

        selectSlide(index) {
            this.activeSlideIndex = index;
        },

        moveSlide(fromIndex, direction) {
            const toIndex = fromIndex + direction;
            if (toIndex < 0 || toIndex >= this.slides.length) return;
            const slides = this.getFreshSlides();
            const temp = slides[fromIndex];
            slides[fromIndex] = slides[toIndex];
            slides[toIndex] = temp;
            this.slides = slides;
            this.activeSlideIndex = toIndex;
        },

        // Update current slide property
        updateSlideProperty(property, value) {
            const slides = this.getFreshSlides();
            if (!slides[this.activeSlideIndex]) return;
            slides[this.activeSlideIndex][property] = value;
            this.slides = slides;
        },

        // USP Management
        addUsp() {
            const slides = this.getFreshSlides();
            if (!slides[this.activeSlideIndex]) return;
            if (!slides[this.activeSlideIndex].usps) {
                slides[this.activeSlideIndex].usps = [];
            }
            slides[this.activeSlideIndex].usps.push({
                id: this.generateId(),
                icon: 'check',
                text: 'Neuer USP'
            });
            this.slides = slides;
        },

        removeUsp(index) {
            const slides = this.getFreshSlides();
            if (!slides[this.activeSlideIndex]?.usps) return;
            slides[this.activeSlideIndex].usps.splice(index, 1);
            this.slides = slides;
        },

        updateUsp(index, field, value) {
            const slides = this.getFreshSlides();
            if (!slides[this.activeSlideIndex]?.usps?.[index]) return;
            slides[this.activeSlideIndex].usps[index][field] = value;
            this.slides = slides;
        },

        // List Management
        addListItem() {
            const slides = this.getFreshSlides();
            if (!slides[this.activeSlideIndex]) return;
            if (!slides[this.activeSlideIndex].listItems) {
                slides[this.activeSlideIndex].listItems = [];
            }
            slides[this.activeSlideIndex].listItems.push({
                id: this.generateId(),
                text: 'Neuer Listenpunkt'
            });
            this.slides = slides;
        },

        removeListItem(index) {
            const slides = this.getFreshSlides();
            if (!slides[this.activeSlideIndex]?.listItems) return;
            slides[this.activeSlideIndex].listItems.splice(index, 1);
            this.slides = slides;
        },

        updateListItem(index, value) {
            const slides = this.getFreshSlides();
            if (!slides[this.activeSlideIndex]?.listItems?.[index]) return;
            slides[this.activeSlideIndex].listItems[index].text = value;
            this.slides = slides;
        },

        // Button Management
        addButton() {
            const slides = this.getFreshSlides();
            if (!slides[this.activeSlideIndex]) return;
            if (!slides[this.activeSlideIndex].buttons) {
                slides[this.activeSlideIndex].buttons = [];
            }
            slides[this.activeSlideIndex].buttons.push({
                id: this.generateId(),
                text: 'Button',
                url: '',
                variant: 'primary',
                newTab: false
            });
            this.slides = slides;
        },

        removeButton(index) {
            const slides = this.getFreshSlides();
            if (!slides[this.activeSlideIndex]?.buttons) return;
            slides[this.activeSlideIndex].buttons.splice(index, 1);
            this.slides = slides;
        },

        updateButton(index, field, value) {
            const slides = this.getFreshSlides();
            if (!slides[this.activeSlideIndex]?.buttons?.[index]) return;
            slides[this.activeSlideIndex].buttons[index][field] = value;
            this.slides = slides;
        },

        // Media Handling
        onOpenMediaModal(target = 'background') {
            this.currentMediaTarget = target;
            this.mediaModalIsOpen = true;
        },

        onCloseModal() {
            this.mediaModalIsOpen = false;
            this.currentMediaTarget = null;
        },

        async onImageUpload({ targetId }) {
            const media = await this.mediaRepository.get(targetId);
            this.updateSlideProperty('backgroundMediaId', media.id);
            this.updateSlideProperty('backgroundMedia', media);
        },

        onImageRemove() {
            this.updateSlideProperty('backgroundMediaId', null);
            this.updateSlideProperty('backgroundMedia', null);
        },

        onSelectionChanges(mediaEntity) {
            const media = mediaEntity[0];
            if (media) {
                this.updateSlideProperty('backgroundMediaId', media.id);
                this.updateSlideProperty('backgroundMedia', media);
            }
            this.onCloseModal();
        }
    }
});
