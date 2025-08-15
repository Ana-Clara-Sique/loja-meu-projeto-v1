const express = require('express');
const router = express.Router();

const vendaRoutes = require('./vendaRoutes');
const usuarioRoutes = require('./usuarioRoutes');
const clienteRoutes = require('./clienteRoutes');
const produtoRoutes = require('./produtoRoutes');
const tipoProdutoRoutes = require('./tipoProdutoRoutes');


router.use('/usuarios', usuarioRoutes);
router.use('/clientes', clienteRoutes);
router.use('/produtos', produtoRoutes);
router.use('/tipos-produto', tipoProdutoRoutes);
router.use('/vendas', vendaRoutes); 

module.exports = router;







 
