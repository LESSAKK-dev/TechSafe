let idiomaAtual = localStorage.getItem("idioma") || "pt";
let vozAtivada = true;
const API_URL = "http://localhost:3000/chat";
let historicoMensagens = [{ role: "system", content: "Você é um assistente especializado em bem-estar, saúde mental e qualidade de vida. Responda no idioma escolhido, com boa gramática, parágrafos claros e listas quando necessário. Não substitua profissionais de saúde." }];
