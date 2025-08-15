const { DataTypes } = require('sequelize');
const sequelize = require('../database/db');

const TipoProduto = sequelize.define('TipoProduto', {
  descricao: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});


module.exports = TipoProduto;
