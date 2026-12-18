# Base des questions

`questions.csv` est la source du questionnaire : la page la lit au chargement. Modifier une ligne ici modifie le questionnaire.

| Colonne | Contenu |
| --- | --- |
| ordre | Ordre d'affichage |
| id | Numéro de la question (ex. 2.5), ou code profil pour les blocs complémentaires (ex. P.1) |
| module, module_titre | Module de rattachement |
| question | Texte affiché au répondant |
| format | CU choix unique · CM choix multiple · CL classement · CU5 curseur de 0 à 5 · COUL couleurs (palette ou code hexadécimal) · MAT matrice : une ligne par élément des options, un choix par ligne parmi la colonne `choix` · `CM mois` les 12 mois · NB nombre · TC texte court · TL texte long · LI lien · FI fichier · GR grille · OK case à cocher. Les formats composés s'écrivent avec « + » (ex. CU + TC), et « ×3 » répète un champ |
| options | Choix proposés, séparés par « \| ». Pour une grille (GR), chaque élément est une colonne, avec son type après deux-points : `Adresse:url`, `Abonnés:nb`, `Échéance:date`, `Accord écrit:case`, `État:choix(actif/en sommeil)` |
| choix | Pour le format MAT : les réponses proposées sur chaque ligne, séparées par « \| » |
| max | Nombre maximum de choix (formats CM) |
| profils | Tous, ou les codes concernés : A association · P politique · C collectivité · E entreprise · V événement · I personne |
| condition | Affiche la question seulement si une autre réponse vaut une valeur (ex. `0.12 = oui`, `6.2 ≠ complète`) |
| repeter | `cible` : la question est posée pour chacune des 3 premières cibles |
| aide | Texte d’aide affiché sous la question |
| champs | Intitulé de chaque champ d’une question composée, dans l’ordre, séparés par « \| » (vide = pas d’intitulé) |
| echelle | Libellés des deux bouts d’un curseur placé en 2e ou 3e champ (ex. `obsolète ↔ à jour`) |
| sert_a | À quoi sert la réponse dans la stratégie (non affiché au répondant) |
| obligatoire | oui ou non |
| express | oui : la question fait partie de l’audit express (20 questions, résultat en board) |
| actif | non pour masquer une question sans la supprimer |
| notes | Notes internes |

Version issue du document « Questionnaire d'audit réseaux » du 17 décembre 2026, suggestions en attente incluses.
