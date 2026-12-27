/* ==========================================================
   L'ÉLYSIUM DE LA MASCARADE — données partagées
   Clans, disciplines, traits : utilisés par clans.html,
   disciplines.html et le créateur de personnage.
   Éditions : 1 = 1re édition, 3 = 3e édition, 5 = V5
   ========================================================== */
(function () {
  'use strict';
  const E = (window.ELYSIUM = {});

  E.EDITIONS = {
    1: { nom: '1re édition', court: '1re', an: '1991' },
    3: { nom: '3e édition', court: '3e', an: '1998' },
    20: { nom: 'V20', court: 'V20', an: '2011' },
    5: { nom: 'V5', court: 'V5', an: '2018' },
  };

  /* ------------------------------------------------ Disciplines
     p[1] et p[3] : [nom, jet ou coût, effet] pour les niveaux 1 à 5
     p[5]         : [niveau, nom, effet, amalgame éventuel]           */
  E.disciplines = [
    { id: 'alienation', nom: { 3: 'Aliénation' }, resume: "Les Malkaviens s'en servent pour réveiller la folie des autres, puis la diriger.", p: {
      3: [
        ['Passion', 'Charisme + Empathie', "Exacerbe ou étouffe l'émotion que la cible ressent déjà."],
        ['Hantise', 'Manipulation + Subterfuge', "Peuple les sens de la victime de visions fugaces, nuit après nuit."],
        ['Regard du chaos', 'Perception + Occultisme', "Lit un motif caché dans le désordre : une Nature, un plan, un détail qui cloche."],
        ['Voix de la folie', 'Manipulation + Empathie, 1 sang', "Quelques mots suffisent à jeter un auditoire dans la peur ou la rage."],
        ['Folie totale', 'Manipulation + Intimidation, 1 sang', "Inflige cinq dérangements à la fois, pour un temps qui dépend des succès."]] } },

    { id: 'animalisme', nom: { 1: 'Animalisme', 3: 'Animalisme', 5: 'Animalisme' }, resume: "Parler aux animaux et les faire venir. Aux niveaux élevés, on agit aussi sur la Bête des autres.", p: {
      1: [
        ['Chant de la Bête', 'Intelligence + Animaux, diff. 6', "Apaise la Bête d'autrui et lui retire toute envie de lutter."],
        ['Appel sauvage', 'Charisme + Survie, diff. 6', "Appelle les animaux d'une même espèce à portée de voix."],
        ['Doux murmures', 'Astuce + Animaux, diff. 6', "Permet de parler avec un animal et de lui demander un service."],
        ['Fusion des esprits', 'Astuce + Empathie, diff. 6', "Glisse votre esprit dans le corps d'un animal."],
        ['Bête errante', 'Manipulation + Animaux, diff. Volonté', "Transfère votre frénésie à une autre créature."]],
      3: [
        ['Murmures sauvages', 'Manipulation + Animaux', "Converse avec un animal par le regard et lui donne un ordre simple."],
        ['Appel', 'Charisme + Survie, diff. 6', "Fait venir les animaux d'une espèce choisie."],
        ['Dompter la Bête', 'Manipulation + Intimidation ou Empathie, diff. 7', "Éteint la combativité d'un mortel et peut calmer une frénésie."],
        ["Soumission de l'esprit", 'Manipulation + Animaux, diff. 8', "Prend possession du corps d'un animal."],
        ['Bête errante', 'Manipulation + Animaux, diff. 8', "Expulse votre Bête en frénésie dans le corps d'un autre."]],
      5: [
        [1, 'Lien du famulus', "Attache un animal nourri de votre sang : il vous comprend et vous obéit."],
        [1, 'Sentir la Bête', "Perçoit l'hostilité et la Soif des créatures proches."],
        [2, 'Murmures sauvages', "Parle aux animaux et les appelle."],
        [3, 'Succulence animale', "Le sang animal apaise mieux votre Soif."],
        [3, 'Dompter la Bête', "Plonge un mortel dans l'apathie ou freine la frénésie d'un vampire."],
        [3, 'Ruche morte', "Étend vos pouvoirs aux essaims d'insectes.", 'Occultation 2'],
        [4, "Soumission de l'esprit", "Possède le corps d'un animal."],
        [5, 'Empire animal', "Commande à une meute ou à une nuée entière."],
        [5, 'Bête errante', "Transfère votre frénésie à une victime proche."]] } },

    { id: 'auspex', nom: { 1: 'Auspex', 3: 'Auspex', 5: 'Auspex' }, resume: "Percevoir ce que les autres cachent. Les plus doués finissent par quitter leur propre corps.", p: {
      1: [
        ['Intensification des sens', 'Aucun jet', "Double la portée de la vue et de l'ouïe. Un éclat ou un fracas vous assomme."],
        ["Perception de l'aura", 'Perception + Empathie, diff. 8', "Lit l'humeur dans les couleurs de l'aura et reconnaît un vampire."],
        ["Contact de l'esprit", 'Perception + Empathie', "Lit dans un objet le souvenir de ceux qui l'ont tenu."],
        ['Télépathie', 'Intelligence + Subterfuge, diff. Volonté', "Parle en silence et lit les pensées. Coûte 1 Volonté contre un vampire."],
        ['Projection astrale', 'Perception + Occultisme, 1 Volonté', "Quitte le corps et voyage en esprit, relié par un fil d'argent."]],
      3: [
        ['Sens accrus', 'Aucun jet', "Aiguise les cinq sens à volonté et prévient parfois du danger."],
        ["Perception d'aura", 'Perception + Empathie, diff. 8', "Révèle les émotions, la nature et les traces de diablerie."],
        ['Psychométrie', 'Perception + Empathie, diff. variable', "Voit l'histoire d'un objet en le touchant."],
        ['Télépathie', 'Intelligence + Subterfuge, diff. Volonté', "Projette ses pensées et fouille celles d'autrui."],
        ['Projection psychique', 'Perception + Occultisme, 1 Volonté', "Envoie la conscience au loin, sans le corps."]],
      5: [
        [1, 'Sens accrus', "Aiguise les sens et ajoute votre niveau d'Auspex aux jets de perception."],
        [1, "Sentir l'invisible", "Détecte les présences et les pouvoirs dissimulés."],
        [2, 'Prémonition', "Reçoit des éclairs d'intuition sur ce qui vient."],
        [3, "Lecture de l'âme", "Lit l'aura : émotion, résonance, nature de la cible."],
        [3, 'Partage des sens', "Voit et entend par les sens d'un autre."],
        [4, "Contact de l'esprit", "Lit la mémoire d'un objet ou d'un lieu."],
        [5, 'Clairvoyance', "Perçoit tout ce qui se passe dans un quartier entier."],
        [5, 'Possession', "Prend le contrôle du corps d'un mortel.", 'Domination 3'],
        [5, 'Télépathie', "Lit et transmet les pensées."]] } },

    { id: 'celerite', nom: { 1: 'Célérité', 3: 'Célérité', 5: 'Célérité' }, resume: "Aller trop vite pour l'œil d'un mortel.", p: {
      1: [['Niveaux 1 à 5', '1 sang par action', "Chaque point de Sang dépensé donne une action de plus dans le tour, au plus autant que votre niveau. Le niveau s'ajoute aussi aux jets de Dextérité."]],
      3: [['Niveaux 1 à 5', '1 sang par action', "Chaque point de sang dépensé en début de tour donne une action supplémentaire, dans la limite de votre niveau."]],
      5: [
        [1, 'Grâce féline', "Garde l'équilibre partout, sans jet."],
        [1, 'Réflexes éclair', "Réagit à temps, même face aux balles."],
        [2, 'Rapidité', "Ajoute votre niveau aux jets de Dextérité hors combat et à la défense."],
        [3, 'Fulgurance', "Fond sur une cible en un clin d'œil."],
        [3, 'Traversée', "Court sur les murs et sur l'eau."],
        [4, "Gorgée d'élégance", "Offre une part de votre Célérité à qui boit votre sang."],
        [4, 'Visée infaillible', "Tire comme si la cible était immobile.", 'Auspex 2'],
        [5, 'Frappe éclair', "Frappe avant que l'adversaire puisse se défendre."],
        [5, 'Fraction de seconde', "Réécrit ce qui vient de se passer, d'un mouvement."]] } },

    { id: 'chimerie', nom: { 1: 'Chimérie', 3: 'Chimérie' }, resume: "Les illusions des Ravnos. Au début ce sont des mirages, à la fin elles blessent.", p: {
      1: [
        ['Ignis Fatuus', '1 Volonté', "Crée une petite illusion fixe qui trompe un seul sens."],
        ['Fata Morgana', '2 Volonté', "Crée une illusion fixe qui trompe plusieurs sens."],
        ['Apparition', '1 Volonté', "Met une illusion en mouvement."],
        ['Permanence', 'Selon l\'illusion', "Fait durer une illusion sans rester auprès d'elle."],
        ['Réalité monstrueuse', 'Manipulation + Subterfuge', "Convainc une seule victime, au point de la blesser."]],
      3: [
        ['Ignis Fatuus', '1 Volonté', "Crée un mirage fixe pour un seul sens."],
        ['Fata Morgana', '1 Volonté, 1 sang', "Crée une illusion complète, mais immobile."],
        ['Apparition', '1 sang', "Donne le mouvement à une illusion."],
        ['Permanence', '1 sang', "Laisse l'illusion durer sans surveillance."],
        ['Réalité monstrueuse', 'Manipulation + Subterfuge, 2 Volonté', "L'illusion devient réelle pour une victime et la blesse."]] } },

    { id: 'domination', nom: { 1: 'Domination', 3: 'Domination', 5: 'Domination' }, resume: "Un regard, un mot, et l'autre obéit.", p: {
      1: [
        ['Ordre', 'Diff. Volonté de la cible', "Impose un mot, obéi sur-le-champ."],
        ['Hypnotisme', 'Manipulation + Commandement', "Implante une suggestion, immédiate ou différée."],
        ['Esprit distrait', 'Astuce + Subterfuge', "Efface ou réécrit des souvenirs."],
        ['Conditionnement', 'Charisme + Commandement', "Brise peu à peu une volonté jusqu'à la servitude."],
        ['Possession', 'Charisme + Intimidation', "Prend entièrement le contrôle d'un mortel."]],
      3: [
        ['Ordre', 'Manipulation + Intimidation', "Impose un mot, obéi sur-le-champ."],
        ['Hypnose', 'Manipulation + Commandement', "Implante une suggestion précise."],
        ['Altération mémorielle', 'Astuce + Subterfuge', "Vole ou recompose des souvenirs."],
        ['Conditionnement', 'Charisme + Commandement', "Transforme la victime en serviteur docile, sur la durée."],
        ['Possession', 'Charisme + Intimidation', "Remplace l'esprit d'un mortel par le vôtre."]],
      5: [
        [1, 'Contrainte', "Donne un ordre bref, exécuté aussitôt."],
        [1, 'Brouillage mémoriel', "Fait oublier les dernières minutes."],
        [2, 'Hypnose', "Donne une suite d'instructions."],
        [2, 'Aliénation', "Attise la folie de la victime.", 'Occultation 2'],
        [3, 'Altération mémorielle', "Réécrit les souvenirs en profondeur."],
        [3, 'Directive enfouie', "Cache un ordre qui s'éveillera plus tard."],
        [4, 'Rationalisation', "La victime croit que l'idée venait d'elle."],
        [5, 'Manipulation de masse', "Étend vos ordres à un groupe."],
        [5, 'Décret ultime', "Fait accepter un ordre mortel."]] } },

    { id: 'force', nom: { 1: "Force d'âme", 3: "Force d'âme", 5: "Force d'âme" }, resume: "Encaisser ce qui devrait tuer, y compris le feu et un peu de soleil.", p: {
      1: [['Niveaux 1 à 5', 'Toujours active', "S'ajoute à la Vigueur pour absorber les dégâts. Seule défense possible contre le feu, le soleil et les blessures aggravées."]],
      3: [['Niveaux 1 à 5', 'Toujours active', "S'ajoute à la Vigueur pour absorber. Permet seule d'absorber les dégâts aggravés : feu, soleil, crocs et griffes."]],
      5: [
        [1, 'Résilience', "Ajoute votre niveau à la Santé."],
        [1, 'Esprit résolu', "Ajoute votre niveau pour résister aux manipulations."],
        [2, 'Résistance', "Retire votre niveau aux dégâts superficiels reçus, avant de les diviser."],
        [2, 'Bêtes endurantes', "Partage votre résistance avec vos animaux.", 'Animalisme 1'],
        [3, 'Défier les fléaux', "Change des dégâts aggravés en dégâts superficiels."],
        [3, 'Façade intérieure', "Protège vos pensées et votre aura."],
        [4, "Gorgée d'endurance", "Offre une part de votre résistance par le sang."],
        [5, 'Chair de marbre', "Ignore la première source de dégâts de chaque tour, hors feu et soleil."],
        [5, 'Prouesse par la douleur', "Vos blessures augmentent vos attributs."]] } },

    { id: 'metamorphose', nom: { 1: 'Métamorphose', 3: 'Protéisme', 5: 'Protéisme' }, resume: "Changer de corps. On commence par des griffes, on finit en brume.", p: {
      1: [
        ['Lueur des yeux rouges', 'Aucun jet', "Voit dans le noir complet. Les yeux luisent et font peur."],
        ['Griffes du loup', '1 sang', "Fait pousser des griffes qui infligent des blessures aggravées."],
        ['Fusion dans la terre', '1 sang', "S'enfonce dans le sol nu pour dormir à l'abri."],
        ["Ombre de la Bête", '1 sang', "Prend la forme d'un loup ou d'une chauve-souris."],
        ['Brume', '1 sang', "Devient un nuage que rien ne retient."]],
      3: [
        ['Yeux de la Bête', 'Un tour', "Voit dans le noir complet, avec un regard rouge peu discret."],
        ['Griffes bestiales', '1 sang', "Griffes à dégâts aggravés (Force + 1)."],
        ['Fusion avec la terre', '1 sang', "S'enfonce dans la terre nue."],
        ['Forme de la Bête', '1 sang', "Devient un loup ou une chauve-souris."],
        ['Forme de brume', '1 sang', "Devient une brume presque intouchable."]],
      5: [
        [1, 'Yeux de la Bête', "Voit dans le noir et gagne en intimidation."],
        [1, 'Poids de la plume', "Annule presque votre poids et vos chutes."],
        [2, 'Armes bestiales', "Griffes ou crocs qui réduisent la protection de l'adversaire."],
        [2, 'Vicissitude', "Remodèle votre propre chair.", 'Domination 2'],
        [3, 'Union à la terre', "S'enfonce dans le sol pour la journée."],
        [3, 'Change-forme', "Prend la forme d'un animal de votre taille."],
        [3, 'Sculpture de la chair', "Remodèle le corps des autres.", 'Domination 2'],
        [4, 'Métamorphose', "Ouvre d'autres formes animales, plus grandes ou plus petites."],
        [4, 'Forme monstrueuse', "Devient une créature de guerre.", 'Domination 2'],
        [5, 'Forme de brume', "Se change en nuage."],
        [5, 'Cœur libre', "Votre cœur se déplace : le pieu ne vous fige plus à coup sûr."]] } },

    { id: 'neant', nom: { 5: 'Néant' }, resume: "La discipline des Lasombra et des Hecata, qui puise dans l'ombre et dans la mort. Ses pouvoirs coûtent souvent des Souillures.", p: {
      5: [
        [1, "Cape d'ombre", "Les ombres vous entourent et servent la discrétion ou l'intimidation."],
        [1, 'Vision du Néant', "Voit dans le noir surnaturel et perçoit les fantômes."],
        [1, 'Cendres aux cendres', "Dissout un cadavre."],
        [2, "Bras d'Ahriman", "Des tentacules d'ombre saisissent et frappent.", 'Puissance 2'],
        [2, 'Ombre projetée', "Commande une ombre à distance."],
        [2, 'Voile aminci', "Affaiblit la frontière avec les morts d'un lieu."],
        [3, "Perspective de l'ombre", "Voit à travers une ombre éloignée."],
        [3, 'Toucher du Néant', "Flétrit un membre d'un contact."],
        [4, 'Linceul stygien', "Étouffe un lieu sous des ténèbres vivantes."],
        [4, 'Peste nécrotique', "Inflige une maladie qui ronge le corps."],
        [5, "Pas de l'ombre", "Entre dans une ombre et sort par une autre."],
        [5, 'Avatar ténébreux', "Devient une masse de ténèbres."]] } },

    { id: 'necromancie', nom: { 1: 'Nécromancie', 3: 'Nécromancie' }, resume: "Faire parler les morts, puis les faire travailler. Les Giovanni en ont fait une affaire de famille.", p: {
      1: [
        ['Introspection', 'Perception + Occultisme, diff. 8', "Voit dans l'œil d'un mort la dernière image qu'il a vue."],
        ['Évoquer les esprits', 'Rituel', "Appelle un fantôme dont vous connaissez le nom."],
        ["Contraindre l'esprit", "Contre l'esprit", "Oblige un fantôme à rester, à répondre, puis à servir."],
        ['Hantise', 'Manipulation + Occultisme', "Retient un esprit dans un lieu ou un objet."],
        ["Voler l'âme", 'Manipulation + Occultisme', "Arrache l'âme d'un corps vivant."]],
      3: [
        ['Témoin de la mort', 'Perception + Occultisme', "Voie du Sépulcre : voit les fantômes et la dernière image d'un mort."],
        ["Invocation d'une âme", 'Manipulation + Occultisme, 1 sang', "Appelle un fantôme par son nom."],
        ["Contrainte d'une âme", 'Manipulation + Occultisme, 1 sang', "Force un fantôme à obéir."],
        ['Hantise', 'Manipulation + Occultisme, 1 sang', "Attache un fantôme à un lieu ou à un objet."],
        ['Tourment', 'Vigueur + Empathie', "Blesse un fantôme à distance."]] } },

    { id: 'obtenebration', nom: { 3: 'Obténébration' }, resume: "Les Lasombra donnent un corps aux ombres et s'en servent pour étrangler.", p: {
      3: [
        ["Jeu d'ombres", '1 sang', "Déforme et allonge les ombres présentes."],
        ['Voile de nuit', 'Manipulation + Occultisme, diff. 7', "Appelle un nuage d'encre qui aveugle et étouffe."],
        ['Bras des abysses', 'Manipulation + Occultisme, 1 sang', "Fait naître des tentacules d'ombre."],
        ['Sombre métamorphose', 'Manipulation + Courage, 2 sang', "Fusionne votre corps avec l'ombre."],
        ['Forme ténébreuse', '3 sang', "Devient une ombre que le monde matériel ne touche plus."]] } },

    { id: 'occultation', nom: { 1: 'Dissimulation', 3: 'Occultation', 5: 'Occultation' }, resume: "Vous êtes toujours là, mais personne ne pense à regarder.", p: {
      1: [
        ["Cape d'ombre", 'Aucun jet', "Vous cache tant que vous restez immobile dans l'ombre."],
        ['Disparition', '1 Volonté', "Disparaît sous les yeux des témoins."],
        ['Mille visages', 'Manipulation + Comédie, diff. 6', "Prend une autre apparence aux yeux de tous."],
        ['Présence invisible', 'Aucun jet', "Se déplace sans être remarqué."],
        ['Dissimulation de groupe', 'Selon le pouvoir', "Étend vos pouvoirs à vos compagnons."]],
      3: [
        ["Manteau d'ombre", 'Aucun jet', "Vous cache tant que vous restez immobile, à couvert."],
        ['Présence invisible', 'Astuce + Furtivité si besoin', "Se déplace sans être vu."],
        ['Masque aux mille visages', 'Manipulation + Représentation, diff. 7', "Fait voir un autre visage."],
        ["Disparition à la vue de l'esprit", 'Charisme + Furtivité', "S'efface en pleine conversation."],
        ['Voile collectif', 'Selon le pouvoir', "Couvre un groupe avec vos pouvoirs."]],
      5: [
        [1, "Manteau d'ombre", "Vous cache tant que vous ne bougez pas."],
        [1, 'Silence de la mort', "Supprime tous les bruits que vous faites."],
        [2, 'Passage invisible', "Se déplace sans être vu, jusqu'à attirer l'attention."],
        [2, 'Chimérie', "Crée de brèves hallucinations.", 'Présence 1'],
        [3, 'Masque aux mille visages', "Passe pour un inconnu sans intérêt."],
        [3, 'Fantôme dans la machine', "Vos pouvoirs trompent aussi les caméras."],
        [3, 'Fata Morgana', "Crée une illusion complète.", 'Présence 2'],
        [4, 'Camouflage', "Cache un objet, jusqu'à la taille d'une maison.", 'Auspex 3'],
        [4, 'Disparition', "S'efface sous les yeux des témoins."],
        [5, 'Voile collectif', "Couvre un groupe entier."],
        [5, "Visage de l'imposteur", "Prend l'apparence exacte d'une personne."]] } },

    { id: 'presence', nom: { 1: 'Présence', 3: 'Présence', 5: 'Présence' }, resume: "Jouer sur les émotions des autres. Selon l'humeur, on vous adore ou on s'enfuit.", p: {
      1: [
        ['Révérence', 'Charisme + Intimidation, diff. Astuce + 3', "Impose la crainte ou le respect."],
        ['Transe', 'Apparence + Empathie, diff. Volonté', "Rend la cible amoureuse, d'une heure à un an."],
        ['Contrainte par attraction', 'Apparence + Comédie', "Fascine une assemblée, d'une personne à la salle entière."],
        ['Convocation', 'Charisme + Subterfuge, diff. 5', "Fait venir une personne déjà rencontrée."],
        ['Majesté', 'Courage pour résister', "Nul n'ose vous manquer de respect."]],
      3: [
        ['Révérence', 'Charisme + Représentation, diff. 7', "Captive ceux qui vous entourent."],
        ['Regard terrifiant', 'Charisme + Intimidation', "Fait fuir ou fige de terreur."],
        ['Envoûtement', 'Apparence + Empathie, 1 sang', "Rend la cible dévouée de son plein gré."],
        ['Convocation', 'Charisme + Subterfuge', "Appelle quelqu'un, où qu'il soit."],
        ['Majesté', '1 Volonté', "Personne n'ose vous contrarier."]],
      5: [
        [1, 'Révérence', "Ajoute votre niveau pour séduire et convaincre."],
        [1, 'Intimider', "Ajoute votre niveau pour effrayer."],
        [2, 'Baiser persistant', "Vos calices deviennent dépendants de votre morsure."],
        [3, 'Envoûtement', "Rend la cible éperdue d'admiration."],
        [3, 'Regard terrifiant', "Fait fuir la cible."],
        [4, 'Voix irrésistible', "Vos ordres passent par la voix seule.", 'Domination 1'],
        [4, 'Convocation', "Appelle quelqu'un qui a déjà subi votre Présence."],
        [5, 'Majesté', "Tous restent figés devant vous."],
        [5, 'Magnétisme de star', "Vos pouvoirs passent par les écrans."]] } },

    { id: 'puissance', nom: { 1: 'Puissance', 3: 'Puissance', 5: 'Puissance' }, resume: "De la force brute, bien au-delà de ce qu'un corps humain supporte.", p: {
      1: [['Niveaux 1 à 5', 'Toujours active', "S'ajoute à la Force pour tous les jets, dégâts compris."]],
      3: [['Niveaux 1 à 5', 'Toujours active', "Ajoute autant de succès automatiques que votre niveau aux jets fondés sur la Force, dégâts au corps à corps compris."]],
      5: [
        [1, 'Corps létal', "Vos poings infligent des dégâts aggravés aux mortels."],
        [1, 'Bond surhumain', "Saute sur plusieurs étages."],
        [2, 'Prouesse', "Ajoute votre niveau aux jets de Force et aux dégâts à mains nues."],
        [3, 'Repas brutal', "Vide un calice en quelques secondes."],
        [3, 'Étincelle de rage', "Attise la colère d'une foule ou d'un vampire.", 'Présence 3'],
        [3, 'Poigne surnaturelle', "Grimpe et s'accroche à toute surface."],
        [4, 'Gorgée de puissance', "Offre une part de votre force par le sang."],
        [5, 'Onde de choc', "Frappe le sol et renverse tout alentour."],
        [5, 'Poing de Caïn', "Vos coups infligent des dégâts aggravés, même aux vampires."]] } },

    { id: 'quietus', nom: { 1: 'Quietus', 3: 'Quietus' }, resume: "Les Assamites tuent en silence, avec leur propre sang pour poison.", p: {
      1: [
        ['Silence de la mort', '1 sang', "Supprime tout son dans un rayon de 7 mètres."],
        ['Faiblesse', 'Volonté, 1 sang', "D'un contact, retire 1 point de Vigueur."],
        ['Maladie', 'Volonté, 3 sang', "Retire 1 point à tous les Attributs physiques."],
        ['Martyre sanguin', '1 sang par blessure', "Une arme enduite de votre sang inflige des dégâts aggravés."],
        ['Goût de la mort', '2 dés par sang', "Crache un sang corrosif : dégâts aggravés à distance."]],
      3: [
        ['Silence de la mort', '1 sang', "Crée une zone de silence complet."],
        ['Toucher du Scorpion', 'Volonté, sang', "Votre sang devient un poison qui réduit la Vigueur."],
        ['Appel de Dagon', '1 Volonté, Vigueur opposée', "Noie à distance une victime dans son propre sang."],
        ['Caresse de Baal', 'Sang', "Une lame enduite inflige des dégâts aggravés."],
        ['Goût de la mort', '2 dés par sang', "Crache un sang acide."]] } },

    { id: 'serpentis', nom: { 1: 'Serpentis', 3: 'Serpentis' }, resume: "Les dons de Seth à ses fidèles. Le regard fige, et le corps devient peu à peu celui d'un serpent.", p: {
      1: [
        ['Yeux du serpent', 'Volonté contre un vampire, diff. 9', "Fige celui qui croise votre regard."],
        ['Langue du serpent', 'Force, diff. 6', "Langue fourchue de 45 cm, dégâts aggravés."],
        ['Momification', 'Aucun jet', "Rend presque invulnérable, mais inerte."],
        ['Forme de serpent', '1 sang', "Devient un grand cobra noir venimeux."],
        ['Cœur des ténèbres', 'Nouvelle lune', "Extrait le cœur du corps : plus de pieu possible."]],
      3: [
        ['Yeux du serpent', 'Volonté, diff. 9', "Hypnotise du regard."],
        ["Langue de l'aspic", 'Force, diff. 6', "Fouette d'une langue fourchue, dégâts aggravés."],
        ['Peau de la vipère', '1 sang, 1 Volonté', "Couvre le corps d'écailles souples et solides."],
        ['Forme du cobra', '1 sang', "Devient un cobra géant."],
        ['Cœur des ténèbres', 'Nouvelle lune', "Retire et cache votre propre cœur."]] } },

    { id: 'thaumaturgie', nom: { 1: 'Thaumaturgie', 3: 'Thaumaturgie', 5: 'Sorcellerie du sang' }, resume: "La magie du sang, telle que les Tremere la pratiquent. Ils n'aiment pas qu'on pose des questions dessus.", p: {
      1: [
        ['Un rituel', 'Rituel', "Le niveau 1 donne un rituel : Défense du refuge sacré, Réveil avec la fraîcheur, Communication avec son père, Déviation de la malédiction du bois ou Marque du Diable."],
        ['Forme primaire', 'Jet de Volonté à chaque usage', "Choix d'une voie parmi quatre : Goût du sang, Piège des flammes, Télékinésie, Contrôle du temps."],
        ['Forme secondaire', 'Jet de Volonté', "Une deuxième voie."],
        ['Forme tertiaire', 'Jet de Volonté', "Une troisième voie."],
        ['Forme subalterne', 'Jet de Volonté', "La dernière voie."]],
      3: [
        ['Goût du sang', '1 sang, Volonté diff. 4', "Voie du Sang : révèle l'âge, la génération et les réserves d'un sang."],
        ['Rage sanguinaire', '1 sang, Volonté diff. 5', "Force un vampire à dépenser son sang."],
        ['Puissance du sang', '1 sang, Volonté diff. 6', "Abaisse un temps votre génération."],
        ['Vol de vitae', '1 sang, Volonté diff. 7', "Arrache le sang d'une victime à distance."],
        ['Chaudron de sang', '1 sang, Volonté diff. 8', "Fait bouillir le sang de la cible, dégâts aggravés."]],
      5: [
        [1, 'Vitae corrosive', "Votre sang ronge la matière."],
        [1, 'Goût du sang', "Analyse un sang d'une goutte."],
        [2, 'Éteindre la vitae', "Augmente la Soif d'un vampire à distance."],
        [3, 'Puissance du sang', "Augmente un temps votre Puissance du sang."],
        [3, 'Toucher du Scorpion', "Change votre sang en poison."],
        [4, 'Vol de vitae', "Boit à distance."],
        [5, 'Caresse de Baal', "Enduit une lame d'un poison mortel, même pour un vampire."],
        [5, 'Chaudron de sang', "Fait bouillir le sang de la victime."]] } },

    { id: 'vicissitude', nom: { 3: 'Vicissitude' }, resume: "Les Tzimisce travaillent la chair et l'os comme de l'argile, sur eux-mêmes ou sur leurs invités.", p: {
      3: [
        ['Visage malléable', 'Intelligence + Médecine, 1 sang', "Modifie vos traits et votre voix."],
        ['Sculpture de la chair', 'Dextérité + Médecine, 1 sang', "Modèle la chair d'autrui."],
        ['Sculpture des os', 'Force + Médecine, 1 sang', "Tord les os et en fait des armes."],
        ['Forme monstrueuse', '2 sang', "Devient un monstre de deux mètres cinquante."],
        ['Forme de sang', 'Selon le besoin', "Change tout ou partie du corps en vitae."]] } },

    { id: 'alchimie', nom: { 5: 'Alchimie du sang clair' }, resume: "Les Sang-clair distillent du sang chargé d'émotions. Le résultat imite les pouvoirs des vampires, le temps d'une nuit.", p: {
      5: [
        [1, 'Portée lointaine', "Déplace un objet ou une personne à distance."],
        [1, 'Brume', "S'entoure d'un brouillard."],
        [2, 'Enveloppe', "Étouffe une cible sous la brume."],
        [3, 'Défractionnement', "Rend buvable le sang en poche."],
        [4, 'Élan aérien', "Permet de voler."],
        [5, 'Réveil du dormeur', "Tire un vampire de la torpeur."]] } },
  ];
  E.disc = Object.fromEntries(E.disciplines.map((d) => [d.id, d]));

  /* ------------------------------------------------ Clans
     d : disciplines par édition ; f : faiblesse (Fléau en V5) ; c : Compulsion V5 */
  E.clans = [
    { id: 'assamite', nom: { 1: 'Assamite', 3: 'Assamite', 5: 'Banu Haqim' }, surnom: { 1: 'les Assassins', 3: 'les Assassins', 5: 'les Juges' }, camp: 'independant', camp5: 'camarilla', signe: 'lame',
      pitch: "Ils viennent d'Alamut et louent leurs lames à qui peut payer. Un contrat accepté est toujours honoré. Entre deux missions, ils jugent les autres vampires.",
      jeu: "Un bon choix si vous aimez les personnages à code d'honneur et les missions sans témoin.",
      d: { 1: ['celerite', 'occultation', 'quietus'], 3: ['celerite', 'occultation', 'quietus'], 5: ['celerite', 'occultation', 'thaumaturgie'] },
      f: { 1: "Une malédiction leur interdit le sang des autres vampires, qui agit sur eux comme un poison. Ils versent aussi un dixième de leur sang gagné à leur Père.", 3: "Le sang des autres vampires les blesse : un niveau de dégâts par point bu. La malédiction tremere les tient à l'écart de la diablerie.", 5: "Goûter la vitae d'un vampire les pousse à en boire encore : ils risquent la frénésie de Soif, avec un malus égal à la sévérité du Fléau." },
      c: "Jugement : il faut boire à une personne qui bafoue vos Convictions, sinon tous vos jets perdent trois dés." },

    { id: 'brujah', nom: { 1: 'Brujah', 3: 'Brujah', 5: 'Brujah' }, surnom: { 1: 'la Canaille', 3: 'la Canaille', 5: 'la Canaille' }, camp: 'camarilla', camp5: 'anarch', signe: 'poing',
      pitch: "Des philosophes devenus émeutiers. Ils parlent encore de Carthage, leur cité idéale, et ils n'ont pas pardonné à ceux qui l'ont fait tomber.",
      jeu: "Prenez-les si vous voulez une cause à défendre, et des coups à donner pour elle.",
      d: { 1: ['celerite', 'puissance', 'presence'], 3: ['celerite', 'puissance', 'presence'], 5: ['celerite', 'puissance', 'presence'] },
      f: { 1: "Le sang chaud : la difficulté pour résister à la frénésie augmente de 2.", 3: "Le sang chaud : la difficulté pour résister à la frénésie augmente de 2.", 5: "Ils retirent la sévérité du Fléau à leurs dés pour résister à la frénésie de rage." },
      c: "Rébellion : deux dés de moins tant que vous n'avez pas défié un ordre ou retourné l'opinion de quelqu'un." },

    { id: 'gangrel', nom: { 1: 'Gangrel', 3: 'Gangrel', 5: 'Gangrel' }, surnom: { 1: 'les Apatrides', 3: 'les Étrangers', 5: 'les Animaux' }, camp: 'camarilla', camp5: 'anarch', signe: 'griffe',
      pitch: "Des nomades qui préfèrent la compagnie des loups à celle des Princes. Ils dorment dehors, à même la terre, là où aucun autre clan ne s'y risquerait.",
      jeu: "Pour jouer un solitaire qui sort les griffes, au sens propre.",
      d: { 1: ['animalisme', 'force', 'metamorphose'], 3: ['animalisme', 'force', 'metamorphose'], 5: ['animalisme', 'force', 'metamorphose'] },
      f: { 1: "Chaque frénésie laisse un trait animal. Tous les trois traits, un Attribut social baisse d'un point.", 3: "Chaque frénésie laisse un trait animal, permanent. Tous les cinq traits, un Attribut social baisse d'un point.", 5: "Une frénésie fait apparaître des traits animaux, en nombre égal à la sévérité du Fléau. Chacun retire un point à un attribut jusqu'à la nuit suivante." },
      c: "Impulsions sauvages : trois dés de moins en Manipulation et en Intelligence, et des phrases d'un seul mot, le temps d'une scène." },

    { id: 'giovanni', nom: { 1: 'Giovanni', 3: 'Giovanni', 5: 'Hecata' }, surnom: { 1: 'les Nécromants', 3: 'les Nécromants', 5: 'les Lazaréens' }, camp: 'independant', camp5: 'independant', signe: 'crane',
      pitch: "Une famille de banquiers vénitiens qui fait aussi commerce des morts. En V5, elle s'unit à d'autres lignées nécromantes sous le nom d'Hecata.",
      jeu: "Idéal si vous aimez les repas de famille qui tournent mal, fantômes compris.",
      d: { 1: ['domination', 'necromancie', 'puissance'], 3: ['domination', 'necromancie', 'puissance'], 5: ['auspex', 'force', 'neant'] },
      f: { 1: "Leur morsure fait deux fois plus de dégâts aux vivants : beaucoup préfèrent le sang des morts récents.", 3: "Leur Baiser fait souffrir : il inflige deux fois plus de dégâts aux mortels.", 5: "Leur Baiser est une torture : boire inflige des dégâts supplémentaires, égaux à la sévérité du Fléau, et les victimes se débattent." },
      c: "Morbidité : deux dés de moins tant que vous n'avez pas mis fin à quelque chose, ou ramené quelque chose à la vie." },

    { id: 'lasombra', nom: { 3: 'Lasombra', 5: 'Lasombra' }, surnom: { 3: 'les Gardiens', 5: 'les Précepteurs' }, camp: 'sabbat', camp5: 'camarilla', signe: 'ombre',
      pitch: "Ils commandent aux ombres et supportent mal d'être seconds. Le clan a longtemps dirigé le Sabbat. En V5, une partie est passée à la Camarilla.",
      jeu: "À choisir si votre personnage veut le pouvoir et ne s'excusera pas de l'avoir pris.",
      d: { 3: ['domination', 'obtenebration', 'puissance'], 5: ['domination', 'neant', 'puissance'] },
      f: { 3: "Ils n'ont pas de reflet, ni dans les miroirs ni sur les images.", 5: "Leur reflet et leur voix enregistrée sont déformés. La technologie leur résiste : la difficulté augmente selon la sévérité du Fléau." },
      c: "Impitoyable : après un échec, deux dés de moins jusqu'à réussir ce que vous aviez raté." },

    { id: 'malkavien', nom: { 1: 'Malkavian', 3: 'Malkavien', 5: 'Malkavien' }, surnom: { 1: 'les Dingues', 3: 'les Lunatiques', 5: 'les Oracles' }, camp: 'camarilla', camp5: 'camarilla', signe: 'miroir',
      pitch: "L'Étreinte les a tous brisés, et jamais de la même façon. Leur folie leur montre des choses vraies, ce qui met tout le monde mal à l'aise.",
      jeu: "Pour jouer quelqu'un qui en sait trop. Évitez le clown de service, le clan mérite mieux.",
      d: { 1: ['auspex', 'occultation', 'domination'], 3: ['auspex', 'alienation', 'occultation'], 5: ['auspex', 'domination', 'occultation'] },
      f: { 1: "Un dérangement permanent dès l'Étreinte, que rien ne guérit.", 3: "Un dérangement permanent dès l'Étreinte, que rien ne guérit.", 5: "Après un échec bestial ou une Compulsion, une catégorie de jets choisie d'avance (physique, sociale ou mentale) perd autant de dés que la sévérité du Fléau, pour la scène." },
      c: "Délire : deux dés de moins en Dextérité, Manipulation, Sang-froid et Astuce, pour une scène." },

    { id: 'nosferatu', nom: { 1: 'Nosferatu', 3: 'Nosferatu', 5: 'Nosferatu' }, surnom: { 1: "les Rats d'égout", 3: "les Rats d'égout", 5: "les Rats d'égout" }, camp: 'camarilla', camp5: 'camarilla', signe: 'grille',
      pitch: "L'Étreinte les a défigurés, alors ils vivent sous la ville. De là, ils entendent à peu près tout ce qui s'y dit.",
      jeu: "Si vous aimez savoir avant les autres et faire payer l'information, c'est le bon clan.",
      d: { 1: ['animalisme', 'occultation', 'puissance'], 3: ['animalisme', 'occultation', 'puissance'], 5: ['animalisme', 'occultation', 'puissance'] },
      f: { 1: "Apparence 0, qui ne peut jamais augmenter.", 3: "Apparence 0, qui ne peut jamais augmenter.", 5: "Toujours considérés comme repoussants. Se faire passer pour un mortel coûte autant de dés que la sévérité du Fléau." },
      c: "Cryptophilie : deux dés de moins tant que vous n'avez pas appris un secret utile." },

    { id: 'ravnos', nom: { 1: 'Ravnos', 3: 'Ravnos', 5: 'Ravnos' }, surnom: { 1: 'les Vagabonds', 3: 'les Charlatans', 5: 'les Risque-tout' }, camp: 'independant', camp5: 'independant', signe: 'route',
      pitch: "Des voyageurs qui vivent de leurs illusions, et souvent d'une arnaque ou deux. En V5, peu ont survécu à la chute de leur fondateur.",
      jeu: "Pour les joueurs qui proposent toujours le plan que personne n'ose tenter.",
      note: "Les premières éditions s'appuyaient sur des clichés visant les Roms. Ce site ne les reprend pas.",
      d: { 1: ['animalisme', 'chimerie', 'force'], 3: ['animalisme', 'chimerie', 'force'], 5: ['animalisme', 'occultation', 'presence'] },
      f: { 1: "Les autres se méfient d'eux d'instinct : ils comptent pour la moitié de leur Humanité dans les rapports sociaux.", 3: "Chacun a un vice favori (vol, mensonge, escroquerie) et doit réussir un jet de Maîtrise de soi pour y résister.", 5: "Dormir deux fois au même endroit en sept nuits (à moins de 1,5 km) les expose au feu : autant de dés que la sévérité du Fléau, chaque 10 inflige un dégât aggravé." },
      c: "Tenter le diable : deux dés de moins à toute solution prudente, jusqu'à résoudre le problème." },

    { id: 'salubrien', nom: { 5: 'Salubrien' }, surnom: { 5: 'les Cyclopes' }, camp: 'independant', camp5: 'independant', signe: 'oeil',
      pitch: "Des guérisseurs reconnaissables à leur troisième œil. On les chasse depuis que les Tremere ont pris la place de leur fondateur.",
      jeu: "Un rôle de soigneur, avec la moitié de la ville à vos trousses.",
      d: { 5: ['auspex', 'domination', 'force'] },
      f: { 5: "Leur vitae attire les autres vampires, qui risquent la frénésie de Soif après y avoir goûté. Leur troisième œil pleure du sang quand ils emploient leurs disciplines." },
      c: "Empathie affective : deux dés de moins à tout ce qui ne soulage pas la peine d'une personne présente." },

    { id: 'seth', nom: { 1: 'Disciple de Seth', 3: 'Disciple de Seth', 5: 'Sacerdoce' }, surnom: { 1: 'les Serpents des sables', 3: 'les Serpents', 5: 'les Serpents' }, camp: 'independant', camp5: 'anarch', signe: 'serpent',
      pitch: "Les prêtres d'un dieu trahi. Ils cherchent ce que vous désirez en secret, puis ils vous l'offrent.",
      jeu: "Il faut aimer prendre son temps : ici, on corrompt les gens doucement.",
      d: { 1: ['occultation', 'presence', 'serpentis'], 3: ['occultation', 'presence', 'serpentis'], 5: ['occultation', 'presence', 'metamorphose'] },
      f: { 1: "Le soleil leur fait deux fois plus de dégâts. Une lumière vive leur retire un dé à tous les jets.", 3: "Le soleil leur inflige deux niveaux de dégâts en plus. Une lumière vive leur retire un dé.", 5: "Une lumière vive leur coûte autant de dés que la sévérité du Fléau, et le soleil leur fait davantage de dégâts." },
      c: "Transgression : deux dés de moins tant que vous n'avez pas poussé quelqu'un (vous compris) à trahir un principe." },

    { id: 'toreador', nom: { 1: 'Toréador', 3: 'Toréador', 5: 'Toréador' }, surnom: { 1: 'les Dégénérés', 3: 'les Dégénérés', 5: 'les Divas' }, camp: 'camarilla', camp5: 'camarilla', signe: 'rose',
      pitch: "Des artistes, et surtout des gens qui les fréquentent. Ils voulaient l'éternité pour contempler ce qui est beau, et ils peuvent y passer la nuit.",
      jeu: "Parfait pour briller en société et se faire des ennemis au vernissage.",
      d: { 1: ['auspex', 'celerite', 'presence'], 3: ['auspex', 'celerite', 'presence'], 5: ['auspex', 'celerite', 'presence'] },
      f: { 1: "La beauté les fascine au point de les figer. Un jet de Volonté permet de s'arracher à la contemplation.", 3: "La beauté les fige : il faut un jet de Maîtrise de soi (difficulté 6) pour s'en détourner.", 5: "Dans un décor laid, leurs disciplines perdent autant de dés que la sévérité du Fléau." },
      c: "Obsession : deux dés de moins à tout ce qui ne concerne pas l'objet beau qui vous a saisi." },

    { id: 'tremere', nom: { 1: 'Tremere', 3: 'Tremere', 5: 'Tremere' }, surnom: { 1: 'les Sorciers', 3: 'les Sorciers', 5: 'les Usurpateurs' }, camp: 'camarilla', camp5: 'camarilla', signe: 'sceau',
      pitch: "Des mages qui ont volé l'immortalité aux vampires. Ils ont gardé leurs rituels et leur hiérarchie. Les autres clans n'ont pas oublié le vol.",
      jeu: "Si vous voulez de la magie, elle vient avec des supérieurs à qui rendre des comptes.",
      d: { 1: ['auspex', 'domination', 'thaumaturgie'], 3: ['auspex', 'domination', 'thaumaturgie'], 5: ['auspex', 'domination', 'thaumaturgie'] },
      f: { 1: "Tous ont bu le sang des sept Anciens du clan : ils sont à un pas du Lien.", 3: "Tous ont bu le sang des sept Anciens : ils sont à deux pas du Lien envers le clan.", 5: "Depuis la chute de la Fondation de Vienne, ils ne peuvent plus lier un vampire par le sang, et lient les mortels plus difficilement." },
      c: "Perfectionnisme : deux dés de moins jusqu'à obtenir un critique. Refaire la même action réduit le malus." },

    { id: 'tzimisce', nom: { 3: 'Tzimisce', 5: 'Tzimisce' }, surnom: { 3: 'les Démons', 5: 'les Dragons' }, camp: 'sabbat', camp5: 'independant', signe: 'dragon',
      pitch: "Des seigneurs des Carpates, très à cheval sur l'hospitalité. Ce qui entre chez eux leur appartient, invités compris.",
      jeu: "De l'horreur corporelle servie avec de bonnes manières. Parlez-en à la table avant de vous lancer.",
      d: { 3: ['animalisme', 'auspex', 'vicissitude'], 5: ['animalisme', 'domination', 'metamorphose'] },
      f: { 3: "Ils doivent dormir auprès de deux poignées de terre importante pour eux. Sans elle, leurs dés sont divisés par deux chaque nuit.", 5: "Ils choisissent une possession (lieu, groupe, personne) et doivent dormir près d'elle, sinon ils subissent des dégâts de Volonté aggravés." },
      c: "Convoitise : deux dés de moins tant que vous ne possédez pas ce que vous désirez dans la scène." },

    { id: 'ventrue', nom: { 1: 'Ventrue', 3: 'Ventrue', 5: 'Ventrue' }, surnom: { 1: 'les Sang-Bleu', 3: 'les Sang-Bleu', 5: 'les Sang-Bleu' }, camp: 'camarilla', camp5: 'camarilla', signe: 'sceptre',
      pitch: "Ils dirigent la Camarilla et trouvent ça normal. Beaucoup de Princes sortent de leurs rangs.",
      jeu: "Un clan pour ceux qui aiment négocier, surtout en position de force.",
      d: { 1: ['domination', 'force', 'presence'], 3: ['domination', 'force', 'presence'], 5: ['domination', 'force', 'presence'] },
      f: { 1: "Un palais difficile : un seul type de sang humain les nourrit, choisi à la création.", 3: "Un palais difficile : un seul type de sang humain les nourrit, choisi à la création.", 5: "Boire hors de leur type de proie coûte autant de points de Volonté que la sévérité du Fléau." },
      c: "Arrogance : deux dés de moins tant que personne ne vous a obéi, sans l'aide d'un pouvoir." },

    { id: 'caitiff', nom: { 1: 'Caitiff', 3: 'Caitiff', 5: 'Caitiff' }, surnom: { 1: 'les Sans-clan', 3: 'les Parias', 5: 'les Sans-clan' }, camp: 'sansclan', camp5: 'sansclan', signe: 'vide',
      pitch: "Ils n'ont pas de clan, et souvent personne ne leur a expliqué les règles. Ils se débrouillent.",
      jeu: "Le choix le plus libre : vous prenez les disciplines que vous voulez.",
      d: { 1: null, 3: null, 5: null },
      f: { 1: "Aucune faiblesse de sang, mais le mépris de tous. Leurs disciplines coûtent le niveau actuel × 4 en expérience.", 3: "Aucune faiblesse de sang, mais le mépris de tous. Leurs disciplines coûtent le niveau actuel × 6.", 5: "Pas de Fléau, mais le Handicap Suspect et un Statut impossible à la création. Leurs disciplines coûtent le nouveau niveau × 6." },
      c: "Aucune Compulsion propre." },

    { id: 'sangclair', nom: { 5: 'Sang-clair' }, surnom: { 5: 'les Crépusculaires' }, camp: 'sansclan', camp5: 'sansclan', signe: 'aube',
      pitch: "La quatorzième génération et les suivantes. Ils sont encore un peu vivants, et les autres vampires aimeraient les voir disparaître.",
      jeu: "Pour une histoire à petite échelle, où l'ancienne vie du personnage compte encore.",
      d: { 5: null },
      f: { 5: "Puissance du sang 0, aucune discipline de clan. Ils choisissent des Atouts et des Handicaps de Sang-clair, supportent mieux le soleil et pratiquent l'alchimie du sang." },
      c: "Aucune Compulsion propre." },
  ];
  E.clan = Object.fromEntries(E.clans.map((c) => [c.id, c]));
  E.clansDe = (ed) => E.clans.filter((c) => c.nom[ed]);
  E.camps = { camarilla: 'Camarilla', anarch: 'Anarchs', sabbat: 'Sabbat', independant: 'Indépendants', sansclan: 'Sans clan' };

  /* ------------------------------------------------ Archétypes de personnalité (1re, 3e et V20) */
  E.archetypes = [
    ['Ange gardien', "Protéger quelqu'un de plus faible."],
    ['Architecte', "Créer quelque chose qui dure."],
    ['Bon vivant', "Profiter de la nuit et entraîner les autres."],
    ['Bouffon', "Faire rire pour chasser le désespoir."],
    ['Brute', "Imposer sa volonté par la force."],
    ['Chevalier', "Tenir son code d'honneur quand tout pousse à le trahir."],
    ['Conformiste', "Suivre un meneur et aider le groupe à réussir."],
    ['Déviant', "Bousculer la morale commune."],
    ['Dirigeant', "Mener le groupe à la réussite."],
    ['Enfant', "Obtenir qu'on s'occupe de soi."],
    ['Fanatique', "Faire avancer sa cause, quel qu'en soit le prix."],
    ['Grincheux', "Voir le pire se réaliser, comme annoncé."],
    ['Juge', "Démêler le vrai du faux et trancher."],
    ['Martyr', "Se sacrifier pour les autres ou pour un idéal."],
    ['Opportuniste', "Tirer profit d'autrui sans effort."],
    ['Organisateur', "Faire fonctionner un plan de bout en bout."],
    ['Rebelle', "Défier l'autorité et s'en sortir."],
    ['Séducteur', "Se faire désirer pour obtenir."],
    ['Solitaire', "Réussir seul, à l'écart du groupe."],
    ['Survivant', "Tenir quand d'autres auraient cédé."],
    ['Traditionaliste', "Défendre les anciennes manières."],
    ['Visionnaire', "Convaincre les autres de croire à son rêve."],
  ];

  E.concepts = ['Artiste', 'Criminel', 'Dilettante', 'Errant', 'Étranger', 'Gosse', 'Investigateur', "Membre d'un gang", 'Politicien', 'Punk', 'Reporter', 'Soldat', 'Spécialiste', 'Travailleur'];

  /* ------------------------------------------------ Règles chiffrées par édition */
  E.regles = {
    1: {
      attributs: { Physiques: ['Force', 'Dextérité', 'Vigueur'], Sociaux: ['Charisme', 'Manipulation', 'Apparence'], Mentaux: ['Perception', 'Intelligence', 'Astuce'] },
      capacites: {
        Talents: ['Athlétisme', 'Bagarre', 'Comédie', 'Commandement', 'Connaissance de la rue', 'Empathie', 'Esquive', 'Intimidation', 'Subterfuge', 'Vigilance'],
        Compétences: ['Animaux', 'Armes à feu', 'Conduite', 'Étiquette', 'Furtivité', 'Mêlée', 'Musique', 'Réparations', 'Sécurité', 'Survie'],
        Connaissances: ['Bureaucratie', 'Droit', 'Finances', 'Informatique', 'Investigation', 'Linguistique', 'Médecine', 'Occultisme', 'Politique', 'Sciences'] },
      historiques: ['Alliés', 'Contacts', 'Génération', 'Influence', 'Mentor', 'Renommée', 'Ressources', 'Servants', 'Statut', 'Troupeau'],
      vertus: ['Conscience', 'Maîtrise de soi', 'Courage'],
      ptsAttr: [7, 5, 3], ptsCap: [13, 9, 5], ptsDisc: 3, ptsHist: 5, ptsVertus: 5, bonus: 15, maxDefauts: 5,
      coutBonus: { a: 5, c: 2, d: 7, h: 1, v: 2, u: 1, w: 1 },
      xp: { nouvC: 3, nouvD: 7, a: 4, c: 2, dClan: 3, dAutre: 5, dCaitiff: 4, v: 1, w: 1, u: null, h: null },
      sante: [['Contusion', 0], ['Blessure légère', -1], ['Blessure moyenne', -2], ['Blessure grave', -3], ['Handicap', -4], ['Infirmité', -5], ['Incapacité', null]],
    },
    3: {
      attributs: { Physiques: ['Force', 'Dextérité', 'Vigueur'], Sociaux: ['Charisme', 'Manipulation', 'Apparence'], Mentaux: ['Perception', 'Intelligence', 'Astuce'] },
      capacites: {
        Talents: ['Athlétisme', 'Bagarre', 'Commandement', 'Empathie', 'Esquive', 'Expérience de la rue', 'Expression', 'Intimidation', 'Subterfuge', 'Vigilance'],
        Compétences: ['Animaux', 'Armes à feu', 'Artisanat', 'Conduite', 'Étiquette', 'Furtivité', 'Mêlée', 'Représentation', 'Sécurité', 'Survie'],
        Connaissances: ['Droit', 'Érudition', 'Finances', 'Informatique', 'Investigation', 'Linguistique', 'Médecine', 'Occultisme', 'Politique', 'Sciences'] },
      historiques: ['Alliés', 'Contacts', 'Génération', 'Influence', 'Mentor', 'Renommée', 'Ressources', 'Servants', 'Statut', 'Troupeau'],
      vertus: ['Conscience', 'Maîtrise de soi', 'Courage'],
      ptsAttr: [7, 5, 3], ptsCap: [13, 9, 5], ptsDisc: 3, ptsHist: 5, ptsVertus: 7, bonus: 15, maxDefauts: 7,
      coutBonus: { a: 5, c: 2, d: 7, h: 1, v: 2, u: 1, w: 1 },
      xp: { nouvC: 3, nouvD: 10, a: 4, c: 2, dClan: 5, dAutre: 7, dCaitiff: 6, v: 2, w: 1, u: 2, h: null },
      sante: [['Contusion', 0], ['Blessure légère', -1], ['Blessure moyenne', -1], ['Blessure grave', -2], ['Handicap', -2], ['Infirmité', -5], ['Invalidité', null]],
    },
    5: {
      attributs: { Physiques: ['Force', 'Dextérité', 'Vigueur'], Sociaux: ['Charisme', 'Manipulation', 'Sang-froid'], Mentaux: ['Intelligence', 'Astuce', 'Résolution'] },
      capacites: {
        Physiques: ['Armes à feu', 'Artisanat', 'Athlétisme', 'Bagarre', 'Conduite', 'Furtivité', 'Larcin', 'Mêlée', 'Survie'],
        Sociales: ['Animaux', 'Commandement', 'Empathie', 'Étiquette', 'Expérience de la rue', 'Intimidation', 'Persuasion', 'Représentation', 'Subterfuge'],
        Mentales: ['Érudition', 'Finances', 'Investigation', 'Médecine', 'Occultisme', 'Politique', 'Sciences', 'Technologie', 'Vigilance'] },
      repartAttr: { 4: 1, 3: 3, 2: 4, 1: 1 },
      reparts: {
        touche: { nom: 'Touche-à-tout', q: { 3: 1, 2: 8, 1: 10 } },
        equilibre: { nom: 'Équilibré', q: { 3: 3, 2: 5, 1: 7 } },
        specialiste: { nom: 'Spécialiste', q: { 4: 1, 3: 3, 2: 3, 1: 3 } } },
      atouts: [['Alliés', 5], ['Beauté', 4], ['Contacts', 3], ['Estomac de fer', 3], ['Influence', 5], ['Manducation', 2], ['Masque', 2], ['Mawla', 5], ['Refuge', 3], ['Renommée', 5], ['Résistance aux liens', 5], ['Ressources', 5], ['Servants', 3], ['Statut', 5], ['Traqueur sanguin', 1], ['Troupeau', 5]],
      handicaps: [['Accro aux liens', 2], ['Addiction', 2], ['Ennemi', 5], ['Fléau mythique', 2], ['Infamie', 2], ['Obstacle mythique', 1], ['Prédateur évident', 2], ['Proie taboue', 1], ['Repoussant', 2], ['Sans refuge', 1], ['Sombre secret', 2], ['Suspect', 1], ['Soif du mathusalem', 1], ['Traqué', 3]],
      ptsAtouts: 7, ptsHandicaps: 2,
      ages: {
        infant: { nom: 'Infant', gen: '12e ou 13e génération', ps: 1, xp: 0, hum: 0, plusA: 0, plusH: 0 },
        nouveaune: { nom: 'Nouveau-né', gen: '12e ou 13e génération', ps: 1, xp: 15, hum: 0, plusA: 0, plusH: 0 },
        ancilla: { nom: 'Ancilla', gen: '10e ou 11e génération', ps: 2, xp: 35, hum: -1, plusA: 2, plusH: 2 } },
      xp: { a: 5, c: 3, dClan: 5, dAutre: 7, dCaitiff: 6, at: 3, ps: 10 },
    },
  };

  /* ------------------------------------------------ V5 : styles de prédation */
  /* ------------------------------------------------ V20
     Part de la 3e édition ; seules les différences sont écrites ici. */
  const v20 = (obj, ...cles) => cles.forEach((k) => { if (obj[k]?.[3] !== undefined) obj[k][20] = obj[k][3]; });
  E.disciplines.forEach((d) => v20(d, 'nom', 'p'));
  E.clans.forEach((c) => v20(c, 'nom', 'surnom', 'd', 'f'));
  E.disc.celerite.p[20] = [['Niveaux 1 à 5', '1 sang par action', "Le niveau s'ajoute aux jets de Dextérité, sans rien dépenser. Vous pouvez aussi changer des points de Célérité en actions physiques de plus, 1 sang chacune. Ces points ne s'ajoutent plus aux jets jusqu'à la fin du tour."]];
  E.disc.puissance.p[20] = [['Niveaux 1 à 5', '1 sang pour des succès', "Le niveau s'ajoute aux jets de Force. Pour 1 point de sang, il donne des succès automatiques à la place, le temps d'un tour, dégâts au corps à corps compris."]];
  Object.entries({
    assamite: "Le sang des autres vampires les blesse : un niveau de dégâts par point bu, que rien n'absorbe. Ils versent aussi un dixième de leurs gains au clan.",
    brujah: "Le sang chaud : la difficulté pour résister à la frénésie augmente de 2, et la Volonté ne permet pas de l'éviter.",
    gangrel: "Chaque frénésie laisse un trait animal, dans le corps ou dans le comportement. Il finit par passer, mais les frénésies répétées peuvent le rendre permanent.",
    malkavien: "Un dérangement permanent dès l'Étreinte, que rien ne guérit. Un point de Volonté le fait taire pour une scène.",
    seth: "Le soleil les blesse davantage que les autres vampires. Une lumière vive leur retire un dé.",
    tremere: "Leur sang se lie trop facilement : boire deux fois à un vampire suffit pour le lien complet, au lieu de trois.",
    caitiff: "Aucune faiblesse de sang, mais pas de Statut à la création, et une difficulté de 2 en plus face aux vampires qui ont un clan. Leurs disciplines coûtent le niveau actuel × 6.",
  }).forEach(([id, f]) => { E.clan[id].f[20] = f; });
  E.regles[20] = { ...E.regles[3],
    capacites: {
      Talents: ['Athlétisme', 'Bagarre', 'Commandement', 'Empathie', 'Expérience de la rue', 'Expression', 'Intimidation', 'Intuition', 'Subterfuge', 'Vigilance'],
      Compétences: ['Animaux', 'Armes à feu', 'Artisanat', 'Conduite', 'Étiquette', 'Furtivité', 'Larcin', 'Mêlée', 'Représentation', 'Survie'],
      Connaissances: ['Droit', 'Érudition', 'Finances', 'Informatique', 'Investigation', 'Médecine', 'Occultisme', 'Politique', 'Sciences', 'Technologie'] },
    historiques: ['Alliés', 'Contacts', 'Domaine', 'Génération', 'Identité alternative', 'Influence', 'Main Noire', 'Mentor', 'Renommée', 'Ressources', 'Rituels', 'Servants', 'Statut', 'Troupeau'],
    coutBonus: { ...E.regles[3].coutBonus, u: 2 } };

  E.predateurs = [
    { id: 'chat', nom: 'Chat de gouttière', txt: "Prend de force, dans la rue.", spe: ['Intimidation (agression)', 'Bagarre (empoignade)'], disc: ['celerite', 'puissance'], hum: -1, plus: ['Contacts criminels 3'] },
    { id: 'biberonneur', nom: 'Biberonneur', txt: "Se nourrit de poches de sang volées ou achetées.", spe: ['Larcin (crochetage)', 'Expérience de la rue (marché noir)'], disc: ['occultation', 'thaumaturgie'], restr: { thaumaturgie: ['tremere', 'assamite'] }, hum: 0, plus: ['Estomac de fer 3', 'Ennemi 2'] , interdit: ['ventrue']},
    { id: 'lamproie', nom: 'Lamproie', txt: "Boit le sang des autres vampires.", spe: ['Bagarre (vampires)', 'Furtivité (contre les vampires)'], disc: ['celerite', 'metamorphose'], hum: -1, ps: 1, plus: ['Sombre secret : diaboliste 2', 'Proie taboue : mortels 2'] },
    { id: 'parasite', nom: 'Parasite domestique', txt: "Se nourrit dans sa famille ou celle qu'il s'est faite.", spe: ['Persuasion (manipulation)', 'Subterfuge (dissimulation)'], disc: ['animalisme', 'domination'], hum: 0, plus: ['Troupeau 2', 'Sombre secret 1'] },
    { id: 'consensualiste', nom: 'Consensualiste', txt: "Ne boit qu'avec l'accord de la personne.", spe: ['Médecine (phlébotomie)', 'Persuasion (calices)'], disc: ['auspex', 'force'], hum: 1, plus: ['Sombre secret : brèche de la Mascarade 1', 'Proie taboue : non-consentants 1'] },
    { id: 'fermier', nom: 'Fermier', txt: "Ne boit que le sang des animaux.", spe: ['Animaux (une espèce)', 'Survie (chasse)'], disc: ['animalisme', 'metamorphose'], hum: 1, plus: ['Fermier 2 (handicap)'], interdit: ['ventrue'] },
    { id: 'osiris', nom: 'Osiris', txt: "Vit entouré d'admirateurs ou de fidèles.", spe: ['Occultisme (une tradition)', 'Représentation (un art)'], disc: ['presence', 'thaumaturgie'], restr: { thaumaturgie: ['tremere', 'assamite'] }, hum: 0, plus: ['Renommée ou Troupeau 3', 'Ennemi ou handicap mythique 2'] },
    { id: 'marchand', nom: 'Marchand de sable', txt: "Boit au cou des dormeurs.", spe: ['Médecine (anesthésie)', 'Furtivité (cambriolage)'], disc: ['auspex', 'occultation'], hum: 0, plus: ['Ressources 1'] },
    { id: 'reine', nom: 'Reine de la nuit', txt: "Règne sur un milieu nocturne et s'y sert.", spe: ['Étiquette (un milieu)', 'Commandement (un milieu)', 'Expérience de la rue (un milieu)'], disc: ['domination', 'puissance'], hum: 0, plus: ['Renommée 1', 'Contacts 1', 'Infamie ou Proie taboue 1'] },
    { id: 'succube', nom: 'Succube', txt: "Séduit, boit et laisse croire à une aventure.", spe: ['Persuasion (séduction)', 'Subterfuge (séduction)'], disc: ['force', 'presence'], hum: 0, plus: ['Beauté 2', 'Ennemi 1'] },
  ];

  /* ------------------------------------------------ Portraits prêts à jouer
     a : ordre des groupes d'attributs ; pa / pc : priorités ; le créateur
     répartit les points selon l'édition choisie. */
  E.portraits = [
    { id: 'emeutiere', nom: "L'Émeutière", clan: 'brujah', concept: 'Punk', nature: 'Rebelle', attitude: 'Fanatique', pred: 'chat', txt: "Elle tenait encore la barricade quand les autres étaient partis. Son Père regardait depuis le trottoir d'en face.",
      pa: ['Force', 'Dextérité', 'Vigueur', 'Charisme', 'Astuce', 'Résolution', 'Manipulation', 'Perception', 'Sang-froid', 'Intelligence', 'Apparence'], pc: ['Bagarre', 'Intimidation', 'Expérience de la rue', 'Connaissance de la rue', 'Athlétisme', 'Esquive', 'Commandement', 'Conduite', 'Mêlée', 'Armes à feu', 'Persuasion', 'Politique', 'Vigilance', 'Droit', 'Larcin'], pd: ['puissance', 'celerite'], ph: ['Alliés', 'Contacts', 'Troupeau'], pat: ['Alliés', 'Contacts', 'Refuge'], pha: ['Ennemi'] },
    { id: 'pisteur', nom: 'Le Pisteur', clan: 'gangrel', concept: 'Errant', nature: 'Survivant', attitude: 'Solitaire', pred: 'fermier', txt: "Garde forestier, porté disparu un soir de ronde. Depuis, il connaît toutes les friches de la ville.",
      pa: ['Vigueur', 'Dextérité', 'Perception', 'Astuce', 'Force', 'Résolution', 'Sang-froid', 'Intelligence', 'Charisme', 'Manipulation', 'Apparence'], pc: ['Survie', 'Animaux', 'Furtivité', 'Vigilance', 'Bagarre', 'Athlétisme', 'Esquive', 'Investigation', 'Conduite', 'Armes à feu', 'Médecine', 'Intimidation', 'Empathie', 'Occultisme', 'Sciences'], pd: ['metamorphose', 'animalisme'], ph: ['Mentor', 'Alliés', 'Génération'], pat: ['Mawla', 'Traqueur sanguin', 'Refuge', 'Alliés'], pha: ['Traqué'] },
    { id: 'oracle', nom: "L'Oracle", clan: 'malkavien', concept: 'Spécialiste', nature: 'Visionnaire', attitude: 'Bouffon', pred: 'marchand', txt: "Psychiatre, elle a compris trop tard que son dernier patient disait vrai.",
      pa: ['Intelligence', 'Perception', 'Astuce', 'Résolution', 'Manipulation', 'Charisme', 'Sang-froid', 'Dextérité', 'Vigueur', 'Apparence', 'Force'], pc: ['Empathie', 'Médecine', 'Investigation', 'Occultisme', 'Subterfuge', 'Vigilance', 'Érudition', 'Sciences', 'Furtivité', 'Persuasion', 'Expression', 'Comédie', 'Linguistique', 'Étiquette', 'Sécurité'], pd: ['auspex', 'occultation'], ph: ['Contacts', 'Ressources', 'Troupeau'], pat: ['Ressources', 'Masque', 'Refuge', 'Contacts'], pha: ['Sombre secret'] },
    { id: 'archiviste', nom: "L'Archiviste", clan: 'nosferatu', concept: 'Investigateur', nature: 'Organisateur', attitude: 'Grincheux', pred: 'biberonneur', txt: "Journaliste, il enquêtait sur ce qui vit dans les égouts. Il y habite maintenant, et il a un dossier sur tout le monde.",
      pa: ['Astuce', 'Intelligence', 'Dextérité', 'Perception', 'Résolution', 'Vigueur', 'Manipulation', 'Force', 'Sang-froid', 'Charisme'], pc: ['Furtivité', 'Informatique', 'Technologie', 'Investigation', 'Sécurité', 'Larcin', 'Subterfuge', 'Expérience de la rue', 'Connaissance de la rue', 'Vigilance', 'Animaux', 'Esquive', 'Athlétisme', 'Survie', 'Politique'], pd: ['occultation', 'animalisme'], ph: ['Contacts', 'Alliés', 'Mentor'], pat: ['Contacts', 'Refuge', 'Masque'], pha: ['Ennemi'] },
    { id: 'muse', nom: 'La Muse', clan: 'toreador', concept: 'Artiste', nature: 'Bon vivant', attitude: 'Séducteur', pred: 'succube', txt: "Sa dernière exposition affichait complet. Son sourire n'a plus vieilli depuis.",
      pa: ['Charisme', 'Apparence', 'Manipulation', 'Sang-froid', 'Perception', 'Astuce', 'Dextérité', 'Intelligence', 'Résolution', 'Vigueur', 'Force'], pc: ['Persuasion', 'Représentation', 'Étiquette', 'Empathie', 'Subterfuge', 'Expression', 'Comédie', 'Musique', 'Artisanat', 'Érudition', 'Vigilance', 'Finances', 'Linguistique', 'Politique', 'Conduite'], pd: ['presence', 'auspex'], ph: ['Renommée', 'Ressources', 'Troupeau'], pat: ['Renommée', 'Ressources', 'Troupeau'], pha: ['Ennemi'] },
    { id: 'apprenti', nom: "L'Apprenti", clan: 'tremere', concept: 'Dilettante', nature: 'Architecte', attitude: 'Conformiste', pred: 'osiris', txt: "Thésard en histoire des religions. Son directeur de recherche avait trois siècles.",
      pa: ['Intelligence', 'Astuce', 'Résolution', 'Perception', 'Manipulation', 'Charisme', 'Sang-froid', 'Dextérité', 'Vigueur', 'Force', 'Apparence'], pc: ['Occultisme', 'Érudition', 'Linguistique', 'Investigation', 'Sciences', 'Politique', 'Étiquette', 'Subterfuge', 'Vigilance', 'Commandement', 'Médecine', 'Intimidation', 'Empathie', 'Sécurité', 'Finances'], pd: ['thaumaturgie', 'auspex'], ph: ['Mentor', 'Ressources', 'Statut'], pat: ['Mawla', 'Refuge', 'Statut'], pha: ['Sombre secret'] },
    { id: 'heritier', nom: "L'Héritier", clan: 'ventrue', concept: 'Politicien', nature: 'Dirigeant', attitude: 'Traditionaliste', pred: 'reine', txt: "Conseiller ministériel. Il croyait négocier un poste de préfet. L'offre était plus longue que prévu.",
      pa: ['Manipulation', 'Charisme', 'Résolution', 'Intelligence', 'Sang-froid', 'Astuce', 'Perception', 'Apparence', 'Vigueur', 'Dextérité', 'Force'], pc: ['Politique', 'Commandement', 'Finances', 'Étiquette', 'Persuasion', 'Subterfuge', 'Intimidation', 'Droit', 'Bureaucratie', 'Érudition', 'Empathie', 'Conduite', 'Armes à feu', 'Mêlée', 'Investigation'], pd: ['domination', 'presence'], ph: ['Ressources', 'Influence', 'Statut'], pat: ['Ressources', 'Influence', 'Statut'], pha: ['Ennemi'] },
    { id: 'orphelin', nom: "L'Orphelin", clan: 'caitiff', concept: 'Gosse', nature: 'Survivant', attitude: 'Opportuniste', pred: 'chat', txt: "Il s'est réveillé dans une benne, avec soif. Les règles, il les a apprises en se faisant prendre.",
      pa: ['Astuce', 'Dextérité', 'Manipulation', 'Vigueur', 'Sang-froid', 'Perception', 'Résolution', 'Charisme', 'Force', 'Intelligence', 'Apparence'], pc: ['Expérience de la rue', 'Connaissance de la rue', 'Larcin', 'Sécurité', 'Furtivité', 'Subterfuge', 'Esquive', 'Athlétisme', 'Bagarre', 'Vigilance', 'Survie', 'Conduite', 'Empathie', 'Investigation', 'Informatique'], pd: ['celerite', 'occultation'], ph: ['Contacts', 'Alliés'], pat: ['Contacts', 'Alliés', 'Refuge'], pha: ['Suspect', 'Ennemi'] },
  ];
})();
