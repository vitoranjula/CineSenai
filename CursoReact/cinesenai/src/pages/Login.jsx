 import { Link } from 'react-router-dom';
import './Login.css';
import { useState } from 'react';
import { api } from '../services/api';

export const Login = () => {
    const [Email, setEmail] = useState('');
    const [Senha, setSenha] = useState('');
 
const [erro, setErro] = useState("")

    const handleSubmit = (e) => {
//Evita que a pagina recarregue
        e.preventDefault();

        if (!Email || !Senha) {
           setErro ("Informe o email e a senha!")
            return;
        }

        try {
            api.auth.login(Email, Senha)
        } catch (err) {
            setErro(err.Message)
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
            value={Email} onChange={(e) => setEmail(e.target.value)}
            
            />

          </div>

          <div className="form-group">
            <label htmlFor="senha">Senha</label>
            <input id="senha" type="password" className="form-control" 
             value={Senha} onChange={(e) => setSenha(e.target.value)}
            />
          </div>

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