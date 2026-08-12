const temasHumor = {
    feliz: { cor: "#f59e0b", pt: ["Como manter minha motivação?", "Como criar hábitos positivos?", "Como melhorar minha produtividade?", "Como celebrar minhas conquistas?"], en: ["How can I stay motivated?", "How can I build positive habits?", "How can I improve my productivity?", "How can I celebrate my achievements?"] },
    calmo: { cor: "#38bdf8", pt: ["Técnicas de relaxamento", "Como manter minha paz mental?", "Exercícios de respiração", "Como meditar?"], en: ["Relaxation techniques", "How can I maintain my peace of mind?", "Breathing exercises", "How to meditate?"] },
    triste: { cor: "#8b5cf6", pt: ["Como lidar com a tristeza?", "O que fazer quando me sinto sozinho?", "Como melhorar meu humor?", "Como fortalecer minha autoestima?"], en: ["How can I deal with sadness?", "What should I do when I feel lonely?", "How can I improve my mood?", "How can I strengthen my self-esteem?"] },
    ansioso: { cor: "#2563eb", pt: ["Como controlar a ansiedade?", "Técnicas para acalmar a mente", "Como reduzir pensamentos excessivos?", "Como dormir melhor?"], en: ["How can I control anxiety?", "Techniques to calm the mind", "How can I reduce overthinking?", "How can I sleep better?"] },
    estressado: { cor: "#ef4444", pt: ["Como reduzir meu estresse?", "Como organizar minha rotina?", "Exercícios para aliviar tensão", "Como evitar sobrecarga mental?"], en: ["How can I reduce stress?", "How can I organize my routine?", "Exercises to relieve tension", "How can I avoid mental overload?"] }
};
let humorAtual = null;

function atualizarPromptsHumor(emocao = humorAtual) {
    if (!emocao || !temasHumor[emocao]) return;
    humorAtual = emocao;
    const tema = temasHumor[emocao];
    document.documentElement.style.setProperty("--cor-prompt", tema.cor);
    const textos = tema[idiomaAtual] || tema.pt;
    document.querySelectorAll(".card-prompt p").forEach((el, index) => { if (textos[index]) el.textContent = textos[index]; });
    document.querySelectorAll(".emoji-btn").forEach(btn => btn.classList.toggle("emoji-ativo", btn.dataset.emocao === emocao));
}

function iniciarHumor() {
    document.querySelectorAll(".emoji-btn").forEach(botao => {
        botao.addEventListener("click", () => atualizarPromptsHumor(botao.dataset.emocao));
    });
    document.querySelectorAll(".card-prompt").forEach(card => {
        card.addEventListener("click", () => {
            const texto = card.querySelector("p")?.textContent.trim();
            if (!texto) return;
            mostrarPagina("chat");
            const input = document.querySelector(".caixa-texto");
            if (input) { input.value = texto; input.focus(); }
        });
    });
}
