import { useState } from "react";
import Chat from "../Chat/Chat";
import "./Checklist.css";

/* ------------------------------------------------------------------ */
/* CHECKLIST ESTÁTICO — requisitos principais exibidos antes do quiz  */
/* ------------------------------------------------------------------ */

interface ChecklistItem {
    text: string;
}

const checklistItems: ChecklistItem[] = [
    { text: "Ter entre 16 e 69 anos (menores de 18 precisam de autorização do responsável)." },
    { text: "Pesar 50kg ou mais." },
    { text: "Estar se sentindo bem, sem gripe, resfriado ou febre." },
    { text: "Ter dormido pelo menos 6 horas na noite anterior." },
    { text: "Estar alimentado, evitando alimentos gordurosos antes da doação." },
    { text: "Levar um documento oficial com foto." },
    { text: "Não ter feito tatuagem, piercing ou procedimento estético nos últimos 12 meses." },
    { text: "Não ter ingerido bebida alcoólica nas últimas 12 horas." },
];

/* ------------------------------------------------------------------ */
/* QUIZ — cada pergunta indica se "Sim" é bom (required) ou           */
/* ruim (blocking) para a aptidão                                     */
/* ------------------------------------------------------------------ */

type AnswerValue = "yes" | "no" | null;

interface Question {
    id: string;
    text: string;
    kind: "required" | "blocking";
    reasonIfFailed: string;
}

const questions: Question[] = [
    {
        id: "age",
        text: "Você tem entre 16 e 69 anos?",
        kind: "required",
        reasonIfFailed: "Fora da faixa etária permitida para doação (16 a 69 anos).",
    },
    {
        id: "weight",
        text: "Você pesa 50kg ou mais?",
        kind: "required",
        reasonIfFailed: "Peso abaixo do mínimo necessário (50kg).",
    },
    {
        id: "feelingWell",
        text: "Você está se sentindo bem, sem gripe, resfriado ou febre?",
        kind: "required",
        reasonIfFailed: "Sintomas de gripe, resfriado ou febre impedem a doação no momento.",
    },
    {
        id: "slept",
        text: "Você dormiu pelo menos 6 horas na última noite?",
        kind: "required",
        reasonIfFailed: "É recomendado ter dormido bem antes de doar.",
    },
    {
        id: "ate",
        text: "Você está alimentado (não está em jejum)?",
        kind: "required",
        reasonIfFailed: "É necessário estar alimentado antes da doação.",
    },
    {
        id: "tattoo",
        text: "Você fez tatuagem, piercing ou procedimento estético nos últimos 12 meses?",
        kind: "blocking",
        reasonIfFailed: "Procedimentos recentes exigem um período de espera de 12 meses.",
    },
    {
        id: "alcohol",
        text: "Você ingeriu bebida alcoólica nas últimas 12 horas?",
        kind: "blocking",
        reasonIfFailed: "É necessário aguardar 12 horas após o consumo de álcool.",
    },
    {
        id: "recentDonation",
        text: "Você já doou sangue nos últimos 2 meses?",
        kind: "blocking",
        reasonIfFailed: "É necessário respeitar o intervalo mínimo entre doações.",
    },
];

interface EligibilityResult {
    eligible: boolean;
    reasons: string[];
}

/**
 * Em desenvolvimento local, deixe API_BASE_URL vazio — o proxy do
 * Vite (vite.config.ts) redireciona /api para o backend local.
 * Em produção (Netlify), defina VITE_API_URL com a URL pública do
 * backend no Render, ex: https://seu-projeto.onrender.com
 */
const API_BASE_URL = import.meta.env.VITE_API_URL || "";

/**
 * Envia as respostas para o backend, que consulta o Gemini e devolve
 * se a pessoa está apta. Se o backend estiver fora do ar (ex: você
 * esqueceu de rodar `node index.js`), cai num cálculo local simples
 * como fallback, só pra não travar a demonstração.
 */
async function getEligibilityResult(
    answers: Record<string, AnswerValue>
): Promise<EligibilityResult> {
    try {
        const response = await fetch(`${API_BASE_URL}/api/eligibility`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ answers }),
        });

        if (!response.ok) {
            throw new Error("Backend respondeu com erro.");
        }

        return (await response.json()) as EligibilityResult;
    } catch (error) {
        console.warn(
            "Não foi possível falar com o backend, usando avaliação local:",
            error
        );
        return getLocalEligibilityResult(answers);
    }
}

