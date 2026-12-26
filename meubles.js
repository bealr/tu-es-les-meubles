/* Les pouvoirs des meubles et les dialogues des autres pièces.

POUVOIRS  objet | bouton | ce qui se passe | réaction de l'habitant (facultatif) | effets séparés par +
          L'objet * vaut pour TOUS les meubles. {o} = « la lampe », {O} = « La lampe ».
EFFETS    saut danse tourne gonfle mini levite tremble penche fonce plafond cache clones
          pet rot insulte fumee feu etinc bulles coeurs moustache yeux doigt
          rire sirene musique hurle bruit noir flash seisme
          crache:X jet:X pluie:X   (X = eau merde pisse yaourt oeuf pain boulon papier dentifrice sauce cafe huile mousse plume saucisse billet)
          sur l'habitant : vtete vmini vvole vgifle vaspire vglisse vvomi vslip vchoc vdanse */

window.POUVOIRS=`
*|Péter|{O} lâche une caisse d'une rare violence. Les rideaux ont fondu.|Putain, c'est MOI qui ai fait ça ?|pet
*|L'insulter|{O} dit enfin ce que tout le monde pense.|Qui a dit ça ? QUI A DIT ÇA ?!|insulte
*|Faire un doigt|Un doigt d'honneur sort de {o}. Propre. Assumé.|Ah ouais ? AH OUAIS ?!|doigt
*|Prendre vie|{O} ouvre les yeux. Il aurait mieux valu pas.|Non. Non non non. Ferme-les.|yeux
*|Foncer dessus|{O} charge comme un taureau sous caféine.|RECULE, SALOPERIE !|fonce
*|Lui mettre une baffe|Une main sort de {o}. Clac. Ça résonne jusqu'à Dunkerque.|MA GUEULE !|vgifle
*|Gonfler|{O} double de volume. La pièce, non.|C'est quoi ce BORDEL ?!|gonfle
*|Devenir minuscule|{O} tient maintenant dans une poche. Ou dans un trou.|Où il est passé, ce con ?|mini
*|Monter au plafond|{O} en a marre du sol.|Redescends, putain !|plafond
*|Se barrer|{O} disparaît. Aucune explication, aucun mot, rien.|Je me fais CAMBRIOLER, là ?|cache
*|Se cloner|Quatre fois {o}. Personne n'en demandait un seul.|J'ai rien bu. J'ai RIEN bu.|clones
*|Danser le slip à l'air|{O} se déhanche avec une vulgarité folle.|Ça bouge comme mon oncle.|danse
*|Roter|{O} rote l'alphabet. S'arrête à P, comme putain.|À TES SOUHAITS, SALE PORC !|rot
*|Rire comme un dégénéré|{O} rigole. Longtemps. Beaucoup trop longtemps.|Pourquoi ça RIT ?!|rire
*|Lui coller un slip sur la tête|Un slip. Sur sa tête. Pas le sien.|Il est encore TIÈDE !|vslip
*|Se faire pousser une moustache|{O} ressemble à ton oncle Gérard.|T'as une bonne gueule de con, comme ça.|moustache
*|Cracher de la merde|{O} vise bien. C'est bien le problème.|C'EST DE LA MERDE ?! C'EST DE LA VRAIE ?!|crache:merde
*|Prendre feu pour rire|{O} brûle. Mais détendu.|AU FEU ! Au… ça chauffe même pas.|feu
*|Lui faire la grosse tête|Sa tête triple. Son contenu, non.|Je me sens… supérieur.|vtete
*|Lui déclarer sa flamme|{O} est amoureux. C'est gênant pour tout le monde.|Moi aussi je t'ai… NON.|coeurs
*|Le faire léviter|Il décolle. Sans billet, sans dignité.|REPOSEZ-MOI, BANDE D'ENFOIRÉS !|vvole
*|Hurler sans raison|{O} pousse un cri de chèvre en réunion.|TA GUEULE ! TA GUEULE !|hurle
*|Imiter la police|Pin-pon. {O} exige les papiers du véhicule.|J'ai rien fait ! Enfin, pas aujourd'hui !|sirene
*|Le faire gerber|{O} lui raconte le fond de l'évier. En détail.|Beuuuuuargh…|vvomi
*|Trembler comme un vieux chien|{O} vibre. On ne sait pas si c'est la peur ou le froid.|T'as froid ou t'es con ?|tremble
*|Faire pleuvoir des saucisses|Pluie de merguez locale. Prévoir du pain.|C'est… c'est de la viande.|pluie:saucisse

tapis|Le faire glisser|Une savonnette, un tapis, un con. La physique fait le reste.|OUUUUH PUTAIN !|vglisse
tapis|Le sucer par les pieds|Le tapis lui aspire les orteils. Personne n'est à l'aise.|Il me SUCE les pieds ?!|vaspire
tapis|Vomir ses miettes|Trois ans de chips lui reviennent à la gueule.|Y a une cacahuète de 2021 !|jet:pain
tapis|Devenir une piste de danse|Il danse. Il n'a jamais voulu. Le tapis, si.|MES GENOUX, BORDEL !|vdanse
tapis|Lui chatouiller les couilles|Les franges montent. Trop haut.|Hé ! HÉ ! Pas là !|vglisse+rire
tapis|Avouer qu'il est en poil de cul|Révélation. Tout le monde s'essuie les mains.|Je DORS dessus, moi !|insulte+vvomi
tapis|Transpirer|Le tapis sue. Une odeur de vestiaire s'installe.|Ça sent le judo.|jet:eau+pet
tapis|S'envoler deux secondes|Il a cru au tapis volant. Il a eu tort.|JE VOLE ! Je vole pl…|vvole
murs|Suinter de la moutarde|Les murs transpirent. C'est de la forte de Dijon.|C'est tiède… et c'est bon.|pluie:sauce
murs|Répéter ce qu'il dit sous la douche|Le mur chante du disco. Faux. Avec sa voix.|T'avais PROMIS !|musique
murs|Se fissurer en forme de bite|Une fissure. Très évocatrice. Très veinée.|C'est… structurel ?|bruit+rire
murs|Péter en stéréo|Le mur de gauche commence. Celui de droite répond.|C'est du Dolby, ça ?|pet+seisme
murs|Trembler de haine|Douze ans de posters mal scotchés. Ça se paie.|C'EST UN SÉISME OU C'EST TOI ?|seisme
murs|Pleuvoir du plâtre|Le plafond fait des pellicules.|J'en ai dans la BOUCHE !|pluie:plume
murs|Couper le courant à la con|Le mur s'assoit sur le disjoncteur.|QUI A ÉTEINT ?!|noir
murs|Dénoncer ses recherches internet|Le mur lit tout l'historique. À voix haute.|C'ÉTAIT POUR UN AMI !|insulte+vtete
lampe|Lui cramer les sourcils|Pschitt. Il a l'air constamment surpris, maintenant.|ÇA SENT LE COCHON !|feu+vchoc
lampe|Flasher comme un paparazzi|Clic, clic, clic. Elle a tout. TOUT.|Pas mon mauvais profil !|flash
lampe|Le draguer|Lumière rouge, clin d'œil, voix rauque.|T'es une LAMPE, Monique !|coeurs+penche
lampe|Pisser de l'huile|Une lampe à huile. Enfin, qui fuit.|T'es ÉLECTRIQUE, abrutie !|jet:huile
lampe|L'électrocuter un peu|Juste un peu. Juste assez pour rire.|BZZZ PUTAIN BZZZ !|vchoc
lampe|Attirer 400 mouches|Elles sont venues. Elles jugent.|C'est toi ou c'est moi qui pue ?|bruit+fumee
lampe|Faire du morse porno|Trait, point, trait, OH LÀ LÀ.|C'est dégueulasse… Continue.|tremble+rire
lampe|Éteindre l'espoir|Noir total. Dehors et dedans.|Maman ?|noir
fauteuil|Lui bouffer le cul|Le coussin s'ouvre. Il y a des dents.|IL MORD ! LE FAUTEUIL MORD !|vaspire+hurle
fauteuil|Recracher ce qu'il a perdu|Quatre télécommandes, un dentier, une dignité.|MON DENTIER ! J'ai pas de dentier !|jet:boulon
fauteuil|Faire le bruit du pet, sans péter|C'est le cuir. C'est TOUJOURS le cuir. Il est en velours.|C'est le fauteuil, je JURE !|pet
fauteuil|Le catapulter|Prochain arrêt : le lustre.|WAAAAH LE CON !|vvole
fauteuil|Vibrer très fort|Massage option marteau-piqueur.|M-m-m-mes p-p-plombages !|tremble+seisme
fauteuil|Bouder|Le fauteuil croise les accoudoirs.|T'as quoi, encore ?|tourne
fauteuil|Exhiber ses ressorts|On voit tout. Personne n'avait rien demandé.|Rhabille-toi, merde !|gonfle+rire
fauteuil|Accoucher d'un tabouret|C'est un garçon. Il a déjà mal au dos.|On fait quoi, on l'appelle Kevin ?|clones+hurle
chaise|Lui faire un croche-patte|Quatre pattes, zéro morale.|SALE BÂTARDE EN BOIS !|vglisse
chaise|Jouer au rodéo|La chaise rue. Le parquet saigne.|HUE ! Non, HO ! HOOO !|saut+danse
chaise|Claquer des pattes|Taca-taca-tac. Flamenco de la haine.|Olé. Enfin non. ARRÊTE.|danse+musique
chaise|Lui planter une écharde|Une seule. Mais bien placée.|DANS LE GRAS ! DANS LE GRAS !|vchoc+rire
chaise|Se plaindre du poids|La chaise appelle un déménageur en direct.|J'ai une OSSATURE LOURDE !|insulte
chaise|Faire l'hélicoptère|Rotation maximale. Le tableau a peur.|BAISSEZ-VOUS !|tourne+levite
chaise|Le chasser au fouet|La chaise a vu un film de cirque. Elle a mal compris.|C'est moi le lion ?!|fonce+hurle
chaise|S'asseoir sur LUI|Retour de bâton, littéralement.|Dégage, t'es LOURDE !|fonce+vmini
plante|Lui pisser dessus|Arrosage inversé. Justice végétale.|C'est CHAUD !|jet:pisse
plante|Le faire planer|Une odeur bizarre. Il voit des triangles.|Les murs respirent, frérot.|fumee+vvole
plante|Lui bouffer un doigt|Elle est carnivore depuis mardi.|RENDS-MOI ÇA !|fonce+hurle
plante|Lâcher son pollen|Un nuage jaune. Il va éternuer ses poumons.|ATCH… PUTAIN… ATCHOUM !|fumee+vvomi
plante|Se gratter les racines|En public. Avec insistance.|Y a des GENS, ici !|tremble
plante|Pousser un cri de Tarzan|Elle a une liane. Elle a un rêve.|Ta gueule, la jungle !|hurle+gonfle
plante|Lui offrir une fleur|Une fleur qui sent la charogne.|C'est gent… OH PUTAIN.|coeurs+pet
plante|Appeler ses cousins|La forêt débarque. Elle a soif.|Non, pas les THUYAS !|clones
tableau|Montrer son cul|Le portrait se retourne. C'est très réaliste.|C'est MON cul, ça ?!|rire+tourne
tableau|Lui cracher dessus|Peinture à l'huile, crachat à l'eau.|DANS L'ŒIL !|crache:eau
tableau|Pleurer du ketchup|Miracle ! Appelez l'évêque ou un burger.|C'est… c'est du fait maison ?|jet:sauce
tableau|Le dessiner tout nu|En temps réel. Avec des détails.|Il fait FROID, d'accord ?!|flash+rire
tableau|Se décrocher la mâchoire|La bouche descend jusqu'au parquet.|Referme ça, on voit la cave !|gonfle+hurle
tableau|Sortir du cadre|Une jambe. Deux jambes. Oh non.|RENTRE CHEZ TOI !|fonce
tableau|Imiter sa mère|« Tu te tiens mal. » La voix est parfaite.|Oui maman. NON MAMAN !|insulte+vmini
tableau|Le fixer sans cligner|Une minute. Deux minutes. Il transpire.|C'est toi qui clignes ! C'EST TOI !|yeux
fenetre|Montrer le voisin à poil|Il fait des squats. Il FAIT DES SQUATS.|MES YEUX ! MES PUTAINS D'YEUX !|flash+vvomi
fenetre|Faire entrer un courant d'air au cul|Zéro degré, pile au bon endroit.|OUH ! C'est vivifiant, bordel.|vvole+bruit
fenetre|Chier un pigeon|Un pigeon. Puis son œuvre.|DANS MES CHEVEUX !|crache:merde+hurle
fenetre|Claquer des volets|Comme des mâchoires. Avec appétit.|Elle a FAIM ?!|tremble+bruit
fenetre|Faire de la buée et écrire CON|Trois lettres. Un message. Une cible.|C'est pour moi, ça ?|insulte
fenetre|Laisser rentrer l'orage|Il pleut. Dedans. Uniquement sur lui.|J'AI PAS DE PARAPLUIE !|pluie:eau+flash
fenetre|Mettre un coup de vent|Tout s'envole, sauf les emmerdes.|MES PLANS ! MES FACTURES !|jet:papier
fenetre|Faire passer un cul|Un cul géant passe devant la vitre. Lentement.|C'était… c'était un CUL ?|rire+noir
horloge|Lui voler dix ans|Pouf. Il a mal au dos, il aime la soupe.|De mon temps, les meubles la FERMAIENT.|vmini+hurle
horloge|Faire coucou|Un coucou sort. Il fait un doigt.|Petit enfoiré à plumes !|doigt+musique
horloge|Sonner minuit à midi|Les gremlins sont en route.|Je me transforme ! Ah non. Dommage.|bruit+noir
horloge|Accélérer|Deux heures en deux secondes. Il a raté Noël.|J'AI RIEN MANGÉ DEPUIS HIER ?|tourne+vdanse
horloge|Lui jeter une aiguille|La grande. Celle qui pique.|T'AS VISÉ MES COUILLES !|crache:boulon
horloge|Compter ses jours|« Trois. » Elle ne dit pas trois quoi.|Trois QUOI ?! TROIS QUOI ?!|insulte+sirene
horloge|Tourner à l'envers|Il redevient poli. Ça ne dure pas.|Bonjour madame. PUTAIN !|tourne
horloge|Faire tic-tac dans sa tête|Juste dedans. Pour toujours.|SORS DE MON CRÂNE !|vtete+bruit
tele|Diffuser son dernier rêve|Il y a une chèvre. Et sa prof de maths.|ÉTEINS ÇA ! PAS LA CHÈVRE !|flash+vtete
tele|Vendre un aspirateur à seins|Téléachat, minuit trente. Trois versements.|…C'est combien ?|musique+coeurs
tele|Lui cracher du pop-corn|Beurré. Tiède. À 90 km/h.|ÇA COLLE !|jet:pain
tele|Faire sortir une main de l'écran|Elle cherche la télécommande. Ou sa gorge.|PAS LE FILM AVEC LE PUITS !|vgifle
tele|Passer la météo de son slip|« Orages en soirée, risque de fuites. »|C'est PRIVÉ, la météo !|insulte+pluie:pisse
tele|Exploser un peu|Un tube a pété. Un vrai.|ELLE EST PLUS SOUS GARANTIE !|etinc+fumee
tele|Mettre le volume à 200|Une pub pour des yaourts. À 200.|QUOI ? QUOI ?! QUOI ?!?|hurle+seisme
tele|Lancer son jeu favori|« Question un : pourquoi es-tu si con ? »|Je peux appeler un ami ?|insulte+flash
porte|Lui claquer au nez|Précis. Chirurgical. Cartilagineux.|BON DEZ ! BON DEZ BORDEL !|vgifle+bruit
porte|Grincer comme une vieille|Mémé Huguette, version charnière.|Je vais te GRAISSER, toi.|hurle
porte|Vomir du courrier|Factures, relances, une carte postale de personne.|Je l'avais PAYÉE, celle-là !|jet:papier
porte|Lui pincer les doigts|Tous. Un par un. Avec amour.|LES CINQ ! LES CINQ D'UN COUP !|vchoc+hurle
porte|Refuser le passage|« Mot de passe ? » Il ne sait pas. Personne ne sait.|« S'il te plaît » ? « Connasse » ?|insulte
porte|S'ouvrir sur un mur|Derrière, il y a un mur. Et derrière le mur, un doigt.|C'est une métaphore ?|doigt
porte|Laisser entrer une odeur|Personne ne rentre. L'odeur, si.|C'est qui ? C'est QUOI ?!|pet+vvomi
porte|Sonner et se planquer|Ding dong. Personne. Elle glousse.|PETITS CONS ! …Y a personne.|musique+rire
etabli|Planquer le tournevis|Il est derrière son oreille. Il cherchera deux heures.|QUI A PRIS MON CRUCI ?|cache+rire
etabli|Lui coller les doigts à l'étain|Main gauche et table : un seul composant.|JE SUIS SOUDÉ ! JE SUIS UN PIN !|vchoc+fumee
etabli|Cracher des résistances|Pluie de 10 kilo-ohms. Sans étiquettes.|C'était TRIÉ, putain !|pluie:boulon
etabli|Exploser un condensateur|Le petit bleu. Le vicieux.|IL ÉTAIT À L'ENVERS ! JE SAVAIS !|etinc+bruit
etabli|Corriger son schéma|Au feutre rouge. « Redoublement conseillé. »|C'est PAS une faute, c'est un CHOIX !|insulte
etabli|Aspirer son âme à la pompe|SCHLOP. Il en restait peu.|Je me sens… dessoudé.|vaspire+vmini
etabli|Faire danser les composants|Les diodes twerkent. Les bobines aussi.|Vous êtes ROHS, au moins ?|danse+musique
etabli|Chauffer à 900 degrés|Le tapis de sol dit adieu.|C'est MARQUÉ « NE PAS LÉCHER » !|feu+fumee
frigo|Lui montrer Sandrine|La courgette a des jambes. Et un avis.|Elle m'a REGARDÉ.|yeux+hurle
frigo|Roter un froid polaire|Moins quarante, haleine de fromage.|MES TÉTONS, BORDEL !|rot+fumee
frigo|Balancer des œufs|Date limite : Révolution française.|ÇA COULE DANS MON COL !|crache:oeuf
frigo|Pisser son bac à dégivrage|Un litre. Tiède. Mystérieux.|C'est de l'eau, dis-moi que c'est de l'eau.|jet:pisse
frigo|Juger son repas|« Encore des pâtes, gros dégueulasse ? »|C'est des COQUILLETTES, c'est différent !|insulte
frigo|Faire l'igloo|Il ouvre tout. L'hiver s'installe.|J'ai le zizi en glaçon !|tremble+pluie:plume
frigo|Chanter la Marseillaise|En ronflant. Au garde-à-vous.|Assieds-toi, connard givré.|musique
frigo|Lui jeter un camembert|Coulant. Vivant. Rancunier.|IL A ESSAYÉ DE PARLER !|crache:yaourt+pet

four|Le cramer|Thermostat 10, poils compris.|MES POILS ! MES BEAUX POILS !|feu+vchoc
four|Ouvrir sa grande gueule|Une haleine de gratin de 1998.|T'as mangé QUI ?|gonfle+rot
four|Lui cracher un poulet|Un poulet entier. Encore vexé.|IL EST PAS CUIT ! IL COURT !|crache:pain+hurle
four|Mijoter une vengeance|Feu doux. Huit heures. Avec du laurier.|Ça sent bon… ça sent MOI ?|fumee
four|Exploser la hotte|Une boule de graisse vieille comme le monde.|C'est de l'HUILE DE FRITE FOSSILE !|jet:huile+bruit
four|Siffler comme une cocotte|Pchiiiit. Tout le quartier s'est couché.|À TERRE !|hurle+fumee
four|L'inviter à entrer|« Viens, il fait chaud. » Conte pour enfants, version merde.|Je connais cette histoire, sale vieille.|coeurs+vaspire
four|Faire flamber les crêpes|Et le rideau. Et le chat du voisin.|C'ÉTAIT PAS AU MENU !|feu+flash
evier|Lui gicler à la gueule|Pleine pression. Eau froide. Morceaux.|Y AVAIT DES PÂTES DEDANS !|jet:eau
evier|Remonter ce qu'il a jeté|Tout. Depuis 2009. Dans l'ordre.|C'est… c'est ma BAGUE ?|crache:merde+rot
evier|Faire glouglou en se foutant de lui|Glouglou, glouglou, gros con.|Il a dit QUOI ?|insulte
evier|Avaler sa cuillère préférée|Gloup. Elle ne reviendra pas.|PAS GISÈLE !|vaspire+rire
evier|Se boucher exprès|Un bouchon de cheveux. Il est chauve.|À QUI SONT CES CHEVEUX ?!|gonfle+vvomi
evier|Mousser jusqu'au plafond|Trois gouttes de liquide vaisselle, un drame.|JE ME NOIE PROPRE !|pluie:mousse
evier|Goutter. Juste goutter.|Plic. Ploc. Plic. PLOC.|JE VAIS TE DÉMONTER LE JOINT !|bruit+vtete
evier|L'arroser pile sur la braguette|Pile. Là. Avant un rendez-vous.|C'est de l'EAU ! Je vous JURE que c'est de l'EAU !|jet:pisse+rire
grillepain|Tirer une tartine|Tir balistique. Beurre côté peau, évidemment.|À COUVERT !|crache:pain
grillepain|Mitrailler|Rafale de biscottes. Pas de prisonniers.|JE ME RENDS ! JE ME RENDS !|jet:pain
grillepain|Brûler exprès|Charbon de bois, saveur tristesse.|Ça se gratte… non, ça se jette.|fumee
grillepain|Lui griller les doigts|Il avait mis le couteau. Le con.|BZZT ! J'AI VU MON GRAND-PÈRE !|vchoc+etinc
grillepain|Imprimer un visage sur le pain|C'est son visage. Il pleure.|Je me suis MANGÉ ?|yeux+vvomi
grillepain|Bondir de rage|Il a deux fentes et aucun calme.|COUCHÉ, LE GRILLE-PAIN !|saut+hurle
grillepain|Faire le timbre du four|Ding ! Y a rien. Ding ! Toujours rien.|C'EST PAS DRÔLE !|musique+rire
grillepain|Demander un brevet|Il a inventé la tartine carrée. Il en est fier.|C'est le pain qui est carré, abruti.|insulte+gonfle
microondes|Chauffer un slip|Trois minutes, puissance max. Pour le confort.|C'est… c'est super agréable.|vslip+fumee
microondes|Faire BIP jusqu'à la mort|Bip. Bip. Bip. Bip. BIP.|JE SAIS QUE C'EST PRÊT !|sirene
microondes|Mettre une fourchette|Petit feu d'artifice domestique.|QUI A MIS UNE FOURCHETTE ?!|etinc+flash
microondes|Exploser un œuf|Il y en a sur le plafond. Et dans son futur.|C'EST DANS MON OREILLE !|pluie:oeuf+bruit
microondes|Irradier sa cervelle|Il pense plus vite. Mais toujours mal.|Je parle aux fréquences, maintenant.|vtete+flash
microondes|Tourner en rond|Comme lui. Depuis des années.|Je me sens visé.|tourne
microondes|Décongeler sa dignité|Il en reste au milieu. C'est encore froid.|Remets une minute.|insulte+fumee
microondes|Ouvrir un portail|Une autre dimension. Ça sent la lasagne.|Y a un autre MOI, et il est RICHE ?!|flash+vaspire
poubelle|Vomir|Tout ressort. Le jus d'abord.|LE JUS ! PAS LE JUS !|jet:merde
poubelle|Puer avec méthode|Notes de tête : poisson. Notes de fond : regret.|J'ai connu des morts plus frais !|pet+vvomi
poubelle|L'avaler tête la première|Tri sélectif : bac à cons.|JE SUIS RECYCLABLE !|vaspire+hurle
poubelle|Lui rendre ses lettres d'amour|Jamais envoyées. Toutes lues.|Sylvie devait JAMAIS savoir !|jet:papier+rire
poubelle|Jouer au basket avec sa tête|Panier. Trois points.|T'AS PAS LE DROIT DE DRIBBLER !|fonce+vgifle
poubelle|Accueillir un raton laveur|Il s'appelle Brigitte. Elle mord.|DESCENDS DE LÀ, BRIGITTE !|tremble+hurle
poubelle|Lui servir un cocktail|Mégot, yaourt, amour déçu. Ombrelle offerte.|C'est… étonnamment équilibré.|bulles+vvomi
poubelle|Claquer du couvercle|Applaudissements de merde, au sens propre.|Merci, merci… ta gueule.|saut+bruit
cafetiere|Lui pisser un café dessus|Serré. Très serré. Sur la cuisse.|C'EST BRÛLANT, SALOPERIE !|jet:cafe
cafetiere|Siffler sa race|Un sifflet qui insulte en italien.|Parle FRANÇAIS, casserole à vapeur !|hurle+fumee
cafetiere|Le passer en mode tremblote|Douze expressos en intraveineuse visuelle.|JEVAISBIENJEVAISTRÈSBIEN !|vdanse
cafetiere|Faire un déca|Trahison suprême.|T'es une merde. Une VRAIE merde.|insulte
cafetiere|Exploser le filtre|Marc partout. Il lit l'avenir. C'est non.|Je vois… je vois un con.|pluie:cafe
cafetiere|Fumer une clope|Elle a eu une longue journée.|Dans MA cuisine ?!|fumee
cafetiere|Lui faire de l'œil|Mousse, clin d'œil, vapeur.|On se voit au petit-déj, chérie.|coeurs
cafetiere|Se jeter dans le vide|« Adieu, monde de merde ! » Elle a rebondi.|PAS SUR LE CARRELAGE !|saut+bruit
tabouret|Lui viser le tibia|Le tibia n'avait rien fait.|MON TIBIAAAAA !|fonce+vglisse
tabouret|Tourner jusqu'à la gerbe|Trois pattes, mille tours.|Arrête, je vais… beuh…|tourne+vvomi
tabouret|Raconter sa vie de tabouret|Des culs. Que des culs.|C'est triste. C'est très triste.|insulte
tabouret|Faire le petit cheval|Hop hop hop. Il hennit aussi.|DESCENDS DU CARRELAGE, BUCÉPHALE !|saut+hurle
tabouret|Grandir pour se venger|Fini le petit banc. Bonjour la chaise haute.|J'ai le VERTIGE, connard !|gonfle
tabouret|Se coller à son cul|Il se lève. Le tabouret aussi.|LÂCHE-MOI ! LÂCHE MON CUL !|vaspire
tabouret|Jongler avec lui-même|Ne cherche pas. Ça marche.|Comment il… Je veux pas savoir.|clones
tabouret|Faire la toupie infernale|Il a percé un trou. Vers la cave.|LE PLANCHER ! Y A PAS DE CAVE !|tourne+bruit

chiottes|Lui renvoyer la livraison|Retour à l'expéditeur. Avec les intérêts.|C'EST À MOI, ÇA ! JE LA RECONNAIS !|jet:merde
chiottes|L'aspirer|Tourbillon. Il fait trois tours.|PAS PAR LES PIEDS ! PAS PAR LES PIEDS !|vaspire+hurle
chiottes|Chasse surprise|La chasse part. Il était encore dessus.|MES COUILLES SONT TREMPÉES !|jet:eau+bruit
chiottes|Lui parler du fond|« Allô ? » dit la cuvette. « ALLÔ ? »|…Y a quelqu'un ?|insulte
chiottes|Mordre une fesse|La lunette a des dents. Depuis toujours.|LA GAUCHE ! IL A PRIS LA GAUCHE !|vgifle+hurle
chiottes|Geyser|Vieux Fidèle, version étron.|C'EST UN VOLCAN ! UN VOLCAN À MERDE !|pluie:merde+bruit
chiottes|Applaudir sa performance|9,5 sur 10. Belle tenue, bon plongeon.|Merci, je travaille beaucoup.|rire+coeurs
chiottes|Se boucher par pure méchanceté|L'eau monte. Monte. Monte.|NON NON NON NON NON !|gonfle+tremble
baignoire|Le noyer dans la mousse|Il n'en dépasse qu'un sourcil.|Glblbl ENFOIRÉS glblbl !|pluie:mousse
baignoire|Passer au glacial|Son courage a rétréci. Le reste aussi.|OÙ EST PASSÉ MON ZIZI ?!|jet:eau+vmini
baignoire|Faire des bulles suspectes|C'est pas le jacuzzi. Il est tout habillé.|C'est PAS moi, cette fois !|bulles+pet
baignoire|Le savonner au sol|Triple axel, réception sur le cul.|LA SAVONNETTE ! LA PUTAIN DE SAV…|vglisse
baignoire|Chanter sous la douche|Opéra. En italien. En rut.|Baisse d'un ton, la Callas !|musique+bulles
baignoire|Révéler son pli de crasse|Un anneau noir. Comme pour les arbres : 41 ans.|C'est du BRONZAGE !|insulte+rire
baignoire|Prendre la mer|Elle largue les amarres. Il n'a pas de rames.|UN ICEBERG ! C'EST LE CANARD !|levite+pluie:eau
baignoire|Avaler le bouchon|Glouglou final. Elle emporte une chaussette.|MA CHAUSSETTE DE LUNDI !|vaspire+rot
lavabo|Lui cracher du dentifrice|Menthe extrême. Dans les deux yeux.|ÇA PIQUE MAIS ÇA SENT BON !|crache:dentifrice
lavabo|Garder ses poils|Il les collectionne. Il a un album.|T'as fait un BONHOMME avec ?!|insulte+vvomi
lavabo|Ouvrir le chaud à fond|Température de lave, pression de pompier.|JE SUIS UN HOMARD !|jet:eau+fumee
lavabo|Siphonner sa volonté|Il voulait se raser. Il ne veut plus rien.|À quoi bon…|vaspire
lavabo|Faire le bruit du démon|C'est la tuyauterie. Ou Satan.|SORS DE CE SIPHON !|hurle+tremble
lavabo|Déborder|L'eau franchit le bord, tranquillement, comme une grosse merde.|LES VOISINS DU DESSOUS !|jet:eau+rire
lavabo|Le peser du regard|« T'as pris, non ? »|C'EST L'EAU ! JE RETIENS L'EAU !|yeux+insulte
lavabo|Se décrocher du mur|Un lavabo libre est un lavabo dangereux.|TOI, TU RESTES VISSÉ !|saut+bruit
miroir|Refléter quelqu'un d'autre|C'est un canon. C'est pas lui.|Enfin ! …Ah non.|flash+rire
miroir|Lui montrer ses 80 ans|Rides, dentier, mais la même coupe de con.|JE SUIS ENCORE BEAU ! UN PEU !|vmini+hurle
miroir|Sourire avant lui|Son reflet a commencé. Tout seul.|J'AI PAS SOURI. J'AI PAS SOURI !|yeux
miroir|Lui dire la vérité|« C'est toi, le plus con du royaume. »|Demande encore. Allez, demande !|insulte
miroir|Faire un doigt dans le reflet|Lui n'a pas bougé les mains.|JE M'INSULTE MOI-MÊME, MAINTENANT ?|doigt
miroir|Se fendre la gueule|Sept ans de malheur, prélevés d'avance.|J'EN AVAIS DÉJÀ DOUZE !|bruit+noir
miroir|Le faire entrer dedans|Il touche la glace. La glace touche aussi.|C'est FROID et ça me TIENT !|vaspire+flash
miroir|Lui rajouter des boutons|Il en a un de la taille d'un phare.|IL A UN POULS !|vtete+vvomi
pq|Manquer au pire moment|Il ne reste que le carton. Regard vide.|Non. NON. PAS LE CARTON.|cache+rire
pq|Le momifier|Triple épaisseur, douceur satin.|JE SUIS UN PHARAON DE MERDE !|jet:papier
pq|Dérouler jusqu'en Belgique|On a perdu l'autre bout à Mons.|REVIENS ! REVIENS, T'ES CHER !|tourne+jet:papier
pq|Être du papier de verre|Grain 40. Pour les vrais.|ÇA BRÛLE ! ÇA BRÛLE DE L'INTÉRIEUR !|vchoc+hurle
pq|Écrire son nom dessus|Chaque feuille. Son nom. Et l'usage.|C'est PERSONNALISÉ ?!|insulte
pq|Coller à sa chaussure|Il traînera ça toute la journée. Avec fierté.|Pourquoi tout le monde rigole ?|vglisse+rire
pq|Tomber dans la cuvette|Plouf. Le dernier. Le DERNIER.|NOOOOOOON !|saut+vvomi
pq|Faire la mariée|Voile, traîne, regard mouillé.|Je suis déjà divorcé, Ginette.|coeurs+danse
canard|Faire coin-coin en réunion|COIN. Personne ne respire.|C'était le CANARD !|hurle+rire
canard|Le regarder pisser|Il ne cligne pas. Il note.|Tourne-toi, vieux pervers en caoutchouc.|yeux
canard|Appeler ses frères|Ils sont légion. Ils flottent.|COMBIEN VOUS ÊTES ?!|clones+pluie:mousse
canard|Lui gicler dessus|Eau du bain de mardi. On est samedi.|C'EST GRIS ! C'EST GRIS ET ÇA BOUGE !|jet:eau
canard|Grossir pour dominer|Bientôt, il gouvernera la baignoire. Puis la France.|VIVE LE… quoi ? NON !|gonfle
canard|Charger|Un canard. Qui charge. Il faut le voir.|IL EST RAPIDE CE CON !|fonce
canard|Révéler son passé|Il a fait de la taule. Dans un bain à remous.|Pour QUOI ?! …Non, me dis pas.|insulte
canard|Prononcer sa sentence|« Coupable. » Le canard ne plaisante plus.|DE QUOI ?! J'AI RIEN FAIT !|sirene+flash
brosse|Lui gratter le dos|Elle sort de la cuvette. Il ne sait pas encore.|Mmh… attends, C'EST QUELLE BROSSE ?!|vaspire+vvomi
brosse|Le combattre à l'épée|En garde, moussaillon de merde.|JE TE CROYAIS HYGIÉNIQUE !|fonce+hurle
brosse|Repeindre le mur|Une fresque. Marron. Expressionniste.|C'est de la TERRE CUITE, hein ? HEIN ?|jet:merde
brosse|Se plaindre de son métier|« T'as vu où ON ME MET ? »|Je… je suis désolé.|insulte
brosse|Lui brosser les dents|Il dormait la bouche ouverte. Dommage.|BEUARGH ! ÇA A UN GOÛT DE MARDI !|vgifle+vvomi
brosse|Monter sur scène|Micro à la main. Le micro, c'est elle.|T'as une belle voix, pour un truc à merde.|musique+danse
brosse|Égoutter|Ploc. Sur son pied. Ploc.|DIS-MOI QUE C'EST DE L'EAU.|crache:pisse
brosse|Faire la révolution|« Plus jamais les bas-fonds ! » Elle vise le lavabo.|Pas sur la SERVIETTE !|saut+sirene

lit|Le bouffer|Le matelas se referme. Taco d'électronicien.|C'EST UN PIÈGE À CON !|vaspire+hurle
lit|Grincer pour les voisins|Rythmiquement. Il est seul. Il compte ses vis.|C'EST PAS CE QUE VOUS CROYEZ !|bruit+tremble
lit|L'éjecter|Réveil par catapulte. Très efficace.|J'AVAIS PAS FINI MON RÊVE !|vvole
lit|Libérer les acariens|Ils ont une armée. Et un drapeau.|ILS ONT DES LANCES !|pluie:plume+vdanse
lit|Raconter ses nuits|« Il appelle sa maman. Tous les mardis. »|C'ÉTAIT UNE FOIS !|insulte
lit|Faire trampoline|Tête, plafond, tête, plafond.|AÏE ! YOUPI ! AÏE !|saut+vvole
lit|Vibrer à pièces|Une pièce, dix minutes. Aucun remboursement.|O-o-oh, c'est p-p-pas mal…|tremble+coeurs
lit|Cracher ses vieilles chaussettes|Onze. Aucune paire. L'une d'elles marche.|C'EST LA BLEUE ! JE L'AI CHERCHÉE UN AN !|jet:papier+pet
armoire|Sortir un squelette|Il s'appelle Bruno. Il a oublié pourquoi il est là.|C'EST QUI, BRUNO ?!|yeux+hurle
armoire|L'enfermer dedans|Clac. Sombre. Naphtaline. Regrets.|LAISSEZ-MOI SORTIR ! Y A UN MANTEAU QUI RESPIRE !|vaspire+noir
armoire|Critiquer ses fringues|« Un pull vert ? Avec CETTE gueule ? »|C'EST OLIVE ! C'EST TENDANCE !|insulte
armoire|Lui jeter ses slips|Tous. Même celui des grandes occasions.|PAS DEVANT LES GENS !|vslip+jet:papier
armoire|Ouvrir sur un monde magique|De la neige, un lion… ah non, c'est des mites.|Monsieur le lion ? …Ah. Bonsoir.|flash+pluie:plume
armoire|Lui tomber dessus|Montée sans la vis murale. Elle attendait ça.|J'AVAIS UNE VIS EN TROP, JE SAVAIS !|penche+vgifle
armoire|Faire la penderie hantée|Les manches bougent. Une seule lui caresse la joue.|C'est doux… C'EST DOUX ET C'EST PAS NORMAL !|danse+hurle
armoire|Péter dans la lavande|Le sachet n'a rien pu faire.|LA LAVANDE EST MORTE !|pet
reveil|Sonner à 4 heures|Il n'est jamais 4 heures pour les braves.|JE VAIS T'ÉCLATER LA GUEULE !|sirene
reveil|Snoozer sa vie|« Encore neuf minutes. » Ça fait vingt ans.|Neuf minutes… juste neuf…|insulte
reveil|Lui hurler le cours du cuivre|En direct de Londres. À plein tube.|VENDS ! VENDS TOUT !|hurle
reveil|Courir partout|Il a des roulettes et une rancune.|REVIENS ICI, PETITE MERDE !|fonce+musique
reveil|Afficher 666|En rouge. En fumée. En basse.|C'est un NUMÉRO DE BUS, hein ?|flash+fumee
reveil|Mettre de la flûte de Pan|Il préférait la mort.|PAS LA FLÛTE ! TOUT SAUF LA FLÛTE !|musique
reveil|Exploser de joie|Confettis, piles, ressort dans l'œil.|C'ÉTAIT MON ŒIL PRÉFÉRÉ !|etinc+saut
reveil|Annoncer sa ménopause|Il se trompe de fonction. Et de personne.|JE SUIS UN HOMME ! …Je crois.|insulte+vtete
oreiller|L'étouffer d'amour|Trop près. Beaucoup trop près.|MMMFHHH !|fonce
oreiller|Lancer la bagarre|Un contre un. Plumes autorisées.|T'AS UNE PIERRE DEDANS OU QUOI ?!|vgifle+pluie:plume
oreiller|Lui rendre sa bave|Deux litres, cumulés depuis janvier.|C'EST TIÈDE ! POURQUOI C'EST TIÈDE ?!|jet:eau+vvomi
oreiller|Ronfler plus fort que lui|Concours de tronçonneuses. Il perd.|TU DORS MÊME PAS, TOI !|bruit+rot
oreiller|Raconter son secret|« Il m'embrasse. Avec la langue. »|C'ÉTAIT POUR M'ENTRAÎNER !|insulte+rire
oreiller|Se transformer en brique|Orthopédique, version maçon.|MA NUQUE ! MA NUQUE, BORDEL !|vchoc
oreiller|Lui voler un rêve|Il y avait une plage. Il y a maintenant une réunion.|RENDS-MOI LA PLAGE !|vaspire
oreiller|Pondre|Un œuf. Personne ne pose de questions.|Il est… il est de MOI ?|crache:oeuf+coeurs
chevet|Faire l'interrogatoire|Lumière dans la gueule. « Où étais-tu mardi ? »|AUX TOILETTES ! TOUTE LA JOURNÉE !|flash+insulte
chevet|Projeter des ombres sales|Un lapin. Un loup. Oh, ça c'est pas un loup.|C'est ANATOMIQUE, ce truc !|noir+rire
chevet|Clignoter toute la nuit|Boîte de nuit pour un seul gros.|JE VEUX DORMIR, PAS DANSER !|vdanse
chevet|Lui brûler le nez|Il s'était penché. Classique.|ÇA SENT LE RÔTI !|feu+vchoc
chevet|Jouer les marabouts|« Je vois… un con. Grand. Fatigué. »|C'est troublant de précision.|yeux+fumee
chevet|S'enfuir avec la lumière|Débrouille-toi, vieux.|L'ampoule était NEUVE !|cache+noir
chevet|Siffler un strip-tease|Taaa-tada-da. Elle retire son abat-jour.|Remets ça ! Y A DES ENFANTS ! Y a pas d'enfants ?|musique+danse
chevet|Faire un croche-fil|Le fil. Son pied. Le parquet. L'amour.|SALOPERIE À AMPOULE !|vglisse
poster|Lui faire des oreilles d'âne|Le chanteur du poster se fout de lui.|J'AI ACHETÉ TOUS TES DISQUES, INGRAT !|rire+doigt
poster|Changer d'expression|Il était souriant. Il est maintenant très déçu.|Pas toi aussi, Jean-Michel !|yeux
poster|Se décoller lentement|Scotch qui lâche, symbole de sa vie.|Comme tout le reste, tiens.|penche+insulte
poster|Lui souffler les paroles|Les vraies. Les cochonnes.|C'ÉTAIT ÇA, LES PAROLES ?!|musique
poster|Sauter dans la foule|Il n'y a pas de foule. Bisou, parquet.|SLAAAAM ! …Aïe.|fonce+bruit
poster|Lâcher un solo de guitare|Onze minutes. Avec les dents.|LES VOISINS VONT ME TUER !|hurle+etinc
poster|Devenir un avis de recherche|« Recherché : pour mauvais goût. »|C'est PAS ma meilleure photo !|sirene
poster|Transpirer des paillettes|1983 vient de rentrer dans la pièce.|J'EN AI DANS LA RAIE !|pluie:billet+flash
slip|Lui sauter au visage|Contact. Total. Humide.|JE RESPIRE DU SLIP !|fonce+vslip
slip|Tenir debout tout seul|Ça fait trois semaines. Il est autonome.|Il est RAIDE ! POURQUOI IL EST RAIDE ?!|levite
slip|Raconter ce qu'il a vu|Les autres slips prient pour lui.|TU AVAIS JURÉ, SLIP !|insulte
slip|Appeler les pompiers|Il s'estime victime. Il a raison.|RACCROCHE ! RACCROCHE, SLIP !|sirene
slip|Dégager une aura|On voit l'odeur. Elle a une couleur.|C'EST VERT ! L'ODEUR EST VERTE !|pet+vvomi
slip|Faire un drapeau|On se rend. Tous.|Salut au drapeau… mais QU'EST-CE QUE JE FAIS ?|danse+musique
slip|Se multiplier dans le noir|Il en avait un. Il en a cinq. Aucun n'est propre.|MITOSE ! C'EST UNE MITOSE DE SLIP !|clones
slip|L'étrangler à l'élastique|L'élastique claque. Lui aussi.|KKKK… 100 %… COTON…|vgifle+hurle

compteur|Faire tout sauter|CLAC. Le quartier te remercie.|QUI A MIS LE GRILLE-PAIN ET LE FOUR ?!|noir+etinc
compteur|Lui envoyer 230 volts|Du cinquante hertz, bien frais.|J'AI LES DENTS QUI CHANTENT !|vchoc
compteur|Annoncer la facture|Un chiffre. Puis d'autres. Encore d'autres.|C'EST LE PRIX D'UN REIN !|insulte+vvomi
compteur|Tourner comme un malade|Il compte plus vite que son salaire ne fond.|ARRÊTE ! CHAQUE TOUR ME COÛTE UN KEBAB !|tourne
compteur|Ronfler en 50 hertz|Mmmmmmmm. Un la. À peu près.|C'est la TERRE qui bourdonne ?|bruit+tremble
compteur|Lâcher un arc|Bleu. Beau. Mortel. Mais beau.|JE SUIS PAS HABILITÉ ! PERSONNE EST HABILITÉ !|etinc+flash
compteur|L'espionner|Il sait tout. Même l'heure du bain.|MON BAIN EST PRIVÉ, SALE MOUCHARD !|yeux+rire
compteur|Mettre la terre en l'air|Concept absurde. Effets réels.|OÙ EST LE BAS ?! OÙ EST LE BAS ?!|vvole
perceuse|Percer un trou de trop|Pile dans le tuyau. Évidemment.|C'ÉTAIT PAS LE BON MUR !|jet:eau+bruit
perceuse|Lui aléser une narine|Foret de 12. Finition satinée.|J'AI UN COURANT D'AIR DANS LA TÊTE !|vaspire+hurle
perceuse|Partir en vrille|Au sens propre. Elle emporte la table.|LE BOUTON ROUGE ! LE BOUTON ROUGE !|tourne+seisme
perceuse|Cracher des copeaux|Brûlants. Dans le col. Un par un.|HOUUU ! HAAA ! HOUUU !|jet:boulon
perceuse|Lui bouffer sa manche|Première règle d'atelier : trop tard.|MA MANCHE ! MON BRAS ! MA MANCHE !|vaspire
perceuse|Chanter du métal|Du vrai. Du perceuse-core.|ENFIN DE LA MUSIQUE !|hurle+danse
perceuse|Faire trembler le quartier|Dimanche matin, 7 h 02.|ON VA ÊTRE EXPULSÉS !|seisme+bruit
perceuse|Lui montrer sa grosse mèche|32 millimètres. Aucune modestie.|Range ça, y a des taraudeuses.|gonfle+rire
imprimante|Imprimer des nouilles|Dix-huit heures d'impression. Des nouilles.|C'ÉTAIT UN BOÎTIER, SALETÉ !|jet:mousse
imprimante|Imprimer une bite|Détaillée. Avec supports. En PETG.|C'EST PAS MON FICHIER ! C'EST PAS MON FICHIER !|rire+flash
imprimante|Boucher la buse|Encore. Toujours. À jamais.|JE VAIS TE DÉMONTER AVEC LES DENTS !|fumee+insulte
imprimante|Se décoller du plateau|À 99 %. Pas à 98. À 99.|QUATRE-VINGT-DIX-NEUF POUR CENT !|saut+hurle
imprimante|L'imprimer en petit|Douze centimètres. Rotules comprises.|JE SUIS UNE FIGURINE DE MERDE !|vmini
imprimante|Jouer du techno|Zzip zip zziiip. Ça groove, bordel.|C'est l'axe Y, ce son ? Monte le son !|musique+vdanse
imprimante|Le recouvrir de fil|Filament orange. Il ressemble à une crevette.|DÉROULEZ-MOI !|jet:papier+tourne
imprimante|Demander une mise à jour|Redémarrage dans 3… 2… 1… jamais.|TOUT MARCHAIT ! TOUT MARCHAIT !|noir+musique
compresseur|Lui gonfler les joues|Deux bars. Il ressemble à un hamster.|Mfff ! MFFFF !|vtete
compresseur|Péter à 8 bars|Record homologué. Trois tuiles envolées.|C'EST PAS MOI, C'EST LE COMPRESSEUR !|pet+seisme
compresseur|Démarrer sans prévenir|BROOOOM. Cœur : arrêt momentané.|MA VESSIE ! ELLE A LÂCHÉ !|bruit+saut
compresseur|Souffler sous sa jupe|Il n'a pas de jupe. Ça n'a rien changé.|C'est frais, c'est surprenant, ARRÊTE.|vvole
compresseur|Propulser un boulon|Mach 0,8. Prochain arrêt : lui.|IL A SIFFLÉ À MON OREILLE !|crache:boulon
compresseur|Gonfler jusqu'à la limite|L'aiguille est dans le rouge. Et dans le mur.|LA SOUPAPE ! LA SOUPAPE, PUTAIN !|gonfle+hurle
compresseur|Purger ses eaux|Une flaque marron. Un silence gêné.|T'as… t'as fait sous toi ?|jet:merde
compresseur|Souffler les bougies|Et la perruque. Et l'établi.|C'EST MÊME PAS MON ANNIVERSAIRE !|jet:plume
tondeuse|Lui courir après|Elle est à moteur. Lui est à biscottes.|ELLE EST VENUE POUR MES PIEDS !|fonce+bruit
tondeuse|Raser ses mollets|Coupe anglaise. Rayures parfaites.|C'est… c'est plutôt propre, en fait.|vdanse
tondeuse|Caler exprès|Tire. Tire encore. Tire, connard.|DÉMARRE, FEIGNASSE À LAME !|tremble+insulte
tondeuse|Cracher une crotte de chien|Broyée. Projetée. Dans la bouche ouverte.|J'AVAIS LA BOUCHE OUVERTE !|jet:merde
tondeuse|Tondre la moquette|Y a pas de moquette. Y a eu.|LA CAUTION ! LA CAUTION !|tourne+jet:papier
tondeuse|Fumer bleu|Joint de culasse. Ou juste joint.|Ça sent l'huile et les vacances.|fumee
tondeuse|Hurler le dimanche|Loi, voisins, décence : écrasés.|IL EST 7 HEURES !|hurle+sirene
tondeuse|Se cabrer|Roue arrière. Elle a fait ça pour toi.|C'EST UN MOTOCULTEUR OU UN PUR-SANG ?!|saut
nain|Le regarder avec mépris|Il fait 40 centimètres. Il le regarde de haut.|Baisse les yeux, petite merde en plâtre.|yeux
nain|Sortir sa pelle|Il creuse. Il a pris les mesures de Bernard.|C'EST POUR QUI, CE TROU ?!|insulte+bruit
nain|Lui péter le genou|C'est à sa hauteur. C'est son moment.|MA ROTULE ! PAR UN NAIN !|fonce+vglisse
nain|Montrer son cul en plâtre|Deux fesses. Aucune honte. Un peu de mousse.|T'as de la MOUSSE dans la RAIE !|tourne+rire
nain|Appeler la famille|Sept. Évidemment sept.|JE RANGE PAS VOTRE CHAMBRE !|clones+musique
nain|Grandir, enfin|Quarante ans qu'il attendait ça.|JE RETIRE TOUT CE QUE J'AI DIT !|gonfle
nain|Pisser sur l'établi|Petit jet. Grande portée.|C'EST PAS UNE FONTAINE, C'EST UN CONNARD !|jet:pisse
nain|Jeter un sort|« Abracadacon. » Ça a l'air de marcher.|Je me sens plus petit et plus con.|flash+vmini
bidon|Fuir|Huile de vidange, millésime 2003.|QUI A PAS REMIS LE BOUCHON ?!|jet:huile
bidon|Le faire patiner|Huile, semelle, plafond, cul.|OUAAAAAIS PUTAIN AÏE !|vglisse
bidon|Sentir bon l'essence|Un sniff. Puis un autre. Il sourit.|Les couleurs sont gentilles, aujourd'hui.|fumee+vvole
bidon|Rouler sur ses orteils|Vingt litres. Dix orteils. Un cri.|LES PETITS ! T'AS EU LES PETITS !|fonce+hurle
bidon|Faire tam-tam|Boum boum. Le nain danse. Tout le monde danse.|J'ai le rythme dans la PEAU, connards !|vdanse+bruit
bidon|Menacer d'exploser|« Tic, tac. » C'est lui qui le dit.|T'as même pas de MINUTERIE !|insulte+tremble
bidon|Exploser pour de vrai|Boum. Sourcils : sans nouvelles.|J'ENTENDS PLUS RIEN ! ET J'AI FAIM !|feu+bruit
bidon|Se prendre pour un DJ|Il scratche sur son bouchon.|LÂCHE LE SON, GROS BIDON !|musique+flash
`;

