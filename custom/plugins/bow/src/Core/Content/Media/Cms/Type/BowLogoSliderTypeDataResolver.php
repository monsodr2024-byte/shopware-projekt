<?php declare(strict_types=1);

namespace Bow\CmsElements\Core\Content\Media\Cms\Type;

use Shopware\Core\Content\Cms\Aggregate\CmsSlot\CmsSlotEntity;
use Shopware\Core\Content\Cms\DataResolver\CriteriaCollection;
use Shopware\Core\Content\Cms\DataResolver\Element\AbstractCmsElementResolver;
use Shopware\Core\Content\Cms\DataResolver\Element\ElementDataCollection;
use Shopware\Core\Content\Cms\DataResolver\ResolverContext\ResolverContext;
use Shopware\Core\Content\Media\MediaDefinition;
use Shopware\Core\Content\Media\MediaEntity;
use Shopware\Core\Framework\DataAbstractionLayer\Search\Criteria;
use Shopware\Core\Framework\Log\Package;

/**
 * Data Resolver für BOW Logo Slider CMS Element
 * Lädt die Media-Entities für alle Logos aus der sliderItems Konfiguration
 */
#[Package('discovery')]
class BowLogoSliderTypeDataResolver extends AbstractCmsElementResolver
{
    public function getType(): string
    {
        return 'bow-logo-slider';
    }

    public function collect(CmsSlotEntity $slot, ResolverContext $resolverContext): ?CriteriaCollection
    {
        $config = $slot->getFieldConfig();
        
        $sliderItemsConfig = $config->get('sliderItems');
        if ($sliderItemsConfig === null || $sliderItemsConfig->isMapped() || $sliderItemsConfig->isDefault()) {
            return null;
        }

        $sliderItems = $sliderItemsConfig->getArrayValue();
        if (empty($sliderItems)) {
            return null;
        }

        $mediaIds = array_filter(array_column($sliderItems, 'mediaId'));
        if (empty($mediaIds)) {
            return null;
        }

        $criteria = new Criteria($mediaIds);
        
        $criteriaCollection = new CriteriaCollection();
        $criteriaCollection->add('media_' . $slot->getUniqueIdentifier(), MediaDefinition::class, $criteria);

        return $criteriaCollection;
    }

    public function enrich(CmsSlotEntity $slot, ResolverContext $resolverContext, ElementDataCollection $result): void
    {
        $config = $slot->getFieldConfig();
        
        $sliderItemsConfig = $config->get('sliderItems');
        if ($sliderItemsConfig === null) {
            $slot->setData(['sliderItems' => []]);
            return;
        }

        $sliderItems = [];
        $searchResult = $result->get('media_' . $slot->getUniqueIdentifier());

        foreach ($sliderItemsConfig->getArrayValue() as $sliderItem) {
            $mediaId = $sliderItem['mediaId'] ?? null;
            
            if (!$mediaId || !$searchResult) {
                continue;
            }

            /** @var MediaEntity|null $media */
            $media = $searchResult->get($mediaId);
            if (!$media) {
                continue;
            }

            $sliderItems[] = [
                'media' => $media,
                'mediaId' => $mediaId,
                'url' => $sliderItem['url'] ?? '',
                'newTab' => $sliderItem['newTab'] ?? true,
            ];
        }

        $slot->setData(['sliderItems' => $sliderItems]);
    }
}
