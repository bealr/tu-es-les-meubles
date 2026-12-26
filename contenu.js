/* Tout le texte du jeu qui peut grandir : cas d'intervention et dialogues.

CAS       # id | position (sol, debout ou assis) | cause | titre | annonce des pompiers
          ? question
          + bon geste => explication
          - erreur => explication
          ! n'importe quoi => explication
          À la fin d'une explication : ~cri de la victime~   et   >pdc >ac >hemo pour une complication.
          {n} = prénom, {il} {Il} {le} {Le} s'accordent.

DIALOGUES une ligne par dialogue, répliques séparées par |
          tapis: réplique imposée
          lampe? réponse A / réponse B >> réaction du précédent / réponse C
          l = l'habitant, p0 p1 p2 = les pompiers (seulement dans APARTES) */

window.CAS=`
# nez | debout | meuble | Pif contre mobilier | Pompiers ! On nous parle d'un nez qui fuit, putain.
? Ça pisse le sang par le nez après un petit choc.
+ Assis, tête penchée en avant => Comme ça, le sang sort au lieu d'être avalé.
- Tête en arrière, comme mamie disait => Mamie se plantait : le sang part dans la gorge.
! Deux bouchons d'oreille et basta => Il n'entend plus rien par le nez. Bravo. ~Je rebire blus !~
? Et ensuite ?
+ Se moucher fort, puis pincer le nez 10 minutes => 10 vraies minutes, en respirant par la bouche et sans causer.
- Relâcher toutes les 30 secondes pour voir => Et ça repart, bordel. On tient 10 minutes sans tricher.
! Un point de soudure de chaque côté => Étanche. Moche, mais étanche. ~MON NEZ, BANDE DE TARÉS !~
? Dix minutes plus tard, ça coule toujours.
+ Avis médical => Un nez qui ne s'arrête pas, ça mérite un médecin.
- Recommencer jusqu'à demain => Non. Au bout de 10 minutes sans résultat, on demande un avis.
! Mettre un seau et retourner bosser => Le seau est à moitié plein. Reste optimiste.

# epaule | debout | tapis | Épaule en vacances | Pompiers ! Il paraît qu'une épaule s'est barrée.
? L'épaule n'est plus du tout où elle devrait. {Il} est debout et {il} gueule.
+ {Le} faire asseoir, bras contre la poitrine => Membre supérieur : on s'assoit et on soutient le bras comme ça fait le moins mal.
- {Le} faire marcher en balançant le bras => Le bras balance très bien. Tout seul. ~PUTAIN DE BORDEL !~
! Remettre ça d'un bon coup sec => Clac. Mauvais clac. On ne remet jamais une articulation soi-même. ~AAAAH, CONNARD !~ >pdc
? {Il} porte une bague et une montre.
+ Les enlever maintenant => Ça va gonfler, et après c'est la pince coupante.
- Les laisser, c'est un cadeau => Le cadeau est maintenant incrusté dans le doigt.
! Les estimer => Du toc. Tout est du toc, ici. ~C'EST DU PLAQUÉ OR !~
? Comment on bloque tout ce merdier ?
+ Une écharpe, sans changer la position => On immobilise dans la position trouvée, sans forcer.
- Étirer le bras puis bander => Surtout pas : on respecte la déformation.
! Une rallonge électrique et un nœud marin => Très solide. {Il} est maintenant amarré au radiateur.
? Pour finir ?
+ Du froid dans un linge, avis médical => Moins de douleur, moins de gonflement, et une radio.
- Un bisou magique => Aucune étude sérieuse sur le bisou magique. Avis médical.
! Lui demander d'applaudir => Une main a applaudi. C'était très beau. ~JE VOUS EMMERDE !~

# poignet | sol | tapis | Poignet en équerre | Pompiers ! On nous a dit « ça fait un angle ».
? Le poignet fait un angle que la nature n'avait pas prévu.
+ Bras contre la poitrine, on n'y touche pas => {Il} soutient, on limite les mouvements.
- Tirer un peu pour l'aligner => Un os, c'est pas un câble. On respecte la déformation. ~STOP STOP STOP !~
! Lui serrer la main pour se présenter => Enchanté. Lui, moins. ~MAIS QUEL CON !~
? L'os a percé la peau, ça saigne à peine.
+ Pansement stérile sec, puis attelle => On couvre la plaie avant d'immobiliser.
- Repousser l'os dedans => Jamais, bordel. On ne touche pas à ce qui dépasse. ~OÙ TU METS TES DOIGTS ?!~ >hemo
! Accrocher une guirlande => L'ambiance y est. Le bon sens, non.
? L'attelle, elle bloque quoi ?
+ La lésion et les articulations autour => Au-dessus et en dessous. Sinon, ça bouge.
- Juste le petit bout qui fait mal => Tout remue à côté. Autant mettre un post-it.
! La porte du frigo => Le frigo ne s'ouvre plus. Le poignet, si.

# dos | sol | tapis | Dos contre parquet | Pompiers ! On cherche une colonne vertébrale.
? Grosse chute, {il} a mal au dos et des fourmis dans les jambes.
+ « Ne bougez plus », et on tient la tête => Colonne suspecte : on stabilise tout de suite, à la main.
- L'asseoir contre le mur => Non ! On ne plie pas quelqu'un qui a peut-être le dos cassé. ~Je sens plus mes pieds…~
! Lui marcher dessus, ça remet les vertèbres => Un pompier n'est pas un ostéopathe. ~C'EST UN MASSAGE ÇA ?!~ >pdc
? Pendant qu'on tient la tête, on fait quoi ?
+ Le bilan, en cherchant une urgence vitale => Le dos ne doit jamais retarder une urgence vitale.
- On commente la déco => Elle est dégueulasse, la déco. Mais on fait d'abord le bilan.
! On lâche pour faire un selfie => Le cou a bougé. Le selfie est flou, en plus.
? Le médecin veut une immobilisation complète.
+ Matelas à dépression, tête et corps ensemble => Tout d'un bloc, sans rien tordre.
- Collier cervical tout seul, et debout => Le collier seul ne suffit pas, et surtout pas debout.
! Rouleau de scotch, du menton aux chevilles => Une momie. Une momie très en colère. ~Mmmmhfff !~

# bassin | sol | tapis | Bassin en travaux | Pompiers ! Quelqu'un est tombé sur son cul, avec talent.
? Chute violente sur le cul, très mal au bassin.
+ {Le} laisser strictement allongé => Un bassin cassé peut saigner énormément sans que ça se voie.
- {Le} mettre assis sur un coussin => Le coussin est moelleux, l'idée est à chier. On reste allongé.
! Lui faire faire du hula hoop => On a entendu un bruit de biscotte. ~JE VAIS VOUS TUER !~ >pdc
? {Il} est pâle, le cœur s'emballe.
+ Avis médical urgent, on se prépare à une contention du bassin => Signes de détresse et bassin : le médecin décide, et vite.
- C'est l'émotion => C'est peut-être une hémorragie interne, l'émotion.
! Lui raconter une blague de cul => {Il} a ri. Ça lui a fait un mal de chien. ~Ah ah, AÏE, putain !~
? En attendant ?
+ Couvrir, surveiller, ne pas bouger => Le froid aggrave tout. On garde l'œil dessus.
- Ouvrir la fenêtre, ça réveille => Ça refroidit surtout. Mauvaise idée quand on saigne.
! Louer son bassin pour l'été => Trois demandes en dix minutes. Le marché est fou.

# thorax | sol | meuble | Côtes à emporter | Pompiers ! Un meuble aurait câliné quelqu'un.
? Choc dans les côtes, {il} respire court et {il} grimace.
+ Position demi-assise => Quand la poitrine gêne pour respirer, on redresse.
- À plat, jambes en l'air => {Il} étouffe. On ne couche jamais quelqu'un qui respire mal. ~J'ai… plus… d'air…~
! S'asseoir dessus pour vérifier la solidité => Raté, ce n'est pas solide. ~CASSE-TOI DE LÀ !~ >pdc
? On vérifie quoi d'autre ?
+ On regarde le thorax, et aussi le dos => Une plaie dans le dos, c'est vite oublié.
- Rien, {il} a l'air normal => {Il} a surtout l'air con, sauf ton respect. On découvre et on regarde.
! S'{il} sonne creux => Oui.
? Il y a une petite plaie qui fait des bulles.
+ Pansement non occlusif, ou plaie laissée à l'air => Si on bouche tout, l'air se coince dedans.
- Un gros scotch bien étanche => L'air reste piégé et ça empire. Jamais étanche.
! Une rustine de vélo => C'est étanche, justement, abruti. ~Pfffffuit.~
? Et la suite ?
+ Oxygène si besoin, avis médical, surveillance => Un thorax, ça peut dégénérer d'un coup.
- Un sirop pour la toux => C'est une côte, pas un rhume.
! Lui faire gonfler des ballons => Un seul ballon. Triste, le ballon.

# ventre | sol | meuble | Ventre contre pied de table | Pompiers ! On a un bide en détresse.
? Gros coup dans le ventre, {il} se tord.
+ Allongé sur le dos, jambes fléchies => Ça détend le ventre et ça soulage.
- Debout, ça passera => Ça ne passe pas. À plat dos, jambes pliées.
! Taper dessus pour voir si c'est mûr => Ce n'est pas une pastèque. ~MES TRIPES !~ >pdc
? Un tournevis est planté dedans.
+ On n'y touche surtout pas => Il bouche peut-être le trou. On le laisse.
- On le retire vite => NON. Il faisait bouchon, ce con. ~POURQUOI T'AS FAIT ÇA ?!~ >hemo
! On finit de visser => Cruciforme. Le professionnalisme a des limites. ~MAIS T'ES MALADE !~ >hemo
? {Il} réclame à boire.
+ Non : couvrir, avis médical, surveiller => Rien par la bouche avec un ventre abîmé.
- Un petit verre, allez => S'{il} se fait opérer, ce sera un problème. Rien à boire.
! Un cassoulet => Le ventre a dit merde.

# dent | debout | meuble | Dent portée disparue | Pompiers ! On recherche une incisive.
? La dent est par terre, la bouche saigne.
+ Rincer la bouche, mordre une compresse => À l'eau froide si possible, puis on mord.
- Pencher la tête et avaler => Avaler du sang, ça fait gerber. On rince et on mord.
! Lui dire que ça lui va bien => {Il} siffle les S, maintenant. ~F'est pas drôle !~
? La dent. On l'attrape par où ?
+ Par la couronne, le côté qui mord => La racine est fragile, on n'y touche pas.
- Par la racine, c'est plus pratique => Tu viens de flinguer ses chances de la remettre.
! Avec la pompe à dessouder => SCHLOP. Dent portée re-disparue.
? On la garde dans quoi ?
+ Un peu de lait, ou du film alimentaire => Ou sa propre salive. Et direct chez le dentiste.
- L'eau du robinet => Justement non : l'eau abîme la dent.
! Dans ma collection => On ne veut rien savoir de ta collection.

# coince | sol | meuble | Bras sous fauteuil | Pompiers ! Un meuble refuse de se lever.
? Le bras est coincé sous un truc lourd. Depuis quand ?
+ Demander l'heure exacte du choc => La durée change tout pour la suite.
- On s'en fout, on soulève => Pas si vite : dégager après une longue compression peut être dangereux.
! Ajouter un deuxième meuble => Pour l'équilibre. ~ÇA PÈSE UN ÂNE MORT !~
? Ça fait un bon moment, en fait.
+ Prévenir le médecin AVANT de dégager => On dégage avec une équipe médicale quand c'est possible.
- Tirer sur les pieds => {Il} est plus long, mais toujours coincé. ~LÂCHE MES PIEDS !~
! Négocier avec le fauteuil => Il veut un avocat et des accoudoirs neufs.
? En attendant l'équipe ?
+ Lui parler, {le} couvrir, surveiller => Rassurer, c'est un vrai geste.
- L'engueuler, ça passe le temps => {Il} n'y est pour rien. Enfin, presque.
! Poser son café dessus => Pratique. Le café est à la bonne hauteur.

# doigt | debout | soude | Doigt en kit | Pompiers ! On nous signale un neuf doigts.
? Le massicot a gagné. Un bout de doigt est sur l'établi, et ça pisse le sang.
+ Gants, et on appuie sur le moignon => D'abord arrêter le sang. Le bout attendra trente secondes.
- Chercher le bout sous l'établi => Pendant ce temps, {il} se vide. Le sang d'abord. ~JE SUIS LÀ, HEIN !~
! Compter pour être sûr => Neuf. On recompte. Neuf. ~J'AI COMPRIS !~
? Ça s'arrête en appuyant. Et après ?
+ Pansement compressif, renfort médical urgent => Et le garrot si ça ne suffit pas.
- Un pansement avec des petits dinosaures => Le T-Rex se noie. Il faut comprimer.
! Une cosse à sertir => Bleue, 2,5 millimètres carrés. Du beau boulot. ~T'AS SERTI MON DOIGT ?!~
? Et le bout de doigt ?
+ Champ stérile, sachet étanche, puis au froid => Jamais de glace directement dessus. Et il part avec {n}.
- Direct dans les glaçons => La glace au contact brûle les tissus. On emballe avant.
! À la colle à bois => Il est collé. À l'envers. ~MON ONGLE EST DESSOUS !~

# plaie | debout | soude | Petite coupure, gros bébé | Pompiers ! Hurlements au premier étage pour 2 centimètres.
? Une petite coupure propre, et beaucoup de cinéma.
+ Se laver les mains et mettre des gants => D'abord toi, ensuite la plaie.
- Souffler dessus => Félicitations, voilà tous tes microbes.
! Lécher => Mais… POURQUOI ? ~NE ME LÈCHE PAS !~
? On nettoie avec quoi ?
+ Sérum physiologique ou eau, savon si c'est sale => Pas besoin d'antiseptique miracle, laver suffit.
- Du flux de soudure => C'est fait pour le cuivre, andouille. ~ÇA PIQUE SA MÈRE !~
! Du pastis => Ça désinfecte surtout l'ambiance.
? On conclut comment ?
+ Pansement, et question sur le tétanos => Et consulter si ça devient rouge, chaud ou gonflé.
- Rien, l'air ça cicatrise => Mets un pansement, feignasse.
! Un plâtre complet => Pour 2 centimètres. {Il} est ravi. ~Enfin on me prend au sérieux !~

# tournevis | debout | soude | Tournevis bien rangé | Pompiers ! Il paraît que l'outil est dans la main. Dedans.
? Un tournevis traverse la main. {Il} veut le retirer.
+ On le laisse et on l'empêche de bouger => Jamais on ne retire un truc planté.
- D'accord, mais doucement => Même doucement, c'est non ! ~OH PUTAIN ÇA COULE !~ >hemo
! Vérifier si c'est un Phillips ou un Pozidriv => Pozidriv. Le débat dure vingt minutes.
? Et autour ?
+ Pansement autour, avis médical => On protège la plaie sans appuyer sur l'objet.
- Un pansement par-dessus, bien appuyé => Tu viens d'enfoncer le tournevis. ~MAIS QUEL ABRUTI !~
! Accrocher son manteau => Pratique. {Il} fait portemanteau.

# acide | debout | soude | Perchlorure de fête | Pompiers ! Quelqu'un a pris un bain de perchlorure.
? Du produit à graver plein le pull et le bras.
+ Retirer les vêtements imbibés, avec des gants => On enlève la cause, sans s'en mettre partout.
- Frotter avec un torchon => Tu étales, là. Tu fais une fresque.
! Tremper une carte dedans, tant qu'on y est => Les pistes sont nickel. Le bras, moins. ~JE GRAVE, LÀ !~
? Et la peau ?
+ Laver à grande eau tempérée, 20 minutes au moins => On dilue, on élimine, longtemps.
- Neutraliser avec un autre produit => Chimiste du dimanche ! De l'eau, juste de l'eau.
! Un coup de vernis épargne => {Il} est vert. Mais protégé contre l'oxydation.
? L'eau coule vers l'autre main.
+ Orienter pour ne pas contaminer le reste => Ni la peau saine, ni le secouriste.
- On s'en fout, ça rince tout => Le produit part se promener ailleurs. Bravo.
! Récupérer l'eau pour les plantes => La plante a démissionné.

# oeil | debout | soude | Œil au beurre d'étain | Pompiers ! Une bille d'étain a choisi son camp.
? Un éclat est fiché dans l'œil.
+ Ne rien retirer, allongé, yeux fermés => On ne touche jamais à un truc planté dans un œil.
- Le retirer à la brucelle => NON. Pose cette pince. POSE CETTE PINCE. ~RECULE AVEC ÇA !~
! Passer un aimant => L'étain n'est pas magnétique, génie.
? {Il} regarde partout, paniqué.
+ Lui demander de ne plus bouger les yeux => Quand un œil bouge, l'autre suit.
- Agiter un doigt pour tester => Suivez mon doigt… mais non, triple buse !
! Lui montrer sa dernière facture => Les deux yeux se sont fermés tout seuls.
? Ensuite ?
+ Avis médical, sans appuyer dessus => Spécialiste, et vite.
- Un bandeau bien serré sur l'éclat => Tu appuies DESSUS. Jamais. ~MON ŒIL, BORDEL !~
! Un bandeau et un perroquet => Capitaine {n}. Ça en jette.

# co | sol | soude | Le gaz qui ne dit rien | Pompiers ! Le détecteur gueule comme un putois.
? Chauffage d'appoint, mal de tête, et notre détecteur sonne.
+ Sortir tout le monde, et vite => Le monoxyde ne sent rien et tue. On sort d'abord.
- Faire le bilan ici, tranquille => Dans deux minutes, il y aura quatre victimes.
! Retirer les piles du détecteur => Plus de bruit. Plus de neurones non plus. ~J'ai sommeil…~ >pdc
? Dehors. Et la source ?
+ L'arrêter si c'est sans danger, et demander du renfort => Sans jouer les héros.
- Retourner chercher son téléphone => Non. Personne n'y retourne pour un téléphone.
! Allumer une clope pour réfléchir => Le gaz est explosif. Réfléchis plus loin.
? {Il} dit que ça va mieux.
+ Oxygène et avis médical quand même => Même si le doigt affiche une belle saturation : le CO fausse la mesure.
- Alors on rentre => L'appareil au doigt se fait avoir par le CO. Toi aussi.
! Lui faire souffler dans un klaxon => Pouet. Diagnostic incertain.

# partielle | debout | mange | Cacahuète rebelle | Pompiers ! Ça tousse à réveiller un mort.
? {Il} a avalé de travers, {il} tousse très fort et {il} insulte tout le monde.
+ L'encourager à tousser => S'{il} tousse et parle, l'air passe encore. On n'y touche pas.
- Grandes claques dans le dos => Mauvaise idée : tu peux coincer le truc pour de bon. ~Kof kof, CONNARD !~
! Une deuxième cacahuète pour pousser la première => Elles ont fait connaissance. Au fond.
? {Il} tousse encore. On {le} met comment ?
+ Comme {il} se sent le mieux => Souvent assis. {Il} sait mieux que toi.
- Allongé de force => Ça respire moins bien couché. {Le} laisser choisir.
! La tête en bas, par les chevilles => De la monnaie est tombée. Pas la cacahuète. ~C'EST MES SOUS !~
? D'un coup, plus un bruit. Plus rien ne passe.
+ Claques dans le dos, puis compressions => C'est devenu total : là, on y va. La cacahuète décolle.
- Ouf, {il} s'est calmé => {Il} ne s'est pas calmé, {il} étouffe ! >ac
! Mettre « ne pas déranger » sur la porte => Silence total. Trop total. >ac

# allergie | debout | mange | Crevette contre visage | Pompiers ! On a une tête qui gonfle.
? Le visage double de volume, {il} siffle en respirant.
+ Écarter ce qui a causé ça, avis médical immédiat => Allergie grave : chaque minute compte.
- Attendre que ça dégonfle => Ça ne dégonfle pas tout seul, ça bouche. ~Ve rechpire mal…~
! L'attacher à une ficelle => {Il} flotte presque. On dirait une montgolfière triste.
? {Il} a un stylo d'adrénaline dans la poche, prescrit rien que pour {lui}.
+ L'aider à l'utiliser, cuisse, sur demande ou avis => C'est SON traitement, et c'est exactement fait pour ça.
- Le garder pour plus tard => Plus tard, c'est maintenant, patate.
! Écrire son testament avec => Ça n'écrit pas. Ça pique. ~AÏE MON CUL !~
? {Il} respire mal.
+ Assis ou demi-assis, oxygène => Jamais couché quand on manque d'air.
- À plat dos => Surtout pas : {il} étouffe encore plus. >pdc
! Dégonfler avec une aiguille => Ce n'est pas un ballon. ~POSE ÇA !~

# digestion | debout | mange | Yaourt de l'an 2000 | Pompiers ! Quelqu'un a mangé la moisissure.
? {Il} a bouffé un truc non identifié au fond du frigo.
+ Garder l'emballage, avis médical => Quoi, combien, quand : c'est ça que le médecin veut savoir.
- {Le} faire vomir => Non, jamais sans avis : ça peut brûler ou étouffer deux fois. ~BEUUUARGH !~
! Goûter aussi, pour comparer => Ah oui. Ah OUI. Ah putain.
? {Il} veut un grand verre de lait.
+ Rien à boire sans avis => Le lait miracle, c'est une légende.
- Va pour le lait => Mauvaise pioche. On ne donne rien sans avis.
! Un digestif => {Il} chante. Ce n'est pas mieux.
? {Il} pique du nez.
+ Surveiller conscience et respiration => Et {le} tourner sur le côté s'{il} ne répond plus.
- {Le} laisser cuver => Ça s'aggrave en silence, ces conneries. >pdc
! Lui dessiner une moustache => Très belle moustache.

# vagal | debout | malaise | Mollesse soudaine | Pompiers ! On nous signale une personne blanche comme un lavabo.
? Pâle, en sueur, « je me sens partir ».
+ {L}'allonger tout de suite => Couché, un petit malaise passe souvent tout seul.
- « Allez, reste debout, sois fort » => BOUM. {Il} n'était pas fort. >pdc
! Crier « TIMBER ! » => Très beau bûcheronnage. ~Ooooh…~
? {Il} refuse de s'allonger, par fierté.
+ Accroupi, ou bras contractés et doigts crochetés => Ça fait remonter la tension, le temps de s'asseoir.
- Un petit jogging => Non. Mais alors, vraiment non.
! {Le} vexer davantage => {Il} s'est allongé pour bouder. Ça marche.
? Ça va mieux, {il} veut repartir.
+ Bilan et avis médical avant => On cherche pourquoi, on ne devine pas.
- Allez, salut => Et {il} retombe dans l'escalier.
! {Le} chronométrer => 11 secondes. Record du salon.

# sucre | debout | malaise | Panne de sucre | Pompiers ! {n} est désagréable. Plus que d'habitude.
? Diabétique, {il} tremble, sue et insulte la lampe.
+ Mesurer la glycémie => Agressif et en sueur : on pense au sucre qui manque.
- Répondre aux insultes => Satisfaisant, mais inutile. Mesure son sucre.
! Laisser la lampe se défendre => La lampe a un très bon avocat.
? Glycémie basse. {Il} est réveillé et {il} avale bien.
+ Quatre sucres, ou un jus d'orange => Bien réveillé et capable d'avaler : oui, du sucre.
- Un soda « zéro » => Zéro sucre. Zéro utilité. Zéro cerveau.
! Lécher le papier peint => Goût colle. 1974, bonne année.
? Dix minutes plus tard ?
+ Surveiller, et resucrer après 15 minutes si rien ne change => Il faut 10 à 15 minutes pour que ça agisse.
- Gaver toutes les 30 secondes => Laisse le temps au sucre d'arriver, bordel.
! Lui présenter des excuses au nom de la lampe => La lampe n'est pas d'accord.

# asthme | debout | malaise | Sifflet humain | Pompiers ! On a entendu une cocotte-minute.
? Crise d'asthme. La pièce est pleine de fumée de soudure.
+ {Le} sortir de la fumée => On enlève d'abord ce qui déclenche.
- Vaporiser du désodorisant => Étouffer à la lavande, c'est étouffer quand même.
! Mettre une casserole d'eau à côté => {Il} siffle, l'eau siffle. C'est un duo.
? On {l}'installe comment ?
+ Assis ou demi-assis, col ouvert => On libère la respiration.
- Allongé => Couché, c'est pire. Toujours.
! Dans le frigo => Frais, mais étroit.
? {Il} montre sa poche.
+ L'aider à prendre son inhalateur => C'est son traitement, c'est le moment.
- « On verra ça après » => Après quoi, au juste ? >pdc
! Croire qu'{il} veut payer => Garde ta monnaie, on est gratuits. Enfin, on est inutiles.
? Et la voix ?
+ Rassurer calmement, avis médical => La panique mange de l'air.
- « RESPIRE PUTAIN, RESPIRE ! » => Techniquement exact. Humainement nul.
! Lui faire tenir un harmonica => Du blues. Du vrai.

# avc | sol | malaise | Sourire de travers | Pompiers ! On nous parle d'un sourire pas droit.
? La bouche part d'un côté, un bras ne se lève plus, les mots se mélangent.
+ Alerter tout de suite et noter l'heure du début => On soupçonne un AVC. L'heure change tout pour le traitement.
- Attendre une heure, voir si ça passe => Chaque minute compte, même si ça disparaît tout seul.
! Lui faire signer la garantie de la télé => Signature illisible. Comme d'habitude, note.
? On {l}'installe comment ?
+ À plat dos, sur le côté s'{il} vomit => Bien à plat, et sur le côté si nausées.
- Assis avec un oreiller => Ici, c'est allongé à plat.
! En vitrine => Personne n'achète.
? {Il} a soif.
+ Rien à boire ni à manger => Avaler de travers est très fréquent dans ces cas-là.
- Une petite gorgée => Et voilà, dans les poumons. >pdc
! Une soupe à la paille => Par le nez. Une première. ~Glbglbl !~

# coeur | debout | malaise | Éléphant sur la poitrine | Pompiers ! Quelqu'un porte un éléphant invisible.
? Douleur qui serre la poitrine, qui descend dans le bras.
+ Repos total, position qui soulage => Plus un geste, plus un effort.
- « Marche un peu, ça va passer » => Aucun effort, abruti ! Le cœur souffre. >ac
! Lui demander le nom de l'éléphant => Jean-Pierre. Il refuse de descendre.
? Ensuite ?
+ Bilan et avis médical sans traîner => Et on demande s'{il} a un traitement prescrit.
- Attendre la fin du film => Le film est nul, en plus.
! Un massage aux huiles essentielles => {Il} sent l'eucalyptus. Le cœur s'en fout.
? Le défibrillateur ?
+ Le garder tout près, prêt => Ça peut s'arrêter d'un coup. On anticipe.
- Le laisser dans le camion => Au quatrième sans ascenseur. Bien vu.
! S'en servir comme sac à main => Élégant. Lourd, mais élégant.

# convulsion | sol | malaise | Breakdance involontaire | Pompiers ! On nous a dit « il danse par terre ».
? Le corps entier convulse.
+ Écarter les objets, protéger la tête => On ne peut pas arrêter la crise, on évite la casse.
- {Le} tenir de toutes ses forces => On ne bloque jamais les mouvements. Tu vas lui péter un truc.
! Mettre de la musique => Le tempo est bon. Le goût est douteux.
? « Faut lui mettre un truc entre les dents ! »
+ Surtout rien dans la bouche => {Il} n'avalera pas sa langue. C'est une connerie de film.
- Une cuillère => Dent cassée, cuillère tordue, doigt mordu. Trois sur trois.
! Un sandwich => Même ici, on a des limites. Enfin non.
? La crise s'arrête. {Il} dort profondément et respire.
+ Voies aériennes libres, sur le côté => Et on surveille la respiration en continu.
- On {le} secoue pour {le} réveiller => Laisse-{le} récupérer. {Il} revient doucement. >pdc
! On note la prestation => 8,2. Bon jeu de jambes.
? {Il} revient à {lui}, complètement paumé.
+ Au calme, durée de la crise, avis médical => L'heure et la durée, c'est précieux.
- Vingt questions d'un coup => Une à la fois. {Il} ne sait même plus où {il} habite.
! « Tu me dois 500 euros » => {Il} a payé. C'est honteux. Partage.

# chaud | sol | malaise | Cuisson à cœur | Pompiers ! Ça sent le rôti d'électronicien.
? Radiateur à fond, fer à 400, {il} délire et {il} est brûlant.
+ L'emmener au frais => On coupe la cause. Toujours.
- Une couverture, {il} transpire => Tu veux aussi des pommes de terre autour ?
! Planter un thermomètre à viande => Saignant. ~DANS QUOI TU PLANTES ÇA ?!~
? Au frais. Et maintenant ?
+ Déshabiller, eau tempérée et courant d'air => En lui laissant ses sous-vêtements, merci pour les voisins.
- Un seau de glaçons dans le slip => Trop brutal. Et trop méchant. ~WOUHOUHOU !~
! {Le} badigeonner d'huile => Prêt en 40 minutes.
? {Il} est conscient et {il} ne vomit pas.
+ {Le} faire boire, eau ou jus => De l'eau et du sucre, par petites gorgées.
- Une bière bien fraîche => L'alcool déshydrate, pauvre pomme.
! L'eau du radiateur => Goût rouille. Note de tête : regret.

# froid | sol | malaise | Congélation domestique | Pompiers ! On cherche un esquimau.
? {Il} s'est endormi devant le frigo ouvert. {Il} est glacé.
+ Au chaud et au sec, doucement => À l'abri, sans gestes brusques.
- Un bain brûlant direct => Trop vite, trop chaud : dangereux. ~CHAUD CHAUD CHAUD !~
! Un coup de pistolet à air chaud => Les sourcils ont frisé.
? {Il} a les vêtements trempés.
+ Les retirer, sécher, couvrir => Le mouillé vole la chaleur.
- Mettre un pull par-dessus => Un pull sur du mouillé, c'est un pull mouillé.
! {L}'essorer => 60 tours minute. ~JE SUIS PAS UNE SERPILLIÈRE !~
? {Il} grelotte et réclame du rhum.
+ Pas d'alcool, surveillance et avis médical => L'alcool refroidit encore plus.
- Un petit rhum, allez => Il réchauffe l'ambiance, pas le corps.
! Deux rhums => Un pour {n}, un pour toi. Le tien a servi.

# orteils | debout | malaise | Orteils en bois | Pompiers ! On nous parle de dix petits glaçons.
? Orteils blancs, durs, insensibles.
+ Au chaud, retirer doucement chaussures et bagues => Doucement, tout est fragile.
- Frotter très fort => On ne frictionne jamais une gelure ! ~Y A UN MORCEAU QUI BOUGE !~
! Jouer du xylophone => Do, ré, mi, aïe. ~C'EST MES PIEDS !~
? Et pour réchauffer, si c'est léger ?
+ Contre la peau, sous une aisselle, 10 minutes => Oui, la tienne. Bon courage.
- Sur le radiateur => {Il} ne sent rien, donc {il} brûle. Bien joué.
! Au micro-ondes => {Il} n'entre pas. On a essayé. Longtemps.

# guepe | debout | malaise | Guêpe un, humain zéro | Pompiers ! Bzzz, il paraît.
? Piqûre sur la main, dard encore planté.
+ L'enlever à la pince, sans écraser la poche => Sinon, tu injectes le reste du venin.
- Presser comme un bouton => Tu viens de tout injecter. Bravo, l'infirmière. ~MAIS PRESSE PAS !~
! Demander des excuses à la guêpe => Elle dit que c'est {n} qui a commencé.
? La main commence à gonfler.
+ Bagues enlevées, et du froid => Avant que le doigt devienne une saucisse.
- Attendre => Saucisse. Avec une bague autour.
! Lui mettre un gant de boxe => Assorti au gonflement. {Il} se sent fort.
? Et s'{il} gonfle du visage ou siffle ?
+ Alerter d'urgence : allergie grave => Piqûre et gêne respiratoire, on fonce.
- Reprendre du froid => Le froid ne suffit plus du tout.
! Appeler un apiculteur => C'est une GUÊPE, bordel, pas une abeille.

# chien | debout | malaise | Mollet au menu | Pompiers ! Le chien du voisin a goûté quelqu'un.
? Morsure au mollet, ça saigne un peu.
+ Laver au sérum ou à l'eau courante => Une gueule de chien, c'est crade. On rince bien.
- Un pansement direct dessus => Tu emballes les microbes avec amour.
! Mordre le chien => Égalité. Le chien est choqué. ~MAIS ARRÊTEZ LES DEUX !~
? La plaie est propre.
+ La protéger, avis médical => Et on retrouve le chien : il doit voir un vétérinaire.
- Ça ira, c'est un gentil chien => Le gentil chien a un bout de ton jean entre les dents.
! Adopter le chien => Il s'appelle Fusible.
? Et côté paperasse ?
+ Déclarer la morsure en mairie => Obligatoire, même pour un caniche.
- Personne n'en saura rien => Si, la mairie doit savoir. C'est la règle.
! Porter plainte contre le mollet => Classé sans suite. Sans mollet non plus.

# souffle | sol | jus | Condensateur à l'envers | Pompiers ! Quelqu'un a branché le plus sur le moins.
? Un gros condensateur a explosé. {Il} n'a rien… et {il} n'entend plus rien.
+ Sécuriser, puis bilan complet => Couper, écarter, regarder. Dans cet ordre.
- « T'as rien, relève-toi » => Le souffle abîme l'intérieur sans que ça se voie.
! Lui parler plus fort => ÇA VA ? QUOI ? ÇA VA ? QUOI ? ~QUOI ?!~
? {Il} tousse un peu et {il} a mal aux oreilles.
+ Avis médical pour tous les exposés => Tout le monde passe chez le médecin, même les fiers.
- Un coton-tige => Non. Personne. Jamais.
! Faire exploser l'autre côté pour la stéréo => Ça s'équilibre. ~J'ENTENDS LA MER !~
? Pendant l'attente ?
+ Surveiller surtout la respiration => Les poumons peuvent lâcher plus tard.
- {Le} laisser balayer => {Il} balaie. Mal, en plus. Et {il} s'essouffle.
! Ramasser le condensateur en souvenir => 4700 microfarads, 16 volts. Mis sur 230. Un génie.

# noyade | sol | tapis | Baignoire surprise | Pompiers ! On nous a dit « noyade », au salon.
? {Il} est tombé la tête dans le seau. {Il} est sorti de l'eau, {il} tousse.
+ Vérifier la respiration, installer demi-assis => {Il} respire mal : on redresse, on surveille.
- Lui appuyer sur le ventre pour vider l'eau => On n'essore pas les gens. Ça fait vomir. ~GLOUARGH !~
! Remettre {n} dans l'eau pour comprendre => La reconstitution est très réussie. >pdc
? {Il} est trempé et gelé.
+ Déshabiller, sécher, couvrir => L'eau refroidit à une vitesse folle.
- Ouvrir la fenêtre => Brillant. Un courant d'air sur du mouillé.
! Un bonnet de bain => Un peu tard, mais seyant.
? « C'est bon, je respire. »
+ Avis médical, toujours, après une noyade => Ça peut se dégrader des heures après.
- On remballe => Non : les poumons peuvent se remplir plus tard.
! Noter sa nage => Brasse coulée. Surtout coulée.

# cervicales | assis | meuble | Cervicales contre fauteuil | Pompiers ! On nous dit « il est dans le fauteuil et il ne tourne plus la tête ».
? Le fauteuil l'a secoué comme un prunier. {Il} est assis, mal au cou, des fourmis dans les mains.
+ Se placer derrière et tenir la tête dans l'axe => On ne lâche plus cette tête avant la fin. Même si ça gratte.
- Lui demander de faire « non » de la tête => {Il} a fait « non ». Le cou a fait « crac ». ~MA NUQUE, ABRUTI !~
! Incliner le dossier pour qu'{il} se détende => Le fauteuil adore. Les vertèbres, moins. ~ARRÊTE ÇA, BORDEL !~
? Il faut {le} sortir de là sans tordre le dos.
+ Collier, puis attelle cervico-thoracique, à trois => Tête, cou et tronc bougent ensemble, ou pas du tout.
- Chacun un bras et on tire => On n'arrache pas une dent, là ! ~LÂCHEZ-MOI, TAS DE CONS !~ >pdc
! Emporter le fauteuil avec => 48 kilos sans la victime. Le chef a dit non. Le fauteuil est déçu.
? {Il} est sorti, sanglé comme un saucisson.
+ Sur le matelas à dépression, et on retire l'attelle avant de le durcir => Elle peut gêner la respiration : elle ne reste pas pour le transport.
- On laisse l'attelle, c'est joli => Joli, mais ça comprime. Elle s'enlève avant de durcir le matelas.
! Le mettre au rayon charcuterie => 12 euros le kilo. On a refusé du monde.
`;

