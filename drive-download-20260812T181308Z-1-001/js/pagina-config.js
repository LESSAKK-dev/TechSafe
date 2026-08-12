const TEMAS_SITE = {
    azul: { inicio: '#1f3fcc', fim: '#16b8f7', principal: '#2563eb' },
    verde: { inicio: '#14532d', fim: '#22c55e', principal: '#16a34a' },
    roxo: { inicio: '#4c1d95', fim: '#8b5cf6', principal: '#7c3aed' },
    vermelho: { inicio: '#7f1d1d', fim: '#ef4444', principal: '#dc2626' },
    escuro: { inicio: '#111827', fim: '#1f2937', principal: '#374151' }
};

const TRADUCOES_PAGINAS = {
    pt: {
        sobre: {
            titulo: 'TechSafe',
            subtitulo: 'Tecnologia a serviço da segurança, saúde mental e bem-estar no ambiente de trabalho.',
            quemSomos: 'Quem Somos',
            quemSomosTexto: 'A TechSafe é uma iniciativa tecnológica criada para promover ambientes de trabalho mais seguros, saudáveis e produtivos. Nossa plataforma combina inovação e acessibilidade para auxiliar empresas e colaboradores a desenvolverem hábitos mais saudáveis e uma cultura organizacional voltada ao bem-estar.',
            projeto: 'Nosso Projeto',
            projetoTexto: 'O projeto TechSafe reúne diferentes recursos digitais voltados à educação, prevenção e qualidade de vida. Entre eles estão um assistente virtual de bem-estar e um jogo educativo que ensina práticas de segurança no trabalho de forma interativa.',
            missao: 'Missão',
            missaoTexto: 'Utilizar a tecnologia para melhorar a qualidade de vida dos trabalhadores, promovendo segurança, saúde mental e desenvolvimento pessoal.',
            visao: 'Visão',
            visaoTexto: 'Tornar-se referência em soluções tecnológicas voltadas ao bem-estar corporativo e à prevenção de riscos no ambiente de trabalho.',
            valores: 'Valores',
            dadosTitulo: 'Dados Relevantes',
            dadosSubtitulo: 'Por que a TechSafe é importante?',
            dadosTexto: 'A segurança e a saúde mental dos trabalhadores são desafios globais. A TechSafe nasceu para utilizar a tecnologia como ferramenta de prevenção, educação e promoção do bem-estar.',
            valor1: 'Inovação', valor2: 'Responsabilidade Social', valor3: 'Segurança', valor4: 'Bem-estar', valor5: 'Inclusão', valor6: 'Ética',
            dadoNumero1: '2,3 Milhões',
            dado1: 'Pessoas perdem a vida todos os anos devido a acidentes e doenças relacionadas ao trabalho.',
            dado2: 'Dos profissionais afirmam que a saúde mental afeta diretamente seu desempenho e produtividade.',
            dado3: 'Da população economicamente ativa enfrenta transtornos mentais durante a vida profissional.',
            fonte1: 'Fonte: OIT', fonte2: 'Bem-estar gera resultados', fonte3: 'Cuidar da mente é essencial',
            voltar: '← Voltar para o Início'
        },
        contato: {
            titulo: 'Contato',
            subtitulo: 'Informações da instituição parceira do projeto TechSafe.',
            escolaTitulo: '🏫 Colégio Estadual Professora Marli Queiroz Azevedo',
            escolaTexto: 'Instituição de ensino localizada no bairro Vitória Régia, em Curitiba, contribuindo para a formação educacional e cidadã de seus estudantes.',
            localizacao: '📍 Localização',
            contatoTitulo: '📞 Contato',
            telefone: 'Telefone', email: 'E-mail', rede: 'Rede', redeTexto: 'Estadual',
            sobreInstituicao: '🎓 Sobre a Instituição',
            sobreTexto: 'O Colégio Estadual Professora Marli Queiroz Azevedo atende estudantes da região do Vitória Régia e busca promover educação de qualidade, inclusão social e desenvolvimento humano.',
            voltar: '← Voltar para o Início'
        }
    },
    en: {
        sobre: {
            titulo: 'TechSafe',
            subtitulo: 'Technology serving workplace safety, mental health and well-being.',
            quemSomos: 'Who We Are',
            quemSomosTexto: 'TechSafe is a technological initiative created to promote safer, healthier and more productive workplaces. Our platform combines innovation and accessibility to help companies and employees develop healthier habits and a well-being-oriented organizational culture.',
            projeto: 'Our Project',
            projetoTexto: 'The TechSafe project brings together digital resources focused on education, prevention and quality of life, including a virtual well-being assistant and an educational game about workplace safety.',
            missao: 'Mission',
            missaoTexto: 'Use technology to improve workers’ quality of life by promoting safety, mental health and personal development.',
            visao: 'Vision',
            visaoTexto: 'To become a reference in technological solutions focused on corporate well-being and workplace risk prevention.',
            valores: 'Values',
            dadosTitulo: 'Relevant Data',
            dadosSubtitulo: 'Why is TechSafe important?',
            dadosTexto: 'Workplace safety and mental health are global challenges. TechSafe was created to use technology as a tool for prevention, education and well-being promotion.',
            valor1: 'Innovation', valor2: 'Social Responsibility', valor3: 'Safety', valor4: 'Well-being', valor5: 'Inclusion', valor6: 'Ethics',
            dadoNumero1: '2.3 Million',
            dado1: 'People lose their lives every year due to work-related accidents and illnesses.',
            dado2: 'Professionals say mental health directly affects their performance and productivity.',
            dado3: 'Of the working population experiences mental health disorders during their professional lives.',
            fonte1: 'Source: ILO', fonte2: 'Well-being drives results', fonte3: 'Mental health matters',
            voltar: '← Back to Home'
        },
        contato: {
            titulo: 'Contact',
            subtitulo: 'Information about TechSafe’s partner institution.',
            escolaTitulo: '🏫 Marli Queiroz Azevedo State School',
            escolaTexto: 'An educational institution located in the Vitória Régia neighborhood of Curitiba, contributing to the educational and civic development of its students.',
            localizacao: '📍 Location',
            contatoTitulo: '📞 Contact',
            telefone: 'Phone', email: 'Email', rede: 'Network', redeTexto: 'State School',
            sobreInstituicao: '🎓 About the Institution',
            sobreTexto: 'Marli Queiroz Azevedo State School serves students from the Vitória Régia region and seeks to promote quality education, social inclusion and human development.',
            voltar: '← Back to Home'
        }
    }
};

