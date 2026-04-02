
import Plugin from 'src/plugin-system/plugin.class';
export default class ScrollNavPlugin extends Plugin {
    init() {
        console.log('ScrollNavPlugin läuft');
        this.header = document.querySelector('.header-main');
        console.log('Header gefunden?', this.header);
        if (!this.header) return;

        this.toggleSticky();

        window.addEventListener('scroll', () => {
            this.toggleSticky();
        });
    }

    toggleSticky() {
        const shouldStick = window.scrollY > 0;
        this.header.classList.toggle('scrolled', shouldStick);
        this.updateTextColorByBg();
    }

    updateTextColorByBg() {
        const bgColor = getComputedStyle(this.header).backgroundColor;
        const rgb = bgColor.match(/\d+/g);
        if (!rgb || rgb.length < 3) return;

        const brightness = (rgb[0] * 299 + rgb[1] * 587 + rgb[2] * 114) / 1000;

        if (brightness < 128) {
            this.header.classList.add('is-dark-background');
        } else {
            this.header.classList.remove('is-dark-background');
        }
    }
}

