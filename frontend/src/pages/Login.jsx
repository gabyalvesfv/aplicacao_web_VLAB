import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function Login({ setToken }) {
  const [data, setData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    api.post('/users/sign_in', { user: data })
      .then((res) => {
        const token = res.headers.authorization;

        const userId = res.data?.user?.id || res.data?.id;
        const userName = res.data?.user?.name || res.data?.name;
         if (!token) {
          alert("Token não recebido");
          return;
        }

        if (userId) {
        localStorage.setItem('userId', userId.toString());
        } else {
          console.warn("Atenção: O login funcionou, mas o ID do usuário não foi encontrado no JSON.");
        }

        if (userName) {
        localStorage.setItem('userName', userName.toString());
        } else {
          console.warn("Atenção: O login funcionou, mas o nome do usuário não foi encontrado no JSON.");
        }

        setToken(token);
        navigate('/dashboard');
      })
      .catch(() => alert("Email ou senha incorretos."));
  };

  return (
    <div style={containerStyle}>
      <form onSubmit={handleLogin} style={formStyle}>
        <h2 style={{ textAlign: 'center', color: 'white', marginBottom: '20px' }}>V-Lab Login</h2>
        
        <input 
          type="email" 
          placeholder="Email" 
          onChange={e => setData({...data, email: e.target.value})} 
          style={inputStyle} 
          required 
        />
        
        <input 
          type="password" 
          placeholder="Senha" 
          onChange={e => setData({...data, password: e.target.value})} 
          style={inputStyle} 
          required 
        />
        
        <button type="submit" style={buttonStyle}>Entrar</button>
        
        <p onClick={() => navigate('/register')} style={linkStyle}>
          Não tem conta? <span style={{ color: '#10b981' }}>Cadastre-se</span>
        </p>
      </form>
    </div>
  );
}

const containerStyle = { 
  background: '#0f172a', 
  minHeight: '100vh', 
  width: '100vw', 
  display: 'flex', 
  justifyContent: 'center', 
  alignItems: 'center',
  margin: 0,
  padding: 0
};

const formStyle = { 
  background: '#1e293b', 
  padding: '30px', 
  borderRadius: '12px', 
  width: '100%', 
  maxWidth: '320px' 
};

const inputStyle = { 
  width: '100%', 
  display: 'block', 
  marginBottom: '15px', 
  padding: '10px', 
  borderRadius: '6px', 
  border: '1px solid #334155', 
  background: '#0f172a', 
  color: 'white', 
  boxSizing: 'border-box' 
};

const buttonStyle = { 
  width: '100%', 
  background: '#10b981', 
  color: 'white', 
  padding: '12px', 
  border: 'none', 
  borderRadius: '6px', 
  cursor: 'pointer', 
  fontWeight: 'bold' 
};

const linkStyle = { 
  color: '#94a3b8', 
  textAlign: 'center', 
  marginTop: '15px', 
  cursor: 'pointer', 
  fontSize: '14px' 
};