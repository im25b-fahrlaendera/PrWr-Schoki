<?php

define('DB_HOST', 'sql304.infinityfree.com');
define('DB_NAME', 'if0_43614490_chocolateCompanies');
define('DB_USER', 'if0_43614490');
define('DB_PASSWORD', 'Neckromant44');

try {
    $dsn = 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4';
    $pdo = new PDO($dsn, DB_USER, DB_PASSWORD, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
} catch (PDOException $e) {
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode([
        'success' => false,
        'message' => 'Verbindung zur Datenbank fehlgeschlagen: ' . $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
    exit;
}