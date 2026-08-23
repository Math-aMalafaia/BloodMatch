import { useState } from "react";
import "./Chat.css";

const API_BASE_URL = import.meta.env.VITE_API_URL || "";

interface ChatMessage {
    role: "user" | "assistant";
    text: string;
}

interface DonationChatProps {
    context?: string;
}

/**
 * Respostas prontas usadas quando o backend/Gemini está fora do ar.
 * Cobrem as dúvidas mais comuns por palavra-chave. Se nada bater,
 * cai numa resposta genérica.
 */
const fallbackAnswers: { keywords: string[]; reply: string }[] = [
    {
        keywords: ["idade", "anos", "menor"],
        reply: "Para doar sangue, é preciso ter entre 16 e 69 anos. Menores de 18 precisam de autorização do responsável legal.",
    },
    {
        keywords: ["peso", "kg", "quilo"],
        reply: "O peso mínimo para doação é 50kg.",
    },
    {
        keywords: ["tatuagem", "piercing", "procedimento"],
        reply: "Quem fez tatuagem, piercing ou procedimento estético precisa aguardar 12 meses antes de doar.",
    },
    {
        keywords: ["álcool", "alcool", "bebida", "beber"],
        reply: "É necessário esperar pelo menos 12 horas após consumir bebida alcoólica antes de doar.",
    },
    {
        keywords: ["gripe", "resfriado", "febre", "doente", "doença"],
        reply: "Sintomas de gripe, resfriado ou febre impedem a doação até você estar totalmente recuperado.",
    },
    {
        keywords: ["intervalo", "última vez", "ultima vez", "doei", "quando posso doar de novo"],
        reply: "O intervalo mínimo entre doações costuma ser de 2 meses para homens e 3 meses para mulheres, mas confirme com o hemocentro, pois pode variar.",
    },
    {
        keywords: ["documento", "identidade", "rg"],
        reply: "Leve um documento oficial com foto no dia da doação.",
    },
    {
        keywords: ["jejum", "comer", "alimentado", "comida"],
        reply: "É importante estar alimentado antes de doar — evite jejum e alimentos muito gordurosos nas horas anteriores.",
    },
];

function getLocalChatReply(message: string): string {
    const normalized = message.toLowerCase();

    const match = fallbackAnswers.find((item) =>
        item.keywords.some((keyword) => normalized.includes(keyword))
    );

    if (match) {
        return match.reply;
    }

    return "No momento estou sem conexão com a IA, então só consigo responder dúvidas básicas sobre o quiz (idade, peso, tatuagem, álcool, sintomas, documento, jejum, intervalo entre doações). Para outras perguntas, confira o checklist acima ou fale com os profissionais do hemocentro.";
}

export default function DonationChat({ context }: DonationChatProps) {
    const [messages, setMessages] = useState<ChatMessage[]>([
        {
            role: "assistant",
            text: "Oi! Pode me perguntar qualquer coisa sobre o quiz ou sobre a doação de sangue.",
        },
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSend() {
        const trimmed = input.trim();
        if (!trimmed || loading) return;

        const updatedMessages: ChatMessage[] = [
            ...messages,
            { role: "user", text: trimmed },
        ];

        setMessages(updatedMessages);
        setInput("");
        setLoading(true);

        try {
            const response = await fetch(`${API_BASE_URL}/api/chat`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    message: trimmed,
                    history: updatedMessages,
                    context,
                }),
            });

            if (!response.ok) {
                throw new Error("Backend respondeu com erro.");
            }

            const data = await response.json();

            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    text: data.reply || "Não consegui responder agora, tenta de novo.",
                },
            ]);
        } catch (error) {
            console.warn(
                "Não foi possível falar com o backend, usando resposta local:",
                error
            );

            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    text: getLocalChatReply(trimmed),
                },
            ]);
        } finally {
            setLoading(false);
        }
    }

    function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
        if (event.key === "Enter") {
            handleSend();
        }
    }

    return (
        <div className="donation-chat">
            <div className="chat-messages">
                {messages.map((message, index) => (
                    <div
                        key={index}
                        className={`chat-bubble ${message.role}`}
                    >
                        {message.text}
                    </div>
                ))}

                {loading && (
                    <div className="chat-bubble assistant loading">
                        Digitando...
                    </div>
                )}
            </div>

            <div className="chat-input-row">
                <input
                    type="text"
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Digite sua dúvida..."
                />

                <button onClick={handleSend} disabled={loading}>
                    Enviar
                </button>
            </div>
        </div>
    );
}