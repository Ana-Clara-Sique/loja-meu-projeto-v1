import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ListaClientes = () => {
  const [clientes, setClientes] = useState([]);
  const [editandoId, setEditandoId] = useState(null);
  const [form, setForm] = useState({
    nome: '',
    endereco: '',
    cpf: ''
  });

  useEffect(() => {
    buscarClientes();
  }, []);

  const buscarClientes = async () => {
    try {
      const response = await axios.get('http://localhost:3001/api/clientes');
      setClientes(response.data);
    } catch (error) {
      console.error('Erro ao buscar clientes:', error);
    }
  };

  const iniciarEdicao = (cliente) => {
    setEditandoId(cliente.id);
    setForm({
      nome: cliente.nome,
      endereco: cliente.endereco,
      cpf: cliente.cpf
    });
  };

  const cancelarEdicao = () => {
    setEditandoId(null);
    setForm({ nome: '', endereco: '', cpf: '' });
  };

  const salvarEdicao = async () => {
    try {
      await axios.put(`http://localhost:3001/api/clientes/${editandoId}`, form);
      setEditandoId(null);
      setForm({ nome: '', endereco: '', cpf: '' });
      buscarClientes();
    } catch (error) {
      console.error('Erro ao atualizar cliente:', error);
    }
  };

  const deletarCliente = async (id) => {
    if (!window.confirm('Tem certeza que deseja deletar este cliente?')) return;

    try {
      await axios.delete(`http://localhost:3001/api/clientes/${id}`);
      buscarClientes();
    } catch (error) {
      console.error('Erro ao deletar cliente:', error);
    }
  };

  
  return (
    <div className="container mt-4">
      <div className="card border-success">
        <div className="card-header bg-success text-white">
          <h4>📋 Lista de Clientes</h4>
        </div>
        <div className="card-body">
          {clientes.length === 0 ? (
            <p>Nenhum cliente encontrado.</p>
          ) : (
            <table className="table table-bordered table-striped">
              <thead className="table-success">
                <tr>
                  <th>Nome</th>
                  <th>Endereço</th>
                  <th>CPF</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {clientes.map((cliente) => (
    <tr key={cliente.id}>
                     <td>
            {editandoId === cliente.id ? (
                <input
                   className="form-control"
                   value={form.nome}
                  onChange={(e) => setForm({ ...form, nome: e.target.value })}
                />
                   ) : (
                    cliente.nome
                      )}
                    </td>
                    <td>
                {editandoId === cliente.id ? (
                <input
                  className="form-control"
                  value={form.endereco}
                  onChange={(e) => setForm({ ...form, endereco: e.target.value })}
                  />
                 ) : (
                cliente.endereco
                      )}
                  </td>
                  <td>
             {editandoId === cliente.id ? (
                <input
                  className="form-control"
                  value={form.cpf}
                  onChange={(e) => setForm({ ...form, cpf: e.target.value })}
                  />
                 ) : (
              cliente.cpf
                    )}
                </td>
                <td>
                {editandoId === cliente.id ? (
                      <>
                      <button className="btn btn-success btn-sm me-2" onClick={salvarEdicao}>💾 Salvar</button>
                      <button className="btn btn-secondary btn-sm" onClick={cancelarEdicao}>❌ Cancelar</button>
                      </>
                     ) : (
                      <>
                      <button className="btn btn-warning btn-sm me-2" onClick={() => iniciarEdicao(cliente)}>✏️ Editar</button>
                      <button className="btn btn-danger btn-sm" onClick={() => deletarCliente(cliente.id)}>🗑️ Deletar</button>
                     </>
                      )}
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

                    
export default ListaClientes;

