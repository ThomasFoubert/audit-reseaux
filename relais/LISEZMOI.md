# Relais de l'audit

Le relais fait le lien entre la page publique et la base privée `audit-clients`. Il vérifie le code d'accès du client, puis range ses réponses dans `audits/<identifiant>/`. La clé GitHub reste chez Cloudflare : elle n'apparaît jamais dans la page.

Tant que le relais n'est pas en place, la page fonctionne en **mode test** : à la fin, les réponses sont téléchargées dans un fichier que le client t'envoie.

## Mise en place (environ 15 minutes, faisable sur téléphone)

1. **Clé GitHub.** github.com › Settings › Developer settings › Personal access tokens › Fine-grained tokens › Generate new token. Nom : `relais-audit`. Repository access : *Only select repositories* › `audit-clients`. Permissions › Repository › **Contents : Read and write**. Copie la clé (elle ne s'affiche qu'une fois).
2. **Cloudflare.** Crée un compte gratuit sur dash.cloudflare.com › Workers & Pages › Create › Worker. Nom : `audit-relais`. Deploy, puis Edit code : remplace tout par le contenu de `worker.js`, puis Deploy.
3. **Variables.** Dans le Worker › Settings › Variables and secrets :
   - `GITHUB_TOKEN` (type *Secret*) : la clé de l'étape 1 ;
   - `DEPOT` : `ThomasFoubert/audit-clients` ;
   - `ORIGINE` : `https://thomasfoubert.github.io`.
4. **Adresse.** Copie l'adresse du Worker (du type `https://audit-relais.<ton-compte>.workers.dev`) et donne-la à Claude : il la met dans la page (constante `RELAIS`).

## Donner accès à une organisation

Ajoute une ligne dans `audit-clients/clients.csv` : `id` court sans espace, `nom`, `profil`, `code` (au moins 4 caractères, à transmettre au client), `statut` (`ouvert`, ou `clos` pour couper l'accès).
