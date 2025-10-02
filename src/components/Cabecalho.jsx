import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../styles/Cabecalho.css';

function Cabecalho() {
  const { user, signOut, loading } = useAuth();

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <header className="cabecalho">
      <div className="cabecalho-container">
        <Link to="/" className="cabecalho-logo">
          <span className="icone-filme">🎬</span>
          <h1>Catálogo de Filmes</h1>
        </Link>
        <nav className="cabecalho-nav">
          <Link to="/" className="nav-link">Início</Link>
          {loading ? (
            <div className="nav-loading">Carregando...</div>
          ) : user ? (
            <div className="nav-user">
              <Link to="/perfil" className="nav-link profile-link">
                👤 Perfil
              </Link>
              <span className="user-email">{user.email}</span>
              <button onClick={handleSignOut} className="logout-button">
                Sair
              </button>
            </div>
          ) : (
            <div className="nav-auth">
              <Link to="/login" className="nav-link auth-link">
                Entrar
              </Link>
              <Link to="/register" className="nav-link auth-link register-link">
                Criar Conta
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Cabecalho;

