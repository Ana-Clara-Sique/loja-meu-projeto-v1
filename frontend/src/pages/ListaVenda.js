import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ListaVendas = () => {
  const [vendas, setVendas] = useState([]);

  useEffect(() => {
    buscarVendas();
  }, []);

  const buscarVendas = async () => {
    try {
      const res = await axios.get('http://localhost:3001/api/vendas');
      setVendas(res.data);
    } catch (error) {
      console.error('Erro ao buscar vendas:', error);
    }
  };

  return (
    <div className="container mt-4">
      <div className="card border-purple">
        <div className="card-header text-white" style={{ backgroundColor: '#6f42c1' }}>
          <h4>📋 Lista de Vendas</h4>
        </div>
        <div className="card-body">
          {vendas.length === 0 ? (
            <div className="alert alert-warning">Nenhuma venda cadastrada ainda.</div>
          ) : (
            vendas.map((venda) => (
              <div className="card mb-3 border-secondary" key={venda.id}>
                <div className="card-header bg-secondary text-white d-flex justify-content-between">
                  <span>🧾 Venda #{venda.id}</span>
                  <span>🧍 Cliente: <strong>{venda.cliente?.nome || 'Desconhecido'}</strong></span>
                  <span>📅 {new Date(venda.data).toLocaleDateString()}</span>
                </div>
                <div className="card-body">
                  <h6 className="mb-3">🛒 Itens da Venda:</h6>
                  <table className="table table-sm table-bordered">
                    <thead className="table-light">
                      <tr>
                        <th>Produto</th>
                        <th>Quantidade</th>
                        <th>Preço Unitário</th>
                        <th>Subtotal</th>
                      </tr>
                    </thead>
                    <tbody>
                      {venda.itens.map((item, index) => (
                        <tr key={index}>
                          <td>{item.produto?.nome || 'Produto removido'}</td>
                          <td>{item.quantidade}</td>
                          <td>R$ {item.precoUnitario.toFixed(2)}</td>
                          <td>R$ {(item.quantidade * item.precoUnitario).toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="text-end fw-bold fs-5 text-success">
                    Total da Venda: R$ {venda.total.toFixed(2)}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ListaVendas;
