# Cloud Lab – Laboratoire de conteneurisation et Cloud Computing

## 1. Présentation du projet

Cloud Lab est un projet pratique réalisé dans le cadre du Master 1 SI/SR, dans le domaine de la virtualisation et du Cloud Computing.

Il consiste à construire un environnement composé de plusieurs conteneurs Docker afin de comprendre leur fonctionnement, leur communication et la persistance des données.

Le laboratoire repose sur une application web Node.js connectée à une base de données MySQL. Les deux services sont orchestrés avec Docker Compose.

## 2. Objectifs

- Comprendre la différence entre virtualisation et conteneurisation.
- Manipuler les images et les conteneurs Docker.
- Créer une image personnalisée avec un Dockerfile.
- Développer et conteneuriser une application Node.js.
- Installer et configurer une base de données MySQL.
- Mettre en place la communication entre Node.js et MySQL.
- Configurer les réseaux et les volumes Docker.
- Assurer la persistance des données.
- Orchestrer plusieurs services avec Docker Compose.
- Utiliser Git et GitHub pour le suivi du code source.
- Découvrir le déploiement sur AWS EC2 et l'orchestration avec K3s.

## 3. Environnement de travail

### Machine hôte
- Système d'exploitation : Windows 11.
- Virtualisation : Oracle VirtualBox.
- Gestion du code source : Git for Windows.
- Éditeur : Visual Studio Code.

### Machine virtuelle
- Système d'exploitation : Ubuntu 24.04 LTS.
- Docker Engine : 29.10.2.
- Docker Compose : v5.8.1.

### Dossier du projet
- Windows : `C:\Users\balde\P-Ubuntu\Cloud-lab`
- Ubuntu : `/media/sf_Cloud-lab`

## 4. Technologies utilisées

- **Docker** : création et exécution des conteneurs.
- **Docker Compose** : orchestration des services.
- **Node.js** : application web.
- **MySQL 8.4** : système de gestion de base de données.
- **mysql2** : bibliothèque de communication entre Node.js et MySQL.
- **Git** : gestion des versions.
- **GitHub** : hébergement du dépôt.
- **AWS EC2** : extension prévue pour le déploiement distant.
- **K3s** : extension prévue pour la découverte de Kubernetes.

## 5. Architecture actuelle

Le laboratoire comprend deux services principaux :

- `web` : application Node.js accessible sur le port 3000.
- `db` : base de données MySQL accessible depuis le réseau interne Docker.

Les deux services communiquent à travers le réseau Docker `cloud-lab-network`.

Les données MySQL sont conservées dans le volume Docker `cloud-lab-db-data`, ce qui permet de les préserver même lorsque les conteneurs sont supprimés puis recréés.

## 6. Structure du projet

```text
Cloud-lab/
├── application/
│   ├── src/
│   │   └── server.js
│   └── package.json
├── docker/
│   ├── Dockerfile
│   └── docker-compose.yml
├── documentation/
│   ├── rapport-tp.md
│   ├── commandes.md
│   └── captures/
├── schemas/
│   └── architecture.png
├── .env
├── .gitignore
└── README.md
```

## 7. Lancement du projet

Depuis le terminal Ubuntu, se placer à la racine du projet :

```bash
cd /media/sf_Cloud-lab
```

Démarrer les services et construire l'image de l'application :

```bash
docker compose --env-file .env -f docker/docker-compose.yml up -d --build
```

Vérifier l'état des services :

```bash
docker compose --env-file .env -f docker/docker-compose.yml ps
```

Afficher les journaux :

```bash
docker compose --env-file .env -f docker/docker-compose.yml logs
```

Arrêter les conteneurs sans supprimer le volume de données :

```bash
docker compose --env-file .env -f docker/docker-compose.yml down
```

## 8. Tests réalisés

Les tests suivants ont été effectués avec succès :

- Exécution de l'image `hello-world`.
- Lancement et accès à un serveur Nginx.
- Construction d'une image personnalisée pour l'application Node.js.
- Démarrage des services Node.js et MySQL avec Docker Compose.
- Vérification de l'état de santé du service MySQL (`healthy`).
- Création de la base `cloud_lab` et de la table `test_persistance`.
- Connexion à MySQL avec l'utilisateur applicatif `cloud_user`.
- Vérification de la persistance des données après suppression et recréation des conteneurs.
- Communication entre Node.js et MySQL à travers la route `/db-test`.

Pour tester la communication avec MySQL, ouvrir :

```text
http://localhost:3000/db-test
```

La réponse JSON confirme que l'application Node.js récupère correctement les données enregistrées dans MySQL.

## 9. Sécurité

Les informations sensibles de connexion à MySQL sont stockées dans le fichier `.env`.

Ce fichier est exclu du suivi Git grâce au `.gitignore`. Il ne doit jamais être publié sur GitHub.

## 10. État d'avancement et perspectives

Le laboratoire Docker local est fonctionnel. Les étapes de conteneurisation, d'orchestration, de communication entre services et de persistance des données ont été réalisées et testées.

Les travaux restants sont :

- Finaliser la documentation du projet.
- Réaliser le schéma d'architecture.
- Ajouter les captures d'écran des tests.
- Mettre à jour le dépôt GitHub.
- Déployer le laboratoire sur AWS EC2.
- Découvrir les concepts de base de K3s.

## 11. Dépôt GitHub

Dépôt du projet :  
https://github.com/baldemalal653-dotcom/cloud-lab