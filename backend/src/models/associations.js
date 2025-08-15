const Produto = require('./Produto');
const TipoProduto = require('./TipoProduto');
const Venda = require('./Venda');
const ItemVenda = require('./ItemVenda');
const Cliente = require('./Cliente');

// Associações Produto e Tipo Produto
TipoProduto.hasMany(Produto, {
  foreignKey: 'tipoProdutoId',
  as: 'produtos',
});

Produto.belongsTo(TipoProduto, {
  foreignKey: 'tipoProdutoId',
  as: 'tipo',
});

// Associações Venda e ItemVenda 

// Venda → muitos Itens
Venda.hasMany(ItemVenda, { foreignKey: 'vendaId', as: 'itens' });
ItemVenda.belongsTo(Venda, { foreignKey: 'vendaId' });

// ItemVenda → Produto
ItemVenda.belongsTo(Produto, { foreignKey: 'produtoId' });

// Venda → Cliente
Venda.belongsTo(Cliente, { foreignKey: 'clienteId' });


