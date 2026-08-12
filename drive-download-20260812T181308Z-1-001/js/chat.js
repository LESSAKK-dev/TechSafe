function escaparHTML(texto) {
    const div = document.createElement("div");
    div.textContent = texto;
    return div.innerHTML;
}


function formatarResposta(texto) {
    return escaparHTML(texto.trim())
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/\n/g, "<br>");
}


function atualizarMensagemInicial(idioma) {

    const chat = document.querySelector(".chat-mensagens");

    if (!chat) return;

    chat.innerHTML = idioma === "en"

        ? `<div class="mensagem ia">
            👋 <strong>Hello! I'm your TechSafe assistant.</strong><br><br>
            I can help with mental health, stress, anxiety, sleep and healthy habits.<br><br>
            How can I help you today?
          </div>`

        : `<div class="mensagem ia">
            👋 <strong>Olá! Sou o assistente do TechSafe.</strong><br><br>
            Posso ajudar com saúde mental, estresse, ansiedade, sono e hábitos saudáveis.<br><br>
            Como posso ajudar você hoje?
          </div>`;
}


function adicionarMensagem(texto, tipo) {

    const chat = document.querySelector(".chat-mensagens");

    if (!chat) return;

    const mensagem = document.createElement("div");

    mensagem.className = `mensagem ${tipo}`;

    mensagem.innerHTML =
        tipo === "ia"
            ? formatarResposta(texto)
            : escaparHTML(texto);

    chat.appendChild(mensagem);

    chat.scrollTop = chat.scrollHeight;

    return mensagem;
}


async function gerarCodigo() {

    const input =
        document.querySelector(".caixa-texto");

    if (!input) return;

    const texto = input.value.trim();

    if (!texto) return;


    // Mostra a mensagem do usuário

    adicionarMensagem(
        texto,
        "usuario"
    );

    input.value = "";


    // Salva no histórico

    historicoMensagens.push({

        role: "user",

        content: texto

    });


    // Mensagem temporária

    const carregando =
        adicionarMensagem(
            "Digitando...",
            "ia"
        );


    try {

        const dados =
            await perguntarIA(
                historicoMensagens
            );


        const respostaIA =
            dados?.choices?.[0]?.message?.content;


        if (!respostaIA) {

            throw new Error(
                "A IA não retornou uma resposta."
            );

        }


        historicoMensagens.push({

            role: "assistant",

            content: respostaIA

        });


        carregando.innerHTML =
            formatarResposta(
                respostaIA
            );


        falarTexto(
            respostaIA.replace(
                /[\*\_#\`]/g,
                ""
            )
        );


    } catch (erro) {

        console.error(
            "Erro ao conectar com a IA:",
            erro
        );


        carregando.innerHTML =
            idiomaAtual === "en"

                ? "❌ Unable to connect to the AI."

                : "❌ Não foi possível conectar à inteligência artificial.";

    }


    const chat =
        document.querySelector(
            ".chat-mensagens"
        );

    if (chat) {

        chat.scrollTop =
            chat.scrollHeight;

    }

}


function iniciarChat() {

    atualizarMensagemInicial(
        idiomaAtual
    );


    const botao =
        document.querySelector(
            ".botao-gerar"
        );


    const input =
        document.querySelector(
            ".caixa-texto"
        );


    if (!botao || !input) {

        console.error(
            "Elementos do chat não encontrados."
        );

        return;

    }


    botao.addEventListener(
        "click",
        gerarCodigo
    );


    input.addEventListener(
        "keydown",
        evento => {

            if (evento.key === "Enter") {

                evento.preventDefault();

                gerarCodigo();

            }

        }
    );

}