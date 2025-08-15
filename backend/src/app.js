const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const sequelize = require('./database/db');
const Usuario = require('./models/Usuario');
const Cliente = require('./models/Cliente');
const Produto = require('./models/Produto');
const associations = require('./models/associations');
const Venda = require('./models/Venda');
const ItemVendas = require('./models/ItemVenda');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api',routes);

// sincroniza com o banco de dados
sequelize.sync().then(() => {
  console.log('Banco de dados sincronizado com sucesso!');
}).catch((error) => {
  console.error('Erro ao sincronizar o banco de dados:', error);
});

module.exports = app;
