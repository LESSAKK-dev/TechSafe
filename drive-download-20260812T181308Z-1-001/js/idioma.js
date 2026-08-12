function mudarIdioma(idioma) {
    if (!idiomas[idioma]) idioma = "pt";
    idiomaAtual = idioma;
    localStorage.setItem("idioma", idioma);

    document.querySelectorAll("[data-i18n]").forEach(elemento => {
        const chave = elemento.dataset.i18n;
        if (idiomas[idioma][chave] !== undefined) elemento.textContent = idiomas[idioma][chave];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(elemento => {
        const chave = elemento.dataset.i18nPlaceholder;
        if (idiomas[idioma][chave] !== undefined) elemento.placeholder = idiomas[idioma][chave];
    });

    const select = document.getElementById("idiomaSelect");
    if (select) select.value = idioma;

    atualizarMensagemInicial(idioma);
    atualizarIdiomaIA();
    atualizarPromptsHumor();
}

function iniciarIdioma() {
    const salvo = localStorage.getItem("idioma") || "pt";
    const select = document.getElementById("idiomaSelect");
    if (select) select.addEventListener("change", () => mudarIdioma(select.value));
    mudarIdioma(salvo);
}

function atualizarIdiomaIA() {
    historicoMensagens[0] = {
        role: "system",
        content: idiomaAtual === "en"
            ? "You are a well-being assistant. Answer in English, with clear paragraphs, good grammar and lists when useful. Do not replace healthcare professionals."
            : "Você é um assistente especializado em bem-estar. Responda em português, com parágrafos claros, boa gramática e listas quando necessário. Não substitua profissionais de saúde."
    };
}
