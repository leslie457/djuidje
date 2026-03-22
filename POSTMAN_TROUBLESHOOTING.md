# Guide de dépannage Postman

## ✅ Vérifications préalables

### 1. Serveur démarré
```bash
cd '/home/brenda/Bureau/TP 222 /backend'
node index.js
```
Devrait afficher :
```
[SERVER] Le serveur tourne sur http://localhost:2500
[DB] Connexion MySQL réussie
```

### 2. Test rapide du serveur
```bash
node -e "
const http = require('http');
http.get('http://localhost:2500/api/health', (res) => {
  res.on('data', d => console.log(d.toString()));
});
"
```
Devrait retourner : `{"success":true,"message":"API active"}`

## 🔧 Configuration Postman

### URL de base
```
http://localhost:2500
```

### Headers requis
- `Content-Type: application/json`

### Timeout
- Augmente le timeout à 30 secondes dans Postman

## 📋 Requêtes de test

### 1. GET /api/health
- **Method**: GET
- **URL**: `http://localhost:2500/api/health`
- **Expected**: Status 200, `{"success":true,"message":"API active"}`

### 2. GET /api/blogs
- **Method**: GET
- **URL**: `http://localhost:2500/api/blogs`
- **Expected**: Status 200, liste des blogs

### 3. POST /api/blogs
- **Method**: POST
- **URL**: `http://localhost:2500/api/blogs`
- **Headers**:
  ```
  Content-Type: application/json
  ```
- **Body** (raw JSON):
  ```json
  {
    "titre": "Test Postman",
    "contenu": "Contenu de test depuis Postman",
    "auteur": "Brenda"
  }
  ```
- **Expected**: Status 201, blog créé

## 🚨 Erreurs communes et solutions

### "Could not get any response"
- **Cause**: Serveur non démarré ou port incorrect
- **Solution**: Vérifier que `node index.js` tourne et que le port est 2500

### "Connection refused"
- **Cause**: Serveur arrêté ou port occupé
- **Solution**: Redémarrer le serveur, vérifier le port

### "Request timeout"
- **Cause**: Timeout trop court dans Postman
- **Solution**: Augmenter le timeout à 30s dans les settings Postman

### "400 Bad Request" ou "422 Unprocessable Entity"
- **Cause**: JSON mal formaté ou champs manquants
- **Solution**: Vérifier le JSON dans le body, s'assurer que `titre`, `contenu`, `auteur` sont présents

### "500 Internal Server Error"
- **Cause**: Erreur serveur (probablement DB)
- **Solution**: Vérifier les logs du serveur, s'assurer que MySQL tourne

## 🛠️ Dépannage avancé

### Vérifier les logs du serveur
```bash
# Dans un terminal séparé
cd '/home/brenda/Bureau/TP 222 /backend'
node index.js
```
Regarder les logs pour les erreurs.

### Tester avec curl (si installé)
```bash
curl -X GET http://localhost:2500/api/health
curl -X POST http://localhost:2500/api/blogs \
  -H "Content-Type: application/json" \
  -d '{"titre":"Test","contenu":"Test","auteur":"Test"}'
```

### Vérifier le port
```bash
lsof -i :2500
# Ou
netstat -tulpn | grep :2500
```

### Redémarrer Postman
Parfois, fermer et rouvrir Postman résout les problèmes de cache.