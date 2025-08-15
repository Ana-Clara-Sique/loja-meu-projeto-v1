import React, { useState , useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Login from './pages/Login'; 
import CadastroUsuario from './pages/CadastroUsuario';
import ListaUsuarios from './pages/ListaUsuarios';
import CadastroCliente from './pages/CadastroCliente';
import ListaClientes from './pages/ListaClientes';
import CadastroProduto from './pages/CadastroProduto';
import ListaProdutos from './pages/ListaProdutos';
import CadastroTipoProduto from './pages/CadastroTipoProduto';
import CadastroVendas from './pages/CadastroVendas';
import ListaVendas from './pages/ListaVenda';

function App() {
  const [usuarioLogado, setUsuarioLogado] = useState(null); // novo estado
  const [paginaAtual, setPaginaAtual] = useState('usuario');

   useEffect(() => {
    const usuarioSalvo = localStorage.getItem('usuario');
    if (usuarioSalvo) {
      setUsuarioLogado(JSON.parse(usuarioSalvo));
    }
  }, []);

  const handleLogin = (usuario) => {
    localStorage.setItem('usuario', JSON.stringify(usuario));
    setUsuarioLogado(usuario);
  };

     const handleLogout = () => {
     setUsuarioLogado(null); 
  };


  const renderPage = () => {
    switch (paginaAtual) {
      case 'usuario':
        return <CadastroUsuario />;
      case 'listarUsuarios':
        return <ListaUsuarios />;
      case 'cliente':
        return <CadastroCliente />;
      case 'listarClientes':
        return <ListaClientes />;
      case 'produto':
        return <CadastroProduto />;
      case 'listarProdutos':
        return <ListaProdutos />;
      case 'tipoProduto':
        return <CadastroTipoProduto />;
      case 'cadastroVenda':
        return <CadastroVendas />;  
      case 'listarVendas':
        return <ListaVendas />;    
      default:
        return <h2>Bem-vindo!</h2>;
    }
  };

 
  if (!usuarioLogado) {
    return <Login onLogin={setUsuarioLogado} />;
  }

  return (
    <div className="container-fluid">
      <div className="row" style={{ minHeight: '100vh' }}>
        <div className="col-md-3 col-lg-2 bg-light border-end p-0">
          <Sidebar onSelectPage={setPaginaAtual} />
          <div className="text-center mt-3">
            <button onClick={handleLogout} className="btn btn-outline-danger w-75">
              Sair 🚪
            </button>
          </div>
        </div>
        <div className="col-md-9 col-lg-10 p-4 overflow-auto">
          <div className="mb-3 text-end text-muted">
            Logado como: <strong>{usuarioLogado.nome}</strong>
          </div>
          {renderPage()}
        </div>
      </div>
    </div>
  );
}

export default App;
