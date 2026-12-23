
const http = require('http');
const mysql = require('mysql2/promise');

const PORT = 3000;

// Configuration de la connexion à MySQL
const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    ssl: undefined,
    allowPublicKeyRetrieval: true
});

const server = http.createServer(async (req, res) => {

    // Route de test de connexion à MySQL
    if (req.url === '/db-test') {
        try {
            const [rows] = await db.execute(
                'SELECT id, message FROM test_persistance'
            );

            res.writeHead(200, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            res.end(JSON.stringify({
                success: true,
                message: 'Connexion Node.js - MySQL réussie !',
                donnees: rows
            }, null, 2));

        } catch (error) {
            console.error('Erreur MySQL :', error.message);

            res.writeHead(500, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            res.end(JSON.stringify({
                success: false,
                message: 'Erreur de connexion ou de lecture MySQL'
            }));
        }

        return;
    }

    // Page d'accueil
    res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8'
    });

    res.end(`
        <!DOCTYPE html>
        <html lang="fr">
        <head>
            <meta charset="UTF-8">
            <title>Cloud Lab</title>
        </head>
        <body>
            <h1>Bienvenue dans mon Cloud Lab !</h1>
            <p>Cette application fonctionne avec Node.js.</p>
            <p>Elle est exécutée dans un conteneur Docker.</p>
            <p>Master 1 SI/SR - Virtualisation et Cloud Computing</p>
            <a href="/db-test">Tester la connexion à MySQL</a>
        </body>
        </html>
    `);
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});
