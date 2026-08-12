const GROQ_API_KEY = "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";

const GROQ_URL =
    "https://api.groq.com/openai/v1/chat/completions";

async function perguntarIA(messages) {
    const resposta = await fetch(GROQ_URL, {
        method: "POST",

        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${GROQ_API_KEY}`
        },

        body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: messages,
            temperature: 0.7,
            max_completion_tokens: 1024
        })
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
        console.error("Erro da Groq:", dados);

        throw new Error(
            dados?.error?.message ||
            "Erro ao conectar com a Groq."
        );
    }

    return dados;
}