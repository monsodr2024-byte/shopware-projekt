<?php declare(strict_types=1);

namespace Bow\CmsElements\Core\Content\Media\Cms\Type;

use Shopware\Core\Content\Media\Cms\AbstractDefaultMediaResolver;
use Shopware\Core\Content\Media\Cms\ImageCmsElementResolver;


class BowLinkedBoxTypeDataResolver extends ImageCmsElementResolver {
    public function __construct(AbstractDefaultMediaResolver $mediaResolver) {
        parent::__construct($mediaResolver);
    }


    public function getType(): string {
        return 'bow-linked-box';
    }
}
