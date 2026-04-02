<?php declare(strict_types=1);

namespace Bow\CmsElements\Core\Content\Cms\Resolver;

use Shopware\Core\Content\Cms\Aggregate\CmsSlot\CmsSlotEntity;
use Shopware\Core\Content\Cms\DataResolver\CriteriaCollection;
use Shopware\Core\Content\Cms\DataResolver\Element\AbstractCmsElementResolver;
use Shopware\Core\Content\Cms\DataResolver\Element\ElementDataCollection;
use Shopware\Core\Content\Cms\DataResolver\ResolverContext\ResolverContext;
use Shopware\Core\Framework\Struct\ArrayStruct;

/**
 * BOW FAQ Element Resolver
 * 
 * Konvertiert den JSON-String der FAQ-Items in ein Array für das Template.
 */
class BowFaqCmsElementResolver extends AbstractCmsElementResolver
{
    public function getType(): string
    {
        return 'bow-faq';
    }

    public function collect(CmsSlotEntity $slot, ResolverContext $resolverContext): ?CriteriaCollection
    {
        return null;
    }

    public function enrich(CmsSlotEntity $slot, ResolverContext $resolverContext, ElementDataCollection $result): void
    {
        $config = $slot->getConfig();
        
        if (!$config) {
            return;
        }

        // Parse FAQ Items from JSON string to array
        $faqItemsRaw = $config['faqItems']['value'] ?? '[]';
        $faqItems = [];
        
        if (is_string($faqItemsRaw)) {
            $decoded = json_decode($faqItemsRaw, true);
            if (json_last_error() === JSON_ERROR_NONE && is_array($decoded)) {
                $faqItems = $decoded;
            }
        } elseif (is_array($faqItemsRaw)) {
            $faqItems = $faqItemsRaw;
        }
        
        // Update config with parsed array
        $config['faqItems']['value'] = $faqItems;
        $slot->setConfig($config);
        
        // Set data as ArrayStruct for template
        $slot->setData(new ArrayStruct(['faqItems' => $faqItems]));
    }
}