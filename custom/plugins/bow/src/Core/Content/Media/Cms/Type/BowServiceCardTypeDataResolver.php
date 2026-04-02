<?php declare(strict_types=1);

namespace Bow\CmsElements\Core\Content\Media\Cms\Type;

use Shopware\Core\Content\Cms\Aggregate\CmsSlot\CmsSlotEntity;
use Shopware\Core\Content\Cms\DataResolver\CriteriaCollection;
use Shopware\Core\Content\Cms\DataResolver\Element\AbstractCmsElementResolver;
use Shopware\Core\Content\Cms\DataResolver\Element\ElementDataCollection;
use Shopware\Core\Content\Cms\DataResolver\ResolverContext\ResolverContext;
use Shopware\Core\Content\Media\MediaDefinition;
use Shopware\Core\Content\Category\CategoryDefinition;
use Shopware\Core\Framework\DataAbstractionLayer\Search\Criteria;
use Shopware\Core\Framework\Struct\ArrayStruct;
use Shopware\Core\Framework\Uuid\Uuid;

/**
 * Data Resolver für BOW Service Card CMS Element
 * Lädt die Media-Entity für Icon-Image und Card-Image sowie Kategorie-Entity
 */
class BowServiceCardTypeDataResolver extends AbstractCmsElementResolver
{
    public function getType(): string
    {
        return 'bow-service-card';
    }

    public function collect(CmsSlotEntity $slot, ResolverContext $resolverContext): ?CriteriaCollection
    {
        try {
            $config = $slot->getFieldConfig();
            $criteriaCollection = new CriteriaCollection();

            // Icon Media laden wenn vorhanden
            $iconMediaId = $this->getValidUuid($config->get('iconMedia'));
            if ($iconMediaId !== null) {
                $criteriaCollection->add(
                    'iconMedia_' . $slot->getUniqueIdentifier(),
                    MediaDefinition::class,
                    new Criteria([$iconMediaId])
                );
            }

            // Card Image Media laden wenn vorhanden
            $cardImageMediaId = $this->getValidUuid($config->get('cardImageMedia'));
            if ($cardImageMediaId !== null) {
                $criteriaCollection->add(
                    'cardImageMedia_' . $slot->getUniqueIdentifier(),
                    MediaDefinition::class,
                    new Criteria([$cardImageMediaId])
                );
            }

            // Kategorie laden wenn cardImageSource = category
            $cardImageSource = $config->get('cardImageSource');
            $cardImageCategoryId = $this->getValidUuid($config->get('cardImageCategory'));
            if ($cardImageSource !== null
                && $cardImageSource->getValue() === 'category'
                && $cardImageCategoryId !== null
            ) {
                $criteria = new Criteria([$cardImageCategoryId]);
                $criteria->addAssociation('media');
                $criteriaCollection->add(
                    'cardImageCategory_' . $slot->getUniqueIdentifier(),
                    CategoryDefinition::class,
                    $criteria
                );
            }

            return !empty($criteriaCollection->all()) ? $criteriaCollection : null;
        } catch (\Throwable $e) {
            // Nie crashen — lieber ohne Daten rendern
            return null;
        }
    }

    public function enrich(CmsSlotEntity $slot, ResolverContext $resolverContext, ElementDataCollection $result): void
    {
        // Immer ein gültiges Struct setzen — auch wenn leer
        $data = new ArrayStruct([
            'iconMedia' => null,
            'cardImageMedia' => null,
            'cardImageCategory' => null,
        ]);
        $slot->setData($data);

        try {
            $config = $slot->getFieldConfig();

            // Icon Media zuweisen
            $iconMediaId = $this->getValidUuid($config->get('iconMedia'));
            if ($iconMediaId !== null) {
                $searchResult = $result->get('iconMedia_' . $slot->getUniqueIdentifier());
                if ($searchResult !== null) {
                    $media = $searchResult->get($iconMediaId);
                    if ($media !== null) {
                        $data->set('iconMedia', $media);
                    }
                }
            }

            // Card Image Media zuweisen
            $cardImageMediaId = $this->getValidUuid($config->get('cardImageMedia'));
            if ($cardImageMediaId !== null) {
                $searchResult = $result->get('cardImageMedia_' . $slot->getUniqueIdentifier());
                if ($searchResult !== null) {
                    $media = $searchResult->get($cardImageMediaId);
                    if ($media !== null) {
                        $data->set('cardImageMedia', $media);
                    }
                }
            }

            // Kategorie mit Media zuweisen
            $cardImageSource = $config->get('cardImageSource');
            $cardImageCategoryId = $this->getValidUuid($config->get('cardImageCategory'));
            if ($cardImageSource !== null
                && $cardImageSource->getValue() === 'category'
                && $cardImageCategoryId !== null
            ) {
                $searchResult = $result->get('cardImageCategory_' . $slot->getUniqueIdentifier());
                if ($searchResult !== null) {
                    $category = $searchResult->get($cardImageCategoryId);
                    if ($category !== null) {
                        $data->set('cardImageCategory', $category);
                    }
                }
            }
        } catch (\Throwable $e) {
            // Nie crashen — Slot hat bereits gültiges (leeres) Data-Struct
        }
    }

    /**
     * Extrahiert eine gültige UUID aus einer FieldConfig oder gibt null zurück.
     */
    private function getValidUuid(mixed $fieldConfig): ?string
    {
        if ($fieldConfig === null) {
            return null;
        }

        $value = $fieldConfig->getValue();

        if (!\is_string($value) || $value === '') {
            return null;
        }

        if (!Uuid::isValid($value)) {
            return null;
        }

        return $value;
    }
}
