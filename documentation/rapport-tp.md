# RAPPORT DE TRAVAUX PRATIQUES – CLOUD LAB

## Projet 1 : Laboratoire de conteneurisation et Cloud Computing

**Niveau :** Master 1 SI/SR  
**Environnement :** Windows 11, VirtualBox et Ubuntu 24.04 LTS  
**Date :** 23 décembre 2026

---

# 1. Introduction

Dans le cadre de notre apprentissage de la virtualisation et du Cloud Computing, nous avons réalisé un laboratoire pratique nommé **Cloud Lab**.

Ce projet consiste à mettre en place un environnement de conteneurisation avec Docker afin de découvrir la création, l'exécution et l'administration des conteneurs.

Le laboratoire repose sur une application web développée avec Node.js et une base de données MySQL. Ces deux services sont exécutés dans des conteneurs distincts et orchestrés à l'aide de Docker Compose.

Ce travail permet de mettre en pratique les notions d'images, de conteneurs, de réseaux, de volumes, de persistance des données et de communication entre services.

# 2. Objectifs du TP

Les principaux objectifs de ce laboratoire sont :

- Comprendre les principes de la conteneurisation.
- Installer et utiliser Docker sous Linux.
- Manipuler les images et les conteneurs.
- Construire une image personnalisée avec un Dockerfile.
- Développer une application web avec Node.js.
- Installer et configurer une base de données MySQL.
- Mettre en place la communication entre plusieurs conteneurs.
- Utiliser Docker Compose pour orchestrer les services.
- Configurer les réseaux et les volumes Docker.
- Vérifier la persistance des données.
- Utiliser Git et GitHub pour gérer le projet.

# 3. Environnement de travail

## 3.1. Machine hôte

Le système principal utilisé est Windows 11.

Les outils utilisés sont :
- Oracle VirtualBox pour la virtualisation.
- Git for Windows pour la gestion du code source.
- PowerShell pour les commandes Git.
- Visual Studio Code pour la modification des fichiers.

## 3.2. Machine virtuelle

Une machine virtuelle Ubuntu 24.04 LTS a été utilisée pour réaliser les manipulations Linux et Docker.

Les versions installées sont :
- Docker Engine : 29.10.2.
- Docker Compose : v5.8.1.

## 3.3. Dossier partagé

Un dossier partagé entre Windows et Ubuntu a été configuré afin de faciliter l'échange des fichiers du projet.

Chemin Windows :

`C:\Users\balde\P-Ubuntu\Cloud-lab`

Chemin Ubuntu :

`/media/sf_Cloud-lab`

Cette configuration permet de travailler sur les mêmes fichiers depuis les deux systèmes.

# 4. Organisation du laboratoire

Le projet est organisé autour de plusieurs dossiers :

- `application/` : contient le code source de l'application Node.js.
- `docker/` : contient le Dockerfile et le fichier Docker Compose.
- `documentation/` : contient les documents du projet.
- `schemas/` : contient les schémas d'architecture.

Les fichiers de configuration sensibles sont conservés dans un fichier `.env`, exclu du suivi Git.
## 2. Installation et prise en main de Docker

### 2.1 Vérification de l'installation

Après l'installation de Docker sur la machine virtuelle Ubuntu, plusieurs commandes ont été utilisées pour vérifier son fonctionnement.

```bash
docker --version
docker compose version
sudo systemctl status docker
```

Les versions obtenues étaient :
- Docker Engine : 29.10.2
- Docker Compose : v5.8.1

Le service Docker était actif et fonctionnel.

### 2.2 Exécution du premier conteneur

Pour vérifier que Docker fonctionnait correctement, le conteneur de test `hello-world` a été exécuté.

```bash
docker run hello-world
```

Cette commande a permis de télécharger l'image nécessaire et de lancer un premier conteneur. Le message de confirmation affiché a validé le bon fonctionnement de Docker.

### 2.3 Manipulation des images et des conteneurs

Plusieurs commandes ont été utilisées pour apprendre à gérer les images et les conteneurs Docker.

```bash
docker images
docker ps
docker ps -a
docker run
docker stop
docker rm
```

