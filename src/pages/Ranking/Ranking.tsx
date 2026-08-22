import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import "./Ranking.css";

interface BloodType {
    type: string;
    name: string;
    description: string;
    percentage: string;
    priority: string;
    priorityClass: string;
}

const bloodTypes: BloodType[] = [
    {
        type: "O−",
        name: "O Negativo",
        description:
            "É um tipo menos frequente e muito importante para situações de emergência, especialmente quando não há tempo para identificar o tipo sanguíneo do paciente.",
        percentage: "≈ 9%",
        priority: "Alta atenção",
        priorityClass: "high",
    },
    {
        type: "O+",
        name: "O Positivo",
        description:
            "É o tipo sanguíneo mais comum no Brasil e possui alta utilização nos hospitais, o que torna a manutenção de seu estoque especialmente importante.",
        percentage: "≈ 36%",
        priority: "Alta demanda",
        priorityClass: "high",
    },
    {
        type: "A+",
        name: "A Positivo",
        description:
            "É um dos tipos mais comuns da população e também apresenta demanda significativa nos serviços de saúde.",
        percentage: "≈ 34%",
        priority: "Alta demanda",
        priorityClass: "medium",
    },
    {
        type: "B+",
        name: "B Positivo",
        description:
            "É menos frequente que O e A, mas continua sendo importante para manter os estoques disponíveis para pacientes compatíveis.",
        percentage: "≈ 8%",
        priority: "Importante",
        priorityClass: "medium",
    },
    {
        type: "A−",
        name: "A Negativo",
        description:
            "É menos frequente que sua versão positiva e pode ser necessário para pacientes que precisam receber sangue Rh negativo.",
        percentage: "≈ 8%",
        priority: "Importante",
        priorityClass: "medium",
    },
    {
        type: "B−",
        name: "B Negativo",
        description:
            "É um dos tipos menos frequentes e, por isso, a disponibilidade de doadores é especialmente importante.",
        percentage: "≈ 1%",
        priority: "Importante",
        priorityClass: "medium",
    },
    {
        type: "AB+",
        name: "AB Positivo",
        description:
            "É um tipo menos frequente e possui características específicas de compatibilidade.",
        percentage: "≈ 3%",
        priority: "Normal",
        priorityClass: "low",
    },
    {
        type: "AB−",
        name: "AB Negativo",
        description:
            "É um dos tipos mais raros da população, tornando seus doadores importantes quando há necessidade de pacientes compatíveis.",
        percentage: "< 1%",
        priority: "Atenção",
        priorityClass: "medium",
    },
];

