/* Deuxième fournée : 4 pièces (grenier, cave, buanderie, jardin), nouveaux cas d'intervention,
   SMUR, et de quoi ne jamais revoir deux fois le même visiteur.
   Mêmes formats que contenu.js et meubles.js. Un cas marqué « smur » fait venir le SMUR à la fin. */

/* ================= Nouveaux cas ================= */
window.CAS=window.CAS.trim()+`

# accouchement | demi | malaise | Livraison express | Pompiers ! La voisine est venue chercher du sel. Elle repart à deux. | smur
? Josiane a des contractions toutes les deux minutes et elle a perdu les eaux. On demande quoi ?
+ Le suivi, le terme, combien d'enfants déjà, l'heure des contractions => Ce sont les infos que le médecin veut pour savoir si ça part ou si ça sort ici.
- Le prénom et la couleur de la chambre => Mignon. Mais le médecin s'en branle, du papier peint à nuages.
! Si elle peut attendre lundi => Elle a répondu. On ne répétera pas. ~LUNDI ?! VA TE FAIRE FOUTRE, TOI ET TON LUNDI !~
? Ça pousse. Ça va se passer ici, sur place. On l'installe comment ?
+ Demi-assise, cuisses fléchies, des serviettes propres prêtes => Voilà. Et une équipe gantée, avec lunettes. Ça éclabousse, la vie.
- À plat sur le dos, bien raide => Sur le dos, le bébé écrase de gros vaisseaux. En attendant c'est sur le côté gauche, et pour pousser, demi-assise.
! Debout, au-dessus du tapis => Le tapis a demandé l'asile politique. ~JE SUIS PAS UN DISTRIBUTEUR !~
? La tête arrive. On fait quoi de nos mains ?
+ On la soutient et on ralentit la sortie, sans jamais tirer => Le bébé fait le boulot tout seul. On accompagne, c'est tout.
- On tire doucement pour aider => Jamais. On ne tire JAMAIS sur un bébé. Même doucement. ~TIRE ENCORE UNE FOIS ET JE TE MORDS !~
! On crie « but ! » => Le voisin du dessus a crié aussi. Il croyait au match. ~C'EST PAS LE MOMENT, CONNARD !~
? Il est là ! Il gueule, il gigote. C'est un garçon. Ou une fille. C'est surtout gluant.
+ Sur le ventre de sa mère, séché, couvert, tête bien dégagée => Peau contre peau et au chaud. Et on note l'heure de naissance.
- Couper le cordon dans la seconde => On attend au moins une minute avant de clamper. Il n'y a pas de train à prendre.
! L'étiqueter et le ranger avec les condensateurs => « 3,2 kilos, tolérance 5 %. » La mère n'a pas ri. ~RENDEZ-MOI MON GOSSE !~

# enceint | sol | malaise | Heureux événement | Pompiers ! On nous signale un électronicien enceint. On n'a pas tout compris.
? {n} a le ventre énorme et jure qu'il a des contractions.
+ Un vrai bilan, en le prenant au sérieux => Un ventre dur et douloureux, ça se prend au sérieux. Même avec une histoire à la con.
- « C'est les nerfs » => C'est peut-être les nerfs. Ou l'intestin. On regarde AVANT de parler.
! Commander un gâteau et des dragées => Trois kilos de dragées. {Il} en a mangé deux. ~ÇA POUSSE ! ÇA POUSSE, PUTAIN !~
? Depuis quand il est pas allé aux chiottes ?
+ Demander, noter, transmettre au médecin => Onze jours. ONZE. Le médecin a demandé qu'on répète.
- Ne pas demander, c'est gênant => C'est gênant, oui. C'est aussi LA bonne question.
! Appuyer très fort pour voir => Alors. On a vu. On a tous vu. ~RECULEZ ! RECULEZ TOUS !~
? Un énorme bruit. Le ventre est redevenu plat. Et maintenant ?
+ Surveiller, avis médical, ouvrir la fenêtre => Dans cet ordre. Non, en fait la fenêtre d'abord.
- Partir sans rien dire => Tentant. Mais on refait un bilan avant de fuir.
! Déclarer la naissance à la mairie => 4,1 kilos. Prénom : Didier. La mairie enquête. ~IL A MES YEUX…~

# bras | sol | soude | Bras en option | Pompiers ! On nous parle d'un bras. Juste d'un bras. | smur
? Le bras est d'un côté, {n} de l'autre. Ça pisse.
+ Compression sur le moignon, tout de suite => On arrête la fuite d'abord. Le bras peut attendre deux minutes, lui.
- Aller chercher le bras d'abord => Il ne va pas s'enfuir. Enfin, normalement. Le sang, si.
! Lui demander un coup de main => Le chef est très fier de sa blague. Il est bien le seul. ~TRÈS DRÔLE ! TRÈS DRÔLE, PUTAIN !~
? Le pansement compressif est trempé en dix secondes.
+ Garrot au-dessus, et on note l'heure => Serré jusqu'à ce que ça s'arrête. L'heure bien visible, et on ne le desserre plus.
- Un deuxième, un troisième, un sixième pansement => On dirait une meringue rouge. Garrot, bordel.
! Boucher avec de la pâte à joint => Étanche en 24 heures. {Il} n'a pas 24 heures. ~C'EST POUR LES DOUCHES, ÇA !~
? On fait quoi du bras ?
+ Emballé propre dans un sac étanche, le sac posé sur de la glace => Jamais la peau directement sur la glace. Et il voyage avec son propriétaire.
- Direct dans un seau de glaçons => Non : le froid direct crame la viande. Un sac, puis la glace.
! Un petit coucou avec => Très expressif. La victime n'a pas fait coucou en retour. ~C'EST MON BRAS ! POSE MON BRAS !~

# jambe | sol | jus | Jambe partie sans lui | Pompiers ! Une jambe a été vue, seule, dans le couloir. | smur
? La jambe est là-bas. {n} est ici. Il y a un trait rouge entre les deux.
+ Stopper l'hémorragie et demander un renfort médical => Les deux en même temps, à plusieurs. C'est pour ça qu'on vient à trois.
- Prendre d'abord la tension => La tension est basse. Et elle s'étale sur le parquet. Comprime.
! Courir après la jambe => Elle avait de l'avance. ~MAIS LAISSEZ MA JAMBE TRANQUILLE !~
? {Il} est pâle, froid, {il} transpire et {il} raconte n'importe quoi.
+ Allongé, au chaud, sous oxygène => Détresse circulatoire. On garde le peu de sang au bon endroit.
- L'asseoir pour discuter => Plus de jus, plus de cerveau. On le rallonge. >pdc
! Un petit pastis pour la route => C'est lui qui a demandé. C'est non quand même. ~Alors un demi…~
? On retrouve la jambe sous l'établi.
+ Au propre, au sec, au froid, sans contact avec la glace => Et étiquetée, avec l'heure. Une jambe anonyme, c'est la merde.
- La rincer dans l'évier avec du liquide vaisselle => Elle sent le citron. Le chirurgien va adorer.
! La ranger avec les pieds de table => Le garage a maintenant une table à cinq pieds. ~C'EST LA GAUCHE ! LÀ C'EST LA GAUCHE !~

# cuisse | sol | meuble | Cuisse fontaine | Pompiers ! On nous a dit « ça gicle jusqu'au lustre ». | smur
? Une plaie à la cuisse, ça gicle en rythme.
+ Appuyer dessus, fort, immédiatement => Main gantée, on écrase. On réfléchira après.
- Chercher le bon formulaire => Formulaire trouvé. Il est rouge. Il était blanc.
! Mettre un verre dessous => Grand cru. Un peu de fer en bouche. ~BANDE DE VAMPIRES DE MERDE !~
? Ça ne s'arrête pas. On ne peut plus comprimer.
+ Garrot à la cuisse, au-dessus de la plaie => Quelques centimètres au-dessus, jamais sur une articulation.
- Garrot autour du cou, c'est la source => Techniquement, ça marcherait. Techniquement, c'est un meurtre. ~GLLLK !~
! Faire un nœud à la jambe => La jambe a fait un huit. Le chef a pris une photo. ~ÇA SE PLIE PAS DANS CE SENS !~
? Le garrot est posé. Ça ne coule plus.
+ Écrire l'heure et ne plus y toucher => Seul un médecin le retire. Pas toi, pas le stagiaire, pas la lampe.
- Desserrer toutes les dix minutes => Vieille légende. Et ça repart comme un tuyau d'arrosage. >pdc
! Serrer encore, pour l'honneur => Le pied a changé trois fois de couleur. ~IL EST MAUVE ! MON PIED EST MAUVE !~

# crush | sol | meuble | Trois heures sous le frigo | Pompiers ! Quelqu'un fait un câlin à un frigo depuis midi. | smur
? {n} a les jambes sous le frigo depuis plus de trois heures. {Il} va bien. Trop bien.
+ Demander un médecin AVANT de soulever => Tant que c'est écrasé, ça tient. Quand on libère, les saloperies accumulées partent vers le cœur.
- Soulever tout de suite, un, deux, trois => Tout ce qui stagnait remonte d'un coup. Le cœur n'aime pas du tout. >pdc
! Se servir une bière dans le frigo => Fraîche. Aucun respect, mais fraîche. ~PASSEZ-MOI UN SAUCISSON, AU MOINS !~
? En attendant le médecin ?
+ {Le} couvrir, {lui} parler, noter depuis quelle heure c'est coincé => L'heure, c'est l'info en or. Le reste, c'est de la chaleur humaine.
- Le laisser méditer => {Il} médite des insultes. Parle-lui, bon sang.
! S'asseoir sur le frigo => Trois heures dix, maintenant. Avec un pompier en plus. ~MAIS DESCENDEZ DE LÀ, GROS CON !~
? Ses pieds sont froids, pâles, et {il} ne sent plus rien.
+ Le noter et le transmettre => Ça confirme que le sang ne passe plus. Le médecin adore ce genre de détail.
- Taper dessus pour réveiller => On ne réveille pas un pied. On transmet.
! Lui piquer ses chaussettes => {Il} ne s'en est même pas rendu compte. C'est ça, le problème.

# eventre | sol | meuble | Bidoche à l'air | Pompiers ! On nous dit « ça dépasse ». On a peur de demander quoi. | smur
? Une plaie au ventre, et un bout d'intestin qui prend l'air.
+ Ne rien remettre, couvrir d'un linge stérile humide => On ne range pas. On couvre, on mouille un peu, on ne tasse pas.
- Repousser dedans avec deux doigts => Jamais. C'est pas une valise. ~C'EST DES TRIPES, PAS UN DUVET !~
! Compter combien il y en a => Sept mètres. Le chef a perdu le pari. ~REMBALLEZ ÇA !~
? On l'installe comment ?
+ À plat dos, jambes fléchies => Ça détend le ventre et ça tire moins.
- Assis, plié en deux => Ça sort encore plus. Rallonge-le, malheureux. ~ÇA FUIT ! JE FUIS !~
! Sur le ventre, ça bouche => Ça bouche, oui. Le tapis est collé, maintenant.
? {Il} réclame un verre d'eau et un sandwich.
+ Rien à boire, rien à manger => {Il} va passer au bloc. L'estomac doit rester vide.
- Juste une petite gorgée => Non. Même pas une petite. L'anesthésiste te retrouvera.
! Le sandwich directement dans le trou => On a gagné du temps. On a perdu l'estime du monde entier. ~C'ÉTAIT AU THON ?!~

# poumon | assis | soude | Tournevis dans le soufflet | Pompiers ! On cherche un thorax avec option ventilation. | smur
? Un trou dans la poitrine. Ça fait des bulles et un petit bruit de cornemuse.
+ Demi-assis, et on laisse la plaie à l'air libre => Assis, ça respire mieux. Et un trou bouché hermétiquement, ça peut coincer l'air dedans.
- Boucher à fond avec du scotch => L'air entre et ne ressort plus. La pression monte. Très mauvaise idée. >pdc
! Jouer « Ce n'est qu'un au revoir » => En si bémol. La salle a pleuré. ~ARRÊTEZ DE ME PRESSER !~
? Le tournevis est encore planté à côté.
+ On ne l'enlève pas, on le cale => Il fait bouchon. On le tient avec des compresses autour.
- L'enlever, ça fait sale => Le bouchon est parti. Le contenu suit. ~REMETS-LE ! REMETS-LE !~ >hemo
! Visser un quart de tour => Cruciforme. {Il} est maintenant mieux fixé au fauteuil. ~DANS L'AUTRE SENS, CONNARD !~
? {Il} respire vite et mal.
+ Oxygène, surveillance, renfort médical => Au masque. Et on ne quitte plus sa respiration des yeux.
- L'allonger à plat => Encore pire. On le rassoit. {Il} avait de l'air, merde.
! Souffler dans le trou => Non. NON. Le trou n'est pas une bouche. ~ÇA CHATOUILLE LE FOIE !~

# deboucheur | debout | mange | Apéro déboucheur | Pompiers ! {n} a confondu le sirop avec le débouche-chiottes. | smur
? {Il} a avalé une gorgée de déboucheur par erreur.
+ Surtout ne pas faire vomir => Ça a brûlé en descendant, ça rebrûlerait en remontant.
- Deux doigts dans la gorge => Deuxième passage de la soude. Bravo, l'œsophage applaudit. ~ÇA BRÛLE DANS LES DEUX SENS !~
! Tirer la chasse => {Il} a fait un tour sur {lui}-même. C'est tout. ~JE SUIS PAS UN SIPHON !~
? {Il} veut boire du lait. Sa grand-mère disait que.
+ Ni lait, ni eau, rien du tout => On ne donne rien à boire. Désolé, mamie.
- Un grand verre de lait => Mamie avait tort. Le lait ne neutralise rien et peut faire vomir.
! Du vinaigre, pour équilibrer => Et voilà un volcan de kermesse. En vrai. ~JE MOUSSE ! JE MOUSSE, BORDEL !~
? Le centre 15 demande quoi, à ton avis ?
+ Le produit, la quantité, l'heure. On garde l'emballage => Le flacon part avec la victime. C'est la réponse à toutes les questions.
- « Un truc bleu » => Des trucs bleus, il y en a 4 000. Va chercher le flacon.
! La recette du cocktail => Deux doses de soude, une olive. Mention « très mauvais » au guide.

# javel | debout | soude | Rinçage oculaire | Pompiers ! Un œil a été nettoyé. Trop.
? Une giclée de produit chimique dans l'œil gauche.
+ Rincer tout de suite à l'eau, longtemps => Immédiatement et abondamment, jusqu'à ce que le médecin dise stop.
- Frotter pour faire partir => On étale, on gratte, on aggrave. De l'eau, vite. ~MON ŒIL ! ARRÊTE DE L'ASTIQUER !~
! Fermer l'autre, par solidarité => {Il} est solidaire et aveugle. Bravo.
? L'eau, elle coule dans quel sens ?
+ De l'œil touché vers l'extérieur, sans salir l'autre => Tête penchée du côté blessé. Un seul œil foutu suffit.
- Pile au milieu => Les deux yeux y ont droit, maintenant. ~L'AUTRE MARCHAIT TRÈS BIEN !~
! Au nettoyeur haute pression => {Il} a vu l'arrière de son crâne. ~JE VOIS MA NUQUE !~
? {Il} porte des lentilles.
+ {Le} laisser les enlever pendant le rinçage, si ça vient tout seul => Sinon on insiste pas : le médecin s'en charge.
- Ne pas en parler => Le produit est resté coincé dessous. Il fallait demander.
! Les revendre => Comme neuves. Un peu décapées. ~C'ÉTAIT DES JOURNALIÈRES !~

# fumee | sol | soude | Fumée sans oscilloscope | Pompiers ! Cette fois y a VRAIMENT le feu. On est tout émus. | smur
? La pièce est pleine de fumée noire et {n} est dedans.
+ {Le} sortir de là, équipés et vite => Se protéger, dégager, et seulement après faire le bilan. À l'air.
- Faire le bilan dans la fumée => Bilan : on tousse à quatre, maintenant.
! Sortir les saucisses => Bien grillées. Un goût de polychlorure. ~J'AI FAIM ET JE MEURS !~
? {Il} a de la suie autour du nez et la voix cassée.
+ Urgence : ça a brûlé dedans aussi => Suie, voix rauque, poils de nez cramés : les voies aériennes sont touchées. Médecin, vite.
- Lui passer un mouchoir => Joli Rorschach. Mais la gorge gonfle, pendant ce temps.
! L'engager comme chanteur de blues => Trois rappels. Puis plus d'air. ~MY BABY LEFT ME… KOF…~
? On {lui} donne quoi ?
+ De l'oxygène à fond, tout de suite => La fumée, c'est aussi du monoxyde. Oxygène même si {il} dit que ça va.
- Un grand verre d'eau => Le feu est dehors, pas dans l'estomac.
! Une clope pour décompresser => {Il} a dit oui. {Il} a VRAIMENT dit oui. ~Du feu ?~

# brulface | debout | mange | Barbecue 1, sourcils 0 | Pompiers ! {n} a rallumé le barbecue à l'essence. Avec sa tête. | smur
? Le visage est rouge vif, les sourcils sont partis.
+ Arroser à l'eau tempérée, doucement => On refroidit tôt et sans pression. Et on surveille sa respiration.
- Du beurre, comme mamie => {Il} dore. {Il} sent bon. C'est une catastrophe. ~JE SUIS PAS UNE ENTRECÔTE !~
! Remettre une merguez dessus => Cuisson homogène. ~RETOURNEZ-MOI, AU MOINS !~
? Des cloques apparaissent.
+ On n'y touche pas, pansement stérile après le refroidissement => Une cloque, c'est un pansement naturel. Un peu dégueu, mais naturel.
- On les perce, c'est plus joli => Non. Porte ouverte aux microbes. ~POC ? T'AS FAIT POC ?!~
! Du papier bulle pour comparer => Même bruit. Pas le même propriétaire.
? Brûlure au visage, c'est grave ou pas ?
+ Grave, on demande un médecin => Visage, mains, articulations, parties : c'est grave d'office, même petit.
- Non, c'est qu'un coup de soleil => Un coup de soleil n'explose pas, Kévin.
! Dessiner des sourcils au marqueur => Il a l'air étonné. Pour toujours. ~POURQUOI VOUS RIGOLEZ ?!~

# plongee | sol | malaise | Plongée en baignoire | Pompiers ! Un homme-grenouille est remonté trop vite. Du bain. | smur
? {n} a testé son scaphandre maison. {Il} a des fourmis partout et mal aux articulations.
+ Penser à l'accident de plongée, même des heures après => Des bulles d'azote dans le sang. Ça peut arriver bien après la sortie.
- « T'as dormi sur ton bras » => Les deux bras ? Et les deux jambes ? Et la langue ?
! Lui dire de replonger pour annuler => On ne fait pas Ctrl-Z avec l'azote. ~JE VEUX MA MAMAN ET UN TUBA !~
? On l'installe ?
+ Allongé, oxygène au masque, même si ça va mieux => L'oxygène chasse les bulles. On ne l'arrête pas parce qu'{il} sourit.
- Debout, {il} fait des étirements => Les bulles aussi se sont étirées.
! Le secouer comme un soda => Pschitt. ~BLOUBLOUBLOU !~
? Et son matériel ?
+ On le garde, avec l'ordinateur de plongée => Profondeur, durée, gaz : le médecin veut tout voir.
- Poubelle => C'était la seule preuve qu'un type a plongé à 40 centimètres.
! On le teste => Le chef est coincé dans le casque. On a deux victimes. Et un canard.

# suspendu | debout | malaise | Accroché par le slip | Pompiers ! Quelqu'un est suspendu au plafonnier. Par le slip. En vie, et vexé.
? {n} est resté vingt minutes suspendu dans son harnais, sans bouger les jambes.
+ {Le} décrocher vite, en sécurité => Le sang stagne dans les jambes. Chaque minute compte, slip ou pas slip.
- Le laisser finir de réfléchir => {Il} a trouvé le sens de la vie. Et perdu connaissance. >pdc
! Le faire tourner => Très bon mobile pour chambre d'enfant. ~JE VAIS GERBER EN CERCLE !~
? {Il} est au sol. Ensuite ?
+ Allongé, desserrer le harnais, bilan => On {le} couche et on enlève ce qui serre. Tout ce qui serre.
- Une petite marche digestive => Trois pas. Quatrième pas : la moquette.
! Garder le slip comme trophée => Encadré à la caserne. Le chef lui a donné un nom. ~RENDEZ-LE ! C'EST CELUI DU DIMANCHE !~
? {Il} dit que ça va et veut remonter changer l'ampoule.
+ Non : avis médical => Les reins peuvent morfler plus tard. On ne remonte pas, on consulte.
- Oui, mais prudemment => L'ampoule est changée. L'hôpital aussi a changé d'avis sur nous.
! Lui tenir l'échelle => Bien tenue. Mal placée. ~C'EST MA MAIN, ÇA !~

# caillots | sol | malaise | Le ketchup qui n'en est pas | Pompiers ! {n} crache rouge et ce n'est pas la betterave. | smur
? {Il} vomit du sang.
+ Allongé sur le côté => Comme ça {il} ne s'étouffe pas avec. Rien à boire, rien à manger.
- Sur le dos, tête en arrière => {Il} fait des bulles. Mauvais signe, les bulles. Sur le côté !
! Lui tendre des frites => Le geste était gentil. C'est tout ce qu'il était. ~KEUARGH… mayo ?~
? On fait quoi de ce qu'{il} a vomi ?
+ On en garde pour le médecin => Dégueulasse et très utile. Couleur, quantité, dans un sac.
- On nettoie tout, ça fait propre => Le parquet brille. Le médecin n'a plus rien à regarder.
! On signe et on expose => 12 000 euros au Palais de Tokyo. ~C'EST MON SANG, J'EN VEUX LA MOITIÉ !~
? {Il} devient tout pâle et son cœur s'emballe.
+ Détresse circulatoire : oxygène, au chaud, médecin => Ça saigne dedans. On ne voit pas tout, mais on a compris.
- C'est l'émotion => L'émotion ne fait pas 130 à la minute, allongé.
! Monter un tempo techno dessus => 130, c'est parfait. Le drop a été fatal à l'ambiance. ~POUM TCHAK… oh merde…~

# ivresse | sol | mange | Flux, pastis et sommeil | Pompiers ! {n} a fêté une soudure réussie. Pendant neuf heures.
? {Il} ronfle par terre et ne répond presque plus. Ça sent l'anis à trois rues.
+ Bilan complet : l'alcool peut cacher autre chose => Choc à la tête, manque de sucre, coup de froid : l'ivrogne a le droit d'être AUSSI malade.
- « Il cuve » et on s'en va => La phrase préférée des avocats. On vérifie.
! Finir la bouteille => L'équipe chante. Le chef pleure. {Il} dort toujours.
? {Il} respire, mais ne réagit plus du tout.
+ Sur le côté, bouche ouverte vers le sol => Si {il} vomit, ça sort au lieu de rentrer.
- Sur le dos avec un coussin => La recette parfaite pour s'étouffer. Sur le côté !
! En étendard, à la porte => Très patriote. Très mal vu du voisinage. ~Allons enfants…~
? {Il} est froid.
+ Couvrir et surveiller, avis médical => L'alcool réchauffe la tête et refroidit tout le reste.
- Encore un verre, ça réchauffe => Non. C'est exactement l'inverse. Personne n'écoute jamais.
! Le mettre au four, thermostat 3 => {Il} ne rentre pas. On a essayé. ~C'est cosy, ici…~

# vipere | debout | malaise | Vipère de salon | Pompiers ! Un serpent a mordu {n}. Le serpent va mal.
? Deux petits trous au mollet, ça gonfle. {Il} court partout.
+ {Le} calmer et l'allonger, sans bouger la jambe => Plus {il} s'agite, plus le venin voyage.
- Lui faire faire le tour du quartier => Le venin a visité tout le corps. Merci pour la balade.
! Sucer le venin en y mettant du cœur => Le chef a un goût de pied et 38 de fièvre. ~IL ME SUCE LE MOLLET !~
? On serre quelque chose autour de la jambe ?
+ Non : ni garrot, ni incision => On retire plutôt bagues, montre et chaussures avant que ça gonfle.
- Un bon garrot => Contre une vipère, le garrot fait plus de dégâts que la bête.
! Le serpent => Il serre très bien. C'était un boa, en fait. ~RETIREZ LE GARROT ! LE GARROT ME REGARDE !~
? Le serpent est encore là.
+ On s'éloigne, on le décrit au médecin => Couleur, taille, tête. Une photo de loin, pas un selfie.
- On l'attrape pour le montrer => Deux victimes. On vous l'avait dit.
! On l'adopte => Il s'appelle Câble. Il est rangé avec les autres. Personne ne le retrouve.

# meduse | debout | tapis | Méduse dans la baignoire | Pompiers ! Piqûre de méduse à 400 kilomètres de la mer. On vient surtout par curiosité.
? La cuisse est rouge, avec des filaments collés. Tout le monde regarde le chef.
+ Rincer à l'eau de mer, ou à l'eau salée, sans frotter => L'eau douce ferait éclater les cellules urticantes restantes.
- Rincer à l'eau du robinet => L'eau douce réveille le venin. Ça pique deux fois. ~ÇA REPART ! ÇA REPART !~
! Pisser dessus => Ça ne sert à rien. Le chef le savait. Il en avait juste envie. ~C'EST CHAUD ! POURQUOI C'EST CHAUD ?!~
? Il reste des filaments.
+ Les retirer sans frotter, avec des gants => Mousse à raser ou sable, on laisse sécher et on racle doucement avec un carton rigide.
- Avec les doigts => Le pompier aussi pique, maintenant. C'est une épidémie.
! Avec l'aspirateur => L'aspirateur a une nouvelle passion : la mer. ~C'EST MA PEAU, ÇA !~
? {Il} a la gorge qui gratte et du mal à respirer.
+ Allergie grave possible : médecin tout de suite => Gorge, souffle, malaise : ce n'est plus une piqûre, c'est une urgence.
- C'est la moquette => La moquette ne fait pas gonfler la langue. Enfin, pas celle-là.
! Une tisane d'algues => Local, bio, et complètement con.

# tique | debout | malaise | Tique de compagnie | Pompiers ! {n} a quelqu'un d'accroché à la fesse.
? Une tique bien dodue est plantée dans la fesse droite.
+ Tire-tique, en tournant, sans écraser => Le plus tôt possible, puis on désinfecte.
- De l'éther ou de l'huile, pour l'endormir => Elle vomit dans la plaie. C'est pire. Une tique, ça ne se drague pas.
! Lui donner un prénom => Gisèle. Elle a grossi. Ils se comprennent. ~LAISSEZ GISÈLE EN DEHORS DE ÇA !~
? Elle est sortie. Et après ?
+ Surveiller la peau pendant un mois => Une tache rouge qui s'élargit, et c'est direction le médecin.
- Rien, c'est fini => Pas tout à fait : la maladie de Lyme prend son temps.
! Un enterrement => Très digne. Le chef a lu un texte. Trente secondes de silence, un pet. ~Adieu, Gisèle.~

# noeud | debout | malaise | Fourmi dans l'oreille | Pompiers ! {n} entend des pas. Dans sa tête.
? Une bestiole est entrée dans son oreille et elle danse.
+ Rien dans l'oreille, avis médical => Pas de coton-tige, pas de pince : on enfonce, on perce, on pleure.
- Un coton-tige bien profond => Elle est maintenant côté cerveau. Elle a l'air déçue. ~ELLE A TOUCHÉ UN SOUVENIR !~
! Lui jouer de la flûte => Elle danse mieux. C'est un succès artistique. ~ELLE APPELLE SES COPINES !~
? {Il} tape sa tête contre le mur.
+ {Le} calmer, {le} faire asseoir => Une voix, une seule, calme. Et le mur dit merci.
- Tenir la tête de force => {Il} a mordu. On l'aurait fait aussi.
! Taper de l'autre côté, pour équilibrer => En rythme. Le voisin du dessous a dansé. ~BOUM BOUM BOUM DANS MA TÊTE !~

# ledsnez | debout | soude | LED dans la narine | Pompiers ! Un nez s'allume en rouge.
? {n} a une LED rouge dans la narine. Elle marche.
+ Ne pas aller la chercher, consulter => On risque de la pousser plus loin. Un ORL a l'outil et la patience.
- La pincette, un coup sec => Elle est passée derrière l'œil. {Il} voit rouge, au sens propre. ~JE VOIS UN STANDBY !~
! La faire clignoter => 2 hertz. Belle résistance de tirage. ~ÇA CHATOUILLE EN MORSE !~
? {Il} veut renifler très fort.
+ L'en empêcher, {le} faire respirer par la bouche => Renifler, c'est l'envoyer dans les poumons.
- Encourager => Elle est descendue. Le thorax fait lampe de chevet.
! Lui demander de guider le traîneau => Ho ho ho. {Il} a pleuré. En rouge. ~JE SUIS PAS UN RENNE !~

# machoire | debout | mange | Bouche bloquée ouverte | Pompiers ! {n} a bâillé trop fort. Ça ne se referme plus.
? La mâchoire est coincée grande ouverte. {Il} fait « AAAA ».
+ On ne force pas, on soutient, avis médical => Une mâchoire déboîtée, ça se remet à l'hôpital, pas au salon.
- Claquer un bon coup => Clac. À côté. ~AAAAA AAA AAAAAD !~
! Y poser les clés => Très pratique. Vide-poche à salive. ~A É AS UN IDE-OCHE !~
? {Il} bave et n'arrive pas à avaler.
+ Assis, penché en avant => Ça coule dehors, pas dans les poumons. Un linge sous le menton.
- Allongé, tranquille => La salive part dans le mauvais tuyau. Assis !
! Un plombier => Il a dit 180 euros. Il n'a pas demandé d'où ça coulait.

# morsure | debout | malaise | Arthur a mordu | Pompiers ! Morsure humaine. Une histoire de tabulations contre espaces.
? Arthur a mordu {n} pendant un débat. On voit les dents.
+ Laver à l'eau et au savon, longtemps => Une bouche d'humain, c'est un marécage. On lave, on désinfecte.
- Un pansement direct dessus => Tu viens d'enfermer les microbes au chaud. On lave AVANT.
! Mordre Arthur en retour => 1 partout. Le manuel n'est pas clair sur la suite. ~IL A RAISON POUR LES TABULATIONS !~
? C'est grave, une morsure humaine ?
+ Oui, on demande un avis médical => Risque d'infection important : c'est une plaie grave, même petite.
- Non, c'est qu'Arthur => Justement. T'as vu ce qu'il mange, Arthur ?
! Attendre la pleine lune => {Il} code en C++, maintenant. C'est irréversible. ~std::AOUUUUUH !~

# panique | debout | malaise | L'air est en rupture | Pompiers ! {n} respire pour quatre.
? {Il} respire à toute vitesse, tremble, et a les doigts qui se crispent.
+ L'isoler au calme et {le} faire respirer lentement avec toi => Une voix, un regard, on souffle longtemps. Et on vérifie qu'il n'y a pas autre chose.
- Un sac sur la bouche => Vieille idée, mauvaise idée : ça prive d'oxygène. On respire lentement, sans gadget.
! Respirer encore plus vite que lui => Le chef a gagné. Le chef est par terre. ~ET MOI ALORS ?!~
? {Il} dit : « Je vais crever. »
+ {Lui} parler, l'occuper, {lui} faire nommer ce qu'{il} voit => Une lampe, un tapis, trois cons en casque. Ça ramène ici.
- « Mais non, calme-toi » => Personne ne s'est jamais calmé avec un « calme-toi ».
! « Ah ouais, t'as une sale gueule » => Honnête. Pas aidant. ~MERCI ! MERCI BEAUCOUP !~
? Ça ne passe pas.
+ Avis médical et surveillance => Derrière une crise d'angoisse, il y a parfois un vrai problème. On laisse le médecin trancher.
- On part, c'est dans la tête => La tête fait partie du corps. Vérifie sur le schéma.
! Lui vendre une assurance => Tous risques. Franchise de 300 euros. {Il} a signé. ~IL Y A UN ASTÉRISQUE ! POURQUOI Y A UN ASTÉRISQUE ?!~

# agite | debout | malaise | Il a mordu le chef | Pompiers ! On nous dit de venir avec un casque. On l'a déjà.
? {n} hurle, lance des trucs, et le chef a une trace de dents.
+ Garder ses distances et une sortie derrière soi => On ne se fait pas coincer dans un angle. Même par un gars en chaussons.
- Lui sauter dessus à trois => Quatre blessés. {Il} en veut encore. ~VENEZ ! VENEZ TOUS !~
! Hurler plus fort => Concours gagné par le frigo.
? On {lui} parle comment ?
+ Un seul qui parle, calmement, phrases courtes => Une voix douce, les mains visibles. Et zéro ironie. ZÉRO.
- Tous en même temps => Une chorale d'ordres contradictoires. {Il} a mordu le ténor.
! En imitant sa voix => Très ressemblant. Trop. ~IL EST DANS MA TÊTE ! IL EST SORTI DE MA TÊTE !~
? Pourquoi {il} est comme ça ?
+ Chercher une cause : sucre, choc, manque d'air, produit => Un cerveau à court de sucre ou d'oxygène peut devenir très con. Ça se soigne.
- C'est son caractère => On l'a cru aussi. Il était à 0,4 de sucre.
! Les meubles lui parlent => On a ri. On n'aurait pas dû. ~DEMANDEZ AU TAPIS ! IL SAIT TOUT !~

# vagal2 | sol | soude | Tombé pour une goutte | Pompiers ! {n} a vu son sang. Un millimètre cube.
? {Il} a vu une goutte de sang, et paf : malaise vagal. {Il} vient de rouvrir les yeux.
+ {Le} laisser allongé et chercher ce qu'{il} s'est fait en tombant => La goutte, on s'en fout. La chute, non : tête, dos, poignets.
- Debout, on a pas que ça à foutre => Deuxième chute. Même endroit, meilleur style. ~Oh non, encore le sol…~
! Lui montrer une deuxième goutte => {Il} est reparti. Ça marche à chaque fois. C'est fascinant. ~C'EST ROUGE… blblbl…~
? {Il} se sent mieux, mais encore flagada.
+ Croiser les jambes, serrer les poings, contracter fort => Ça fait remonter la pression. C'est con et ça marche.
- Prendre une douche brûlante => La chaleur fait retomber la tension. {Lui} aussi.
! Une claque => Tradition de cinéma. Aucun intérêt, à part pour toi. ~MAIS J'ÉTAIS RÉVEILLÉ !~
? Première fois que ça {lui} arrive ?
+ Demander avec quoi ça a commencé et transmettre => Douleur dans la poitrine, effort, cœur : là, ce n'est plus un petit vagal.
- On s'en fout => Si le cœur est dans le coup, tu ne t'en foutras plus.
! {Il} collectionne => Douze évanouissements. Carte de fidélité. Le treizième est offert.

# baignoire | sol | tapis | Calé dans la baignoire | Pompiers ! {n} est coincé dans la baignoire depuis mardi.
? {Il} est coincé, à poil, avec un canard. Par quoi on commence ?
+ Une serviette, puis : « Vous avez mal où ? » => Dignité d'abord, bilan ensuite. Une chute, ça peut avoir cassé quelque chose.
- On tire sur ce qui dépasse => Mauvaise pioche. Très mauvaise pioche. ~PAS ÇA ! LÂCHE ÇA !~
! Le canard d'abord => Le canard va bien. Il a tout vu. Il ne parlera pas.
? Aucune douleur, {il} bouge tout. On le sort ?
+ À plusieurs, dos droit, sur ordre du chef => « Prêts à lever ? Levez ! » On pousse avec les cuisses, pas avec les vertèbres.
- Un seul, avec le dos => On a une deuxième victime. Elle s'appelle Sébastien.
! Du liquide vaisselle et un pied-de-biche => {Il} est sorti. Vite. Par la fenêtre. ~WAAAAH ÇA GLIIIISSE !~
? {Il} a passé deux nuits là-dedans.
+ Penser au froid, à la déshydratation et aux points d'appui => Deux nuits sur de l'émail, ça laisse des traces partout. Avis médical.
- Juste fripé => Fripé, froid et à sec. Regarde mieux.
! {Lui} facturer l'hôtel => Deux nuits, vue canard, petit-déjeuner non compris. ~UNE ÉTOILE !~

# arc | sol | jus | Trou d'entrée, trou de sortie | Pompiers ! {n} a fait fusible. | smur
? {Il} tient encore le fil. {Il} fume un peu.
+ Couper le courant avant de {le} toucher => Sinon on fait une guirlande. Disjoncteur d'abord.
- Le tirer par le bras => Le chef vibre aussi. C'est joli. ~BZZZZZZ LUI AUSSI BZZZ !~
! Brancher un téléphone dessus => 12 %, 13 %, 14 %. Efficace. ~DÉBRAAAANCHEZ-MOI !~
? Une petite brûlure à la main, une autre au pied.
+ Grave : le courant a cuit ce qu'il y a entre les deux => Ce qu'on voit est minuscule. Ce qu'on ne voit pas, beaucoup moins.
- Deux petits pansements => Joli. Et entre la main et le pied, il y avait quoi ? Le cœur, voilà.
! Mesurer sa résistance => 1,2 kilohm. Plus 5 %. {Il} est hors tolérance.
? {Il} se sent très bien et veut finir sa soudure.
+ Surveillance et médecin quand même => Le cœur peut déconner dans les heures qui suivent. Pas de négociation.
- Bon, bah, bonne soirée => Rappel vingt minutes plus tard. Même adresse. >ac
! {Lui} tenir la bobine d'étain => Soudure impeccable. Électrocardiogramme beaucoup moins.

# snv | debout | malaise | Raclette collective | Pompiers ! Explosion d'un appareil à raclette. Il y a du monde. Il y a des morceaux. | smur
? Des victimes partout, du fromage au plafond. Ton tout premier geste ?
+ Message radio : « situation avec de nombreuses victimes » => Le lieu, le risque, combien de monde. Les renforts partent tout de suite. Après, on trie.
- Soigner à fond le premier qu'on voit => Pendant ce temps, les autres attendent. À trois pour tout ce monde, on trie d'abord.
! Goûter la raclette => Fumée. Très fumée. Une pointe de sourcil.

# smurq | sol | x | x | x
? Le médecin du SMUR : « Je t'écoute. »
+ Qui, quoi, depuis quand, ce qu'on a trouvé, ce qu'on a fait => Clair et court. Elle a presque souri. Presque.
- « Euh, il est pas bien » => Merci, Hippocrate. Et sinon ?
! « Bonjour, moi c'est Patrick » => Il s'appelle pas Patrick. Il s'appelle « deuxième victime ».
? Elle veut poser une perfusion. L'infirmier cherche des mains.
+ Préparer le bras, tenir la poche en hauteur, se taire => Parfait. Une potence humaine. C'est ton plus beau rôle.
- Tenir la poche par terre => Ça coule dans l'autre sens. Le sang visite la poche.
! Boire la poche => C'est salé. Il n'en restait qu'une. L'infirmier est parti pleurer. ~MA POCHE !~
? On passe la victime sur le brancard du SMUR.
+ Tout le monde en place, un seul chef qui commande => « Prêts ? Levez. » Une seule voix, pas une assemblée générale.
- Chacun quand il est prêt => Les jambes sont parties. Le reste est en discussion. ~JE SUIS EN DEUX FOIS, LÀ !~
! La lancer => 2,40 mètres. Réception sur l'infirmier. ~JE SUIS PAS UN RUGBYMAN !~
? Le médecin : « Il a des allergies ? Un traitement ? »
+ Répondre ce qu'on a noté pendant le bilan => Antécédents, traitements, allergies, dernier repas. T'avais tout. Elle est troublée.
- « On n'a pas demandé » => Un silence. Un long silence. Elle le note, ça.
! « Il est allergique aux cons » => Alors faut évacuer toute la pièce. ~JE CONFIRME !~
? Elle branche le scope. Il fait bip.
+ Surveiller et annoncer tout ce qui change => Tension, pouls, respiration, à voix haute. Ça, c'est du travail d'équipe.
- Couper le son, c'est énervant => Le silence aussi veut dire quelque chose. Remets le son.
! Danser dessus => 72 à la minute. Un slow. L'infirmier a posé sa tête sur ton épaule.
? Le médecin prépare une piqûre. La victime la voit.
+ {Lui} parler et {lui} faire regarder ailleurs => Le mur, là. Très beau mur. Merci, le mur.
- « Ouh là, elle est grosse, celle-là » => Tu viens de créer un deuxième problème. ~ELLE EST GROSSE COMMENT ?!~
! Proposer de la faire dans le fauteuil => Le fauteuil est anesthésié. Il ronfle. Il bave un peu.
? Le tensiomètre du SMUR n'a plus de piles.
+ Le faire à la main, avec un brassard et des oreilles => À l'ancienne. Et ça marche même en 1987.
- Au pif => « Moyenne. » C'est pas une unité, moyenne.
! Prendre les piles de l'horloge => Il est quatorze heures huit. Pour toujours.
? On part vers quel hôpital ?
+ Celui que donne le médecin régulateur => Il sait qui a la place et le bon service. Nous, on conduit.
- Le plus joli => Belle façade. Pas d'urgences. C'est une mairie.
! Le vétérinaire est plus près => Il a eu une friandise et un collier. ~Wouf.~`;

