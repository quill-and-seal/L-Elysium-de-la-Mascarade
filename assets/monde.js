/* Situation politique par lieu et par année.
   E.lieux : la place dans la liste sert de numéro dans le code de table. On ajoute à la fin, on ne déplace rien.
   Un lieu : lat et lon placent son point sur la carte.
   Une époque : de, a, titre, chef [nom, précision], texte (un paragraphe, ou [année, paragraphe] s'il ne vaut qu'à partir de cette année), forces [nom, niveau 0 à 4, précision], clans [id, précision], mortels, secrets, source.
   Un fait : [année, texte, 'm' pour un fait du monde réel]. */
(() => {
  const E = window.ELYSIUM;
  const CBN = '« Chicago by Night », 1re édition française';
  const WEB = "wikis officiel et White Wolf, recoupés entre eux. Nous n'avons pas eu les livres de cette période sous les yeux";

  E.lieux = [
    { id: 'chicago', nom: 'Chicago', pays: 'Illinois, États-Unis', lat: 41.88, lon: -87.63,
      epoques: [
        { de: 1, a: 1699, titre: 'Avant la ville', chef: ['Personne', "Aucun Prince, aucune cour. Le mot n'aurait pas de sens ici."],
          texte: ["Pas de ville, donc presque pas de sang. Quelques peuples vivent au bord du lac, et la terre appartient aux Lupins. Un vampire de passage chasse seul, loin des feux, et il ne reste pas longtemps."],
          forces: [['Lupins', 4, 'La région est à eux.'], ['Vampires', 1, 'Des voyageurs, au mieux.']],
          clans: [['gangrel', 'Les seuls à se sentir chez eux dans un pays sans murs.']],
          mortels: "Entre 1050 et 1200, la grande cité de la région se trouve à Cahokia, 400 kilomètres au sud. Au XVIIe siècle, les Français descendent des Grands Lacs avec leurs fourrures et leurs missionnaires.",
          secrets: ["Rien n'est écrit sur cette période : un vampire endormi sous la prairie depuis mille ans ne contredira aucun livre."], source: 'libre interprétation, les livres ne disent rien de cette période' },
        { de: 1700, a: 1836, titre: 'Le Loup Blême', chef: ['Personne', "Le premier Prince n'arrive qu'en 1837."],
          texte: ["Un homme à la peau blanche vit parmi les peuples de la plaine depuis des générations. On l'appelle le Loup Blême. Les colons rient de l'histoire, puis ils barricadent leurs portes.", "Le reste tient dans un fort de rondins et quelques cabanes de traiteurs. Un vampire y est vite repéré : tout le monde connaît tout le monde."],
          forces: [['Lupins', 4, 'Ils tiennent les bois et les rives.'], ['Vampires', 2, 'Très peu nombreux, très vieux.'], ['Camarilla', 0, 'Trop loin, sur la côte Est.']],
          clans: [['brujah', 'Le Loup Blême serait des leurs.'], ['toreador', 'On parle d\'une dame derrière les officiers du fort.']],
          mortels: "Jean Baptiste Point du Sable s'installe à l'embouchure de la rivière dans les années 1780. L'armée bâtit Fort Dearborn en 1803 et le perd en 1812. La guerre de Black Hawk, en 1832, ouvre le pays aux colons.",
          secrets: ["Le Loup Blême est Menele, Brujah de quatrième génération. Celle qui le poursuit depuis l'Antiquité s'appelle Héléna, une Toréador, et elle Domine le commandant du fort.", "En 1832, ils se battent face à face et tombent tous les deux en torpeur. Ils ne quitteront plus la région. Dès lors, chacun joue la ville contre l'autre pendant son sommeil."], source: CBN },
        { de: 1837, a: 1870, titre: 'Le Prince Maxwell', chef: ['Maxwell, Brujah', "Ancien négociant en fourrures, noir et Prince à une époque où l'Amérique a encore des esclaves."],
          texte: ["Maxwell veut faire de Chicago un refuge pour les siens. Il y arrive à peu près. La ville grandit trop vite pour qu'un seul Prince surveille chaque gare, et il passe ses nuits à freiner les arrivées.", "Après la guerre de Sécession, elles s'accélèrent. Un Ventrue nommé Lodin fait partie des nouveaux venus. Il est poli."],
          forces: [['Camarilla', 3, 'Le Prince en respecte les Traditions, à sa façon.'], ['Lupins', 2, "Repoussés par le rail et l'abattoir."], ['Anarchs', 1, 'Des isolés.']],
          clans: [['brujah', 'Le clan du Prince, partout chez lui.'], ['ventrue', "Ils arrivent avec l'argent de l'Est."], ['gangrel', "Inyanga a fait le voyage en apprenant qu'un Prince noir régnait ici."]],
          mortels: 'La ville passe de quelques milliers à près de 300 000 habitants en trente ans. Le canal, les chemins de fer et les abattoirs en font le garde-manger du pays.',
          secrets: ["Menele soutient Maxwell sans se montrer. Héléna a cru que tenir le fort suffirait, et elle a perdu la ville."], source: CBN },
        { de: 1871, a: 1912, titre: 'Lodin contre Modius', chef: ['Lodin, Ventrue', "Il a pris le trône dans la fumée de l'incendie. Beaucoup ne lui ont rien pardonné."],
          texte: ["En octobre 1871, un incendie rase le centre. Les vampires l'appellent la Nuit du Diable. Lodin en profite, attaque Maxwell avec quelques Toréadors et Ventrue, et le met en fuite. Puis il détruit les Ventrue qui n'étaient pas de son côté : tous ceux de Chicago sont désormais de sa lignée.", [1880, "La riposte vient des usines. À partir de 1880, le Toréador Modius rallie les ouvriers et les vampires mécontents. Chaque grève de la ville a deux étages, et les mortels ne voient que le premier."]],
          forces: [['Camarilla', 3, 'Le Prince tient la police et les patrons.'], ['Anarchs', 3, 'Le camp de Modius, fort dans les syndicats.'], ['Sabbat', 0, 'Pas encore ici.']],
          clans: [['ventrue', "La lignée du Prince. Ballard gère l'argent, Drummond le rail."], ['toreador', 'Coupés en deux entre Lodin et Modius.'], ['brujah', 'Avec les ouvriers. Balthazar est le plus violent.'], ['nosferatu', 'Khalid a aidé Modius et regarde la suite.']],
          mortels: "L'incendie détruit plus de 17 000 bâtiments. On rebâtit en hauteur, avec de l'acier. La bombe de Haymarket en 1886 et la grève Pullman de 1894 font de Chicago la capitale des luttes ouvrières. Entre les deux, l'Exposition de 1893 attire des millions de visiteurs, dont certains ne rentrent pas.",
          secrets: ["C'est un agent de Lodin qui a jeté la bombe de Haymarket.", "Vers 1908, le Ventrue Tommy Hinds persuade Balthazar de changer de camp. Lodin maquille ensuite ses meurtres en Chasses de Sang.", 'Annabelle, une Toréador, aide Modius en cachette.'], source: CBN },
        { de: 1913, a: 1959, titre: 'La paix de Lodin', chef: ['Lodin, Ventrue', "Il croit régner seul. Depuis 1919, des Anciens décident au-dessus de lui."],
          texte: ["Modius a fui à Gary, à une heure de train, et s'y est proclamé Prince. Lodin ne l'attaque pas, il l'affame : à partir de 1921, aucun vampire de Chicago ne doit laisser Gary prospérer.", "Ces cinquante années s'appellent la Praxis de Cauchemar. Le Prince en parle comme d'un âge d'or. Les autres disent que la ville s'est endormie. Entre-temps, les Anciens ont pris l'habitude de se voir au concert, où personne n'a le droit de se battre. Leurs votes comptent plus que les ordres du Prince."],
          forces: [['Camarilla', 4, 'Un Prince installé et un conseil de Primogènes.'], ['Anarchs', 1, 'Brisés. Les survivants se taisent.'], ['Sabbat', 1, 'Il commence à lorgner la ville après 1945.']],
          clans: [['ventrue', 'Banques, mairie, tribunaux. Et la pègre, avec Al Capone, Étreint en 1941.'], ['tremere', 'Nicolaï entre au conseil. Il en sait toujours un peu trop.'], ['toreador', "L'Élysium est leur terrain : orchestre, ballet, musées."], ['nosferatu', 'Khalid siège parmi les Primogènes, ce que beaucoup ignorent.']],
          mortels: "Émeutes raciales en 1919, Prohibition, massacre de la Saint-Valentin en 1929, Capone condamné en 1931. Des centaines de milliers de Noirs du Sud s'installent dans le South Side. Le maire Daley prend la ville en 1955 et ne la lâchera plus.",
          secrets: ["Le conseil a laissé Lodin garder Capone par cinq voix contre deux. Le Prince n'a jamais digéré qu'on ait voté.", 'Tyler, une Brujah respectée, a combattu dans les rangs qui ont donné le Sabbat. Elle est liée par le sang à Héléna.'], source: CBN },
        { de: 1960, a: 1968, titre: 'Les Nuits de Furie', chef: ['Lodin, Ventrue', "Chaque semaine, il lui faut plus d'hommes pour tenir les mêmes rues."],
          texte: ["Les Anarchs sont revenus, plus nombreux qu'au temps de Modius. Pendant six ans, on se vole des syndicats et des commissariats sans trop se tuer.", [1966, "En 1966, l'homme de main du Prince, Balthazar, détruit deux Brujah à Lincoln Park. Des musiciens, qui prêchaient la non-violence. La réponse dure une semaine et vide des refuges dans les deux camps. Même l'Élysium n'est plus sûr."]],
          forces: [['Camarilla', 3, 'Des Archontes sont venus en renfort.'], ['Anarchs', 3, 'Ils arrivent de tout le pays.'], ['Sabbat', 1, "Il laisse les autres s'épuiser."]],
          clans: [['brujah', 'Presque tous dans la rue. Les plus vieux conseillent, de loin.'], ['ventrue', 'La lignée de Lodin paie le prix fort.'], ['nosferatu', "Khalid les organise en réseau d'écoute."], ['gangrel', 'Inyanga leur conseille de rester à couvert.']],
          mortels: "Martin Luther King vient lutter contre la ségrégation du logement en 1966. Son assassinat, en avril 1968, met le West Side en feu. Le 28 août, la police charge les manifestants devant la convention démocrate, et les télévisions filment.",
          secrets: ["Le Prince attend une occasion : une nuit de foule, avec l'accord de la Justicar ventrue. Elle ne sait pas ce qu'il prépare.", "Dans la nuit du 28 août 1968, plus de cent vampires disparaissent, dont beaucoup de chefs venus d'ailleurs."], source: CBN },
        { de: 1969, a: 1982, titre: 'Le silence', chef: ['Lodin, Ventrue', "Il a gagné, et il le fait payer."],
          texte: ["Étreindre est interdit dans toute la ville. Les Anarchs qui restent vivent cachés, sous la protection de quelqu'un ou grâce à leur prudence. Les Anciens ont gagné et n'en dorment pas mieux.", "Puis la pression retombe. Lodin finit par déclarer une trêve : les Anarchs peuvent rester, à condition de se présenter à l'Élysium et de suivre ses lois."],
          forces: [['Camarilla', 4, 'Son plus grand bastion aux États-Unis.'], ['Anarchs', 1, 'Tolérés, comptés, surveillés.'], ['Sabbat', 1, 'Il observe.']],
          clans: [['ventrue', 'Lodin prépare une seconde fratrie, plus docile que la première.'], ['gangrel', 'Rose et sa bande vivent près du zoo de Lincoln Park.'], ['malkavien', "Installés dans un asile. On les évite."], ['brujah', "Ils ont perdu une génération entière."]],
          mortels: "Les usines ferment les unes après les autres. La tour Sears, plus haute du monde, sort de terre en 1973. Le maire Daley meurt en 1976, et sa machine électorale commence à grincer.",
          secrets: ["En 1973, des corps sont retrouvés vidés de leur moelle, animaux du zoo compris. Lodin a étouffé l'affaire. Personne n'a trouvé le coupable.", 'Plusieurs Primogènes nourrissent de leur sang une jeune Anarch, Maldavis, qui ignore qui la soutient.'], source: CBN },
        { de: 1983, a: 1987, titre: 'Les Guerres du Conseil', chef: ['Lodin, Ventrue', 'Il perd la mairie en 1983 et passe quatre ans à courir après.'],
          texte: ["Maldavis a frappé là où Lodin se croyait intouchable. Le nouveau maire, Harold Washington, n'appartient à aucun vampire, et le Prince ne s'en remet pas.", "On tue peu. On ruine, on dénonce, on fait virer. Le conseil des Primogènes est coupé en deux et le Prince a contre lui la moitié de ceux qui le tenaient en place."],
          forces: [['Camarilla', 3, 'Divisée jusque dans son conseil.'], ['Anarchs', 3, 'Au plus haut en 1986, avec des alliés à la mairie.'], ['Sabbat', 1, 'Il prend des notes.']],
          clans: [['brujah', 'Avec Maldavis, et cette fois ils ont des appuis.'], ['toreador', "La voix d'Annabelle décide de la majorité."], ['ventrue', "La seconde fratrie : Kevin Jackson pour les gangs, d'autres pour la presse et l'informatique."], ['tremere', "Accusés de tout, comme d'habitude."]],
          mortels: "Harold Washington, premier maire noir de Chicago, est élu en avril 1983 et bloqué par son propre conseil municipal. Les journaux parlent déjà de « Council Wars ». Il est réélu en 1987 et meurt à son bureau le 25 novembre.",
          secrets: ["Critias, Inyanga, Khalid et Annabelle soutiennent Maldavis.", "Juste avant Thanksgiving 1987, Lodin supplie les Primogènes. Annabelle change de camp contre le droit d'Étreindre deux infants. Le massacre qui suit emporte le Brujah Procet et presque toute la rébellion.", "Maldavis survit. Lodin cherche encore à comprendre comment."], source: CBN },
        { de: 1988, a: 1992, titre: 'La trêve', chef: ['Lodin, Ventrue', "Il règne en public. Le premier lundi du mois, il va s'expliquer devant les Primogènes."],
          texte: ["Plus de soixante-dix vampires vivent ici, et chacun a son explication sur qui commande. Le Prince fait appliquer cinq lois. La police et la presse sont à lui, et y toucher suffit à se faire bannir.", "Au-dessus de lui siège le plus gros conseil du pays : Critias et Tyler pour les Brujah, Inyanga, Khalid, Annabelle et Nicolaï. À Gary, le vieux Modius tient encore une cour en ruine. Et les jeunes Anarchs ont un nouveau chef, Juggler, qui parle fort."],
          forces: [['Camarilla', 4, "La plus grande ville du pays qu'elle dirige."], ['Anarchs', 2, 'Battus mais tolérés, et de plus en plus agités.'], ['Sabbat', 1, 'Des rumeurs. Il voudrait la ville depuis longtemps.'], ['Lupins', 2, 'Dès que la banlieue s\'arrête, on est chez eux.']],
          clans: [['ventrue', 'Tous infants ou petits-infants de Lodin. Ballard et Capone se détestent.'], ['brujah', 'Deux sièges au conseil, occupés par deux ennemis.'], ['nosferatu', 'Ils savent tout. Le tarif varie.'], ['toreador', "Annabelle reçoit. Être invité chez elle vaut un titre."], ['tremere', 'Très peu nombreux, donc très suspects.']],
          mortels: "Le fils Daley reprend la mairie en 1989. Le 13 avril 1992, la rivière perce un vieux tunnel et inonde les sous-sols du centre. Les Nosferatu, eux, n'ont pas trouvé ça drôle.",
          secrets: ["Héléna s'est réveillée. Elle vit au Succubus Club sous le nom de Portia et passe pour une nouvelle-née.", "Deux éclaireurs du Sabbat, Philippe Rigaud et Wendy Wade, logent dans un hôtel vide de la banlieue sud. Ils connaissent le passé de Tyler et comptent s'en servir.", 'Khalid est le seul Primogène que ni Menele ni Héléna ne manipulent.'], source: `${CBN}. L'inondation de 1992 et ses suites viennent du wiki officiel` },
        { de: 1993, a: 1993, titre: 'La Guerre de Chicago', chef: ['Lodin, puis personne', "Il déclare une Chasse de Sang contre les Lupins. Il n'en verra pas la fin."],
          texte: ["Les Lupins attaquent le Succubus Club, puis les refuges, l'un après l'autre. Le Sabbat choisit ce moment pour frapper aussi. Plus d'un tiers des vampires de la ville y passe.", "Lodin tombe avec eux. Sa lignée se retrouve sans père et la ville sans Prince."],
          forces: [['Lupins', 4, "Pendant quelques nuits, la ville est à eux."], ['Camarilla', 2, 'Décimée, sans chef.'], ['Sabbat', 2, 'Il attaque en même temps. Hasard ou accord, on en discute encore.'], ['Anarchs', 1, 'Ils ont perdu autant que les autres.']],
          clans: [['ventrue', 'Lodin mort, chaque infant se voit déjà Prince.'], ['gangrel', 'Inyanga est la seule que les Lupins écoutent.'], ['brujah', 'Très touchés.']],
          mortels: "La police parle de guerre des gangs et d'explosions de gaz. En banlieue, sept personnes sont tuées dans un restaurant en janvier, et la ville a peur pour de bon.",
          secrets: ["La trêve avec les Lupins est l'œuvre d'Inyanga. Kevin Jackson laissera dire que c'est la sienne.", "En V5, Lodin n'est pas tout à fait mort : il erre parmi les sans-abri, fou, sous un autre nom."], source: WEB },
        { de: 1994, a: 2006, titre: 'Le trône vide', chef: ['Le conseil des Primogènes', 'Pas de Prince. Les candidats ne manquent pas, ils se neutralisent.'],
          texte: ["Les Anciens ont découvert qu'une ville peut vivre sans Prince, et que ça les arrange. Rien d'important ne passe sans leur vote. Rien de rapide non plus.", "Les infants de Lodin se disputent l'héritage. Ballard a l'argent, Jackson la rue et une réputation gagnée contre les Lupins. À Gary, Juggler et les siens prennent de la place."],
          forces: [['Camarilla', 3, "Aucun chef, mais un conseil qui tient."], ['Anarchs', 2, 'Ils profitent du vide sans pouvoir le remplir.'], ['Sabbat', 2, "Il a échoué en 1993 et n'a pas renoncé."], ['Lupins', 2, 'Une trêve, négociée par Inyanga.']],
          clans: [['ventrue', 'Plus de Prince, trois prétendants.'], ['toreador', 'Annabelle fait et défait les réputations.'], ['brujah', "Critias, le plus vieux du conseil."], ['nosferatu', "Ils ont dû se reloger après l'inondation et accusent les Tremere."], ['gangrel', 'Le clan quitte la Camarilla à la fin des années 1990. Ici, on reste poli.']],
          mortels: 'En juillet 1995, une canicule tue plus de sept cents personnes en une semaine, souvent seules chez elles. On rase les grands ensembles, Cabrini-Green compris. Après septembre 2001, les caméras se multiplient dans les rues.',
          secrets: ["Héléna a lié au moins deux Primogènes par le sang.", "Les livres disent peu de choses de ces treize ans. Un Prince qui aurait tenu trois mois est tout à fait possible, et personne n'aime en parler."], source: WEB },
        { de: 2007, a: 2009, titre: 'Le Prince des Jeux', chef: ['Joseph Peterson, Ventrue', "Infant de Lodin chargé des médias. Il a misé sa couronne sur les Jeux olympiques de 2016."],
          texte: ["Peterson a promis au conseil une ville neuve, des chantiers et des visiteurs par millions. Tant que la candidature avance, on le laisse porter le titre.", "Les Anciens regardent surtout la date du vote. Jackson aussi."],
          forces: [['Camarilla', 3, 'Un Prince à crédit.'], ['Anarchs', 2, 'Installés du côté de Gary.'], ['Lupins', 2, 'La trêve tient.'], ['Sabbat', 1, 'Moins présent, sans que l\'on sache pourquoi.']],
          clans: [['ventrue', 'Deux frères de sang, un seul trône.'], ['tremere', 'La Fondation de Vienne tombe en 2008. Ceux de Chicago perdent leur siège.'], ['toreador', 'Ils ont déjà choisi les architectes.']],
          mortels: "La crise financière de 2008 vide des quartiers entiers. En novembre, Barack Obama fête sa victoire à Grant Park. Le 2 octobre 2009, Chicago est éliminée dès le premier tour du vote olympique.",
          secrets: ["Le conseil fait tomber Peterson peu après le vote. Il part en exil.", 'La Seconde Inquisition lit les échanges des Nosferatu depuis 2004. Tout ce qui est passé par leur réseau est peut-être déjà dans un dossier.'], source: WEB },
        { de: 2010, a: 2017, titre: 'Le Prince Jackson', chef: ['Kevin Jackson, Ventrue', "Ancien chef de gang, infant de Lodin, l'un des plus jeunes Princes du pays."],
          texte: ["Jackson se veut moderne. Il fait instruire les nouveau-nés et punit les mauvais élèves. Le South Side, passé la 79e rue, est laissé aux Lupins : c'est le prix de la paix.", "Les Anarchs, eux, n'ont droit à rien. Il en tolère une dizaine en ville. Damien, un des leurs, est pourtant devenu son Shérif, et ses anciens amis ne prononcent plus son nom."],
          forces: [['Camarilla', 4, 'Un Prince fort et un conseil qui le surveille.'], ['Anarchs', 2, "Chassés vers East Chicago et Gary."], ['Lupins', 2, "Un territoire à eux, reconnu par le Prince."], ['Seconde Inquisition', 2, 'Des mortels bien équipés, qui savent.'], ['Sabbat', 1, 'Ses troupes partent vers le Moyen-Orient.']],
          clans: [['ventrue', 'Alan Sovereign est Sénéchal. Ballard a perdu sa fortune.'], ['brujah', 'Le clan quitte la Camarilla en 2012. Critias, lui, garde son siège.'], ['toreador', "Annabelle veille sur l'Élysium."], ['gangrel', 'Rosa « Rose » Hernandez siège au conseil.'], ['tremere', 'Une Fondation à Chinatown, que l\'on évite.']],
          mortels: "Rahm Emanuel devient maire en 2011. L'OTAN se réunit à Chicago en mai 2012. Les caméras sont partout, et les meurtres font la une chaque été.",
          secrets: ["Maxwell est revenu en 2013. Le premier Prince n'a rien demandé, pour l'instant.", "Annabelle a donné son accord à l'arrestation de Modius en 2014.", "Le Khalid qui siège au conseil serait un autre Nosferatu, Cedric Calhoun, sous ses traits."], source: `${WEB}. L'avènement de Jackson est daté de 2009 ou de 2010 selon les pages` },
        { de: 2018, a: 2999, titre: "L'accord des Lasombra", chef: ['Kevin Jackson, Ventrue', 'Il veut faire de Chicago le joyau de la Camarilla américaine.'],
          texte: ["Une partie des Lasombra veut quitter le Sabbat et frappe à la porte de Jackson. Leur envoyée, Sierra Van Burrace, négocie avec les clans un par un. Le vote a lieu en 2019 et la Camarilla dit oui.", "Le prix est connu : pour chaque Lasombra admis, il faut livrer un autre Lasombra. Beaucoup trouvent que c'est cher. D'autres demandent seulement qui sera le suivant."],
          forces: [['Camarilla', 4, 'La cour la plus regardée du continent.'], ['Anarchs', 2, 'Le centre du mouvement est à East Chicago, de l\'autre côté de la frontière.'], ['Seconde Inquisition', 3, "Active autour de l'aéroport O'Hare."], ['Lupins', 2, "Ils tiennent l'aéroport de Midway."], ['Sabbat', 1, "Une guerre l'appelle ailleurs. Il oublie rarement un traître."]],
          clans: [['ventrue', 'Le Prince et son Sénéchal.'], ['lasombra', 'Arrivés de fraîche date, surtout à Pilsen et Little Village. Talley traque leurs traîtres.'], ['malkavien', "Jason Newberry siège au conseil."], ['seth', 'Marcel conseille le Prince au nom des clans sans siège.'], ['tremere', 'Chinatown leur reste, le conseil non.'], ['giovanni', 'Ils ont payé des hôpitaux dans le West Side, puis coupé les ponts.']],
          mortels: "Lori Lightfoot est élue en 2019, Brandon Johnson en 2023. Pendant l'épidémie de 2020, les nuits sont vides et chasser devient un vrai problème.",
          secrets: ["Un vampire du North Side aurait vendu les Ravnos de la ville à la Seconde Inquisition.", "Lodin serait vivant, fou, roi des sans-abri. Que fait Jackson s'il l'apprend ?", "Al Capone aussi serait toujours là. Le Prince jure l'avoir fait détruire."], source: WEB, fin: 2021 },
      ],
      faits: [
        [1673, 'Marquette et Jolliet passent par la rivière Chicago.', 'm'], [1700, 'Le Loup Blême rejoint les peuples de la plaine.'], [1803, "L'armée construit Fort Dearborn.", 'm'], [1812, 'La garnison est attaquée en évacuant le fort.', 'm'], [1820, "Une vieille ennemie retrouve le Loup Blême, qui se réfugie auprès de Black Hawk."], [1832, 'Guerre de Black Hawk. Des survivants parlent d\'une tornade rouge.'],
        [1837, 'Chicago devient une ville. Maxwell en devient le Prince.'], [1871, 'La Nuit du Diable, du 8 au 10 octobre. Lodin renverse Maxwell.'], [1880, 'Modius commence à réunir les mécontents.'], [1886, 'Une bombe explose à Haymarket pendant un rassemblement ouvrier.', 'm'], [1893, 'Exposition universelle.', 'm'], [1894, 'Grève Pullman, brisée par la troupe. Le Ventrue Drummond n\'a pas prévenu son Prince.'], [1908, 'Balthazar trahit les Anarchs.'], [1913, 'Lodin tient les syndicats. Modius s\'enfuit à Gary.'],
        [1919, "Première réunion des Primogènes au concert. L'Élysium de Chicago est né."], [1921, 'Lodin interdit que Gary prospère.'], [1929, 'Massacre de la Saint-Valentin.', 'm'], [1941, 'Al Capone est Étreint. Officiellement, il mourra en 1947.'], [1966, 'Nuits de Furie : une semaine de combats entre Anarchs et Anciens.'], [1968, 'Le 28 août, Lodin écrase les Anarchs pendant la convention démocrate.'], [1973, 'Le mystère du zoo de Lincoln Park.'],
        [1983, 'Élection de Harold Washington. Début des Guerres du Conseil.'], [1985, 'Opération Incubateur : Lodin s\'en prend aux alliés de Maldavis, et la presse l\'apprend.'], [1987, 'Mort de Harold Washington. Lodin écrase la rébellion à Thanksgiving.'], [1992, 'La Grande Inondation chasse les Nosferatu de leurs tunnels.'], [1993, 'Guerre de Chicago contre les Lupins. Lodin tombe.'], [1995, 'Canicule de juillet, plus de sept cents morts.', 'm'],
        [2007, 'Joseph Peterson se déclare Prince.'], [2008, 'La Fondation de Vienne est détruite. Les Tremere perdent leur siège au conseil.'], [2009, 'Chicago perd les Jeux de 2016. Peterson est chassé.'], [2010, 'Kevin Jackson règne.'], [2012, 'Conclave de Chicago, en même temps que celui de Prague. Les Brujah quittent la Camarilla.'], [2013, 'Maxwell revient, après vingt ans de guerre contre le Sabbat au sud.'], [2014, 'Modius est renversé à Gary par les Anarchs.'], [2018, 'Le Succubus Club rouvre.'], [2019, 'Le vote sur les Lasombra. Ils entrent dans la Camarilla.'],
      ] },
    { id: 'new-york', nom: 'New York', pays: 'New York, États-Unis', lat: 40.71, lon: -74.01,
      epoques: [
        { de: 1, a: 1624, titre: 'Mannahatta', chef: ['Personne', "Aucune cour, aucun Prince."],
          texte: ["Les Lenapes chassent et pêchent sur une île de collines. Les Lupins veillent sur ses clairières. Pour un vampire, il n'y a rien à diriger et beaucoup à craindre."],
          forces: [['Lupins', 4, "Le cœur de l'île leur est sacré."], ['Vampires', 1, 'Quelques solitaires, peut-être.']],
          clans: [['gangrel', 'Eux seuls peuvent vivre ici sans toit.']],
          mortels: 'Henry Hudson remonte en 1609 le fleuve qui portera son nom. Des marchands de fourrures hollandais le suivent.',
          secrets: ["Le bateau de Hudson transportait peut-être un passager qui ne sortait que la nuit.", "Quelque chose de très vieux finira par dormir sous l'île. Les livres ne disent pas quand il est arrivé."], source: WEB },
        { de: 1625, a: 1775, titre: 'Le port des Hollandais', chef: ['Un titre disputé', "Bernhard Heyn, Toréador, se dit Prince de 1669 à 1673. Le Sabbat a son propre évêque."],
          texte: ["Les premiers vampires d'Europe débarquent en 1625, avec les colons. On en compte une vingtaine à la fin du siècle, pour quelques milliers d'habitants. C'est trop, et tout le monde le sait.", "Beaucoup ont traversé l'océan pour échapper à la Camarilla. Une Tzimisce, Ecaterina la Sage, les rassemble et devient le premier évêque de la ville. New York penche vers le Sabbat dès le berceau."],
          forces: [['Sabbat', 3, 'Le refuge de ceux que la Camarilla poursuit.'], ['Camarilla', 2, "Elle arrive par les bateaux anglais."], ['Lupins', 2, 'Repoussés vers le nord.']],
          clans: [['tzimisce', 'Ecaterina protège les nouveaux venus et retient leurs dettes.'], ['toreador', 'Heyn aura régné quatre ans.'], ['lasombra', 'Ils arrivent par les ports du Sud.']],
          mortels: "La Nouvelle-Amsterdam passe aux Anglais en 1664 et prend le nom de New York. Le marché aux esclaves ouvre à Wall Street en 1711. L'année suivante, une révolte est noyée dans le sang.",
          secrets: ["En 1664, des vampires ont négocié la reddition avant les gouverneurs."], source: WEB },
        { de: 1776, a: 1899, titre: 'Une île coupée en deux', chef: ['Joseph Wellesley, Ventrue', "Chef de guerre et Prince dans les faits. Pembroke, un autre Ventrue, réclame le titre pour tout le Nouveau Monde."],
          texte: ["La Camarilla tient le sud de Manhattan. Le Sabbat a le reste, et il est chez lui à Brooklyn. La frontière bouge d'une rue par an, et chaque rue coûte des vies.", "Quand les Anglais rembarquent en 1783, la secte perd ses meilleurs appuis. Catherine Trandor finit par se retirer à Albany et laisse la défense de l'île à Wellesley. Il a été pendu en 1776, mal, et Étreint la nuit même. Ça l'a rendu patient."],
          forces: [['Sabbat', 3, 'Il recrute dans les taudis.'], ['Camarilla', 3, 'Le bas de Manhattan, les banques et les journaux.'], ['Lupins', 1, 'Hors de la ville.']],
          clans: [['ventrue', 'Wall Street est à eux, à peu près.'], ['nosferatu', "Une « Trinité » dirige le clan : Augustin, Calebros et Radcliffe."], ['tzimisce', "Ecaterina attend. Elle a le temps."]],
          mortels: "La ville passe de 25 000 à plus de trois millions d'habitants. Émeutes de la conscription en 1863, pont de Brooklyn en 1883, bateaux d'immigrants toutes les semaines. En 1898, les cinq arrondissements n'en font plus qu'une.",
          secrets: ["Radcliffe garde des liens avec les Nosferatu du Sabbat. Ses frères préfèrent ne pas poser de questions.", "Augustin veille sur la ville pour l'Inconnu."], source: `${WEB}. Les listes se contredisent sur Pembroke et Wellesley, à vous de trancher` },
        { de: 1900, a: 1928, titre: 'La ville du Sabbat', chef: ['Ecaterina la Sage, Tzimisce', "Évêque du Sabbat. Pembroke a perdu son titre le 1er janvier 1900."],
          texte: ["Le Sabbat a gagné. Les vampires de la Camarilla qui restent paient quelqu'un ou se cachent. New York devient sa plus grande ville, et ses meutes n'essaient même plus d'être discrètes.", "Ecaterina dirige sans crier. Elle laisse les siens faire presque tout ce qu'ils veulent, et corrige ceux qui confondent liberté et bêtise."],
          forces: [['Sabbat', 4, 'Toute la ville, ou presque.'], ['Camarilla', 1, 'Quelques immeubles.'], ['Clans indépendants', 2, 'Tolérés tant qu\'ils paient.']],
          clans: [['tzimisce', "Le clan de l'évêque."], ['lasombra', 'Ils trouvent Ecaterina trop indulgente.'], ['giovanni', "Une poignée, dans les docks et les pompes funèbres."], ['nosferatu', 'Sous les rues, les deux camps se croisent sans se battre.']],
          mortels: "Le métro ouvre en 1904. L'incendie de la Triangle Shirtwaist tue 146 personnes en 1911. Une bombe explose à Wall Street en 1920, puis la Prohibition enrichit les gangs.",
          secrets: ["Le Livre de Nod circule dans l'entourage d'Ecaterina. Elle croit moins que d'autres à la guerre contre les Anciens."], source: `${WEB}. Le livre de base de la 1re édition confirme que le Sabbat tient New York` },
        { de: 1929, a: 1979, titre: "L'enclave de Michaela", chef: ['Ecaterina, puis ses successeurs', "Le Sabbat tient la ville. Michaela, une Ventrue, lui tient tête depuis Wall Street."],
          texte: ["Michaela arrive de Pennsylvanie en 1929, achète quand tout le monde vend et attend. Vingt ans plus tard, elle a des milliards et une frontière à défendre.", "La Camarilla a lâché les quartiers extérieurs pour s'accrocher au bas de Manhattan. On y entre sur invitation. Ailleurs, un vampire bien élevé ne dure pas longtemps.", [1969, "En 1969, Ecaterina disparaît pendant la Palla Grande, après avoir tué celui qui voulait sa place. Depuis, les évêques se succèdent, et les meutes ont pris l'habitude de ne plus demander."]],
          forces: [['Sabbat', 4, 'Quatre arrondissements et la moitié du cinquième.'], ['Camarilla', 2, 'Une forteresse de bureaux.'], ['Anarchs', 1, "Pris entre deux feux."], ['Clans indépendants', 2, 'Les Disciples de Seth ont un temple à Harlem.']],
          clans: [['ventrue', "Michaela Étreint des soldats à la chaîne, avec l'accord de la Justicar."], ['tzimisce', 'Longtemps le clan des évêques.'], ['tremere', 'Leur Fondation change souvent d\'adresse.'], ['seth', 'Ils vendent aux deux camps.']],
          mortels: "Le krach de 1929, puis l'Empire State Building en 1931. Les émeutes de Stonewall éclatent en juin 1969. En 1975, la ville est presque en faillite ; en juillet 1977, une panne la plonge dans le noir et on pille des quartiers entiers.",
          secrets: ["La Main Noire a attaqué Ecaterina en 1969. Elle est en torpeur quelque part, et quelqu'un sait où."], source: WEB },
        { de: 1980, a: 1997, titre: 'Deux villes', chef: ["Francisco Domingo de Polonia, Lasombra", "Archevêque du Sabbat à la fin de la période. Michaela se dit Prince depuis 1980, sur une partie de Manhattan."],
          texte: ["En 1980, Michaela se proclame Prince de New York. Le Sabbat répond avec des bombes incendiaires. Le titre lui reste, la ville non.", "Pour un vampire de la Camarilla, le plan est simple : le bas de Manhattan, puis les loups. Des nouveau-nés sont Étreints pour garder la frontière et peu passent l'année. En face, les meutes chassent à découvert dans le Bronx et à Brooklyn. Avec deux mille meurtres par an, qui va compter ?"],
          forces: [['Sabbat', 4, 'Sa plus grande ville au nord du Mexique.'], ['Camarilla', 2, "L'enclave de Michaela."], ['Clans indépendants', 2, 'Giovanni, Ravnos du Queens, Disciples de Seth de Harlem.'], ['Lupins', 2, 'Ils gardent Central Park.']],
          clans: [['lasombra', "Le clan de l'archevêque."], ['ventrue', 'Michaela et ses infants, souvent sacrifiés.'], ['tzimisce', "Ils travaillent dans les caves. On n'y descend pas."], ['nosferatu', 'Les vrais plans du métro sont chez eux.'], ['tremere', 'Aisling Sturbridge dirige la Fondation des Cinq Arrondissements.']],
          mortels: "Le crack et le sida ravagent la ville dans les années 1980. En 1990, la police compte 2 245 meurtres, un record. Rudolph Giuliani devient maire en 1994 et Times Square change de clientèle.",
          secrets: ["Ecaterina se réveille en 1996 et ne prévient personne.", "Michaela a déjà des infants qui se demandent à quoi ressemblerait la ville sans elle. Hellene Panhard en fait partie."], source: `${WEB}. Le livre de base de la 1re édition confirme que le Sabbat tient New York` },
        { de: 1998, a: 1999, titre: 'La bataille de New York', chef: ['Francisco Domingo de Polonia, Lasombra', "Tant que la bataille n'est pas livrée. Michaela est morte fin 1998, Calebros la remplace dans l'enclave."],
          texte: ["Fin 1998, Polonia propose à Michaela de parler. Il la tue pendant la rencontre. Un Nosferatu, Calebros, prend sa place à titre provisoire, sans en avoir envie.", [1999, "À l'été 1999, le Sabbat attaque Atlanta puis remonte la côte Est. Il dégarnit New York pour y arriver. C'est ce que la Camarilla attendait : elle fait entrer des centaines de combattants et prend la ville en quelques nuits."]],
          forces: [['Sabbat', 3, 'Sûr de lui, donc mal gardé.'], ['Camarilla', 3, 'Theo Bell et Lucinde mènent les combattants venus de tout le pays.'], ['Clans indépendants', 2, 'Tous ont été payés, et pas seulement en argent.']],
          clans: [['lasombra', 'Polonia dirige le Sabbat de la ville.'], ['nosferatu', 'Calebros gouverne depuis les tunnels.'], ['ventrue', "Jan Pieterzoon a préparé l'attaque, Londres l'a financée."], ['giovanni', 'Ils ont fait entrer les troupes. Prix : les âmes des vaincus.'], ['brujah', 'Theo Bell, Archonte, est partout où ça brûle.']],
          mortels: "La bourse s'envole, les loyers aussi. On se prépare au bug de l'an 2000. Les incendies et les fuites chimiques de l'automne 1999 occupent les journaux pendant trois jours.",
          secrets: ["Les Disciples de Seth ont vendu au Sabbat un « sang de Mathusalem » qui servait à suivre ses meutes.", "La quatrième nuit, le Tzimisce Lambach Ruthven croise sous la ville l'Antédiluvien de son clan et s'enfuit. Le Sabbat ne s'en remet pas.", "Polonia s'échappe avec une poignée de fidèles."], source: `${WEB}. Les romans placent la bataille en novembre 1999` },
        { de: 2000, a: 2004, titre: 'Le Prince malgré lui', chef: ['Calebros, Nosferatu', "Prince par intérim. Il cherche un remplaçant depuis le premier soir."],
          texte: ["La Camarilla a gagné une ville en ruine. Il faut nettoyer les nids du Sabbat, cacher les dégâts, et empêcher les vainqueurs de se battre pour les meilleurs quartiers.", "Calebros interdit toute Étreinte. Ses Fléaux parcourent les arrondissements et tuent ce qu'ils trouvent, surtout les sang-clair. Il n'aime pas ça. Il le fait quand même."],
          forces: [['Camarilla', 3, 'Elle tient la ville, pas encore ses rues.'], ['Sabbat', 2, 'Des meutes cachées qui attendent un chef.'], ['Anarchs', 2, 'Ils se sont battus et réclament leur part.'], ['Clans indépendants', 2, 'Créanciers de la victoire.']],
          clans: [['nosferatu', "Pour une fois, on les écoute avant de se boucher le nez."], ['ventrue', "Hellene Panhard se rend indispensable."], ['tremere', 'Sturbridge a perdu beaucoup des siens dans la guerre.'], ['gangrel', 'Le clan a quitté la secte. Ceux de Central Park restent.']],
          mortels: "Le 11 septembre 2001, les tours tombent. Les contrôles et les caméras arrivent partout, et ne repartiront plus. En août 2003, une panne géante éteint la ville.",
          secrets: ["Une semaine après les attentats, des agents fédéraux entrent dans le refuge d'une chef de la Main Noire. Quatorze n'en ressortent pas. C'est le début de la Seconde Inquisition.", 'La NSA lit le réseau des Nosferatu à partir de 2004, et New York en était un des nœuds.'], source: `${WEB}. Certaines listes font commencer le règne de Panhard dès 2001` },
        { de: 2005, a: 2018, titre: 'Le compromis Panhard', chef: ['Hellene Panhard, Ventrue', "Infante de Michaela. Choisie parce qu'elle ne faisait peur à personne, ce qui l'arrange."],
          texte: ["Panhard a mis tout le monde d'accord, faute de mieux. Elle garde Manhattan et laisse aux Anarchs de quoi se sentir libres, Staten Island pour commencer. La paix tient. Elle coûte cher en faveurs.", "Il n'y a plus de bataille rangée. On se dispute des permis de construire, des galeries, des clubs, et le droit d'habiter à moins d'une heure de l'Élysium."],
          forces: [['Camarilla', 4, 'La vitrine de la secte sur la côte Est.'], ['Anarchs', 2, 'Des Barons qui négocient plus qu\'ils ne se battent.'], ['Seconde Inquisition', 2, "La ville a la plus grosse police du pays."], ['Sabbat', 1, 'En fuite, ou dans les égouts.']],
          clans: [['ventrue', 'Wall Street, encore. La crise de 2008 a fait des morts des deux côtés.'], ['nosferatu', "Leur réseau est percé. Ils sont revenus au papier."], ['tremere', "Depuis la chute de Vienne en 2008, Sturbridge ne rend plus de comptes à personne."], ['brujah', 'Presque tous Anarchs après 2012.'], ['toreador', 'Chelsea, puis Brooklyn dès que les artistes y ont emménagé.']],
          mortels: "La crise de 2008 part de Wall Street. Occupy campe à Zuccotti Park en 2011. En octobre 2012, l'ouragan Sandy inonde le métro et prive le bas de Manhattan de courant pendant plusieurs nuits.",
          secrets: ["Panhard et le Baron Callihan sont amants et liés par le sang. Leur paix tient surtout à ça.", "Ecaterina est de retour sous le nom de Katherine Weise. Elle tient une galerie d'art."], source: WEB },
        { de: 2019, a: 2999, titre: 'La paix se fissure', chef: ['Hellene Panhard, Ventrue', 'Son autorité glisse, et son Shérif le voit.'],
          texte: ["Le Shérif Qadir al-Asmai fait respecter les Traditions à la lettre. Dans les couloirs, on parle déjà de ce qui viendra après Panhard. Chez les Anarchs, Boss Callihan arrondit les angles et Torque en a assez.", [2020, "En mars 2020, Callihan est retrouvé mort dans son bureau. La cour charge Julia Sowinski, seule Lasombra de la ville ou presque, de trouver un coupable. Tout le monde espère qu'elle s'arrêtera au premier."], [2024, "En 2024, des chasseurs payés par le milliardaire Aaron Fletcher font sauter l'Élysium du Queens. Panhard est blessée. Qadir finit par tuer Fletcher, contre l'avis de son Prince."]],
          forces: [['Camarilla', 3, 'Riche, installée, inquiète.'], ['Anarchs', 3, 'Plusieurs Barons, pas toujours d\'accord entre eux.'], ['Seconde Inquisition', 3, 'Et des chasseurs privés, depuis peu.'], ['Sabbat', 1, 'On le dit parti.']],
          clans: [['ventrue', 'Le Prince et ses rivaux polis.'], ['assamite', 'Qadir al-Asmai est Shérif.'], ['tremere', 'Aisling Sturbridge, Haute Régente de la Fondation des Cinq Arrondissements.'], ['brujah', 'Torque est la voix dure des Anarchs.'], ['lasombra', 'Admis depuis peu, tenus à distance.'], ['nosferatu', 'Kaiser vend des informations à qui peut payer.']],
          mortels: "Au printemps 2020, la ville la plus bruyante du pays se tait. Les hôpitaux débordent, des camions frigorifiques attendent devant les portes. Chasser dans des rues vides, avec un masque, ne ressemble à rien de connu.",
          secrets: ["Thomas Arturo, à la cour, provoque des crises pour s'amuser. Il en a déjà sacrifié plus d'un.", "Le conseil et Torque ont fait tuer Callihan ensemble, quand il a cessé d'être utile.", "En 2025, la Ravnos Kali s'enfuit de New York avec une fiole du sang de l'Antédiluvien de son clan."], source: `${WEB}. Cette période vient surtout des jeux « Coteries of New York » et « Shadows of New York »`, fin: 2025 },
      ],
      faits: [
        [1609, 'Henry Hudson remonte le fleuve.', 'm'], [1625, "Les premiers vampires d'Europe débarquent avec les Hollandais."], [1664, 'Les Anglais prennent la ville.', 'm'], [1669, 'Bernhard Heyn se dit Prince.'], [1712, 'Révolte des esclaves, écrasée.', 'm'], [1776, 'Bataille de New York. Joseph Wellesley est pendu, puis Étreint.'], [1783, 'Les Anglais évacuent la ville. La Camarilla perd ses appuis.'], [1835, 'Un incendie détruit le quartier de Wall Street.', 'm'], [1863, 'Émeutes de la conscription.', 'm'], [1898, 'Les cinq arrondissements sont réunis.', 'm'],
        [1900, 'Pembroke perd son titre le premier jour du siècle.'], [1920, 'Une bombe explose à Wall Street.', 'm'], [1929, 'Krach boursier. Michaela achète.'], [1969, 'Ecaterina disparaît pendant la Palla Grande.'], [1977, 'Panne de courant du 13 juillet, pillages et incendies.', 'm'], [1980, 'Michaela se proclame Prince.'], [1998, 'Polonia tue Michaela pendant des pourparlers.'], [1999, 'Bataille de New York. La Camarilla prend la ville.'], [2001, 'Attentats du 11 septembre.', 'm'], [2005, 'Calebros se retire. Hellene Panhard devient Prince.'],
        [2008, 'Crise financière.', 'm'], [2012, 'Les Brujah quittent la Camarilla. Sandy inonde la ville en octobre.'], [2019, 'Les Lasombra entrent dans la Camarilla.'], [2020, 'Le Baron Callihan est retrouvé mort.'], [2024, "Des chasseurs détruisent l'Élysium du Queens."], [2025, 'Kali quitte la ville avec une relique ravnos.'],
      ] },
    { id: 'paris', nom: 'Paris', pays: 'France', lat: 48.86, lon: 2.35,
      epoques: [
        { de: 1, a: 507, titre: 'Lutèce', chef: ['Personne de connu', "Aucun livre ne nomme de Prince pour ces siècles-là."],
          texte: ["Une petite ville romaine sur la rive gauche, avec ses thermes et ses arènes. Le vrai pouvoir est ailleurs, à Rome ou à Lyon. Les vampires qui comptent y sont aussi.", [451, "Un très vieux Ventrue, Alexandre, passe pour avoir aidé à unir ceux qui viennent de repousser Attila. Le nom est à retenir."]],
          forces: [['Ventrue', 2, 'Venus derrière les légions.'], ['Nosferatu', 2, 'Au bord de la Seine depuis les premières cabanes.'], ['Lupins', 3, 'Les forêts commencent au bout des champs.']],
          clans: [['nosferatu', "Leur nid parisien est plus vieux que les murs."], ['ventrue', "Rome est leur affaire, donc la Gaule aussi."], ['brujah', 'Plus au sud, Marseille est à eux.']],
          mortels: "Les Romains bâtissent Lutèce après la conquête. Au Ve siècle, la ville se replie sur son île. Clovis en fait sa capitale en 508.",
          secrets: ["Les Nosferatu de Paris descendent de Dame Mnemach. Leur peau laisse voir ce qu'il y a dessous, et ils se disent Parisii avant de se dire Nosferatu."], source: `${WEB}. La situation de la ville elle-même est notre interprétation` },
        { de: 508, a: 1222, titre: 'La Grande Cour', chef: ['Alexandre, Ventrue', "Quatrième génération, visage d'adolescent. Il a l'air d'un page et parle comme un empereur."],
          texte: ["Alexandre règne sur Paris, et une bonne partie du royaume suit. Sa Grande Cour réunit les seigneurs ventrue et les Cours d'Amour des Toréador. On y vient de loin pour plaider ou pour se faire voir.", [1000, "Depuis le XIe siècle, la comtesse Saviarre d'Auvergne partage le pouvoir avec lui. Les demandes passent par elle. Les refus aussi."], [1200, "La Reine Salianna, à la tête des Toréador, sourit beaucoup ces temps-ci."]],
          forces: [['Ventrue', 4, 'La Grande Cour est à eux.'], ['Toréador', 3, "Les Cours d'Amour savent tout ce qui se dit."], ['Bas Clans', 1, "Tolérés tant qu'on ne les voit pas."]],
          clans: [['ventrue', 'Le Prince et ses vassaux.'], ['toreador', 'Alliés du trône, pour le moment.'], ['nosferatu', 'Sous la ville, comme toujours.']],
          mortels: "Les Vikings assiègent Paris en 885. Philippe Auguste pave les rues et entoure la ville d'un mur. Notre-Dame monte à partir de 1163, et les écoles de la rive gauche deviennent l'Université.",
          secrets: ["Alexandre n'a plus toute sa tête depuis qu'il a perdu ceux qu'il aimait. Sa cour le sait et n'en parle pas.", "Salianna prépare sa chute avec l'aide de Geoffroi, le propre infant du Prince."], source: `${WEB}. Le début du règne n'est pas daté` },
        { de: 1223, a: 1492, titre: 'Le Prince templier', chef: ['Geoffroi du Temple, Ventrue', "Infant d'Alexandre. Il porte la couronne, Salianna choisit la tenue."],
          texte: ["Alexandre a été chassé de la ville par sa propre cour. Son infant lui succède avec l'appui des Toréador, et tout le monde fait semblant de trouver ça normal.", "Geoffroi aime l'ordre et les serments. Mais les décisions importantes se prennent chez Salianna, avant le conseil. Les Ventrue du royaume l'ont remarqué.", [1307, "L'arrestation des Templiers a privé le Prince de son meilleur appui chez les mortels."]],
          forces: [['Toréador', 4, 'Le pouvoir derrière le trône.'], ['Ventrue', 3, 'Le titre, et des vassaux agacés.'], ['Inquisition', 3, 'Elle brûle aussi des vampires.']],
          clans: [['ventrue', 'Le Prince.'], ['toreador', 'Salianna et les Cours d\'Amour.'], ['nosferatu', 'Mieux informés que le conseil.'], ['tremere', 'Leur Fondation du quartier latin est une des plus anciennes du clan.']],
          mortels: "L'Inquisition naît dans le royaume, contre les Cathares. Philippe le Bel fait arrêter les Templiers en 1307. La peste arrive en 1348, puis les Anglais tiennent Paris de 1420 à 1436.",
          secrets: ["En 1230, une étrangère nommée Héléna étreint un jeune lettré parisien. On le connaîtra sous le nom de François Villon. Elle repart à la poursuite de son ennemi, qui la mènera jusqu'à Chicago.", "Alexandre est parti vers l'est avec quelques fidèles. Personne à la cour ne pose de questions sur lui."], source: `${WEB}. La fin du règne de Geoffroi n'est pas datée : il dure ici jusqu'à la naissance de la Camarilla, faute de mieux` },
        { de: 1493, a: 1788, titre: "L'Ancien Régime des Toréador", chef: ['Beatrix, Toréador', "François Villon est son premier lieutenant. D'autres livres le disent déjà Prince dès le XVIe siècle."],
          texte: ["La Camarilla est née, et Paris devient la ville où ses Anciens aiment être vus. La cour des vampires copie celle du roi, avec ses favoris et ses disgrâces. Un mot de travers coûte un territoire.", [1682, "Le roi vit à Versailles, et une partie de la cour nocturne l'a suivi. Paris gronde sans ses maîtres, et peu d'entre eux prennent la peine d'écouter."]],
          forces: [['Camarilla', 4, "Paris est l'un de ses plus beaux salons."], ['Sabbat', 1, 'Des agents, aucune meute installée.'], ['Anarchs', 1, "Des cafés, des pamphlets. On en rit."]],
          clans: [['toreador', 'La cour est à eux.'], ['ventrue', "Ils prêtent de l'argent à tout le monde."], ['tremere', 'Près de la Sorbonne, derrière de lourdes portes.'], ['brujah', "Ils lisent les philosophes et prennent des notes."], ['nosferatu', 'Ils demandent des droits. On leur promet une réponse.']],
          mortels: "La Saint-Barthélemy ensanglante la ville en août 1572. Louis XIV s'installe à Versailles en 1682. Un siècle plus tard, le royaume est ruiné et le pain est cher.",
          secrets: ["Violetta, infante de Villon, devient Justicar des Toréador en 1666. Elle le restera deux siècles.", "Goratrix a dirigé la Fondation de Paris avant de trahir les Tremere pour le Sabbat."], source: `${WEB}. Les livres se contredisent sur le Prince : Beatrix jusqu'en 1789 pour l'un, Villon dès le XVIe siècle pour un autre` },
        { de: 1789, a: 1799, titre: 'La Terreur', chef: ['Personne', 'Beatrix a perdu la ville. Villon a fui.'],
          texte: ["En octobre 1789, la foule marche sur Versailles. Des agents du Sabbat marchent avec elle. Villon s'échappe de justesse et des vampires vieux de plusieurs siècles finissent la nuit au bout d'une pique.", "La cour n'existe plus. Un titre de noblesse attire le bourreau, un hôtel particulier attire les pillards. Les Anarchs tiennent des quartiers entiers.", [1793, "La guillotine travaille tous les jours. Jamais le sang n'a été aussi facile à trouver, ni les refuges aussi mal fermés."]],
          forces: [['Camarilla', 1, 'Dispersée, déguisée, souvent à Londres.'], ['Anarchs', 3, 'Ils prennent la Révolution au mot.'], ['Sabbat', 3, 'Il souffle sur les braises.']],
          clans: [['brujah', 'Enfin.'], ['toreador', "Partis, cachés ou détruits. Les bohèmes du clan s'en sortent mieux que les courtisans."], ['ventrue', "Ils ont perdu leurs terres avec l'aristocratie."], ['nosferatu', "Ils cachent des fuyards et se font payer d'avance."]],
          mortels: "La Bastille tombe le 14 juillet 1789. Le roi est guillotiné en janvier 1793. La Terreur s'arrête avec Robespierre, en juillet 1794, et Bonaparte prend le pouvoir en novembre 1799.",
          secrets: ["Villon a mis en scène sa propre mort. Il attend en Angleterre que les mortels se fatiguent.", "À Londres, Mithras disparaît en 1798 en cherchant quelque chose dans la France en révolution."], source: WEB },
        { de: 1800, a: 1869, titre: 'Le retour de Villon', chef: ['François Villon, Toréador', "Prince de Paris, et de toute la France si on l'écoute."],
          texte: ["Villon est revenu, a rassemblé les Toréador et repris la ville. Les Anarchs ont cédé rue après rue. Il règne depuis le Louvre, et ses invités doivent traverser toute la galerie avant de pouvoir le saluer.", [1830, "En 1830, il en a fini avec ses opposants à Montmartre. On parle du massacre à voix basse, et la bohème du clan ne s'en est pas remise."], [1853, "Les travaux d'Haussmann éventrent les vieux quartiers. Des refuges disparaissent en une matinée, au soleil."]],
          forces: [['Camarilla', 4, "Elle a repris la ville et compte la garder."], ['Anarchs', 1, 'Écrasés en 1830, si ce n\'est avant.'], ['Sabbat', 1, 'Il a manqué sa chance.']],
          clans: [['toreador', 'Le Prince et tout ce qui brille autour.'], ['brujah', 'Vaincus deux fois en quarante ans.'], ['ventrue', 'La Bourse et les chemins de fer les consolent.'], ['nosferatu', 'Les nouveaux égouts leur plaisent beaucoup.'], ['tremere', 'Discrets, donc surveillés.']],
          mortels: "Napoléon est sacré à Notre-Dame en 1804. Paris se soulève en juillet 1830, puis en février 1848. À partir de 1853, Haussmann perce les boulevards.",
          secrets: ["Villon a une liaison avec une personne du clan Tzimisce, qu'il appelle Sasha. La cour ne doit pas l'apprendre."], source: WEB },
        { de: 1870, a: 1913, titre: 'La Commune et la Belle Époque', chef: ['François Villon, Toréador', 'Au Louvre, malgré les incendies.'],
          texte: ["La guerre, le siège, puis la Commune. En mai 1871 les Tuileries brûlent, à deux pas du trône. Les vampires de Paris ont vu le feu de trop près et en parlent encore.", "Ensuite on reconstruit. Chacun pousse ses architectes et ses élus, Villon le premier.", [1889, "La tour Eiffel divise la cour. Le Prince l'a trouvée affreuse, puis il a cessé d'en parler."]],
          forces: [['Camarilla', 4, "Peu de villes d'Europe sont aussi bien tenues."], ['Anarchs', 1, 'La Commune leur a donné des martyrs.'], ['Clans indépendants', 1, "Les Sétites n'ont jamais réussi à s'implanter ici."]],
          clans: [['toreador', "Leur plus belle époque, et ils le savent."], ['brujah', 'Ils ont perdu des amis sur les barricades.'], ['malkavien', 'Ils font et défont les artistes, parfois dans la même semaine.'], ['tremere', 'Les salons occultes les amusent.']],
          mortels: "Les Prussiens assiègent la ville à l'hiver 1870. La Commune tient soixante-douze jours et finit dans le sang. Les Expositions de 1889 et 1900 amènent des millions de visiteurs.",
          secrets: ["Violetta n'est plus Justicar. Son sire a perdu une voix qui comptait dans les conseils de la secte."], source: `${WEB}. L'avis du Prince sur la tour Eiffel est de nous` },
        { de: 1914, a: 1989, titre: 'Guerres et barricades', chef: ['François Villon, Toréador', 'Toujours lui.'],
          texte: ["Les livres disent peu de choses de ces années à Paris, sinon que Villon garde son trône. Deux guerres passent. Les vieux vampires savent se taire et attendre.", [1940, "Une ville occupée, c'est un couvre-feu, des contrôles et des portes enfoncées à l'aube. Chasser devient un métier."], [1945, "La haute couture reprend, et le Prince aussi. Il s'intéresse beaucoup aux mannequins."], [1968, "En mai 1968, Villon a quitté Paris pendant une semaine. Il est revenu comme si de rien n'était. Les Anarchs s'en souviennent."]],
          forces: [['Camarilla', 4, 'Un seul Prince depuis Napoléon, ça crée des habitudes.'], ['Anarchs', 2, "Dans les quartiers de l'est."], ['Sabbat', 1, 'Quelques meutes près des abattoirs.']],
          clans: [['toreador', 'Le Louvre, puis la mode.'], ['brujah', "Mai 68 leur a rendu le sourire."], ['nosferatu', "Le métro a doublé la taille de leur domaine."], ['tremere', 'Toujours près du Panthéon.']],
          mortels: "Paris est occupé de juin 1940 à août 1944. La guerre d'Algérie arrive jusque sur la Seine en octobre 1961. En mai 1968, les étudiants dressent des barricades au quartier latin.",
          secrets: ["Un vampire a pris le nom d'un poète né deux siècles après son Étreinte. Lequel des deux a emprunté l'autre ? Villon ne répond pas à cette question."], source: `${WEB}. Seules la fuite de mai 1968 et la durée du règne sont attestées, l'Occupation est notre interprétation` },
        { de: 1990, a: 2007, titre: 'Le roi du Louvre', chef: ['François Villon, Toréador', "L'un des Princes les plus vieux et les plus écoutés d'Europe."],
          texte: ["On ne lance ni un créateur ni une exposition à Paris sans l'accord du Prince. Les autres clans vivent de ce qu'il laisse, et beaucoup en ont assez.", "Les Brujah veulent une place au conseil. Les Nosferatu réclament des droits qu'on leur promet depuis des siècles. Dans le 19e arrondissement, les Anarchs complotent, et Villon les laisse faire juste assez pour les garder tranquilles."],
          forces: [['Camarilla', 4, 'Un règne lourd, mais solide.'], ['Anarchs', 2, 'Parmi les plus actifs de France, dans le 19e.'], ['Sabbat', 2, 'Dans le 19e et le 20e, avec des recrues chez les riches.'], ["Vampires d'Orient", 1, 'Une petite cour dans le 13e.']],
          clans: [['toreador', 'Le 1er arrondissement et la mode.'], ['tremere', 'La Fondation du 5e, près de la Sorbonne.'], ['brujah', 'Ils veulent plus, et le disent.'], ['nosferatu', 'Les Parisii, sous la ville depuis Lutèce.'], ['malkavien', 'Leurs Anciens font et brisent des carrières.']],
          mortels: "La pyramide du Louvre est encore neuve. La tempête de décembre 1999 couche les arbres de Versailles. À l'automne 2005, les banlieues s'embrasent pendant trois semaines.",
          secrets: ["Dix-sept Kuei-jin vivent dans le 13e arrondissement en 1999. Leur reine s'appelle Li-Li.", "Au milieu des années 2000, Villon aide à livrer le Sabbat de Montréal à la Seconde Inquisition. Il a donc parlé à des chasseurs, et quelqu'un pourrait s'en souvenir."], source: `${WEB}, avec un détail tiré d'un hors-série de Casus Belli` },
        { de: 2008, a: 2021, titre: 'Sous surveillance', chef: ['François Villon, Toréador', 'Moins de fêtes, plus de gardes.'],
          texte: ["Vienne est tombée en 2008. La Seconde Inquisition a des alliés dans les services français comme ailleurs, et la cour a rangé ses téléphones. Le Prince reçoit toujours, sur invitation manuscrite.", [2012, "Londres a perdu ses vampires en quelques nuits. Des survivants arrivent par la Manche. Paris les loge, les interroge et ne leur promet rien."], [2015, "Depuis les attentats, des soldats patrouillent devant les gares et les musées. Le Louvre n'a jamais été aussi bien gardé, ni aussi difficile à habiter."]],
          forces: [['Camarilla', 3, 'Le trône tient, la cour maigrit.'], ['Anarchs', 2, 'La rupture avec la secte leur amène du monde.'], ['Seconde Inquisition', 3, 'Caméras, services secrets et état d\'urgence.'], ['Sabbat', 1, 'Beaucoup sont partis vers le Moyen-Orient.']],
          clans: [['toreador', 'Ils protègent leur Prince et leurs places.'], ['tremere', 'Sans Vienne, la Fondation décide seule.'], ['brujah', 'Le clan a quitté la Camarilla. Ici, Villon les avait déjà perdus.'], ['nosferatu', 'Leur réseau informatique est grillé. Ils connaissent encore les tunnels.']],
          mortels: "Les attentats de janvier et novembre 2015 changent la ville. Notre-Dame brûle le 15 avril 2019. Au printemps 2020, on ne sort plus sans attestation.",
          secrets: ["Au début des années 2020, François Dumas, infant de Villon, est libéré. Le Prince part pour Montréal, et la suite n'est pas racontée."], source: `${WEB}. Peu de livres V5 parlent de Paris : la situation locale est en partie notre interprétation` },
        { de: 2022, a: 2999, fin: 2022, titre: 'Le trône silencieux', chef: ['François Villon, en théorie', "Personne ne l'a vu en public depuis 2022."],
          texte: ["Les convocations portent encore son sceau. Quelqu'un les écrit. La plupart des vampires de Paris pensent que le Prince attend son heure, comme il l'a déjà fait. D'autres ont commencé à compter leurs alliés.", "Et on murmure que celui qu'on a aperçu l'autre nuit n'était pas lui."],
          forces: [['Camarilla', 3, 'Elle gouverne au nom d\'un absent.'], ['Anarchs', 2, 'Ils testent les limites.'], ['Seconde Inquisition', 3, 'Elle, au moins, sait ce qu\'elle cherche.']],
          clans: [['toreador', "Tout leur pouvoir tient à un nom."], ['ventrue', "Paris n'a pas eu de Prince ventrue depuis le Moyen Âge. Ils y pensent."], ['brujah', 'Ils attendent la première erreur.'], ['nosferatu', "S'ils savent où il est, ils ne le disent pas gratuitement."]],
          mortels: "Paris accueille les Jeux olympiques à l'été 2024, sous des milliers de caméras. Notre-Dame rouvre en décembre.",
          secrets: ["Des imposteurs jouent peut-être son rôle. À vous de décider qui les paie."], source: `${WEB}. Seule la disparition de Villon est attestée` },
      ],
      faits: [
        [451, 'Attila contourne Paris et perd aux champs Catalauniques.', 'm'], [508, 'Clovis fait de Paris sa capitale.', 'm'], [885, 'Siège viking.', 'm'], [1163, 'Début du chantier de Notre-Dame.', 'm'], [1223, 'Geoffroi du Temple remplace Alexandre, chassé par sa cour.'], [1230, 'Héléna étreint celui qui sera François Villon.'], [1307, 'Arrestation des Templiers.', 'm'], [1348, 'La peste arrive.', 'm'],
        [1572, 'Massacre de la Saint-Barthélemy.', 'm'], [1666, 'Violetta, infante de Villon, devient Justicar.'], [1682, 'La cour du roi s\'installe à Versailles.', 'm'], [1789, 'Villon fuit Versailles. La cour des vampires disparaît.'], [1793, 'Louis XVI est guillotiné.', 'm'], [1800, 'Villon reprend Paris, à peu près à cette date.'], [1830, 'Massacre de Montmartre, chez les vampires.'], [1871, 'La Commune. Les Tuileries brûlent.', 'm'], [1889, 'Inauguration de la tour Eiffel.', 'm'],
        [1940, 'Les Allemands entrent dans Paris.', 'm'], [1944, 'Libération de Paris.', 'm'], [1968, 'Villon quitte la ville pendant une semaine.'], [1999, 'Dix-sept Kuei-jin sont recensés dans le 13e.'], [2008, 'La Fondation de Vienne est détruite.'], [2012, 'Londres tombe. Ses survivants se dispersent.'], [2015, 'Attentats de janvier et de novembre.', 'm'], [2019, 'Notre-Dame brûle.', 'm'], [2022, 'Dernière apparition connue de Villon.'], [2024, 'Jeux olympiques.', 'm'],
      ] },
    { id: 'londres', nom: 'Londres', pays: 'Angleterre, Royaume-Uni', lat: 51.51, lon: -0.13,
      epoques: [
        { de: 1, a: 70, titre: 'Avant Mithras', chef: ['Personne', "Ceux qui vivent ici n'ont pas de mot pour Prince."],
          texte: ["Des marais, un fleuve large, quelques villages. Les Romains débarquent en 43 et bâtissent un pont, puis un port.", [60, "La reine Boudicca a brûlé la ville entière en une nuit. Les vampires arrivés avec les légions y ont laissé des leurs."]],
          forces: [['Lupins', 4, "L'île leur appartient encore."], ['Vampires', 1, 'Des chasseurs isolés, puis des Romains.']],
          clans: [['gangrel', 'Ils étaient là avant les routes.'], ['ventrue', 'Arrivés dans les bagages de Rome.']],
          mortels: "Londinium est fondée vers 47. Treize ans plus tard, la révolte de Boudicca la réduit en cendres.",
          secrets: ["À Rome, un dieu vivant s'ennuie au Sénat des vampires. Il s'appelle Mithras et il a mis le doigt sur une carte."], source: 'libre interprétation, sauf l\'arrivée prochaine de Mithras' },
        { de: 71, a: 409, titre: 'Le dieu soleil', chef: ['Mithras, Ventrue', 'Quatrième génération. Les soldats le prient, et il écoute.'],
          texte: ["Mithras a quitté le Sénat éternel de Rome pour une ville de province. Il se dit premier entre égaux. Les autres vampires de Londinium ont compris ce que ça voulait dire.", "Son culte recrute dans l'armée. Les fidèles se retrouvent dans un temple sous terre, près du Walbrook, et boivent à une coupe dont ils ne parlent pas."],
          forces: [['Culte de Mithras', 4, 'Des légionnaires, des marchands, des juges.'], ['Lupins', 3, 'Au-delà des murs.']],
          clans: [['ventrue', 'Mithras, donc tout le reste.'], ['gangrel', 'Ils évitent la ville.']],
          mortels: "Londinium devient la capitale de la province. Un mur l'entoure vers l'an 200, et le temple de Mithra ouvre au siècle suivant. En 410, Rome ne répond plus.",
          secrets: ["Il a été étreint en 1258 avant Jésus-Christ. Il se croit vraiment un dieu, et cette certitude est la seule prise qu'on ait sur lui."], source: WEB },
        { de: 410, a: 1065, titre: 'Le dieu dort', chef: ['Personne', 'Mithras est en torpeur, caché, et son culte meurt sans lui.'],
          texte: ["Les légions sont parties et la ville s'est vidée. Quelques vampires chassent dans des ruines. Les plus vieux savent que quelqu'un dort dessous et choisissent un autre quartier.", [886, "Le roi Alfred a relevé les murs. Le port revit, les Danois aussi en profitent."]],
          forces: [['Vampires', 1, 'Dispersés, sans maître.'], ['Lupins', 4, "Revenus jusqu'aux portes."], ['Église', 2, 'Elle remplace les vieux dieux, un par un.']],
          clans: [['gangrel', "Venus avec les Danois, ou bien avant."], ['ventrue', 'De petits seigneurs, chacun sur sa colline.']],
          mortels: "Les Saxons s'installent à côté de l'ancienne ville. Les Vikings la prennent au IXe siècle et Alfred la récupère en 886. Édouard le Confesseur fonde l'abbaye de Westminster.",
          secrets: ["Le corps de Mithras vaut plus que la ville. Le premier qui le trouve peut devenir son serviteur, ou bien le boire."], source: `${WEB}. Presque rien n'est écrit sur cette période` },
        { de: 1066, a: 1153, titre: 'Les trois Normands', chef: ['Un triumvirat normand', "Trois vampires venus avec Guillaume. Aucun ne fait confiance aux deux autres."],
          texte: ["Hastings a changé les seigneurs du jour, et ceux de la nuit ont suivi. Trois Normands se partagent Londres, la Tour et ses environs.", [1085, "Mithras est réveillé. Il a trouvé ses temples enterrés et des étrangers dans sa ville. Il est reparti chercher des alliés, sans élever la voix."]],
          forces: [['Triumvirat', 3, 'Il tient la ville, moins bien les campagnes.'], ['Mithras', 2, 'Il voyage et il recrute.'], ['Lupins', 3, 'Le Nord est à eux.']],
          clans: [['ventrue', 'Des deux côtés du conflit.'], ['toreador', "Ils arrivent avec la cour d'Anjou."], ['gangrel', 'Beaucoup gardent leur vieille rancune contre les Normands.']],
          mortels: "Guillaume est couronné à Westminster à Noël 1066 et fait bâtir la Tour. La guerre civile entre Étienne et Mathilde dure jusqu'en 1153.",
          secrets: ["Les livres ne s'accordent pas sur la nuit du réveil : 1066, 1069 ou 1085. Mithras laisse courir les trois versions."], source: WEB },
        { de: 1154, a: 1485, titre: "Les Baronnies d'Avalon", chef: ['Mithras, Ventrue', "Monarque des Baronnies d'Avalon. Londres est son fief et son trône."],
          texte: ["Mithras a repris Londres l'année du couronnement d'Henri II. Des barons vampires lui doivent l'hommage dans presque toutes les îles. Ses satrapes font appliquer les Lois du Sang.", [1212, "En 1212, Horus l'a combattu à travers la ville jusqu'à l'aube. Mithras a fui, un poignard volé à la main. Il écoute mieux son conseil depuis."], [1348, "La peste a servi de prétexte. Il a chassé les Tremere et les Sétites."]],
          forces: [['Baronnies', 4, 'Un royaume entier derrière un seul vampire.'], ['Bas Clans', 1, "Exclus du conseil, puis de la ville."], ['Inquisition', 1, 'Plus lente ici que sur le continent.']],
          clans: [['ventrue', 'Mithras et ses barons.'], ['toreador', "Rivaux venus d'Anjou, puis d'Écosse."], ['brujah', "Ils rejoindront les révoltes."], ['tremere', 'Bannis après 1348.'], ['seth', 'Bannis eux aussi. Ils reviennent toujours.']],
          mortels: "Jean sans Terre signe la Grande Charte en 1215. La peste tue près de la moitié des Londoniens en 1348 et 1349. Les paysans de Wat Tyler entrent dans la ville en 1381.",
          secrets: ["Roger de Camden, son chambellan, est un Cappadocien. Le clan disparaîtra. Lui, non."], source: WEB },
        { de: 1486, a: 1665, titre: 'Une Camarilla à sa façon', chef: ['Mithras, Ventrue', "Il accepte les Traditions, à condition que personne ne lui demande d'obéir."],
          texte: ["Ses Lois du Sang ressemblent maintenant aux Traditions. La Convention des Épines s'est tenue en Angleterre, et Mithras a joué les hôtes. Il n'a pas rejoint la secte pour autant.", "Le danger vient du nord. Les Toréador d'Écosse veulent Londres, et le duc d'Ambre, son propre sénéchal, leur écrit.", [1649, "On a coupé la tête du roi. Mithras soutenait le Parlement. Une Justicar, Violetta, est venue séparer les Ventrue et les Toréador."]],
          forces: [['Mithras', 4, 'Affaibli par les barons, jamais délogé.'], ['Camarilla', 2, 'Reconnue, tenue à distance.'], ["Toréador d'Écosse", 3, "Ils ont l'oreille des Stuarts."], ['Anarchs', 1, "Il les a fait brûler au soleil, devant témoins."]],
          clans: [['ventrue', 'Valerius monte à la cour.'], ['toreador', 'La guerre froide avec le Nord.'], ['brujah', 'Ils comptent leurs morts de la guerre des Deux-Roses.']],
          mortels: "Henri VIII rompt avec Rome et ferme les monastères. Shakespeare joue au Globe à partir de 1599. La guerre civile mène Charles Ier à l'échafaud en 1649, et la peste revient en 1665.",
          secrets: ["Camden est assassiné en 1514. Officiellement. Il tiendra encore Édimbourg au XXIe siècle.", "Le duc d'Ambre a renseigné les Toréador d'Écosse pendant des années."], source: `${WEB}. Le rôle de Violetta est daté différemment selon les pages` },
        { de: 1666, a: 1797, titre: 'Après le Grand Incendie', chef: ['Mithras, Ventrue', "Il règne sur une ville neuve, avec beaucoup moins de vampires."],
          texte: ["Quatre jours de feu ont détruit la ville et une bonne partie de ceux qui s'y cachaient. On accuse les Giovanni, un Tremere, un Sétite nommé Jocalo. Mithras a banni ceux qu'il pouvait bannir.", [1693, "Le traité de Durham a réglé la querelle avec les Toréador : Londres et le sud sont à lui. Quelques Toréador vivent en ville, et ils y sont un peu otages."]],
          forces: [['Mithras', 4, 'Plus personne ne lui dispute la ville.'], ['Toréador', 2, 'Tenus par le traité de Durham.'], ['Anarchs', 1, 'Mithras les voit derrière chaque réforme.'], ['Clans indépendants', 1, 'Bannis, donc clandestins.']],
          clans: [['ventrue', 'La City, les compagnies, le Parlement.'], ['toreador', 'Le théâtre sous surveillance.'], ['seth', 'Officiellement absents.'], ['giovanni', 'Des banquiers bien trop aimables.']],
          mortels: "Le feu détruit treize mille maisons en septembre 1666. Wren rebâtit Saint-Paul. La Glorieuse Révolution met Guillaume d'Orange sur le trône en 1689, et l'empire s'étend.",
          secrets: ["Anne Bowesley a convaincu des lords d'appeler Guillaume d'Orange. Elle était encore mortelle. Valerius l'a étreinte peu après."], source: WEB },
        { de: 1798, a: 1884, titre: 'Le trône vide', chef: ['Valerius, Ventrue', 'Sénéchal, régent, et Prince dans tout sauf le titre.'],
          texte: ["Mithras a quitté Londres en 1798 et n'a plus donné de nouvelles. Valerius gouverne en son nom et change peu à peu les serrures.", "La ville grossit sans fin, dans la fumée. Le Sabbat a tenté un soulèvement. Dans l'East End, un Nosferatu se fait appeler Prince et ses pauvres le croient."],
          forces: [['Ventrue', 3, 'Le régent et son cercle.'], ['Sabbat', 2, 'Battu, mais il a goûté à la ville.'], ['Clans indépendants', 3, 'Sétites et Ravnos profitent du vide.'], ['East End', 2, 'Un autre Prince, une autre loi.']],
          clans: [['ventrue', "Valerius, et son infante Anne qui apprend vite."], ['nosferatu', 'Fagin, le « Prince de l\'East End ».'], ['seth', 'De retour, avec un temple.'], ['ravnos', "Installés dans l'est."], ['tremere', "Mal vus du trône, mais représentés au conseil."]],
          mortels: "Londres passe d'un million à près de cinq millions d'habitants. La Grande Puanteur de 1858 fait enfin creuser des égouts, et le premier métro roule en 1863.",
          secrets: ["Valerius n'a pas beaucoup cherché son maître.", "Anne Bowesley a deux diableries à cacher, toutes deux commises avec l'accord discret de quelqu'un de haut placé. Les livres ne disent pas quand."], source: WEB },
        { de: 1885, a: 1939, titre: 'Le retour du maître', chef: ['Mithras, Ventrue', 'Anne Bowesley est sa sénéchale. Valerius a perdu sa charge.'],
          texte: ["Mithras est revenu en 1885, sans explication et de très mauvaise humeur. Il a trouvé des Sétites dans sa ville et des Ravnos dans ses rues. Les vieilles lois ont repris du service.", "Il ne va pas bien. Il oublie des visages, ou en appelle d'autres par des noms morts. Lady Anne termine ses phrases avec beaucoup de tact.", [1918, "La Grande Guerre a vidé les rangs des goules et rempli les salons d'occultistes. Les Tremere en profitent."]],
          forces: [['Mithras', 4, "Craint, plus qu'obéi."], ['Tremere', 2, "L'occultisme à la mode les ramène."], ['Anarchs', 2, 'Les docks et les syndicats.'], ['Clans indépendants', 2, 'Chassés de nouveau.']],
          clans: [['ventrue', 'Mithras règne, Anne administre.'], ['tremere', 'Trop présents au goût du Prince.'], ['seth', 'La Sétite Kemintiri a failli le briser.'], ['brujah', 'Avec les dockers en grève.'], ['malkavien', "Mithras s'en sert contre les Tremere."]],
          mortels: "Jack l'Éventreur tue à Whitechapel en 1888. Les dirigeables bombardent la ville en 1915. Entre les deux guerres, Londres reste la plus grande place financière d'Europe.",
          secrets: ["Kemintiri l'a rendu fou au point qu'on l'a enfermé quelque temps dans un asile. Regina Blake l'en a sorti.", "Dracula est passé par Londres. Mithras l'a regardé faire."], source: WEB },
        { de: 1940, a: 1995, titre: 'La régente', chef: ['Anne Bowesley, Ventrue', "Elle garde le trône. Mithras a disparu sous les bombes."],
          texte: ["Une bombe allemande est tombée sur le refuge de Mithras. Anne a fait courir le bruit que des Lupins l'avaient tué, et elle a regardé qui se réjouissait. Les Tremere se sont réjouis.", "Ils ont été chassés du conseil, avec d'autres. Les places sont allées à des gens sûrs. Elle ne se dit pas encore Reine.", [1977, "Les Anarchs ont trouvé leur musique, et des salles pour la jouer."]],
          forces: [['Camarilla', 4, 'Une cour fidèle, choisie nom par nom.'], ['Anarchs', 2, 'Nombreux, jeunes et bruyants.'], ['Tremere', 1, 'Une petite Fondation, sous conditions.'], ['Sabbat', 1, 'Des recruteurs dans les quartiers pauvres.']],
          clans: [['ventrue', 'Tous les postes qui comptent.'], ['tremere', 'Tombés dans le piège.'], ['toreador', "Payés pour rester calmes."], ['brujah', 'Elle les utilise sans le leur dire.'], ['giovanni', 'Les Docklands, à partir des années 1980.']],
          mortels: "Le Blitz commence en septembre 1940 et tue plus de vingt mille Londoniens. L'empire se défait, les docks ferment. Dans les années 1980, la City construit des tours à leur place.",
          secrets: ["Valerius et le Nosferatu Richard de Worde ont tendu un piège à Mithras. Valerius se vante même de l'avoir tué, à tort.", "Le Prince dort toujours."], source: `${WEB}. Le piège vient de la V5, les livres plus anciens ne parlent que de la bombe` },
        { de: 1996, a: 2011, titre: 'Queen Anne', chef: ['Anne Bowesley, Ventrue', 'On lui dit « Majesté ». Elle ne corrige plus personne.'],
          texte: ["La mort de Mithras est confirmée, ou du moins annoncée. Anne est Reine de Londres. Elle déclenche une Chasse au Sang pour des fautes qui vaudraient ailleurs un sermon.", "L'Élysium se tient au cimetière de Highgate. Les Toréador ont les théâtres et les musées, les Nosferatu ont leur Sous-Prince. Au Carfax Abbey, une boîte gothique, les Anarchs dansent sous le nez de la cour."],
          forces: [['Camarilla', 4, 'Une des cours les plus strictes du monde.'], ['Anarchs', 2, 'Autour du Carfax Abbey et de sa patronne, Hortense Holden.'], ['Sabbat', 2, "Un Assamite nommé Montgomery Coven se fait un nom."], ['Clans indépendants', 2, 'Giovanni aux Docklands, Sétites au Temple des Chiens.']],
          clans: [['ventrue', 'La Reine et ses fidèles.'], ['toreador', 'South Bank, West End, Bloomsbury. Toujours un peu otages.'], ['nosferatu', 'Le Sous-Prince relève le clan.'], ['lasombra', "Stephen Lenoir aide les jeunes à fuir le Sabbat."], ['tremere', 'Une Fondation, aucun poste.'], ['giovanni', 'Ils tiennent les Docklands.'], ['seth', "Bannis si souvent qu'ils n'écoutent plus."]],
          mortels: "Londres est riche et le montre. Les attentats du 7 juillet 2005 multiplient les caméras, et la ville devient l'une des plus filmées du monde.",
          secrets: ["Mithras s'est réveillé en 1996. Des Lupins l'ont blessé, et un infant de quelques nuits, Coven, l'a bu.", "Coven porte maintenant ses souvenirs. Il veut Londres, sans toujours savoir lequel des deux la veut.", "Sa société de sécurité informatique, Syndexioi, travaille pour des clients qui surveillent la ville."], source: WEB },
        { de: 2012, a: 2018, titre: 'La chute de Londres', chef: ['Personne', "La Reine a disparu. Le trône est vide."],
          texte: ["L'opération Antigen a commencé par la tour du Shard. Des forces spéciales, des images satellite, des listes de noms. Il y avait plus de deux cents vampires à Londres. En quelques mois, il n'en est presque rien resté.", "Les survivants ont fui vers Édimbourg ou le continent. Ceux qui n'ont pas pu partir vivent sans téléphone et changent de cave chaque nuit."],
          forces: [['Seconde Inquisition', 4, 'La ville est à elle.'], ['Camarilla', 0, 'Détruite ou en exil.'], ['Anarchs', 1, 'Quelques caves.'], ['Culte de Mithras', 1, 'Il attend son dieu.']],
          clans: [['ventrue', 'La cour a brûlé la première.'], ['nosferatu', 'Les plus nombreux parmi ceux qui restent.'], ['tremere', 'Sri Sansa a emmené les siens à temps.'], ['malkavien', 'Juliet Parr, ancienne Shérif, a survécu.'], ['sangclair', "Les machines les repèrent mal."]],
          mortels: "Les Jeux olympiques de 2012 mettent l'armée sur les toits. Le référendum de juin 2016 coupe le pays en deux.",
          secrets: ["Une page dit qu'Anne Bowesley a été détruite en novembre 2013, photo à l'appui. Une autre la dit cachée chez Juliet Parr. Choisissez.", "Une coterie a rassemblé des reliques pour réveiller Mithras. Ce qu'elle en a fait dépend de votre table."], source: `${WEB}. C'est l'histoire de « Fall of London », dont la fin est laissée aux joueurs` },
        { de: 2019, a: 2999, fin: 2024, titre: 'Le Pacte', chef: ['Personne', 'Des Propriétaires dans chaque quartier, et un Roi des Ombres dont on ignore le nom.'],
          texte: ["Ceux qui sont restés ont signé un Pacte. Pas de transports publics, pas de messages électroniques, pas de réunion. Et plus jamais de Prince unique : une tête, ça se coupe.", "Les Propriétaires gèrent leur quartier comme ils l'entendent. On se croise peu. On se fait passer des mots sur du papier, et on brûle le papier avec de très longues pinces."],
          forces: [['Seconde Inquisition', 4, 'Elle surveille au cas où ils reviendraient.'], ['Le Pacte', 2, 'Des règles simples, appliquées sans appel.'], ['Camarilla', 1, 'Elle observe depuis Édimbourg et Paris.'], ['Culte de Mithras', 2, 'Rose Abawi le dirige.']],
          clans: [['nosferatu', "Oskar Anasov a aidé à écrire le Pacte."], ['sangclair', 'Ils circulent là où les autres ne peuvent plus.'], ['toreador', 'Rose Abawi et ce qui reste du clan.'], ['malkavien', 'Darius Shirazi tient un entrepôt rempli de choses anciennes.'], ['brujah', 'Gwenllian Arwyn rêve du trône.']],
          mortels: "Le Royaume-Uni quitte l'Union européenne en 2020, l'année des confinements. Élisabeth II meurt en septembre 2022 et la ville entière fait la queue.",
          secrets: ["Roger de Camden tient Édimbourg et soutient le culte de Mithras depuis là-bas.", "Personne ne sait qui est le Roi des Ombres. Les Propriétaires n'aiment pas qu'on le fasse remarquer."], source: WEB },
      ],
      faits: [
        [60, 'Boudicca brûle Londinium.', 'm'], [71, 'Mithras arrive avec Rome.'], [410, 'Les légions quittent la Bretagne.', 'm'], [1066, 'Conquête normande.', 'm'], [1154, "Mithras reprend Londres et fonde les Baronnies d'Avalon."], [1212, "Horus affronte Mithras jusqu'à l'aube."], [1348, 'La peste. Mithras bannit les Tremere et les Sétites.'], [1486, "Mithras accepte les Traditions sans rejoindre la Camarilla."],
        [1514, 'Roger de Camden est assassiné, dit-on.'], [1649, 'Charles Ier est décapité.', 'm'], [1666, 'Grand Incendie.', 'm'], [1693, 'Traité de Durham avec les Toréador.'], [1798, 'Mithras disparaît. Valerius est régent.'], [1863, 'Premier métro du monde.', 'm'], [1885, 'Mithras revient et nomme Anne Bowesley sénéchale.'], [1888, "Jack l'Éventreur.", 'm'],
        [1940, 'Le Blitz. Mithras disparaît sous les bombes.'], [1996, 'Mithras se réveille. Montgomery Coven le boit.'], [2005, 'Attentats du 7 juillet.', 'm'], [2012, 'Opération Antigen : Londres tombe.'], [2019, 'Le Pacte est signé.'], [2022, "Mort d'Élisabeth II.", 'm'],
      ] },
  ];

  /* ------------------------------------------------ Les Primogènes
     membres : [nom, clan, première année, dernière année, texte, fiche dans pnj-officiels.js]
     notes : [première année, dernière année, texte]. Chaque époque a au moins un membre ou une note. */
  E.conseils = {
    chicago: {
      membres: [
        ['Critias', 'brujah', 1942, 2999, "Le plus âgé du conseil. Philosophe grec, venu voir de près les expériences atomiques de Fermi.", 'critias'],
        ['Procet', 'brujah', 1919, 1987, "L'un des trois fondateurs. Il disputait la pègre à Lodin. Détruit à la fin des Guerres du Conseil."],
        ['Tyler', 'brujah', 1969, 1993, "Elle et Critias se haïssent, et ils votent à la même table.", 'tyler'],
        ['Inyanga', 'gangrel', 1919, 2001, "Fondatrice, elle aussi. Elle essaie de limiter les dégâts des autres.", 'inyanga'],
        ['Rosa « Rose » Hernandez', 'gangrel', 2010, 2999, "Elle a gardé son siège alors que son clan a quitté la Camarilla."],
        ['Khalid', 'nosferatu', 1919, 2999, "Le troisième fondateur. Il écoute beaucoup, il répond peu.", 'khalid'],
        ['Annabelle Treabelle', 'toreador', 1969, 2999, "Sa voix fait souvent la majorité. Elle le sait et la fait payer.", 'annabelle-treabelle'],
        ['Nicolaï Antonescu', 'tremere', 1919, 2008, "Aucun Tremere de la ville ne bouge sans son accord.", 'nicolai-antonescu'],
        ['Jason « Son » Newberry', 'malkavien', 2018, 2999, "Il a pris la suite de Maureen O'Leary, dont il est l'infant."],
        ['Marcel', 'seth', 2018, 2999, "Une voix de conseiller, au nom des clans sans siège."],
      ],
      notes: [
        [1, 1836, "Pas de cour, donc pas de Primogènes."],
        [1837, 1918, "Le conseil n'existe pas encore. Sa première réunion date de 1919, pendant un concert."],
        [1919, 1968, "Le livre compte sept voix à l'époque de Capone sans nommer tout le monde. Tyler et Annabelle vivent déjà en ville et siègent peut-être."],
        [1969, 1987, "Sept voix. C'est ce conseil qui se déchire autour de Maldavis."],
        [1988, 1992, "Six sièges, un record en Amérique. Aucun Ventrue ni aucun Malkavien n'en occupe."],
        [1993, 1993, "Les livres ne disent pas ce que devient Tyler après la guerre."],
        [1994, 2006, "Le conseil gouverne seul. Inyanga le quitte sans bruit au début des années 2000, et ses collègues la croient en voyage."],
        [2007, 2009, "Nicolaï disparaît en 2008, quand la Fondation de Vienne est détruite. Les Tremere perdent leur siège avec lui."],
        [2010, 2017, "Nos sources ne nomment ni Ventrue ni Malkavien au conseil pendant ces années."],
        [2018, 2999, "Nos sources ne nomment pas de Primogène ventrue."],
      ],
      source: '« Chicago by Night », 1re édition française, jusqu\'en 1992. Wikis officiel et White Wolf ensuite',
    },
    'new-york': {
      membres: [
        ['Addison Payne', 'ventrue', 2019, 2999, "Il représente le clan du Prince."],
        ['Samira', 'assamite', 2019, 2999, "Le même clan que le Shérif, ce qui fait beaucoup de monde armé près du trône."],
        ['Carter Vanderweyden', 'malkavien', 2019, 2999, "Il siège pour les Malkaviens."],
        ['Julia Sowinski', 'lasombra', 2020, 2999, "Étreinte en 2019 et déjà au conseil. Son clan n'avait qu'une représentante, elle en a fait un siège."],
      ],
      notes: [
        [1, 1624, "Aucune cour, donc aucun Primogène."],
        [1625, 1899, "Aucune source que nous avons lue ne nomme les Primogènes de cette époque."],
        [1900, 1979, "Le Sabbat tient la ville, et il n'a pas de Primogènes. Il a un évêque."],
        [1980, 1998, "Le Sabbat obéit à un archevêque. Michaela a une cour dans son enclave, mais nos sources n'y nomment aucun Primogène."],
        [1999, 2018, "Il y a de nouveau une cour, mais nos sources ne disent pas qui siège au conseil."],
        [2019, 2999, "Les Primogènes toréador, nosferatu et tremere ne sont pas nommés. Aisling Sturbridge dirige la Fondation, ce qui en ferait une candidate évidente."],
      ],
      source: 'wiki White Wolf, d\'après « Shadows of New York » et les suppléments V5',
    },
    paris: {
      membres: [],
      notes: [
        [1, 1492, "La Camarilla n'existe pas encore, et ses Primogènes non plus. Les Anciens forment la cour du Prince."],
        [1493, 1788, "Paris a une cour brillante, mais aucune source que nous avons lue ne nomme ses Primogènes."],
        [1789, 1799, "Plus de Prince, plus de conseil."],
        [1800, 1869, "Aucun Primogène nommé. On connaît seulement l'intendant de Villon, le Toréador Félicien Beaumont."],
        [1870, 2021, "Villon règne en public et nos sources ne nomment aucun Primogène. À vous de remplir les fauteuils."],
        [2022, 2999, "Villon a disparu, et nos sources ne disent pas qui siège en son absence."],
      ],
      source: 'wikis officiel et White Wolf. « Paris by Night » existe, nous ne l\'avons pas eu sous les yeux',
    },
    londres: {
      membres: [
        ['Reginald Moore', 'brujah', 1837, 2011, "Autodidacte, il préfère les cercles de lecture aux bagarres."],
        ['Eric Baring-Gould', 'toreador', 1880, 2011, "Ancien avocat. Il doit son siège à Rafael de Corazón et soutient Anne Bowesley."],
        ['Pachard', 'tremere', 1837, 1879, "Sa mort inexpliquée a fait scandale."],
        ['Edward Bainbridge', 'tremere', 1880, 1939, "Le successeur de Pachard. On le croise au British Museum."],
        ['Willum Timothy', 'malkavien', 1837, 1940, "Détruit par une bombe pendant le Blitz."],
        ['Madame Rosna', 'malkavien', 1941, 2011, "Seule Malkavienne à s'être présentée après la mort de Timothy."],
        ['Richard de Worde', 'nosferatu', 1837, 2011, "Maître espion de Mithras pendant des siècles, puis seigneur du métro."],
      ],
      notes: [
        [1, 1485, "La Camarilla n'existe pas encore. Mithras écoute ses barons quand il en a envie."],
        [1486, 1836, "Mithras a un conseil, mais nos sources n'en nomment pas les membres."],
        [1837, 1939, "Les sources parlent d'époque victorienne sans donner d'année. Nos dates d'entrée sont donc approchées, celle de Richard de Worde surtout."],
        [1940, 2011, "Anne garde un conseil faible et paie les Toréador pour leur soutien. Le wiki cite aussi Achadramenos, Malkavien, et Nicholas, Nosferatu, sans dire quand ils siègent."],
        [2012, 2999, "Plus de cour, plus de conseil. Richard de Worde aurait été détruit pendant la chute de la ville."],
      ],
      source: 'wiki White Wolf',
    },
  };
  E.conseil = (n, annee) => {
    const c = E.conseils[E.lieu(n)?.id], dans = ([de, a]) => annee >= de && annee <= a;
    return c && annee ? { membres: c.membres.filter((m) => dans(m.slice(2))), note: c.notes.find(dans)?.[2] || '', source: c.source } : null;
  };

  E.annee = (x) => (/^\s*\d{1,4}\s*$/.test(x) && +x >= 1 && +x <= 2999 ? +x : 0);
  E.lieu = (n) => E.lieux[n - 1] || null;
  E.anneeEdition = { 1: 1992, 3: 1999, 20: 2011, 5: 2020 };
  E.situation = (n, annee) => { const l = E.lieu(n); return l && annee ? l.epoques.find((e) => annee >= e.de && annee <= e.a) || null : null; };
  E.lienMonde = (n, annee) => `monde.html?lieu=${E.lieu(n).id}${annee ? `&amp;annee=${annee}` : ''}`;
  E.optionsLieux = (n) => `<option value="0">Autre lieu, ou pas encore choisi</option>${E.lieux.map((l, i) => `<option value="${i + 1}" ${i + 1 === n ? 'selected' : ''}>${l.nom}</option>`).join('')}`;
  // Une phrase pour le code de table et le créateur
  E.enBref = (n, annee) => { const s = E.situation(n, annee); return s ? `${s.titre}. Au pouvoir : ${s.chef[0]}. ` : ''; };

  /* ------------------------------------------------ Page */
  const zone = document.getElementById('monde');
  if (!zone) return;
  const { esc } = E;
  const q = new URLSearchParams(location.search);
  let lieu = Math.max(1, E.lieux.findIndex((l) => l.id === q.get('lieu')) + 1);
  let annee = E.annee(q.get('annee') || ''), choisie = !!annee;
  if (!annee) annee = E.anneeEdition[E.ed()];
  const carte = E.carte((n) => changer(n, document.activeElement?.id));
  const NIVEAUX = ['Aucune', 'Faible', 'Moyenne', 'Forte', 'Dominante'];
  const niveau = (n) => `<span class="points" aria-hidden="true">${[1, 2, 3, 4].map((i) => `<i${i <= n ? ' class="p"' : ''}></i>`).join('')}</span>`;
  const bornes = (e) => (e.de === e.a ? `${e.de}` : e.a > 2100 ? `Depuis ${e.de}` : e.de === 1 ? `Avant ${e.a + 1}` : `${e.de} à ${e.a}`);
  const nomClan = (id) => { const c = E.clan[id], ed = E.ed(); return c.nom[ed] || c.nom[3] || c.nom[5]; };
  const faits = (l) => `<ul class="frise">${l.map(([a, t, m]) => `<li${a === annee ? ' class="ici"' : ''}><b>${a}</b><div>${t}${m ? ' <small>Histoire réelle</small>' : ''}</div></li>`).join('')}</ul>`;

  function conseil() {
    const c = E.conseil(lieu, annee);
    return !c ? '' : `<section class="bloc" id="primogenes"><h2>Le conseil des Primogènes</h2>${c.membres.length ? `<ul class="mo-clans">${c.membres.map(([nom, id, , , t, fiche]) => `<li>${E.embleme(E.clan[id].signe)}<div><b>${nom}</b><i>${nomClan(id)}</i><p>${t}</p>${fiche ? `<a href="pnj.html#off-${fiche}">Voir sa fiche</a>` : ''}</div></li>`).join('')}</ul>` : ''}${c.note ? `<p>${c.note}</p>` : ''}<p class="mo-source">Source : ${c.source}.</p></section>`;
  }
  function situation() {
    const l = E.lieu(lieu), s = E.situation(lieu, annee), sortie = document.getElementById('mo-sortie');
    zone.querySelectorAll('[data-epoque]').forEach((b) => b.setAttribute('aria-pressed', String(l.epoques[b.dataset.epoque] === s)));
    if (!s) { sortie.innerHTML = '<p class="note" role="status">Entrez une année de 1 à 2999.</p>'; return; }
    const passe = l.faits.filter(([a]) => a >= s.de && a <= Math.min(annee, s.a)), suite = l.faits.filter(([a]) => a > annee).slice(0, 4);
    sortie.innerHTML = `
      <section class="mo-une marbre"><p class="mo-date">${l.nom} en ${annee}${s.de === s.a ? '' : `, époque « ${bornes(s).toLowerCase()} »`}</p><h2>${s.titre}</h2><div class="mo-chef"><span>Au pouvoir</span><b>${s.chef[0]}</b><p>${s.chef[1]}</p></div></section>
      ${s.fin && annee > s.fin ? `<p class="note">Nos sources s'arrêtent en ${s.fin}. Ce qui suit est la dernière situation connue, et le reste vous appartient.</p>` : ''}
      <section class="bloc mo-texte"><h2>Ce que tout le monde sait</h2>${s.texte.map((t) => (Array.isArray(t) ? (annee >= t[0] ? `<p>${t[1]}</p>` : '') : `<p>${t}</p>`)).join('')}</section>
      <section class="bloc"><h2>L'influence de chacun</h2><ul class="mo-forces">${s.forces.map(([n, v, t]) => `<li><b>${n}</b><span class="mo-niv">${niveau(v)}${NIVEAUX[v]}</span><p>${t}</p></li>`).join('')}</ul></section>
      <section class="bloc"><h2>Les clans qui comptent</h2><ul class="mo-clans">${s.clans.map(([id, t]) => `<li>${E.embleme(E.clan[id].signe)}<div><b>${nomClan(id)}</b><p>${t}</p></div></li>`).join('')}</ul></section>
      ${conseil()}
      ${l.id === 'chicago' && annee >= 1837 ? '<p><a class="btn sec" href="pnj.html#officiels">Les fiches des personnages de Chicago</a></p>' : ''}
      <section class="bloc"><h2>Chez les mortels</h2><p>${s.mortels}</p></section>
      ${passe.length ? `<section class="bloc"><h2>Jusqu'ici</h2>${faits(passe)}</section>` : ''}
      <details class="mo-secrets"><summary>Pour le Conteur seulement</summary><div><h3>Ce que presque personne ne sait</h3><ul>${s.secrets.map((t) => `<li>${t}</li>`).join('')}</ul>${suite.length ? `<h3>Ce qui arrive ensuite</h3><p>Si vous laissez l'histoire suivre son cours. Vos joueurs peuvent très bien l'en empêcher.</p>${faits(suite)}` : ''}</div></details>
      <p class="mo-source">Source : ${s.source}.</p>`;
  }
  function rendre() {
    const l = E.lieu(lieu);
    zone.innerHTML = `<div id="mo-carte"></div><div class="mo-choix"><label>Lieu<select id="mo-lieu">${E.lieux.map((x, i) => `<option value="${i + 1}" ${i + 1 === lieu ? 'selected' : ''}>${x.nom}</option>`).join('')}</select></label><label>Année<input type="number" id="mo-annee" min="1" max="2999" inputmode="numeric" value="${annee || ''}"></label><p>${esc(l.pays)}</p></div>
      <nav class="mo-frise" aria-label="Époques">${l.epoques.map((e, i) => `<button type="button" data-epoque="${i}"><span>${bornes(e)}</span><b>${e.titre}</b></button>`).join('')}</nav><div id="mo-sortie"></div>`;
    document.getElementById('mo-carte').replaceWith(carte.noeud); carte.montrer(lieu);
    situation(); montrer();
  }
  function montrer() { const f = zone.querySelector('.mo-frise'), b = f.querySelector('[aria-pressed="true"]'); if (b) f.scrollLeft = b.offsetLeft - (f.clientWidth - b.offsetWidth) / 2; }
  function adresse() { const u = new URL(location.href); u.searchParams.set('lieu', E.lieu(lieu).id); if (annee) u.searchParams.set('annee', annee); history.replaceState(null, '', u); }
  zone.addEventListener('input', (e) => { if (e.target.id !== 'mo-annee') return; annee = E.annee(e.target.value); choisie = true; situation(); montrer(); adresse(); });
  function changer(n, focus) { lieu = n; rendre(); adresse(); document.getElementById(focus)?.focus({ preventScroll: true }); }
  zone.addEventListener('change', (e) => { if (e.target.id === 'mo-lieu') changer(+e.target.value, 'mo-lieu'); });
  zone.addEventListener('click', (e) => {
    const b = e.target.closest('[data-epoque]');
    if (!b) return;
    const ep = E.lieu(lieu).epoques[b.dataset.epoque];
    // Sur la dernière époque, « depuis 2018 », on ouvre sur le présent de la V5
    annee = ep.a > 2100 ? Math.max(ep.de, E.anneeEdition[5]) : ep.a; choisie = true;
    document.getElementById('mo-annee').value = annee; situation(); montrer(); adresse();
  });
  document.addEventListener('edition', () => { if (!choisie) annee = E.anneeEdition[E.ed()]; rendre(); });
  rendre();
})();
