const { DataTypes } = require('sequelize');
const sequelize = require('../database/db');

const ItemVenda = sequelize.define('ItemVenda', {
  vendaId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  produtoId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  quantidade: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  precoUnitario: {
    type: DataTypes.FLOAT,
    allowNull: false,
  }
});

module.exports = ItemVenda;
