[![CI Liste de tâches](https://github.com/inovachrist-eng/examens_dev_ops/actions/workflows/ci.yml/badge.svg)](https://github.com/inovachrist-eng/examens_dev_ops/actions/workflows/ci.yml)

# examens_dev_ops

Application web de **liste de tâches** écrite en HTML, CSS et JavaScript (sans framework).
Elle permet d'ajouter des tâches, de les marquer comme terminées et d'afficher le nombre de tâches restantes.
Le site est servi par **nginx** dans un conteneur **Docker**, et sa structure est vérifiée par un **test PHP** exécuté dans une **CI GitHub Actions**.

## Fonctionnalités

- Ajouter une tâche via le champ de saisie et le bouton « Ajouter ».
- Cliquer sur une tâche pour la marquer comme terminée (texte barré).
- Compteur du nombre de tâches restantes, mis à jour automatiquement.

## Structure du projet

```
.
├── .github/workflows/ci.yml   # CI : vérification syntaxique + exécution des tests
├── docker/
│   ├── Dockerfile             # Image nginx:alpine avec les fichiers statiques
│   └── compose.yaml           # Service "web" exposé sur le port 8080
├── src/
│   ├── index.html             # Page de l'application
│   ├── style.css              # Mise en forme
│   └── script.js              # Logique (ajout, terminer, compteur)
├── tests/
│   └── verifier.php           # Test de présence des éléments et fonctions clés
└── README.md
```

## Prérequis

- Un navigateur, pour l'utilisation locale (aucune dépendance).
- **PHP 8.3 ou supérieur**, pour lancer les tests.
- **Docker** avec Docker Compose, pour l'exécution en conteneur (optionnel).

## Utilisation locale

Aucun serveur n'étant nécessaire, il suffit d'ouvrir le fichier `src/index.html` dans un navigateur :

```bash
start src/index.html        # Windows
open src/index.html         # macOS
xdg-open src/index.html     # Linux
```

## Tests

Le test vérifie que les fichiers sources existent et contiennent les éléments attendus (`id="btn-ajouter"`, fonction `ajouterTache`) :

```bash
php -l tests/verifier.php   # vérification syntaxique
php tests/verifier.php      # exécution du test
```

Le test affiche `OK : structure et scripts verifies.` et renvoie le code de sortie `0` en cas de succès.

## Docker

Depuis le dossier `docker` :

```bash
cd docker
docker compose up --build
```

L'application est alors accessible sur <http://localhost:8080>.

Sans Docker Compose, depuis la racine du projet :

```bash
docker build -f docker/Dockerfile -t taches-web src
docker run --rm -p 8080:80 taches-web
```

## Intégration continue

Le workflow [`ci.yml`](.github/workflows/ci.yml) s'exécute à chaque `push` et `pull_request` :

1. installation de PHP 8.3 ;
2. `php -l tests/verifier.php` (vérification de syntaxe) ;
3. `php tests/verifier.php` (exécution des tests).

## Auteur

Kouadio Ahibe Christ Famien