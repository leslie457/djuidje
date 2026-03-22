const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('blogdb', 'brenda', 'brenda237', {
    host: 'localhost',
    dialect: 'mysql',
    logging: console.log, // Pour déboguer les requêtes SQL
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    }
});

console.log('[DB] Configuration Sequelize initialisée');

module.exports = sequelize;