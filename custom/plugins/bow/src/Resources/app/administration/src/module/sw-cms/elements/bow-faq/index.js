import './component';
import './config';
import './preview';

/**
 * BOW FAQ CMS Element
 * 
 * Konfigurierbare FAQ-Accordions mit:
 * - Mehrere FAQ Items (Frage + Antwort)
 * - Anpassbare Farben & Styling
 * - Google FAQ Schema Markup (JSON-LD)
 * - Animations-Optionen
 */
Shopware.Service('cmsService').registerCmsElement({
    name: 'bow-faq',
    label: 'sw-cms.elements.bowFaq.label',
    component: 'sw-cms-el-bow-faq',
    configComponent: 'sw-cms-el-config-bow-faq',
    previewComponent: 'sw-cms-el-preview-bow-faq',
    defaultConfig: {
        // === FAQ Items (JSON Array) ===
        faqItems: {
            source: 'static',
            value: JSON.stringify([
                {
                    question: 'Was ist Ihre erste Frage?',
                    answer: 'Hier steht die Antwort auf die erste Frage. Sie können HTML-Formatierung verwenden.'
                },
                {
                    question: 'Wie funktioniert das?',
                    answer: 'Dies ist die Antwort auf die zweite Frage. Erklären Sie hier die Details.'
                },
                {
                    question: 'Gibt es weitere Informationen?',
                    answer: 'Ja, Sie können beliebig viele FAQ-Einträge hinzufügen und anpassen.'
                }
            ])
        },

        // === Schema Markup ===
        enableSchema: {
            source: 'static',
            value: true
        },

        // === Accordion Behavior ===
        allowMultiple: {
            source: 'static',
            value: false // false = nur eine offen, true = mehrere gleichzeitig
        },
        firstOpen: {
            source: 'static',
            value: false // erste FAQ beim Laden öffnen
        },

        // === Container Styling ===
        containerBackgroundColor: {
            source: 'static',
            value: 'transparent'
        },
        containerPadding: {
            source: 'static',
            value: '0'
        },
        containerBorderRadius: {
            source: 'static',
            value: '0'
        },
        itemSpacing: {
            source: 'static',
            value: '12px'
        },

        // === Item Styling ===
        itemBackgroundColor: {
            source: 'static',
            value: '#ffffff'
        },
        itemBackgroundColorOpen: {
            source: 'static',
            value: '#f8fafc'
        },
        itemBorderColor: {
            source: 'static',
            value: '#e5e7eb'
        },
        itemBorderWidth: {
            source: 'static',
            value: '1px'
        },
        itemBorderRadius: {
            source: 'static',
            value: '12px'
        },
        itemShadow: {
            source: 'static',
            value: '0 2px 8px rgba(0, 0, 0, 0.04)'
        },
        itemShadowOpen: {
            source: 'static',
            value: '0 4px 16px rgba(0, 0, 0, 0.08)'
        },

        // === Question Styling ===
        questionColor: {
            source: 'static',
            value: '#1a1a1a'
        },
        questionColorHover: {
            source: 'static',
            value: '#0a74da'
        },
        questionFontSize: {
            source: 'static',
            value: '1.1rem'
        },
        questionFontWeight: {
            source: 'static',
            value: '600'
        },
        questionPadding: {
            source: 'static',
            value: '20px 24px'
        },

        // === Answer Styling ===
        answerColor: {
            source: 'static',
            value: '#4b5563'
        },
        answerFontSize: {
            source: 'static',
            value: '1rem'
        },
        answerLineHeight: {
            source: 'static',
            value: '1.7'
        },
        answerPadding: {
            source: 'static',
            value: '0 24px 20px 24px'
        },

        // === Icon Styling ===
        iconType: {
            source: 'static',
            value: 'chevron' // 'chevron', 'plus', 'arrow', 'none'
        },
        iconColor: {
            source: 'static',
            value: '#6b7280'
        },
        iconColorOpen: {
            source: 'static',
            value: '#0a74da'
        },
        iconSize: {
            source: 'static',
            value: '24px'
        },
        iconPosition: {
            source: 'static',
            value: 'right' // 'left', 'right'
        },

        // === Hover Effects ===
        hoverBorderColor: {
            source: 'static',
            value: '#0a74da'
        },
        hoverTransition: {
            source: 'static',
            value: '0.3s'
        },

        // === Animation ===
        animationEnabled: {
            source: 'static',
            value: true
        },
        animationDuration: {
            source: 'static',
            value: '300ms'
        }
    }
});
