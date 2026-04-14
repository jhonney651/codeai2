import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import "../styles/style.css";

export default function Login() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <main className="main-screen">
        <section className="hero">

          <h1>Entrar</h1>
          <p>Acesse sua conta para continuar</p>

          <div className="form-box">
            <input type="email" placeholder="Seu email" required />
            <input type="password" placeholder="Sua senha" required />

            <button onClick={() => navigate("/")}>
              Entrar
            </button>
          </div>

          <a className="link">Criar conta</a>
          <a className="link">Esqueci minha senha</a>

        </section>
      </main>
    </>
  );
}