import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  
  // sincronização com o localstorage
  const updateToken = (newToken) => {
    if (newToken) {
      localStorage.setItem('token', newToken);
    } else {
      localStorage.removeItem('token');
    }
    setToken(newToken);
  };
  return (
    <Router>
      <Routes>
        <Route path="/login" element={!token ? <Login setToken={updateToken} /> : <Navigate to="/" />} />
        
        <Route path="/register" element={!token ? <Register /> : <Navigate to="/" />} />
        
        <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/login" />} />
  
        <Route path="/" element={<Navigate to="/dashboard" />} />
      </Routes>
    </Router>
  );
}

export default App;