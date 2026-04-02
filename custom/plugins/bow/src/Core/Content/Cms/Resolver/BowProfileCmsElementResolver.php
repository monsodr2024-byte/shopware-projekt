<?php declare(strict_types=1);

namespace Bow\CmsElements\Core\Content\Cms\Resolver;

use Shopware\Core\Content\Cms\Aggregate\CmsSlot\CmsSlotEntity;
use Shopware\Core\Content\Cms\DataResolver\CriteriaCollection;
use Shopware\Core\Content\Cms\DataResolver\Element\AbstractCmsElementResolver;
use Shopware\Core\Content\Cms\DataResolver\Element\ElementDataCollection;
use Shopware\Core\Content\Cms\DataResolver\ResolverContext\ResolverContext;
use Shopware\Core\Content\Media\MediaDefinition;
use Shopware\Core\Content\Media\MediaEntity;
use Shopware\Core\Framework\DataAbstractionLayer\Search\Criteria;
use Shopware\Core\Framework\Struct\ArrayStruct;

/**
 * BOW Profile Element Resolver
 * 
 * - Lädt das Profilbild (Media)
 * - Konvertiert den JSON-String der Social-Links in ein Array für das Template.
 */
class BowProfileCmsElementResolver extends AbstractCmsElementResolver
{
    public function getType(): string
    {
        return 'bow-profile';
    }

    public function collect(CmsSlotEntity $slot, ResolverContext $resolverContext): ?CriteriaCollection
    {
        $config = $slot->getFieldConfig();
        $mediaConfig = $config->get('media');
        
        if ($mediaConfig === null || $mediaConfig->getValue() === null) {
            return null;
        }

        $criteria = new Criteria([$mediaConfig->getValue()]);
        
        $criteriaCollection = new CriteriaCollection();
        $criteriaCollection->add('media_' . $slot->getUniqueIdentifier(), MediaDefinition::class, $criteria);
        
        return $criteriaCollection;
    }

    public function enrich(CmsSlotEntity $slot, ResolverContext $resolverContext, ElementDataCollection $result): void
    {
        $config = $slot->getConfig();
        
        if (!$config) {
            return;
        }

        // Load Media
        $media = null;
        $mediaSearchResult = $result->get('media_' . $slot->getUniqueIdentifier());
        if ($mediaSearchResult !== null && $mediaSearchResult->count() > 0) {
            $media = $mediaSearchResult->first();
        }

        // Parse Social Links from JSON string to array
        $socialLinksRaw = $config['socialLinks']['value'] ?? '[]';
        $socialLinks = [];
        
        if (is_string($socialLinksRaw)) {
            $decoded = json_decode($socialLinksRaw, true);
            if (json_last_error() === JSON_ERROR_NONE && is_array($decoded)) {
                $socialLinks = $decoded;
            }
        } elseif (is_array($socialLinksRaw)) {
            $socialLinks = $socialLinksRaw;
        }
        
        // Set data as ArrayStruct for template
        $slot->setData(new ArrayStruct([
            'media' => $media,
            'socialLinks' => $socialLinks
        ]));
    }
}