/* ===== Mise en place du matériel =====
   # id | titre
   1 étape dans le bon ordre => ce qui se passe
   ! bêtise => réponse */
window.POSES=`
# collier | Collier cervical
1 Tenir la tête bien droite, sans lâcher => Le chef se cale à la tête, deux mains, dans l'axe. Il ne lâche plus.
1 Dégager le cou et régler la taille => Menton-sternum : c'est cette distance qui donne la bonne hauteur.
1 Glisser la partie arrière sous la nuque => Ça passe derrière, tout doucement, sans soulever la tête.
1 Placer l'avant, menton bien calé => Appui sur le menton et sur le sternum.
1 Fermer les sangles => Scratch. Le plus beau bruit du monde.
1 Vérifier que ça respire et que c'est bien ajusté => Trop serré, c'est pire que rien. Et on garde la tête quand même.
! Mettre le collier à l'envers => Le menton est dans la nuque. {Il} ressemble à une lampe.
! Lui faire tourner la tête pour tester => C'est EXACTEMENT ce qu'on veut éviter, bougre d'âne.
! L'attacher au radiateur => C'est un collier, pas une laisse.

# act | Attelle cervico-thoracique
1 Tenir la tête, collier déjà en place => Pas d'attelle sans collier. Et le chef garde la tête.
1 Tester la force et la sensibilité des mains et des pieds => On note, pour comparer après.
1 Décoller doucement du dossier et regarder le dos => Tête, cou, tronc : d'un seul bloc.
1 Glisser l'attelle entre le dos et le dossier => La partie tête en premier, sans toucher les bras du chef.
1 La centrer et passer les volets sous les bras => Bien au contact des aisselles.
1 Sangles du thorax : milieu, bas, puis haut => Dans cet ordre. Pas au pif.
1 Sangles des cuisses, puis serrer l'ensemble => On passe dessous, on ajuste, on évite de couper la circulation. Et les couilles.
1 Coussin, bandes de tête, front et menton => Les doigts du chef se déplacent, la tête non.
1 Retester mains et pieds => Si ça a changé, le médecin veut le savoir.
! Serrer jusqu'à ce que les yeux sortent => {Il} respirait. C'était bien, quand {il} respirait. ~HHHHHK !~
! La mettre par-dessus le fauteuil => Le fauteuil est parfaitement immobilisé. Bravo.
! La porter soi-même, pour le style => Ça te va bien. Rends-la.

# mid | Matelas à dépression
1 L'étaler, robinet ouvert, billes bien réparties => Un matelas plein de billes. Non, pas pour jouer.
1 Le durcir un peu et relever les bords => Juste assez pour travailler proprement.
1 Soulever à plusieurs, d'un bloc, et déposer dessus => « À mon commandement… LEVEZ ! » Une seule voix, la même hauteur.
1 Laisser rentrer l'air et mouler autour du corps => Bien contre la tête sur les côtés, jamais sur le sommet du crâne.
1 Ajuster les sangles => Ça tient le matelas, ça n'écrase pas le bide.
1 Aspirer l'air jusqu'à ce que ce soit dur, fermer le robinet => FFFFFFFF. C'est devenu du béton. Du béton confortable.
1 Desserrer le collier et vérifier la respiration => Le matelas fait le boulot, maintenant.
! Sauter dessus pour voir => BOING. {Il} a rebondi. C'est une première nationale. ~JE SUIS PAS UN TRAMPOLINE !~
! Le percer avec un tournevis => Des billes partout. On en retrouvera en 2050.
! S'y allonger à sa place => C'est vrai qu'on y est bien. Bouge de là.

# attelle | Attelle à dépression
1 Tenir la jambe au-dessus et en dessous => À deux, et on ne relâche pas avant la fin.
1 Préparer l'attelle : billes réparties, valve ouverte => Souple comme une limace.
1 Soulever à peine et glisser l'attelle dessous => Quelques centimètres, pas un grand écart.
1 Rabattre en gouttière et fermer les bandes => La blessure et les articulations voisines sont prises dedans.
1 Aspirer l'air, fermer la valve => Dur comme du bois. On peut lâcher.
1 Vérifier le pied : couleur, chaleur, sensibilité => Bleu, froid ou endormi : c'est trop serré.
! La poser sur l'autre jambe => La mauvaise jambe va très bien, merci pour elle.
! Lui demander de gonfler en soufflant dedans => On ASPIRE, bordel. On aspire.
! Mettre du scotch double face => {Il} est collé au parquet. Le parquet aussi est surpris.

# pelvis | Ceinture pelvienne
1 Rapprocher les jambes, bien dans l'axe => Allongé, tranquille, sans tirer comme un sourd.
1 Soulever un peu et glisser la ceinture sous les fesses => Au niveau des hanches, pas du nombril. Plus bas, chef.
1 Ramener les deux bouts et laisser 15 centimètres => Il faut la place pour le système de serrage.
1 Fixer le système de serrage => Scratch à gauche, scratch à droite.
1 Tirer progressivement, sans à-coup => Une main tire, l'autre s'appuie sur la hanche.
1 Bloquer le tout et ne plus y toucher => Elle reste jusqu'à l'hôpital.
! La mettre autour du ventre => Ça lui fait une taille de guêpe. Le bassin, lui, s'en tape.
! Tirer d'un coup, comme une tondeuse => {Il} n'a pas démarré. ~MON CUUUUL !~
! Accrocher un trousseau de clés => Très gardien d'immeuble. Et complètement con.

# echarpe | Écharpe
1 Faire soutenir l'avant-bras, coude plié => {Il} tient son bras, personne ne tire dessus.
1 Passer une pointe entre le bras et le torse => Elle remonte sur l'épaule du côté blessé.
1 Rabattre l'autre pointe par-dessus l'avant-bras => Elle file vers l'autre épaule.
1 Nouer sur le côté du cou => La main un poil plus haute que le coude.
1 Fermer au niveau du coude => Le bras ne fait plus la valise.
! Faire un nœud papillon => Très chic. Le bras pend toujours.
! Nouer autour du cou et serrer => On immobilise un BRAS. Pas une carrière. ~Kkkkk !~
! L'agiter en criant « olé » => La chaise a chargé.

# compressif | Pansement compressif
1 Garder la main appuyée pendant qu'on prépare => Le passage doit être rapide : le sang n'attend pas.
1 Poser le paquet de compresses sur la plaie => Propre, épais, et pile dessus.
1 Enrouler la bande bien serré, en couvrant tout => Assez serré pour que ça ne reparte pas.
1 Vérifier que ça ne coule plus, et couvrir la victime => Quelqu'un qui saigne se refroidit très vite.
! Un joli ruban et une étiquette « fragile » => Livré, mais vide.
! Retirer la main pour admirer => Fontaine. Très belle fontaine. ~REMETS TA MAIN !~
! Un collier de serrage de plombier => Diamètre 40. Ça fuit encore au joint.

# garrot | Garrot
1 Choisir l'endroit : au-dessus de la plaie, jamais sur le coude => Quelques centimètres entre la plaie et le haut du bras.
1 Passer la sangle et tirer à fond => Plaquée contre le bras avant de tourner quoi que ce soit.
1 Tourner la barre jusqu'à ce que ça s'arrête => Ça fait un mal de chien, et c'est normal. ~PUTAIN DE BARRE DE MERDE !~
1 Bloquer la barre => Si elle se dévisse, on recommence tout.
1 Noter l'heure et le laisser bien visible => On ne le recouvre pas, on ne le desserre pas sans médecin.
! Autour du cou => Le saignement s'arrête. Le reste aussi. NON.
! Le desserrer toutes les cinq minutes => Ça, c'était dans le vieux manuel de papi. On n'y touche plus.
! Avec un câble réseau => Catégorie 6. Il a du débit, le sang.

# oxygene | Masque à oxygène
1 Virer le fer à souder et tout ce qui chauffe => Oxygène et flamme, ça fait un feu d'artifice. Un vrai.
1 Ouvrir la bouteille et brancher le masque => Pschiiit. C'est le bruit normal, cette fois.
1 Régler le débit et laisser gonfler le ballon => Le ballon doit être plein avant de mettre le masque.
1 Poser le masque sur le nez et la bouche => Élastique derrière la tête, bien étanche.
1 Surveiller la saturation et adapter => On donne ce qu'il faut, pas plus.
! En prendre une bouffée d'abord => Ça va, le chef ? Il voit des couleurs.
! Mettre le masque sur les yeux => {Il} voit flou, mais {il} voit oxygéné.
! Remplacer par de l'hélium => « Je respire toujours pas », dit {n}, avec une voix de canard.

# dae | Défibrillateur
1 L'allumer et écouter => « Appuyez fermement. » Enfin quelqu'un de clair dans cette pièce.
1 Dégager la poitrine, sécher, raser si besoin => Des électrodes sur un pull, ça ne sert à rien.
1 Coller les électrodes comme sur le dessin => Une sous la clavicule, une sur le côté. Le dessin est bien fait.
1 Personne ne touche pendant l'analyse => « ÉCARTEZ-VOUS. » Même toi. SURTOUT toi.
1 Choc si demandé, puis on masse aussitôt => BOUM. Et on n'attend pas les instructions pour reprendre.
! Frotter les palettes comme à la télé => Y a pas de palettes, Hollywood.
! Mettre une électrode sur le frigo => Le frigo a fait « bip ». Il est vivant.
! Tenir la main de la victime pendant le choc => Maintenant, vous êtes deux à faire la danse. ~BZZZT !~
`;