function obterTemaPersonalizadoPagina() {
    try {
        const tema = JSON.parse(localStorage.getItem('temaPersonalizado'));
        if (tema?.inicio && tema?.fim && tema?.principal) return tema;
    } catch (_) {}
    return TEMAS_SITE.azul;
}

function aplicarTemaPagina() {
    const salvo = localStorage.getItem('tema') || 'azul';
    const tema = salvo === 'personalizado' ? obterTemaPersonalizadoPagina() : (TEMAS_SITE[salvo] || TEMAS_SITE.azul);

    document.documentElement.style.setProperty('--bg-inicio', tema.inicio);
    document.documentElement.style.setProperty('--bg-fim', tema.fim);
    document.documentElement.style.setProperty('--cor-site', tema.principal);
    document.documentElement.style.setProperty('--cor-prompt', tema.principal);
    document.documentElement.dataset.tema = TEMAS_SITE[salvo] ? salvo : (salvo === 'personalizado' ? 'personalizado' : 'azul');
}

function aplicarIdiomaPagina() {
    const idioma = localStorage.getItem('idioma') === 'en' ? 'en' : 'pt';
    const pagina = document.body.dataset.pagina;
    const textos = TRADUCOES_PAGINAS[idioma]?.[pagina];

    document.documentElement.lang = idioma === 'en' ? 'en' : 'pt-BR';

    if (!textos) return;

    document.querySelectorAll('[data-about], [data-contact]').forEach(elemento => {
        const chave = elemento.dataset.about || elemento.dataset.contact;
        if (textos[chave] !== undefined) {
            elemento.textContent = textos[chave];
        }
    });
}

function aplicarConfiguracoesPagina() {
    aplicarTemaPagina();
    aplicarIdiomaPagina();
}

window.addEventListener('DOMContentLoaded', aplicarConfiguracoesPagina);

window.addEventListener('storage', evento => {
    if (evento.key === 'tema') aplicarTemaPagina();
    if (evento.key === 'idioma') aplicarIdiomaPagina();
});
