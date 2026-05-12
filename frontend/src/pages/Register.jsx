import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function Register() {
  const [data, setData] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    api.post('/users', { user: data })
      .then(() => { navigate('/login'); })
      .catch((error) => {
        console.error("Erro no cadastro:", error.response?.data);
        alert(JSON.stringify(error.response?.data) || "Erro ao cadastrar");
    });
  };

  return (
    <div style={{ padding: '40px', background: '#0f172a', color: 'white', height: '100vh' }}>
      <form onSubmit={handleRegister}>
        <h2>Cadastro</h2>
        <input placeholder="Nome" onChange={e => setData({...data, name: e.target.value})} style={s} required />
        <input type="email" placeholder="Email" onChange={e => setData({...data, email: e.target.value})} style={s} required />
        <input type="password" placeholder="Senha" onChange={e => setData({...data, password: e.target.value})} style={s} required />
        <button type="submit" style={{ background: '#10b981', color: 'white', padding: '10px' }}>Registrar</button>
      </form>
    </div>
  );
}

const s = { width: '100%', display: 'block', marginBottom: '10px', padding: '8px' };