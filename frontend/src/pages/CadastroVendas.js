import React, { useEffect, useState } from 'react';
import axios from 'axios';

const CadastroVenda = () => {
  const [clientes, setClientes] = useState([]);
  const [produtos, setProdutos] = useState([]);
  const [clienteId, setClienteId] = useState('');
  const [itens, setItens] = useState([]);
  const [produtoSelecionado, setProdutoSelecionado] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [precoUnitario, setPrecoUnitario] = useState('');

  useEffect(() => {
    buscarClientes();
    buscarProdutos();
  }, []);

  const buscarClientes = async () => {
    try {
      const res = await axios.get('http://localhost:3001/api/clientes');
      setClientes(res.data);
    } catch (error) {
      console.error('Erro ao buscar clientes:', error);
    }
  };

  const buscarProdutos = async () => {
    try {
      const res = await axios.get('http://localhost:3001/api/produtos');
      setProdutos(res.data);
    } catch (error) {
      console.error('Erro ao buscar produtos:', error);
    }
  };

  const adicionarItem = () => {
    if (!produtoSelecionado || !quantidade || !precoUnitario) return alert("Preencha todos os campos!");

    setItens([
      ...itens,
      {
        produtoId: parseInt(produtoSelecionado),
        quantidade: parseInt(quantidade),
        precoUnitario: parseFloat(precoUnitario),
      },
    ]);

    // Limpar campos
    setProdutoSelecionado('');
    setQuantidade('');
    setPrecoUnitario('');
  };

  const removerItem = (index) => {
    const novosItens = [...itens];
    novosItens.splice(index, 1);
    setItens(novosItens);
  };

  const calcularTotal = () => {
    return itens.reduce((total, item) => total + (item.quantidade * item.precoUnitario), 0).toFixed(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!clienteId || itens.length === 0) {
      alert("Selecione um cliente e adicione pelo menos um item.");
      return;
    }

    try {
      await axios.post('http://localhost:3001/api/vendas', {
        clienteId,
        itens,
      });

      alert('Venda cadastrada com sucesso!');
      setClienteId('');
      setItens([]);
    } catch (error) {
      console.error('Erro ao cadastrar venda:', error);
      alert('Erro ao cadastrar venda!');
    }
  };

  return (
    <div className="container mt-4">
      <div className="card border-purple">
        <div className="card-header text-white" style={{ backgroundColor: '#6f42c1' }}>
          <h4>🛒 Cadastrar Venda</h4>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>

            {/* Cliente */}
            <div className="mb-3">
              <label className="form-label">Cliente</label>
              <select
                className="form-select"
                value={clienteId}
                onChange={(e) => setClienteId(e.target.value)}
                required
              >
                <option value="">Selecione um cliente</option>
                {clientes.map((cliente) => (
                  <option key={cliente.id} value={cliente.id}>
                    {cliente.nome}
                  </option>
                ))}
              </select>
            </div>

            {/* Adicionar Item */}
            <div className="row g-2 mb-3 align-items-end">
              <div className="col-md-4">
                <label className="form-label">Produto</label>
                <select
                  className="form-select"
                  value={produtoSelecionado}
                  onChange={(e) => setProdutoSelecionado(e.target.value)}
                >
                  <option value="">Escolha um produto</option>
                  {produtos.map((produto) => (
                    <option key={produto.id} value={produto.id}>
                      {produto.nome}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-3">
                <label className="form-label">Quantidade</label>
                <input
                  type="number"
                  className="form-control"
                  value={quantidade}
                  onChange={(e) => setQuantidade(e.target.value)}
                />
              </div>
              <div className="col-md-3">
                <label className="form-label">Preço Unitário</label>
                <input
                  type="number"
                  step="0.01"
                  className="form-control"
                  value={precoUnitario}
                  onChange={(e) => setPrecoUnitario(e.target.value)}
                />
              </div>
              <div className="col-md-2">
                <button
                  type="button"
                  className="btn btn-primary w-100"
                  onClick={adicionarItem}
                >
                  ➕ Adicionar
                </button>
              </div>
            </div>

            {/* Lista de Itens */}
            {itens.length > 0 && (
              <div className="table-responsive">
                <table className="table table-striped align-middle">
                  <thead>
                    <tr>
                      <th>Produto</th>
                      <th>Quantidade</th>
                      <th>Preço Unitário</th>
                      <th>Subtotal</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {itens.map((item, index) => {
                      const produto = produtos.find(p => p.id === item.produtoId);
                      return (
                        <tr key={index}>
                          <td>{produto?.nome || 'Produto'}</td>
                          <td>{item.quantidade}</td>
                          <td>R$ {item.precoUnitario.toFixed(2)}</td>
                          <td>R$ {(item.quantidade * item.precoUnitario).toFixed(2)}</td>
                          <td>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => removerItem(index)}
                            >
                              🗑️ Deletar
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colSpan="3" className="text-end fw-bold">Total:</td>
                      <td colSpan="2" className="fw-bold text-success">R$ {calcularTotal()}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            )}

            <button type="submit" className="btn btn-success mt-3">
              💾 Finalizar Venda
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CadastroVenda;
