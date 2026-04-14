import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import "../styles/style.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <main className="main-screen">
        <section className="hero">

          <span className="badge">IA para análise de código</span>

          <h1>
            Analise e entenda repositórios de código automaticamente
          </h1>

          <p className="hero-subtitle">
            Cole o link de um repositório e obtenha insights sobre estrutura,
            tecnologias utilizadas e possíveis melhorias no projeto.
          </p>

          <div className="repo-box">
            <input
              type="url"
              placeholder="https://github.com/user/projeto"
              required
            />

            <button
              className="btn"
              onClick={() => navigate("/loading")}
            >
              Analisar
            </button>
          </div>

          <div className="suggestions">
            <button></button>
            <button></button>
            <button></button>
            <button></button>
          </div>

        </section>
      </main>
    </>
  );
}