const express = require('express');
const router = express.Router();
const Produto =require('../models/Produto');
const associations =require('../models/associations');
//Rotas do Produtos

// Cadastrar produto
router.post('/', async (req, res) => {
  const { nome, barCode, preco, quantidade, tipoProdutoId } = req.body;

  try {
    console.log('📦 Produto recebido:', req.body);
    const produto = await Produto.create({ nome, barCode, preco, quantidade, tipoProdutoId });
    res.status(201).json(produto);
  } catch (error) {
    console.error('Erro ao cadastrar produto:', error);
    res.status(500).json({ erro: 'Erro ao cadastrar produto' });
  }
});

// Listar produtos
router.get('/', async (req, res) => {
  try {
    const produtos = await Produto.findAll();
    res.json(produtos);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao listar produtos' });
  }
});

// Editar produto
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { nome, barCode, preco, quantidade, tipoProdutoId } = req.body;

  try {
    const produto = await Produto.findByPk(id);
    if (!produto) {
      return res.status(404).json({ erro: 'Produto não encontrado' });
    }

    await produto.update({ nome, barCode, preco, quantidade, tipoProdutoId });
    res.json(produto);
  } catch (error) {
    console.error('Erro ao editar produto:', error);
    res.status(500).json({ erro: 'Erro ao editar produto' });
  }
});


// Deletar produto
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const produto = await Produto.findByPk(id);
    if (!produto) {
      return res.status(404).json({ erro: 'Produto não encontrado' });
    }

    await produto.destroy();
    res.json({ mensagem: 'Produto deletado com sucesso' });
  } catch (error) {
    console.error('Erro ao deletar produto:', error);
    res.status(500).json({ erro: 'Erro ao deletar produto' });
  }
});

module.exports = router;