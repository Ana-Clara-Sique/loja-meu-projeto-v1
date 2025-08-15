import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CadastroProduto = () => {
  const [nome, setNome] = useState('');
  const [barCode, setBarCode] = useState('');
  const [preco, setPreco] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [tipoProdutoId, setTipoProdutoId] = useState('');
  const [tiposProduto, setTiposProduto] = useState([]);

  // Buscar os tipos de produto do backend
  useEffect(() => {
    async function carregarTipos() {
      try {
        const response = await axios.get('http://localhost:3001/api/tipos-produto');
        setTiposProduto(response.data);
      } catch (error) {
        console.error('Erro ao carregar tipos de produto:', error);
      }
    }

    carregarTipos();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3001/api/produtos', {
        nome,
        barCode,
        preco: parseFloat(preco),
        quantidade: parseInt(quantidade),
        tipoProdutoId
      });
      alert('Produto cadastrado com sucesso!');
      setNome('');
      setBarCode('');
      setPreco('');
      setQuantidade('');
      setTipoProdutoId('');
    } catch (error) {
      console.error('Erro ao cadastrar produto:', error);
      alert('Erro ao cadastrar produto');
    }
  };


  return (
    <div className="container mt-4">
      <div className="card border-warning">
        <div className="card-header bg-warning text-black">
          <h4>Cadastrar Produto</h4>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label>Nome</label>
              <input
                type="text"
                className="form-control"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label>Código de Barras</label>
              <input
                type="text"
                className="form-control"
                value={barCode}
                onChange={(e) => setBarCode(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label>Preço</label>
              <input
                type="number"
                className="form-control"
                value={preco}
                onChange={(e) => setPreco(e.target.value)}
                required
                step="0.01"
              />
            </div>

            <div className="mb-3">
              <label>Quantidade</label>
              <input
                type="number"
                className="form-control"
                value={quantidade}
                onChange={(e) => setQuantidade(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label>Tipo de Produto</label>
              <select
                className="form-select"
                value={tipoProdutoId}
                onChange={(e) => setTipoProdutoId(e.target.value)}
                required
              >
                <option value="">Selecione</option>
                {tiposProduto.map((tipo) => (
                  <option key={tipo.id} value={tipo.id}>
                    {tipo.descricao}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn btn-primary">Cadastrar Produto</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CadastroProduto;