/* ================= Ce qui se dit quand le SMUR arrive ================= */
window.SMURD=`
p3: SMUR, bonjour. C'est qui, le responsable ici ?| p0: C'est le mur.| murs? Oui. Je porte tout, dans cette baraque. / J'ai délégué au tapis. Mauvaise idée. / J'ai rien fait, je suis arrivé APRÈS.| p3: Douze ans d'études. Douze ans, putain.
p3: Qui a posé ce truc ?| murs? Le petit, là. Avec le casque. / C'était déjà comme ça. / Vous auriez vu avant, c'était pire.| p1: Balance.| p4: C'est bien posé, en fait.| p3: Je sais. Ça m'énerve.
p4: On s'est garés sur le nain de jardin.| porte? Il est mort ? / Il le méritait. / Il faisait la circulation, d'habitude.| p4: Il a souri tout du long.| p3: Bon. On bosse, ou on enterre le nain ?
p3: J'ai été réveillée pour quoi, exactement ?| p0: Regardez par terre.| p3: …Ah oui. Quand même.| murs? Et encore, on a rangé. / C'est de l'art contemporain. / Vous voulez un café ? Moi, je peux pas.| p3: Serré, le café.
p3: Vous l'avez touché ?| p2: Un peu.| p3: Un peu comment ?| murs? Comme on touche un sapin. / Avec amour et sans méthode. / J'ai fermé les yeux. J'en ai soixante.| p3: Je vais mettre « gestes de premiers secours ».
p4: Chef, le brancard passe pas la porte.| porte? C'est lui qui est large. / Dites s'il te plaît. / J'ai été élevée comme ça. Quatre-vingts centimètres et de la dignité.| p3: On démonte la porte.| porte? ON SE CALME. / Essayez en biais, connard. / Bon. Je me suis élargie. Pour vous.
p3: Qui est-ce qui crie, là ?| l: C'EST MOI !| p3: Ah. Bon signe, ça.| murs? Il crie même quand tout va bien. / Attendez qu'il parle de son ex. / Il est livré comme ça.| p4: J'ai noté : « bruyant ».
p3: On m'a dit « détresse ». C'est laquelle ?| murs? Vitale. Et vestimentaire. / Conjugale. Il vit avec une lampe. / Les trois. Prenez la grande seringue.| p3: J'aime bien ce mur. Il est concis.`;

