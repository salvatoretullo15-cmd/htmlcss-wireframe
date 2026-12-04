document.addEventListener("DOMContentLoaded", () => {
    const main = document.querySelector("main");
    if (!main) return;

    // 1. Crea la sezione "Contattaci" dinamicamente (senza toccare l'HTML)
    const contactBox = document.createElement("div");

    const title = document.createElement("h2");
    title.textContent = "Contatta il Centro Pokémon";

    const intro = document.createElement("p");
    intro.textContent = "Hai domande sul DevFest 2026? Invia un messaggio al PC di Bill!";

    const form = document.createElement("form");
    form.style.display = "flex";
    form.style.flexDirection = "column";
    form.style.gap = "12px";
    form.style.marginTop = "16px";

    // Campo Nome Allenatore
    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.placeholder = "Nome Allenatore (es. Rosso)";
    nameInput.required = true;

    // Campo Email / PokéGear
    const emailInput = document.createElement("input");
    emailInput.type = "email";
    emailInput.placeholder = "La tua Email / PokéGear";
    emailInput.required = true;

    // Campo Messaggio
    const msgInput = document.createElement("textarea");
    msgInput.placeholder = "Scrivi qui il tuo messaggio per lo staff...";
    msgInput.rows = 4;
    msgInput.required = true;

    // Stile retro applicato agli input via JS
    [nameInput, emailInput, msgInput].forEach((field) => {
        field.style.fontFamily = "'VT323', monospace";
        field.style.fontSize = "1.35rem";
        field.style.padding = "10px";
        field.style.border = "3px solid #181818";
        field.style.backgroundColor = "#ffffff";
        field.style.color = "#181818";
    });

    // Pulsante Invia
    const submitBtn = document.createElement("button");
    submitBtn.type = "submit";
    submitBtn.textContent = "▶ INVIA MESSAGGIO AL PC";
    submitBtn.style.fontFamily = "'Press Start 2P', monospace";
    submitBtn.style.fontSize = "0.75rem";
    submitBtn.style.padding = "14px";
    submitBtn.style.backgroundColor = "#d62828";
    submitBtn.style.color = "#ffffff";
    submitBtn.style.border = "3px solid #181818";
    submitBtn.style.boxShadow = "4px 4px 0px #181818";
    submitBtn.style.cursor = "pointer";
    submitBtn.style.alignSelf = "flex-start";

    // Box di risposta finto (nascosto all'inizio)
    const dialogBox = document.createElement("div");
    dialogBox.style.display = "none";
    dialogBox.style.marginTop = "20px";
    dialogBox.style.padding = "16px";
    dialogBox.style.backgroundColor = "#181818";
    dialogBox.style.color = "#a8dadc";
    dialogBox.style.border = "4px solid #2a9d8f";
    dialogBox.style.fontFamily = "'Press Start 2P', monospace";
    dialogBox.style.fontSize = "0.75rem";
    dialogBox.style.lineHeight = "1.6";

    // Assembla il form e lo aggiunge in fondo al <main>
    form.append(nameInput, emailInput, msgInput, submitBtn);
    contactBox.append(title, intro, form, dialogBox);
    main.appendChild(contactBox);

    // 2. Gestione dell'invio simulato
    form.addEventListener("submit", (event) => {
        event.preventDefault(); // Evita il ricaricamento della pagina

        const trainerName = nameInput.value.trim();

        // Mostra il dialogo stile Pokémon
        dialogBox.style.display = "block";
        dialogBox.textContent = `★ TRASMISSIONE COMPLETATA! Grazie ${trainerName}, il tuo messaggio è stato salvato nel PC di Bill. Lo staff del DevFest ti risponderà presto! ▼`;

        // Svuota i campi del form
        form.reset();
    });
});
