<?php

use Drupal\node\Entity\Node;

$storage = \Drupal::entityTypeManager()->getStorage('node');
$ids = $storage->getQuery()
  ->accessCheck(FALSE)
  ->condition('type', 'article')
  ->range(0, 1)
  ->execute();

if (!empty($ids)) {
  print "Article content already exists; skipping seed.\n";
  return;
}

$items = [
  [
    'title' => 'Hello from Drupal 11',
    'body' => '<p>This article was created by the starter seed script. Your React app is reading published <strong>Article</strong> nodes from Drupal\'s core JSON:API endpoint.</p>',
  ],
  [
    'title' => 'Headless starter ready',
    'body' => '<p>You can add fields in Drupal, expose published content through JSON:API, and adapt the frontend to map those fields into components.</p>',
  ],
  [
    'title' => 'Next steps',
    'body' => '<ul><li>Create a custom content type for your project.</li><li>Add authentication for write operations.</li><li>Deploy the frontend separately from Drupal.</li></ul>',
  ],
];

foreach ($items as $item) {
  $node = Node::create([
    'type' => 'article',
    'title' => $item['title'],
    'status' => 1,
    'body' => [
      'value' => $item['body'],
      'format' => 'basic_html',
    ],
  ]);
  $node->save();
}

print "Seeded " . count($items) . " article nodes.\n";
