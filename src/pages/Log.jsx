import Navbar from "../components/Navbar";
import "../styles/style.css";

export default function Log() {
  return (
    <>
      <Navbar />

      <main className="main-screen">
        <section className="hero">

          <h1>Histórico de documentações</h1>
          <p>Acompanhe todas as documentações geradas.</p>

          <div className="log-list">

            <div className="log-item">
              <div className="log-left">
                <strong>Projeto</strong>
                <span className="status success">Concluído</span>
              </div>
              <button className="btn">Download</button>
            </div>

            <div className="log-item">
              <div className="log-left">
                <strong>Sistema</strong>
                <span className="status pending">Processando</span>
              </div>
              <button className="btn">...</button>
            </div>

          </div>

        </section>
      </main>
    </>
  );
}