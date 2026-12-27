/* Situation politique par lieu et par année.
   E.lieux : la place dans la liste sert de numéro dans le code de table. On ajoute à la fin, on ne déplace rien.
   Une époque : de, a, titre, chef [nom, précision], texte (un paragraphe, ou [année, paragraphe] s'il ne vaut qu'à partir de cette année), forces [nom, niveau 0 à 4, précision], clans [id, précision], mortels, secrets, source.
   Un fait : [année, texte, 'm' pour un fait du monde réel]. */
(() => {
  const E = window.ELYSIUM;
  const CBN = '« Chicago by Night », 1re édition française';
  const WEB = "wikis officiel et White Wolf, recoupés entre eux. Nous n'avons pas eu les livres de cette période sous les yeux";

  E.lieux = [
    { id: 'chicago', nom: 'Chicago', pays: 'Illinois, États-Unis',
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
  ];

  E.annee = (x) => (/^\s*\d{1,4}\s*$/.test(x) && +x >= 1 && +x <= 2999 ? +x : 0);
  E.lieu = (n) => E.lieux[n - 1] || null;
  E.anneeEdition = { 1: 1992, 3: 1999, 5: 2020 };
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
  const NIVEAUX = ['Aucune', 'Faible', 'Moyenne', 'Forte', 'Dominante'];
  const niveau = (n) => `<span class="points" aria-hidden="true">${[1, 2, 3, 4].map((i) => `<i${i <= n ? ' class="p"' : ''}></i>`).join('')}</span>`;
  const bornes = (e) => (e.de === e.a ? `${e.de}` : e.a > 2100 ? `Depuis ${e.de}` : e.de === 1 ? `Avant ${e.a + 1}` : `${e.de} à ${e.a}`);
  const nomClan = (id) => { const c = E.clan[id], ed = E.ed(); return c.nom[ed] || c.nom[3] || c.nom[5]; };
  const faits = (l) => `<ul class="frise">${l.map(([a, t, m]) => `<li${a === annee ? ' class="ici"' : ''}><b>${a}</b><div>${t}${m ? ' <small>Histoire réelle</small>' : ''}</div></li>`).join('')}</ul>`;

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
      <section class="bloc"><h2>Chez les mortels</h2><p>${s.mortels}</p></section>
      ${passe.length ? `<section class="bloc"><h2>Jusqu'ici</h2>${faits(passe)}</section>` : ''}
      <details class="mo-secrets"><summary>Pour le Conteur seulement</summary><div><h3>Ce que presque personne ne sait</h3><ul>${s.secrets.map((t) => `<li>${t}</li>`).join('')}</ul>${suite.length ? `<h3>Ce qui arrive ensuite</h3><p>Si vous laissez l'histoire suivre son cours. Vos joueurs peuvent très bien l'en empêcher.</p>${faits(suite)}` : ''}</div></details>
      <p class="mo-source">Source : ${s.source}.</p>`;
  }
  function rendre() {
    const l = E.lieu(lieu);
    zone.innerHTML = `<div class="mo-choix"><label>Lieu<select id="mo-lieu">${E.lieux.map((x, i) => `<option value="${i + 1}" ${i + 1 === lieu ? 'selected' : ''}>${x.nom}</option>`).join('')}</select></label><label>Année<input type="number" id="mo-annee" min="1" max="2999" inputmode="numeric" value="${annee || ''}"></label><p>${esc(l.pays)}</p></div>
      <nav class="mo-frise" aria-label="Époques">${l.epoques.map((e, i) => `<button type="button" data-epoque="${i}"><span>${bornes(e)}</span><b>${e.titre}</b></button>`).join('')}</nav><div id="mo-sortie"></div>`;
    situation(); montrer();
  }
  function montrer() { const f = zone.querySelector('.mo-frise'), b = f.querySelector('[aria-pressed="true"]'); if (b) f.scrollLeft = b.offsetLeft - (f.clientWidth - b.offsetWidth) / 2; }
  function adresse() { const u = new URL(location.href); u.searchParams.set('lieu', E.lieu(lieu).id); if (annee) u.searchParams.set('annee', annee); history.replaceState(null, '', u); }
  zone.addEventListener('input', (e) => { if (e.target.id !== 'mo-annee') return; annee = E.annee(e.target.value); choisie = true; situation(); montrer(); adresse(); });
  zone.addEventListener('change', (e) => { if (e.target.id !== 'mo-lieu') return; lieu = +e.target.value; rendre(); adresse(); document.getElementById('mo-lieu').focus(); });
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
