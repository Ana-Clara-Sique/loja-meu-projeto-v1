const { DataTypes } = require('sequelize');
const sequelize = require('../database/db');

const Produto = sequelize.define('Produto', {
  nome: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  barCode: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  preco: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  quantidade: {
    type: DataTypes.INTEGER,
    allowNull: true,
    defaultValue: 0,
  }
});



module.exports = Produto;
