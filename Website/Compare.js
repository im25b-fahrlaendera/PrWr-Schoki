const selection = document.getElementById("selection");
const compare_cailler = document.querySelector("#compare-cailler p");
const compare_lindt = document.querySelector("#compare-lindt p");
const compare_toblerone = document.querySelector("#compare-toblerone p");

// 1. Variable definieren, in der wir die API-Daten speichern
let companyData = [];

// 2. Daten von der api.php abrufen, sobald die Seite lädt
selection.disabled = true;
fetch('api.php')
    .then(response => response.json())
    .then(result => {
        if (result.success) {
            // Hier speichern wir das 'data'-Array aus deiner API in unserer Variable
            companyData = result.data;
            selection.disabled = false;
        } else {
            console.error("API-Fehler:", result.message);
        }
    })
    .catch(error => console.error("Verbindungsfehler:", error));

selection.addEventListener("change", (e) => {
    const selectedColumn = e.target.value;

    // Die Datensätze für ID 1 (Cailler), 2 (Lindt) und 3 (Toblerone) aus deinen API-Daten suchen
    const cailler = companyData.find(c => c.id === 1);
    const lindt = companyData.find(c => c.id === 2);
    const toblerone = companyData.find(c => c.id === 3);

    switch (selectedColumn) {
        case "history":
        case "innovation":
        case "product":
        case "transport":
        case "farmes":
        case "presence":
        case "marketing":
            // Hier werden die Texte dynamisch anhand des ausgewählten Spaltennamens eingesetzt
            if (cailler) compare_cailler.textContent = cailler[selectedColumn] || "";
            if (lindt) compare_lindt.textContent = lindt[selectedColumn] || "";
            if (toblerone) compare_toblerone.textContent = toblerone[selectedColumn] || "";
            break;

        default:
            // Fallback, falls nichts Gültiges ausgewählt wurde
            compare_cailler.textContent = "";
            compare_lindt.textContent = "";
            compare_toblerone.textContent = "";
            break
    }
});