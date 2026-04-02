<?php declare(strict_types=1);

namespace Bow\CmsElements\Core\Content\Cms\Resolver;

use Shopware\Core\Content\Cms\Aggregate\CmsSlot\CmsSlotEntity;
use Shopware\Core\Content\Cms\DataResolver\CriteriaCollection;
use Shopware\Core\Content\Cms\DataResolver\Element\AbstractCmsElementResolver;
use Shopware\Core\Content\Cms\DataResolver\Element\ElementDataCollection;
use Shopware\Core\Content\Cms\DataResolver\ResolverContext\ResolverContext;
use Shopware\Core\Content\Media\MediaDefinition;
use Shopware\Core\Framework\DataAbstractionLayer\Search\Criteria;
use Shopware\Core\Framework\Struct\ArrayStruct;

class BowHeroSliderCmsElementResolver extends AbstractCmsElementResolver
{
    public function getType(): string
    {
        return 'bow-hero-slider';
    }

    public function collect(CmsSlotEntity $slot, ResolverContext $resolverContext): ?CriteriaCollection
    {
        $config = $slot->getFieldConfig();
        $slidesConfig = $config->get('slides');

        if ($slidesConfig === null) {
            return null;
        }

        $slidesValue = $slidesConfig->getValue();
        
        // Parse slides JSON
        if (is_string($slidesValue)) {
            try {
                $slides = json_decode($slidesValue, true, 512, JSON_THROW_ON_ERROR);
            } catch (\JsonException $e) {
                return null;
            }
        } else {
            $slides = $slidesValue;
        }

        if (!is_array($slides) || empty($slides)) {
            return null;
        }

        // Collect all media IDs from slides
        $mediaIds = [];
        foreach ($slides as $slide) {
            if (!empty($slide['backgroundMediaId'])) {
                $mediaIds[] = $slide['backgroundMediaId'];
            }
        }

        if (empty($mediaIds)) {
            return null;
        }

        $criteriaCollection = new CriteriaCollection();
        
        $criteria = new Criteria($mediaIds);
        $criteriaCollection->add('bow_hero_slider_media_' . $slot->getUniqueIdentifier(), MediaDefinition::class, $criteria);

        return $criteriaCollection;
    }

    public function enrich(CmsSlotEntity $slot, ResolverContext $resolverContext, ElementDataCollection $result): void
    {
        $config = $slot->getFieldConfig();
        $slidesConfig = $config->get('slides');

        $data = [
            'slides' => [],
            'slideMedia' => []
        ];

        // Always try to parse slides, even if slidesConfig is null (use default)
        $slidesValue = $slidesConfig !== null ? $slidesConfig->getValue() : null;
        
        // Parse slides JSON
        if (is_string($slidesValue)) {
            try {
                $slides = json_decode($slidesValue, true, 512, JSON_THROW_ON_ERROR);
            } catch (\JsonException $e) {
                $slides = [];
            }
        } elseif (is_array($slidesValue)) {
            $slides = $slidesValue;
        } else {
            $slides = [];
        }

        $data['slides'] = $slides;

        // Load media for each slide
        $mediaSearchResult = $result->get('bow_hero_slider_media_' . $slot->getUniqueIdentifier());
        
        if ($mediaSearchResult !== null && !empty($slides)) {
            foreach ($slides as $index => $slide) {
                if (!empty($slide['backgroundMediaId'])) {
                    $media = $mediaSearchResult->get($slide['backgroundMediaId']);
                    if ($media !== null) {
                        $data['slideMedia'][$index] = $media;
                    }
                }
            }
        }

        $slot->setData(new ArrayStruct($data));
    }
}
