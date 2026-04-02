import './component';
import './config';
import './preview';

const { Application } = Shopware;

Application.getContainer('service').cmsService.registerCmsElement({
    name: 'bow-hero-slider',
    label: 'sw-cms.elements.bowHeroSlider.label',
    component: 'sw-cms-el-bow-hero-slider',
    configComponent: 'sw-cms-el-config-bow-hero-slider',
    previewComponent: 'sw-cms-el-preview-bow-hero-slider',
    defaultConfig: {
        // Slides als JSON Array
        slides: {
            source: 'static',
            value: JSON.stringify([
                {
                    id: 'slide-1',
                    // Headlines
                    subheadline: '',
                    headline: 'Ihre Überschrift',
                    headlineTag: 'h1',
                    animatedWords: '',
                    animationType: 'typewriter',
                    animationSpeed: 100,
                    description: '',
                    // Background
                    backgroundType: 'color',
                    backgroundColor: '#f8f9fa',
                    backgroundGradient: '',
                    backgroundMediaId: null,
                    backgroundVideoUrl: '',
                    overlayColor: 'rgba(0,0,0,0.3)',
                    overlayEnabled: false,
                    // Layout
                    layout: 'centered',
                    contentAlignment: 'center',
                    verticalAlignment: 'center',
                    minHeight: '500px',
                    // USPs
                    usps: [],
                    // List
                    listItems: [],
                    listStyle: 'check',
                    // Buttons
                    buttons: [],
                    // Trust Elements
                    trustBadgeEnabled: false,
                    trustRating: '4.9',
                    trustCount: '200+',
                    trustText: 'Bewertungen'
                }
            ])
        },
        // Slider Settings
        sliderEnabled: {
            source: 'static',
            value: true
        },
        autoplay: {
            source: 'static',
            value: false
        },
        autoplaySpeed: {
            source: 'static',
            value: 5000
        },
        showNavigation: {
            source: 'static',
            value: true
        },
        showPagination: {
            source: 'static',
            value: true
        },
        loop: {
            source: 'static',
            value: true
        },
        transitionEffect: {
            source: 'static',
            value: 'fade'
        },
        transitionSpeed: {
            source: 'static',
            value: 500
        },
        // Global Typography
        headlineColor: {
            source: 'static',
            value: '#1a1a1a'
        },
        headlineFontSize: {
            source: 'static',
            value: '48px'
        },
        headlineFontSizeMobile: {
            source: 'static',
            value: '32px'
        },
        subheadlineColor: {
            source: 'static',
            value: '#666666'
        },
        subheadlineFontSize: {
            source: 'static',
            value: '16px'
        },
        descriptionColor: {
            source: 'static',
            value: '#333333'
        },
        descriptionFontSize: {
            source: 'static',
            value: '18px'
        },
        animatedWordColor: {
            source: 'static',
            value: '#0066cc'
        },
        // USP Styling
        uspIconSize: {
            source: 'static',
            value: '24px'
        },
        uspIconColor: {
            source: 'static',
            value: '#0066cc'
        },
        uspTextColor: {
            source: 'static',
            value: '#333333'
        },
        uspLayout: {
            source: 'static',
            value: 'horizontal'
        },
        // List Styling
        listIconColor: {
            source: 'static',
            value: '#0066cc'
        },
        listTextColor: {
            source: 'static',
            value: '#333333'
        },
        // Button Global Styling
        buttonPrimaryBg: {
            source: 'static',
            value: '#0066cc'
        },
        buttonPrimaryColor: {
            source: 'static',
            value: '#ffffff'
        },
        buttonPrimaryHoverBg: {
            source: 'static',
            value: '#0052a3'
        },
        buttonSecondaryBg: {
            source: 'static',
            value: 'transparent'
        },
        buttonSecondaryColor: {
            source: 'static',
            value: '#0066cc'
        },
        buttonSecondaryBorder: {
            source: 'static',
            value: '#0066cc'
        },
        buttonBorderRadius: {
            source: 'static',
            value: '4px'
        }
    }
});
