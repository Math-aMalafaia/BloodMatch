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
            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    text: "Não consegui me conectar ao servidor. Verifique se o backend está rodando.",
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