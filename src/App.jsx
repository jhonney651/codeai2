import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Loading from "./pages/Loading";
import Log from "./pages/Log";
import Login from "./pages/login";
import Resultado from "./pages/Resultado";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/loading" element={<Loading />} />
        <Route path="/log" element={<Log />} />
        <Route path="/login" element={<Login />} />
        <Route path="/resultado" element={<Resultado />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;