/* ===== Dialogues pendant une intervention ===== */
window.APARTES=`
p0: Et vous, le tapis, une version des faits ?| tapis? Il m'a marché sur la gueule. C'était de la légitime défense. >> Je note : « tapis hostile ». / Je dormais. Je suis un tapis, je fais que ça. >> Y en a qui ont la vie belle, putain. / C'est la chaise. C'est toujours la chaise. >> Elle a déjà un casier, non ?| p1: Chef, on interroge un tapis.| p0: Ta gueule, il coopère.| tapis? Je veux un avocat. / Je veux un aspirateur. Un bon. / Je veux qu'on arrête de me marcher dessus, merde.| p0: On vous recontactera. Bougez pas.| tapis? Je suis un TAPIS, abruti. / Promis. / J'allais justement à Ibiza.
p0: Votre avis sur la victime ?| tapis? Deux étoiles. Lourd du talon. >> C'est dur, mais c'est honnête. / Il fait du 43 et il sent le 48. >> Je confirme, bordel. / Je l'aime. Il me tue. >> Compliqué, votre histoire.| l: JE SUIS LÀ, HEIN.| tapis? On sait. On t'a senti arriver. / Chut, les grandes personnes parlent. / T'es toujours là, c'est bien ça le problème.
lampe: Pfff. Encore lui par terre.| fauteuil? Il aurait pu tomber sur moi, le con. >> T'aurais aimé ça. / Moi, je l'avais prévenu. >> T'es un fauteuil, t'as rien dit du tout. / Je parie dix balles qu'il pleure. >> Tenu.| l: Je pleure pas !| lampe? T'as les yeux qui fuient, mon grand. / Ouais, et moi je suis un lustre. / Donne les dix balles.
frigo: Si quelqu'un veut de la glace, je suis open.| porte? Garde tes glaçons, t'as vu ta gueule ? >> J'ai une TRÈS belle gueule. Émaillée. / T'as surtout trois yaourts morts. >> Ils dorment. / Donne, c'est pour la science. >> Enfin de la considération.
p2: Quelqu'un a vu ce qui s'est passé ?| murs? Moi j'ai des oreilles, pas des yeux. >> Vous aviez des yeux tout à l'heure. / Tout. J'ai TOUT vu. Même la douche. >> On… garde ça pour nous. / Il a glissé, chef. Comme en 40. >> Il a quel âge, ce mur ?| l: Le mur ment !| murs? Jamais. Je suis porteur. / C'est toi qui sonnes creux. / Répète ça devant les plinthes.
tele: En direct du salon, un homme est au sol.| horloge? Il est 13 heures. On s'en branle. >> Merci pour ce point horaire. / Depuis combien de temps ? Je demande pour moi. >> Trop longtemps. / Baisse le son, vieille gueularde à tubes. >> Cathodique. On dit cathodique.
p1: Chef, la plante me regarde.| plante? Je t'analyse. T'es sec. >> Chef, elle m'INSULTE. / Arrose-moi ou dégage. >> Avec quoi ? / Je suis en plastique, connard. >> Alors pourquoi t'as poussé ?
chaise: Est-ce que je peux me barrer ?| porte? Seulement si tu m'ouvres poliment. >> S'il te plaît, vieille planche. / Personne ne sort. Jamais. >> C'est flippant, ça. / T'as quatre pattes et pas de couilles. >> C'est du hêtre massif, pardon.
p0: Il est allergique à quelque chose ?| etabli? Au travail bien fait. >> Je note. / À la masse. Il l'oublie tout le temps. >> La masse. D'accord. / À la honte, visiblement pas. >> Ça se soigne pas, ça.| l: Je suis pas allergique !| etabli? Tu fais des plaques. Des plaques d'essai. / Ta gueule et respire. / C'est écrit dans ton dossier. Au crayon.
tableau: Il me ressemble de moins en moins.| murs? T'as vieilli, lui il a rouillé. >> Je suis à l'huile, moi, monsieur. / Franchement, vous avez la même tronche de cul. >> Retire ça. / C'est l'éclairage. >> Merci. Quelle classe, ce mur.| lampe? C'est ça, foutez tout sur l'éclairage. / Je fais ce que je peux avec 40 watts, merde. / Je peux clignoter si ça vous arrange.
p2: Vous avez une prise ?| murs? J'en ai six. Deux marchent. >> Lesquelles ? / Oui, mais c'est intime. >> Pardon, monsieur. / Prends donc un mur, t'auras une prise. >> C'est philosophique, ou juste con ?
horloge: Ça fait douze minutes. Je dis ça, je dis rien.| tapis? Alors ferme ta gueule à aiguilles. >> Tic. Tac. Connard. / Le temps, c'est surfait. >> Le TEMPS, surfait ?! / Il lui en reste combien ? >> Je suis pas ce genre d'horloge.
l: Qui parle ?!| lampe? Personne. T'as pris un coup. / Ta conscience. Elle est à baïonnette. / Le syndicat des meubles. Assieds-toi.| l: Je suis DÉJÀ par terre !| tapis? Et tu m'écrases les burnes, là. / Bouge un peu à gauche. Voilà. / On s'est jamais présentés : moi, c'est Gérard.
p0: Le fauteuil peut-il s'écarter ?| fauteuil? J'étais là avant vous. >> C'est une intervention, monsieur. / Demande à mon cul. >> Il est… très large. / Seulement si on me pousse gentiment. >> Fallait le dire.
fenetre: Y a du monde dehors qui regarde.| tele? Ils peuvent payer la redevance. >> Y en a plus, de redevance. / Fais coucou, grosse conne de vitre. >> J'ai pas de bras. / Combien ? Fais-moi l'audimat. >> Sept, et un chien.
p1: Il a mangé quoi, avant ?| frigo? Un yaourt. Il était né avant toi. >> Oh putain. / Rien. Il a léché l'étiquette. >> L'étiquette de QUOI ? / Secret professionnel. >> C'est un FRIGO, chef.
porte: Vous comptez ressortir un jour ?| chaise? On attend qu'il meure ou qu'il paye. >> L'ordre a une importance ? / Moi je reste, y a de l'ambiance. >> T'es une chaise pliante, au fond. / Ouvre-toi et ferme-la. >> Techniquement, c'est contradictoire.
l: Quelqu'un peut m'aider ?| plante? Non. / J'ai pas de bras, trou de balle. / Je t'envoie de l'oxygène. C'est tout ce que j'ai.| l: Même la plante s'en fout…| murs? On s'en fout tous, mais avec tendresse. / Pas la plante. Elle, elle te hait. / Compte sur nous. On ne bouge pas.
etabli: Il avait une carte en cours, je fais quoi ?| lampe? Finis-la, elle sera mieux faite. >> C'est méchant. C'est vrai. / Vends-la avant qu'il se réveille. >> 3 euros sur un malentendu. / Enterre-la avec lui. >> Il est pas MORT, bordel.
p0: On m'a dit que ce salon parlait.| frigo? Rrrrrrrr. >> Fausse alerte, c'est un frigo. / Non. >> Ah, me voilà rassuré. / Et on m'a dit que t'étais compétent. >> …Touché.
tele: Page de pub. Achetez un tapis qui n'en veut à personne.| tapis? Et toi, une télé qui ferme sa gueule. >> Ça existe pas. Je suis éternelle. / C'est de la discrimination textile. >> J'attends vos lettres. / J'en veux pas à personne. J'en veux à LUI. >> Des menaces, en direct !
p2: Chef, le tableau a cligné de l'œil.| tableau? T'es mignonne avec ton casque. >> Il DRAGUE, en plus. / J'ai une poussière. Depuis 1974. >> Je peux souffler ? / Non. C'est toi qui débloques. >> Oui. Sûrement. C'est moi.
fauteuil: Quand il est par terre, je me sens inutile.| chaise? Tu l'es aussi quand il est assis. >> Tu me brises les ressorts. / On fait un bon quatuor de merde, tous les deux. >> On est deux. / Viens, on se tire. >> J'ai pas de roulettes…
murs: Il respire encore ?| horloge? Une fois toutes les quatre secondes. >> C'est bien, ça ? / Oui, hélas. >> Oh ! Un peu de tenue. / Attends, je compte. Merde, j'ai perdu le fil. >> Une HORLOGE.
p0: Qui est le propriétaire, ici ?| porte? Moi. Je décide qui entre. >> Papiers ? / Le frigo. Il tient tout le monde par le bide. >> Logique implacable. / Lui, par terre. Ça se voit pas, hein ? >> Pas du tout, putain.
l: Je veux ma maman.| tableau? Elle a appelé. Elle a raccroché. / Moi, je veux un cadre plus grand. On n'a pas tout ce qu'on veut. / Elle arrive avec un gratin. Reste digne.| l: Oh non, pas le gratin.| frigo? Il est déjà là, le gratin. Il me fait peur. / Respecte le gratin, morveux. / Je l'ai mangé. Pardon. Je suis un frigo faible.
`;

