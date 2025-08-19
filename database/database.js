const {Sequelize} = require("sequelize")

const sequelize = new Sequelize('music', 'root', 'Funglo_1212.', {
  host: 'localhost',
  dialect: 'mysql'
});

module.exports= sequelize