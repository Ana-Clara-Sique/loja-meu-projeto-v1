const express = require('express');
const router = express.Router();
const Venda = require('../models/Venda');
const ItemVenda = require('../models/ItemVenda');
const Produto = require('../models/Produto');
const Cliente = require('../models/Cliente');
const associations =require('../models/associations');

// Criar uma nova venda
router.post('/', async (req, res) => {
  const { clienteId, itens } = req.body;

  try {
    // Verifica se cliente existe
    const cliente = await Cliente.findByPk(clienteId);
    if (!cliente) return res.status(404).json({ error: 'Cliente não encontrado' });

    let total = 0;

    // Calcula o total com base nos itens
    for (const item of itens) {
      const produto = await Produto.findByPk(item.produtoId);
      if (!produto) return res.status(404).json({ error: `Produto ID ${item.produtoId} não encontrado` });

      // calcula total
      total += item.quantidade * item.precoUnitario;
    }

    // Cria a venda
    const novaVenda = await Venda.create({ clienteId, total });

    // Confrimar se a novaVenda.id existe
     if (!novaVenda || !novaVenda.id) {
      return res.status(500).json({ error: 'Erro ao criar venda (sem ID)' });
    }

    // Cria os itens da venda
    for (const item of itens) {
      await ItemVenda.create({
        vendaId: novaVenda.id,
        produtoId: item.produtoId,
        quantidade: item.quantidade,
        precoUnitario: item.precoUnitario,
      });
    }

    return res.status(201).json({ message: 'Venda criada com sucesso', venda: novaVenda });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao criar venda' });
  }
});

//Lista as Vendas  
router.get('/', async (req, res) => {
  try {
    const vendas = await Venda.findAll({
      include: [
        { model: Cliente, attributes: ['id', 'nome'] },
        {
          model: ItemVenda,
          as: 'itens',
          include: [{ model: Produto, attributes: ['id', 'nome'] }],
        },
      ],
      order: [['createdAt', 'DESC']],
    });
    return res.json(vendas);
  } catch (error) {
    console.error('Erro ao listar vendas:', error);
    return res.status(500).json({ error: 'Erro ao listar vendas' });
  }
});


// Deletar Venda 

router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const venda = await Venda.findByPk(id);
    if (!venda) return res.status(404).json({ error: 'Venda não encontrada' });

    // Deleta itens primeiro
    await ItemVenda.destroy({ where: { vendaId: id } });

    // Deleta a venda
    await venda.destroy();

    res.json({ message: 'Venda deletada com sucesso' });
  } catch (error) {
    console.error('Erro ao deletar venda:', error);
    res.status(500).json({ error: 'Erro ao deletar venda' });
  }
});




module.exports = router;
