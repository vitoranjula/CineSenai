import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../_context/AuthContext';
import './Login.css';

export const Cadastro = () => {
    const [nome, setNome] = useState(' ');
const [email, setEmail] = useState('');
const [senha, setSenha] = useState('');
const [erro, setErro] = useState('');
const navigate = useNavigate();
const {login} = useAuth();

const handleSubmit = async (e) => {
    e.preventDefault();

    if(!nome || !email || !senha) {
        setErro('Preencha todos os campos.');
        return;
    }

    
    
        if (senha.length < 6) {
          setErro('A senha precisa ter pelo menos 6 caracteres.');
          return;
        }

    try {
        await api.auth.cadastro( nome, email, senha);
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
          <p className="login-subtitle">Crie sua conta</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="nome">Nome</label>
            <input id="nome" type="text" className="form-control"
              value={nome} onChange={(e) => setNome(e.target.value)} />
          </div>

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

          <button type="submit" className="btn btn-primary login-submit-btn">Cadastrar</button>
        </form>

        <div className="auth-toggle">
          Já tem uma conta? <Link to="/login">Entrar</Link>
        </div>
      </div>
    </div>
  );
};

export default Cadastro;