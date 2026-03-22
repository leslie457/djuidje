const { Sequelize } = require('sequelize');

async function testConnection() {
    const sequelize = new Sequelize('blogdb', 'brenda', 'brenda237', {
        host: 'localhost',
        dialect: 'mysql',
        logging: false
    });

    try {
        await sequelize.authenticate();
        console.log('✅ Connexion MySQL réussie !');

        // Créer la table blogs si elle n'existe pas
        await sequelize.sync();
        console.log('✅ Table blogs synchronisée');

        // Tester une requête simple
        const [results] = await sequelize.query('SELECT 1 as test');
        console.log('✅ Requête SQL fonctionnelle');

    } catch (error) {
        console.error('❌ Erreur de connexion MySQL:', error.message);

        if (error.message.includes('ECONNREFUSED')) {
            console.log('\n💡 Solution : Démarrer MySQL');
            console.log('   sudo systemctl start mysql');
            console.log('   ou');
            console.log('   sudo service mysql start');
        }

        if (error.message.includes('Access denied')) {
            console.log('\n💡 Solution : Vérifier les credentials MySQL');
            console.log('   Utilisateur: brenda');
            console.log('   Mot de passe: brenda237');
        }
    } finally {
        await sequelize.close();
    }
}

testConnection();