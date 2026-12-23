# Fiche des commandes — Projet Cloud Lab

## 1. Commandes Linux (Ubuntu)

| Commande | Rôle |
|---|---|
| `pwd` | Afficher le répertoire courant |
| `ls -la` | Afficher les fichiers, y compris les fichiers cachés |
| `ls -R` | Afficher l'arborescence des dossiers |
| `cd dossier` | Entrer dans un dossier |
| `mkdir dossier` | Créer un dossier |
| `nano fichier` | Créer ou modifier un fichier |
| `cat fichier` | Afficher le contenu d'un fichier |
| `tail -n 20 fichier` | Afficher les 20 dernières lignes |

## 2. Commandes Docker

| Commande | Rôle |
|---|---|
| `docker --version` | Vérifier la version de Docker |
| `docker info` | Afficher les informations du moteur Docker |
| `docker run hello-world` | Tester Docker avec un premier conteneur |
| `docker images` | Lister les images disponibles |
| `docker ps` | Afficher les conteneurs en cours d'exécution |
| `docker ps -a` | Afficher tous les conteneurs |
| `docker logs cloud-lab-app` | Consulter les journaux de l'application |
| `docker inspect cloud-lab-db` | Examiner les informations d'un conteneur |
| `docker volume ls` | Lister les volumes Docker |
| `docker network ls` | Lister les réseaux Docker |

## 3. Commandes Docker Compose du projet

Dans ce projet, le fichier Compose se trouve dans `docker/` et le fichier `.env` à la racine. Nous utilisons donc les options suivantes :

`--env-file .env -f docker/docker-compose.yml`

### Démarrer les services

```bash
docker compose --env-file .env -f docker/docker-compose.yml up -d
```

### Construire l'image et démarrer les services

```bash
docker compose --env-file .env -f docker/docker-compose.yml up -d --build
```

### Vérifier les services

```bash
docker compose --env-file .env -f docker/docker-compose.yml ps
```

### Consulter les journaux

```bash
docker compose --env-file .env -f docker/docker-compose.yml logs
```

Pour consulter uniquement l'application :

```bash
docker compose --env-file .env -f docker/docker-compose.yml logs web
```

### Arrêter les services

```bash
docker compose --env-file .env -f docker/docker-compose.yml stop
```

### Arrêter et supprimer les conteneurs du projet

```bash
docker compose --env-file .env -f docker/docker-compose.yml down
```

**Attention :** ne pas ajouter `-v` à cette dernière commande, car cela pourrait supprimer les volumes et les données persistantes.

## 4. Commandes MySQL

### Ouvrir le terminal MySQL dans le conteneur

```bash
docker compose --env-file .env -f docker/docker-compose.yml exec db mysql -u cloud_user -p cloud_lab
```

### Afficher les bases de données

```sql
SHOW DATABASES;
```

### Sélectionner la base de données

```sql
USE cloud_lab;
```

### Afficher les tables

```sql
SHOW TABLES;
```

### Afficher les données enregistrées

```sql
SELECT * FROM test_persistance;
```

### Quitter MySQL

```sql
EXIT;
```

## 5. Tests de l'application

### Tester l'application depuis Ubuntu

```bash
curl http://localhost:3000
```

### Tester la connexion entre Node.js et MySQL

```bash
curl http://localhost:3000/db-test
```

Une réponse contenant `"success": true` confirme que l'application a réussi à communiquer avec la base de données.

## 6. Commandes Git — PowerShell Windows

Git est utilisé depuis Windows, dans le dossier du projet :

```powershell
cd C:\Users\balde\P-Ubuntu\Cloud-lab
```

### Vérifier l'installation

```powershell
git --version
```

### Vérifier l'état du dépôt

```powershell
git status
```

### Ajouter les fichiers au suivi Git

```powershell
git add .
```

### Créer un commit

```powershell
git commit -m "Mise à jour du projet Cloud Lab"
```

### Envoyer les modifications sur GitHub

```powershell
git push origin main
```

### Consulter l'historique

```powershell
git log --oneline
```

## 7. Notions importantes à retenir

- **Image Docker :** modèle utilisé pour créer un conteneur.
- **Conteneur :** instance en cours d'exécution d'une image.
- **Dockerfile :** fichier qui décrit la construction d'une image personnalisée.
- **Docker Compose :** outil permettant de définir et gérer plusieurs services.
- **Réseau Docker :** permet aux conteneurs de communiquer entre eux.
- **Volume Docker :** permet de conserver les données indépendamment du cycle de vie des conteneurs.
- **Git :** outil de gestion de versions du code.
- **GitHub :** plateforme d'hébergement et de partage de dépôts Git.

---

**Projet :** Cloud Lab  
**Environnement :** Windows 11, VirtualBox, Ubuntu 24.04 LTS et Docker  
**Formation :** Master 1 SI/SR
