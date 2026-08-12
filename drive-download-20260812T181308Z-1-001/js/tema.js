const temasSite = {
    azul: { inicio: "#1f3fcc", fim: "#16b8f7", principal: "#2563eb" },
    verde: { inicio: "#14532d", fim: "#22c55e", principal: "#16a34a" },
    roxo: { inicio: "#4c1d95", fim: "#8b5cf6", principal: "#7c3aed" },
    vermelho: { inicio: "#7f1d1d", fim: "#ef4444", principal: "#dc2626" },
    escuro: { inicio: "#111827", fim: "#1f2937", principal: "#374151" }
};

const TEMA_PADRAO = "azul";

function aplicarCoresTema(tema) {
    document.documentElement.style.setProperty("--bg-inicio", tema.inicio);
    document.documentElement.style.setProperty("--bg-fim", tema.fim);
    document.documentElement.style.setProperty("--cor-site", tema.principal);
    document.documentElement.style.setProperty("--cor-prompt", tema.principal);
    document.documentElement.dataset.tema = localStorage.getItem("tema") || TEMA_PADRAO;
}

function salvarTemaPersonalizado(tema) {
    localStorage.setItem("temaPersonalizado", JSON.stringify(tema));
    localStorage.setItem("tema", "personalizado");
    aplicarCoresTema(tema);
}

function obterTemaPersonalizado() {
    try {
        const salvo = JSON.parse(localStorage.getItem("temaPersonalizado"));
        if (salvo?.inicio && salvo?.fim && salvo?.principal) return salvo;
    } catch (_) {}
    return { ...temasSite.azul };
}

function mudarTema(nomeTema) {
    if (nomeTema === "personalizado") {
        salvarTemaPersonalizado(obterTemaPersonalizado());
        atualizarControlesCor(obterTemaPersonalizado());
        return;
    }

    const tema = temasSite[nomeTema] || temasSite[TEMA_PADRAO];
    localStorage.setItem("tema", temasSite[nomeTema] ? nomeTema : TEMA_PADRAO);
    aplicarCoresTema(tema);
    atualizarControlesCor(tema);
}

function atualizarControlesCor(tema) {
    const campos = [
        ["corInicio", "corInicioHex", tema.inicio],
        ["corFim", "corFimHex", tema.fim],
        ["corPrincipal", "corPrincipalHex", tema.principal]
    ];

    campos.forEach(([inputId, textoId, valor]) => {
        const input = document.getElementById(inputId);
        const texto = document.getElementById(textoId);
        if (input) input.value = valor;
        if (texto) texto.textContent = valor.toUpperCase();
    });
}

function configurarSeletorRGB() {
    const select = document.getElementById("temaSelect");
    const area = document.getElementById("temaPersonalizado");
    const inicio = document.getElementById("corInicio");
    const fim = document.getElementById("corFim");
    const principal = document.getElementById("corPrincipal");
    const reset = document.getElementById("resetTemaPersonalizado");

    if (!select || !area || !inicio || !fim || !principal) return;

    const atualizar = () => {
        const tema = { inicio: inicio.value, fim: fim.value, principal: principal.value };
        salvarTemaPersonalizado(tema);
        atualizarControlesCor(tema);
        select.value = "personalizado";
        area.classList.add("visivel");
    };

    [inicio, fim, principal].forEach(input => input.addEventListener("input", atualizar));

    reset?.addEventListener("click", () => {
        const tema = temasSite.azul;
        localStorage.removeItem("temaPersonalizado");
        mudarTema("azul");
        select.value = "azul";
        area.classList.remove("visivel");
        atualizarControlesCor(tema);
    });

    select.addEventListener("change", () => {
        mudarTema(select.value);
        area.classList.toggle("visivel", select.value === "personalizado");
    });
}

function iniciarTema() {
    const salvo = localStorage.getItem("tema") || TEMA_PADRAO;
    const tema = salvo === "personalizado" ? obterTemaPersonalizado() : (temasSite[salvo] || temasSite[TEMA_PADRAO]);

    aplicarCoresTema(tema);

    const select = document.getElementById("temaSelect");
    if (select) {
        select.value = temasSite[salvo] ? salvo : (salvo === "personalizado" ? "personalizado" : TEMA_PADRAO);
    }

    atualizarControlesCor(tema);
    configurarSeletorRGB();

    const area = document.getElementById("temaPersonalizado");
    if (area) area.classList.toggle("visivel", salvo === "personalizado");
}

