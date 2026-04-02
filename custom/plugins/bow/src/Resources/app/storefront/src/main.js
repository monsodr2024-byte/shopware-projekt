import BowLinkedTitleSliderPlugin from './cms-elements/bow-linked-title-slider.plugin';
import BowLogoSliderPlugin from './cms-elements/bow-logo-slider.plugin';
import BowLucideIconsPlugin from './cms-elements/bow-lucide-icons.plugin';
import BowHeroSliderPlugin from './js/bow-hero-slider.plugin';
import BowSmoothScrollPlugin from './js/bow-smooth-scroll.plugin';

const PluginManager = window.PluginManager;
PluginManager.register('BowLinkedTitleSliderPlugin', BowLinkedTitleSliderPlugin, '.cms-element-bow-linked-title-slider');
PluginManager.register('BowLogoSliderPlugin', BowLogoSliderPlugin, '.cms-element-bow-logo-slider');
PluginManager.register('BowLucideIconsPlugin', BowLucideIconsPlugin, '[data-lucide]');
PluginManager.register('BowHeroSliderPlugin', BowHeroSliderPlugin, '[data-bow-hero-slider]');
PluginManager.register('BowSmoothScrollPlugin', BowSmoothScrollPlugin, 'body');