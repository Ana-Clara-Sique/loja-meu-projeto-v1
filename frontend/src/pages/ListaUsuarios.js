import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ListaUsuarios = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [editandoId, setEditandoId] = useState(null);
  const [editNome, setEditNome] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editSenha, setEditSenha] = useState('');

  useEffect(() => {
    buscarUsuarios();
  }, []);

  const buscarUsuarios = async () => {
    try {
      const response = await axios.get('http://localhost:3001/api/usuarios');
      setUsuarios(response.data);
    } catch (error) {
      console.error('Erro ao buscar usuários:', error);
    }
  };

  const iniciarEdicao = (usuario) => {
    setEditandoId(usuario.id);
    setEditNome(usuario.nome);
    setEditEmail(usuario.email);
    setEditSenha(usuario.senha);
  };

  const cancelarEdicao = () => {
    setEditandoId(null);
    setEditNome('');
    setEditEmail('');
    setEditSenha('');
  };

  const salvarEdicao = async () => {
    try {
      await axios.put(`http://localhost:3001/api/usuarios/${editandoId}`, {
        nome: editNome,
        email: editEmail,
        senha: editSenha
      });
      cancelarEdicao();
      buscarUsuarios();
    } catch (error) {
      console.error('Erro ao atualizar usuário:', error);
    }
  };

  const deletarUsuario = async (id) => {
    if (!window.confirm('Tem certeza que deseja deletar este usuário?')) return;

    try {
      await axios.delete(`http://localhost:3001/api/usuarios/${id}`);
      buscarUsuarios();
    } catch (error) {
      console.error('Erro ao deletar usuário:', error);
    }
  };

  return (
    <div className="container mt-4">
      <div className="card border-primary">
        <div className="card-header bg-primary text-white">
          <h4>👥 Lista de Usuários</h4>
        </div>
        <div className="card-body">
          {usuarios.length === 0 ? (
            <p>Nenhum usuário encontrado.</p>
          ) : (
            <table className="table table-bordered table-hover">
              <thead className="table-primary">
                <tr>
                  <th>Nome</th>
                  <th>Email</th>
                  <th>Senha</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map((usuario) => (
                  <tr key={usuario.id}>
                    {editandoId === usuario.id ? (
                      <>
                        <td>
                          <input
                            className="form-control"
                            value={editNome}
                            onChange={(e) => setEditNome(e.target.value)}
                          />
                        </td>
                        <td>
                          <input
                            className="form-control"
                            value={editEmail}
                            onChange={(e) => setEditEmail(e.target.value)}
                          />
                        </td>
                        <td>
                          <input
                            className="form-control"
                            type="password"
                            value={editSenha}
                            onChange={(e) => setEditSenha(e.target.value)}
                          />
                        </td>
                        <td>
                          <button className="btn btn-success btn-sm me-2" onClick={salvarEdicao}>💾 Salvar</button>
                          <button className="btn btn-secondary btn-sm" onClick={cancelarEdicao}>❌ Cancelar</button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td>{usuario.nome}</td>
                        <td>{usuario.email}</td>
                        <td>••••••</td>
                        <td>
                          <button className="btn btn-warning btn-sm me-2" onClick={() => iniciarEdicao(usuario)}>✏️ Editar</button>
                          <button className="btn btn-danger btn-sm" onClick={() => deletarUsuario(usuario.id)}>🗑️ Deletar</button>
                        </td>
                      </>
                    )}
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

export default ListaUsuarios;
