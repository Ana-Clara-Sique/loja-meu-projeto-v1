import React from 'react';

const Sidebar = ({ onSelectPage }) => {
  return (
   <div className="d-flex flex-column p-3 h-100">
      <h4 className="mb-4">📁 Menu</h4>
      <ul className="nav nav-pills flex-column gap-2">
        <li className="nav-item">
          <button className="btn btn-outline-primary w-100" onClick={() => onSelectPage('usuario')}>Cadastrar Usuário</button>
        </li>
        <li className="nav-item">
          <button className="btn btn-outline-primary w-100" onClick={() => onSelectPage('listarUsuarios')}>Listar Usuários</button>
        </li>
        <li className="nav-item">
          <button className="btn btn-outline-success w-100" onClick={() => onSelectPage('cliente')}>Cadastrar Cliente</button>
        </li>
        <li className="nav-item">
          <button className="btn btn-outline-success w-100" onClick={() => onSelectPage('listarClientes')}>Listar Clientes</button>
        </li>
        <li className="nav-item">
          <button className="btn btn-outline-warning w-100" onClick={() => onSelectPage('produto')}>Cadastrar Produto</button>
        </li>
        <li className="nav-item">
          <button className="btn btn-outline-warning w-100" onClick={() => onSelectPage('listarProdutos')}>Listar Produtos</button>
        </li>
        <li className="nav-item">
          <button className="btn btn-outline-secondary w-100" onClick={() => onSelectPage('tipoProduto')}>Tipos de Produto</button>
        </li>
        <li className="nav-item">
          <button className="btn btn-outline-secondary w-100" onClick={() => onSelectPage('cadastroVenda')}>Cadastrar Vendas</button>
        </li>
        <li className="nav-item">
          <button className="btn btn-outline-secondary w-100" onClick={() => onSelectPage('listarVendas')}>Listar Vendas</button>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;

