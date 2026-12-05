// function App() {
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Home } from "./pages/home";
import { Rodape } from "./components/Rodape";
import { DetalheFilme } from "./pages/DetalheFilme";
import { Login } from "./pages/Login";
import { Sessoes } from "./pages/Sessoes";


function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route  path="/" element={<Home />}/>
        <Route  path="/filmes/:id" element={<DetalheFilme />}/>
        <Route  path="*" element={<Home />}/>
        <Route path="/login" element={<Login />}/>
        <Route path="/Sessoes" element={<Sessoes />}/>
      </Routes>

      <Rodape />
    </BrowserRouter>
  );
}

export default App;
