# 🎬 Catálogo de Filmes - React + Supabase

## 📋 Sobre o Projeto

Este é um **Catálogo de Filmes** desenvolvido em **React** que consome a **API do TMDB** para exibir filmes populares, permitir busca, filtros e visualização de detalhes. O projeto inclui **autenticação completa via Supabase** e atende a todos os requisitos técnicos solicitados.

## 🚀 Funcionalidades

### ✅ **Funcionalidades Implementadas**

- **🎭 Listagem com Paginação**: Exibe filmes populares com sistema de paginação
- **🔍 Busca e Filtros**: Busca em tempo real e filtros por gênero/ano (apenas para usuários logados)
- **📱 Página de Detalhes**: Rota dinâmica `/filme/:id` com informações completas
- **🔐 Autenticação**: Sistema completo de login/registro via Supabase
- **👤 Perfil do Usuário**: Página de perfil com edição de informações
- **📱 Design Responsivo**: Funciona perfeitamente em desktop e mobile

### ✅ **Requisitos Técnicos Atendidos**

- **🧩 Componentização**: Componentes reutilizáveis com props bem definidas
- **🎨 Estilização Avançada**: CSS modular e design responsivo
- **🛣️ Roteamento**: React Router DOM com rotas protegidas
- **🌐 Consumo de API**: Axios com tratamento de erros e loading states

## 🛠️ Tecnologias Utilizadas

- **React 18** - Framework principal
- **React Router DOM** - Roteamento
- **Supabase** - Autenticação e banco de dados
- **Axios** - Requisições HTTP
- **TMDB API** - Dados de filmes
- **CSS3** - Estilização
- **Vite** - Build tool

## 🚀 Deploy

### **🌐 URL de Produção:**
**https://catalogo-filmes-o2nopw6ft-marcos-s-projects-aeab7d11.vercel.app**

## 🔧 Instalação e Configuração

### **1. Pré-requisitos**
- Node.js (versão 16 ou superior)
- npm ou yarn
- Conta no Supabase
- Chave da API TMDB

### **2. Instalação**
```bash
# Clone o repositório
git clone https://github.com/[seu-usuario]/catalogo-filmes.git

# Entre na pasta do projeto
cd catalogo-filmes

# Instale as dependências
npm install
```

### **3. Configuração do Supabase**
```javascript
// src/lib/supabase.js
const supabaseUrl = 'https://seu-projeto.supabase.co'
const supabaseAnonKey = 'sua-chave-anonima'
```

### **4. Executar o Projeto**
```bash
npm run dev
```

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── BarraBusca.jsx   # Busca de filmes
│   ├── Cabecalho.jsx    # Cabeçalho com navegação
│   ├── Carregando.jsx   # Indicador de carregamento
│   ├── CartaoFilme.jsx  # Card de filme
│   ├── ErroMensagem.jsx # Mensagens de erro
│   ├── Filtros.jsx      # Filtros dinâmicos
│   ├── Paginacao.jsx    # Sistema de paginação
│   └── ProtectedRoute.jsx # Proteção de rotas
├── contexts/            # Contextos React
│   └── AuthContext.jsx  # Contexto de autenticação
├── lib/                 # Bibliotecas externas
│   └── supabase.js      # Configuração Supabase
├── pages/               # Páginas da aplicação
│   ├── DetalhesFilme.jsx # Página de detalhes
│   ├── Inicio.jsx       # Página principal
│   ├── Login.jsx        # Página de login
│   ├── Perfil.jsx       # Página de perfil
│   └── Register.jsx     # Página de registro
├── services/            # Serviços de API
│   └── api.js           # Funções da API TMDB
└── styles/              # Estilos CSS
    ├── BarraBusca.css
    ├── Cabecalho.css
    ├── Carregando.css
    ├── CartaoFilme.css
    ├── DetalhesFilme.css
    ├── ErroMensagem.css
    ├── Filtros.css
    ├── Inicio.css
    └── Paginacao.css
```

## 🎯 Como Usar

### **1. Página Principal**
- Visualize filmes populares
- Use busca e filtros (apenas para usuários logados)
- Navegue pelas páginas

### **2. Sistema de Autenticação**
- **Registro**: `/register`
- **Login**: `/login`
- **Perfil**: `/perfil` (protegida)

### **3. Busca e Filtros**
- Busca por título em tempo real
- Filtro por gênero (múltipla seleção)
- Filtro por ano de lançamento
- Combinação de filtros

## 🎨 Design

- **Interface limpa** e moderna
- **Cores consistentes** em toda aplicação
- **Tipografia legível** e hierárquica
- **Responsividade completa**
- **Feedback visual** em todas as ações

## 🔒 Segurança

- **Supabase Auth** para autenticação
- **Rotas protegidas** para usuários logados
- **Sessões seguras** com tokens JWT
- **Validação de formulários**

## 📱 Responsividade

- **Desktop**: > 1024px
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px

## 🧪 Testes

Todas as funcionalidades foram testadas:
- ✅ Autenticação completa
- ✅ Busca e filtros
- ✅ Paginação
- ✅ Responsividade
- ✅ Tratamento de erros
- ✅ Performance

## 🚀 Deploy

O projeto está configurado para deploy automático no **Vercel**:
- Build otimizado
- HTTPS automático
- CDN global
- Deploy contínuo via Git

## 📞 Suporte

### **Problemas Conhecidos**
- Nenhum problema crítico identificado
- Todas as funcionalidades testadas e funcionando

### **Solução de Problemas**
1. **Erro de autenticação**: Verificar credenciais do Supabase
2. **Filmes não carregam**: Verificar conexão com API TMDB
3. **Estilos não aplicam**: Limpar cache do navegador

## 🎉 Conclusão

Este projeto demonstra:
- ✅ **Domínio técnico** em React e suas bibliotecas
- ✅ **Integração com APIs** externas
- ✅ **Autenticação robusta** via Supabase
- ✅ **Design responsivo** e moderno
- ✅ **Experiência do usuário** otimizada
- ✅ **Código limpo** e bem estruturado
- ✅ **Todos os requisitos** técnicos e funcionais atendidos

**🚀 Projeto pronto para produção e demonstração!**

---

**Desenvolvido com ❤️ usando React, Supabase e TMDB API**
