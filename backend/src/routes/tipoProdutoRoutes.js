const express = require('express');
const router = express.Router();
const TipoProduto = require('../models/TipoProduto');
const associations =require('../models/associations');


// rotas TipoProduto


// Listar tipos de produto
router.get('/', async (req, res) => {
  try {
    const tipos = await TipoProduto.findAll();
    res.json(tipos);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao listar tipos de produto' });
  }
});

// Cadastrar tipo de produto
router.post('/', async (req, res) => {
  const { descricao } = req.body;
  try {
    const tipo = await TipoProduto.create({ descricao });
    res.status(201).json(tipo);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao cadastrar tipo de produto' });
  }
});



// Editar tipo de produto
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { descricao } = req.body;

  try {
    const tipo = await TipoProduto.findByPk(id);
    if (!tipo) return res.status(404).json({ erro: 'Tipo não encontrado' });

    await tipo.update({ descricao });
    res.json(tipo);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao atualizar tipo de produto' });
  }
});

// Deletar tipo de produto
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const tipo = await TipoProduto.findByPk(id);
    if (!tipo) return res.status(404).json({ erro: 'Tipo não encontrado' });

    await tipo.destroy();
    res.json({ mensagem: 'Tipo de produto deletado com sucesso' });
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao deletar tipo de produto' });
  }
});

module.exports = router;