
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
import { AuthProvider } from "./context/AuthContext";
import { Cadastro } from "./pages/Cadastro";
import { AdminDashboard } from './pages/admin/AdminDashBoard';
import { AdminFilmes } from './pages/admin/AdminFilmes';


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
          <Route path="/admin" element={
            <ProtectedRoute somenteAdmin><AdminDashboard /></ProtectedRoute>
          } />
          <Route
            path="/reservas/nova/:sessaoId"
            element={
              <ProtectedRoute>
                <ReservaAssentos />
              </ProtectedRoute>
            }
          />
          <Route path="/Cadastro" element={<Cadastro />} />

          <Route path="/admin/filmes" element={
            <ProtectedRoute somenteAdmin><AdminFilmes /></ProtectedRoute>
          } />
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
