# Cahier des charges — Projet Cloud Lab

## 1. Présentation du projet

**Intitulé :** Projet 1 – Laboratoire de conteneurs (Virtualisation et Cloud Computing)

Le projet Cloud Lab consiste à mettre en place un laboratoire pratique de conteneurisation à l'aide de Docker. Il permet de découvrir les images, les conteneurs, les réseaux, les volumes et l'orchestration de plusieurs services avec Docker Compose.

Le laboratoire repose sur une application web Node.js communiquant avec une base de données MySQL.

## 2. Objectif général

Concevoir et déployer un environnement conteneurisé fonctionnel afin de comprendre les principaux mécanismes de Docker et les bases de la gestion d'une infrastructure applicative.

## 3. Objectifs spécifiques

- Comprendre la différence entre virtualisation et conteneurisation.
- Installer et configurer Docker sur une machine virtuelle Linux.
- Manipuler les images et les conteneurs.
- Construire une image personnalisée avec un Dockerfile.
- Déployer une application web Node.js.
- Installer et configurer une base de données MySQL.
- Assurer la communication entre l'application et la base de données.
- Créer un réseau Docker.
- Utiliser les volumes pour assurer la persistance des données.
- Orchestrer les services avec Docker Compose.
- Utiliser Git et GitHub pour gérer les versions du projet.
- Produire une documentation technique et un schéma d'architecture.

## 4. Environnement technique

| Élément | Technologie |
|---|---|
| Système hôte | Windows 11 |
| Virtualisation | VirtualBox |
| Machine virtuelle | Ubuntu 24.04 LTS |
| Conteneurisation | Docker Engine |
| Orchestration | Docker Compose |
| Application | Node.js |
| Base de données | MySQL 8.4 |
| Gestion de versions | Git |
| Hébergement du code | GitHub |

## 5. Architecture fonctionnelle

Le laboratoire est organisé autour de deux services principaux :

- **Service web :** une application Node.js exécutée dans un conteneur Docker et accessible sur le port 3000.
- **Service base de données :** un serveur MySQL exécuté dans un conteneur distinct.

Les deux services communiquent à travers un réseau Docker privé. Un volume nommé assure la conservation des données MySQL.

## 6. Organisation des travaux

### Étape 1 — Installation et découverte de Docker

- Installer Docker sur Ubuntu.
- Vérifier le fonctionnement du moteur Docker.
- Exécuter un premier conteneur avec l'image `hello-world`.
- Découvrir les commandes de base.

### Étape 2 — Manipulation des conteneurs et des images

- Télécharger et utiliser une image Nginx.
- Démarrer et arrêter des conteneurs.
- Examiner les images et les conteneurs.
- Tester l'accès à un serveur web.

### Étape 3 — Création d'une image personnalisée

- Préparer une application Node.js.
- Écrire un Dockerfile.
- Construire une image Docker personnalisée.
- Exécuter l'application dans un conteneur.

### Étape 4 — Mise en place de MySQL

- Déployer un conteneur MySQL.
- Créer une base de données.
- Créer une table et insérer des données.
- Configurer un utilisateur applicatif.

### Étape 5 — Communication entre les services

- Créer un réseau Docker.
- Connecter les conteneurs Node.js et MySQL.
- Configurer les variables d'environnement.
- Tester les échanges entre l'application et la base de données.

### Étape 6 — Persistance des données

- Créer un volume Docker nommé.
- Associer le volume au conteneur MySQL.
- Arrêter et redémarrer les services.
- Vérifier la conservation des données.

### Étape 7 — Orchestration avec Docker Compose

- Décrire les services dans `docker-compose.yml`.
- Configurer le réseau et le volume.
- Construire et démarrer l'ensemble des services.
- Vérifier le bon fonctionnement du laboratoire.

### Étape 8 — Documentation et gestion de versions

- Rédiger le rapport de TP.
- Préparer une fiche des commandes.
- Produire un schéma d'architecture.
- Organiser les fichiers du projet.
- Versionner le projet avec Git.
- Publier les modifications sur GitHub.

## 7. Structure attendue du projet

```text
Cloud-lab/
├── application/
│   ├── src/
│   │   └── server.js
│   ├── package.json
│   └── .dockerignore
├── docker/
│   ├── Dockerfile
│   └── docker-compose.yml
├── documentation/
│   ├── cahier-des-charges.md
│   ├── rapport-tp.md
│   ├── commandes.md
│   └── captures/
├── schemas/
│   └── architecture.png
├── .gitignore
└── README.md
```

## 8. Livrables attendus

- Une machine virtuelle Ubuntu avec Docker opérationnel.
- Une application Node.js conteneurisée.
- Une base de données MySQL conteneurisée.
- Un fichier Dockerfile.
- Un fichier Docker Compose.
- Un réseau Docker fonctionnel.
- Un volume assurant la persistance des données.
- Une communication opérationnelle entre Node.js et MySQL.
- Un dépôt GitHub contenant le projet.
- Un rapport de TP.
- Une fiche de commandes.
- Un schéma d'architecture.

## 9. Critères de validation

Le projet sera considéré comme fonctionnel lorsque :

1. Docker fonctionne correctement sur Ubuntu.
2. Les conteneurs peuvent être démarrés et arrêtés.
3. L'application Node.js est accessible sur le port 3000.
4. Le serveur MySQL fonctionne dans son conteneur.
5. L'application communique avec la base de données.
6. Les conteneurs communiquent à travers le réseau Docker.
7. Les données restent disponibles après l'arrêt et le redémarrage des services.
8. Docker Compose permet de gérer l'ensemble du laboratoire.
9. Les fichiers du projet sont documentés et versionnés sur GitHub.

## 10. Extensions possibles

Après la réalisation du laboratoire de base, les extensions suivantes pourront être étudiées :

- Déployer le laboratoire sur une instance AWS EC2.
- Découvrir Kubernetes avec K3s.
- Approfondir la sécurisation des conteneurs et des services.

Ces extensions sont des objectifs complémentaires et ne conditionnent pas la validation du laboratoire Docker de base.

## 11. Conclusion

Le projet Cloud Lab constitue un environnement d'apprentissage pratique permettant de comprendre les principes fondamentaux de la conteneurisation et du déploiement d'une application multi-services.

Il fournit une base technique pour approfondir les technologies cloud, l'administration système et réseau ainsi que l'orchestration de conteneurs.
