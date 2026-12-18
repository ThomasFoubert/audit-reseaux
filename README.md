# Audit réseaux

Questionnaire en ligne pour auditer la présence d'une organisation sur les réseaux sociaux et préparer sa stratégie (Tom&Com).

- `index.html` : la page du questionnaire (servie par GitHub Pages), adaptée au téléphone.
- `relais/` : le relais Cloudflare Worker qui vérifie le code d'accès et range les réponses dans le dépôt privé.

Ce dépôt ne contient **aucune donnée client** : les réponses sont stockées dans un dépôt privé séparé.

© Thomas Foubert. Tous droits réservés.

## Mise en ligne

1. **Page publique** : Settings › Pages › Source *Deploy from a branch* › branche `main`, dossier `/ (root)` › Save. La page s'ouvre ensuite à l'adresse https://thomasfoubert.github.io/audit-reseaux/
2. **Relais** (envoi automatique des réponses) : voir `relais/LISEZMOI.md`. Sans relais, la page fonctionne en mode test : les réponses sont téléchargées dans un fichier que le client t'envoie.
3. Après toute modification de `questions/questions.csv` ou de `src/app.html`, lancer `python3 build.py` pour régénérer `index.html`.