/* ================= Visiteurs : de quoi varier ================= */
window.VISITES={
plombier:[
 [[0,'C\'est pour une fuite ?'],['l','C\'était un accident. C\'est… c\'était moi, la fuite.'],[0,'Vous voulez que je vous change le joint ?'],['l','NON !'],[0,'Alors c\'est 90 euros. Déplacement et traumatisme.']],
 [[0,'J\'ai trouvé d\'où ça vient. Ça vient de vous.'],['l','Oui, bon.'],[0,'Débit correct. Pression faible. Couleur préoccupante.'],[0,'Buvez de l\'eau, merde.']],
 [[0,'Je viens pour… oh putain.'],['l','C\'est du thé.'],[0,'Monsieur. J\'ai trente ans de métier.'],[0,'C\'est pas du thé.']]],
electricien:[
 [[0,'Vous avez touché la phase ?'],['l','Avec la langue.'],[0,'Pourquoi avec la LANGUE ?'],['l','J\'avais les mains prises.'],[0,'Je vais m\'asseoir deux minutes.']],
 [[0,'Votre tableau est aux normes.'],['l','Ah !'],[0,'Aux normes de 1931. En Bulgarie.'],[0,'J\'ai rien vu. Je suis jamais venu.']]],
maman:[
 [[0,'J\'ai rêvé que tu mangeais par terre.'],['l','C\'était propre !'],[0,'Je t\'ai élevé avec des ASSIETTES.'],[0,'Et tiens-toi droit, on dirait ton père avant le divorce.']],
 [[0,'Je passais.'],['l','Tu habites à 600 kilomètres.'],[0,'J\'ai senti que tu mettais pas de slip propre.'],['l','…Comment tu fais ÇA ?'],[0,'Une mère sait. Une mère a mis un capteur.']]],
voisin:[
 [[0,'Votre silence me dérange.'],['l','Je fais PAS de bruit.'],[0,'Justement. Je me demande ce que vous préparez.'],[0,'Faites un peu de bruit, qu\'on dorme.']],
 [[0,'Y a votre chaise qui a sonné chez moi.'],['l','Ma… chaise ?'],[0,'Elle voulait vous quitter. Je l\'ai raisonnée.'],[0,'Parlez-lui, bordel.']],
 [[0,'On est mercredi, et vous avez ri. Deux fois.'],['l','C\'est interdit ?'],[0,'C\'est louche.'],[0,'Je garde un œil. Le bon.']]],
controle:[
 [[0,'Contrôle des besoins naturels. Vous avez vos tickets ?'],['l','Quels TICKETS ?'],[0,'Donc trois pipis non déclarés.'],[0,'Ça ira pour cette fois. Serrez les fesses.']],
 [[0,'Vous possédez un tournevis sans permis.'],['l','C\'est un PLAT !'],[0,'Un plat. Ils disent tous ça.'],[0,'On vous le laisse. Mais on vous regarde visser.']]],
livreur:[
 [[0,'Colis pour vous. Il tousse.'],['l','Il… tousse ?'],[0,'Moi, je livre. Je diagnostique pas.'],[0,'Signez là. Non, avec du sang, le stylo marche plus.'],['l','Remportez-le.'],[0,'Il va être déçu.']],
 [[0,'Vous étiez absent.'],['l','Je suis DEVANT vous.'],[0,'J\'ai écrit « absent ».'],[0,'Bon courage à celui que vous êtes.']]],
jury:[
 [[0,'Beau volume. Peu d\'élégance. Cinq.'],[1,'J\'ai cru qu\'il était mort. Neuf.'],['l','ET MOI JE METS ZÉRO !'],[2,'Le candidat conteste. On retire un point.']],
 [[1,'Figure imposée : la chute du con.'],[0,'Exécution parfaite.'],['l','C\'ÉTAIT PAS FAIT EXPRÈS !'],[2,'Et modeste, avec ça. Dix.']]],
agents:[
 [[1,'Le ballon-sonde, c\'était nous.'],['l','C\'était pas un ballon. Il m\'a posé des questions sur mes FESSES.'],[0,'Questionnaire de satisfaction.'],[1,'Répondez avant vendredi.']]]
};

