Shopware.Component.register('sw-cms-block-three-card', {
    template: `
        <div class="sw-cms-block-three-card" style="display:flex; gap:10px;">
            <slot name="left"></slot>
            <slot name="center"></slot>
            <slot name="right"></slot>
        </div>
    `
});