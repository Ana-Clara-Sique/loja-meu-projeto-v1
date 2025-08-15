const express = require('express');
const router = express.Router();
const Cliente = require('../models/Cliente');
const associations =require('../models/associations');
// rotas dos clientes

// Cadastrar cliente
router.post('/', async (req, res) => {
  const { nome, endereco, cpf } = req.body;

  try {
    console.log('📥 Cliente recebido:', req.body);
    const cliente = await Cliente.create({ nome, endereco, cpf });
    res.status(201).json(cliente);
  } catch (error) {
    console.error('Erro ao cadastrar cliente:', error);
    res.status(500).json({ erro: 'Erro ao cadastrar cliente' });
  }
});

// Listar clientes
router.get('/', async (req, res) => {
  try {
    const clientes = await Cliente.findAll();
    res.json(clientes);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao listar clientes' });
  }
});

// Editar Clientes

router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { nome, endereco, cpf } = req.body;

  try {
    const cliente = await Cliente.findByPk(id);
    if (!cliente) return res.status(404).json({ erro: 'Cliente não encontrado' });

    await cliente.update({ nome, endereco, cpf });
    res.json(cliente);
  } catch (error) {
    console.error('Erro ao editar cliente:', error);
    res.status(500).json({ erro: 'Erro ao editar cliente' });
  }
});


//Excluir Clientes 

router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const cliente = await Cliente.findByPk(id);
    if (!cliente) return res.status(404).json({ erro: 'Cliente não encontrado' });

    await cliente.destroy();
    res.json({ mensagem: 'Cliente deletado com sucesso' });
  } catch (error) {
    console.error('Erro ao deletar cliente:', error);
    res.status(500).json({ erro: 'Erro ao deletar cliente' });
  }
});

module.exports = router;