/* ================= Pouvoirs des nouveaux objets ================= */
window.POUVOIRS=window.POUVOIRS.trim()+`
malle|S'ouvrir en grand|Dedans : des photos de lui déguisé en radis.|C'ÉTAIT LE SPECTACLE DE L'ÉCOLE !|rire+bruit
malle|Lui mordre la main|Le couvercle claque. Il manque presque un doigt.|ELLE A DES DENTS, CETTE CONNE !|vchoc
malle|Recracher la mamie|Une perruque, un dentier, une odeur de violette.|Mamie ?!|jet:plume+fumee
malle|L'avaler à moitié|Les jambes dépassent. Elles s'agitent.|SORTEZ-MOI ! ÇA SENT LE NAPHTA !|vaspire
malle|Jouer la bande de 1987|Sa voix d'enfant chante la danse des canards.|ÉTEIGNEZ ÇA !|musique+vdanse
malle|Livrer un vieux slip|Celui du grand-père. Il tient tout seul.|Il est… amidonné ?|vslip
mannequin|Tourner la tête|Il n'a pas de tête. C'est tout le problème.|Il a TOURNÉ ! Il a rien et il a TOURNÉ !|tourne+yeux
mannequin|Le draguer sans tête|Un déhanché, une pose, zéro visage.|Vous… vous êtes très bien faite.|coeurs+danse
mannequin|Lui planter les aiguilles|Trente aiguilles, une fesse. Du grand art.|AÏE ! LA FESSE ! L'AUTRE AUSSI !|crache:boulon+vchoc
mannequin|Lui faire un costume|Taille 36. Il fait du 52. Ça craque.|Ça serre… ÇA SERRE LES COUILLES !|vvomi
mannequin|Se rapprocher quand il cligne|Un mètre. Clin d'œil. Zéro mètre.|JE CLIGNE PLUS. JE CLIGNE PLUS JAMAIS.|fonce
mannequin|Applaudir sans mains|On entend quand même. Personne ne sait comment.|Qui applaudit ?!|bruit+rire
cheval|Ruer|Un cheval à bascule, une ruade, une prostate.|PAS LÀ ! PAS LÀ, BORDEL !|vvole
cheval|Hennir à la mort|À trois heures du matin, dans sa tête.|TA GUEULE, TORNADO !|hurle+tremble
cheval|Chier des crottins en bois|Vernis. Trois couches. Belle finition.|C'est… c'est du CHÊNE ?|crache:merde
cheval|Galoper sur place|Il n'avance pas. Mais avec une conviction folle.|Il va traverser le plancher, ce con !|tremble+seisme
cheval|Lui faire faire du rodéo|Huit secondes. Record battu. Coccyx aussi.|YIHAAA MES HÉMORROÏDES !|vglisse+rire
cheval|Réclamer du foin|Il mange l'isolant. De la laine de verre. Il adore.|Mais c'est de la laine de VERRE !|jet:plume
gramophone|Passer sa voix sous la douche|Vinyle collector. Un seul exemplaire. Un de trop.|MAIS QUI M'A ENREGISTRÉ ?!|musique
gramophone|Tourner à l'envers|On entend « tu pues » en latin.|C'est satanique… et c'est VRAI.|hurle+noir
gramophone|Souffler dans son pavillon|Quarante ans de poussière en pleine poire.|J'EN AI PLEIN LES BRONCHES !|jet:plume+fumee
gramophone|Le faire valser|Un, deux, trois, le mur. Un, deux, trois, la poutre.|J'AI JAMAIS DEMANDÉ À DANSER !|vdanse+musique
gramophone|Rayer le disque|Connard. Connard. Connard. Connard.|C'EST PAS LE DISQUE, ÇA !|insulte
gramophone|Vomir du jazz|C'est du free jazz. Personne n'est libre.|Ça va FINIR QUAND ?!|bruit+vvomi
toile|Lui coller à la gueule|En plein dans la bouche. Avec les occupants.|J'EN AI AVALÉ UNE ! ELLE A SERRÉ LA MAIN !|vvomi+tremble
toile|Écrire son nom|« GROS CON ». Belle calligraphie. Huit pattes, une âme.|Elle fait des FAUTES, en plus !|insulte
toile|Le suspendre au plafond|Emballé comme un rôti.|JE SUIS PAS UNE MOUCHE !|vvole
toile|Vibrer|Là-haut, quelqu'un vient de se réveiller.|Y a quelque chose de gros qui bouge.|tremble+noir
toile|Pondre|Six cents bébés. Ils l'appellent papa.|JE SUIS PAS PRÊT !|bulles+hurle
toile|Tricoter un string|En soie. Naturel. Il gratte.|C'est doux… et ça BOUGE.|vslip
carton|Vomir des câbles|Du SCSI, du Péritel, un truc qui respire.|JE LE CHERCHAIS DEPUIS 2004, CELUI-LÀ !|jet:boulon
carton|S'effondrer sur lui|« Divers » pèse trente kilos. Dont vingt de regrets.|MES VERTÈBRES !|fonce+vchoc
carton|Refuser d'être jeté|Il s'accroche à la poutre. Il pleure.|Bon, je te garde. JE TE GARDE !|tremble+hurle
carton|Se plier tout seul|Il devient plat. Puis il devient vexant.|Il a fait un doigt en ORIGAMI !|doigt
carton|Révéler la VHS|Une étiquette : « PAS CE QUE TU CROIS ».|C'EST UN DOCUMENTAIRE !|rire+flash
carton|Miauler|Il y a un chat dedans. Ou pas. C'est toute la question.|Schrödinger, je vais te péter la gueule !|bruit+saut
chaudiere|Lui roter du gaz|Ça sent l'œuf, la mort et le contrat d'entretien.|ELLE A MANGÉ QUOI ?!|rot+fumee
chaudiere|Monter à 95 degrés|Les murs transpirent. Lui aussi. Lui surtout.|JE FONDS PAR LE CUL !|feu
chaudiere|Se mettre en erreur E04|E04 : « Monsieur est un con ». C'est dans la notice.|C'est écrit OÙ, ça ?!|sirene+flash
chaudiere|Claquer dans les tuyaux|Ça tape. En morse : « PAIE. MA. RÉVISION. »|J'AI PAYÉ EN 2011 !|bruit+seisme
chaudiere|Cracher de la suie|Il est noir. Il ne lui reste que les yeux.|Je ressemble à un ramoneur PUNI !|crache:cafe+fumee
chaudiere|S'éteindre en plein hiver|Clac. Moins douze. Les tétons pointent.|RALLUME-TOI, SALOPE !|cache+tremble
tonneau|Le rouler dessus|Il est plat. Comme son vin.|BLOUARGH MES CÔTES !|fonce+vglisse
tonneau|Pisser du rouge|Un millésime. Arrosé directement dans les pompes.|C'EST UN MARGAUX ! LÈCHE LE SOL !|jet:sauce
tonneau|Le saouler à l'odeur|Une bouffée. 2,4 grammes.|Je t'aime, toi. T'es mon… t'es mon tonneau.|vdanse+coeurs
tonneau|Fermenter bruyamment|Glouglou. Blop. Prout. Blop.|C'est vivant, là-dedans !|pet+bulles
tonneau|Éjecter son bouchon|Pile entre les deux yeux.|MON FRONT !|crache:boulon+vchoc
tonneau|Sortir Diogène|Un vieux tout nu lui demande de se pousser du soleil.|Y A UN MONSIEUR DANS LE VIN !|saut+insulte
casier|Faire tinter les bouteilles|Une marche funèbre. En bordeaux majeur.|Arrêtez, vous allez réveiller le bourgogne !|musique
casier|Dénoncer le vinaigre|Il gardait ça pour « une grande occasion ». C'est du vinaigre.|2009 ! C'ÉTAIT UNE GRANDE ANNÉE !|insulte+vvomi
casier|Tirer au bouchon|Rafale. Il danse entre les bouchons.|CESSEZ LE FEU !|crache:boulon+bruit
casier|Fuir sur sa tête|Goutte à goutte. Du rosé. L'humiliation est totale.|Pas du ROSÉ !|jet:sauce
casier|Lui faire goûter la 1962|Elle a trouvé une conscience. Elle proteste.|Ça a un goût de curé.|vvomi+vtete
casier|Trembler avant le séisme|Il sait. Il sait toujours avant.|QU'EST-CE QU'IL SAIT ?!|seisme
congelo|Révéler ce qu'il y a au fond|Un gigot. Étiqueté « NE PAS DIRE ».|DIRE QUOI ? QUI A ÉCRIT ÇA ?!|flash+hurle
congelo|Lui souffler dans le slip|Moins dix-huit. Tout remonte. TOUT.|ELLES SONT PARTIES ! ELLES SONT RENTRÉES !|vmini
congelo|Ronronner|Comme un gros chat mort.|C'est bien, minou. C'est un FRIGO, minou ?|tremble+coeurs
congelo|Lancer un poisson pané|Il l'a pris en pleine joue. Bien pané.|CAPITAINE, C'EST LA GUERRE !|crache:pain
congelo|Lui coller la langue|Il a voulu vérifier. Il vérifie toujours.|CHE CHUIS COLLÉ ! CHE CHUIS COLLÉ !|vaspire
congelo|Dégivrer d'un coup|Quarante litres et un mammouth.|MES CHAUSSETTES !|jet:eau
escabeau|Se replier sur ses doigts|Clac. Les dix. Quel professionnalisme.|MES DOIGTS DE SOUDEUR !|vchoc
escabeau|Rajouter une marche|Il monte. Il monte. Il est au troisième étage.|ELLE EST OÙ, LA FIN ?!|gonfle+levite
escabeau|Retirer la dernière marche|Il l'a cherchée du pied. Longtemps. Pendant toute la chute.|IL EN MANQUE UUUUNE !|vglisse
escabeau|Marcher tout seul|Clac, clac, clac. Vers lui.|Il a des GENOUX, maintenant ?!|fonce
escabeau|Lui passer dessous|Sept ans de malheur, payés d'avance.|C'est les MIROIRS, les sept ans !|noir+rire
escabeau|Faire le grand écart|On entend quelque chose se déchirer. C'est pas l'escabeau.|MON ENTREJAMBE !|penche+pet
rat|Cligner de l'œil|Il est empaillé depuis 1974.|IL A CLIGNÉ ! LE RAT MORT A CLIGNÉ !|yeux
rat|Lui grimper dans le pantalon|Une jambe. Puis l'autre. Puis le carrefour.|IL EST DANS LE CARREFOUR !|vdanse+rire
rat|Chicoter ses secrets|Il sait pour la compta. Il sait pour Jean-Mi.|TU PARLES À PERSONNE, LE RAT !|insulte
rat|Se multiplier|Tradition familiale.|MAIS IL EST EMPAILLÉ !|clones
rat|Ronger le câble|Un court-jus, un rat fumé, une ambiance.|Ça sent la raclette et le malheur.|etinc+noir
rat|Voler son fromage|C'était pas du fromage. C'était son pied.|MON GROS ORTEIL !|vchoc+saut
lavelinge|Essorer à 1 400 tours|Elle traverse la pièce. Elle a des choses à régler.|ELLE ARRIVE ! ELLE ARRIVE, PUTAIN !|tremble+fonce
lavelinge|Bouffer une chaussette|Une. Toujours une. C'est un impôt.|RENDS-LA ! ELLE AVAIT UNE SŒUR !|vaspire+rot
lavelinge|Déborder|Vingt centimètres de mousse. Il a pied. Pour l'instant.|C'EST LA MER ! ELLE SENT LE PRINTEMPS !|jet:mousse+bulles
lavelinge|Exhiber son linge|Le hublot fait vitrine. Slip kangourou, taille espoir.|FERME TON HUBLOT !|rire+flash
lavelinge|Le laver à 60|Il a rétréci. Les couleurs ont tenu.|Je flotte dans mes chaussettes…|vmini+jet:eau
lavelinge|Chanter le cycle|Lavage, rinçage, essorage. En opéra.|C'est du Verdi ?!|musique
planche|Lui écraser les doigts|Le mécanisme n'a jamais été compris. Par personne.|COMMENT ON LA FERME ?!|vchoc
planche|Surfer|Une vague de vapeur. Un con dessus.|TUUUUBE !|levite+vglisse
planche|Se plier de rire|Couinement métallique. C'est son rire.|Y a rien de DRÔLE !|penche+rire
planche|Le repasser, lui|Plus un pli. Plus un relief non plus.|J'AI LE NEZ À L'INTÉRIEUR !|fonce+vchoc
planche|Faire la planche|Techniquement irréprochable.|Oui. Bravo. Très fort.|levite+danse
planche|Refuser de se ranger|Elle a mis un pied. Elle ne l'enlèvera pas.|TU VAS RENTRER, SALOPE !|tremble+insulte
repasse|Cracher sa vapeur|PSCHHHT. Exfoliation complète du visage.|MES PORES ! ILS HURLENT !|fumee+vchoc
repasse|Marquer sa chemise|Une belle forme de fer. Dans le dos. Comme un veau.|C'ÉTAIT MA CHEMISE DE DIVORCE !|feu
repasse|Le laisser douter|« Est-ce que t'as éteint le fer ? » Pour toujours.|…J'AI ÉTEINT LE FER ?!|noir+tremble
repasse|Repasser le chat|Il n'a pas de chat. Quelque chose a miaulé quand même.|C'ÉTAIT QUOI, ÇA ?!|hurle+saut
repasse|Fuir du calcaire|Il pleure des cailloux. C'est très émouvant.|T'as mal où, mon grand ?|crache:boulon
repasse|Chauffer à blanc|Programme « lin et vengeance ».|Il me REGARDE en rouge !|yeux+feu
etendoir|S'effondrer|D'un coup. Sans raison. Avec tout le linge.|JE VENAIS DE FINIR !|penche+bruit
etendoir|Lui balancer un slip mouillé|Claque humide. Bruit de poisson.|C'EST FROID ! C'EST FROID ET C'EST À MOI !|vslip+jet:eau
etendoir|L'attraper dans ses barres|Il est accroché par le col. Il sèche.|DÉCROCHEZ-MOI !|vvole
etendoir|Ouvrir ses ailes|Un ptérodactyle en alu. Majestueux et rouillé.|IL VA S'ENVOLER ! QUELQU'UN L'ATTACHE !|levite+gonfle
etendoir|Agiter les chaussettes|Vingt chaussettes font coucou. Zéro paire.|Elles se MOQUENT !|danse+rire
etendoir|Dénoncer la tache|Elle est marron. Elle est ronde. Elle est datée.|C'EST DU CHOCOLAT !|insulte+flash
panier|L'engloutir|Il a plongé chercher une chaussette. On l'attend.|IL Y A UN FOND ? Y A PAS DE FOND !|vaspire
panier|Fermenter|Trois semaines de sport. Il n'a pas fait de sport.|ÇA PIQUE LES YEUX !|fumee+vvomi
panier|Lancer du sale|À pleines poignées. Ça colle.|ÇA M'A COLLÉ ! C'EST RESTÉ COLLÉ !|jet:merde
panier|Grogner|Quelque chose y vit. Il s'est fait un nid.|Gentil… gentil, le linge…|hurle+tremble
panier|Se remplir tout seul|Il vient de le vider. C'est un cycle. C'est une malédiction.|JE L'AI VIDÉ ! JE L'AI VIDÉ TOUT À L'HEURE !|gonfle+pluie:plume
panier|Danser la lambada|Osier, hanches, sueur.|Pas devant les draps !|danse+musique
balai|Le frapper derrière la tête|Le coup du râteau, version propre.|C'EST TOUJOURS LA MÊME BLAGUE ET J'AI TOUJOURS MAL !|vgifle
balai|S'envoler|Il cherche sa sorcière. Il regarde Bernard.|NON. NON. JE MONTE PAS.|levite+vvole
balai|Balayer sous le tapis|Tout ce qu'on y avait mis ressort. Avec les intérêts.|C'est la poussière de 2008 !|jet:plume
balai|Se coincer là où tu penses|Personne n'a vu. Tout le monde a entendu.|OH LA VACHE ! OH !|vchoc+rire
balai|Danser avec lui|Il mène. C'est le balai qui mène.|Tu piques un peu, non ?|vdanse+coeurs
balai|Démissionner|Il pose ses poils sur la table.|C'est toi ou la poussière. …Bon, vas-y.|cache+insulte
barbecue|Se rallumer en traître|Il était éteint. IL ÉTAIT ÉTEINT.|MES POILS DE BRAS !|feu+fumee
barbecue|Balancer des merguez|Tir tendu. Sauce comprise.|HARISSA DANS L'ŒIL !|crache:saucisse
barbecue|L'enfumer|Il change de place. La fumée aussi. Elle le suit.|ELLE ME SUIT ! LA FUMÉE ME SUIT !|fumee+fonce
barbecue|Cramer le dessus, geler le dedans|Tradition nationale.|C'est cru ET c'est du charbon !|vvomi+feu
barbecue|Parler comme un beauf|« Alors, le chef, ça chauffe ou quoi ? »|C'est mon beau-frère. Il parle comme mon BEAU-FRÈRE !|insulte+rire
barbecue|Lui griller le fessier|Quadrillage parfait. À point.|JE SENS LE ROMARIN !|vvole+feu
piscine|Le faire tomber dedans|Quarante centimètres d'eau, trois minutes de panique.|JE SAIS PAS NAGER ! …Ah, j'ai pied.|jet:eau+vglisse
piscine|Se percer|Pffffffffrrrrt. Comme un pet, mais humide.|C'EST UN PET OU C'EST MA PISCINE ?!|pet+mini
piscine|Virer au vert|C'est vivant. Ça a un maire.|Y a quelque chose qui m'a léché !|hurle+bulles
piscine|Avouer qui a pissé dedans|Lui. En 2019. Et hier.|C'ÉTAIT TIÈDE DÈS LE DÉBUT !|jet:pisse+rire
piscine|Faire un tsunami|Un raz-de-marée d'un mètre dix. Très local.|LES FEMMES ET LES CANARDS D'ABORD !|jet:eau+seisme
piscine|Le noyer de mousse|Quelqu'un a versé le liquide vaisselle.|JE VOIS PLUS MES PIEDS ! J'AI ENCORE DES PIEDS ?!|bulles+jet:mousse
arbre|Lui lâcher une pomme|Newton a eu la gravité. Lui, une bosse.|J'AI RIEN DÉCOUVERT ET J'AI MAL !|crache:boulon
arbre|Le gifler avec une branche|Il l'a retenue. Il l'a lâchée. C'est de l'horlogerie.|MA GUEULE VÉGÉTALE !|vgifle
arbre|Perdre toutes ses feuilles|D'un coup. En juin. Exprès.|JE VENAIS DE RATISSER !|pluie:plume
arbre|Lui faire chier dessus un pigeon|Un seul pigeon. Énormément de talent.|C'EST DANS MA BOUCHE !|pluie:merde
arbre|Le porter dans ses bras|Il est perché. Comme un con et comme un chat.|APPELEZ LES POMPIERS ! …Non, PAS EUX !|vvole
arbre|Respirer très fort|Un arbre, ça fait ça en silence, d'habitude.|Il a une HALEINE !|rot+gonfle
flamant|Changer de patte|Il est en plastique. Il a changé de patte.|LES DEUX ! IL A LEVÉ LES DEUX !|levite+yeux
flamant|Le juger|Un regard. Rose. Accablant.|QUOI ? QU'EST-CE QU'IL A, MON SHORT ?|yeux+insulte
flamant|Lui piquer l'entrejambe|Bec dur, cible molle.|POURQUOI TOUJOURS LÀ ?!|fonce+vchoc
flamant|Appeler la bande|Ils sont venus. Ils sont tous là. Ils sont roses.|C'EST UNE SECTE !|clones
flamant|Faire le poirier|La tête dans la pelouse. Le cul au vent.|C'est une position politique ?|penche+pet
flamant|Danser le cabaret|Une plume, deux plumes, trois regrets.|C'est… c'est magnifique, en fait.|danse+musique
arrosoir|L'arroser quand il est sec|Ça lui apprendra à sécher.|J'AVAIS UN BRUSHING !|jet:eau
arrosoir|Pleurer|Personne ne l'aime. Il a une anse, pourtant.|Chuuut. Viens là, gros bidon.|jet:eau+coeurs
arrosoir|Se tromper de liquide|C'était pas de l'eau. C'était à Bernard.|C'EST MON PIPI D'HIER !|jet:pisse
arrosoir|Le faire pousser|Il prend dix centimètres. Tout dans la tête.|Je sens mes racines !|vtete
arrosoir|Jouer de la trompe|Il se prend pour un éléphant. On n'ose rien dire.|Y a un ÉLÉPHANT dans les géraniums !|hurle+gonfle
arrosoir|Lui tomber sur le pied|Dix litres. Un orteil. Un choix.|L'ONGLE ! L'ONGLE EST PARTI !|vchoc+bruit
niche|Aboyer|Il n'a jamais eu de chien.|QUI EST LÀ-DEDANS ?!|hurle+tremble
niche|Le mordre au mollet|La niche. Pas le chien. La NICHE.|LA CABANE M'A MORDU !|fonce+vchoc
niche|Le loger|Il y rentre à moitié. La mauvaise moitié.|C'est plus grand que mon studio !|vaspire
niche|Lever la patte|Une niche n'a pas de patte. Elle a improvisé.|ELLE A PISSÉ SUR MES TONGS !|jet:pisse+penche
niche|Grogner la nuit|Il est quinze heures. Elle prend de l'avance.|Bon chien ! Bonne… bonne cabane ?|noir+hurle
niche|Rapporter la baballe|C'est un crâne. En plastique. Sûrement.|LÂCHE ! LÂCHE ÇA !|crache:boulon+saut`;

