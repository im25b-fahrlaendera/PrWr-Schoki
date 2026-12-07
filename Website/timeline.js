// Klappt die Zusatztexte der Zeitleisten auf allen drei Markenseiten auf und zu.
document.querySelectorAll("#zeitleiste > ol > li").forEach((card, index) => {
    const heading = card.querySelector("h3");
    const extra = card.querySelector(".timeline-extra");

    if (!heading || !extra || card.classList.contains("timeline-ready")) {
        return;
    }

    const button = document.createElement("button");
    button.type = "button";
    button.className = "timeline-toggle";

    const label = document.createElement("span");
    label.className = "timeline-toggle-label";
    while (heading.firstChild) {
        label.append(heading.firstChild);
    }

    const icon = document.createElement("span");
    icon.className = "timeline-icon";
    icon.setAttribute("aria-hidden", "true");
    button.append(label, icon);
    heading.append(button);

    if (!extra.id) {
        extra.id = `${card.id || `ereignis-${index + 1}`}-details`;
    }
    button.setAttribute("aria-controls", extra.id);

    function setExpanded(expanded) {
        button.setAttribute("aria-expanded", String(expanded));
        extra.setAttribute("aria-hidden", String(!expanded));
        extra.inert = !expanded;
        card.classList.toggle("is-open", expanded);
        icon.textContent = expanded ? "−" : "+";
    }

    function toggle() {
        setExpanded(button.getAttribute("aria-expanded") !== "true");
    }

    setExpanded(false);
    card.classList.add("timeline-ready");

    // Ein echter Button unterstützt auch Enter und die Leertaste.
    button.addEventListener("click", toggle);

    // Auch freie Kartenflächen öffnen die Details; Links bleiben eigenständig.
    card.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) {
            return;
        }
        if (event.target.closest("a, button, input, textarea, select, label, summary, [role='button'], [contenteditable]")) {
            return;
        }
        if (window.getSelection()?.toString()) {
            return;
        }
        toggle();
    });
});
