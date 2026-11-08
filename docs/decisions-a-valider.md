# Décisions prises en autonomie (à valider par Julien)

Format : **question** → choix fait / alternative.

## Session de nuit (étapes 0 et 2)

1. **Emplacement des PDF** : le message parle de `docs/sujets-2027/`, mais les fichiers sont dans `doc/sujets-2027/` (commit « upload de sujets 0 »).
   → Je les laisse où ils sont et j'écris mes documents dans `docs/`. Alternative : tout déplacer dans `docs/sujets-2027/` (un simple `git mv`).
2. **Sciences, « 2 disciplines sur 3 »** : les sujets de référence indiquent seulement « 30 min, 10 points » par discipline ; le tirage de 2 disciplines sur 3 n'y est pas écrit.
   → Dans `attendus-2027.md`, je l'indique comme l'organisation habituelle du DNB, à confirmer. Alternative : attendre le texte réglementaire 2027.
3. **Checklist « maîtrise de la langue »** : j'ai reformulé les 4 critères de la grille officielle (orthographe, syntaxe, lexique, organisation) en 4 questions d'autoévaluation adaptées à un élève. Alternative : afficher la grille officielle telle quelle, avec ses 4 niveaux.

### Étude de document (histoire)

4. **Wikimedia Commons** : d'abord bloqué (403), puis autorisé par Julien pendant la nuit. 11 images sur 12 sont téléchargées et converties (WebP, 800 px max, de 2 à 71 Ko). **Toutes les 11 ont été validées par Julien le 2 octobre** : elles sont en ligne (voir `docs/images-a-verifier.md`). Le domaine `thumb.wikimedia.org` reste bloqué : le script prend la même vignette sur `upload.wikimedia.org`.
   - **Jean Moulin** : pas trouvé de photo sous licence libre sûre (la célèbre photo à l'écharpe, de Marcel Bernard, 1939, n'est pas clairement dans le domaine public). Laissée « a_rechercher ».
   - **Pétain** : j'ai écarté la version « (AI) » (retouchée par IA) et pris le recadrage de la photo de 1941.
   - Les fichiers ont des **noms neutres** (`doc-xxxxxxxxxx.webp`) pour ne pas souffler la réponse ; la date n'est pas affichée dans le crédit d'un exercice « Date ce document ».
   - Pour valider : `node outils/images.mjs --valider <id>` (ou passer le statut à `validee` dans `credits.json`), puis `node outils/images.mjs`.
5. **Documents textuels uniquement pour l'instant** : extraits courts de textes officiels (traités, constitutions, lois, Charte de l'ONU) et de discours célèbres (Pétain, de Gaulle, Churchill, Truman, Jdanov, Kennedy, Schuman, Nehru, Simone Veil), toujours sourcés. Pour les discours encore protégés, citation courte à but pédagogique (droit de courte citation). Quand je résume un passage, c'est écrit dans la source (« articles suivants résumés »).
   → Alternative : n'utiliser que des textes officiels (domaine public).