window.DIALOGUES2=window.DIALOGUES2.trim()+`
malle: J'ai trouvé ses lettres d'amour.| carton? À qui ? >> À un oscilloscope. / Brûle-les. >> C'est elles qui brûlent, chéri. / Lis-en une. >> « Chère sonde numéro 2 »…
mannequin: J'ai pas de tête et pourtant je m'emmerde.| cheval? C'est mieux, sans tête. >> Dit l'autre, avec sa gueule de cagette. / Moi j'ai une tête, elle sert à rien. >> Ça se voit. / Je te prête la mienne. >> Elle sent le vernis et la défaite.
cheval: Ça fait trente ans qu'on m'a pas monté.| gramophone? Moi non plus. >> …On va arrêter là. / Tu grinces, c'est pour ça. >> C'est mon CARACTÈRE. / Je te remonte, si tu veux. >> T'as une manivelle, gros pervers.
toile: J'ai douze mouches et zéro ami.| malle? Fallait pas manger les amis. >> Ils étaient croustillants. / T'as qu'à tisser un profil. >> « Huit pattes, aime l'attente ». / Moi je suis ton amie. >> Colle-toi, alors.
gramophone: Tu veux du Brel ou du Brel ?| mannequin? Du silence. >> J'ai pas, en 78 tours. / Du disco. >> SORTEZ-LE. SORTEZ LE MANNEQUIN. / T'as pas un truc de cul ? >> J'ai « Le petit bonhomme en mousse ».
carton: Sur moi, il y a écrit « divers ».| toile? Et dedans ? >> Du pire. / C'est ton nom ? >> C'est mon diagnostic. / T'es fragile ? >> Seulement en haut. Et en bas. Et au milieu, merde.
chaudiere: Ils parlent de me remplacer par une pompe à chaleur.| tonneau? Tu vas faire quoi ? >> Exploser. Avec élégance. / C'est écologique. >> VA CHIER, TONNEAU. / Tu vas nous manquer. >> On est en décembre. Vous allez surtout avoir froid au cul.
tonneau: Je suis plein.| casier? De quoi ? >> De doutes. Et de cahors. / Moi aussi, tous les soirs. >> Toi, t'es un meuble à problèmes. / Vide-toi sur le con. >> J'attends qu'il lève la tête.
congelo: J'ai quelqu'un au fond.| rat? QUI ?! >> Un bar. Un bar entier. Calme-toi. / Vivant ? >> Il a des opinions. / Encore ? >> C'est un hobby.
escabeau: J'ai vu sous sa robe de chambre.| chaudiere? Et alors ? >> J'ai rendu ma dernière marche. / Pauvre petit. >> C'était comme une porte qu'on peut plus fermer. / Raconte. >> Non. J'ai promis à mon psy.
rat: Je suis mort en 1974 et c'était mieux.| casier? Mieux comment ? >> Y avait Giscard et du vrai fromage. / T'étais déjà moche ? >> J'étais MAGNIFIQUE, connard. / Tu t'en souviens ? >> D'un piège. Et d'un comté.
casier: Il m'a mis du vin en brique.| congelo? Oh non. >> Avec une PAILLE. / Appelle la police. >> Ils ont ri. Et ils en ont bu. / C'est du recyclage. >> C'est une déclaration de guerre.
lavelinge: J'ai mangé une chaussette et je regrette rien.| panier? Laquelle ? >> La gauche. Toujours la gauche. / C'était ma cousine ! >> Elle avait un goût de cousine. / T'en veux une autre ? >> Glisse-la discrètement, gros coquin.
planche: Personne ne sait m'ouvrir.| repasse? Moi, je sais. >> Toi, tu brûles tout ce que tu touches. / Comme une huître. >> En plus sexy. / Force un peu. >> Le dernier qui a forcé s'appelle Trois-Doigts.
repasse: Il se demande si je suis éteint.| etendoir? Et t'es éteint ? >> Laisse-le partir en vacances d'abord. / T'es un monstre. >> Je suis un fer. C'est pareil avec un fil. / Dis-lui. >> JAMAIS. C'est tout ce que j'ai.
etendoir: Je porte ses slips depuis neuf ans.| balai? Je compatis. >> Y en a un qui me PARLE. / Ça sèche, au moins ? >> Pas celui-là. Celui-là ne sèche jamais. / Laisse-toi tomber. >> Tous les mardis, mon pote.
panier: J'ai créé la vie.| lavelinge? Encore ?! >> Elle a dit « papa ». / Montre. >> Elle est timide. Elle est verte. / Balance tout, 90 degrés. >> C'EST UN GÉNOCIDE.
balai: On m'a encore pris pour un micro.| planche? Il a chanté quoi ? >> Tout Céline. TOUT. / T'as aimé ? >> Il m'a léché. C'était pas nécessaire. / Fallait le taper. >> J'ai tapé. Il a cru que c'était le rythme.
barbecue: Qui a mis de l'essence ?| arbre? C'est Bernard. >> Je l'ai reconnu à ses sourcils. Enfin, à leur absence. / C'est moi, j'avais froid. >> T'es en BOIS, abruti. / Personne. >> Personne a fait une flamme de quatre mètres, alors.
piscine: Il a pissé dedans.| flamant? Je sais. J'étais là. >> Et t'as rien DIT ? / Combien ? >> J'ai pris deux degrés. / C'est naturel. >> C'est FLUORESCENT.
flamant: Je suis le seul classe, ici.| niche? T'es en plastique. >> Du plastique DE FLORIDE. / T'as une patte cassée. >> C'est une POSE, inculte. / T'as de la merde de pigeon sur la tête. >> C'est un chapeau.
arbre: Un chien m'a pissé dessus. Encore.| arrosoir? Moi aussi, je le fais tous les jours. >> …Je croyais que c'était de l'amour. / Ça hydrate. >> Ça humilie. / Rends-lui. >> J'attends l'automne. J'ai un marron à son nom.
arrosoir: Je crois que j'ai un trou.| piscine? Moi aussi, viens. >> On va fuir ensemble. / C'est ton pommeau, crétin. >> …Depuis tout ce temps ? / On en a tous un. >> Merci, docteur Freud.
niche: Je cherche un chien. Sérieux s'abstenir.| barbecue? J'ai une saucisse, ça marche ? >> Elle aboie ? / Y a Bernard. >> Il est propre ? …Bon, tant pis. / T'as essayé un chat ? >> On a des principes, bordel.`;