Ces manipulations ont permis de comprendre la différence entre une image Docker, qui sert de modèle, et un conteneur, qui est une instance en cours d'exécution ou arrêtée de cette image.

### 2.4 Test d'un serveur web Nginx

Un serveur web Nginx a été lancé dans un conteneur Docker afin de tester l'accès à un service web.

Cette manipulation a permis de comprendre la publication d'un port du conteneur vers la machine hôte et l'accès à une application depuis un navigateur.

### 2.5 Création d'une application Node.js

Une petite application web Node.js a ensuite été préparée dans le dossier `application/`.

Le fichier `package.json` décrit l'application et ses dépendances. Le fichier `src/server.js` contient le code du serveur web.

### 2.6 Création du Dockerfile

Un fichier `Dockerfile` a été créé dans le dossier `docker/` afin de définir les instructions nécessaires à la construction de l'image de l'application.

```dockerfile
FROM node:22-alpine

WORKDIR /app

COPY package.json ./

RUN npm install --omit=dev

COPY src/ ./src/

EXPOSE 3000

CMD ["npm", "start"]
```

Ce fichier utilise une image de base Node.js, définit le répertoire de travail, installe les dépendances, copie le code source et indique la commande de démarrage du serveur.

### 2.7 Construction et lancement de l'application

L'image de l'application a été construite à partir du Dockerfile, puis un conteneur a été lancé.

Cette étape a permis de comprendre comment transformer une application développée localement en une application exécutée dans un conteneur Docker.
## 3. Ajout de MySQL et orchestration avec Docker Compose

### 3.1. Installation et configuration de MySQL

Après la création de l'application Node.js, une base de données MySQL a été ajoutée au laboratoire.

L'objectif était de disposer d'un deuxième service indépendant, exécuté dans son propre conteneur Docker.

L'image officielle utilisée est :

```text
mysql:8.4
```

Le conteneur de base de données est nommé :

```text
cloud-lab-db
```

La base de données créée est :

```text
cloud_lab
```

Un utilisateur spécifique nommé `cloud_user` a également été créé pour permettre à l'application Node.js d'accéder à la base de données.

Les paramètres sensibles, notamment les mots de passe, sont fournis à travers les variables d'environnement définies dans le fichier `.env`.

Ce fichier est exclu du dépôt Git grâce au `.gitignore`.

### 3.2. Création de la base de données et de la table de test

Une table appelée `test_persistance` a été créée dans la base de données `cloud_lab`.

Structure de la table :

```sql
CREATE TABLE test_persistance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    message VARCHAR(255) NOT NULL
);
```

Une première donnée a été insérée pour vérifier le fonctionnement de MySQL :

```text
id : 1
message : Premiere donnee du Cloud Lab
```

Une requête SQL a ensuite permis de vérifier que la donnée était correctement enregistrée.

### 3.3. Mise en place de Docker Compose

Afin de gérer l'application Node.js et la base de données MySQL ensemble, un fichier `docker-compose.yml` a été créé dans le dossier `docker/`.

Ce fichier définit deux services :

- `web` : l'application Node.js.
- `db` : le serveur de base de données MySQL.

Il définit également les ports, les variables d'environnement, le réseau Docker et le volume de stockage.

La commande utilisée pour construire et démarrer les services est :

```bash
docker compose --env-file .env -f docker/docker-compose.yml up -d --build
```

Le fichier `.env` se trouve à la racine du projet. L'option `--env-file` permet donc de préciser son emplacement.

Les commandes suivantes permettent de vérifier le fonctionnement des services :

```bash
docker compose --env-file .env -f docker/docker-compose.yml ps
```

Pour consulter les journaux :

```bash
docker compose --env-file .env -f docker/docker-compose.yml logs
```

Cette configuration permet de démarrer et d'administrer plusieurs conteneurs à partir d'un seul fichier.

### 3.4. Configuration du réseau Docker

Un réseau personnalisé appelé `cloud-lab-network` a été défini dans Docker Compose.

Ce réseau permet aux conteneurs de communiquer entre eux.

L'application Node.js utilise le nom du service MySQL comme adresse de connexion :

```text
DB_HOST=db
```

Le port utilisé pour la communication interne avec MySQL est :