6. **Hors statistiques et hors XP** : l'étude de document est une autoévaluation (checklist), il n'y a pas de note automatique. Seules les dates de la partie « repères » sont corrigées automatiquement (l'année suffit).
   → Alternative : donner un peu d'XP pour chaque checklist complétée.
7. **Indices automatiques** : nombre de phrases, majuscule et point, mots-clés attendus (reconnus par leur radical : « collabore » vaut « collaboration »), date citée. Ce ne sont que des indices, jamais une note.
8. **« Le monde après 1989 » et « Les repères du brevet »** n'ont pas encore d'étude de document (pas de texte court et sûr retenu). Alternative : en ajouter (résolution de l'ONU, discours de 2001…).
9. **Longueur demandée** : prélèvement en 1 à 2 phrases, analyse d'un document en au moins 2 phrases, question sur les deux documents en au moins 4 phrases (formule du sujet de référence : « Montrez que… »).

### Géographie

10. **Une matière à part** (`/geographie`), à côté de l'histoire, plutôt qu'un onglet « Histoire-géo » : même schéma que les autres matières, notes de contrôle blanc rangées séparément. Alternative : une page « Histoire-Géo-EMC » qui regroupe les trois.
11. **Fonds de carte** : contour de la France d'après l'IGN (Admin Express, licence ouverte Etalab, version simplifiée de france-geojson sur GitHub) ; fleuves, massifs et pays voisins de Natural Earth. `data.gouv.fr` et le serveur IGN étaient bloqués : j'ai utilisé ces copies publiques (même donnée, même licence). Projection simple (équirectangulaire corrigée), suffisante à cette échelle.
12. **Aires urbaines retenues** : les 4 du sujet de référence (Toulouse, Marseille, Lille, Nantes) au niveau 1 avec Paris, Lyon, Bordeaux et Strasbourg ; 13 aires au total ensuite. Pas de chiffres de population par aire (l'INSEE a changé de zonage en 2020 : « aires d'attraction des villes »), sauf « Paris : plus de 12 millions ».
13. **Croquis** : le coloriage est remplacé par « où placer ce figuré ? » (zones A à D) et « que représente le figuré n° k ? ». Les tracés (diagonale des faibles densités, littoraux attractifs, frontière dynamique) sont schématiques, comme sur un croquis de manuel.
14. **Développement construit** : un sujet par chapitre pour 4 chapitres (aires urbaines, faible densité — le sujet de référence —, outre-mer, Union européenne). Espaces productifs, aménagement et « France dans le monde » n'en ont pas encore. Le compteur estime 10 mots par ligne manuscrite (au lieu de 12 prévu au départ) : à ajuster si les copies d'Anna sont plus denses.
15. **Chiffres prudents** : « une vingtaine de pays » dans la zone euro (le nombre change), « plus de 300 millions de francophones », « environ trois emplois sur quatre dans les services ».

### EMC

16. **Chapitres** : je n'avais pas le texte exact du programme d'EMC 2024 de 3e. J'ai retenu cinq chapitres couvrant les notions du sujet de référence et du programme de cycle 4 : valeurs et principes de la République, être citoyen, faire vivre la démocratie, s'informer (désinformation, ingérences), défense et paix. Alternative : les renommer d'après le programme officiel quand tu me le transmets.
17. **Situations pratiques inventées** (7 au total : fausse information, vidéo truquée, laïcité, égalité filles-garçons, vote, engagement, cyberharcèlement), clairement signalées comme telles. Je n'ai pas repris d'articles de presse réels (droits d'auteur, exactitude à vérifier). Les textes de loi sont cités exactement ; pour la loi de 2022 sur le harcèlement, j'ai écrit un résumé signalé comme tel plutôt qu'une citation.
18. **« Défense et paix »** n'a pas de situation pratique (questions d'entraînement seulement).
19. Le chapitre « Faire vivre la démocratie » utilise la situation sur le cyberharcèlement (droits, règles et justice). Alternative : créer un chapitre « Droit et justice » à part.

## Français (8 novembre 2026)

20. **Programme** : Anna est en 3e en 2026-2027, elle suit donc le programme de 2020 (le nouveau programme n'arrive en 3e qu'à la rentrée 2028). Il n'existe **aucune liste nationale d'œuvres** : j'ai fait des fiches pour 23 œuvres très souvent étudiées en 3e, plus 39 auteurs et 46 citations.
   → **À valider** : la liste des œuvres réellement étudiées en classe par Anna, pour ajouter leurs fiches (et des citations tirées de ces œuvres).
21. **Exactitude** : seulement des faits sûrs. Les citations sont recopiées exactement. Pour les œuvres traduites (Orwell, Levi, Anne Frank…), je cite peu, car les traductions varient. J'ai écarté Rabelais des fiches d'auteurs, car sa date de naissance est incertaine. Sa citation reste.
22. **Réécriture** : le passage est **déjà recopié** dans le champ, et l'élève le modifie. C'est plus rapide sur téléphone, alors qu'au brevet on recopie tout.
   → Alternative : champ vide, avec tout à réécrire.
   Avec un possesseur pluriel, « leur cœur » et « leurs cœurs » sont acceptés tous les deux. Pour « je » et « nous », le genre est précisé seulement quand il change un accord : « (un groupe de filles) ».
23. **Correction des textes** : les accents comptent, mais pas les majuscules ni la ponctuation. « coeur » est accepté pour « cœur », car le « œ » est dur à taper sur iPhone. Une seule erreur affiche « Presque ! ».
24. **Dictée** : elle est lue par la **synthèse vocale du navigateur** (voix française d'iOS), sans aucun service extérieur. La ponctuation est dite (« virgule », « point »), et il y a un bouton « lire plus lentement ».
   - Les textes sont générés : 28 scènes, conjuguées à toutes les personnes et à plusieurs temps.
   - Au niveau 3, la dictée peut aussi être le début de la dictée officielle du sujet de référence (Dumas, domaine public). Je n'ai pas repris celle du sujet n° 2 (Assouline, 2022), qui est protégée par le droit d'auteur.
25. **Chasse aux fautes** : le nombre de fautes est annoncé. Elle n'est **pas comptée** dans le contrôle blanc par défaut (dictée décochée, car elle demande le son).
26. **Rédaction** : il n'y a pas de correction automatique, mais une préparation pas à pas avec corrigés modèles, indices et autoévaluation (hors XP, comme en histoire). Il y a 11 sujets de réflexion, dont les 2 sujets de référence, et un sujet sur le sport collectif pour Anna. Il y a aussi 7 sujets d'imagination, dont les 2 sujets de référence.
27. **Lire un texte** : 3 textes complets du domaine public (le Dumas du sujet de référence, « Demain, dès l'aube », « Le Dormeur du val »), avec des réponses modèles.
   - Pas de question « texte et image » pour l'instant : il faudrait l'image (la caricature de Daumier, à chercher sur Commons comme en histoire).
   - Je n'ai pas repris le poème de Supervielle (sujet n° 2), qui est encore protégé. Seul un vers est cité.
28. **Pas encore de fiches « Explique-moi plus »** en français (à faire si le format plaît).