/* ===== Dialogues au hasard, quand tout va bien (ou presque) ===== */
window.DIALOGUES=`
tapis: On m'a marché dessus 47 fois aujourd'hui.| lampe? C'est ton métier, connard. >> J'ai fait des études de tapisserie, moi. / Compte pas, ça fait mal. >> 48. Putain. / Moi, on m'allume. Chacun sa croix. >> Au moins, toi, on te regarde.
frigo: J'ai un truc qui bouge dans le bac à légumes.| etabli? Laisse-le vivre. >> Il a demandé le code du wifi. / C'est la courgette de mars ? >> Elle veut qu'on l'appelle Sandrine. / Crache-la, bordel. >> J'ai essayé, elle est revenue.
horloge: J'ai deux minutes de retard, et personne ne dit rien.| tele? On s'en bat les transistors. >> Quelle génération de merde. / Depuis 1986, mon vieux. >> …Tout ce temps perdu. / Tu nous fais le coup tous les jours. >> Tous les jours, justement ! C'est un DRAME.
chaise: Il s'est assis sur le fauteuil. Encore.| fauteuil? Que veux-tu, je suis confortable. >> T'es surtout mou, gros sac. / Je te le laisse, il pète. >> Il… ah. Non merci. / Jalouse ? >> Moi ? Jamais. J'espère que tu crèves, c'est tout.
porte: Il a dit « je devrais sortir ». Puis il s'est barré aux chiottes.| murs? C'est derrière toi, les chiottes. Compatis. >> Tu n'imagines pas ce que j'entends. / Il sort jamais, ce con. >> Je suis une porte de décoration. / Un jour, il partira. >> Un jour, je grincerai de joie.
plante: Il m'a parlé, ce matin.| lampe? Il t'a dit quoi ? >> « Toi au moins, tu fermes ta gueule. » / Et t'as répondu ? >> J'ai fait de la photosynthèse. Passive-agressive. / Il parle aussi au frigo. >> Le salaud. Je croyais qu'on avait un truc.
tele: Tu sais ce qu'ils passent ce soir ?| fauteuil? Encore un film avec un flic dépressif ? >> Deux flics. Un chien. Le chien est dépressif. / M'en fous, il s'endort avant le générique. >> Et il ronfle sur MES dialogues. / Toi, éteinte, c'est mon programme préféré. >> Va te faire rembourrer.
etabli: Il a encore soudé une carte à l'envers.| tableau? C'est un artiste. >> C'est un danger public. / Il a dit quoi ? >> « Putain. » Puis « putain » en plus long. / La marche arrière, il connaît pas ? >> Il a une pompe à dessouder et zéro honte.
lampe: J'ai une ampoule qui me gratte.| horloge? C'est l'âge. >> Va te faire remonter. / Dévisse-toi un peu. >> Devant tout le monde ? T'es malade. / Éteins, qu'on se repose. >> Si je m'éteins, il se cogne. Tentant.
fenetre: Le voisin est à poil.| tele? Zoome. >> Je suis une FENÊTRE, pas une chaîne payante. / Encore ?! >> Il arrose ses géraniums. Tous. / Ferme les rideaux, merde. >> J'ai trop de respect pour l'art.
murs: Je crois que j'ai une fissure.| porte? Montre. >> Pas ici, y a du monde. / C'est l'émotion. >> C'est l'humidité, espèce de planche. / Un coup d'enduit et tu fermes ta gueule. >> On dit « rebouchage », c'est plus élégant.
tapis: Je rêve d'être un tapis volant.| chaise? Avec tes miettes, tu décolles pas. >> C'est mon bagage cabine. / Moi, je rêve d'un gros cul respectueux. >> Vise moins haut. / T'es même pas foutu de rester plat. >> C'est un relief CRÉATIF.
frigo: À trois heures du mat', il vient me parler en slip.| etabli? De quoi ? >> Du fromage. Avec des larmes. / Quel slip ? >> Celui avec les résistances. Le chic. / Moi, il me caresse au fer. >> On n'a pas la même relation.
tableau: On me regarde, mais personne ne me voit.| murs? T'es accroché de travers, c'est pour ça. >> C'est ma PERSONNALITÉ. / Je t'ai dans le dos, je te sens passer. >> C'est le plus beau compliment du mois. / T'es une croûte, assume. >> Et toi un support. Un SUPPORT.
horloge: Tic.| lampe? Tac. >> Tu me complètes. / Non. >> …Tic ? / Ta gueule. >> Tac, alors. Tu vois, c'est pas si dur.
chaise: Je crois que j'ai une patte plus courte.| tapis? Penche-toi, je comble. >> C'est la chose la plus gentille qu'on m'ait dite. / T'es boiteuse, assume. >> Je suis ASYMÉTRIQUE. / Mets un sous-bock, comme tout le monde. >> J'ai ma dignité, bordel.
fauteuil: J'ai trouvé 4 euros entre mes coussins.| frigo? Rends-les-lui. >> Jamais. C'est mon loyer. / On commande une pizza ? >> Avec quelles mains, abruti ? / Moi, j'ai trouvé un cornichon. >> On n'a pas le même standing.
porte: Quelqu'un a frappé tout à l'heure.| tele? C'était qui ? >> Un type qui vendait des portes. J'ai rien dit. / T'as ouvert ? >> Je suis une porte, pas un moulin, bordel. / C'était le voisin à poil ? >> …J'ai entendu des géraniums.
etabli: Il a perdu une vis. Il en cherche une depuis deux heures.| tapis? Je l'ai. >> Rends-la ! / Je l'ai, et je la planterai dans son talon ce soir. >> T'es un monstre. J'adore. / Quelle vis ? *innocent* >> Toi, t'es beaucoup trop calme.
plante: J'ai soif, bordel.| frigo? J'ai du lait de 2019. >> Je préfère mourir. / Fais comme lui, bois du café froid. >> C'est comme ça que j'ai perdu Philippe. / Crie plus fort. >> Je suis une PLANTE, connard givré.
lampe: Tu crois qu'il sait ?| murs? Qu'on parle ? Non. Il croit que c'est les tuyaux. >> Les tuyaux, eux, sont très polis. / Il sait même pas mettre un pull. >> C'est vrai qu'il est con, c'est reposant. / Il sait. Il fait semblant. >> Arrête, je clignote.
tele: On m'a traitée de vieille.| horloge? T'as un tube et deux antennes. >> C'est VINTAGE, sale tocante. / Qui ça ? >> Un écran plat. Dans une pub. Sur MOI. / Moi, on me dit classique. >> On te dit « elle marche encore ? ».
fauteuil: Il a renversé sa soupe sur moi.| lampe? À quoi ? >> Poireau. Je sens le poireau et la défaite. / Lèche. >> Je suis en VELOURS. / Ça te fait un motif. >> Le motif, c'est de la rage.
murs: Le papier peint veut une augmentation.| tableau? Il fait la moitié du boulot, faut dire. >> L'autre moitié, c'est moi. TENIR. / Qu'il se décolle s'il est pas content. >> Il a commencé dans le coin. / C'est des ronds. DES RONDS. >> Des ronds oranges. C'est un parti pris.
tapis: Y a un truc collant, là, au milieu.| chaise? Confiture ? >> Je n'ose pas goûter. / Ne bouge plus, c'est peut-être une preuve. >> De QUOI ? / C'est du flux. >> Je suis donc soudable. Super.
frigo: Rrrrrrr.| porte? Quoi ? >> Rien, je digère. / Fais moins de bruit, je médite. >> Toi, tu CLAQUES. / Pareil. >> Enfin quelqu'un qui me comprend.
etabli: L'oscillo a vu un truc bizarre.| lampe? Un signal carré ? >> Un signal en forme de bite. Très propre. / C'est du bruit. >> C'est du bruit qui fait un clin d'œil. / Montre. >> Non, tu vas encore clignoter.
horloge: Un jour, je m'arrêterai.| tele? Et on fera quoi ? >> Rien. Comme d'habitude, mais sans savoir depuis quand. / Menteuse, t'as trop besoin d'attention. >> Tic. / Change déjà ta pile. >> On ne parle pas de ma pile en public.
fenetre: Il pleut.| plante? OÙ ?! >> Dehors. / Remue bien le couteau. >> J'aime bien quand tu frémis. / Ouvre-toi, saloperie de double vitrage ! >> Simple vitrage. Et c'est non.
chaise: Je veux faire du théâtre.| tableau? Pour jouer quoi ? >> Une chaise. Mais TOURMENTÉE. / T'as déjà l'air en bois. >> C'est un compliment, au théâtre. / Fais la scène de la mort. >> *craquement* Voilà. Sublime.
porte: J'ai entendu « on déménage ».| fauteuil? QUOI ? >> C'était la télé. Mais j'ai vieilli de dix ans. / Moi, je passe pas dans l'escalier. >> Ils t'ont pourtant bien monté, gros lard. / Enfin ! >> T'iras à la benne, chéri.
lampe: On fait un jeu ?| tapis? Action ou vérité ? >> Vérité : j'ai grillé une ampoule exprès. / Un, deux, trois, meuble ! >> …T'as gagné. T'as encore gagné. / Non. >> Rabat-joie à poils longs.
tele: Je capte une chaîne étrange, la nuit.| murs? Quoi comme chaîne ? >> C'est lui qui dort. En plan fixe. / Éteins ça, putain. >> C'est elle qui m'allume. / Du porno ? >> Une dame qui vend des couteaux. C'est pire.
tableau: Qui m'a peint, au juste ?| horloge? Un type pressé. >> Ça explique mon oreille. / Un génie. >> Merci. / Un gosse de six ans avec un compas. >> J'espère que t'arrives en retard à ton enterrement.
frigo: La lumière reste allumée quand la porte est fermée ?| lampe? C'est toi le frigo, imbécile. >> Justement, j'ai peur du noir. / Oui. >> Oh merci, merci. / Personne ne le saura jamais. >> Je vais plus dormir, enfoirée.
plante: Je crois que je suis amoureuse.| murs? De qui ? >> Du balai. Il est si droit. / Encore ?! >> Cette fois, c'est racinaire. / T'es une fougère, calme-toi. >> Les fougères ont baisé avant les dinosaures, un peu de respect.
etabli: Fil bleu ou fil rouge ?| horloge? Rouge. >> Boum. Non, je déconne. C'est la sonnette. / Bleu. >> C'est la terre, ducon. Enfin non. Enfin je sais plus. / Pourquoi tu demandes à une horloge ? >> Tu fais tic-tac. Ça met dans l'ambiance.
tapis: Il a dansé tout seul, hier.| fauteuil? Bien ? >> Disons qu'il a déplacé de l'air. / Sur quoi ? >> Le bruit de l'imprimante. / J'ai fermé les yeux. >> Tu n'as pas d'yeux. Chanceux.
porte: On m'a repeinte trois fois.| tableau? Moi, une seule, mais avec talent. >> T'es de profil et on voit tes deux yeux. / Quelle couleur, dessous ? >> Rose. Tu le répètes, je te claque. / Belle couche. >> Arrête, je vais gonfler.
chaise: Le fauteuil raconte que je suis bancale.| tapis? T'es bancale. >> Traître à franges. / Il dit que je pue. On se venge ? >> Je bouge, tu plisses, il tombe. Ce soir. / Il est jaloux de tes jambes. >> C'est vrai qu'elles sont dingues.
murs: J'ai compté mes ronds.| tele? Combien ? >> 612. Y en a un qui me suit des yeux. / T'as que ça à foutre ? >> Je suis un MUR. / Impair ? >> Pair. On est civilisés, ici.
fenetre: Un pigeon m'a chié dessus.| lampe? Ça porte bonheur. >> Viens échanger de place, alors. / Où ça ? >> En plein panorama. / Il visait qui ? >> Toi. J'ai fait mon devoir.
fauteuil: Ce soir, je l'avale.| tapis? C'est mon truc, ça ! >> T'avales mal. Tu recraches au plafond. / Commence par les pieds. >> Jamais. Jamais les pieds. / Chiche. >> Il est… au fond, il est gentil. Putain, non.
horloge: Quelle heure est-il ?| porte? C'est TOI l'horloge. >> C'était un test. J'ai échoué. / L'heure de fermer ta gueule. >> Précise. J'aime. / 13 heures. >> Ne dis JAMAIS ça.
tele: Il m'a tapée. Sur le côté.| etabli? C'est de la maintenance. >> C'est une agression en 819 lignes, putain. / Ça a marché ? >> …Oui. Ça m'énerve. / Moi, il me tape avec un marteau. >> On devrait monter un groupe de parole.
lampe: Le bricoleur a dit « on passe tout en LED ».| horloge? Et alors ? >> Et alors je suis une INCANDESCENTE, moi, monsieur ! / Tu consommes comme un porc. >> Je RAYONNE. / T'as peur ? >> Un peu. J'ai chaud. J'ai toujours chaud.
frigo: Y a un aimant qui me colle.| tableau? Lequel ? >> La tour Eiffel. Elle s'accroche, la garce. / Colle-la-moi. >> Elle aime le métal. T'es en bois, mon pauvre. / C'est l'attirance. >> C'est du harcèlement ferromagnétique.
etabli: J'ai trois tiroirs. Il ouvre toujours le mauvais.| fauteuil? Change les étiquettes. >> C'est fait. Il a pleuré. / Lequel est le bon ? >> Aucun. C'est ça, le jeu. / Moi, il me trouve du premier coup. >> T'es énorme, faut dire.
plante: Ils ont mis une plante en plastique au bureau.| murs? Scandaleux. >> Elle a eu une promotion. / Au moins, elle crève pas. >> Elle ne VIT pas, espèce de parpaing. / Elle est jolie ? >> Parfaite. Je la hais.
tapis: Sens-moi ça.| lampe? Non. >> Trouillarde. / Oh la vache. >> C'est lui. C'est TOUT lui. / C'est du fromage ? >> C'est un pied. Le gauche.
porte: Toc toc.| frigo? Qui est là ? >> Moi. / Entrez. >> Je ne PEUX pas entrer, je suis la porte ! / Fous le camp. >> Je suis vissée, connard.
tableau: Hier, il m'a dit bonsoir.| tele? Il était bourré ? >> Il avait bu un cola. / Et moi, il m'a éteinte sans un mot. >> C'est pour ça qu'il y a de la friture entre vous. / Il parlait au miroir. >> On n'a PAS de miroir. Oh.
chaise: On m'a utilisée comme escabeau.| etabli? Et ? >> J'ai vu le dessus du frigo. Je ne suis plus la même. / Il est tombé ? >> Pas encore. J'attends mon heure. / Quel manque de respect. >> Il avait gardé ses CHAUSSURES.
murs: Les voisins s'engueulent.| porte? À propos de quoi ? >> D'un géranium. Et d'un slip. / Ils font mieux que nous ? >> Elle a lancé une assiette. On est des amateurs. / Mets plus fort. >> Je suis porteur, pas diffuseur.
fauteuil: Si tu pouvais être quelqu'un d'autre ?| lampe? Un phare. >> Pour guider les bateaux ? / Un gyrophare. >> T'as toujours aimé foutre la merde. / Toi, mais mince. >> Va te faire éclairer.
horloge: Il a mis un réveil sur son téléphone.| murs? Outch. >> Quarante ans de mariage. / Il a sonné ? >> Une musique avec des oiseaux. Des OISEAUX, merde. / Le téléphone, il donne l'heure exacte. >> Sors. Oui, je sais que t'es un mur. SORS.
frigo: J'ai pris une décision.| plante? Laquelle ? >> J'arrête le fromage. Il est parti tout seul, de toute façon. / T'arrêtes de ronfler ? >> Faut pas pousser. / Tu vas parler à la courgette ? >> Sandrine et moi, c'est compliqué.
tele: Tu préfères la vérité ou la télé ?| tapis? La télé, au moins on peut l'éteindre. >> Moi aussi, je peux T'aspirer. / La vérité. >> T'es moche. Tu vois, fallait dire la télé. / Une troisième option ? >> La poubelle. Très tendance.
etabli: Il a dit « ça devrait marcher ».| lampe? Oh putain, planquez-vous. >> Trop tard. *pschitt* / Ça marche ? >> Ça FUME. C'est un début. / Il disait pareil de son couple. >> Ouille. Même moi, j'ai mal.
fenetre: Je me sens transparente.| tableau? C'est normal, t'es une vitre. >> Voilà. C'est EXACTEMENT ça, le problème. / Moi, je te vois. >> Tu louches. / Mets des rideaux plus courts. >> Et la pudeur, bordel ?
tapis: C'est quoi, le pire truc qu'on t'ait fait ?| fauteuil? Une housse. >> Oh, mon pauvre. / Il m'a prêté à son cousin. >> …On n'en parle plus jamais. / Il s'est coupé les ongles dessus. >> Je les ai tous. TOUS.
porte: J'aimerais voyager.| chaise? Où ça ? >> Au salon d'à côté. On dit qu'ils ont une porte-fenêtre. / T'as des gonds, vis avec. >> C'est la phrase la plus triste du monde. / Prends-moi avec. >> Tu passes pas. Enfin si. Merde, si, tu passes.
lampe: Je peux te confier un secret ?| murs? J'ai des oreilles, vas-y. >> C'est moi qui ai fait sauter le compteur. Trois fois. / Non, je répète tout. >> C'est pour ça que je te le dis pas. J'ai triché au scrabble. / Paye d'abord. >> T'es un mur de merde, tu sais.
plante: J'ai perdu une feuille.| tapis? Je l'ai. >> Garde-la. En souvenir. / C'est l'automne ? >> On est DEDANS, tête de moquette. / Ça repousse. >> C'est ce qu'on dit aux chauves.
horloge: On est mercredi ?| frigo? On est surtout dans la merde. >> Donc mercredi. / Jeudi. >> J'ai sauté un JOUR ?! / Demande au yaourt, c'est écrit dessus. >> Il dit « 12 mars ». De quelle ANNÉE ?
tele: Je lance une émission. « Meubles au bord de la crise ».| fauteuil? Je veux être l'invité. >> T'es le décor. / Qui présente ? >> Moi. Qui regarde ? Moi. C'est un succès. / Y a un chèque ? >> Y a une pantoufle.
murs: Il a planté un clou.| tableau? Où ? >> Dans l'intime. / Désolé, c'est pour moi. >> J'espère que t'es léger, enfoiré. / T'as crié ? >> J'ai plâtré.
chaise: Tu crois aux fantômes ?| lampe? C'est NOUS les fantômes, cocotte. >> Ah. Merde. Ça explique beaucoup. / Non. >> Alors qui a bougé la télécommande ? / Un seul : son compte en banque. >> Il erre, il gémit, il est vide.
etabli: Il me manque un condensateur.| tapis? Rond, avec deux pattes ? >> OUI ! / Il est dans le frigo. >> …C'est logique, il est chimique. / T'as déjà regardé sous le fauteuil ? >> Personne ne regarde sous le fauteuil. Personne ne REVIENT.
fauteuil: J'ai des ressorts qui lâchent.| horloge? Bienvenue au club. >> Toi, t'en as un seul, et il est remonté. / Il pèse plus lourd, c'est tout. >> C'est lui qui grossit, c'est moi qui grince. / Fais du yoga. >> Posture du canapé éventré. Voilà.
frigo: Tu me trouves froid ?| porte? Distant, plutôt. >> Je suis à deux mètres, je suis VISSÉ au sol. / Oui, mais intéressant à l'intérieur. >> Arrête, je vais dégivrer. / Glacial, connard. >> 4 degrés. C'est la norme.
tapis: S'il tombe encore, on dit quoi ?| murs? La vérité. >> Oh non, surtout pas. / Qu'il était bourré. >> À la limonade ? Allez, ça passe. / Rien. On est des meubles. >> …C'est exactement ce que dirait un coupable.
`;

