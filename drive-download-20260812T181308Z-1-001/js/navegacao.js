function mostrarPagina(idPagina) {
    const pagina = document.getElementById(idPagina);
    if (!pagina) return;
    document.querySelectorAll(".pagina").forEach(p => p.classList.remove("ativa"));
    pagina.classList.add("ativa");
    document.querySelectorAll(".sidebar button").forEach(botao => botao.classList.remove("ativo"));
    document.querySelectorAll(`.sidebar button[onclick*="${idPagina}"]`).forEach(botao => botao.classList.add("ativo"));
}
