 import { Link, useNavigate } from 'react-router-dom';
import './Login.css';
import { useState } from 'react';
import { api } from '../services/api';
import { useAuth } from '../_context/AuthContext';


export const Login = () => {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const navigate = useNavigate();
  const  { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !senha) {
      setErro('Preencha e-mail e senha.');
      return;
    }

    try {
        const dados = await api.auth.login(email, senha);
      login(dados);
      navigate('/');
    } catch (err) {
      setErro(err.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card glass">
        <div className="auth-header">
          <div className="auth-logo">Cine<span>Senai</span></div>
          <p className="login-subtitle">Acesse sua conta</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">E-mail</label>
            <input id="email" type="email" className="form-control"
              value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div className="form-group">
            <label htmlFor="senha">Senha</label>
            <input id="senha" type="password" className="form-control"
              value={senha} onChange={(e) => setSenha(e.target.value)} />
          </div>

          {erro && <p style={{ color: '#f87171', marginBottom: '1rem' }}>{erro}</p>}

          <button type="submit" className="btn btn-primary login-submit-btn">Entrar</button>
        </form>

        <div className="auth-toggle">
          Não tem uma conta? <Link to="/cadastro">Cadastre-se</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;