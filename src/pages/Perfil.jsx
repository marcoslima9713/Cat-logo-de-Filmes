import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import './Perfil.css';

const Perfil = () => {
  const { user, signOut } = useAuth();
  const [editando, setEditando] = useState(false);
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');

  const handleSair = async () => {
    await signOut();
  };

  const handleSalvar = () => {
    // Aqui você pode salvar os dados no Supabase se quiser
    setEditando(false);
    alert('Dados salvos com sucesso!');
  };

  const dataCadastro = user?.created_at 
    ? new Date(user.created_at).toLocaleDateString('pt-BR')
    : 'Data não disponível';

  return (
    <div className="perfil-container">
      <div className="perfil-card">
        <h1 className="perfil-titulo">Meu Perfil</h1>
        
        <div className="perfil-info">
          <div className="info-item">
            <strong>Email:</strong> {user?.email}
          </div>
          <div className="info-item">
            <strong>Data de cadastro:</strong> {dataCadastro}
          </div>
          <div className="info-item">
            <strong>Status:</strong> Ativo
          </div>
        </div>

        {editando ? (
          <div className="formulario-edicao">
            <h3>Editar Informações</h3>
            <div className="campo-grupo">
              <label>Nome:</label>
              <input
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Digite seu nome"
              />
            </div>
            <div className="campo-grupo">
              <label>Telefone:</label>
              <input
                type="tel"
                value={telefone}
                onChange={(e) => setTelefone(e.target.value)}
                placeholder="Digite seu telefone"
              />
            </div>
            <div className="botoes-edicao">
              <button onClick={handleSalvar} className="botao-salvar">
                Salvar
              </button>
              <button onClick={() => setEditando(false)} className="botao-cancelar">
                Cancelar
              </button>
            </div>
          </div>
        ) : (
          <div className="info-pessoais">
            <h3>Informações Pessoais</h3>
            <div className="info-item">
              <strong>Nome:</strong> {nome || 'Não informado'}
            </div>
            <div className="info-item">
              <strong>Telefone:</strong> {telefone || 'Não informado'}
            </div>
            <button onClick={() => setEditando(true)} className="botao-editar">
              Editar Informações
            </button>
          </div>
        )}

        <div className="perfil-acoes">
          <button onClick={handleSair} className="botao-sair">
            Sair da Conta
          </button>
        </div>
      </div>
    </div>
  );
};

export default Perfil;
