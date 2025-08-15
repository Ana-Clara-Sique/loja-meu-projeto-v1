import React, { useState ,useEffect } from 'react';
import axios from 'axios';

const CadastroTipoProduto = () => {
  const [descricao, setDescricao] = useState('');
  const [tipos, setTipos] = useState([]);
  const [editandoId, setEditandoId] = useState(null);

  // Buscar tipos ao carregar a página
  useEffect(() => {
    buscarTipos();
  }, []);

  
  const buscarTipos = async () => {
    try {
      const response = await axios.get('http://localhost:3001/api/tipos-produto');
      setTipos(response.data);
    } catch (error) {
      console.error('Erro ao buscar tipos de produto:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editandoId) {
      // Atualizar tipo existente
      try {
        await axios.put(`http://localhost:3001/api/tipos-produto/${editandoId}`, { descricao });
        alert('Tipo de produto atualizado com sucesso!');
        setDescricao('');
        setEditandoId(null);
        buscarTipos();
      } catch (error) {
        console.error('Erro ao atualizar tipo de produto:', error);
      }
    } else {
      // Cadastrar novo tipo
      try {
        await axios.post('http://localhost:3001/api/tipos-produto', { descricao });
        alert('Tipo de produto cadastrado com sucesso!');
        setDescricao('');
        buscarTipos();
      } catch (error) {
        console.error('Erro ao cadastrar tipo de produto:', error);
      }
    }
  };

  const editarTipo = (tipo) => {
    setDescricao(tipo.descricao);
    setEditandoId(tipo.id);
  };

  const cancelarEdicao = () => {
    setDescricao('');
    setEditandoId(null);
  };

  const deletarTipo = async (id) => {
    if (!window.confirm('Tem certeza que deseja deletar este tipo de produto?')) return;

    try {
      await axios.delete(`http://localhost:3001/api/tipos-produto/${id}`);
      buscarTipos();
    } catch (error) {
      console.error('Erro ao deletar tipo de produto:', error);
    }
  };

  return (
     <div className="container mt-4">
      <div className="card border-purple">
        <div className="card-header text-white" style={{ backgroundColor: '#6f42c1' }}>
          <h4>{editandoId ? '✏️ Editar Tipo de Produto' : 'Cadastrar Tipo de Produto'}</h4>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit} className="row g-3">
            <div className="col-md-8">
              <input
                type="text"
                className="form-control"
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                placeholder="Descrição do tipo de produto"
                required
              />
            </div>
            <div className="col-md-4">
              <button type="submit" className="btn btn-success me-2">
                {editandoId ? '💾 Atualizar' : '➕ Cadastrar'}
              </button>
              {editandoId && (
                <button type="button" className="btn btn-secondary" onClick={cancelarEdicao}>
                  ❌ Cancelar
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      <div className="card mt-4 border-purple">
        <div className="card-header text-white" style={{ backgroundColor: '#6f42c1' }}>
          <h5>📋 Tipos de Produto Cadastrados</h5>
        </div>
        <div className="card-body table-responsive">
          {tipos.length === 0 ? (
            <div className="alert alert-warning">Não há tipos cadastrados ainda.</div>
          ) : (
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>ID</th>
                  <th>Descrição</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {tipos.map((tipo) => (
                  <tr key={tipo.id}>
                    <td>{tipo.id}</td>
                    <td>{tipo.descricao}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-primary me-2"
                        onClick={() => editarTipo(tipo)}
                      >Editar ✏️
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => deletarTipo(tipo.id)}
                      >Deletar🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default CadastroTipoProduto;
