<?php

/**
 * Local Drupal settings for the DDEV starter.
 */

$databases['default']['default'] = [
  'database' => 'db',
  'username' => 'db',
  'password' => 'db',
  'prefix' => '',
  'host' => 'db',
  'port' => '3306',
  'namespace' => 'Drupal\\mysql\\Driver\\Database\\mysql',
  'driver' => 'mysql',
];

$settings['hash_salt'] = 'drupal11-headless-starter-change-me';
$settings['skip_permissions_hardening'] = TRUE;
$settings['config_sync_directory'] = '../config/sync';
$settings['file_private_path'] = DRUPAL_ROOT . '/../private';

$settings['trusted_host_patterns'] = [
  '^localhost$',
  '^127\.0\.0\.1$',
  '^.+\.ddev\.site$',
];

$config['system.logging']['error_level'] = 'verbose';

$settings['container_yamls'][] = DRUPAL_ROOT . '/sites/default/services.local.yml';
