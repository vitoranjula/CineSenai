// function App() {
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Home } from "./pages/home";
import { Rodape } from "./components/Rodape";
import { DetalheFilme } from "./pages/DetalheFilme";
import { Login } from "./pages/Login";
import { Sessoes } from "./pages/Sessoes";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { ReservaAssentos } from "./pages/ReservaAssentos";
import { MinhasReservas } from "./pages/MinhasReservas";
import { AuthProvider } from "./Context/AuthContext";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/filmes/:id" element={<DetalheFilme />} />

          <Route
            path="/minhas-reservas"
            element={
              <ProtectedRoute>
                <MinhasReservas />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute somenteAdmin>
                <h1 className="container">Em breve</h1>
              </ProtectedRoute>
            }
          />
          <Route
            path="/reservas/nova/:sessaoId"
            element={
              <ProtectedRoute>
                <ReservaAssentos />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/Sessoes" element={<Sessoes />} />
        </Routes>

        <Rodape />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
