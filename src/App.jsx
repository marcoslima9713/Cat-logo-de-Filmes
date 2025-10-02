import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Cabecalho from './components/Cabecalho';
import Inicio from './pages/Inicio';
import DetalhesFilme from './pages/DetalhesFilme';
import Login from './pages/Login';
import Register from './pages/Register';
import Perfil from './pages/Perfil';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app">
          <Cabecalho />
          <main className="app-main">
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/filme/:id" element={<DetalhesFilme />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/perfil" element={
                <ProtectedRoute>
                  <Perfil />
                </ProtectedRoute>
              } />
            </Routes>
          </main>
          <footer className="app-footer">
            <p>Catálogo de Filmes © 2025 - Projeto React</p>
          </footer>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

