function falarTexto(texto) {
    if (!vozAtivada || !("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const fala = new SpeechSynthesisUtterance(texto);
    fala.lang = idiomaAtual === "en" ? "en-US" : "pt-BR";
    const voz = speechSynthesis.getVoices().find(v => idiomaAtual === "en" ? v.lang.toLowerCase().startsWith("en") : v.lang.toLowerCase().startsWith("pt"));
    if (voz) fala.voice = voz;
    speechSynthesis.speak(fala);
}

function iniciarVoz() {
    const botao = document.getElementById("botaoVoz");
    if (!botao) return;
    botao.addEventListener("click", () => {
        vozAtivada = !vozAtivada;
        if (!vozAtivada && "speechSynthesis" in window) speechSynthesis.cancel();
        botao.textContent = vozAtivada ? "🔊 Voz" : "🔇 Voz";
    });
}
