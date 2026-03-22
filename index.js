const express = require('express');
const cors = require('cors');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const sequelize = require('./config/database');
const routes = require('./routes/route');

const app = express();

const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Blog API',
            version: '1.0.0',
            description: 'API CRUD pour blog avec MySQL, par Brenda'
        },
        servers: [
            { url: 'http://localhost:2500', description: 'Serveur local' }
        ]
    },
    apis: ['./routes/*.js']
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
    console.log(`[REQUEST] ${req.method} ${req.originalUrl}`);
    next();
});

console.log('[INIT] Initialisation de l\'API Express...');

// Connexion à MySQL avec Sequelize
sequelize.authenticate()
    .then(() => {
        console.log('[DB] Connexion MySQL réussie');
        return sequelize.sync(); // Synchronise les modèles avec la DB
    })
    .then(() => {
        console.log('[DB] Modèles synchronisés');
    })
    .catch(err => {
        console.error('[DB] Erreur de connexion MySQL:', err.message);
        process.exit(1);
    });

// Routes
app.use('/api', routes);

// Route de vérification
app.get('/', (req, res) => {
    console.log('[GET] / - Vérification API');
    res.send('API backend blog brenda - OK');
});

// Gestion des erreurs 404
app.use((req, res) => {
    console.log(`[404] Route non trouvée: ${req.method} ${req.path}`);
    res.status(404).json({ error: 'Route non trouvée' });
});

// Gestion des erreurs globales
app.use((err, req, res, next) => {
    console.error('[ERROR] Middleware de gestion des erreurs globales:', err);

    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({ success: false, error: 'JSON invalide' });
    }

    res.status(err.status || 500).json({
        success: false,
        error: err.message || 'Erreur du serveur'
    });
});

const port = 2500;
app.listen(port, () => {
    console.log(`[SERVER] Le serveur tourne sur http://localhost:${port}`);
});