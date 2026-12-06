<?php
// Header setzen, damit der Browser/Client weiß, dass JSON zurückkommt
header('Content-Type: application/json; charset=utf-8');

// Deine Konfigurationsdatei einbinden
require_once 'config.php';

try {
    // SQL-Abfrage ausführen (Ersetze 'deine_tabelle' durch deinen Tabellennamen)
    $stmt = $pdo->query("SELECT id, name, history, innovation, product, transport, frames, presence, marketing FROM Companies");

    // Alle Ergebnisse als assoziatives Array abrufen
    $daten = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // Erfolgreiche Antwort als JSON ausgeben
    echo json_encode([
        'success' => true,
        'data' => $daten
    ]);

} catch (PDOException $e) {
    // Fehlerausgabe, falls etwas schiefgeht
    echo json_encode([
        'success' => false,
        'message' => 'Datenbankfehler: ' . $e->getMessage()
    ]);
}
?>