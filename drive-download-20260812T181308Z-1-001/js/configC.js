const temasSite = {
    azul: {
        inicio: "#1f3fcc",
        fim: "#16b8f7",
        principal: "#2563eb"
    },
    verde: {
        inicio: "#14532d",
        fim: "#22c55e",
        principal: "#16a34a"
    },
    roxo: {
        inicio: "#4c1d95",
        fim: "#8b5cf6",
        principal: "#7c3aed"
    },
    vermelho: {
        inicio: "#7f1d1d",
        fim: "#ef4444",
        principal: "#dc2626"
    },
    escuro: {
        inicio: "#111827",
        fim: "#1f2937",
        principal: "#374151"
    }
};

window.addEventListener("load", () => {

    const temaSalvo =
        localStorage.getItem("tema") || "azul";

    let tema = temasSite[temaSalvo];

    if (temaSalvo === 'personalizado') {
        try {
            const personalizado = JSON.parse(localStorage.getItem('temaPersonalizado'));
            if (personalizado?.inicio && personalizado?.fim && personalizado?.principal) tema = personalizado;
        } catch (_) {}
    }

    tema = tema || temasSite.azul;

    document.documentElement.style.setProperty(
        "--bg-inicio",
        tema.inicio
    );

    document.documentElement.style.setProperty(
        "--bg-fim",
        tema.fim
    );

    document.documentElement.style.setProperty(
        "--cor-site",
        tema.principal
    );

});

const traducoesContato = {

    pt: {
        titulo: "Contato",
        subtitulo: "Informações da instituição parceira do projeto TechSafe.",

        escolaTitulo: "🏫 Colégio Estadual Professora Marli Queiroz Azevedo",

        escolaTexto: "Instituição de ensino localizada no bairro Vitória Régia, em Curitiba, contribuindo para a formação educacional e cidadã de seus estudantes.",

        localizacao: "📍 Localização",

        contatoTitulo: "📞 Contato",

        telefone: "Telefone",
        email: "E-mail",
        rede: "Rede",

        redeTexto: "Estadual",

        sobreInstituicao: "🎓 Sobre a Instituição",

        sobreTexto: "O Colégio Estadual Professora Marli Queiroz Azevedo atende estudantes da região do Vitória Régia e busca promover educação de qualidade, inclusão social e desenvolvimento humano.",

        voltar: "← Voltar para o Início"

    },

    en: {
        titulo: "Contact",
        subtitulo: "Information about TechSafe's partner institution.",

        escolaTitulo: "🏫 Marli Queiroz Azevedo State School",

        escolaTexto: "An educational institution located in the Vitória Régia neighborhood of Curitiba, contributing to the educational and civic development of its students.",

        localizacao: "📍 Location",

        contatoTitulo: "📞 Contact",

        telefone: "Phone",
        email: "Email",
        rede: "Network",

        redeTexto: "State School",

        sobreInstituicao: "🎓 About the Institution",

        sobreTexto: "Marli Queiroz Azevedo State School serves students from the Vitória Régia region and seeks to promote quality education, social inclusion and human development.",

        voltar: "← Back to Home"
    }

};

function traduzirContato() {

    const idioma =
        localStorage.getItem("idioma") || "pt";

    document
        .querySelectorAll("[data-contact]")
        .forEach(elemento => {

            const chave = elemento.dataset.contact;

            if (traducoesContato[idioma]?.[chave]) {

                elemento.innerHTML =
                    traducoesContato[idioma][chave];
            }
        });
}

window.addEventListener("load", () => {

    traduzirContato();

});