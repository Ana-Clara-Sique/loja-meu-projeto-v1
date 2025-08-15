const app = require('./src/app');
const sequelize = require('./src/database/db');
const Produto = require('./src/models/Produto');
const TipoProduto = require('./src/models/TipoProduto');
const Venda = require('./src/models/Venda');
const ItemVenda = require('./src/models/ItemVenda');
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});

sequelize.sync().then(() => {
  console.log('📦 Banco sincronizado!');
});
