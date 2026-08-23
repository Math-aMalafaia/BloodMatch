import { Link } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import "./Home.css";

export default function Home() {
    return (
        <>
            <Header />

            <main className="home">

                {/* Hero */}
                <section className="home-hero">
                    <div className="hero-content">
                        <span className="hero-tag">
                            🩸 BLOODMATCH
                        </span>

                        <h1>
                            Uma pequena atitude.
                            <span> Um grande impacto.</span>
                        </h1>

                        <p>
                            Doar sangue é um ato de solidariedade que pode
                            ajudar pessoas em momentos que elas mais precisam.
                            O BloodMatch foi criado para incentivar e facilitar
                            o acesso à informação sobre a doação de sangue.
                        </p>

                        <Link to="/doar" className="hero-button">
                            Quero doar sangue ❤️
                        </Link>
                    </div>

                    <div className="hero-image">
                        <div className="blood-circle">
                            🩸
                        </div>
                    </div>
                </section>

                {/* O que é doação */}
                <section className="home-section">
                    <div className="section-title">
                        <span>01</span>

                        <div>
                            <h2>O que é a doação de sangue?</h2>

                            <p>
                                A doação de sangue é um procedimento voluntário
                                no qual uma pessoa saudável fornece uma quantidade
                                de sangue para que ele possa ser utilizado no
                                atendimento de pacientes.
                            </p>
                        </div>
                    </div>

                    <div className="info-grid">

                        <article className="info-card">
                            <span className="info-icon">
                                ❤️
                            </span>

                            <h3>Um ato de solidariedade</h3>

                            <p>
                                A doação representa um gesto voluntário de
                                solidariedade com outras pessoas.
                            </p>
                        </article>

                        <article className="info-card">
                            <span className="info-icon">
                                🏥
                            </span>

                            <h3>Importante para a saúde</h3>

                            <p>
                                Hospitais e serviços de saúde precisam de
                                estoques de sangue para atender diferentes
                                situações.
                            </p>
                        </article>

                        <article className="info-card">
                            <span className="info-icon">
                                🩸
                            </span>

                            <h3>Seu sangue pode ajudar</h3>

                            <p>
                                O sangue coletado pode ser utilizado em
                                tratamentos, cirurgias e situações de emergência.
                            </p>
                        </article>

                    </div>
                </section>

                {/* Por que doar */}
                <section className="impact-section">

                    <div className="impact-content">
                        <span className="section-label">
                            02 — POR QUE DOAR?
                        </span>

                        <h2>
                            Porque alguém pode
                            <span> precisar de você.</span>
                        </h2>

                        <p>
                            Acidentes, cirurgias e diversos tratamentos podem
                            exigir transfusões de sangue. Por isso, manter os
                            estoques abastecidos é uma responsabilidade que
                            depende da participação dos doadores.
                        </p>

                        <Link to="/doar" className="impact-button">
                            Saiba como doar →
                        </Link>
                    </div>

                    <div className="impact-card">
                        <strong>🩸</strong>

                        <span>
                            Doe quando estiver
                            <br />
                            apto e ajude a manter
                            <br />
                            os estoques abastecidos.
                        </span>
                    </div>

                </section>

                {/* Como funciona */}
                <section className="home-section">

                    <div className="section-title">
                        <span>03</span>

                        <div>
                            <h2>Como funciona?</h2>

                            <p>
                                De forma geral, a doação passa por algumas
                                etapas realizadas com acompanhamento profissional.
                            </p>
                        </div>
                    </div>

                    <div className="steps">

                        <article className="step">
                            <span>01</span>

                            <div>
                                <h3>Cadastro</h3>

                                <p>
                                    Você fornece suas informações para iniciar
                                    o atendimento.
                                </p>
                            </div>
                        </article>

                        <article className="step">
                            <span>02</span>

                            <div>
                                <h3>Triagem</h3>

                                <p>
                                    Profissionais avaliam se você está apto
                                    para realizar a doação.
                                </p>
                            </div>
                        </article>

                        <article className="step">
                            <span>03</span>

                            <div>
                                <h3>Doação</h3>

                                <p>
                                    A coleta é realizada por profissionais
                                    capacitados.
                                </p>
                            </div>
                        </article>

                    </div>

                </section>

                {/* CTA */}
                <section className="home-cta">

                    <div>
                        <span>
                            FAÇA PARTE DESSA CORRENTE
                        </span>

                        <h2>
                            Pronto para dar o
                            <br />
                            primeiro passo?
                        </h2>
                    </div>

                    <Link to="/doar" className="cta-button">
                        Quero doar sangue ❤️
                    </Link>

                </section>

            </main>

            <Footer />
        </>
    );
}