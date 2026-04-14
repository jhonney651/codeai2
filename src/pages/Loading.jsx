import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import "../styles/style.css";

export default function Loading() {
  const [steps, setSteps] = useState([true, false, false, false]);
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => setSteps([true, true, false, false]), 2000);
    setTimeout(() => setSteps([true, true, true, false]), 4000);
    setTimeout(() => setSteps([true, true, true, true]), 6000);
    setTimeout(() => navigate("/resultado"), 8000);
  }, []);

  return (
    <>
      <Navbar />

      <main className="main-screen">
        <section className="hero">

          <span className="badge">Processando</span>

          <h1>Gerando documentação...</h1>

          <p className="hero-subtitle">
            Nossa IA está analisando o repositório e organizando as informações.
          </p>

          <div className="loader"></div>

          <div className="steps-loading">
            <p>🔍 Analisando estrutura do projeto...</p>
            {steps[1] && <p>📦 Identificando tecnologias...</p>}
            {steps[2] && <p>🧠 Gerando documentação...</p>}
            {steps[3] && <p>✅ Finalizando...</p>}
          </div>

        </section>
      </main>
    </>
  );
}