const http = require('http');

function makeRequest(options, data = null) {
    return new Promise((resolve, reject) => {
        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                try {
                    const json = JSON.parse(body);
                    resolve({ status: res.statusCode, data: json });
                } catch (e) {
                    resolve({ status: res.statusCode, data: body });
                }
            });
        });

        req.on('error', reject);

        if (data) {
            req.write(JSON.stringify(data));
        }
        req.end();
    });
}

async function testAPI() {
    console.log('🧪 Test de l\'API MySQL...\n');

    try {
        // Test création
        console.log('📝 Création d\'un blog...');
        const createResponse = await makeRequest({
            hostname: 'localhost',
            port: 2500,
            path: '/api/blogs',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }
        }, {
            titre: 'Test MySQL API',
            contenu: 'Contenu test avec MySQL',
            auteur: 'Brenda'
        });

        console.log('Status:', createResponse.status);
        console.log('Response:', JSON.stringify(createResponse.data, null, 2));

        // Test récupération
        console.log('\n📖 Récupération des blogs...');
        const getResponse = await makeRequest({
            hostname: 'localhost',
            port: 2500,
            path: '/api/blogs',
            method: 'GET'
        });

        console.log('Status:', getResponse.status);
        console.log('Blogs:', JSON.stringify(getResponse.data, null, 2));

        console.log('\n✅ Tests terminés avec succès !');

    } catch (error) {
        console.error('❌ Erreur lors des tests:', error.message);
    }
}

// Démarrer le serveur en arrière-plan d'abord
const { spawn } = require('child_process');
const server = spawn('node', ['index.js'], { cwd: __dirname, detached: true });

setTimeout(() => {
    testAPI().then(() => {
        server.kill();
        process.exit(0);
    });
}, 2000);