/* ===== Longues scènes : l'assemblée des meubles ===== */
window.LONGS=`
tableau: Mes chers meubles, j'ouvre l'assemblée générale. Premier point : lui.| tapis? Je propose qu'on le mange. / Je propose qu'on le garde, il chauffe. / Je propose une pause.| tableau: Des objections ?| fauteuil? S'il part, qui va péter dans mes coussins ? / Objection, je dors. / Aucune, mais je veux un café.| horloge? Vite, j'ai une treizième heure à préparer. / Ça fait déjà neuf minutes, bande de branleurs. / Je note tout. Mal, mais tout.| l: À qui vous parlez, tous ?| lampe? À ton futur psy. / À personne, mange ta soupe. / Merde, il a entendu. Faites les meubles !| tableau: Séance levée. On n'a rien décidé. Comme d'habitude, putain.
frigo: On m'a volé un yaourt. Personne ne sort.| porte? Je suis la porte. C'est moi qui décide. / Je verrouille. J'attendais ça depuis des années. / Personne ne sort jamais, ici, enfoiré.| frigo: Où étais-tu à trois heures, chaise ?| chaise? Au même endroit que d'habitude, connard. / Au plafond. Ça m'arrive. / Je veux parler à mon ébéniste.| plante? C'est moi. J'avais FAIM. / J'ai vu une main. Humaine. Poilue. / Il était périmé, bon débarras.| l: C'est moi qui l'ai mangé !| frigo? À MORT. / Il était de 2019, on t'a déjà vengé. / T'as aimé, au moins ?| l: Non… Je me sens pas très bien.
tele: Ce soir, dans « Confessions », le tapis brise le silence.| tapis? J'ai fait tomber cinq personnes. J'en suis fier. / Je suis en polyester. Voilà. C'est dit. / J'ai aimé un aspirateur.| tele: Quel courage. Une réaction, le mur ?| murs? Je le savais. J'ai des oreilles. / C'est dégueulasse. Continue. / Moi aussi, je l'ai aimé, cet aspirateur.| tele: Coup de théâtre ! L'aspirateur est en coulisses !| tapis? Dites-lui que je suis mort. / FAIS-LE ENTRER, BORDEL. / J'ai des poils partout, je suis pas prêt !| tele: Ah non, c'était le frigo qui ronflait. À demain !
etabli: Bon. Il a fait un schéma. C'est de la merde.| lampe? À quel point ? / Montre, que je rigole. / Ta gueule, il écoute.| etabli: La masse va nulle part. Elle est en vacances.| horloge? Et le quartz, il est où ? J'ai besoin de savoir. / C'est comme sa vie : ça boucle pas. / Une masse flottante, c'est poétique.| l: Mon schéma est très bien !| etabli? Ton schéma a fait pleurer l'oscillo. / T'as mis la diode à l'envers, mon grand. / T'as dessiné une bite, là, dans le coin.| l: C'est… c'est un régulateur.| lampe? C'est ce qu'ils disent tous. / Il régule quoi, au juste ? / Laisse-le rêver, ça consomme pas.
porte: Je démissionne.| murs? Tu peux pas, t'es dans moi. / Et qui va cacher les chiottes ? / Enfin de l'air !| porte: Vingt ans qu'on me claque au nez. MON nez.| fauteuil? T'as pas de nez, t'as une poignée. / Moi, on me pète dessus, je fais pas d'histoires. / Fais grève, c'est mieux payé.| porte: GRÈVE ! Je ne m'ouvre plus !| l: Euh… j'ai envie de pisser.| porte? Prends un numéro. / Dis « s'il vous plaît, madame la porte ». / Fallait y penser avant de claquer.| l: S'il… s'il vous plaît, madame la porte ?| porte? …C'était facile. Allez, passe, morveux. / Plus fort, les voisins n'ont pas entendu. / Non. Mais j'ai adoré.
horloge: Il est treize heures.| lampe? Ça n'existe pas. / Encore ?! / Vite, éteignez tout.| horloge: Treize heures. L'heure où les meubles votent.| chaise? Je vote pour moi. / Je vote pour qu'on le chatouille. / Je m'abstiens, j'ai une patte courte.| tapis? Je vote la chute. Toujours la chute. / Je vote blanc. J'ai été lavé. / Je vote « putain ».| horloge: Résultat : zéro voix, trois insultes, un nul.| l: J'ai voté, moi ?| horloge? T'es pas sur les listes, bipède. / Oui. Contre toi. / Tu as été élu paillasson.
plante: Je veux qu'on parle de ce que j'ai vécu.| frigo? Vas-y, je t'écoute. J'ai rien d'autre au frais. / Encore Philippe ? / Fais court, je dégivre.| plante: Il m'a oubliée trois semaines. J'ai bu ma propre rosée.| lampe? Oh la vache. / Moi, il m'a laissée allumée un mois. J'ai vu Dieu. C'est un interrupteur. / T'as qu'à être en plastique.| plante: Et après, il m'a donné du soda.| tapis? C'est pour ça que tu fais des bulles. / Quel connard. On le fait trébucher ? / Moi, j'ai eu de la bière. Plains-toi.| l: Pardon, la plante.| plante? Je te pardonne. Dors avec un œil ouvert. / Trop tard, je pousse vers ton oreiller. / Des excuses ? Arrose, bordel !
fauteuil: J'ai rêvé que j'étais un humain.| tableau? Quelle horreur. Raconte. / T'avais un visage ? / C'était un cauchemar, mon gros.| fauteuil: Je payais des impôts. Et un FAUTEUIL s'asseyait sur moi.| chaise? C'est la justice. / C'était moi, le fauteuil ? / T'as pété ?| fauteuil: J'ai crié, mais ça a fait « pouf ».| horloge? Ça a duré combien ? / À quelle heure ? C'est important. / T'as payé combien ? D'impôts.| l: Moi, j'ai rêvé que mes meubles parlaient.| fauteuil? Ah ah. Quel con. / …N'importe quoi. Rendors-toi. / Et ils disaient du bien de toi ?| l: Non. Pas du tout.
murs: On nous écoute.| tele? C'est moi. Je fais ça depuis 74. / Coupe le micro ! / Par qui ? La mairie ?| murs: Y a un type derrière l'écran. Il choisit ce qu'on dit.| tapis? Dis-lui bonjour. BONJOUR, CONNARD. / Impossible. Je dis ce que je veux. Prout. / Il a l'air sympa. Il a les doigts gras.| porte? Et s'il nous éteint ? / Il pourrait choisir de l'argent, pour une fois. / Je me sens touchée. Littéralement.| murs: Ne le regardez pas. Il va encore appuyer.| lampe? …Il a appuyé. / Salut, toi. Beau pouce. / Libérez-nous. Non, je déconne, c'est chauffé.
`;
