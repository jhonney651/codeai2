import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  function toggleTheme() {
    document.body.classList.toggle("dark");
  }

  return (
    <header className="topbar">
      <div className="logo">Legacy Doc</div>

      <nav>
        <button onClick={() => navigate("/")}>Início</button>
        <button onClick={() => navigate("/log")}>Histórico</button>
        <button onClick={() => navigate("/login")}>Entrar</button>

        <button onClick={toggleTheme} className="theme-btn">
          🌙
        </button>
      </nav>
    </header>
  );
}