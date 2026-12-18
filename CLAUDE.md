# Contexte pour Claude

Outil d'audit de stratégie réseaux sociaux de Thomas Foubert (offre Tom&Com).
Le client répond à un questionnaire en ligne. Thomas relit les réponses, puis Claude produit les livrables.

## Façon de travailler
- Répondre en français, en tutoyant Thomas. Il travaille surtout sur téléphone : réponses courtes, étapes claires.
- Rester neutre sur les contenus politiques (certains clients sont des organisations politiques).
- Ne jamais mettre de données client dans ce dépôt : il est public. Les clients et leurs réponses vont dans le dépôt privé `ThomasFoubert/audit-clients`.

## Organisation du dépôt
- `questions/questions.csv` : **source de vérité** des questions (179 lignes). Toutes les colonnes et tous les formats sont expliqués dans `questions/LISEZMOI.md`. Les 20 questions marquées `express` forment l'audit express.
- `src/app.html` : code du questionnaire. **Ne pas modifier `index.html` à la main.** Après chaque changement du CSV ou de `src/app.html`, lancer `python3 build.py`, qui régénère `index.html` avec le CSV intégré.
- `relais/` : Worker Cloudflare qui vérifie les codes d'accès et dépose les réponses dans `audit-clients/audits/<id>/`. Tant que `const RELAIS = ''` dans `src/app.html`, la page est en mode test : les réponses sont téléchargées dans un fichier JSON.
- `livrables/maquette.html` : maquette du board (récap visuel) et du bilan de stratégie (11 sections), produits après le questionnaire.

## Mise en ligne
Via GitHub Pages (branche `main`, dossier racine), à l'adresse https://thomasfoubert.github.io/audit-reseaux/.

## Parcours d'un audit
1. Ajouter le client dans `audit-clients/clients.csv` (colonnes `id,nom,profil,code,statut,cree,audit,contact`, statut `ouvert`) et lui donner son code.
2. Le client répond. Ses réponses arrivent en JSON, soit par le relais, soit par un fichier qu'il envoie.
3. Relever ses comptes sur Social Blade (`socialblade.com/<réseau>/user/<compte>`) :
   - comptes exacts uniquement ;
   - ne pas utiliser les copies archivées ;
   - ne jamais estimer un chiffre.
4. Produire le board et le bilan sur le modèle de `livrables/maquette.html`. Les prix des formules restent « à fixer » tant que Thomas ne les a pas donnés.

## Points ouverts
- Rédiger l'accord de données client (RGPD, art. 9 pour les données politiques), à faire relire par un juriste.
- Fixer les prix des formules.
- Mettre en place le relais Cloudflare.
