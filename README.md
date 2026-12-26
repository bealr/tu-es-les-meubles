# Tu es les meubles

Un jeu 3D absurde pour téléphone. Tu es le décor d'un salon des années 70. Ta mission : rendre fou l'électronicien qui y vit.

**Attention : langage très grossier et humour absurde.**

## Jouer

Ouvre `index.html` dans un navigateur (connexion nécessaire pour charger Three.js et les polices).

- Touche un élément du salon pour l'incarner, puis utilise ses deux pouvoirs
- Glisse le doigt sur un meuble mobile pour l'attraper et le lancer
- Change souvent d'objet pour enchaîner les combos
- Cherche la phobie de chaque habitant : elle compte presque double
- Surprends-le quand il soude, mange, boit ou dort : ça compte plus
- Sabote ses besoins (faim, soif, vessie, sommeil) : frigo vide, toilettes coincées
- Attends-toi à des événements improbables : canards, disco, extraterrestres
- Reçois des visiteurs : Arthur et ses microcontrôleurs, le contrôle CE, le voisin, maman…

### Les pompiers

Une chute, un choc, un court-circuit, un sandwich de travers ou une brûlure, et les pompiers débarquent. C'est toi qui choisis les gestes. Les mauvais choix provoquent des complications à gérer, jusqu'au massage cardiaque en rythme. Quoi qu'il arrive, ils finissent par se casser.

Il y a 37 interventions possibles, avec des discussions entre meubles dont tu choisis les répliques, et la pose étape par étape de 10 matériels (collier, attelles, matelas à dépression...).

C'est une parodie : le jeu ne remplace pas une formation aux premiers secours.

### Les victimes

Trois victimes, tous électroniciens : Bernard, Sylvain et Kévin. Ensuite ça recommence, en plus résistant.

## Technique

`index.html` pour le jeu, `contenu.js` pour les cas et les dialogues (le format est expliqué en haut du fichier), [Three.js](https://threejs.org) 0.160.0, sans étape de compilation. Les personnages sont sculptés par le code au chargement, sans modèle 3D externe.
