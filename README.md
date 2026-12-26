# Tu es les meubles

Un jeu 3D absurde pour téléphone. Tu es le décor d'une maison des années 70 : salon, cuisine, salle de bain, chambre et garage. Ta mission : rendre fou l'électronicien qui y vit.

**Attention : langage très grossier et humour absurde.**

## Jouer

Ouvre `index.html` dans un navigateur (connexion nécessaire pour charger Three.js et les polices).

- Touche un élément du salon pour l'incarner, puis utilise un de ses deux pouvoirs (ils changent après chaque usage, plus de 30 par objet)
- Glisse le doigt sur un meuble mobile pour l'attraper et le lancer
- Change souvent d'objet pour enchaîner les combos
- Cherche la phobie de chaque habitant : elle compte presque double
- Surprends-le quand il soude, mange, boit ou dort : ça compte plus
- Sabote ses besoins (faim, soif, vessie, sommeil) : frigo vide, toilettes coincées
- Attends-toi à des événements improbables : canards, disco, extraterrestres
- Reçois des visiteurs : Arthur et ses microcontrôleurs, le contrôle CE, le voisin, maman…

### Les scènes improbables

53 scènes tombent au hasard, dont 17 à jouer : calculette qui ment, robot en retard, maison qui penche, chèvre en réunion... Elles font partie des événements aléatoires : on ne choisit pas, on subit.

### Les mini-jeux

15 mini-jeux tactiles (`minijeux.js`) : viser les chiottes, tape-nain, slip volant, code des résistances, pong contre le frigo...

### Les pompiers

Une chute, un choc, un court-circuit, un sandwich de travers ou une brûlure, et les pompiers débarquent. C'est toi qui choisis les gestes. Les mauvais choix provoquent des complications à gérer, jusqu'au massage cardiaque en rythme. Quoi qu'il arrive, ils finissent par se casser.

Il y a 66 interventions possibles, avec le SMUR en renfort sur les plus graves, avec des discussions entre meubles dont tu choisis les répliques, et la pose étape par étape de 10 matériels (collier, attelles, matelas à dépression...).

C'est une parodie : le jeu ne remplace pas une formation aux premiers secours.

### Les victimes

Trois victimes, tous électroniciens : Bernard, Sylvain et Kévin. Ensuite ça recommence, en plus résistant.

## Technique

`index.html` pour le jeu, `contenu.js` pour les cas et les dialogues, `meubles.js` pour les pouvoirs des objets, `scenes.js` pour les scènes improbables, `extra.js` pour le grenier, la cave, la buanderie, le jardin, les nouveaux cas et le SMUR, `minijeux.js` pour les mini-jeux (le format est expliqué en haut de chaque fichier), [Three.js](https://threejs.org) 0.160.0, sans étape de compilation. Les personnages sont sculptés par le code au chargement, sans modèle 3D externe.
