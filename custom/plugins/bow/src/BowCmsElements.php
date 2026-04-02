<?php

namespace Bow\CmsElements;

use Doctrine\DBAL\Connection;
use Shopware\Core\Framework\DataAbstractionLayer\EntityRepository;
use Shopware\Core\Framework\Plugin;
use Shopware\Core\Framework\Plugin\Context\InstallContext;
use Shopware\Core\Framework\Plugin\Context\UninstallContext;
use Shopware\Core\System\CustomField\CustomFieldTypes;


class BowCmsElements extends Plugin {

    private const CUSTOM_FIELD_ID = '1FDB73189B5C46F2AF961B213E1648DA';

    public function install(InstallContext $installContext): void {
        /* @var $customFieldRepo EntityRepository */
        $customFieldRepo = $this->container->get('custom_field_set.repository');

        try {
            $customFieldRepo->upsert([[
                'name' => 'bow_cms_set',
                'config' => [
                    'label' => [
                        'en-GB' => 'BOW CMS elements',
                        'de-DE' => 'BOW CMS Elemente'
                    ]
                ],
                'customFields' => [
                    [
                        'name' => 'bow_cms_category_seo_text',
                        'type' => 'textEditor',
                        'config' => [
                            'label' => [
                                'en-GB' => 'Custom SEO text',
                                'de-DE' => 'Zusatz-SEO Text'
                            ],
                            'customFieldPosition' => 1,
                            'componentName' => 'sw-text-editor'
                        ]
                    ]
                ]
            ]], $installContext->getContext());
        } catch(\Exception $e) {
            // 🤷
        }
    }

    public function uninstall(UninstallContext $uninstallContext): void {
        if (!$uninstallContext->keepUserData()) {

            /* @var $conn Connection */
            $conn = $this->container->get(Connection::class);

            $set_id = $conn->executeQuery('SELECT id FROM custom_field_set WHERE name LIKE "%bow_cms_set%"')
                ->fetchColumn();

            /* @var $customFieldRepo EntityRepository */
            $customFieldRepo = $this->container->get('custom_field_set.repository');
            $customFieldRepo->delete([['id' => $set_id]], $uninstallContext->getContext());
        }
    }
}
