const { DataTypes } = require('sequelize');
const sequelize = require('../database/db');

const Venda = sequelize.define('Venda', {
  clienteId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  data: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
  total: {
    type: DataTypes.FLOAT,
    allowNull: false,
    defaultValue: 0,
  }
});

module.exports = Venda;