export default function Ranking() {
    return (
        <>
            <Header />

            <main className="ranking">

                {/* HERO */}
                <section className="ranking-hero">

                    <div className="ranking-hero-content">

                        <span className="ranking-tag">
                            🩸 RANKING DOS TIPOS SANGUÍNEOS
                        </span>

                        <h1>
                            Seu tipo sanguíneo
                            <span> importa.</span>
                        </h1>

                        <p>
                            Conheça os principais tipos sanguíneos, entenda
                            suas características e descubra por que alguns
                            tipos recebem atenção especial nas campanhas
                            de doação.
                        </p>

                    </div>

                    <div className="ranking-hero-icon">
                        🩸
                    </div>

                </section>


                {/* EXPLICAÇÃO */}
                <section className="blood-explanation">

                    <span className="section-number">
                        01
                    </span>

                    <div>

                        <h2>
                            Afinal, o que são os tipos sanguíneos?
                        </h2>

                        <p>
                            O sangue é classificado principalmente pelo sistema
                            ABO e pelo fator Rh. O sistema ABO divide os grupos
                            em A, B, AB e O, enquanto o fator Rh determina se o
                            sangue é positivo (+) ou negativo (−).
                        </p>

                        <p>
                            Combinando esses dois sistemas, temos os oito tipos
                            sanguíneos mais conhecidos:
                        </p>

                    </div>

                </section>


                {/* TIPOS */}
                <section className="blood-types">

                    <div className="section-heading">

                        <span>
                            02 — TIPOS SANGUÍNEOS
                        </span>

                        <h2>
                            Os 8 tipos de sangue
                        </h2>

                    </div>

                    <div className="blood-type-grid">

                        {bloodTypes.map((blood) => (
                            <article
                                className="blood-type-card"
                                key={blood.type}
                            >

                                <div className="blood-type-top">

                                    <div className="blood-symbol">
                                        {blood.type}
                                    </div>

                                    <span>
                                        {blood.name}
                                    </span>

                                </div>

                                <p>
                                    {blood.description}
                                </p>

                                <div className="blood-type-info">

                                    <div>
                                        <small>
                                            Frequência
                                        </small>

                                        <strong>
                                            {blood.percentage}
                                        </strong>
                                    </div>

                                    <div>
                                        <small>
                                            Status
                                        </small>

                                        <strong
                                            className={`priority ${blood.priorityClass}`}
                                        >
                                            {blood.priority}
                                        </strong>
                                    </div>

                                </div>

                            </article>
                        ))}

                    </div>

                </section>


                {/* RANKING */}
                <section className="priority-ranking">

                    <div className="section-heading">

                        <span>
                            03 — PRIORIDADE
                        </span>

                        <h2>
                            Quais tipos precisam de mais atenção?
                        </h2>

                        <p>
                            Este ranking é uma representação educativa baseada
                            na frequência populacional e na demanda observada
                            para determinados tipos. A necessidade real pode
                            mudar de acordo com os estoques de cada hemocentro.
                        </p>

                    </div>


                    <div className="ranking-list">

                        {/* 1 */}
                        <article className="ranking-item first">

                            <div className="ranking-position">
                                01
                            </div>

                            <div className="ranking-blood">
                                <strong>O−</strong>

                                <span>
                                    O Negativo
                                </span>
                            </div>

                            <div className="ranking-description">
                                <p>
                                    Alta importância em situações de emergência
                                    e baixa frequência na população.
                                </p>
                            </div>

                            <div className="ranking-status">
                                <span>
                                    ALTA ATENÇÃO
                                </span>
                            </div>

                        </article>


                        {/* 2 */}
                        <article className="ranking-item">

                            <div className="ranking-position">
                                02
                            </div>

                            <div className="ranking-blood">
                                <strong>O+</strong>

                                <span>
                                    O Positivo
                                </span>
                            </div>

                            <div className="ranking-description">
                                <p>
                                    É muito comum e possui alta utilização,
                                    fazendo com que a reposição seja importante.
                                </p>
                            </div>

                            <div className="ranking-status">
                                <span>
                                    ALTA DEMANDA
                                </span>
                            </div>

                        </article>


                        {/* 3 */}
                        <article className="ranking-item">

                            <div className="ranking-position">
                                03
                            </div>

                            <div className="ranking-blood">
                                <strong>A+</strong>

                                <span>
                                    A Positivo
                                </span>
                            </div>

                            <div className="ranking-description">
                                <p>
                                    Um dos tipos mais frequentes da população
                                    e com demanda significativa.
                                </p>
                            </div>

                            <div className="ranking-status">
                                <span>
                                    ALTA DEMANDA
                                </span>
                            </div>

                        </article>


                        {/* 4 */}
                        <article className="ranking-item">

                            <div className="ranking-position">
                                04
                            </div>

                            <div className="ranking-blood">
                                <strong>B+</strong>

                                <span>
                                    B Positivo
                                </span>
                            </div>

                            <div className="ranking-description">
                                <p>
                                    Menos frequente que O e A, mas importante
                                    para manter a compatibilidade disponível.
                                </p>
                            </div>

                            <div className="ranking-status">
                                <span>
                                    IMPORTANTE
                                </span>
                            </div>

                        </article>

                    </div>

                </section>


                {/* COMPATIBILIDADE */}
                <section className="compatibility">

                    <div className="compatibility-title">

                        <span>
                            04 — COMPATIBILIDADE
                        </span>

                        <h2>
                            Quem pode doar para quem?
                        </h2>

                        <p>
                            A compatibilidade depende do sistema ABO e do fator
                            Rh. Por isso, conhecer seu tipo sanguíneo pode ajudar
                            você a entender melhor a importância da doação.
                        </p>

                    </div>


                    <div className="compatibility-grid">

                        <div className="compatibility-card">

                            <strong>O−</strong>

                            <span>
                                Doador universal
                            </span>

                            <p>
                                As hemácias O negativo podem ser utilizadas
                                em pacientes de diferentes grupos em situações
                                específicas de emergência.
                            </p>

                        </div>


                        <div className="compatibility-card">

                            <strong>AB+</strong>

                            <span>
                                Receptor universal
                            </span>

                            <p>
                                Pessoas AB positivo podem receber hemácias
                                de diferentes grupos ABO/Rh, conforme a
                                avaliação transfusional.
                            </p>

                        </div>


                        <div className="compatibility-card">

                            <strong>O+</strong>

                            <span>
                                Alta utilização
                            </span>

                            <p>
                                Por ser um dos tipos mais comuns, o O positivo
                                possui grande importância na manutenção dos
                                estoques.
                            </p>

                        </div>

                    </div>

                </section>


                {/* AVISO */}
                <section className="ranking-warning">

                    <div className="warning-icon">
                        ℹ️
                    </div>

                    <div>

                        <h2>
                            Uma informação importante
                        </h2>

                        <p>
                            Não existe um tipo sanguíneo que seja "inútil" para
                            doação. Todos os grupos são importantes. O nível de
                            necessidade muda conforme o estoque e a demanda de
                            cada hemocentro.
                        </p>

                    </div>

                </section>


                {/* CTA */}
                <section className="ranking-cta">

                    <div>

                        <span>
                            AGORA QUE VOCÊ SABE
                        </span>

                        <h2>
                            Descubra como você
                            <br />
                            pode ajudar.
                        </h2>

                    </div>

                    <a
                        href="/doar"
                        className="ranking-button"
                    >
                        Quero doar sangue ❤️
                    </a>

                </section>

            </main>

            <Footer />
        </>
    );
}