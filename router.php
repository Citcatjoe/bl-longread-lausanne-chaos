<?php
// Router pour le serveur PHP intégré
// Ce fichier permet de servir les fichiers statiques directement
// et ne traite que les requêtes PHP pour les pages

// Vérifier si on est sur le serveur PHP intégré
$isBuiltInServer = php_sapi_name() === 'cli-server';

// Si ce n'est pas le serveur intégré, rediriger directement vers index.php
if (!$isBuiltInServer) {
    require_once __DIR__ . '/index.php';
    exit;
}

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$extension = pathinfo($uri, PATHINFO_EXTENSION);

// Liste des extensions de fichiers statiques à servir directement
$staticExtensions = ['css', 'js', 'jpg', 'jpeg', 'png', 'gif', 'svg', 'ico', 'woff', 'woff2', 'ttf', 'eot', 'pdf', 'csv', 'xlsx', 'webp'];

// Si c'est un fichier statique et qu'il existe, le servir directement
if (in_array($extension, $staticExtensions)) {
    $filePath = __DIR__ . $uri;
    if (file_exists($filePath)) {
        // Définir le bon Content-Type
        $mimeTypes = [
            'css' => 'text/css',
            'js' => 'application/javascript',
            'jpg' => 'image/jpeg',
            'jpeg' => 'image/jpeg',
            'png' => 'image/png',
            'gif' => 'image/gif',
            'svg' => 'image/svg+xml',
            'ico' => 'image/x-icon',
            'woff' => 'font/woff',
            'woff2' => 'font/woff2',
            'ttf' => 'font/ttf',
            'eot' => 'application/vnd.ms-fontobject',
            'pdf' => 'application/pdf',
            'csv' => 'text/csv',
            'xlsx' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'webp' => 'image/webp'
        ];
        
        if (isset($mimeTypes[$extension])) {
            header('Content-Type: ' . $mimeTypes[$extension]);
        }
        
        readfile($filePath);
        exit;
    }
}

// Pour tout le reste, utiliser index.php
require_once __DIR__ . '/index.php';
?>
