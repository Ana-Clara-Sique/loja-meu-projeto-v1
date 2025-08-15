import React, { useState } from 'react';
import axios from 'axios';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost:3001/api/usuarios/login', {
        email,
        senha,
      });

      const usuario = response.data.usuario;
      onLogin(usuario); 
    } catch (err) {
      console.error('Erro ao fazer login:', err);
      setErro('Email ou senha inválidos');
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '400px' }}>
      <div className="card shadow">
        <div className="card-header bg-primary text-white text-center">
          <h4>🔐 Login</h4>
        </div>
        <div className="card-body">
          {erro && <div className="alert alert-danger">{erro}</div>}
          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="form-label">📧 Email</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">🔑 Senha</label>
              <input
                type="password"
                className="form-control"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Entrar 🚪
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