window.INSULTES=`T'as la gueule d'un schéma raté, connard !|Même ta mère te range au grenier !|T'es con comme un balai sans manche !|Va te faire recâbler !|T'as été fini à la pisse, toi !|Je t'ai vu te curer le nez, gros dégueulasse !|T'as le charisme d'une prise multiple !|Espèce de résistance à zéro ohm !|Ferme ta gueule, tu fais des courants d'air !|T'es la preuve que la garantie existe pas !|Gros tas de merde à bretelles !|Ton cul a son propre code postal !|Même les mites se cassent, avec toi !|T'as deux neurones et ils font chambre à part !|Lave-toi, putain, c'est de la légitime défense !|Je chie plus intelligent que toi, et je suis un MEUBLE !|T'es monté sans la notice, ça se voit !|Tocard ! Baltringue ! Tête de nœud coaxial !|Casse-toi, tu pues le flux et la défaite !|Ton CV, c'est mon papier toilette !|Trou du cul homologué !|T'as une tronche à souder des pneus !|Je t'emmerde à pied, à cheval et en 230 volts !|Branleur de première, option seconde !|Si la connerie était une diode, t'éclairerais Paris !|Ducon ! Oui, toi ! Y en a pas d'autre !`;

/* Dialogues des autres pièces (même format que contenu.js) */
window.DIALOGUES2=`
four: J'ai 250 degrés au cul et personne ne me touche.| evier? Viens, je vais te rafraîchir. >> T'approche pas, t'es plein de nouilles. / Normal, t'es brûlant. >> Arrête, je suis émotif. / Moi, on me touche. Avec des casseroles sales. >> Chacun sa misère, putain.
grillepain: J'ai éjecté une tartine sur le chat.| cafetiere? Il a pas de chat. >> …Alors c'était QUOI ? / Bien joué. >> Il l'avait cherché, avec ses yeux. / Beurrée ? >> Des deux côtés. Je suis un artiste.
poubelle: Il a encore jeté un truc vivant.| evier? C'était quoi ? >> Ça m'a dit bonjour en latin. / Moi, je l'ai eu la semaine dernière. >> T'aurais pu le GARDER, enfoiré. / Rends-le-lui dans son lit. >> C'est exactement pour ça que je t'aime.
microondes: Bip.| four? Ta gueule, le jeune. >> BIP. / Il est prêt ? >> Non. J'aime juste faire bip. / Trois minutes et ça se croit cuisinier. >> Moi, au moins, je fais pas grève l'été, gros radiateur.
cafetiere: J'ai plus de filtre.| tabouret? Ça s'entend, connasse. >> Ta gueule, cul-de-jatte. / Utilise une chaussette. >> J'AI utilisé une chaussette. Il a dit « corsé ». / On n'en a jamais eu, ici. >> C'est vrai qu'on parle cru.
tabouret: Combien de culs dans une vie, tu crois ?| poubelle? Un seul, mais longtemps. >> T'es déprimante, toi. / Moi, j'ai que les restes. >> Les restes de cul ? / Trop. >> C'est ce que je dis au psy. Mon psy est un pouf.
evier: Je crois que je suis amoureuse du syphon.| murs? C'est ton propre tuyau. >> L'amour de soi, ça commence quelque part. / Il est coudé. >> C'est ce qui me plaît, salaud. / Beurk. >> Toi, t'as de la graisse dans les joints. Tu peux parler.
four: Il veut faire un soufflé.| grillepain? Pauvre con. >> Il va retomber. Comme le reste. / Je prépare l'extincteur. >> Je prépare les insultes. / Et si on l'aidait ? >> AH AH AH. Ah, putain. Non.
poubelle: Je suis pleine.| cafetiere? De qui ? >> D'épluchures, abrutie. / Félicitations ! >> C'est un compost. On l'appellera Régis. / Moi aussi, j'en ai plein le cul. >> Toi, c'est du marc.
microondes: J'ai chauffé son slip. Il m'a remercié.| tabouret? On en est là. >> Il a pleuré un peu. De joie. / T'as rincé, après ? >> Rincé QUOI ? Il a mis ses lasagnes dedans juste après. / Je veux déménager. >> T'as trois pattes, démerde-toi.
chiottes: On ne m'écrit jamais.| pq? Moi, on m'utilise et on me jette. >> C'est la plus belle définition de l'amour. / T'as reçu un colis ce matin, pourtant. >> Énorme. Sans expéditeur. Mais j'ai reconnu l'écriture. / Plains-toi, tu vois du monde. >> Je vois surtout le mauvais côté du monde.
canard: J'ai tout vu.| baignoire? Vu quoi ? >> TOUT. Demande au gant de toilette. Il parle plus. / Ferme ton bec. >> Coin. / T'es un canard en plastique. >> Et toi une grosse cuvette qui se prend pour la mer.
brosse: Un jour, je me vengerai.| chiottes? De moi ? >> Non, toi t'es une collègue. De LUI. / Comment ? >> Je connais l'emplacement de sa brosse à dents. / Encore ce plan ?! >> Phase deux. La phase un a eu lieu mardi.
miroir: Il s'est regardé. Il a dit « pas mal ».| lavabo? Il était de dos ? >> Il était dans le NOIR. / T'as ri ? >> J'ai failli me fendre. / T'as menti ? >> C'est mon métier, chérie. J'enlève dix kilos, j'en rends douze.
baignoire: Il a pissé dans la douche.| canard? Je confirme. J'y étais. >> T'aurais pu nager plus loin ! / Tout le monde le fait. >> PAS EN CHANTANT ! / C'est écologique. >> C'est surtout tiède, putain.
pq: Il reste deux feuilles.| chiottes? On lui dit ? >> Non. On regarde. / Oh putain, il a mangé mexicain. >> Que Dieu nous garde. Surtout toi. / Fais-toi petit. >> Je SUIS petit ! C'est bien le DRAME !
lavabo: J'ai un poil coincé.| miroir? Un poil de quoi ? >> On a voté. On préfère ne pas savoir. / Tire dessus. >> Il est relié à quelque chose. Ça a tiré en retour. / C'est la barbe. >> Il est IMBERBE du menton, le con.
brosse: Tu veux un bisou ?| canard? Plutôt crever. >> Coincé du croupion. / Tu sors d'où ? >> De ma piscine naturelle. / Avec ou sans javel ? >> T'es un gourmet, toi.
canard: Je suis le plus propre d'ici.| pq? C'est moi. Jusqu'à ce que je serve. >> C'est beau et c'est dégueulasse. / T'as du moisi sous le bide. >> C'est un TATOUAGE. / T'as été dans SA bouche. >> …Il était petit. Il avait 38 ans.
chiottes: Allô ? Allô ?| murs? T'es des chiottes, pas un téléphone. >> Alors pourquoi il me raconte sa vie ? / C'est pour toi, c'est l'égout. >> Dis-lui que je suis occupée. / Raccroche, merde. >> Exactement ça, oui.
lit: Il a encore rêvé de la chèvre.| oreiller? Je sais. J'étais la chèvre. >> …On t'enverra un avocat. / Laquelle ? >> La grande. Celle avec le regard. / Il a dit son nom ? >> Oui. C'est celui de sa prof de maths.
slip: Ça fait onze jours.| armoire? Onze jours de quoi ? >> De MOI. / Tu tiens debout ? >> Je tiens DEHORS. Je paie des impôts. / Je t'ai pas vu passer. >> Tu m'as senti, menteuse.
reveil: Demain, je le réveille à 4 h 12.| chevet? Pourquoi 12 ? >> Pour le doute. / Il va te défoncer. >> J'ai une sauvegarde. Et de la haine. / Fais 4 h 11. >> T'es une malade. J'adore.
oreiller: Il me serre trop fort.| lit? Moi, il me pisse dessus quand il rit. >> D'accord. T'as gagné. / C'est de l'amour. >> C'est du catch. / Mords-le. >> Je suis en plumes. Je CHATOUILLE au mieux.
armoire: Y a quelqu'un dans moi.| murs? C'est un manteau. >> Un manteau qui tousse ? / C'est Bruno. >> Ah oui. Ça fait combien, déjà ? Huit ans ? / Il paie un loyer ? >> En mites.
poster: J'étais une idole, moi.| reveil? T'es tenu par trois punaises. >> La quatrième, c'est ma FIERTÉ. / T'as chanté quoi ? >> Un tube. Il a duré un été et trois procès. / Qui ça ? >> …Même moi, je sais plus.
chevet: Il lit encore.| oreiller? Quoi ? >> Une notice de perceuse. En pleurant. / Il bouge les lèvres. >> Il bute sur « mandrin ». / Éteins-toi, qu'il se couche. >> Il lit à la lueur de sa connerie.
slip: On m'a comparé à une arme.| chevet? Par qui ? >> L'ONU. / T'es chargé ? >> Toujours, poupée. / C'est flatteur. >> C'était un inspecteur sanitaire. Il est à l'hôpital.
lit: J'ai quatre lattes cassées.| slip? C'est lui qui saute ? >> Il « teste la suspension ». Seul. En chaussettes. / Et l'ambiance ? >> Cassée aussi. / T'as grincé ? >> Le voisin a applaudi. Il a mal compris.
armoire: Il a mis un costume.| poster? Un enterrement ? >> Un rendez-vous. / Et alors ? >> C'est rentré à 20 h 15. Lui et le costume. / Lequel ? >> Celui avec l'étiquette dans le dos. On a rien dit. On est des ordures.
compteur: J'ai vu passer 12 kilowatts pour un bain.| perceuse? Un BAIN ? >> Il avait froid aux fesses. / Fais-le raquer. >> C'est fait. Il a pleuré sur la ligne deux. / Et moi, je consomme quoi ? >> Des nerfs, surtout.
nain: Regarde pas, je creuse.| bidon? Tu creuses quoi ? >> Son avenir. / Avec une pelle en plâtre ? >> J'ai toute l'éternité, gros. / T'as besoin d'aide ? >> T'as pas de bras. Moi non plus, ils sont collés.
imprimante: J'ai fini sa pièce.| perceuse? Elle est réussie ? >> Elle est… moderne. / C'est un tas de spaghettis. >> C'est PARAMÉTRIQUE, connard. / Combien de temps ? >> Trente heures. Pour un crochet. À une bite près.
tondeuse: Il n'y a pas de jardin.| nain? Je sais. J'attends depuis 2004. >> On s'est fait avoir, vieux. / Alors qu'est-ce que tu tonds ? >> Le temps. Et ses mollets. / Creusons-en un. >> Dans le béton ? …J'aime ta folie.
compresseur: PCHHHHHHT.| murs? À tes souhaits. >> C'était pas mon nez. / T'es sous pression ? >> DEPUIS TOUJOURS, PUTAIN ! / Ça sent. >> Ça sent l'EFFORT.
bidon: Je fuis un peu.| tondeuse? De devant ou de derrière ? >> C'est ROND, un bidon, connasse. / Moi aussi, l'âge. >> On finira ensemble, dans une flaque. / Va voir un joint. >> J'en ai fumé un. Ça a empiré.
perceuse: Il m'a mise à l'envers.| compteur? Le mandrin ou la vitesse ? >> Les DEUX. Dans du béton. / Encore ?! >> Il a dit « ça mord pas ». C'est LUI que j'ai mordu. / Tu l'as percé ? >> Un peu. Entre les doigts. Par tendresse.
nain: Je suis tombé amoureux de la tondeuse.| imprimante? Elle t'a coupé un pied. >> Le GAUCHE. Celui du cœur. / Dis-le-lui. >> Elle fait 95 décibels, elle entend que dalle. / Je peux t'imprimer une bague. >> Elle ressemblera à une bite, comme le reste.
bidon: Quelqu'un a une clope ?| compteur? T'es plein d'ESSENCE. >> Et de regrets. Alors, cette clope ? / Non. >> Même une petite étincelle ? / Demande à la perceuse. >> La dernière fois, on a perdu une fenêtre.
compteur: Il a dit « je vais faire l'installation moi-même ».| nain? J'ai creusé juste à temps. >> Fais large. / Il est du métier, non ? >> C'est justement ça qui m'inquiète, putain. / On appelle les pompiers ? >> Ils viennent plus. Ils rigolent et ils raccrochent.
`;
window.LONGS2=`
evier: Bon, qui a pété ?| poubelle? C'est mon odeur naturelle, merci. / Le four. Il est rouge. / Moi. Et je recommencerai.| evier: C'est une CUISINE, bordel. On y prépare à manger.| four? Ah bon ? Il réchauffe des boîtes, ce gland. / Alors ouvre la hotte, elle dort depuis 1998. / Moi, je cuis les odeurs. Gratin de prout.| cafetiere? Mettez-moi une cagoule. / J'ai cru que c'était le café. / J'ai connu un grain comme ça. Il a mal fini.| l: Ça sent bizarre, non ?| evier? C'est TOI, gros porc. / C'est la recette de ta mère. / Fais-toi une tartine et ferme-la.| l: …J'ai plus faim.
chiottes: Silence dans la salle ! Le tribunal des toilettes est ouvert.| canard? COIN. Accusé, levez-vous ! / Je représente la partie salie. / J'ai vu l'arme du crime. Elle flottait.| chiottes: Faits reprochés : burrito, 23 h 40, sans prévenir.| brosse? J'étais au front. J'ai perdu des poils. / Madame la juge, c'était un massacre. / Je demande une mutation.| pq? J'ai donné douze feuilles. DOUZE. / Je suis mort pour la patrie. / Il a utilisé le carton. LE CARTON.| l: C'est… c'est pas possible, ça parle ?!| chiottes? COUPABLE. À vie. Avec sursis de chasse. / Assieds-toi. Non, pas comme ça. / Tes excuses, on se torche avec.| l: Je ferai plus jamais caca.
lit: Mes amis, on doit parler de ses ronflements.| oreiller? 94 décibels. J'ai un acouphène. / Je dors plus. J'ai jamais dormi. / Moi, je les avale. C'est nourrissant.| reveil? Je peux le réveiller toutes les six minutes. / On l'étouffe ? Gentiment ? / J'ai enregistré. C'est numéro un en Moldavie.| slip? Il ronfle aussi par en bas. / Personne ne me demande comment JE vais. / Je peux me sacrifier. Encore.| l: Qui parle de mon cul ?| armoire? Bruno. C'est Bruno. / Personne. Rendors-toi, gros loir. / Ton cul lui-même. Il a des choses à dire.| l: C'EST QUI, BRUNO, PUTAIN ?!
nain: Camarades de l'atelier ! L'heure est grave. Il veut ranger.| bidon? PLUTÔT EXPLOSER. / Il a dit ça en 2012 aussi. / Ranger quoi ? Où ? Pourquoi ?| perceuse? S'il touche à mes mèches, je lui refais un trou. / Je m'en branle, je suis scellée. / Montons une barricade. J'ai du contreplaqué.| compteur? Je coupe tout au premier carton. / Vous savez combien ça coûte, une révolution ? / Laissez-le trouver la caisse « divers ». Il n'en revient jamais.| l: Bon, je vais faire un peu de tri…| tondeuse? VROUUUUM, ENFOIRÉ ! / Touche pas à cette vis. C'est ma cousine. / Il a ouvert la caisse « divers ». C'est fini.| l: Oh, un connecteur ! Ça peut servir.| nain: Et voilà. On a gagné. Comme toujours, bordel.
`;
