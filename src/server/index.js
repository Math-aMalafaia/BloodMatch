require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Textos das perguntas, na mesma ordem/ids usados no frontend.
// Mantemos isso aqui pra montar um prompt legível pro Gemini.
const questionLabels = {
    age: "Tem entre 16 e 69 anos",
    weight: "Pesa 50kg ou mais",
    feelingWell: "Está se sentindo bem, sem gripe/resfriado/febre",
    slept: "Dormiu pelo menos 6 horas na última noite",
    ate: "Está alimentado (não em jejum)",
    tattoo: "Fez tatuagem/piercing/procedimento estético nos últimos 12 meses",
    alcohol: "Ingeriu álcool nas últimas 12 horas",
    recentDonation: "Doou sangue nos últimos 2 meses",
};

app.post("/api/eligibility", async (req, res) => {
    try {
        const { answers } = req.body;

        if (!answers) {
            return res.status(400).json({ error: "Respostas não enviadas." });
        }

        const answersText = Object.entries(answers)
            .map(([id, value]) => {
                const label = questionLabels[id] || id;
                const resposta = value === "yes" ? "Sim" : "Não";
                return `- ${label}: ${resposta}`;
            })
            .join("\n");

        const prompt = `
Você é um assistente educativo de um site sobre doação de sangue (projeto escolar).
Com base nas respostas abaixo, diga se a pessoa parece apta a doar sangue hoje.

Respostas:
${answersText}

Responda APENAS em JSON, sem markdown, no formato:
{"eligible": true ou false, "reasons": ["motivo 1", "motivo 2"]}

Se "eligible" for true, "reasons" deve ser uma lista vazia.
Seja direto e use linguagem simples, em português.
`;

        const model = genAI.getGenerativeModel({ model: "gemini-3.6-flash" });
        const result = await model.generateContent(prompt);
        const text = result.response.text().trim();

        const cleaned = text.replace(/```json|```/g, "").trim();
        const parsed = JSON.parse(cleaned);

        res.json(parsed);
    } catch (error) {
        console.error("Erro ao avaliar aptidão:", error);
        res.status(500).json({
            error: "Não foi possível avaliar agora. Tente novamente.",
        });
    }
});

app.post("/api/chat", async (req, res) => {
    try {
        const { message, history, context } = req.body;

        if (!message) {
            return res.status(400).json({ error: "Mensagem não enviada." });
        }

        const systemInstruction = `
Você é o assistente de dúvidas do site BloodMatch, sobre doação de sangue.
Responda de forma curta, clara e simpática, em português.
Se a pergunta envolver uma condição de saúde específica da pessoa, oriente
a confirmar com os profissionais do hemocentro, pois a avaliação final
sempre é feita lá durante a triagem presencial. Não invente informações
médicas que você não tem certeza.
${context ? `\nContexto do quiz que a pessoa respondeu:\n${context}` : ""}
`.trim();

        const model = genAI.getGenerativeModel({
            model: "gemini-3.6-flash",
            systemInstruction,
        });

        // O Gemini exige que o histórico comece com uma mensagem do
        // usuário. Nosso chat sempre abre com uma saudação automática
        // do assistente (role "model"), então removemos qualquer
        // mensagem no início do histórico até chegar na primeira do
        // usuário.
        const rawHistory = (history || []).slice(0, -1);
        const firstUserIndex = rawHistory.findIndex(
            (entry) => entry.role === "user"
        );
        const trimmedHistory =
            firstUserIndex === -1 ? [] : rawHistory.slice(firstUserIndex);

        const chat = model.startChat({
            history: trimmedHistory.map((entry) => ({
                role: entry.role === "assistant" ? "model" : "user",
                parts: [{ text: entry.text }],
            })),
        });

        const result = await chat.sendMessage(message);
        const reply = result.response.text().trim();

        res.json({ reply });
    } catch (error) {
        console.error("Erro no chat:", error);
        res.status(500).json({
            error: "Não foi possível responder agora. Tente novamente.",
        });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});