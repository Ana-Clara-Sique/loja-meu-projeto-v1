import React, { useState } from 'react';
import axios from 'axios';

const CadastroCliente = () => {
  const [nome, setNome] = useState('');
  const [endereco, setEndereco] = useState('');
  const [cpf, setCpf] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post('http://localhost:3001/api/clientes', {
        nome,
        endereco,
        cpf
      });
      alert('Cliente cadastrado com sucesso!');
      setNome('');
      setEndereco('');
      setCpf('');
    } catch (error) {
      alert('Erro ao cadastrar cliente');
      console.error(error);
    }
  };

  return (
   <div className="container mt-4">
      <div className="card border-success">
        <div className="card-header bg-success text-white">
          <h4>🧍‍♂️ Cadastro de Cliente</h4>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Nome:</label>
              <input
                type="text"
                className="form-control"
                placeholder="Digite o nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Endereço:</label>
              <input
                type="text"
                className="form-control"
                placeholder="Digite o endereço"
                value={endereco}
                onChange={(e) => setEndereco(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">CPF:</label>
              <input
                type="text"
                className="form-control"
                placeholder="Digite o CPF"
                value={cpf}
                onChange={(e) => setCpf(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-success">Cadastrar Cliente</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CadastroCliente;
