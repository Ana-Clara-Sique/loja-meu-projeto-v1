import React, { useEffect, useState } from 'react';
import axios from 'axios';

function ListaProdutos() {
  const [produtos, setProdutos] = useState([]);
  const [tiposProduto, setTiposProduto] = useState([]);
  const [produtoEditando, setProdutoEditando] = useState(null);
  
  const [form, setForm] = useState({
    nome: '',
    barCode: '',
    preco: '',
    quantidade: '',
    tipoProdutoId: ''
  });

  // Carregar produtos e tipos
  useEffect(() => {
    buscarProdutos();
    buscarTiposProduto();
  }, []);

  const buscarProdutos = async () => {
    try {
      const response = await axios.get('http://localhost:3001/api/produtos');
      setProdutos(response.data);
    } catch (error) {
      console.error('Erro ao buscar produtos:', error);
    }
  };

  const buscarTiposProduto = async () => {
    try {
      const response = await axios.get('http://localhost:3001/api/tipos-produto');
      setTiposProduto(response.data);
    } catch (error) {
      console.error('Erro ao buscar tipos de produto:', error);
    }
  };

  const deletarProduto = async (id) => {
    if (!window.confirm('Tem certeza que deseja deletar este produto?')) return;

    try {
      await axios.delete(`http://localhost:3001/api/produtos/${id}`);
      buscarProdutos(); // Atualiza lista após deletar
    } catch (error) {
      console.error('Erro ao deletar produto:', error);
    }
  };

  const iniciarEdicao = (produto) => {
    setProdutoEditando(produto.id);
    setForm({
      nome: produto.nome,
      barCode: produto.barCode,
      preco: produto.preco,
      quantidade: produto.quantidade,
      tipoProdutoId: produto.tipoProdutoId || ''
    });
  };

  const cancelarEdicao = () => {
    setProdutoEditando(null);
    setForm({
      nome: '',
      barCode: '',
      preco: '',
      quantidade: '',
      tipoProdutoId: ''
    });
  };

  const atualizarProduto = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:3001/api/produtos/${produtoEditando}`, form);
      alert('Produto atualizado com sucesso!');
      cancelarEdicao();
      buscarProdutos();
    } catch (error) {
      console.error('Erro ao atualizar produto:', error);
      alert('Erro ao atualizar produto');
    }
  };

  return (
    <div className="container mt-4">
      <div className="card border-warning">
        <div className="card-header bg-warning text-dark">
          <h4>📦 Lista de Produtos</h4>
        </div>
        <div className="card-body table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-warning">
              <tr>
                <th>Nome</th>
                <th>Cód. Barras</th>
                <th>Preço</th>
                <th>Quantidade</th>
                <th>Tipo</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {produtos.map((produto) => (
                <tr key={produto.id}>
                  <td>{produto.nome}</td>
                  <td>{produto.barCode}</td>
                  <td>R$ {produto.preco}</td>
                  <td>{produto.quantidade}</td>
                  <td>{tiposProduto.find(tp => tp.id === produto.tipoProdutoId)?.descricao || '—'}</td>
                  <td>
                  <button className="btn btn-warning btn-sm me-2" onClick={() => iniciarEdicao(produto)}>✏️ Editar</button>
                  <button className="btn btn-danger btn-sm" onClick={() => deletarProduto(produto.id)}>🗑️ Deletar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {produtos.length === 0 && (
            <div className="alert alert-warning mt-3">Nenhum produto cadastrado.</div>
          )}
        </div>
      </div>

      {/* Formulário de Edição */}
      {produtoEditando && (
        <div className="card border-dark mt-4">
          <div className="card-header bg-dark text-white">
            ✏️ Editar Produto
          </div>
          <div className="card-body">
            <form onSubmit={atualizarProduto}>
              <div className="row mb-3">
                <div className="col-md-6">
                  <label className="form-label">Nome</label>
                  <input
                    className="form-control"
                    value={form.nome}
                    onChange={(e) => setForm({ ...form, nome: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Código de Barras</label>
                  <input
                    className="form-control"
                    value={form.barCode}
                    onChange={(e) => setForm({ ...form, barCode: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-md-4">
                  <label className="form-label">Preço</label>
                  <input
                    type="number"
                    className="form-control"
                    value={form.preco}
                    onChange={(e) => setForm({ ...form, preco: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Quantidade</label>
                  <input
                    type="number"
                    className="form-control"
                    value={form.quantidade}
                    onChange={(e) => setForm({ ...form, quantidade: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Tipo do Produto</label>
                  <select
                    className="form-select"
                    value={form.tipoProdutoId}
                    onChange={(e) => setForm({ ...form, tipoProdutoId: e.target.value })}
                    required
                  >
                    <option value="">Selecione o tipo</option>
                    {tiposProduto.map((tipo) => (
                      <option key={tipo.id} value={tipo.id}>
                        {tipo.descricao}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="d-flex justify-content-end">
                <button type="submit" className="btn btn-success me-2">💾 Atualizar</button>
                <button type="button" className="btn btn-secondary" onClick={cancelarEdicao}>❌ Cancelar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ListaProdutos;