function getLocalEligibilityResult(
    answers: Record<string, AnswerValue>
): EligibilityResult {
    const reasons: string[] = [];

    questions.forEach((question) => {
        const answer = answers[question.id];

        const failed =
            (question.kind === "required" && answer === "no") ||
            (question.kind === "blocking" && answer === "yes");

        if (failed) {
            reasons.push(question.reasonIfFailed);
        }
    });

    return {
        eligible: reasons.length === 0,
        reasons,
    };
}

export default function EligibilityCheck() {
    const [showQuiz, setShowQuiz] = useState(false);
    const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
    const [result, setResult] = useState<EligibilityResult | null>(null);
    const [loading, setLoading] = useState(false);
    const [showChat, setShowChat] = useState(false);

    const allAnswered = questions.every((q) => answers[q.id] !== undefined && answers[q.id] !== null);

    function handleAnswer(id: string, value: AnswerValue) {
        setAnswers((prev) => ({ ...prev, [id]: value }));
        setResult(null);
    }

    async function handleSubmit() {
        setLoading(true);
        const evaluation = await getEligibilityResult(answers);
        setResult(evaluation);
        setLoading(false);
    }

    function handleRestart() {
        setAnswers({});
        setResult(null);
        setShowChat(false);
    }

    const chatContext = result
        ? `Resultado do quiz: ${
              result.eligible ? "apto" : "não apto"
          }. Motivos: ${
              result.reasons.length > 0 ? result.reasons.join("; ") : "nenhum"
          }.`
        : undefined;

    return (
        <section id="checklist" className="eligibility">

            {/* CHECKLIST */}
            <div className="section-heading">
                <span>04 — CHECKLIST</span>
                <h2>Antes de começar, confira o básico</h2>
                <p>
                    Estes são os principais requisitos para doar sangue.
                    Depois de conferir, responda o quiz rápido para saber
                    se você está apto.
                </p>
            </div>

            <ul className="checklist-list">
                {checklistItems.map((item, index) => (
                    <li key={index}>
                        <span>✓</span>
                        <p>{item.text}</p>
                    </li>
                ))}
            </ul>

            {!showQuiz && (
                <button
                    className="eligibility-button"
                    onClick={() => setShowQuiz(true)}
                >
                    Responder o quiz de aptidão →
                </button>
            )}

            {/* QUIZ */}
            {showQuiz && (
                <div className="eligibility-quiz">

                    <h3>Quiz de aptidão</h3>
                    <p>
                        Responda com base em como você está agora e no que
                        leu acima.
                    </p>

                    <div className="quiz-list">
                        {questions.map((question) => (
                            <div className="quiz-item" key={question.id}>
                                <p>{question.text}</p>

                                <div className="quiz-options">
                                    <button
                                        className={
                                            answers[question.id] === "yes" ? "active" : ""
                                        }
                                        onClick={() => handleAnswer(question.id, "yes")}
                                    >
                                        Sim
                                    </button>

                                    <button
                                        className={
                                            answers[question.id] === "no" ? "active" : ""
                                        }
                                        onClick={() => handleAnswer(question.id, "no")}
                                    >
                                        Não
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button
                        className="eligibility-button"
                        disabled={!allAnswered || loading}
                        onClick={handleSubmit}
                    >
                        {loading ? "Avaliando..." : "Ver resultado"}
                    </button>

                    {/* RESULTADO */}
                    {result && (
                        <div
                            className={`eligibility-result ${
                                result.eligible ? "eligible" : "not-eligible"
                            }`}
                        >
                            <h3>
                                {result.eligible
                                    ? "Você provavelmente está apto para doar 🎉"
                                    : "No momento, você pode não estar apto"}
                            </h3>

                            {!result.eligible && (
                                <ul>
                                    {result.reasons.map((reason, index) => (
                                        <li key={index}>{reason}</li>
                                    ))}
                                </ul>
                            )}

                            <p className="eligibility-disclaimer">
                                Este resultado é apenas uma orientação inicial.
                                A avaliação final sempre é feita pelos
                                profissionais do hemocentro no momento da
                                triagem.
                            </p>

                            <div className="eligibility-result-actions">
                                <button
                                    className="eligibility-button secondary"
                                    onClick={handleRestart}
                                >
                                    Refazer o quiz
                                </button>

                                {!showChat && (
                                    <button
                                        className="eligibility-button"
                                        onClick={() => setShowChat(true)}
                                    >
                                        Tirar dúvidas 💬
                                    </button>
                                )}
                            </div>

                            {showChat && <Chat context={chatContext} />}
                        </div>
                    )}

                </div>
            )}

        </section>
    );
}