/* ================= Les pièces en 3D ================= */
window.PIECES2=({THREE,M,mesh,box,cyl,sph,mou,ob,deco,cible,X9,H,NEUF,PI,bois,clair,laiton,inox,email,chrome,noirM,roseM})=>{
const tore=(r,e,a=PI*2)=>new THREE.TorusGeometry(r,e,10,26,a),cone=(r,h,n=20)=>new THREE.ConeGeometry(r,h,n),caps=(r,h)=>new THREE.CapsuleGeometry(r,h,4,12),rouge=M('#c8342a',.4),jaune=M('#f2c230',.5),osier=M('#c79a5b',.95),vert=M('#4c9a45',.9),bleu=M('#2f63b8',.5),toile=M('#efe6d2',.95);
let p;
/* grenier */
p=deco('grenier');for(const x of[-1.5,0,1.5])p(box(.13,2.75,.13),bois,x,1.36,-2.3);p(box(4.7,.13,.13),bois,0,2.2,-2.24);for(const z of[-1.3,.6])p(box(.13,2.75,.13),bois,-2.3,1.36,z);p(cyl(.33,.33,.03,30),bois,.75,1.62,-2.37,X9);p(cyl(.27,.27,.04,30),new THREE.MeshBasicMaterial({color:'#bfe3f2'}),.75,1.62,-2.365,X9);p(box(.56,.03,.05),bois,.75,1.62,-2.34);p(box(.03,.56,.05),bois,.75,1.62,-2.34);for(const [x,y] of[[1.95,.2],[2.05,.55]])p(box(.5,.34,.4),M(y>.4?'#5b7fc0':'#7a3a24',.8),x,y,-2.05);
p=ob('grenier','malle',-1.55,0,-1.9,.15,'La malle',.95);p(box(.95,.42,.52),M('#5a3420',.6),0,.22,0);p(cyl(.26,.26,.95,24),M('#6b3f26',.6),0,.43,0,[0,0,PI/2]).scale.set(.75,1,1);for(const a of[-.35,.35]){p(box(.05,.44,.54),laiton,a,.22,0);p(cyl(.265,.265,.05,24),laiton,a,.43,0,[0,0,PI/2]).scale.set(.77,1,1.01)}p(box(.12,.13,.03),laiton,0,.4,.27);
p=ob('grenier','mannequin',1.75,0,-1.15,-.5,'Le mannequin de couture',1.75,{r:.26});p(cyl(.2,.24,.04),bois,0,.02,0);p(cyl(.022,.022,.75,10),bois,0,.4,0);p(caps(.17,.18),toile,0,.92,0).scale.set(1.05,1,.8);p(caps(.17,.16),toile,0,1.22,0).scale.set(1.15,1,.8);p(cyl(.055,.075,.13),toile,0,1.49,0);p(sph(.05),bois,0,1.58,0);p(tore(.185,.012),jaune,0,1.05,0,X9).scale.y=.8;cible(NEUF.mannequin.g,.55,1.6,.5,.85);
p=ob('grenier','cheval',-.35,0,.95,.7,'Le cheval à bascule',1.25,{r:.34});for(const s of[-1,1]){p(tore(.62,.025,1.5),rouge,s*.15,.63,0,[0,PI/2,-PI/2-.75]);for(const z of[-.24,.24])p(cyl(.03,.035,.36,10),clair,s*.12,.28,z)}p(caps(.15,.38),clair,0,.55,0,X9);p(caps(.085,.22),clair,0,.8,.3,[.55,0,0]);p(caps(.075,.15),clair,0,.97,.46,[1.25,0,0]);for(const s of[-1,1]){p(cone(.028,.09),clair,s*.05,1.08,.36);p(sph(.016,10),noirM,s*.072,.99,.46)}p(box(.03,.3,.12),M('#3a2015',.95),0,.9,.23,[.55,0,0]);p(mou(.28,.05,.3,.02),rouge,0,.71,-.02);p(cyl(.05,.015,.34,10),M('#3a2015',.95),0,.5,-.38,[-.5,0,0]);p(cyl(.014,.014,.3,8),bois,0,.9,.37,[0,0,PI/2]);cible(NEUF.cheval.g,.55,1.1,1,.55);
p=ob('grenier','gramophone',-.2,.0,-1.95,.1,'Le gramophone',1.55);p(box(.5,.55,.42),bois,0,.28,0);p(box(.44,.18,.36),clair,0,.64,0);p(cyl(.16,.16,.02,30),noirM,0,.745,.02);p(cyl(.05,.05,.024,20),rouge,0,.747,.02);p(cyl(.012,.012,.18,8),laiton,.26,.63,0,[0,0,PI/2]);p(cyl(.012,.012,.1,8),laiton,.35,.58,0);p(cyl(.028,.028,.3,12),laiton,.02,.87,-.16,[.3,0,0]);p(new THREE.CylinderGeometry(.3,.03,.44,28,1,true),M('#d9a63c',.3,{metalness:.5,side:2}),0,1.14,.06,[1.05,0,0]);
p=ob('grenier','toile',-2.2,2.12,-2.2,PI/4,'La toile d\'araignée',.35);const fil=M('#f4f1ea',.6,{transparent:true,opacity:.85});for(let i=0;i<7;i++){const a=-PI*.98+i*PI/6.2;p(cyl(.005,.005,.85,5),fil,Math.cos(a)*.38,Math.sin(a)*.38,.1,[0,0,a-PI/2])}for(const r of[.2,.36,.52,.68])p(tore(r,.0045,PI),fil,0,0,.1,[0,0,PI]);p(sph(.065),noirM,.12,-.36,.14);p(sph(.04),noirM,.12,-.27,.15);for(let i=0;i<8;i++){const s=i%2?1:-1;p(cyl(.006,.006,.17,5),noirM,.12+s*.1,-.34+(i>>1)*.035-.03,.16,[0,0,s*(1.1+(i>>1)*.22)])}for(const s of[-1,1])p(sph(.011,8),rouge,.12+s*.018,-.255,.185);cible(NEUF.toile.g,1.1,.9,.2,-.4);
p=ob('grenier','carton',1.0,0,-1.75,-.2,'Le carton « divers »',.85,{r:.3});p(box(.6,.44,.48),M('#b98a55',.9),0,.22,0);p(box(.12,.45,.485),M('#d9b27c',.7),0,.22,0);for(const s of[-1,1])p(box(.28,.015,.48),M('#c79a62',.9),s*.4,.5,0,[0,0,s*.6]);for(let i=0;i<4;i++)p(tore(.07,.012),[rouge,noirM,bleu,jaune][i],-.18+i*.12,.47,(i%2)*.12-.05,[.4*i,.6,0]);cible(NEUF.carton.g,.75,.6,.6,.3);
/* cave */
p=deco('cave');for(const y of[2.3,2.48])p(cyl(.045,.045,4.7,14),M('#b8763f',.35,{metalness:.4}),0,y,-2.25,[0,0,PI/2]);p(cyl(.045,.045,2.3,14),M('#b8763f',.35,{metalness:.4}),-2.0,1.2,-2.25);p(box(1.1,.05,.35),bois,.62,1.55,-2.2);for(let i=0;i<5;i++){p(cyl(.07,.07,.19,16),M(['#c8342a','#e0a33a','#7a4a8a','#6b8f3a','#d9772f'][i],.3),.2+i*.21,1.67,-2.2);p(cyl(.073,.073,.03,16),email,.2+i*.21,1.77,-2.2)}
p=ob('cave','chaudiere',-1.55,0,-1.95,.1,'La chaudière',1.85);p(cyl(.36,.36,1.35,28),M('#8f3a2a',.45),0,.75,0);p(new THREE.SphereGeometry(.36,28,12,0,PI*2,0,PI/2),M('#8f3a2a',.45),0,1.42,0).scale.y=.5;p(cyl(.09,.09,.75,16),noirM,0,1.9,0);p(mou(.34,.28,.06,.05),noirM,0,.5,.35);p(box(.22,.12,.02),new THREE.MeshBasicMaterial({color:'#ff9a2a'}),0,.5,.385);for(const s of[-1,1])p(cyl(.07,.07,.03,20),email,s*.12,1.05,.34,X9);for(const y of[.15,.8,1.3])p(tore(.365,.016),noirM,0,y,0,X9);
p=ob('cave','tonneau',1.7,0,-1.0,-.4,'Le tonneau',1.2,{r:.33});p(cyl(.24,.29,.42,24),clair,0,.68,0);p(cyl(.29,.24,.46,24),clair,0,.24,0);for(const [y,r] of[[.08,.256],[.33,.288],[.56,.29],[.82,.25]])p(tore(r,.014),noirM,0,y,0,X9);p(cyl(.225,.225,.02,24),bois,0,.89,0);p(cyl(.02,.02,.12,10),laiton,0,.3,.31,X9);p(cyl(.012,.012,.08,8),laiton,0,.35,.35);cible(NEUF.tonneau.g,.65,.95,.65,.48);
p=ob('cave','casier',.62,0,-2.1,0,'Le casier à vin',1.4);p(box(1.1,1.15,.4),bois,0,.6,0);for(let y=0;y<3;y++)for(let x=0;x<4;x++){p(cyl(.1,.1,.03,18),M('#2a140c',.8),-.4+x*.265,.25+y*.34,.195,X9);p(cyl(.045,.045,.16,14),M(['#1f4a2a','#3a1420','#1f4a2a','#4a5a1f'][(x+y)%4],.2),-.4+x*.265,.23+y*.34,.24,X9);p(cyl(.022,.022,.1,10),rouge,-.4+x*.265,.23+y*.34,.35,X9)}
p=ob('cave','congelo',-1.95,0,-.55,PI/2,'Le congélateur',1.2);p(mou(.95,.78,.58,.04),email,0,.42,0);p(mou(.98,.09,.61,.03),M('#dfe6ea',.3),0,.85,0);p(box(.22,.03,.04),chrome,0,.82,.32);p(sph(.018),new THREE.MeshBasicMaterial({color:'#57e08a'}),.36,.68,.3);for(let i=0;i<7;i++)p(cone(.018,.09+i%3*.04,8),M('#dff3fb',.1),-.38+i*.12,.76,.31,[PI,0,0]);
p=ob('cave','escabeau',-.4,0,1.35,.5,'L\'escabeau',1.4,{r:.3});for(const s of[-1,1]){p(box(.05,1.15,.06),clair,s*.21,.56,.14,[-.24,0,0]);p(box(.04,1.12,.05),clair,s*.21,.55,-.16,[.26,0,0])}for(let i=0;i<4;i++)p(box(.42,.03,.13),rouge,0,.22+i*.25,.225-i*.06);p(box(.46,.04,.24),bois,0,1.13,0);cible(NEUF.escabeau.g,.6,1.15,.65,.58);
p=ob('cave','rat',1.25,0,.85,.4,'Le rat empaillé',.75,{r:.22});const poil=M('#7a6f66',.95);p(cyl(.2,.22,.06,28),bois,0,.03,0);p(caps(.09,.12),poil,0,.2,-.02,[.35,0,0]);p(sph(.075),poil,0,.36,.06).scale.set(.9,.85,1.25);p(sph(.018,10),roseM,0,.355,.155);for(const s of[-1,1]){p(sph(.038),roseM,s*.055,.43,.03).scale.z=.4;p(sph(.013,10),rouge,s*.036,.385,.125);p(cyl(.013,.013,.1,8),poil,s*.065,.24,.08,[1.1,0,s*.3])}p(tore(.13,.011,PI*1.2),roseM,.1,.09,-.1,[X9[0],0,.6]);cible(NEUF.rat.g,.45,.55,.45,.28);
/* buanderie */
p=deco('buanderie');p(box(1.5,.05,.35),clair,.75,1.7,-2.2);for(let i=0;i<4;i++){p(cyl(.075,.085,.26,18),[bleu,rouge,jaune,roseM][i],.3+i*.28,1.86,-2.2);p(cyl(.04,.04,.06,14),email,.3+i*.28,2.02,-2.2)}p(cyl(.5,.5,.02,30),M('#8fc3c6',1),.1,.012,.35).scale.x=1.4;
p=ob('buanderie','lavelinge',-1.45,0,-2.0,0,'La machine à laver',1.35);p(mou(.78,.95,.66,.04),email,0,.49,0);p(tore(.23,.035),chrome,0,.46,.33);p(cyl(.21,.21,.03,30),M('#5fa8c4',.1,{transparent:true,opacity:.85}),0,.46,.33,X9);p(sph(.1),rouge,.05,.4,.3).scale.z=.5;p(sph(.08),jaune,-.08,.43,.3).scale.z=.5;p(box(.7,.13,.02),M('#dfe6ea',.4),0,.86,.335);p(cyl(.045,.045,.04,18),noirM,.2,.86,.35,X9);p(box(.2,.07,.01),M('#c8d0d6',.4),-.2,.86,.348);
p=ob('buanderie','repasse',.62,.96,-1.62,.6,'Le fer à repasser',.5,{r:.16});p(mou(.17,.03,.32,.012),chrome,0,.02,0);p(cone(.085,.14),chrome,0,.02,.2,X9).scale.z=.22;p(mou(.15,.1,.26,.04),bleu,0,.09,-.01);p(tore(.085,.018,PI),noirM,0,.13,-.01,[0,PI/2,0]);p(sph(.014,8),rouge,.05,.15,.09);
p=ob('buanderie','planche',.4,0,-1.62,0,'La planche à repasser',1.25);p(mou(1.25,.36,.05,.02),M('#5b7fc0',.95),0,.92,0,X9);p(cyl(.18,.18,.05,28),M('#5b7fc0',.95),.6,.92,0);for(const s of[-1,1])p(box(.035,1.2,.035),chrome,0,.45,s*.07,[0,0,s*.72]);for(const s of[-1,1])p(box(.04,.03,.36),noirM,s*.4,.02,0);for(let i=0;i<6;i++)p(cyl(.022,.022,.004,10),jaune,-.45+i*.18,.948,(i%2)*.16-.08);
p=ob('buanderie','etendoir',-1.85,0,.1,PI/2,'L\'étendoir',1.35);for(const s of[-1,1]){p(box(.025,1.1,.025),inox,s*.45,.5,.0,[.5*s,0,0]);p(box(.025,1.1,.025),inox,-s*.45,.5,.0,[.5*s,0,0])}for(let i=0;i<6;i++)p(cyl(.007,.007,.95,6),inox,0,.97,-.28+i*.112,[0,0,PI/2]);for(const [x,z,c,h] of[[-.28,-.28,'#c8342a',.42],[.02,-.17,'#f3f1ea',.36],[.27,-.05,'#5b7fc0',.45],[-.2,.16,'#f2c230',.3],[.16,.28,'#e79ab0',.38]])p(mou(.22,h,.02,.02),M(c,.95),x,.97-h/2,z);
p=ob('buanderie','panier',1.65,0,-.95,.2,'Le panier à linge',.95,{r:.28});p(cyl(.27,.22,.44,24),osier,0,.22,0);for(const y of[.08,.22,.36])p(tore(.235+y*.1,.014),clair,0,y,0,X9);p(tore(.275,.022),clair,0,.44,0,X9);for(const [x,y,z,c] of[[-.08,.47,.05,'#c8342a'],[.1,.48,-.05,'#5b7fc0'],[0,.53,.03,'#f3f1ea'],[.09,.46,.11,'#4d938b']])p(sph(.13),M(c,.95),x,y,z).scale.set(1,.6,1);cible(NEUF.panier.g,.6,.7,.6,.34);
p=ob('buanderie','balai',1.15,0,.95,.3,'Le balai',1.55,{r:.2});p(cyl(.016,.016,1.15,10),clair,0,.8,0);p(box(.38,.06,.1),bois,0,.22,0);for(let i=0;i<9;i++)p(cone(.028,.2,8),M('#e3c04a',.95),-.16+i*.04,.1,0);p(sph(.022),rouge,0,1.38,0);cible(NEUF.balai.g,.5,1.4,.35,.7);
/* jardin */
p=deco('jardin');for(let i=0;i<11;i++){p(box(.17,.85,.035),email,-2.15+i*.43,.42,-2.3);p(cone(.12,.12,4),email,-2.15+i*.43,.9,-2.3,[0,PI/4,0]).scale.z=.35}p(box(4.6,.07,.03),email,0,.55,-2.32);for(let i=0;i<9;i++){const x=-2.2+(i*.71)%1.2*(i%2?1:.3),z=.2+(i*.53)%2;p(cyl(.007,.007,.14,6),vert,x+3.4*(i%3===0),.07,z);p(sph(.035,10),[rouge,jaune,roseM][i%3],x+3.4*(i%3===0),.16,z)}for(let i=0;i<5;i++)p(cyl(.2,.22,.03,14),M('#b8b2a6',.95),-1.75+i*.5,.012,1.35-(i%2)*.12);p(sph(.3),new THREE.MeshBasicMaterial({color:'#ffd95a'}),1.75,2.35,-2.2);
p=ob('jardin','barbecue',-1.5,0,-1.7,.3,'Le barbecue',1.35);for(let i=0;i<3;i++){const a=i*2.094;p(cyl(.018,.018,.72,8),noirM,Math.sin(a)*.18,.34,Math.cos(a)*.18,[-Math.cos(a)*.18,0,Math.sin(a)*.18])}p(new THREE.SphereGeometry(.31,28,14,0,PI*2,PI/2,PI/2),rouge,0,.86,0).scale.y=.8;p(cyl(.3,.3,.02,28),noirM,0,.86,0);p(cyl(.24,.24,.025,20),new THREE.MeshBasicMaterial({color:'#ff6a1a'}),0,.862,0);for(let i=0;i<7;i++)p(cyl(.006,.006,.56,6),inox,-.24+i*.08,.9,0,X9).scale.y=Math.sqrt(1-((i-3)/3.8)**2);for(let i=0;i<3;i++)p(caps(.028,.17),M('#8a3a1e',.5),-.1+i*.1,.935,.03,[PI/2,0,.3]);p(tore(.06,.012,PI),bois,0,.8,.31,[0,0,PI]);
p=ob('jardin','piscine',.55,0,.75,0,'La piscine gonflable',.75);for(const [y,m] of[[.07,bleu],[.2,jaune],[.33,roseM]])p(tore(.66,.085),m,0,y,0,X9);p(cyl(.66,.66,.02,36),M('#6ec6e6',.05,{transparent:true,opacity:.9}),0,.29,0);p(sph(.09),jaune,.2,.35,.15).scale.set(1,.8,1.3);p(sph(.055),jaune,.2,.45,.24);p(sph(.02,8),rouge,.2,.44,.3);
p=ob('jardin','arbre',1.35,0,-1.8,0,'L\'arbre',2.3);p(cyl(.1,.17,1.3,14),M('#6b4a30',.95),0,.65,0);p(cyl(.04,.06,.5,10),M('#6b4a30',.95),.17,1.2,.05,[0,0,-.7]);for(const [x,y,z,r] of[[0,1.75,0,.46],[-.32,1.5,.1,.33],[.34,1.52,.08,.35],[.05,1.5,.28,.33],[0,2.08,0,.3]])p(sph(r,18),vert,x,y,z);for(const [x,y,z] of[[-.35,1.4,.4],[.25,1.6,.42],[.05,1.9,.4],[.5,1.45,.33],[-.12,1.55,.58]])p(sph(.05,12),rouge,x,y,z);
p=ob('jardin','flamant',-1.0,0,.35,.6,'Le flamant rose',1.35,{r:.24});const ro=M('#f07aa0',.45);p(cyl(.011,.011,.62,8),noirM,-.04,.31,0);p(cyl(.011,.011,.34,8),noirM,.05,.5,-.06,[1.1,0,0]);p(sph(.17),ro,0,.74,-.03).scale.set(.8,.8,1.3);p(cone(.1,.24),ro,0,.76,-.29,[-1.7,0,0]);p(cyl(.032,.045,.42,12),ro,0,.98,.17,[.25,0,0]);p(tore(.07,.03,PI),ro,0,1.18,.28,[0,PI/2,0]);p(sph(.06),ro,0,1.17,.36);p(cone(.028,.13),noirM,0,1.11,.42,[2.6,0,0]);for(const s of[-1,1])p(sph(.012,8),noirM,s*.045,1.19,.39);cible(NEUF.flamant.g,.45,1.25,.75,.62);
p=ob('jardin','arrosoir',1.75,0,.0,-.7,'L\'arrosoir',.8,{r:.24});p(cyl(.16,.18,.32,24),M('#4d938b',.35),0,.16,0);p(cyl(.022,.032,.4,10),M('#4d938b',.35),0,.28,.28,[.85,0,0]);p(cyl(.075,.03,.07,18),laiton,0,.43,.44,[.85,0,0]);p(tore(.14,.016,PI),laiton,0,.32,0,[0,PI/2,0]);p(tore(.11,.016,PI),laiton,0,.19,-.17,[0,PI/2,PI/2+.0]);cible(NEUF.arrosoir.g,.45,.6,.75,.3);
p=ob('jardin','niche',-2.0,0,-.55,PI/2,'La niche',1.15);p(box(.72,.55,.62),clair,0,.28,0);p(cyl(.17,.17,.02,24),noirM,0,.27,.31,X9);p(box(.34,.26,.02),noirM,0,.13,.312);for(const s of[-1,1])p(box(.52,.045,.74),rouge,s*.2,.7,0,[0,0,-s*.68]);p(cyl(.36,.36,.6,3),clair,0,.6,0,[PI/2,PI,0]).scale.z=.55;p(box(.34,.09,.02),email,0,.56,.33);
};
window.MURS2={grenier:['#8a5a34','#7a4c2a','#5e3820'],cave:['#5a564f','#6e6960','#7d776c'],buanderie:['#e6f0ea','#4d938b','#c9ddd2'],jardin:['#8fd0ee','#5da04f','#4b8a42']};
window.LIBRE2={grenier:['malle','mannequin','cheval','gramophone','carton','toile','errer'],cave:['chaudiere','tonneau','casier','congelo','escabeau','rat','errer'],buanderie:['lavelinge','planche','repasse','etendoir','panier','balai','errer'],jardin:['barbecue','piscine','arbre','flamant','arrosoir','niche','errer']};
window.RIEN2={malle:['J\'avais oublié que j\'avais oublié ça.'],mannequin:['Madame. …Monsieur ? …Pardon.'],cheval:['Tornado. T\'as pas changé, sale bête.'],gramophone:['Du vrai son. Du son qui gratte.'],carton:['« Divers ». C\'est là-dedans qu\'est ma vie.'],toile:['Demain, je nettoie. Ou je déménage.'],chaudiere:['Elle fait un bruit. C\'est quoi, ce bruit ?'],tonneau:['Juste une petite goutte. Pour vérifier.'],casier:['2009. Je le garde. Pour qui ? Pour RIEN.'],congelo:['Y a quoi, au fond ? Non. Non, je veux pas savoir.'],escabeau:['Je monte deux marches. Pas plus. Je me connais.'],rat:['Il a bougé. Non. Il est mort. Il a bougé.'],lavelinge:['Blanc avec couleurs. On vit qu\'une fois.'],planche:['Ça s\'ouvre comment, cette merde ?'],repasse:['Je l\'ai éteint. Je l\'ai éteint ? JE L\'AI ÉTEINT.'],etendoir:['Quatorze chaussettes. Aucune paire. Comment ?'],panier:['Oh putain. Il a REPOUSSÉ.'],balai:['C\'est propre. Vu d\'ici, sans lunettes, c\'est propre.'],barbecue:['Un barbecue, c\'est trois heures pour une saucisse.'],piscine:['Elle est bonne ? Pourquoi elle est JAUNE ?'],arbre:['Une pomme. Dedans, y a quelqu\'un.'],flamant:['Bonne tenue. Port altier. Je l\'envie.'],arrosoir:['J\'arrose, ça crève. J\'arrose pas, ça crève.'],niche:['Il est où, le chien ? J\'ai eu un chien ?']};
window.ALLER2={malle:[-1.4,-1.2],mannequin:'mannequin',cheval:'cheval',gramophone:[-.2,-1.25],carton:'carton',toile:[-1.6,-1.5],chaudiere:[-1.4,-1.2],tonneau:'tonneau',casier:[.6,-1.45],congelo:[-1.25,-.55],escabeau:'escabeau',rat:'rat',lavelinge:[-1.4,-1.25],planche:[.4,-1.05],repasse:[.7,-1.05],etendoir:[-1.1,.1],panier:'panier',balai:'balai',barbecue:[-1.2,-1.0],piscine:[-.45,.9],arbre:[1.1,-1.15],flamant:'flamant',arrosoir:'arrosoir',niche:[-1.3,-.55]};
