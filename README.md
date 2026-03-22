# API Backend Blog

## Installation

1. Installer les dépendances :
   ```bash
   npm install
   ```

2. Installer et configurer MySQL :
   ```bash
   # Ubuntu/Debian
   sudo apt update
   sudo apt install mysql-server

   # Démarrer MySQL
   sudo systemctl start mysql

   # Créer l'utilisateur et la base de données
   sudo mysql -e "CREATE USER 'brenda'@'localhost' IDENTIFIED BY 'brenda237';"
   sudo mysql -e "CREATE DATABASE blogdb;"
   sudo mysql -e "GRANT ALL PRIVILEGES ON blogdb.* TO 'brenda'@'localhost';"
   sudo mysql -e "FLUSH PRIVILEGES;"
   ```

3. Tester la connexion DB :
   ```bash
   node test-db.js
   ```

4. Démarrer le serveur :
   ```bash
   npm start
   # ou en développement
   npm run dev
   ```

## Configuration DB

- **Type** : MySQL
- **Host** : localhost
- **Database** : blogdb
- **User** : brenda
- **Password** : brenda237

## Endpoints

- `GET /api/health` - Vérification API
- `GET /api/blogs` - Récupérer tous les blogs
- `GET /api/blogs/:id` - Récupérer un blog par ID
- `POST /api/blogs` - Créer un blog (body: {titre, contenu, auteur})
- `PUT /api/blogs/:id` - Mettre à jour un blog
- `DELETE /api/blogs/:id` - Supprimer un blog

## Test

```bash
# Créer un blog
curl -X POST http://localhost:2500/api/blogs \
  -H "Content-Type: application/json" \
  -d '{"titre":"Test MySQL","contenu":"Contenu test","auteur":"Brenda"}'

# Récupérer tous les blogs
curl http://localhost:2500/api/blogs
```