```text
3306
```

Le port 3000 est publié pour accéder à l'application Node.js depuis la machine hôte.

Le port MySQL n'est pas publié sur la machine hôte dans la configuration finale. La base de données reste accessible aux services du réseau Docker.

Cette organisation permet de séparer l'accès à l'application web de la communication interne avec la base de données.

### 3.5. Configuration du volume Docker

Pour assurer la conservation des données MySQL, un volume Docker nommé `cloud-lab-db-data` a été configuré.

Ce volume est associé au répertoire de stockage de MySQL :

```text
/var/lib/mysql
```

Le volume permet de conserver les données indépendamment du cycle de vie des conteneurs.

Il a été configuré comme volume externe dans le fichier Docker Compose afin de conserver son existence lors de la suppression des conteneurs.

La commande suivante permet de consulter les volumes disponibles :

```bash
docker volume ls
```

Le volume utilisé par le laboratoire est :

```text
cloud-lab-db-data
```

### 3.6. Test de persistance des données

Un test a été réalisé pour vérifier que les données MySQL restent disponibles après la suppression et la recréation des conteneurs.

Les manipulations effectuées sont les suivantes :

1. Création d'une donnée dans la table `test_persistance`.
2. Vérification de la présence de cette donnée.
3. Arrêt et suppression des conteneurs avec Docker Compose.
4. Redémarrage des services.
5. Nouvelle connexion à MySQL.
6. Vérification de la présence de la donnée initiale.

Commande utilisée pour arrêter et supprimer les conteneurs :

```bash
docker compose --env-file .env -f docker/docker-compose.yml down
```

Commande utilisée pour redémarrer les services :

```bash
docker compose --env-file .env -f docker/docker-compose.yml up -d
```

Après le redémarrage, la donnée de test était toujours présente dans la table `test_persistance`.

**Résultat :** le test confirme que le volume Docker assure correctement la persistance des données, même après la suppression et la recréation des conteneurs.

### 3.7. Communication entre Node.js et MySQL

Après avoir configuré les deux services, l'étape suivante a consisté à établir une communication entre l'application Node.js et la base de données MySQL.

La bibliothèque `mysql2` a été ajoutée au projet pour permettre à Node.js d'effectuer des requêtes SQL.

Les paramètres de connexion sont transmis à l'application à travers les variables d'environnement :

- `DB_HOST` : nom du service MySQL.
- `DB_PORT` : port de communication.
- `DB_NAME` : nom de la base de données.
- `DB_USER` : utilisateur applicatif.
- `DB_PASSWORD` : mot de passe de l'utilisateur.

Une route appelée `/db-test` a été ajoutée au serveur Node.js.

Cette route permet de tester la connexion à MySQL et de récupérer les données présentes dans la table `test_persistance`.

Après modification du code, l'image de l'application a été reconstruite avec :

```bash
docker compose --env-file .env -f docker/docker-compose.yml up -d --build
```

### 3.8. Vérification de la communication

Pour vérifier le fonctionnement de la communication entre les deux services, la commande suivante a été exécutée dans Ubuntu :

```bash
curl http://localhost:3000/db-test
```

Le serveur a retourné une réponse JSON contenant un message de confirmation et la donnée enregistrée dans MySQL.

Résultat obtenu :

```json
{
  "success": true,
  "message": "Connexion Node.js - MySQL réussie !",
  "donnees": [
    {
      "id": 1,
      "message": "Premiere donnee du Cloud Lab"
    }
  ]
}
```

**Résultat :** la connexion entre Node.js et MySQL est fonctionnelle. L'application peut interroger la base de données et récupérer les informations enregistrées.

### 3.9. Bilan de la partie

Cette partie a permis de mettre en pratique plusieurs notions importantes de Docker :

- Exécution de plusieurs services dans des conteneurs distincts.
- Gestion des services avec Docker Compose.
- Communication entre conteneurs à travers un réseau Docker.
- Utilisation des variables d'environnement.
- Stockage persistant avec un volume Docker.
- Communication entre une application Node.js et une base MySQL.

Le laboratoire dispose désormais d'une application web reliée à une base de données, avec une gestion centralisée des services et une persistance des données.
