import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import Checklist from "../Checklist/Checklist";
import "./Donate.css";

export default function Donate() {
    return (
        <>
            <Header />

            <main className="donate">

                {/* HERO */}
                <section className="donate-hero">
                    <div className="donate-hero-content">

                        <span className="donate-tag">
                            🩸 ÁREA DE DOAÇÃO
                        </span>

                        <h1>
                            Entenda como funciona a
                            <span> doação de sangue.</span>
                        </h1>

                        <p>
                            Doar sangue é um processo seguro, realizado por
                            profissionais capacitados e dividido em algumas
                            etapas. Conheça cada uma delas antes de realizar
                            sua doação.
                        </p>

                    </div>

                    <div className="donate-hero-icon">
                        🩸
                    </div>
                </section>


                {/* INTRODUÇÃO */}
                <section className="donate-introduction">

                    <span className="section-number">
                        01
                    </span>

                    <div>
                        <h2>
                            O que acontece quando você doa?
                        </h2>

                        <p>
                            Quando uma pessoa decide doar sangue, ela passa
                            primeiro por uma etapa de cadastro e avaliação.
                            Depois, se estiver apta, realiza a coleta com
                            acompanhamento de profissionais de saúde.
                        </p>

                        <p>
                            Todo o processo é pensado para preservar a
                            segurança tanto do doador quanto das pessoas
                            que receberão o sangue.
                        </p>
                    </div>

                </section>


                {/* ETAPAS */}
                <section className="donation-process">

                    <div className="process-title">

                        <span>
                            02 — O PROCESSO
                        </span>

                        <h2>
                            Da chegada até a doação.
                        </h2>

                        <p>
                            Conheça as principais etapas de uma doação
                            de sangue.
                        </p>

                    </div>


                    <div className="process-grid">

                        {/* ETAPA 1 */}
                        <article className="process-card">

                            <div className="process-number">
                                01
                            </div>

                            <div className="process-icon">
                                📝
                            </div>

                            <h3>
                                Cadastro
                            </h3>

                            <p>
                                Seus dados são registrados para iniciar
                                o atendimento e identificar o doador.
                            </p>

                        </article>


                        {/* ETAPA 2 */}
                        <article className="process-card">

                            <div className="process-number">
                                02
                            </div>

                            <div className="process-icon">
                                🩺
                            </div>

                            <h3>
                                Triagem
                            </h3>

                            <p>
                                A equipe realiza uma avaliação para verificar
                                se a pessoa está apta para realizar a doação.
                            </p>

                        </article>


                        {/* ETAPA 3 */}
                        <article className="process-card">

                            <div className="process-number">
                                03
                            </div>

                            <div className="process-icon">
                                🩸
                            </div>

                            <h3>
                                Coleta
                            </h3>

                            <p>
                                O sangue é coletado por profissionais
                                capacitados utilizando materiais adequados.
                            </p>

                        </article>


                        {/* ETAPA 4 */}
                        <article className="process-card">

                            <div className="process-number">
                                04
                            </div>

                            <div className="process-icon">
                                ❤️
                            </div>

                            <h3>
                                Recuperação
                            </h3>

                            <p>
                                Após a coleta, o doador recebe orientações
                                e permanece em observação por um período.
                            </p>

                        </article>

                    </div>

                </section>


                {/* ANTES DA DOAÇÃO */}
                <section className="before-donation">

                    <div className="before-content">

                        <span className="section-number">
                            03
                        </span>

                        <h2>
                            Antes de doar
                        </h2>

                        <p>
                            Algumas atitudes podem ajudar você a chegar
                            melhor preparado para o momento da doação.
                        </p>

                    </div>


                    <div className="before-list">

                        <div className="before-item">
                            <span>✓</span>

                            <div>
                                <h3>
                                    Esteja bem
                                </h3>

                                <p>
                                    A doação deve ser realizada quando você
                                    estiver se sentindo bem.
                                </p>
                            </div>
                        </div>


                        <div className="before-item">
                            <span>✓</span>

                            <div>
                                <h3>
                                    Esteja alimentado
                                </h3>

                                <p>
                                    Siga as orientações do hemocentro sobre
                                    alimentação antes da doação.
                                </p>
                            </div>
                        </div>


                        <div className="before-item">
                            <span>✓</span>

                            <div>
                                <h3>
                                    Leve um documento
                                </h3>

                                <p>
                                    Tenha um documento oficial de identificação
                                    conforme solicitado pelo local.
                                </p>
                            </div>
                        </div>


                        <div className="before-item">
                            <span>✓</span>

                            <div>
                                <h3>
                                    Tire suas dúvidas
                                </h3>

                                <p>
                                    Converse com os profissionais responsáveis
                                    caso tenha alguma dúvida sobre a doação.
                                </p>
                            </div>
                        </div>

                    </div>

                </section>


                {/* IMPORTANTE */}
                <section className="donate-warning">

                    <div className="warning-icon">
                        ℹ️
                    </div>

                    <div>
                        <h2>
                            Importante
                        </h2>

                        <p>
                            As condições para doação podem variar de acordo
                            com o serviço de saúde. A avaliação realizada
                            pelos profissionais do hemocentro é que determina
                            se uma pessoa está apta a doar.
                        </p>
                    </div>

                </section>


                {/* CTA */}
                <section className="donate-cta">

                    <div>
                        <span>
                            PRÓXIMO PASSO
                        </span>

                        <h2>
                            Quer descobrir mais sobre
                            <br />
                            a preparação para doar?
                        </h2>
                    </div>

                    <a
                        href="#checklist"
                        className="donate-button"
                    >
                        Ver checklist →
                    </a>

                </section>


                {/* CHECKLIST + QUIZ DE APTIDÃO */}
                <Checklist />

            </main>

            <Footer />
        </>
    );
}