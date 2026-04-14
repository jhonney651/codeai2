import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import "../styles/style.css";

export default function Resultado() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <main className="dashboard">

        <div className="score-box">
          <h2>Qualidade do Projeto</h2>
          <div className="score">%</div>
          <p>Baseado em organização, boas práticas e estrutura</p>
        </div>

        <div className="dashboard-grid">

          <div className="card">
            <h3>📦 Tecnologias detectadas</h3>
            <p></p>
          </div>

          <div className="card">
            <h3>📁 Estrutura</h3>
            <p></p>
          </div>

          <div className="card">
            <h3>⚠️ Pontos de melhoria</h3>
            <p></p>
          </div>

          <div className="card">
            <h3>🧠 Documentação gerada</h3>
            <p></p>
          </div>

        </div>

        <div className="actions">
          <button
            className="btn"
            onClick={() => navigate("/download")}
          >
            Baixar PDF
          </button>

          <button
            className="btn"
            onClick={() => navigate("/loading")}
          >
            Gerar novamente
          </button>
        </div>

      </main>
    </>
  );
}