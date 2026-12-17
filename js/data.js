/* Généré par tools/build-data.mjs — ne pas modifier à la main. */
window.COURSE = {
  "meta": {
    "title": "Réseau Pro",
    "course": "M104 — Concevoir un réseau informatique",
    "subtitle": "Résumé théorique · Filière Infrastructure Digitale",
    "hours": 120,
    "playlistUrl": "https://www.youtube.com/playlist?list=PLaGwJ6zqHsQdIDtgOi1xl53rLg3obsVcf",
    "source": "Resume-Theorique-M104.pptx"
  },
  "stats": {
    "parts": 4,
    "chapters": 13,
    "slides": 265,
    "videos": 87,
    "questions": 65
  },
  "parts": [
    {
      "id": "p1",
      "number": 1,
      "title": "Notions de base du réseau informatique",
      "hours": 30,
      "description": "Types de réseaux, topologies, Ethernet, supports de transmission et systèmes numériques.",
      "chapters": [
        {
          "id": "p1c1",
          "number": 1,
          "title": "Les différents types de réseaux",
          "hours": 5,
          "sections": [
            {
              "id": "p1c1-s1",
              "title": "Composants d’un réseau informatique",
              "slides": [
                {
                  "num": 7,
                  "title": "Principe d’un réseau",
                  "text": [
                    "01 - Composants d’un réseau informatique",
                    "Principe d’un réseau",
                    "Définition 1 : Réseau",
                    "Les réseaux sont omniprésents dans la vie quotidienne :",
                    "Réseau d’amis : chaque ami est un élément, la communication se fait par la voix, les textos, la vidéo… ;",
                    "Réseau de transport : les stations sont des éléments, les voies de circulation des lignes, la communication se fait par les véhicules ;",
                    "Réseau d’eau : les réservoirs sont des éléments, les canalisations sont des lignes, l’eau est transportée.",
                    "Voyons maintenant comment ces principes s’appliquent aux réseaux informatiques",
                    "Un réseau est un ensemble formé de lignes ou d’éléments qui communiquent ou s’entrecroisent",
                    "Le Larousse, Dictionnaire de la langue française"
                  ],
                  "images": []
                },
                {
                  "num": 8,
                  "title": "Terminaux, équipements et connectiques",
                  "text": [
                    "01 - Composants d’un réseau informatique",
                    "Terminaux, équipements et connectiques",
                    "Définition 2 : Réseau informatique",
                    "Le réseau informatique est un sous-ensemble matériel d’un système informatique. Il est composé :",
                    "De terminaux : il s’agit des points d’accès situés aux extrémités du réseau. Il peut s’agir par exemple :",
                    "des postes de travail des utilisateurs (fixes ou portables) ;",
                    "des serveurs d’application ou de données ;",
                    "des imprimantes partagées ;",
                    "d’équipements nomades comme les tablettes et les téléphones.",
                    "D’équipements réseaux : ce sont les équipements chargés d’acheminer les communications. On peut citer les concentrateurs, les commutateurs, les routeurs, les ponts, les passerelles, les modems, les répéteurs et les points d’accès (pour les équipements sans fil).",
                    "Ces différents équipements sont l’objet de ce support et seront largement détaillés par la suite !",
                    "De la connectique : ce sont les procédés et techniques chargés du transport des données . Il peut s’agir de câbles, de fibre optique, d’ondes radio ou même de laser.",
                    "Le choix de la connectique dépend notamment de la distance, de l’environnement et du budget à disposition.",
                    "Ensemble des moyens matériels et logiciels mis en œuvre pour assurer les communications entre ordinateurs, stations de travail et terminaux informatiques.",
                    "Direction des Systèmes d’Information, CNRS"
                  ],
                  "images": [
                    "image17.png"
                  ]
                },
                {
                  "num": 9,
                  "title": "Modélisation et simulation d’un réseau informatique",
                  "text": [
                    "01 - Composants d’un réseau informatique",
                    "Modélisation et simulation d’un réseau informatique",
                    "Plusieurs outils permettent de modéliser et simuler un réseau informatique ;",
                    "La modélisation permet de représenter le réseau sous une forme graphique et facile à interpréter ;",
                    "La simulation permet de tester le fonctionnement sans investir dans une mise en œuvre réelle coûteuse en temps et en matériel.",
                    "Les logiciels les plus utilisés sont :",
                    "Cisco Packet Tracer (ref), logiciel gratuit mais propriétaire. Il est réservé aux équipements Cisco, le leader du marché, mais simple d’utilisation et peu gourmand en ressources.",
                    "GNS3 (ref), logiciel libre et gratuit. Il gère plus de matériels mais consomme la mémoire vive des matériels qu’il émule : plus le réseau est important, plus il faut de ressources."
                  ],
                  "images": []
                },
                {
                  "num": 10,
                  "title": "Modélisation et simulation d’un réseau informatique",
                  "text": [
                    "01 - Composants d’un réseau informatique",
                    "Modélisation et simulation d’un réseau informatique",
                    "L’illustration ci-dessous montre un exemple de réseau avec les terminaux aux extrémités, les équipements réseaux au centre et les liens de connexion qui relient l’ensemble."
                  ],
                  "images": [
                    "image18.png"
                  ]
                },
                {
                  "num": 11,
                  "title": "A.1.1 Composants d’un réseau informatique",
                  "text": [
                    "A.1.1 Composants d’un réseau informatique",
                    "Usage des réseaux informatiques",
                    "Le déploiement de réseaux informatiques permet de fournir des services tels que :",
                    "Le partage de fichiers ou de ressources comme les imprimantes ;",
                    "Des outils de communication comme le courriel, la messagerie instantanée, la voix sur IP ;",
                    "Des outils collaboratifs comme les documents partagés ;",
                    "Des ressources en ligne comme le web ;",
                    "Certaines de ces ressources sont déployées de manière privée et contrôlée à l’échelle de la maison ou de l’entreprise, tandis que d’autres sont accessibles globalement.",
                    "La section suivante montre comment les différents types de réseaux permettent de fournir ces différents services."
                  ],
                  "images": []
                }
              ]
            },
            {
              "id": "p1c1-s2",
              "title": "Catégorisation des types de réseaux",
              "slides": [
                {
                  "num": 13,
                  "title": "Types de découpages",
                  "text": [
                    "01 - Catégorisation des types de réseaux",
                    "Types de découpages",
                    "La grande diversité des usages des réseaux – de l’imprimante partagée jusqu’au site web à l’autre bout du globe nous permet de proposer un découpage selon différents critères :",
                    "Géographique ;",
                    "Fonctionnel ;",
                    "Architectural ;",
                    "Topologique.",
                    "Voyons chacun de ces découpages en détail."
                  ],
                  "images": []
                },
                {
                  "num": 14,
                  "title": "Catégorisation géographique",
                  "text": [
                    "01 - Catégorisation des types de réseaux",
                    "Catégorisation géographique",
                    "Selon le critère géographique, les principales catégories de réseaux sont les suivantes :"
                  ],
                  "images": []
                },
                {
                  "num": 15,
                  "title": "Catégorisation fonctionnelle",
                  "text": [
                    "01 - Catégorisation des types de réseaux",
                    "Catégorisation fonctionnelle",
                    "Selon le critère fonctionnel, on va catégoriser les réseaux selon les services qu’ils proposent et les restrictions qu’ils mettent en place en termes d’accès. Les principales catégories de réseaux sont les suivantes :",
                    "Une même organisation peut mettre en œuvre ces 3 fonctionnalités. Par exemple, un lycée mettra en place un réseau intranet pour ses personnels administratifs et enseignants, un réseau extranet pour la consultation des notes par les élèves et leurs parents et un site web pour présenter le lycée et ses activités."
                  ],
                  "images": []
                },
                {
                  "num": 16,
                  "title": "Catégorisation architecturale",
                  "text": [
                    "01 - Catégorisation des types de réseaux",
                    "Catégorisation architecturale",
                    "Selon le critère architectural, on va catégoriser les réseaux selon la manière dont les applications organisent les fonctions de présentation, de traitement et de gestion des données"
                  ],
                  "images": []
                },
                {
                  "num": 17,
                  "title": "Catégorisation topologique",
                  "text": [
                    "01 - Catégorisation des types de réseaux",
                    "Catégorisation topologique",
                    "Selon le critère topologique, on va catégoriser les réseaux selon la manière dont les équipements sont interconnectés entre eux. Les 6 topologies les plus courantes sont :",
                    "La topologie point-à-point ;",
                    "La topologie linéaire ;",
                    "La topologie en anneau ;",
                    "La topologie en bus ;",
                    "La topologie en étoile ;",
                    "La topologie maillée.",
                    "La section suivante détaille ces différentes topologies avec leurs avantages et leurs inconvénients respectifs."
                  ],
                  "images": []
                }
              ]
            },
            {
              "id": "p1c1-s3",
              "title": "Typologies réseau et critères de sélection",
              "slides": [
                {
                  "num": 19,
                  "title": "La topologie point-à-point",
                  "text": [
                    "01 - Typologies réseau et critères de sélection",
                    "La topologie point-à-point",
                    "La topologie point-à-point permet de connecter directement 2 terminaux.",
                    "On la retrouve par contre fréquemment dans un réseau personnel, par exemple :",
                    "Pour connecter son ordinateur avec des écouteurs, via le bluetooth.",
                    "Pour mettre en place un partage de connexion filaire entre un smartphone et un ordinateur, avec un câble USB.",
                    "Le point-à-point est également utilisé pour interconnecter 2 réseaux sur une grande distance, par exemple pour établir une liaison entre 2 bâtiments sur un campus.",
                    "La topologie point-à-point",
                    "Avantages et inconvénients",
                    "✅ Permet une connexion rapide entre 2 équipements",
                    "❌ Limitée à 2 équipements, pas de mise à l’échelle"
                  ],
                  "images": [
                    "image19.png"
                  ]
                },
                {
                  "num": 20,
                  "title": "La topologie linéaire",
                  "text": [
                    "01 - Typologies réseau et critères de sélection",
                    "La topologie linéaire",
                    "La topologie linéaire (ou Daisy Chain) relie plusieurs équipements les uns à la suite des autres ;",
                    "Il s’agit d’une extension de la topologie point-à-point ;",
                    "Une communication entre 2 équipements doit traverser tous les équipements intermédiaires pour atteindre sa destination ;",
                    "Les réseaux modernes n’utilisent plus cette topologie. On la retrouve pour connecter des équipements en série, comme des disques durs.",
                    "La topologie linéaire",
                    "Avantages et inconvénients",
                    "✅ Faible coût de déploiement",
                    "❌ La communication entre 2 équipements éloignés doit traverser tous les équipements intermédiaires.",
                    "❌ La défaillance d’un équipement coupe la chaine en deux."
                  ],
                  "images": [
                    "image20.png"
                  ]
                },
                {
                  "num": 21,
                  "title": "La topologie en bus",
                  "text": [
                    "01 - Typologies réseau et critères de sélection",
                    "La topologie en bus",
                    "La topologie en bus met en place un lien de communication partagé sur lequel les équipements viennent se connecter ;",
                    "Chaque équipement reçoit l’ensemble du trafic transmis sur le bus et choisit de le traiter selon qu’il en est destinataire ou non ;",
                    "Dans ce type de topologie, le trafic est généralement crypté.",
                    "La topologie en bus",
                    "Avantages et inconvénients",
                    "✅ Peu coûteux, facile à mettre en œuvre et à étendre",
                    "✅ La panne d’une machine ne coupe pas le réseau",
                    "❌ Les performances se dégradent très vite avec l’augmentation du nombre de machines",
                    "❌ La coupure du câble faisant office de bus interrompt le réseau",
                    "❌ Des collisions peuvent se produire si plusieurs équipement émettent en même temps",
                    "Définition 3 : collision",
                    "Une collision est une perte de donnée qui se produit lorsque deux équipements émettent en même temps sur le même support."
                  ],
                  "images": [
                    "image21.png"
                  ]
                },
                {
                  "num": 22,
                  "title": "La topologie en anneau",
                  "text": [
                    "01 - Typologies réseau et critères de sélection",
                    "La topologie en anneau",
                    "La topologie en anneau connecte tous les équipements dans une boucle fermée ;",
                    "Le trafic transite dans un seul sens. Les communications sont reçues, traitées et réémises par chaque station ;",
                    "Si un lien est coupé, le réseau peut se réorganiser pour communiquer avec les liens restants ;",
                    "Cette topologie est parfois mise en œuvre pour interconnecter différents LAN, par exemple pour l’interconnexion des bâtiments sur un campus universitaire.",
                    "La topologie en anneau",
                    "Avantages et inconvénients",
                    "✅ Permet de connecter des équipements sur une grande distance.",
                    "✅ La communication unidirectionnelle et un système de jetons pour l’accès au réseau limitent les collisions.",
                    "❌ Plus coûteux et complexe que la topologie en bus.",
                    "❌ Tous les équipements connectés reçoivent tout le trafic."
                  ],
                  "images": [
                    "image22.png"
                  ]
                },
                {
                  "num": 23,
                  "title": "La topologie en étoile",
                  "text": [
                    "01 - Typologies réseau et critères de sélection",
                    "La topologie en étoile",
                    "La topologie en étoile fonctionne avec un équipement central auquel tous les équipements se connectent ;",
                    "C’est la topologie la plus courante aujourd’hui, notamment pour les réseaux locaux (LAN) ;",
                    "L’ajout d’un nouvel équipement est très simple ;",
                    "Les équipements centraux modernes ne transmettent les données qu’aux destinataires.",
                    "La topologie en étoile",
                    "Avantages et inconvénients",
                    "✅ Facile à mettre en place et à faire évoluer",
                    "✅ L’équipement central peut coordonner le trafic.",
                    "❌ Une défaillance de l’équipement central interrompt le réseau.",
                    "❌ Un câble complet doit être installé entre l’équipement central et chaque équipement du réseau."
                  ],
                  "images": [
                    "image23.png"
                  ]
                },
                {
                  "num": 24,
                  "title": "La topologie maillée",
                  "text": [
                    "01 - Typologies réseau et critères de sélection",
                    "La topologie maillée",
                    "La topologie en maillée interconnecte chaque équipement avec les autres.",
                    "La maille peut être complète ou partielle (les équipements peuvent n’être connectés qu’à certains autres équipements).",
                    "Le réseau internet est un exemple de topologie maillée : plusieurs chemins sont possibles entre les différents éléments du réseau.",
                    "La topologie maillée",
                    "Avantages et inconvénients",
                    "✅ Pas de point de défaillance unique",
                    "✅ Un chemin optimal peut être calculé entre 2 équipements.",
                    "❌ Les coûts d’une topologie en maille complète explosent avec l’augmentation du nombre d’équipements.",
                    "❌ Le calcul du chemin optimal amène une complexité supplémentaire."
                  ],
                  "images": [
                    "image24.png"
                  ]
                },
                {
                  "num": 25,
                  "title": "Topologies hybrides",
                  "text": [
                    "01 - Typologies réseau et critères de sélection",
                    "Topologies hybrides",
                    "Des typologies hybrides sont souvent mises en œuvre pour améliorer",
                    "la fiabilité,",
                    "la mise à l’échelle,",
                    "la flexibilité des réseaux",
                    "Cela permet de combiner les avantages de chaque typologie et de limiter leurs inconvénients."
                  ],
                  "images": [
                    "image25.png"
                  ]
                },
                {
                  "num": 26,
                  "title": "Récapitulatif des avantages et inconvénients",
                  "text": [
                    "01 - Typologies réseau et critères de sélection",
                    "Récapitulatif des avantages et inconvénients"
                  ],
                  "images": []
                },
                {
                  "num": 27,
                  "title": "Topologies : bilan",
                  "text": [
                    "01 - Typologies réseau et critères de sélection",
                    "Topologies : bilan",
                    "Dans les réseaux modernes, on observe une corrélation entre le découpage géographique d’un réseau et la topologie mise en œuvre. On retrouve souvent :",
                    "Le point-à-point pour la connexion de 2 équipements personnels (PAN) ;",
                    "L’étoile pour les réseaux locaux (LAN) ;",
                    "L’anneau pour l’interconnexion de sites ou de bâtiments (MAN) ;",
                    "Le maillage partiel pour l’interconnexion des réseaux au niveau internet (WAN).",
                    "Des typologies hybrides sont souvent mises en œuvre pour améliorer la fiabilité, la mise à l’échelle et la flexibilité des réseaux en combinant les avantages de chaque typologie et en limitant leurs inconvénients.",
                    "Les topologies mises en œuvre évoluent avec les technologies et les usages. Nous allons maintenant nous intéresser aux tendances des réseaux.",
                    "Topologies : bilan"
                  ],
                  "images": []
                }
              ]
            },
            {
              "id": "p1c1-s4",
              "title": "Tendance des réseaux",
              "slides": [
                {
                  "num": 29,
                  "title": "Les grandes tendances",
                  "text": [
                    "01 - Tendance des réseaux",
                    "Les grandes tendances",
                    "À mesure que de nouvelles technologies et de nouveaux appareils d’utilisateurs finaux arrivent sur le marché, les entreprises et les consommateurs doivent s’adapter à un environnement en constante évolution.",
                    "Il existe plusieurs tendances en matière de technologies qui affectent les organisations et les consommateurs :",
                    "Bring Your Own Device (BYOD) ;",
                    "Outils collaboratifs (Google Doc, Microsoft 365) ; Systèmes de visio-conference ;",
                    "Cloud Computing",
                    "Ces tendances sont confortées par le déploiement d'infrastructures de plus en plus performantes. On peut citer :",
                    "La fibre optique ;",
                    "L'internet à faible latence par satellite, notamment Starlink ;",
                    "Le déploiement de la 4G/5G pour la mobilité à haut debit."
                  ],
                  "images": [
                    "image26.jpeg"
                  ]
                },
                {
                  "num": 30,
                  "title": "Les enjeux du BYOD",
                  "text": [
                    "01 - Tendance des réseaux",
                    "Les enjeux du BYOD",
                    "La tendance du Bring Your On Device (BYOD) augmente la satisfaction des salariés en leur permettant d’utiliser leurs équipements préférés sur leur lieu de travail. Cela diminue d’autant les coûts d’équipements pour les organisations ;",
                    "Cependant, l’intégration d’équipements personnels a un impact majeur sur l’administration des réseaux ;",
                    "La sécurisation doit être repensée : l’intérieur du réseau, même intranet, ne peut plus être considéré comme sûr car les équipements personnels peuvent contenir des applications malveillantes.",
                    "Le support technique est complexifié, les utilisateurs pouvant rencontrer des problèmes sur un ensemble d’équipements hétérogène ;",
                    "Les aspects juridiques doivent être considérés, notamment en cas de fuite de données ou d’utilisation de services non autorisés ;",
                    "Les tentatives d’interdiction du BYOD se soldent généralement par un échec. Le BYOD est une réalité qui doit être gérée plutôt que combattue."
                  ],
                  "images": []
                },
                {
                  "num": 31,
                  "title": "Le cloud computing",
                  "text": [
                    "01 - Tendance des réseaux",
                    "Le cloud computing"
                  ],
                  "images": []
                }
              ]
            }
          ],
          "videoIds": [
            "ti-4bkdi33Y",
            "iT1mJwbygq0",
            "s-SZSdI3Mag",
            "Hjwr_ZLlVfE",
            "UjdTbJs3_Bc",
            "RUkeMoed65M"
          ],
          "quizId": "q1"
        },
        {
          "id": "p1c2",
          "number": 2,
          "title": "Les réseaux locaux",
          "hours": 10,
          "sections": [
            {
              "id": "p1c2-s1",
              "title": "Ethernet et ses versions",
              "slides": [
                {
                  "num": 36,
                  "title": "Pourquoi Ethernet ?",
                  "text": [
                    "02 - Ethernet et ses versions",
                    "Pourquoi Ethernet ?",
                    "Plusieurs technologies ont été utilisées pour la création d’un réseau local (LAN)."
                  ],
                  "images": []
                },
                {
                  "num": 37,
                  "title": "Pourquoi Ethernet ?",
                  "text": [
                    "02 - Ethernet et ses versions",
                    "Pourquoi Ethernet ?",
                    "Aujourd’hui, la plupart des LAN sont standardisés autour de la technologie Ethernet. En effet,",
                    "Quelques alternatives subsistent pour des cas d’usage spécialisés comme Infiniband, Fibre Channel ou iSCSI pour les solutions de stockage en réseau (SAN) nécessitant des performances élevées, pour un coût qui l’est également.",
                    "La plupart des investissements sont dirigés vers cette technologie, ce qui lui permet d’évoluer avec les besoins. Des milliers d’ingénieurs dans les plus grandes entreprises développent et améliorent la technologie.",
                    "Ethernet a un historique d’évolution fluide ayant permis une multiplication par 1000 du débit tout en conservant une rétro-compatibilté matérielle, permettant de planifier les migrations en fonction des besoins.",
                    "Ethernet est standardisé et bénéficie d’un écosystème de centaines de fournisseurs, garantissant une compétition saine et une maitrise des coûts."
                  ],
                  "images": []
                },
                {
                  "num": 38,
                  "title": "Première standardisation",
                  "text": [
                    "02 - Ethernet et ses versions",
                    "Première standardisation",
                    "Ethernet est apparu en 1973. Il s’agit d’un des nombreux projets ayant émergé au Xerox PARC, au cœur de la Silicon Valley.",
                    "La norme Ethernet 1 a été publiée en 1980, offrant un débit de 10Mbit/s.",
                    "En 1983, la norme devient un standard IEEE, publié sous la référence IEEE 802.3. Cette première version de la norme présente les caractéristiques suivantes :",
                    "Topologie en bus ;",
                    "Câblage coaxial fermé à chaque extrémité par des bouchons. 2 versions de câbles étaient proposées :",
                    "10BASE5, aussi nommé Ethernet Épais",
                    "10BASE2, également référencé sous l’appellation Ethernet Fin",
                    "Capacité de 100 connexions (30 pour l’Ethernet Fin).",
                    "Débit de 10Mb/s sur 500m sans répéteur (185m pour l’Ethernet fin) ;",
                    "Transmission en bande de base, c’est-à-dire occupant toute la bande passante disponible ;",
                    "Mécanisme de gestion des collisions CSMA/CD (Accès multiple avec écoute de la porteuse / détection des collisions) :",
                    "Ce système permet à chaque équipement d’attendre que la voie soit libre avant d’émettre, et de gérer les collisions qui peuvent se produire en raison de la latence provoquée par l’éloignement entre 2 équipements.",
                    "💡 Les modes de transmission et les mécanismes de gestion de contrôle d’accès et de gestion des collision seront détaillés dans la section 3, Méthodes de transmission et vitesse de commutation."
                  ],
                  "images": []
                },
                {
                  "num": 39,
                  "title": "L’Ethernet moderne : câble UTP et connecteur RJ-45",
                  "text": [
                    "02 - Ethernet et ses versions",
                    "L’Ethernet moderne : câble UTP et connecteur RJ-45",
                    "En 1990, la norme IEEE 8023.3i redéfinit Ethernet avec les caractéristiques topologiques et physiques que nous lui connaissons aujourd’hui :",
                    "Une topologie en étoile ;",
                    "Des câbles souples UTP (Unshielded Twisted Pair) à paires torsadées, fiables et économiques ;",
                    "Le connecteur RJ-45, facile à connecter et déconnecter ;",
                    "Capacité de 1024 connexions ;",
                    "Débit de 10Mb/s sur 100m sans répéteur ;",
                    "Interconnexion possible en point à point ou en étoile étendue ;",
                    "Transmission en bande de base, c’est-à-dire occupant toute la bande passante disponible ;",
                    "Mécanisme de gestion des collisions CSMA/CD et mode Full Duplex, permettant l’émission et la réception simultanée",
                    "Connecteur RJ-45",
                    "Câbles souples UTP",
                    "(ou câble réseau)"
                  ],
                  "images": [
                    "image27.jpeg",
                    "image28.jpeg"
                  ]
                },
                {
                  "num": 40,
                  "title": "Évolution fluide : de 10Mb/s au Gigabit Ethernet",
                  "text": [
                    "02 - Ethernet et ses versions",
                    "Évolution fluide : de 10Mb/s au Gigabit Ethernet",
                    "En 1995, Fast Ethernet (norme IEEE 802.3u) porte le débit maximal théorique à 100Mb/s ;",
                    "En 1998, la norme IEEE 802.3z porte le débit à 1Gb/s ;",
                    "En 2002, les 10Gb/s sont atteints via la norme IEEE 802.3ae en fibre optique. Il faut attendre 2006 et la norme 802.3an pour bénéficier de ce débit sur les câbles en cuivre torsadés traditionnels ;",
                    "Des versions d’Ethernet à 25, 40 voire 400Gb/sec ont été développées. Elles sont utilisées pour les interconnexions, avec des câblages et des topologies adaptées.",
                    "Pour la suite de ce chapitre, nous allons nous concentrer sur l’application d’Ethernet pour les réseaux LAN, c’est-à-dire avec les caractéristiques suivantes :",
                    "Le câble torsadé et son connecteur RJ45 ;",
                    "Une ou plusieurs carte réseau dans chaque équipement connecté, qui fera l’objet de la section suivante ;",
                    "La topologie en étoile avec au centre un équipement central, que nous détaillerons dans la section d’après."
                  ],
                  "images": []
                },
                {
                  "num": 41,
                  "title": "Bilan : principaux standards",
                  "text": [
                    "02 - Ethernet et ses versions",
                    "Bilan : principaux standards"
                  ],
                  "images": []
                }
              ]
            },
            {
              "id": "p1c2-s2",
              "title": "Adresse MAC Ethernet",
              "slides": [
                {
                  "num": 43,
                  "title": "Adresse MAC et communication physique",
                  "text": [
                    "02 - Adresse MAC Ethernet",
                    "Adresse MAC et communication physique",
                    "Un réseau LAN Ethernet s’organise selon la topologie en étoile autour d’un équipement central, appelé concentrateur ou commutateur, disposant de plusieurs ports physiques.",
                    "Chaque équipement possède une carte d’interface réseau (NIC), ou tout simplement carte réseau. Un câble Ethernet RJ45 est connecté entre la carte réseau et le commutateur ou le concentrateur.",
                    "Chaque carte réseau est identifiée par une Adresse MAC qui est unique au monde. Un équipement connecté au réseau par sa carte réseau est appelé un hôte.",
                    "La communication entre 2 machines via l’adresse MAC est appelé adressage physique. Les données échangées sont appelées des trames."
                  ],
                  "images": [
                    "image29.png"
                  ]
                },
                {
                  "num": 44,
                  "title": "Structure d’une adresse MAC",
                  "text": [
                    "02 - Adresse MAC Ethernet",
                    "Structure d’une adresse MAC",
                    "L’adresse Mac identifiant une carte réseau est composée de 48 bits répartis de la manière suivante :",
                    "24 bits représentant l’identifiant du constructeur.",
                    "24 bits représentant l’adresse unique de la carte.",
                    "L’identifiant unique attribué à un constructeur est appelé identifiant unique de l’organisation (OUI). Il est attribué par l’autorité d’enregistrement de l’IEEE.",
                    "L’adresse Mac est gravée de manière matérielle et est donc sensée être non modifiable. Certains systèmes d’exploitation permettent toutefois de changer l’adresse au niveau logiciel en cas de conflit (si l’unicité n’est pas respectée par un constructeur peu scrupuleux !) ou pour des questions de confidentialité.",
                    "💡 Nous reviendrons en détail sur l’écriture des 48bits au début du chapitre 3 sur les systèmes numériques."
                  ],
                  "images": [
                    "image30.jpeg"
                  ]
                },
                {
                  "num": 45,
                  "title": "Adresses spéciales de diffusion",
                  "text": [
                    "02 - Adresse MAC Ethernet",
                    "Adresses spéciales de diffusion",
                    "Certaines adresses ne sont pas associées à des cartes réseau particulières mais utilisées pour la diffusion simultanée vers plusieurs machines du réseau.",
                    "On parle de broadcast lorsqu’une machine diffuse vers toutes les machines du réseau. Les trames sont adressées à une adresse spéciale où les 48 bits sont à la valeur 1.",
                    "On parle de multicast lorsqu’une machine diffuse vers un groupe de récepteurs sélectionnés. La sélection des destinataires se fait via un protocole d’adressage logique (l’IP) que nous verrons au chapitre 3.",
                    "Que les messages soient adressées à une machine ou à plusieurs, différents paramètres affectent l’efficacité des transmissions. La section suivante traite des méthodes de transmission et de leur impact sur la vitesse dite de commutation."
                  ],
                  "images": [
                    "image31.png"
                  ]
                }
              ]
            },
            {
              "id": "p1c2-s3",
              "title": "Méthodes et vitesse de transmission",
              "slides": [
                {
                  "num": 47,
                  "title": "Réseau avec concentrateur",
                  "text": [
                    "02 - Méthodes et vitesse de transmission",
                    "Réseau avec concentrateur",
                    "Lorsque le réseau Ethernet est organisé en étoile à partir d’un concentrateur (ou Hub), tous les échanges de trames se font par répétition du signal.",
                    "Lorsqu’un hôte émet via sa carte réseau, le concentrateur répète les trames vers tous les hôtes connectée au concentrateur. C’est à chaque équipement de vérifier s’il est destinataire :",
                    "Soit parce que la trame lui est adressée spécifiquement via son adresse Mac unique ;",
                    "Soit parce que la trame est adressée à l’adresse de broadcast ;",
                    "Soit parce que la trame est adressée à une adresse multicast à laquelle la carte réseau est abonnée.",
                    "L’adressage physique des trames par répétition depuis le concentrateur alourdit considérablement la charge sur le réseau et provoquent des collisions qui ralentissent le trafic."
                  ],
                  "images": [
                    "image32.png"
                  ]
                },
                {
                  "num": 48,
                  "title": "Réseau étendu avec concentrateurs multiples",
                  "text": [
                    "02 - Méthodes et vitesse de transmission",
                    "Réseau étendu avec concentrateurs multiples",
                    "Lorsque le réseau nécessite plus de ports qu’un seul concentrateur peut fournir, il est possible de connecter plusieurs concentrateurs.",
                    "L’illustration ci-contre montre une topologie en étoile étendue, qui utilise un concentrateur central.",
                    "Dans cette configuration, chaque trame envoyée est répétée et tous les hôtes connectés à chacun des hubs la reçoivent. Les problèmes de collisions deviennent de plus en plus importants au fur et à mesure de l’extension du réseau.",
                    "Un flux de trafic trop important peut provoquer une tempête de diffusion, causée par une boucle infinie de l’algorithme de gestion des collisions.",
                    "Pour résoudre ce problème, il est possible de remplacer les concentrateurs par des commutateurs."
                  ],
                  "images": [
                    "image33.png"
                  ]
                },
                {
                  "num": 49,
                  "title": "Réseau avec commutateur",
                  "text": [
                    "02 - Méthodes et vitesse de transmission",
                    "Réseau avec commutateur",
                    "Lorsque le concentrateur est remplacé par un commutateur (en anglais : switch), un circuit virtuel est créé lors de chaque communication.",
                    "La commutation permet ainsi de transporter les trames uniquement vers le destinataire (ou les destinataires en cas de broadcast ou de multicast).",
                    "Pour cela, le commutateur établit et met à jour une table appelée table d’adresse MAC qui contient la correspondance entre chaque port et l’adresse MAC de la carte réseau connectée à ce port via le câble Ethernet.",
                    "Sur un switch Cisco (que l’on peut simuler avec l’outil Cisco Packet Tracer) on peut afficher cette table via la commande show mac-address-table."
                  ],
                  "images": [
                    "image34.png"
                  ]
                },
                {
                  "num": 50,
                  "title": "Méthodes de transmission",
                  "text": [
                    "02 - Méthodes et vitesse de transmission",
                    "Méthodes de transmission",
                    "Un commutateur peut transmettre les trames selon 3 modes",
                    "Le mode direct (cut through) transmet la trame telle quelle, sans opérer de vérification. Cette méthode est la plus rapide mais peut transmettre des trames erronées, qui devront être détectées par l’équipement cible ;",
                    "Le mode différé (store and forward) réalise une opération de contrôle sur chaque trame avant de la transmettre. Cela ralentit la transmission mais évite d’encombrer le réseau avec des trames erronées ;",
                    "Le mode mixte (fragment free) est un compromis entre les 2 modes précédents. La détection d’erreur est simplifiée mais moins fiable.",
                    "Le mode de transmission peut être défini par l’administrateur ou automatiquement si le commutateur dispose d’un mode de commutation automatique. Dans ce cas, un des 3 modes précédents est sélectionné de manière statistique en fonction du nombre d’erreurs constatées."
                  ],
                  "images": []
                },
                {
                  "num": 51,
                  "title": "Half Duplex et Full Duplex",
                  "text": [
                    "02 - Méthodes et vitesse de transmission",
                    "Half Duplex et Full Duplex",
                    "L’adressage physique des trames peut être réalisé en mode half duplex ou full duplex.",
                    "Dans le mode half duplex, un port ne peut émettre une trame que s’il n’est pas en train d’en recevoir une;",
                    "Les concentrateurs ne fonctionnent qu’en mode half-duplex.",
                    "Dans le mode full duplex, tous les équipements peuvent émettre et recevoir en même temps.",
                    "Les commutateurs fonctionnent en mode full-duplex, sauf si le réseau contient au moins un concentrateur, auquel cas il peut fonctionner en mode half-duplex pour assurer la compatibilité.",
                    "Les équipements utilisent une technique appelée autonégociation pour découvrir les modes supportés par l’ensemble des équipements et fournir le mode optimal. La négociation s’appuie sur les vitesses et les modes duplex supportés par les équipements."
                  ],
                  "images": []
                },
                {
                  "num": 52,
                  "title": "Bilan",
                  "text": [
                    "02 - Méthodes et vitesse de transmission",
                    "Bilan",
                    "L’association de la commutation (qui crée un canal virtuel pour chaque communication) et du mode full duplex (qui permet l’émission et la réception simultanée) élimine tout risque de collision.",
                    "Un réseau exclusivement constitué de commutateurs (sans concentrateur) est donc optimal en termes de vitesse.",
                    "Le dernier critère dépend de la vitesse maximale théorique de tous les composants du réseau. Par exemple, si tous les éléments (switch, carte réseau, câbles Ethernet) sont certifiés Gibabit Ethernet , la vitesse maximale théorique est de 1Gb/s.",
                    "Un procédé appelé autonégociation permet aux équipements de définir le mode de fonctionnement optimal accepté par tous les équipements.",
                    "Nous finissons ce chapitre sur les réseaux locaux par une introduction aux réseaux sans fil."
                  ],
                  "images": []
                }
              ]
            },
            {
              "id": "p1c2-s4",
              "title": "Introduction aux réseaux sans fil",
              "slides": [
                {
                  "num": 54,
                  "title": "Types de réseau sans fil",
                  "text": [
                    "02 - Introduction aux réseaux sans fil",
                    "Types de réseau sans fil",
                    "La technologie sans fil concerne tous les types de réseau"
                  ],
                  "images": []
                },
                {
                  "num": 55,
                  "title": "Historique de la norme WIFI - IEEE 802.11",
                  "text": [
                    "02 - Introduction aux réseaux sans fil",
                    "Historique de la norme WIFI - IEEE 802.11",
                    "Nous faisons maintenant un focus sur la technologie WIFI comme alternative crédible aux réseaux câbles de type Ethernet pour la mise en place d’un réseau local.",
                    "1997",
                    "La norme initiale publiée en 1997 proposait un débit maximal théorique de 2Mbit/sec, avec une portée de 20m (en intérieur) à 100m (en extérieur). La bande utilisée est celle des 2,4Ghz.",
                    "1999",
                    "2009",
                    "En 2009, la norme 802.11n monte le débit théorique à 450Mbit/sec. Elle fonctionne sur les 2 bandes, pour une compatibilité maximale avec les équipements existants. La portée maximale en intérieur est de 70m en 2,4Ghz mais seulement de 12 à 35m sur la bande des 5Ghz.",
                    "2013",
                    "En 2013, la norme 802.11ac porte le débit maximal à 1,3Gb/sec, uniquement sur la bande des 5ghz.",
                    "2021",
                    "La dernière évolution a été publiée en mai 2021 : la norme 802.11ax propose 10Gb/sec sur les 2 bandes, avec une portée de 12 à 35m en intérieur."
                  ],
                  "images": []
                },
                {
                  "num": 56,
                  "title": "Point d’accès wifi",
                  "text": [
                    "02 - Introduction aux réseaux sans fil",
                    "Point d’accès wifi",
                    "La mise en place d’un WLAN nécessite l’installation d’un Point d’accès WIFI :",
                    "L’acronyme AP (Access Point) est parfois utilisé",
                    "Un point d’accès WIFI est connecté à un LAN par un câble Ethernet et permet ensuite la connexion des équipements sans fil.",
                    "Certaines « box » internet fournissent à la fois la connectivité sans fil et Ethernet. Ils font office de point d’accès WIFI intégré.",
                    "Le point d’accès fonctionne comme un concentrateur, en mode semi-duplex. Contrairement aux équipements connectés en Ethernet, les équipements sans fil peuvent ne pas détecter les autres équipements.",
                    "La norme 802.11 implémente le protocole CSMA/CA afin d’éviter les collisions, en remplacement du CSMA/CD d’Ethernet qui les détecte.",
                    "Ce protocole met en place un mécanisme de négociation où un équipement qui souhaite émettre demande l’autorisation au point d’accès qui autorise ou non l’émission.",
                    "Ce procédé explique pourquoi l’augmentation du nombre d’équipements connectés réduit considérablement la vitesse générale du réseau sans fil."
                  ],
                  "images": [
                    "image35.jpeg"
                  ]
                }
              ]
            },
            {
              "id": "p1c2-s5",
              "title": "Les réseaux locaux",
              "slides": [
                {
                  "num": 57,
                  "title": "Bilan",
                  "text": [
                    "02 - Les réseaux locaux",
                    "Bilan",
                    "Ethernet s’est imposé comme norme pour la mise en place de réseaux locaux (LAN). Chaque équipement connecté est équipé d’une carte réseau identifiée par une adresse MAC. La communication utilisant les adresses MAC est appelée adressage physique. Les données échangées sont appelées des trames."
                  ],
                  "images": []
                },
                {
                  "num": 58,
                  "title": "Bilan",
                  "text": [
                    "02 - Les réseaux locaux",
                    "Bilan",
                    "Le chapitre suivant traite de l’adressage IP, qui permet de mettre en place un adressage logique et d’interconnecter les réseaux."
                  ],
                  "images": []
                }
              ]
            }
          ],
          "videoIds": [
            "37FH8j5Hr9g",
            "QCCCEEAH4ho",
            "b4W0hQNDaGk",
            "rUSMkh-Y56U"
          ],
          "quizId": "q2"
        },
        {
          "id": "p1c3",
          "number": 3,
          "title": "Les supports de transmission Ethernet",
          "hours": 10,
          "sections": [
            {
              "id": "p1c3-s1",
              "title": "Ethernet et ses versions",
              "slides": [
                {
                  "num": 63,
                  "title": "Support de transmission",
                  "text": [
                    "02 - Ethernet et ses versions",
                    "Support de transmission",
                    "Pour que les informations puissent circuler au sein d’un réseau informatique, il est nécessaire de relier les différents équipements à l’aide des supports de transmission.",
                    "Les signaux représentant les données à transmettre doivent disposer d'un support pour être véhiculés.",
                    "Les signaux électriques utilisent les supports à base de cuivre (paires torsadées ou câbles coaxiaux).",
                    "Le signaux lumineux utilisent les fibres optiques ou l'air",
                    "Un support de transmission est un canal de liaison, on distingue:",
                    "liaison guidée: avec fils (les câbles)",
                    "liaison non guidée: sans fils",
                    "Les supports de transmission exploitent les propriétés de conductivité des métaux (paire torsadée, câble coaxial … etc).",
                    "Ou celles des ondes électromagnétiques (onde hertzien, liaison satellitaire, … etc.).",
                    "Un support de transmission est essentiellement caractérisé par:",
                    "Son impédance caractéristique",
                    "Sa bande passante.",
                    "Ces paramètres conditionnent les possibilités de transmission en termes de débits et de distance franchissable."
                  ],
                  "images": []
                },
                {
                  "num": 64,
                  "title": "Support de transmission",
                  "text": [
                    "02 - Ethernet et ses versions",
                    "Support de transmission",
                    "Types de signaux transmis:",
                    "Signaux analogiques : sons, vidéo, …",
                    "Signaux numériques : caractères d'écriture , fichiers graphiques, codes informatiques…",
                    "Pour transmettre des informations d’un point à un autre, il faut un canal qui servira de chemin pour le passage de ces informations. Ce canal est appelé canal de transmission ou support de transmission. En réseau informatique, téléinformatique ou télécoms.",
                    "Définition: Nous entendons par \"Supports de transmission\" tous les moyens par lesquels on peut conduire un signal de son lieu de production à sa destination avec le moins possible de déperditions, dispersions ou distorsions.",
                    "On distingue plusieurs sortes de support de transmission:",
                    "Les supports de transmission filaires:",
                    "Les câbles à paires torsadées",
                    "Les câbles coaxiaux",
                    "Les câbles à fibre optique",
                    "Les supports de transmission sans fil :",
                    "Les liaisons infrarouges",
                    "Les liaisons hertziennes"
                  ],
                  "images": []
                },
                {
                  "num": 66,
                  "title": "Paire Torsadée",
                  "text": [
                    "02 - Ethernet et ses versions",
                    "Paire Torsadée",
                    "Une paire torsadée est constituée de deux brins torsades en cuivre, protèges chacun par une enveloppe isolante",
                    "On distingue :",
                    "paire torsade non blindée (UTP)",
                    "paire torsade blindée (STP)",
                    "Constituée d’une paire de fils électriques tournés en spirale (pour diminuer les interférences électriques).",
                    "Utilisée pour la communication téléphonique et les réseaux locaux.",
                    "Inconvénients : forte atténuation du signal – sensibilité au bruit.",
                    "Utilisation de répéteurs (régénérateurs).",
                    "Avantages :",
                    "Simplicité",
                    "Cout d’installation très faible.",
                    "Caracteristiques:",
                    "Bande passante 250MHz",
                    "Distance entre répéteurs 1-10 km",
                    "Vitesse de transmission : 100 – 1000 Mbps. La vitesse de transmission peut atteindre 1Gbps sur des distances de 100m."
                  ],
                  "images": [
                    "image36.png",
                    "image37.jpeg"
                  ]
                },
                {
                  "num": 67,
                  "title": "Câble coaxial",
                  "text": [
                    "02 - Ethernet et ses versions",
                    "Câble coaxial",
                    "Constitue de deux conducteurs cylindriques construit autour d’un même axe et séparés l’un de l’autre par un isolant.",
                    "Utilise pour la télévision – les réseaux locaux et a longue distance.",
                    "Grande qualité de transmission",
                    "Grande capacité (multiplexage de fréquences, ex: distribution, réception de plusieurs chaines simultanément)",
                    "Peu sensible aux interférences (blindage)",
                    "Plus couteux que les paires torsadées",
                    "Vulnérable a la détérioration de son enveloppe, principalement les infiltrations d’eau",
                    "Bande passante 350 MHz",
                    "Distance entre répéteurs 2-10 Km",
                    "Vitesse de transmission : 500 – 5000 Mbps.",
                    "L’ atténuation dépend du rapport entre les deux diamètres (optimal pour un rapport de 3.6)",
                    "Avantages: Bande passante relativement importante (multiplexage de signaux) – Assez facile a installer – Résistance assez importante face aux perturbations électriques et électromagnétiques.",
                    "Inconvénients : Gros diamètre (1- 1.9 cm) – asse rigide : difficultés de câblage."
                  ],
                  "images": [
                    "image38.jpeg"
                  ]
                },
                {
                  "num": 69,
                  "title": "Fibre optique",
                  "text": [
                    "02 - Ethernet et ses versions",
                    "Fibre optique",
                    "La fibre optique s’avère presque le support de transmission le plus parfait.",
                    "Elle peut transmettre les données avec un très haut débit. Elle est immunisée contre les bruits électromagnétiques puisqu'elle transmet de la lumière.",
                    "les câbles à fibres optiques ont la capacité de transmettre des signaux sur des distances beaucoup plus longues que les paires coaxiales et torsadées.",
                    "C’est un support sécurisé",
                    "La fibre est constituée d’un cylindre en verre fin ou en plastique , appelé brin central ou noyau, entouré d’une couche de verre appelé gaine optique.",
                    "Elle permet la transmission de la lumière plutôt que des signaux électriques, éliminant ainsi le problème des interférences électriques.",
                    "Différentes familles de fibre optique utilisées en télécommunications.",
                    "Les fibres optiques peuvent être :",
                    "Monomodes",
                    "Multimodes à saut d’indice",
                    "Multimodes à gradient d’indice"
                  ],
                  "images": [
                    "image39.png",
                    "image40.jpeg"
                  ]
                },
                {
                  "num": 70,
                  "title": "Fibre optique",
                  "text": [
                    "02 - Ethernet et ses versions",
                    "Fibre optique",
                    "Avantages des fibres optiques:",
                    "Rapides.",
                    "Insensibles à toute interférence électromagnétique.",
                    "Génèrent très peu d’atténuation sur le signal.",
                    "Peu encombrants, plus légers.",
                    "Ne génèrent pas d’étincelles.",
                    "Confidentialité des données.",
                    "Inconvénients:",
                    "Sensible à l’ humidité",
                    "Coeur fragile (contraintes mécaniques)",
                    "Encore couteux",
                    "Caractéristiques :",
                    "Bande passante : 10 Ghz",
                    "Distance entre répéteurs : 10-100 km",
                    "Vitesse de transmission : 10 – 100 Gbps."
                  ],
                  "images": [
                    "image41.jpeg",
                    "image42.png"
                  ]
                },
                {
                  "num": 72,
                  "title": "Faisceaux Hertziens",
                  "text": [
                    "02 - Ethernet et ses versions",
                    "Faisceaux Hertziens",
                    "Les ondes radio sont des ondes électromagnétiques, elle se propagent entre une antenne émettrice et une antenne réceptrice.",
                    "Grace aux ondes radios, on peut transmettre des signaux de données numériques ou analogiques.",
                    "Transmission des données entre deux stations par un signal radio",
                    "Utilisés pour relier les différentes villes d’une même région",
                    "Nécessite des relais en moyenne tous les 50km pour régénérer le signal (à cause de la courbure de la terre )",
                    "Transmission de grande capacité a faibles couts (vs câble en cuivre et fibre optique)",
                    "Peu être sujet au blocage à cause d’obstacles physiques tells les immeubles en hauteur ou les montagnes",
                    "Au-delà de 30 MHz, les ondes hertziennes se propagent en ligne droite. En dessous de 30MHz, les ondes se réfléchissent sur certaines couches de l’atmosphère, engendrant ainsi des trajets multiples de propagation.",
                    "Les communications radio subissent de très nombreuses perturbations qui rendent la propagation très complexe et difficilement maitrisable :",
                    "Rarement en visibilité (line of sight)",
                    "Réflexions multiples dues aux obstacles, étalement temporal",
                    "Diffusions, diffractions sur les arrêtes des bâtiments",
                    "Absorption atmosphérique"
                  ],
                  "images": [
                    "image43.png",
                    "image44.png"
                  ]
                },
                {
                  "num": 73,
                  "title": "Infra-rouge",
                  "text": [
                    "02 - Ethernet et ses versions",
                    "Infra-rouge",
                    "La lumière infrarouge est utilisée depuis plusieurs années pour la communication directe entre des équipements proches l’un de l’autre, telle que:",
                    "La télécommande de télévision les systèmes commandables à distance tells que les équipements électroménagers et audiovisuels.",
                    "Cette technologie de transmission est non filaire.",
                    "Elle utilise des ondes de longueurs d’ondes qui s'étendent approximativement de 0.7 μm a 100 μm.",
                    "Cette technologie présente quelques avantages comme elle présente aussi des inconvénients.",
                    "Avantages :",
                    "Pas de câblage comme le cas pour les supports de transmissions filaires.",
                    "Pas de demande d'autorisation d'utilisation de fréquences.",
                    "Inconvénients :",
                    "La puissances du signal se dissipe rapidement:",
                    "La transmission est bloquée par la présence des obstacles.",
                    "La bande passante qu’offre la transmission infrarouge est très faible",
                    "L’infrastructure de la transmission infrarouge est coûteuse.",
                    "Faible portée avec la transmission infrarouge vue que les courte ondes n’ira pas loin (de quelques mètres à quelques dizaines de mètres).",
                    "Transmission non super directionnel c'est-à-dire l’émetteur doivent se mettre en regard l’un par rapport à l’autre pour établir une connexion infrarouge. 2"
                  ],
                  "images": [
                    "image45.jpeg"
                  ]
                }
              ]
            }
          ],
          "videoIds": [
            "REH1QlhFyyU",
            "rIkif5bMkTQ",
            "0p8pklfaJ7o",
            "gotkLhbKkPs"
          ]
        },
        {
          "id": "p1c4",
          "number": 4,
          "title": "Les systèmes numériques",
          "hours": 5,
          "sections": [
            {
              "id": "p1c4-s1",
              "title": "Systèmes numériques",
              "slides": [
                {
                  "num": 76,
                  "title": "Notions de Base",
                  "text": [
                    "03 - Systèmes numériques",
                    "Notions de Base",
                    "Base Décimale :",
                    "<Humain> nombre (base 10)",
                    "Chiffres compris entre 0-9",
                    "Nombres ‘successions de chiffres’",
                    "Chiffre positif pour le poids ( puissance de 10 en général)",
                    "1234=1x1000+2x100+3x10+4",
                    "=1x10^3 + 2x10^2 + 3x10^1 + 4x10^0",
                    "dndn-1dn-2 ….. d2d1d0=∑i=0ndix10i",
                    "Nombres dans une base B :",
                    "Convention de notation",
                    "B<10 : Symboles 0-9",
                    "B>=10 : Symboles 0-9 + lettres (A,B,C,D,….)",
                    "Exemples :",
                    "Base 2 (binaire) : 1010101000110",
                    "Base 8 (octal) : 102376530",
                    "Base 16 (hexadecimal) : 98AF56B3E79D04",
                    "(dndn-1dn-2 ….. d2d1d0)B=∑i=0ndixBi"
                  ],
                  "images": []
                },
                {
                  "num": 77,
                  "title": "Notions de Numérotation",
                  "text": [
                    "03 - Systèmes numériques",
                    "Notions de Numérotation",
                    "Nombre Binaire :",
                    "Base 2 ( seulement 2 chiffres 0 et 1)",
                    "(101011) 2=1x25+0x24+1x23+0x22+1x21+1x20",
                    "= 32+8+2+1",
                    "= (43)10",
                    "Nombre en octal :",
                    "Base 8 (octal) ( 1 chiffre octal comprend trois chiffre binaires)",
                    "(23145)8=2x84+3x83+1x82+4x81+5x80",
                    "= 2x4096+3x512+1x64+4x8+5x1",
                    "= (9829)10",
                    "= (010011001100101) 2",
                    "Nombre en hexadecimal :",
                    "Base 16 ( un chiffre hexa représente 4 chiffres binaires)",
                    "(A5BE2)16 = Ax164+5x163+Bx162+Ex161+2x160",
                    "= 10x65536+5x4096+11x16+2x1",
                    "= (676018)10",
                    "= (011001110110000000011000)2"
                  ],
                  "images": []
                },
                {
                  "num": 79,
                  "title": "Le binaire : au plus près de la machine",
                  "text": [
                    "03 - Systèmes numériques",
                    "Le binaire : au plus près de la machine",
                    "En informatique, les données sont stockées et transmises sous forme de bits.",
                    "En fonction du support (câble, fibre), on utilise un codage électrique ou optique pour transmettre un état 0 ou 1.",
                    "Afin d’obtenir une meilleure lisibilité, les bits sont regroupés par 8 sous forme d’octets. Un octet pouvant représenter :",
                    "Un caractère ASCII",
                    "Un nombre entier positif entre 0 et 255",
                    "Les octets peuvent être combinés pour obtenir d’autres types de données. Par exemple, avec 4 octets (soit 32 bits) on représente :",
                    "Un caractère Unicode encodé en UTF-8",
                    "Environ 4,2 milliards de nombres entiers positifs",
                    "La représentation d’une donnée de plusieurs octets devient rapidement illisible. Pour des raisons de lisibilité, Il est donc courant de les représenter",
                    "Dans le système décimal",
                    "Dans le système hexadécimal"
                  ],
                  "images": []
                },
                {
                  "num": 80,
                  "title": "Représentation décimale d’un octet",
                  "text": [
                    "03 - Systèmes numériques",
                    "Représentation décimale d’un octet",
                    "Au chapitre précédent, nous avons vu qu’une adresse Mac, qui identifie une interface réseau Ethernet, est composée de 48bits.",
                    "Dans le cas de l’adresse de diffusion à toutes les machines du réseau (dite de broadcast), tous les bits sont à 1. En binaire, on écrira donc : 111111111111111111111111111111111111111111111111",
                    "Si on regroupe en octets, l’écriture de l’adresse de broadcast devient : 11111111 11111111 11111111 11111111 11111111 11111111",
                    "Le tableau ci-dessous montre comment nous pouvons représenter chaque octet en valeur décimale.",
                    "Le bit le plus à droite d’un octet a pour valeur 20, soit 1. Le bit précédent vaut 21 soit 2, celui d’avant 22 soit 4, et ainsi de suite ;",
                    "La valeur décimale s’obtient en faisant la somme des valeurs décimales associées aux bits de valeur 1 ;",
                    "En convertissant en décimal notre adresse de broadcast, nous obtenons ainsi 255 255 255 255 255 255.",
                    "Le système décimal améliore ainsi la lisibilité de la valeur d’un octet.",
                    "Nous pouvons aller plus loin avec une représentation hexadécimale"
                  ],
                  "images": []
                },
                {
                  "num": 81,
                  "title": "Représentation héxadécimale d’un octet",
                  "text": [
                    "03 - Systèmes numériques",
                    "Représentation héxadécimale d’un octet",
                    "Le système hexadécimal utilise 16 symboles : les chiffres de 0 à 9 et les lettres de A à Z.",
                    "Chaque chiffre hexadécimal représente l’équivalent de 4 bits. On peut ainsi représenter un octet avec 2 chiffres uniquement.",
                    "Le tableau ci-contre montre des exemples de conversions entre système décimal, binaire et hexadécimal",
                    "La notation hexadécimale est notamment utilisée pour représenter",
                    "Le codage des couleurs ;",
                    "Les adresses MAC des cartes réseau Ethernet ;",
                    "Les adresses IPv6, que nous allons voir dans ce chapitre.",
                    "Dans notre exemple, chaque octet de l’adresse de broadcast est ainsi :",
                    "En binaire : 11111111",
                    "En décimal : 255",
                    "En hexadécimal : FF",
                    "La notation de l’adresse complète sépare chaque octet avec « : »",
                    "Nous obtenons ainsi ff:ff:ff:ff:ff:ff comme représentation officielle de l’adresse MAC de broadcast."
                  ],
                  "images": []
                }
              ]
            }
          ],
          "videoIds": [],
          "quizId": "q3"
        }
      ]
    },
    {
      "id": "p2",
      "number": 2,
      "title": "Modèles et protocoles de communication IP",
      "hours": 30,
      "description": "Modèles OSI et TCP/IP, commutation, adressage IP et protocoles de services.",
      "chapters": [
        {
          "id": "p2c1",
          "number": 1,
          "title": "Les modèles OSI et TCP/IP",
          "hours": 5,
          "sections": [
            {
              "id": "p2c1-s1",
              "title": "Le modèle OSI et ses couches",
              "slides": [
                {
                  "num": 87,
                  "title": "Un modèle conceptuel commun",
                  "text": [
                    "01 - Le modèle OSI et ses couches",
                    "Un modèle conceptuel commun",
                    "Historiquement – dans les années 1970 à 1980 – chaque constructeur créait ses propres protocoles réseaux, ce qui rendait l’interopérabilité entre les réseaux difficile.",
                    "Le modèle OSI a été développé par l’Organisation Internationale de Normalisation (ISO) à partir de la fin des années 1970 pour fournir un modèle commun aux diverses méthodes de mise en réseau.",
                    "Cet effort a permis dans un premier temps de favoriser l’interconnexion des réseaux propriétaires et a ensuite mené vers la standardisation autour d’une suite de protocoles constituant ce que l’on appelle aujourd’hui l’internet.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image46.png"
                  ]
                },
                {
                  "num": 88,
                  "title": "Définition des couches",
                  "text": [
                    "01 - Le modèle OSI et ses couches",
                    "Définition des couches",
                    "Le modèle OSI définit 7 couches qui sont descendues lors de l’émission de données et remontées lors de la réception.",
                    "Les couches sont numérotées de 1 à 7 du plus bas niveau (physique) au plus haut (l’application).",
                    "Chaque couche manipule une unité de donnée bien définie, appelée PDU (Protocol Data Unit).",
                    "Nous détaillons le rôle de chaque couche dans la suite de cette section.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image47.png"
                  ]
                },
                {
                  "num": 89,
                  "title": "Couche 7 : application",
                  "text": [
                    "01 - Le modèle OSI et ses couches",
                    "Couche 7 : application",
                    "La couche 7 ou couche application :",
                    "La couche application est le point d’accès des services réseau.",
                    "Elle est à l’initiative de l’envoi des données et à l’écoute des données nécessaires au fonctionnement des applications.",
                    "L’application la plus connue est le web (HTTP).",
                    "On trouve aussi le mail, les annuaires, les transferts de fichiers…",
                    "Nous détaillerons les protocoles de la couche application les plus courants dans la dernière section de ce chapitre.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image48.png"
                  ]
                },
                {
                  "num": 90,
                  "title": "Couche 6 : présentation",
                  "text": [
                    "01 - Le modèle OSI et ses couches",
                    "Couche 6 : présentation",
                    "La couche 6 ou couche présentation prépare les données en fonction de l’exigence du récepteur et des contraintes de transmission. Il peut s’agir par exemple d’opérations",
                    "de cryptage, pour garantir la confidentialité,",
                    "d’encodage, pour permettre le transport des données,",
                    "de compression, pour optimiser la bande passante.",
                    "Le PDU de la couche 6 est la donnée, qui est transformée par les opérations effectuées sur la couche, dans un sens ou dans l’autre, selon qu’elle descend de la couche 7 ou remonte de la couche 5.",
                    "PARTIE 2"
                  ],
                  "images": []
                },
                {
                  "num": 91,
                  "title": "Couche 5 : session",
                  "text": [
                    "01 - Le modèle OSI et ses couches",
                    "Couche 5 : session",
                    "La couche 5 ou couche session :",
                    "établit, maintient et assure la sécurité de la connexion entre deux ordinateurs, permet la communication des données entre deux processus qui peuvent être semi-duplex ou full-duplex,",
                    "synchronise les communications (permet la transmission de plusieurs flux en même temps),",
                    "gère les transactions, assure la correction des erreurs.",
                    "Le PDU de la couche session est, comme pour la couche application et présentation, la donnée.",
                    "PARTIE 2"
                  ],
                  "images": []
                },
                {
                  "num": 92,
                  "title": "Couche 4 : transport",
                  "text": [
                    "01 - Le modèle OSI et ses couches",
                    "Couche 4 : transport",
                    "La couche 4 ou couche transport :",
                    "contrôle les flux réseaux,",
                    "est responsable de la gestion des erreurs.",
                    "Le transport peut être réalisé :",
                    "En mode connecté lorsque la priorité est la fiabilité. On l’utilise lorsque la réception des données doit être garantie.",
                    "TCP est un exemple de protocole en mode connecté.",
                    "En mode non-connecté lorsque la priorité est la simplicité et la rapidité. On l’utilise lorsqu’il est inutile de retransmettre une donnée perdue, comme dans le streaming par exemple.",
                    "UDP est un exemple de protocole en mode non connecté.",
                    "Lors d’un envoi, la couche transport encapsule les données émises par la couche supérieure pour générer son PDU (Protocol Data Unit, unité de données spécifique à la couche) : le segment.",
                    "Lors d’une réception, la couche transport décapsule les paquets reçus de la couche inférieure pour récupérer les segments.",
                    "PARTIE 2"
                  ],
                  "images": []
                },
                {
                  "num": 93,
                  "title": "Couche 3 : réseau",
                  "text": [
                    "01 - Le modèle OSI et ses couches",
                    "Couche 3 : réseau",
                    "La couche 3 ou couche réseau construit une voie de communication de bout en bout entre l’émetteur et le destinataire.",
                    "Deux fonctions sont mises en œuvre :",
                    "Le routage détermine le chemin à emprunter à travers les différents réseaux possibles.",
                    "Le relayage (ou acheminement) assure la transmission d’un paquet entre 2 réseaux interconnectés pour le rapprocher de sa destination.",
                    "Au moment de l’émission, la machine génère les paquets en encapsulant les segments reçus de la couche supérieure.",
                    "La machine destinataire décapsule les paquets et transmet les segments à la couche supérieure.",
                    "Les équipements intermédiaires transmettent les paquets tels qu’ils les ont reçus, sauf s’il est nécessaire de réaliser une fragmentation (dans le cas de l’IPv4) si la capacité de transfert (MTU) du réseau suivant est insuffisant.",
                    "IpV4 et IPv6 sont les 2 implémentations les plus courantes de la couche réseau.",
                    "PARTIE 2"
                  ],
                  "images": []
                },
                {
                  "num": 94,
                  "title": "Couche 2 : liaison",
                  "text": [
                    "01 - Le modèle OSI et ses couches",
                    "Couche 2 : liaison",
                    "La couche 2 ou couche liaison transfère des données :",
                    "entre les équipements d’un même segment d’un LAN,",
                    "entre les équipements adjacents d’un WAN.",
                    "La couche liaison est composée de 2 sous-couches :",
                    "La sous-couche haute, dite logique, assure une fonction de correction d’erreurs.",
                    "La sous-couche basse, dite de contrôle d’accès au media, organise la liaison via les adresses Mac des équipements concernés.",
                    "Les paquets émis sont encapsulés en trames lors de l’émission.",
                    "Lors de la réception, les trames sont formées à partir des bits reçus.",
                    "L’équipement principal de la couche liaison est le switch, qui est capable de ne transmettre les trames qu’aux équipements concernés.",
                    "Le protocole le plus utilisé est Ethernet.",
                    "PARTIE 2"
                  ],
                  "images": []
                },
                {
                  "num": 95,
                  "title": "Couche 1 : physique",
                  "text": [
                    "01 - Le modèle OSI et ses couches",
                    "Couche 1 : physique",
                    "La couche 1 ou couche physique assure la transmission effective des signaux électriques sous la forme de bits.",
                    "Les concentrateurs (hubs) fonctionnent en couche 1 et transmettent les données à tout le segment réseau sans filtrage.",
                    "La transmission physique se fait par exemple :",
                    "Sous forme d’impulsions électriques, par exemple avec l’ADSL/VSDL ou Ethernet.",
                    "Par manipulation de l’état de la lumière, par exemple avec la fibre optique.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image49.png"
                  ]
                },
                {
                  "num": 96,
                  "title": "Encapsulation et Décapsulation",
                  "text": [
                    "01 - Le modèle OSI et ses couches",
                    "Encapsulation et Décapsulation",
                    "Comme nous l’avons vu, chaque couche travaille sur son propre format de données, appelé le PDU (Unité de Donnée du Protocole).",
                    "Les couches 5 à 7 manipulent et transforment les données directement.",
                    "Lorsque des données sont émises, les couches 1 à 4 ajoutent leur propre en-tête aux éléments émis par la couche supérieure : on parle d’encapsulation.",
                    "Lors de la réception de données, les couches qui reçoivent décapsulent les éléments reçus pour obtenir le format nécessaire à leur fonctionnement.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image50.png"
                  ]
                },
                {
                  "num": 97,
                  "title": "Bilan",
                  "text": [
                    "01 - Le modèle OSI et ses couches",
                    "Bilan",
                    "Le modèle OSI est un modèle conceptuel qui définit un vocabulaire commun pour les professionnels de l’IT.",
                    "La maitrise de ce vocabulaire permet de positionner un matériel ou un protocole dans une couche.",
                    "Par exemple, la commutation est réalisée en couche 2, tandis que l’adressage IP mobilise la couche 3.",
                    "Les couches sont numérotées de la plus basse, la couche physique, à la plus élevée, la couche applicative.",
                    "Chaque couche définit et manipule un format de donnée spécifique appelé PDU (Protocol Data Unit) :",
                    "Des données pour les couches 5 à 7",
                    "Des segments pour la couche 4",
                    "Des paquets pour la couche 3",
                    "Des trames pour la couche 2",
                    "Des bits pour la couche 1",
                    "Ce modèle conceptuel a été défini pour s’adapter à n’importe quel type de réseau. Un modèle plus centré sur les technologies IP a été défini. Ce modèle a été défini par le DOD (Department Of Defense) et est appelé modèle DOD ou modèle TCP/IP. La section suivante présente ce modèle.",
                    "PARTIE 2"
                  ],
                  "images": []
                }
              ]
            },
            {
              "id": "p2c1-s2",
              "title": "TCP/IP et ses couches",
              "slides": [
                {
                  "num": 99,
                  "title": "Modèle DOD",
                  "text": [
                    "01 - TCP/IP et ses couches",
                    "Modèle DOD",
                    "Le modèle DOD a été formalisé par le Département de la Défense des États-Unis comme formalisation concrète du modèle conceptuel OSI dans un contexte spécifique à TCP/IP.",
                    "Ce modèle est connu sous les noms de modèle TCP/IP, modèle du DOD ou encore de pile TCP/IP.",
                    "La pile TCP/IP définit 4 couches :",
                    "La couche liaison",
                    "La couche internet",
                    "La couche transport",
                    "La couche application",
                    "Une requête débute dans la couche application de l’hôte qui émet la requête. Elle redescend dans les couches, parvient physiquement au destinataire et remonte les couches jusqu’à la couche application du destinataire.",
                    "Étudions dans le détail chacune de ces couches.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image51.png"
                  ]
                },
                {
                  "num": 100,
                  "title": "La couche liaison",
                  "text": [
                    "01 - TCP/IP et ses couches",
                    "La couche liaison",
                    "La couche liaison est la couche la plus basse du modèle TCP/IP. Elle gère l’accès au média physique en émettant et recevant les bits sous forme électrique ou optique en fonction du support utilisé. La couche liaison gère également l’adressage physique.",
                    "Lorsque des bits sont reçus par l’interface réseau de l’hôte, la couche réseau recrée la trame à partir des bits reçus physiquement puis la transmet à la couche supérieure.",
                    "Sur un réseau local Ethernet, le protocole ARP (Address Resolution Protocol) traduit l’adresse IP logique fournie par la couche supérieure en adresse physique MAC de destination. Les bits sont ensuite transmis physiquement à cette adresse.",
                    "Si l’IP est située sur le réseau, l’adresse MAC renvoyée est celle de l’hôte correspondant.",
                    "Si l’IP est à destination d’un autre réseau, l’adresse MAC fournie est celle d’un routeur qui interconnecte le réseau à un autre réseau aussi appelé passerelle. Si les deux réseaux sont sous la même autorité, le protocole OSPF permet de déterminer la route à suivre.",
                    "Sur un réseau étendu, différentes technologies permettent de transporter les trames. Par exemple : IDSN, DSL ou la fibre optique.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image51.png"
                  ]
                },
                {
                  "num": 101,
                  "title": "La couche internet",
                  "text": [
                    "01 - TCP/IP et ses couches",
                    "La couche internet",
                    "La couche internet permet le routage des paquets entre des hôtes situés sur des réseaux différents : elle principalement concernée par l’interconnexion entre les réseaux. Le matériel concerné est le routeur.",
                    "Les segments en provenance de la couche transport fournissent une adresse source et une adresse de destination mais aucun chemin n’est fourni à l’avance. Pour gérer l’acheminement, 3 protocoles sont mis en place par la couche IP :",
                    "IP transforme les segments reçus de la couche transport et crée des paquets. La table de routage du routeur est utilisée pour transmettre les paquets vers le réseau suivant, plus proche de la destination, ou à l’hôte de destination s’il est situé sur le réseau concerné.",
                    "ICMP (Internet Control Message Protocol) véhicule les messages de contrôle et d’erreur. Par exemple, la commande ping utilise ICMP pour tester la disponibilité d’un serveur.",
                    "IGMP (Internet Group Management Protocol) gère l’adressage multicast vers plusieurs hôtes.",
                    "La couche internet s’appuie sur les services fournis par la couche liaison pour transmettre des paquets indépendamment de la technologie physique employée dans les différents réseaux traversés.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image51.png"
                  ]
                },
                {
                  "num": 102,
                  "title": "La couche transport",
                  "text": [
                    "01 - TCP/IP et ses couches",
                    "La couche transport",
                    "La couche transport assure le service de liaison de bout en bout à la couche supérieure. En fonction des besoins de celle-ci, 2 protocoles sont proposés :",
                    "TCP (Transport Control Protocol) est le protocole qui assure un transport fiable grâce à un mécanisme de détection des erreurs.",
                    "TCP établit une connexion avec le destinataire par un mécanisme de Three-way Handshake qui valide la disponibilité du service de destination.",
                    "Les données de la couche supérieure sont découpées en segments qui sont envoyés au destinataire grâce au service fourni par la couche internet.",
                    "Le destinataire envoie un accusé de réception et réordonne les segments si nécessaire avant de les mettre à disposition de la couche supérieure.",
                    "Si l’émetteur ne reçoit pas d’accusé de réception, il renvoie le paquet en adaptant la vitesse de transmission pour limiter de futures pertes.",
                    "UDP (User Datagram Protocol) transmet les données sous forme de datagrammes très simples, sans connexion ni contrôle. Cela apporte un gain en vitesse notable par rapport à TCP.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image51.png"
                  ]
                },
                {
                  "num": 103,
                  "title": "La couche application",
                  "text": [
                    "01 - TCP/IP et ses couches",
                    "La couche application",
                    "La couche application est la couche utilisée par les développeurs de logiciels pour intégrer des fonctions réseau à leurs logiciels.",
                    "Chaque protocole de la couche application fournit un service aux développeurs. Par exemple :",
                    "HTTP (HyperText Transfer Protocol) a été conçu pour le transfert de petits fichiers comme une page web et les ressources associées. C’est le protocole principal du Web.",
                    "FTP (File Transfer Protocol) est un protocole efficace pour le transfert de gros fichiers. Il est toutefois de moins en moins utilisé au profit de HTTP.",
                    "TLS (Transport Layer Security) assure la confidentialité et l’intégrité des données avant de les transmettre à la couche transport. Il peut être combiné à HTTP pour transmettre les données du web de manière chiffrée. On parle alors d’HTTPS.",
                    "IMAP (Internet Message Access Protocol), POP (Post Office Protocol) et SMTP (Simple Mail Transfer Protocol) assurent l’envoi et la réception des emails.",
                    "La couche application s’appuie sur la couche transport pour assurer la fiabilité ou la vitesse des transferts de données.",
                    "Nous reviendrons sur les protocoles de la couche application dans la dernière section de de chapitre.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image51.png"
                  ]
                },
                {
                  "num": 104,
                  "title": "Couche adjacente et même couche",
                  "text": [
                    "01 - TCP/IP et ses couches",
                    "Couche adjacente et même couche",
                    "Les échanges entre les couches adjacentes sur une même machine sont appelées échanges verticaux ou interactions inter-couches.",
                    "Chaque couche de TCP/IP dépend des couches inférieures pour fournir un service aux couches supérieures.",
                    "Lorsqu’un hôte émet, les données sont encapsulées par chaque couche.",
                    "Lorsqu’un hôte reçoit, les bits sont décapsulés en trames, paquets, segments et enfin données.",
                    "Les en-têtes encapsulées par chaque couche au moment de l’émission sont traitées par les mêmes protocoles au niveau de chaque couche par le destinataire. On appelle cela l’interaction sur couche identique.",
                    "Cette interaction permet de se concentrer sur une couche donnée, sans se préoccuper du fonctionnement des couches inférieures.",
                    "Par exemple, la décision d’envoyer les données en TCP ou en UDP se prend au niveau de la couche transport. Il s’agit de s’assurer que le destinataire est en mesure de traiter le protocole choisi par l’émetteur.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image51.png"
                  ]
                },
                {
                  "num": 105,
                  "title": "Bilan",
                  "text": [
                    "01 - TCP/IP et ses couches",
                    "Bilan",
                    "TCP/IP définit un ensemble de protocoles à partir du modèle défini par le Département de la Défense des États-Unis (DoD)",
                    "La RFC 1122 définit ainsi 4 couches du plus bas au plus haut niveau, les couches les plus basses fournissant un service aux couches les plus hautes. On a ainsi :",
                    "La couche liaison qui assure la création de trames adaptées aux supports physiques.",
                    "La couche internet qui assure le routage des paquets entre les réseaux interconnectés.",
                    "La couche transport qui assure un transport de bout en bout fiable ou rapide.",
                    "La couche application qui fournit des briques d’accès au réseau aux développeurs d’applications.",
                    "Des modèles récents de TCP/IP proposent un modèle en 5 couches où la couche liaison est séparée en 2 sous-couches, l’une pour la gestion des supports et l’autre pour l’adressage physique.",
                    "Nous avons ainsi 2 modèles pour la modélisation des réseaux : le modèle OSI et le modèle TCP/IP. Nous allons comparer ces 2 modèles dans la section suivante.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image52.png"
                  ]
                }
              ]
            },
            {
              "id": "p2c1-s3",
              "title": "Comparaison entre OSI et TCP/IP",
              "slides": [
                {
                  "num": 107,
                  "title": "Des objectifs différents",
                  "text": [
                    "01 - Comparaison entre OSI et TCP/IP",
                    "Des objectifs différents",
                    "Le modèle OSI a été créé pour offrir un cadre de référence commun aux différents modèles en compétition dans les années 70. Chaque constructeur avait en effet alors sa propre architecture, ce qui rendait les échanges entre spécialistes difficiles.",
                    "Au contraire, le modèle TCP/IP a été conçu au départ pour offrir une solution pratique pour interconnecter ces différentes architectures.",
                    "OSI apporte ainsi une solution de classification pour toute sorte de protocoles, tandis que TCP/IP a permis la standardisation autour des quelques protocoles bien définis.",
                    "Aujourd’hui, la plupart des constructeurs ont abandonné leurs solutions propriétaires au profit des protocoles standardisés par TCP/IP.",
                    "Modèle conceptuel et standard du marché",
                    "De l’interconnexion à la standardisation",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image53.png"
                  ]
                },
                {
                  "num": 108,
                  "title": "Granularité des couches",
                  "text": [
                    "01 - Comparaison entre OSI et TCP/IP",
                    "Granularité des couches",
                    "OSI et TCP/IP définissent un modèle en couche mais avec une granularité différente :",
                    "OSI définit un modèle en 7 couches.",
                    "TCP/IP est modélisé en 4 ou 5 couches.",
                    "Les couches haut-niveau 5, 6 et 7 du modèle OSI sont regroupées dans une seule couche Application en TCP/IP.",
                    "En pratique, les protocoles de TCP/IP implémentent des fonctions des 3 couches OSI.",
                    "Les deux couches centrales sont identiques :",
                    "La couche transport du modèle OSI correspond à la couche du même nom en TCP/IP.",
                    "Le modèle original de TCP/IP appelle la couche réseau la couche internet. Le modèle révisé en 5 couches reprend le terme couche réseau.",
                    "Les couches bas-niveau 1 et 2 sont regroupées dans une couche liaison dans le modèle TCP/IP original.",
                    "Le modèle révisé rétablit la division entre couche physique et lien d’accès.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image54.png"
                  ]
                },
                {
                  "num": 109,
                  "title": "Bilan : une approche complémentaire",
                  "text": [
                    "01 - Comparaison entre OSI et TCP/IP",
                    "Bilan : une approche complémentaire",
                    "TCP/IP est le modèle pratique qui s’est imposé. La technologie IP est aux cœur des réseaux, du petit réseau familial aux grands réseaux distribués des fournisseurs Cloud.",
                    "OSI a échoué comme prescripteur de technologie mais a gardé une utilité pratique en termes de description de fonctionnalités. Par exemple :",
                    "Un concentrateur (hub) est décrit comme un périphérique de couche 1 car il ne fait que retransmettre un signal physique sans discrimination.",
                    "Un concentrateur (switch) est principalement décrit comme un périphérique de couche 2 car il exploite les adresses MAC pour prendre des décisions intelligentes pour l’adressage des trames.",
                    "Nous verrons par la suite que certains switchs offrent des fonctions avancées dites de couche 3. Cette capacité à faire référence au modèle OSI permet de définir le contexte d’un échange entre professionnels.",
                    "Un routeur est un équipement dit de couche 3 car il s’appuie sur la technologie IP pour router les paquets.",
                    "La dernière section de ce chapitre présente des services importants de la couche application de TCP/IP.",
                    "PARTIE 2"
                  ],
                  "images": []
                }
              ]
            }
          ],
          "videoIds": [
            "mcsMQPNgy0Q",
            "g9sCxLou0Dk",
            "AJbIXpGuY6Y"
          ],
          "quizId": "q4"
        },
        {
          "id": "p2c2",
          "number": 2,
          "title": "Comprendre la commutation Ethernet",
          "hours": 5,
          "sections": [
            {
              "id": "p2c2-s1",
              "title": "Transfert de trame",
              "slides": [
                {
                  "num": 114,
                  "title": "Encapsulation dans une trame",
                  "text": [
                    "02 - Transfert de trame",
                    "Encapsulation dans une trame",
                    "Les données applicatives transmises par un hôte sont encapsulées par les couche successives :",
                    "La couche transport ajoute un en-tête TCP ou UDP, selon le protocole sélectionné par la couche application, permettant notamment d’identifier le port de destination.",
                    "La couche internet ajoute un en-tête IP indiquant notamment les adresses IP source et destination pour permettre le routage.",
                    "La couche de liaison ajoute ses métadonnées pour constituer une trame contenant notamment l’adresse MAC des hôtes sources et destination.",
                    "Une fois les données reçues par la machine destinataire, les métadonnées de trame sont décapsulées en paquet puis en segment pour finalement obtenir les données transférées.",
                    "Pour assurer la commutation, le switch exploite les informations contenues dans les métadonnées de la trame.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image55.png"
                  ]
                },
                {
                  "num": 115,
                  "title": "Format de trame Ethernet",
                  "text": [
                    "02 - Transfert de trame",
                    "Format de trame Ethernet",
                    "Une trame Ethernet est constitué des champs suivants :",
                    "Le préambule permet de confirmer que les bits transmis physiquement représentent bien une trame et qu’elle peut être traitée.",
                    "Le délimiteur de début de trame (SFD) indique le début des métadonnées utiles pour la commutation.",
                    "Le champ destination contient l’adresse MAC de l’interface réseau cible.",
                    "Le champ source indique l’adresse MAC de l’émetteur.",
                    "Le type indique le type de protocole de la couche supérieure : généralement IPv4 ou IPv6.",
                    "Data and pad contient le paquet de la couche 3 encapsulé dans la trame ainsi que d’éventuels bits de tampon pour obtenir la taille minimal de 46 bits si nécessaire.",
                    "La somme de contrôle (FCS) permet de vérifier que la trame n’a pas été modifiée par une erreur de transmission.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image56.png"
                  ]
                },
                {
                  "num": 116,
                  "title": "Commutation par le switch",
                  "text": [
                    "02 - Transfert de trame",
                    "Commutation par le switch",
                    "À réception d’une trame, le switch vérifie que la trame est valide grâce à la somme de contrôle contenue dans le champ FCS.",
                    "Si la somme est invalide, la trame est tout simplement supprimée.",
                    "Le switch lit ensuite l’adresse MAC source et l’ajoute dans sa table d’adresses. Cela lui permet ultérieurement de connaitre directement le port de destination lorsqu’une trame est adressée vers cet hôte.",
                    "PARTIE 2",
                    "Le switch lit ensuite l’adresse MAC de destination dans le champ destination et recherche le port associé dans sa table d’adresses.",
                    "Si l’adresse n’est pas dans la table, la trame est envoyée à tous les hôtes du sous-réseau. L’hôte destinataire répond et son adresse est ajoutée à la table pour de futures transmissions.",
                    "Si l’adresse MAC de destination est une adresse Multicast, tous les hôtes abonnés à cette adresse reçoivent la trame.",
                    "Si l’adresse MAC de destination est ff:ff:ff:ff:ff:ff (adresse de broadcast), tous les hôtes reçoivent la trame, sauf l’émetteur."
                  ],
                  "images": [
                    "image57.png"
                  ]
                },
                {
                  "num": 117,
                  "title": "Modes de fonctionnement",
                  "text": [
                    "02 - Transfert de trame",
                    "Modes de fonctionnement",
                    "Un switch peut être configuré avec quatre modes différents.",
                    "PARTIE 2"
                  ],
                  "images": []
                },
                {
                  "num": 118,
                  "title": "Bilan",
                  "text": [
                    "02 - Transfert de trame",
                    "Bilan",
                    "Le transfert de trame est le rôle principal du switch.",
                    "Il s’appuie sur 2 éléments principaux :",
                    "Les métadonnées de la trame qui permettent de connaitre l’adresse MAC de destination et de vérifier l’intégrité de la trame.",
                    "L’intégrité n’est pas vérifiée en mode direct.",
                    "La table d’adresses qui indique le port physique du switch sur lequel l’hôte possédant l’adresse de destination est connecté.",
                    "En cas de diffusion multiple (Multicast), la trame est copiée vers tous les hôtes concernés.",
                    "En cas de diffusion globale (Broadcast), la trame est diffusée vers tous les hôtes sauf l’hôte source.",
                    "La section suivante formalise les notions de domaines de commutation.",
                    "PARTIE 2"
                  ],
                  "images": []
                }
              ]
            },
            {
              "id": "p2c2-s2",
              "title": "Domaines de commutation",
              "slides": [
                {
                  "num": 120,
                  "title": "Domaine de collision",
                  "text": [
                    "02 - Domaines de commutation",
                    "Domaine de collision",
                    "Un domaine de collision est défini par un ensemble d’interfaces NIC (Network Interface Card) à l’intérieur duquel une trame envoyée par une des interfaces peut entrer en collision avec une trame envoyée par une autre interface.",
                    "En pratique, cette situation se produit dans les situations suivantes :",
                    "Dans un LAN contenant au moins un concentrateur (hub).",
                    "Tous les hôtes rattachés au port du hub appartiennent au même domaine de collision.",
                    "Lorsque plusieurs hôtes sont connectés sans fils via un point d’accès (AP).",
                    "Tous les hôtes connectés au même réseau sans fil font partie du même domaine de collision.",
                    "PARTIE 2",
                    "Au contraire d’un hub ou d’un AP, un switch crée un canal virtuel pour chaque communication.",
                    "Il y a donc autant de domaines de collisions que d’hôtes – le problème n’existe plus."
                  ],
                  "images": []
                },
                {
                  "num": 121,
                  "title": "Gestion des collisions",
                  "text": [
                    "02 - Domaines de commutation",
                    "Gestion des collisions",
                    "PARTIE 2"
                  ],
                  "images": []
                },
                {
                  "num": 122,
                  "title": "Domaine de diffusion",
                  "text": [
                    "02 - Domaines de commutation",
                    "Domaine de diffusion",
                    "Un domaine de diffusion est défini par l’ensemble des hôtes qu’une diffusion générale (broadcast) peut atteindre.",
                    "En pratique, le domaine de diffusion définit l’ensemble des hôtes qui peuvent être joints directement par des trames au niveau de la couche liaison (couche 2 du modèle OSI) sans passer par un routeur.",
                    "Ces hôtes sont regroupés dans un même sous˗réseau.",
                    "Lorsque le destinataire n’est pas situé sur le sous˗réseau, le routeur décapsule la trame reçue et récupère l’IP de destination pour faire progresser le paquet vers sa destination.",
                    "Dans l’exemple ci-contre :",
                    "Les hôtes connectés au switch font tous partie du même domaine de diffusion.",
                    "Les équipements situés au-delà du routeur ne sont pas atteints par un broadcast.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image58.png"
                  ]
                },
                {
                  "num": 123,
                  "title": "Bilan",
                  "text": [
                    "02 - Domaines de commutation",
                    "Bilan",
                    "Deux domaines de commutation sont définis à l’intérieur d’un LAN :",
                    "Le domaine de collision définit l’ensemble des machines qui ne peuvent pas communiquer en même temps.",
                    "Il s’agit des hôtes connectés en filaire à un hub ou sans fil à un AP.",
                    "Le domaine de diffusion définit les machines qui peuvent être atteintes directement par une trame dans un même sous-réseau.",
                    "La dernière section de ce chapitre revient sur la manière dont un hôte est capable de récupérer l’adresse MAC de destination de la trame à partir de l’adresse IP fournie par la couche de niveau 3.",
                    "PARTIE 2"
                  ],
                  "images": []
                }
              ]
            }
          ],
          "videoIds": [
            "D_vARYQECss",
            "kugm8ChDhNI",
            "2kEjilW9xMY"
          ],
          "quizId": "q5"
        },
        {
          "id": "p2c3",
          "number": 3,
          "title": "L’adressage IP",
          "hours": 10,
          "sections": [
            {
              "id": "p2c3-s1",
              "title": "Adressage IPv4/IPv6",
              "slides": [
                {
                  "num": 128,
                  "title": "De l’adressage physique à l’adressage logique",
                  "text": [
                    "03 - Adressage IPv4/IPv6",
                    "De l’adressage physique à l’adressage logique",
                    "L’adressage physique identifie de manière unique n’importe quelle carte réseau via l’adresse MAC gravée physiquement.",
                    "Cependant, les adresses physiques posent 2 problèmes pratiques majeurs :",
                    "L’utilisation de cette adresse directement par une application nécessiterait sa mise-à-jour en cas de remplacement d’une machine ou de sa carte réseau ;",
                    "Les adresses MAC ne sont accessibles qu’à l’intérieur d’un réseau donné. Toute communication avec un autre réseau est impossible.",
                    "L’adressage IP résout ce problème en mettant en place une adresse logique, indépendante de l’adresse physique. Cette adresse va permettre d’identifier :",
                    "Le réseau sur lequel la machine est connectée ;",
                    "La machine sur le réseau concerné.",
                    "L’adresse IP est également indépendante de toute topologie de réseau ou de son support physique. Une adresse IP peut être associée à toute interface réseau, qu’elle soit Ethernet ou autre.",
                    "Les données transférées en utilisant l’adressage IP s’appellent des paquets, par opposition aux trames de l’adressage physique.",
                    "Deux versions du protocole IP sont aujourd’hui déployées : IPv4 et IPv6. La suite de cette section présente ces 2 versions.",
                    "PARTIE 2"
                  ],
                  "images": []
                },
                {
                  "num": 129,
                  "title": "Adressage IPv4",
                  "text": [
                    "03 - Adressage IPv4/IPv6",
                    "Adressage IPv4",
                    "La version 4 du protocole définit une adresse sur 32 bits, soit 4 octets.",
                    "Les 4 octets d’une adresse IPv4 sont écrits en notation décimale et sont séparés par un point.",
                    "Par exemple : 172.16.254.1",
                    "Une adresse IPv4 représente à la fois le réseau et l’hôte :",
                    "La première partie de l’adresse identifie le réseau. ;",
                    "Le reste des bits identifie la machine, appelée hôte.",
                    "Par exemple, l’adresse IPv4 172.16.254.1 représente l’hôte sur 12 bits et l’hôte avec les 20 derniers bits. La première et la dernière valeur de l’hôte représentent le réseau et l’adresse de broadcast :",
                    "Le réseau de cet hôte est noté 172.16.0.0 ;",
                    "L’adresse de broadcast de ce réseau est 172.31.255.255.",
                    "Pour représenter de manière non ambiguë le nombre de bits représentant le réseau, nous pouvons utiliser la notation /12",
                    "Notre exemple s’écrit ainsi, avec cette notation, 172.16.254.1/12",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image59.png"
                  ]
                },
                {
                  "num": 130,
                  "title": "Adresses IPv4 publiques et privées",
                  "text": [
                    "03 - Adressage IPv4/IPv6",
                    "Adresses IPv4 publiques et privées",
                    "Une adresse IP est attribuée à chaque hôte devant être connecté à un réseau.",
                    "Si cet hôte doit être accessible depuis internet, l’adresse IP doit être publique.",
                    "Une adresse IP publique est unique au monde ;",
                    "L’affectation de ces adresses est de la responsabilité de l’IANA ( Internet Assigned Numbers Authority) qui a délégué cette autorité à des opérateurs régionaux ;",
                    "De manière pratique, en tant qu’administrateur, les adresses IP sont louées auprès de sociétés spécialisées.",
                    "3 plages d’adresses sont réservées aux réseaux privés. La plage à utiliser dépend du nombre d’adresses nécessaires pour l’ensemble des hôtes à administrer.",
                    "PARTIE 2"
                  ],
                  "images": []
                },
                {
                  "num": 131,
                  "title": "En-tête de paquet IPv4",
                  "text": [
                    "03 - Adressage IPv4/IPv6",
                    "En-tête de paquet IPv4",
                    "Lorsque 2 machines communiquent, un ou plusieurs paquets sont transmis. Un paquet contient un en-tête et des données :",
                    "L’en-tête contient 14 champs qui permettent de gérer l’acheminement du paquet à travers le réseau.",
                    "La taille de l’en-tête est variable en raison du champ « Options » qui peut être vide ou partiellement utilisé.",
                    "Les données contenues dans le paquet dépendENT de la valeur du champ protocole.",
                    "Un packet peut contenir jusqu’à 65 ko de données.",
                    "Nous reviendrons en détail sur le routage des paquets dans la partie 3.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image60.png"
                  ]
                },
                {
                  "num": 132,
                  "title": "D’iPv4 à IPv6",
                  "text": [
                    "03 - Adressage IPv4/IPv6",
                    "D’iPv4 à IPv6",
                    "Ipv4 définit ses adresses sur 32bits. Même en optimisant au maximum les allocations d’adresses publiques, il ne sera pas possible d’intégrer plus de 4 milliards d’hôtes sur le réseau.",
                    "IpV6 a été publié en 1998 via la RFC 2460 avec les objectifs suivants :",
                    "Un espace d’adressage agrandi. Pour cela, une adresse IPv6 passe de 32 à 128 bits, soit un nombre d’adresses potentiellement infini ;",
                    "Un en-tête simplifié, afin d’accélérer le traitement de chaque paquet et de réduire la bande passante utilisée ;",
                    "Une gestion intégrée de la qualité de service, permettant de gérer de manière particulière les paquets prioritaires ;",
                    "Des extensions pour l’authentification, l’intégrité des données et la confidentialité.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image61.png"
                  ]
                },
                {
                  "num": 133,
                  "title": "Adressage IPv6",
                  "text": [
                    "03 - Adressage IPv4/IPv6",
                    "Adressage IPv6",
                    "La version 6 du protocole définit une adresse sur 128 bits, soit 16 octets. On peut considérer que de manière pratique le nombre d’adresses disponibles est ilimité.",
                    "Une adresse IPv6 est écrite en notation hexadécimale. Chaque élément de l’adresse représente 2 octets et est séparé par un double point :",
                    "La figure ci-contre illustre une adresse IPv6.",
                    "Une adresse IPv6 est composée de 3 parties :",
                    "Les 48 premiers bits identifient le réseau sur internet ;",
                    "Les 16 bits suivants identifient les sous-réseaux locaux ;",
                    "Les sous-réseaux sont introduits dans la section suivante",
                    "Les 64 derniers bits identifient l’hôte.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image62.png"
                  ]
                },
                {
                  "num": 134,
                  "title": "Types d’adresses",
                  "text": [
                    "03 - Adressage IPv4/IPv6",
                    "Types d’adresses",
                    "Les types d’adresses IPv6 sont formalisés dans le document de spécification RFC 4291.",
                    "https://datatracker.ietf.org/doc/html/rfc4291",
                    "Les types d’adresses définies sont :",
                    "L’adresse de Loopback qui identifie l’hôte même ;",
                    "Les adresses Link-local, permettant la communication sur réseau lien local (non routable à l’extérieur) ;",
                    "Les adresses Unicast, qui identifient une interface de manière unique routable sur internet ;",
                    "Les adresses Anycast, qui identifient plusieurs interfaces. Lors d’une transmission, l’interface la plus proche est utilisée ;",
                    "Les adresses Multicast. Chaque interface concernée reçoit la transmission qui lui est adressée.",
                    "PARTIE 2"
                  ],
                  "images": []
                },
                {
                  "num": 135,
                  "title": "Bilan",
                  "text": [
                    "03 - Adressage IPv4/IPv6",
                    "Bilan",
                    "Les terminaux et les équipements de connexion sont équipés d’une ou plusieurs interfaces (ou carte réseau), identifiées par :",
                    "Une adresse physique ;",
                    "Une adresse IPv4 ou IPv6, ou les deux.",
                    "Les données envoyées par les applications sont découpées en paquets.",
                    "Chaque paquet contient un en-tête avec toutes les informations nécessaires à la transmission du paquet de la source à la destination.",
                    "IPv6 dispose d’un en-tête simplifié et de protocoles de routage plus performants.",
                    "Maintenant que nous avons vu comment sont définies les adresses et la manière dont les paquets sont transmis, nous allons voir comment optimiser le trafic avec la segmentation et la définition de sous-réseaux.",
                    "PARTIE 2"
                  ],
                  "images": []
                }
              ]
            },
            {
              "id": "p2c3-s2",
              "title": "Segmentation en sous-réseau",
              "slides": [
                {
                  "num": 137,
                  "title": "Classes de réseaux",
                  "text": [
                    "03 - Segmentation en sous-réseau",
                    "Classes de réseaux",
                    "Jusque dans les années 1990, les adresses IPv4 étaient réparties en 5 classes :",
                    "La classe A définissait le réseau sur 1 octet et l’hôte sur 3 octets. Chaque réseau de classe A pouvait ainsi adresser un peu plus de 16 millions d’hôtes ;",
                    "La classe B définissait le réseau et l’hôte sur 2 octets. Chaque réseau de classe B pouvait ainsi adresser un peu plus de 65 000 hôtes ;",
                    "La classe C définissait le réseau sur 3 octets et l’hôte sur 1 octet. Chaque réseau de classe C pouvait ainsi adresser 254 terminaux (la valeur 0 identifiant le réseau et 255 l’adresse de broadcast) ;",
                    "La classe D permettait de mettre en œuvre le multicast ;",
                    "La classe E a été conservée à titre expérimental.",
                    "En 1984 est apparue la notion de masque de sous-réseau, permettant de subdiviser un réseau en plusieurs sous-réseaux.",
                    "La disparition de la notion de classes dans les années 1990 a conduit à la généralisation des masques, que nous allons étudier maintenant;",
                    "Class A",
                    "Host (24bit)",
                    "Class B",
                    "Class C",
                    "Class D",
                    "Class E",
                    "128.1.0.0~191.254.255.255",
                    "192.0.1.0~223.255.254.255",
                    "224.0.0.0~239.255.255.255",
                    "240.0.0.0~255.255.255.254",
                    "1.0.0.0~126.255.255.255",
                    "0 Network(8bit)",
                    "Host (24bit)",
                    "10 Network (16bit)",
                    "Host (16bit)",
                    "110 Network (24bit)",
                    "Host (8bit)",
                    "1110 Multicast",
                    "1111 Experimental",
                    "PARTIE 2"
                  ],
                  "images": []
                },
                {
                  "num": 138,
                  "title": "Sous-réseaux et masques",
                  "text": [
                    "03 - Segmentation en sous-réseau",
                    "Sous-réseaux et masques",
                    "Un sous-réseau est le résultat de la division d’un réseau de taille plus importante. Pour chaque interface du réseau, on associe un masque à l’adresse IP pour séparer la partie réseau de la partie hôte.",
                    "Un masque de sous-réseau reprend le formalisme d’une adresse IP",
                    "4 octets écrits dans le système décimal et séparés par un ;",
                    "Les bits à 1 identifient la partie réseau.",
                    "Par exemple :",
                    "Le masque de sous réseau 255.248.0.0 correspond à la représentation binaire 11111111.1111000.00000000.00000000, soit 13 bits de valeur 1.",
                    "L’adresse IP associée représente ainsi la partie réseau sur 13 bits et la partie hôte sur les 19 bits restants.",
                    "On peut également utiliser spécifiquement la notation CIDR (Classless Inter-Domain Routing). Cette notation ajouter un / et le nombre de bits pour indiquer le nombre de bits de la partie réseau.",
                    "Par exemple, on écrira 25.7.102.78/13",
                    "PARTIE 2",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image63.png"
                  ]
                },
                {
                  "num": 139,
                  "title": "Segmentation du réseau local",
                  "text": [
                    "03 - Segmentation en sous-réseau",
                    "Segmentation du réseau local",
                    "Un réseau local moderne typique utilise une des plages d’adresses privées définies dans le protocole IPv4",
                    "10.0.0.0 – 10.255.255.255",
                    "Chaque hôte a le premier octet de valeur 10.",
                    "Le CIDR des adresses du réseau est /8.",
                    "172.16.0.0 – 172.31.255.255",
                    "Chaque hôte a le premier octet de valeur 172 et le second entre 16 et 31.",
                    "Le CIDR des adresses du réseau est /12.",
                    "192.168.0.0 - 192.168.255.255",
                    "Chaque hôte a le premier octet de valeur 192 et le second de 168.",
                    "Le CIDR des adresses du réseau est /16.",
                    "Ce réseau est généralement connecté à internet par un routeur qui contient 2 interfaces réseaux :",
                    "Une interface possède une adresse IP privée du réseau interne et communique avec les hôtes du réseau ;",
                    "L’autre interface définit une adresse IP publique lui permettant d’être atteint depuis internet.",
                    "PARTIE 2"
                  ],
                  "images": []
                },
                {
                  "num": 140,
                  "title": "Segmentation du réseau local",
                  "text": [
                    "03 - Segmentation en sous-réseau",
                    "Segmentation du réseau local",
                    "Une fois la plage d’adresse définie pour l’ensemble du réseau local, on divise généralement le réseau en sous-réseaux. Cela permet :",
                    "De limiter la portée des broadcast, qui utilisent énormément de ressources au niveau des commutateurs ou provoquent des tempêtes si le réseau utilise des concentrateurs ;",
                    "De faciliter l’administration en créant des plages d’adresses en fonction de critères géographiques ou d’usage.",
                    "Par exemple, chaque laboratoire informatique d’une école pourra faire l’objet d’un sous-réseau, permettant d’identifier facilement quels postes sont situés dans quelle salle. On parle de segmentation géographique.",
                    "Dans l’exemple ci-contre, les serveurs d’une grande entreprise sont séparés en 4 sous-réseau pour fournir à chaque service ses propres serveurs. On parle alors de segmentation fonctionnelle.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image64.png"
                  ]
                },
                {
                  "num": 141,
                  "title": "Segmentation du réseau local",
                  "text": [
                    "03 - Segmentation en sous-réseau",
                    "Segmentation du réseau local",
                    "En pratique, la segmentation des réseaux peut s’effectuer en empruntant un ou plusieurs bits à la partie de l’adresse identifiant l’hôte.",
                    "Dans notre exemple de séparation fonctionnelle d’une ferme de serveurs, le réseau initial utilise un CIDR de /24",
                    "La partie réseau est sur 24 bits.",
                    "Le réseau peut contenir 254 hôtes (256 – l’adresse du réseau et l’adresse de broadcast).",
                    "En empruntant 2 bits à la partie hôte, on obtient un CIDR de /26",
                    "Chaque sous-réseau peut ainsi contenir 62 hôtes ;",
                    "La première adresse de chaque sous-réseau identifie le sous-réseau lui-même (les bits de la partie hôte restantes sont à 0) ;",
                    "La dernière adresse de chaque sous-réseau est l’adresse de broadcast du sous-réseau (les bits de la partie hôte restantes sont à 1).",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image63.png",
                    "image65.png"
                  ]
                },
                {
                  "num": 142,
                  "title": "Segmentation en IPv6",
                  "text": [
                    "03 - Segmentation en sous-réseau",
                    "Segmentation en IPv6",
                    "Comme nous l’avons vu dans la section précédente, une adresse IPv6 est composée de 3 parties",
                    "Les 48 premiers bits identifient le réseau sur internet ;",
                    "Les 16 bits suivants identifient les sous-réseaux locaux ;",
                    "Les 64 derniers bits identifient l’hôte.",
                    "La segmentation en sous-réseaux se fait donc tout simplement avec",
                    "Une identification du réseau commune sur les 48 premiers bits.",
                    "Une valeur différente sur les 16 bits suivants.",
                    "Il est ainsi possible de définir plus de 65000 sous-réseaux, ce qui couvre la plupart des besoins.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image62.png"
                  ]
                },
                {
                  "num": 143,
                  "title": "Bilan",
                  "text": [
                    "03 - Segmentation en sous-réseau",
                    "Bilan",
                    "La partie réseau d’une adresse IP est définie par les premiers bits d’une adresse IPv4. Le nombre de bits peut être fourni :",
                    "Par un masque de sous-réseau ;",
                    "Par la notation CIDR .",
                    "Un sous-réseau est créé en empruntant un ou plusieurs bits à la partie hôte de l’adresse.",
                    "En IPv6, les bits 41 à 63 de l’adresse sont réservés dès le départ à l’identification des sous-réseaux.",
                    "Les masques de sous-réseaux permettent ainsi de segmenter un réseau pour des raisons de performance, géographiques ou fonctionnelles. Ils ont toutefois l’inconvénient de générer des sous-réseaux de taille fixe.",
                    "La dernière section de ce chapitre présente VLSM, une manière de définir des sous-réseaux de tailles différentes.",
                    "PARTIE 2"
                  ],
                  "images": []
                }
              ]
            },
            {
              "id": "p2c3-s3",
              "title": "VLSM",
              "slides": [
                {
                  "num": 145,
                  "title": "Enjeux des sous-réseaux de taille variable",
                  "text": [
                    "03 - VLSM",
                    "Enjeux des sous-réseaux de taille variable",
                    "La segmentation en sous-réseaux par la méthode des masques de sous-réseaux fonctionne par emprunt de bits de la partie hôte.",
                    "De part la nature binaire des adresses IP, chaque bit emprunté provoque une division par deux. On obtient ainsi",
                    "2 sous-réseaux en empruntant 1 bit ;",
                    "22 soit 4 sous-réseaux en empruntant 2 bits ;",
                    "23 soit 8 sous-réseaux en empruntant 4 bits ;",
                    "Et ainsi de suite.",
                    "Si les sous-réseaux doivent adresser un nombre très différent d’hôtes, il y aura soit un problème de gâchis d’adresses non utilisées, soit un problème pour adresser les hôtes trop nombreux dans un même sous-réseau.",
                    "VLSM offre une solution de sous-réseaux à taille variable.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image66.png"
                  ]
                },
                {
                  "num": 146,
                  "title": "Exemple de découpage VLSM",
                  "text": [
                    "03 - VLSM",
                    "Exemple de découpage VLSM",
                    "VLSM génère des sous-réseaux variables en fonction du nombre d’hôtes à héberger.",
                    "Chaque sous-réseau doit avoir une adresse qui serait possible avec un masque de sous-réseau traditionnel, en respectant le découpage binaire.",
                    "Prenons le cas d’un réseau à segmenter en fonction des services d’une société de communication :",
                    "Direction : 9 machines, soit 4 bits nécessaires pour identifier chaque hôte. Le CIDR du sous-réseau est donc de /28 ;",
                    "Comptabilité : 5 machines, soit 3 bits nécessaires. Le CIDR du sous-réseau est donc de /29 ;",
                    "Commerciaux : 35 machines, soit 6 bits nécessaires. Le CIDR du sous-réseau est donc de /26 ;",
                    "Support : 10 machines, soit 4 bits nécessaires. Le CIDR du sous-réseau est donc de /28.",
                    "Le sous-réseau le plus grand ayant un CIDR de /26, on peut partir d’un réseau de base 192.168.1.0/25.",
                    "Le réseau « Commerciaux » peut se voir affecter le sous-réseau 192.168.1.64/26, qui est un des 2 sous-réseaux valides.",
                    "Le reste de l’adressage peut être réparti entre les autres sous-réseaux, par exemple",
                    "192.168.1.32/28 pour la Direction ;",
                    "192.168.1.48/28 pour le support ;",
                    "192.168.1.0/29 pour la Comptabilité ;",
                    "Des outils en ligne existent pour effectuer ou vérifier les calculs. Par exemple : http://vlsmcalc.net/",
                    "PARTIE 2"
                  ],
                  "images": []
                }
              ]
            }
          ],
          "videoIds": [
            "z4Oy_-NJpvQ",
            "Rbhd2_BLqMA",
            "wO4TvicVz1A",
            "AEMo3SSj1uU",
            "PpMqGag9UTI",
            "gwWwJqhLnls",
            "EGxmwvzIVZ0",
            "n3XbQjTQvPo",
            "-P3SKwBSGCc",
            "cUKrN03SYcU",
            "jLQSmstVFl0",
            "XuWPmGw52q0",
            "guYOztgFga4",
            "EkeY-yAirTI",
            "GWlScfrcO6I",
            "19pkGaOuf-A",
            "L0iRc38JSe0",
            "Gac5nJ5AWwA",
            "e2cCu45o8x0",
            "J09HzRTQ__o",
            "SlbBvbOO8So",
            "yh-fqkXpWyM",
            "U5V38XS-K6s",
            "1SprrDVjFH0",
            "eHe-SdIneh0"
          ],
          "quizId": "q6"
        },
        {
          "id": "p2c4",
          "number": 4,
          "title": "Protocoles et services réseau",
          "hours": 10,
          "sections": [
            {
              "id": "p2c4-s1",
              "title": "Protocoles et services réseau",
              "slides": [
                {
                  "num": 151,
                  "title": "Accès aux applications",
                  "text": [
                    "04 - Protocoles et services réseau",
                    "Accès aux applications",
                    "L’organisation en couches de TCP/IP permet l’utilisation des services d’une couche sans avoir à se préoccuper de son fonctionnement.",
                    "Du point de vue d’un développeur d’application, la mise en place de fonctionnalités réseau nécessite simplement de faire appel aux services en respectant les protocoles définis par la couche application de TCP/IP.",
                    "La machine qui offre un service est appelé serveur. La machine qui utilise le service est le client. Pour accéder à un service, le client fournit 3 informations qui sont exploitées par la couche transport :",
                    "L’adresse IP du serveur",
                    "Le protocole de transport (TCP ou UDP)",
                    "Le port de connexion",
                    "En effet, un seul serveur pouvant fournir plusieurs services, le port permet d’identifier celui qui est demandé.",
                    "Certains services sont fournis par un port bien défini. On parle alors de ports réservés (Well Known Port Number). Leur numéro est attribué par l’IANA (Internet Assigned Numbers Authority), de 0 à 1023.",
                    "Les ports non réservés au-dessus de 1024 peuvent être utilisés librement par les développeurs de logiciels pour fournir leur propre service.",
                    "Nous allons approfondir ce concept en étudiant quelques services bien connus :",
                    "DNS, DHCP, FTP ;",
                    "ainsi que les protocoles de messagerie SMTP, POP et IMAP.",
                    "PARTIE 2"
                  ],
                  "images": []
                },
                {
                  "num": 152,
                  "title": "HTTP : HyperText Transfer Protocol",
                  "text": [
                    "04 - Protocoles et services réseau",
                    "HTTP : HyperText Transfer Protocol",
                    "Lors de la présentation des couches du modèle OSI, nous avons défini le Web comme application phare de la couche application.",
                    "Pour accéder à une page web, 2 étapes sont nécessaires :",
                    "Établir une connexion sur l’adresse IP du serveur web, avec le protocole TCP, sur le port 80 ;",
                    "Une fois la connexion établie, envoyer une requête respectant le format défini par le protocole HTTP.",
                    "L’illustration à droite montre la connexion, la requête envoyée et la réponse reçue.",
                    "En pratique, des navigateurs web graphiques ont été développés, comme Google Chrome ou Mozilla Firefox.",
                    "Ces logiciels fournissent une interface intuitive exploitant l’application (au sens du modèle TCP/IP) HTTP.",
                    "Dans la vraie vie comme dans cet exemple, les utilisateurs ne saisissent pas une adresse IP mais un nom de domaine explicite facile à mémoriser.",
                    "Une autre application se charge de récupérer l’adresse IP nécessaire à la connexion : le DNS, que nous allons étudier.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image67.png"
                  ]
                },
                {
                  "num": 153,
                  "title": "DNS : Domain Name System",
                  "text": [
                    "04 - Protocoles et services réseau",
                    "DNS : Domain Name System",
                    "DNS est un service de résolution de nom permettant d’obtenir une adresse IP à partir d’un nom de domaine, appelé aussi FQDN (Fully Qualified Domain Name).",
                    "L’IANA a affecté le port 53 au protocole DNS.",
                    "Chaque hôte sur le réseau dispose d’une liste initiale de serveurs DNS racine qui délèguent récursivement la résolution de l’adresse à des serveurs plus spécifiques dits récursifs.",
                    "Les serveurs récursifs font également office de cache, c’est-à-dire qu’ils gardent en mémoire les réponses déjà apportées pour économiser des requêtes ultérieurement.",
                    "Il existe différents types d’enregistrements. Les plus courants sont :",
                    "A, qui retourne une adresse IPv4 à partir d’un nom de domaine.",
                    "AAAA, qui retourne une adresse IPv6.",
                    "MX, qui fournit les serveurs de mail d’un domaine.",
                    "NS, qui définit les serveurs DNS du domaine.",
                    "CNAME, qui permet de créer un alias de nom de domaine.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image68.png"
                  ]
                },
                {
                  "num": 154,
                  "title": "DHCP : Dynamic Host Configuration Protocol",
                  "text": [
                    "04 - Protocoles et services réseau",
                    "DHCP : Dynamic Host Configuration Protocol",
                    "DHCP est un protocole fourni par le port 67 des serveurs qui le proposent.",
                    "Il permet d’affecter dynamiquement une adresse IP et un masque de sous-réseau à une machine nouvellement connectée sur le réseau.",
                    "Ce protocole est particulièrement utile en mobilité notamment pour connecter facilement un smartphone sur un réseau WIFI ou une nouvelle imprimante sur un LAN Ethernet.",
                    "Il n’est ainsi plus nécessaire de configurer manuellement une adresse statique et le masque associé.",
                    "Concrètement, une machine n’ayant pas d’adresse IP attribuée va diffuser en broadcast une demande sur le port 67 de toutes les machines du réseau qu’elle essaie de rejoindre.",
                    "Si un serveur offrant le service DHCP est actif, il répond par une adresse IP disponible.",
                    "Le client accepte la première offre qui lui parvient.",
                    "Une box internet active généralement ce service par défaut pour permettre de brancher des équipements sur les ports RJ45 ou de les connecter en WIFI.",
                    "En entreprise, des serveurs DHCP dédiés peuvent être configurés pour une sécurité renforcée.",
                    "Par exemple, en n’acceptant que les machines ayant une adresse MAC connue.",
                    "PARTIE 2"
                  ],
                  "images": []
                },
                {
                  "num": 155,
                  "title": "FTP : File Transfer Protocol",
                  "text": [
                    "04 - Protocoles et services réseau",
                    "FTP : File Transfer Protocol",
                    "FTP est le protocole historiquement utilisé pour le transfert de fichiers volumineux.",
                    "L’IANA a réservé les ports 20 et 21 pour ce service.",
                    "Le client effectue une connexion via TCP dite de contrôle sur le port 21 pour transmettre ses commandes.",
                    "Il peut s’agir de demander la liste des fichiers ou bien de supprimer, renommer ou télécharger un fichier donné.",
                    "Historiquement, le serveur réalise alors une connexion vers le client pour envoyer les données : c’est le mode actif (première illustration).",
                    "Le mode actif nécessite ainsi que le client possède une adresse IP publique, ce qui est de plus en plus rarement le cas.",
                    "Les clients ne permettant pas une connexion depuis l’extérieur peuvent utiliser le mode passif.",
                    "Dans ce mode, le serveur communique le port sur lequel le client peut établir la connexion de données.",
                    "L’augmentation des vitesses de connexion a réduit l’utilisation de FTP au profit d’HTTP pour des fichiers de plus en plus volumineux. Il est désormais nécessaire d’installer un client FTP spécifique, la plupart des navigateurs ayant retiré le support de FTP précédemment intégré.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image69.png"
                  ]
                },
                {
                  "num": 156,
                  "title": "Protocoles de messagerie",
                  "text": [
                    "04 - Protocoles et services réseau",
                    "Protocoles de messagerie",
                    "La messagerie électronique s’appuie sur 3 protocoles principaux :",
                    "SMTP (Simple Mail Transfer Protocol) gère l’envoi de mails. Son port réservé est le 25 pour un envoi non chiffré.",
                    "Les problèmes liés aux courriers indésirables a conduit la plupart des fournisseurs d’accès à bloquer SMTP sur la connexion des utilisateurs non professionnels. Il faut utiliser les serveurs mis en place par le fournisseur.",
                    "Les messages sont transférés vers le serveur mail du destinataire pour y être récupérés.",
                    "POP (Post Office Protocol) est un protocole simple pour la récupération des mails. Son port est le 110.",
                    "Par défaut, POP récupère les mails et les efface du serveur.",
                    "Cela pose problème lorsque plusieurs clients sont utilisés en parallèle (un PC et un smartphone, par exemple).",
                    "IMAP (Internet Message Access Protocol) résout les problèmes de POP en se synchronisant avec les serveurs de messagerie.",
                    "Il est ainsi possible de renommer ou supprimer des messages et de retrouver les modifications sur toutes ses machines connectées à son compte de messagerie.",
                    "Chacun de ces protocoles offre une version sécurisée avec chiffrement.",
                    "Pour SMTP, le port 587 est réservé à l’envoi d’un mail avec chiffrement.",
                    "Pour POP, la technologie disponible sur le port 995 est désormais obsolète et son usage est déconseillé.",
                    "Le port 993 remplit la fonction d’accès sécurisé aux mails avec une technologie moderne en IMAP.",
                    "PARTIE 2"
                  ],
                  "images": []
                },
                {
                  "num": 157,
                  "title": "Protocole ARP",
                  "text": [
                    "04 - Protocoles et services réseau",
                    "Protocole ARP",
                    "Lorsqu’un logiciel installé sur un hôte fait appel à un protocole de la couche application, une adresse IP, un port de connexion et un protocole de transport sont fournis à la couche transport.",
                    "Ces éléments sont encapsulés – par la couche transport pour le port, par la couche internet pour l’IP.",
                    "Au niveau de la couche liaison, l’hôte a besoin de l’adresse physique MAC associée à l’adresse logique IP du destinataire.",
                    "Le protocole ARP (Adresss Résolution Protocol) permet d’obtenir cette adresse.",
                    "Si la résolution a déjà été effectuée précédemment, le cache ARP est utilisé pour économiser une requête.",
                    "L’adresse IP utilisée pour la requête est :",
                    "l’adresse de la destination si celle-ci se situe dans le même sous-réseau,",
                    "l’adresse du routeur configuré comme passerelle sinon.",
                    "L’adresse MAC de destination est ensuite encapsulée dans le champ destination de la trame avant d’être transmise sur le réseau.",
                    "Voyons maintenant le détail du fonctionnement d’ARP.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image56.png"
                  ]
                },
                {
                  "num": 158,
                  "title": "Protocole ARP",
                  "text": [
                    "04 - Protocoles et services réseau",
                    "Protocole ARP",
                    "Une requête ARP est un broadcast réalisé au niveau de la couche 2 du modèle OSI, sous forme de trame de diffusion.",
                    "Tous les hôtes du domaine de diffusion vont donc recevoir la requête.",
                    "L’hôte qui possède l’adresse IP demandée répond via une réponse ARP contenant son adresse MAC.",
                    "L’émetteur de la requête inscrit alors cette réponse dans son cache ARP puis transmet la trame vers l’hôte destinataire.",
                    "Ce protocole est applicable pour IPv4.",
                    "Avec IPv6, le protocole utilisé est NDP (Network Discovery Protocol) qui opère en couche 3 et non en couche 2.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image70.gif"
                  ]
                },
                {
                  "num": 159,
                  "title": "Protocole ICMP",
                  "text": [
                    "04 - Protocoles et services réseau",
                    "Protocole ICMP",
                    "Protocole ICMP",
                    "Internet Control Message Protocol (ICMP) est un protocole de support de la suite de protocoles Internet",
                    "Il est utilisé par les périphériques réseau",
                    "y compris les routeurs",
                    "les messages d'erreur d'envoi et les informations opérationnelles indiquant",
                    "ICMP diffère des protocoles de transport tels que TCP et UDP en ce qu'il n'est généralement pas utilisé pour échanger des données entre les systèmes",
                    "ICMP fait partie de la suite de protocoles Internet telle que définie dans la RFC 792",
                    "Les messages ICMP sont généralement utilisés à des fins de diagnostic ou de contrôle ou générés en réponse à des erreurs dans IP",
                    "Structure du datagramme ICMP",
                    "Type :Type ICMP, voir Messages de contrôle.",
                    "Code : sous-type ICMP, voir Messages de contrôle",
                    "Somme de contrôle : Erreur lors de la vérification des données, calculée à partir de l'en-tête et des données ICMP, avec la valeur 0 substituée à ce champ. La somme de contrôle Internet est utilisée, spécifiée dans la RFC 1071",
                    "variables",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image71.jpeg"
                  ]
                },
                {
                  "num": 160,
                  "title": "Application ICMP",
                  "text": [
                    "04 - Protocoles et services réseau",
                    "Application ICMP",
                    "PING",
                    "Ping est un programme Internet de base qui permet à un utilisateur de vérifier qu'une adresse IP particulière existe et peut accepter des requêtes.",
                    "Ping est utilisé à des fins de diagnostic pour s'assurer qu'un ordinateur hôte que l'utilisateur tente d'atteindre fonctionne réellement.",
                    "Ping fonctionne en envoyant une requête d'écho ICMP (Internet Control Message Protocol) à une interface spécifiée sur le réseau et en attendant une réponse.",
                    "Ping peut être utilisé pour le dépannage afin de tester la connectivité et de déterminer le temps de réponse.",
                    "Vérifier l'ip ou le domaine",
                    "Ping 192.168.1.1",
                    "Ping www.google.com",
                    "Traceroute",
                    "traceroute (ou tracert sous Windows) est un programme utilitaire qui permet de suivre les chemins qu'un paquet de données (paquet IP) va prendre pour aller de la machine locale à une autre machine connectée au réseau IP.",
                    "Le principe de fonctionnement de Traceroute consiste à envoyer des paquets UDP (certaines versions peuvent aussi utiliser TCP ou bien ICMP ECHO Request) avec un paramètre Time-To-Live (TTL) de plus en plus grand (en commençant à 1).",
                    "Chaque routeur qui reçoit un paquet IP en décrémente le TTL avant de le transmettre. Lorsque le TTL atteint 0, le routeur émet un paquet ICMP d'erreur Time to live exceeded vers la source. Traceroute découvre ainsi les routeurs de proche en proche.",
                    "Ligne de commande Windows tracert : tracert www.google.com",
                    "Unix Traceroute : Traceroute www.google.com",
                    "PARTIE 2"
                  ],
                  "images": []
                },
                {
                  "num": 161,
                  "title": "Telnet : le protocole original",
                  "text": [
                    "04 - Protocoles et services réseau",
                    "Telnet : le protocole original",
                    "Telnet est un protocole de la couche application de TCP/IP permettant de se connecter à distance sur un serveur ou un poste de travail.",
                    "Le protocole a été normalisé à partir de 1969 par l'IETF via les RFC 15, 854 et 855.",
                    "Son principal usage est l’administration distante des serveurs et équipements réseaux.",
                    "Les configurations des switch Cisco que nous avons étudiées dans la partie précédente peuvent notamment s’effectuer à distance grâce à ce protocole.",
                    "Une connexion Telnet s’effectue en TCP sur le port 23.",
                    "Une fois la connexion établie, un terminal virtuel est mis à disposition, permettant d’interagir avec la machine distante.",
                    "Les commandes et les retours de la machine distante se font en mode texte .",
                    "Le principal défaut de Telnet est que les communications sont transmises en clair sur le réseau.",
                    "Ce manque de sécurité a conduit au développement d’un protocole équivalent fonctionnellement mais sécurisé, SSH.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image72.png"
                  ]
                },
                {
                  "num": 162,
                  "title": "SSH : le protocole sécurisé",
                  "text": [
                    "04 - Protocoles et services réseau",
                    "SSH : le protocole sécurisé",
                    "SSH est comme Telnet un protocole de communication sécurisée appartenant à la couche application de TCP/IP.",
                    "Le protocole a été normalisé en 2006 par l'IETF via la RFC 4251 sous l’intitulé The Secure Shell (SSH) Protocol Architecture.",
                    "La RFC définit comme objectif la connexion sécurisée à distance et autres services sécurisés à travers un réseau non sécurisé.",
                    "Ses usages principaux sont :",
                    "Le remplacement de Telnet pour l’administration distante des serveurs et équipements réseaux au travers de réseaux publics, comme internet.",
                    "L’automatisation des process devops et Infrastructure as code via des connexions machine-to-machine utilisant une authentification par clés en lieu et place des mots de passe.",
                    "Une connexion SSH s’effectue en TCP sur le port 22.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image73.png"
                  ]
                },
                {
                  "num": 163,
                  "title": "Clients et serveurs Telnet et SSH",
                  "text": [
                    "04 - Protocoles et services réseau",
                    "Clients et serveurs Telnet et SSH",
                    "Pour établir une connexion avec Telnet ou SSH, il faut :",
                    "Que le service soit installé et actif sur le serveur:",
                    "Sur le port 23 pour Telnet.",
                    "Sur le port 22 pour SSH.",
                    "Qu’un logiciel compatible soit installé sur la machine servant établir la connexion (le client).",
                    "Les systèmes UNIX, Mac et Linux intègrent nativement les clients dans leur application d’émulation de terminal (l’équivalent de la ligne de commande sous Windows).",
                    "Sous Windows, il est nécessaire d’installer le logiciel client pour y avoir accès en ligne de commande",
                    "Certains utilisateurs sont plus à l’aise avec une interface graphique pour paramétrer la connexion. Le logiciel libre Putty, illustré ci-contre, est disponible gratuitement pour Windows, Linux et Mac.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image74.gif"
                  ]
                },
                {
                  "num": 164,
                  "title": "Bilan",
                  "text": [
                    "04 - Protocoles et services réseau",
                    "Bilan",
                    "La couche application du modèle TCP/IP fournit un ensemble de services que les développeurs de logiciels peuvent utiliser comme des briques logicielles pour fournir des fonctionnalités réseau.",
                    "DNS permet la récupération de l’IP associée à un nom de domaine, plus facile à utiliser et mémoriser pour un utilisateur.",
                    "DHCP permet d’affecter une IP à une machine nouvellement connectée sur un réseau.",
                    "FTP permet de télécharger des fichiers volumineux.",
                    "SMTP, POP et IMAP permettent l’envoi, la récupération et l’accès aux mails.",
                    "PARTIE 2"
                  ],
                  "images": [
                    "image75.png"
                  ]
                }
              ]
            }
          ],
          "videoIds": [
            "eHe-SdIneh0",
            "YXmtsCUtN-w",
            "rmkhKYvkDmw",
            "odDx3e6rkwg",
            "XHNwgmmqWjo",
            "s7sP6O2EvCo"
          ],
          "quizId": "q7"
        }
      ]
    },
    {
      "id": "p3",
      "number": 3,
      "title": "Application des bases de la commutation",
      "hours": 25,
      "description": "Switchs, conception et dépannage d’un LAN, mise en œuvre des VLAN.",
      "chapters": [
        {
          "id": "p3c1",
          "number": 1,
          "title": "Définir la commutation",
          "hours": 5,
          "sections": [
            {
              "id": "p3c1-s1",
              "title": "Les différents types de switch",
              "slides": [
                {
                  "num": 170,
                  "title": "Fonctions d’un switch",
                  "text": [
                    "01 - Les différents types de switch",
                    "Fonctions d’un switch",
                    "Le switch (ou commutateur) est l’équipement central permettant de connecter les équipements d’un sous-réseau.",
                    "La figure ci-contre illustre une architecture SOHO typique :",
                    "Un routeur est connecté d’un côté au modem fournissant l’accès à internet et de l’autre à un switch permettant la connexion des équipements.",
                    "Ces 3 fonctionnalités sont souvent regroupées dans un seul matériel, dans les box internet des fournisseurs d’accès.",
                    "La partie basse du schéma représente le sous-réseau LAN d’adresse 192.168.1.0/16",
                    "Les équipements connectés au switch possèdent tous une adresse dans la plage d’adresse du sous-réseau.",
                    "Un switch assure 2 fonctions dans un sous-réseau :",
                    "Envoi des trames à destination d’un ou plusieurs hôtes du sous-réseau en utilisant le port physique auquel l’hôte ou les hôtes sont connectés.",
                    "Envoi des trames à destination d’un autre réseau au routeur, appelé passerelle dans ce contexte.",
                    "PARTIE 3"
                  ],
                  "images": [
                    "image76.png"
                  ]
                },
                {
                  "num": 171,
                  "title": "L’ancêtre du switch : le hub",
                  "text": [
                    "01 - Les différents types de switch",
                    "L’ancêtre du switch : le hub",
                    "Historiquement, la fonction de transmission des trames était réalisée par un équipement plus basique appelé hub ou concentrateur.",
                    "Comme un switch, un hub permet de connecter les différents hôtes d’un sous-réseau avec un câble Ethernet sur un de ses ports RJ45.",
                    "Contrairement au switch, le hub ne sélectionne pas les destinataires. Les données reçues sont rediffusées sur tous les ports du hub.",
                    "Chaque hôte est alors tenu d’analyser chaque trame reçue et de ne retenir que celles qui lui sont destinées.",
                    "Ce fonctionnement basique a lieu au niveau physique : on dit qu’un hub est un périphérique opérant sur la couche 1 du modèle OSI.",
                    "De plus, un hub ne fonctionne qu’en half-duplex : les hôtes ne peuvent pas transmettre et émettre en même temps.",
                    "L’utilisation d’un hub nécessite également la gestion des collisions, avec notamment le protocole CMSA/CD.",
                    "Ces différentes limites ont conduit à la quasi-disparition du hub au profit du switch plus moderne.",
                    "PARTIE 3"
                  ],
                  "images": [
                    "image77.jpeg"
                  ]
                },
                {
                  "num": 172,
                  "title": "Le switch : un aiguilleur de trames",
                  "text": [
                    "01 - Les différents types de switch",
                    "Le switch : un aiguilleur de trames",
                    "Contrairement à un hub, le switch analyse les trames pour les aiguiller vers les hôtes destinataires uniquement. Il peut s’agir :",
                    "D’un seul hôte du sous-réseau dans le cas d’une trame unicast.",
                    "De plusieurs hôtes dans le cas d’une trame multicast.",
                    "De tous les hôtes dans le cadre d’un broadcast.",
                    "La sélection du ou des destinataires de fait via l’adresse physique MAC des hôtes concernés.",
                    "Il dispose pour cela d’une table de commutation qui recense l’adresse MAC de chaque hôte connecté à ses ports via un câble RJ45.",
                    "Cette faculté d’analyse en fait un périphérique de niveau 2 sur la couche OSI.",
                    "En termes de performances,",
                    "le switch peut fonctionner en full-duplex (si aucun hub n’est présent sur le sous-réseau),",
                    "les collisions sont éliminées par la création d’un canal virtuel pour chaque communication.",
                    "Les performances améliorées et la baisse des prix au niveau de celui des hub a conduit à la quasi-disparition de ces derniers.",
                    "PARTIE 3"
                  ],
                  "images": [
                    "image78.jpeg"
                  ]
                },
                {
                  "num": 173,
                  "title": "Scénario d’utilisation : couche accès et distribution",
                  "text": [
                    "01 - Les différents types de switch",
                    "Scénario d’utilisation : couche accès et distribution",
                    "Dans l’exemple ci-contre,",
                    "Les switch SW1, SW2 et SW3 assurent l’accès des équipements de leur étage respectif.",
                    "Le switch SWD assure la distribution entre les étages et l’accès au WAN via le routeur auquel il est directement connecté.",
                    "Les switch de la couche accès travaillent directement au niveau de la couche 2 du modèle OSI. Dans cette configuration, la trame d’un broadcast envoyé par un équipement est reçue par toutes les machines du réseau.",
                    "Pour limiter l’impact d’un broadcast, on peut vouloir segmenter le trafic de chaque étage, en définissant un sous-réseau différent pour chacun.",
                    "SWD doit alors assurer les communications entre équipements d’étages différents via la couche 3 : on peut le remplacer par un routeur ou par un switch plus évolué, que nous présentons page suivante.",
                    "PARTIE 3"
                  ],
                  "images": [
                    "image79.png"
                  ]
                },
                {
                  "num": 174,
                  "title": "Fonctions avancées",
                  "text": [
                    "01 - Les différents types de switch",
                    "Fonctions avancées",
                    "La mission principale d’un switch étant la commutation, il est considéré comme un périphérique de couche 2 du modèle OSI.",
                    "Certains switch offrent toutefois des fonctions de couches supérieures :",
                    "Un switch dit L3 permet d’assurer la communication entre les réseaux virtuels (VLAN) d’un sous-réseau :",
                    "Il doit en effet pour cela exploiter les informations du paquet IP de la couche réseau (couche 3 OSI).",
                    "Les VLAN feront l’objet d’une explication complète dans le prochain chapitre.",
                    "Un switch est appelé L7 ou switch de contenu s’il est également capable de prendre des décisions en fonction de l’application des données.",
                    "Par exemple, pour une requête HTTP (web), en fonction de l’URL de la session ou des cookies.",
                    "Un exemple de switch L7 est le LocalDirector de Cisco, illustré ci˗contre.",
                    "PARTIE 3"
                  ],
                  "images": [
                    "image80.jpeg"
                  ]
                },
                {
                  "num": 175,
                  "title": "Bilan",
                  "text": [
                    "01 - Les différents types de switch",
                    "Bilan",
                    "Le switch est l’équipement permettant de connecter les hôtes d’un même sous-réseau avec une topologie en étoile.",
                    "Plusieurs switchs peuvent être connectés les uns aux autres pour augmenter le nombre d’hôtes dans le sous-réseau.",
                    "Historiquement, la fonction de connexion centralisée était exercée par un hub qui opère sur la couche 1 (physique) du modèle OSI.",
                    "Le fonctionnement en half-duplex, la gestion des collisions et l’encombrement du réseau par la diffusion des trames à tous les autres limitent fortement les performances d’un hub.",
                    "PARTIE 3",
                    "La notion initiale de switch fait référence à un fonctionnement en couche 2 (liaison) du modèle OSI.",
                    "Un switch L2 analyse les trames pour ne les transmettre qu’aux hôtes concernés. Un canal virtuel est créé pour éliminer les collisions.",
                    "Les switch L3 et L7 apportent des fonctionnalités avancées :",
                    "La communication inter-VLAN pour les switch L3.",
                    "L’analyse du contenu des données pour les switch L7.",
                    "La section suivante présente en détail la manière dont un switch effectue la commutation."
                  ],
                  "images": []
                }
              ]
            }
          ],
          "videoIds": [
            "XLrPNq5H7Dc",
            "aS0gelqZjO4",
            "UeNa1FAQGc0",
            "XH7ZCAOMR0c",
            "D_vARYQECss",
            "kugm8ChDhNI",
            "2kEjilW9xMY"
          ]
        },
        {
          "id": "p3c2",
          "number": 2,
          "title": "Mise en place d’un réseau LAN",
          "hours": 10,
          "sections": [
            {
              "id": "p3c2-s1",
              "title": "Conception d’un réseau LAN",
              "slides": [
                {
                  "num": 178,
                  "title": "Enjeux de la conception",
                  "text": [
                    "02 - Conception d’un réseau LAN",
                    "Enjeux de la conception",
                    "Un réseau bien conçu répond aux exigences suivantes :",
                    "Robustesse",
                    "Évolutivité",
                    "Sécurité",
                    "Facilité d’administration",
                    "Différents critères permettent de valider une bonne conception :",
                    "Le réseau répond au besoin",
                    "Le réseau s’appuie sur un modèle bien défini",
                    "La conception est documentée",
                    "Le réseau est évolutif",
                    "Les enjeux de sécurité sont documentés",
                    "PARTIE 3"
                  ],
                  "images": []
                },
                {
                  "num": 179,
                  "title": "Analyse du besoin",
                  "text": [
                    "02 - Conception d’un réseau LAN",
                    "Analyse du besoin",
                    "La capacité d’un réseau à répondre aux besoins des utilisateurs est le premier critère de validation d’une conception.",
                    "La première étape de la conception d’un réseau est donc l’analyse de besoin.",
                    "Plusieurs méthodes peuvent être mises en œuvre :",
                    "Une recherche documentaire. Elle consiste en un inventaire de l’existant (technique et fonctionnel) du commanditaire.",
                    "Des interviews utilisateurs pour cerner les éléments manquants ou à améliorer.",
                    "Un benchmark des solutions utilisées par des organisations de même taille ou dans le même domain.",
                    "Une fois la collecte d’information terminée, les informations recueillies sont traitées. On identifie ainsi",
                    "les activités de l’organisation,",
                    "les flux de données échangées ou traitées,",
                    "les services dotés (ou à doter) de matériel informatique.",
                    "À partir de cette analyse, on peut passer à la seconde étape, la définition d’une architecture de réseau.",
                    "PARTIE 3"
                  ],
                  "images": []
                },
                {
                  "num": 180,
                  "title": "Architecture SOHO",
                  "text": [
                    "02 - Conception d’un réseau LAN",
                    "Architecture SOHO",
                    "L’architecture SOHO (Small Office Home Office) est utilisée lorsque le réseau local est constitué d’un nombre limité d’équipements proches géographiquement.",
                    "Un tel réseau est souvent constitué",
                    "d’un routeur permettant l’accès à internet,",
                    "d’un switch permettant de connecter les postes de travail, imprimantes et autres équipements munis d’une carte réseau Ethernet,",
                    "d’un point d’accès pour les équipements sans fil.",
                    "Ces fonctions sont parfois assurées par un seul équipement physique comme une Box internet.",
                    "L’architecture SOHO ne permet pas la séparation des différents types d’équipements et de trafic.",
                    "Lorsqu’une organisation s’agrandit, il est nécessaire de mettre en place une architecture hiérarchique.",
                    "PARTIE 3"
                  ],
                  "images": [
                    "image81.png"
                  ]
                },
                {
                  "num": 181,
                  "title": "Architecture d’entreprise hiérarchique 2-tiers",
                  "text": [
                    "02 - Conception d’un réseau LAN",
                    "Architecture d’entreprise hiérarchique 2-tiers",
                    "Une architecture hiérarchique permet de regrouper les équipements sur des critères fonctionnels ou géographique",
                    "On parle ainsi d’architecture 2-tiers lorsque l’on met en place",
                    "Une couche accès pour la connexion des équipements des utilisateurs finaux",
                    "Une couche distribution pour transférer le trafic à l’intérieur du LAN ou vers le WAN.",
                    "Dans ce scénario, la séparation est géographique :",
                    "Chaque étage du bâtiment possède son propre switch qui assure l’accès. Les équipements sont directement connectés à ce switch.",
                    "Chaque switch d’accès est lui-même connecté à un switch dit de distribution. Ce switch est également connecté au routeur qui assure l’interconnexion avec les autres réseaux ou internet.",
                    "PARTIE 3"
                  ],
                  "images": [
                    "image79.png"
                  ]
                },
                {
                  "num": 182,
                  "title": "Scénario : séparation fonctionnelle",
                  "text": [
                    "02 - Conception d’un réseau LAN",
                    "Scénario : séparation fonctionnelle",
                    "Une société dispose d’une architecture SOHO",
                    "Elle décide de mettre en place et d’héberger son propre site web",
                    "2 zones vont être mises en place",
                    "La zone LAN pour les équipements utilisateurs",
                    "Une DMZ pour les serveurs accessibles de l’extérieur",
                    "La couche d’accès va permettre d’une part la connexion des équipements du LAN et d’autre part des équipements de la DMZ",
                    "La couche distribution va interconnecter les 2 zones et le routeur.",
                    "Cette architecture est évolutive : la zone LAN peut être décomposée à son tour en plusieurs zones. Chaque zone disposera de son propre switch d’accès connecté à la couche distribution",
                    "Si le nombre d’équipements dépassent plusieurs centaines, on peut mettre en place une architecture 3-tiers",
                    "PARTIE 3"
                  ],
                  "images": [
                    "image82.png"
                  ]
                },
                {
                  "num": 183,
                  "title": "Architecture d’entreprise « 3-tiers »",
                  "text": [
                    "02 - Conception d’un réseau LAN",
                    "Architecture d’entreprise « 3-tiers »",
                    "L’architecture 3-tiers permet d’augmenter les performances et la fiabilité d’un réseau qui atteint une taille critique d’environ 1000 équipements",
                    "En plus des couches accès et distribution, on ajoute une couche cœur qui a pour fonction de connecter les commutateurs de distribution",
                    "Dans le scénario ci-contre, un campus dispose de 3 bâtiments.",
                    "Chaque bâtiment possède plusieurs commutateurs d’accès pour connecter les équipements et de commutateurs de distribution pour assurer la communication à l’intérieur du bâtiment",
                    "Des commutateurs sont ajoutés pour interconnecter les commutateurs de distribution et ainsi relier les bâtiments entre eux.",
                    "Le scénario suivant montre comment la couche cœur peut également permettre d’assurer une redondance pour l’accès au WAN.",
                    "PARTIE 3"
                  ],
                  "images": [
                    "image83.png"
                  ]
                },
                {
                  "num": 184,
                  "title": "Scénario : redondance de l’interconnexion avec le WAN",
                  "text": [
                    "02 - Conception d’un réseau LAN",
                    "Scénario : redondance de l’interconnexion avec le WAN",
                    "Dans les scénarios précédents, un seul routeur assure l’interconnexion entre le LAN et le WAN. La couche cœur permet de mettre en place une redondance de l’accès WAN :",
                    "2 routeurs sont connectés au WAN",
                    "Chaque routeur est connecté à un switch différent de la couche cœur",
                    "Ainsi,",
                    "en fonctionnement normal, le trafic est réparti, ce qui augmente les performances,",
                    "en cas de défaillance d’un des composants de la couche cœur, les autres composants assurent le maintien de l’accès au WAN.",
                    "La couche cœur permet ainsi d’assurer la performance, la résilience et l’évolutivité du LAN.",
                    "Elle représente toutefois un coût supplémentaire, qui est justifié pour les réseaux critiques et/ou de grande taille",
                    "La redondance de l’accès WAN peut être mis en place sur une architecture 2-tiers : on parle alors de « cœur effondré ».",
                    "PARTIE 3"
                  ],
                  "images": [
                    "image84.png"
                  ]
                },
                {
                  "num": 185,
                  "title": "Sélection du matériel",
                  "text": [
                    "02 - Conception d’un réseau LAN",
                    "Sélection du matériel",
                    "Une fois l’architecture définie, la 3e étape est la sélection du matériel.",
                    "Dans une architecture SOHO, une box internet sert généralement de point de départ :",
                    "Elle contient généralement un routeur vers internet, le point d’accès WIFI et un switch intégré avec 2 à 4 ports RJ45 intégrés.",
                    "Le réseau peut être étendu par l’ajout de switchs supplémentaires.",
                    "Dans une architecture d’entreprise, un seul constructeur est généralement sélectionné, notamment pour faciliter la mise en place initiale puis la surveillance de la sécurité et des performances grâce à des outils spécifiques développés par le constructeur.",
                    "Le leader du marché est Cisco. D’autres constructeurs reconnus sont Juniper, Huawei et Netgear.",
                    "PARTIE 3",
                    "Une fois le constructeur sélectionné, les équipements spécifiques sont choisis en fonction de critères de prix, de performance et de nombre de ports notamment.",
                    "La normalisation autour de TCP/IP permet d’interconnecter des équipement provenant de constructeurs différents, mais l’administration du réseau sera plus complexe."
                  ],
                  "images": [
                    "image85.jpeg"
                  ]
                },
                {
                  "num": 186,
                  "title": "Matériel pour les architectures d’entreprise",
                  "text": [
                    "02 - Conception d’un réseau LAN",
                    "Matériel pour les architectures d’entreprise",
                    "La couche accès permet la connexion de plusieurs équipements utilisateurs.",
                    "L’équipement central est généralement un switch contenant un nombre de ports suffisant, auquel on peut ajouter un point d’accès pour la connectivité sans fil",
                    "Un switch de la couche accès est généralement associé à sous-réseau spécifique. Il gère directement les communications entre les équipements connectés.",
                    "Si une communication est adressée à un autre équipement, elle est transmise au switch de distribution",
                    "La couche distribution nécessite un switch plus puissant, capable de gérer les flux entre des équipements situés dans des sous-réseaux différents.",
                    "La couche cœur nécessite un switch ou un routeur à haute vitesse, capable de transporter de larges quantités de données entre les réseaux.",
                    "Une fois le matériel sélectionné, il reste à modéliser le réseau via un diagramme de réseau.",
                    "PARTIE 3"
                  ],
                  "images": [
                    "image86.png",
                    "image87.png",
                    "image88.jpg"
                  ]
                },
                {
                  "num": 187,
                  "title": "Diagramme de réseau",
                  "text": [
                    "02 - Conception d’un réseau LAN",
                    "Diagramme de réseau",
                    "Le diagramme de réseau représente l’ensemble des équipements et leur connexion. On y retrouve la qualité, le type et la localisation de chaque équipement.",
                    "Cette première itération permet de valider que tous les besoins sont couverts.",
                    "Elle peut être validé par les différentes parties prenantes.",
                    "Un outil indépendant du matériel peut être utilisé, comme Lucidchart. La figure ci-contre montre un schéma créé avec cet outil.",
                    "Une fois les équipements et leur positionnement validés, une seconde itération permet d’ajouter les éléments techniques comme le plan d’adressage et le matériel spécifique utilisé.",
                    "Ce travail est généralement réalisé avec un outil intégrant le matériel en question. Par exemple, Cisco fournit le logiciel Cisco Packet Tracer qui fournit des fonctions de simulation en plus de la modélisation.",
                    "Si le constructeur ne fournit pas d’outil, un logiciel comme GN3 permet de modéliser et même d’émuler le fonctionnement du réseau.",
                    "L’émulation est encore plus proche de la réalité que la simulation, mais consomme plus de ressource.",
                    "Une fois le diagramme de réseau validé et vérifié, le réseau peut être mis en place.",
                    "PARTIE 3"
                  ],
                  "images": [
                    "image89.png"
                  ]
                },
                {
                  "num": 188,
                  "title": "Bilan",
                  "text": [
                    "02 - Conception d’un réseau LAN",
                    "Bilan",
                    "Une bonne conception de réseau permet de répondre à des exigences de robustesse, d’évolutivité, de sécurité et de facilité d’administration.",
                    "5 étapes sont nécessaires pour remplir ces exigences :",
                    "L’analyse du besoin",
                    "Le choix de l’architecture",
                    "La sélection du matériel",
                    "La création et la validation du diagramme de réseau",
                    "La mise en place effective du réseau",
                    "PARTIE 3",
                    "Au niveau de l’architecture,",
                    "L’architecture SOHO a l’avantage de la simplicité mais est limitée géographiquement et en nombre d’équipements.",
                    "L’architecture 2-tiers permet une séparation géographique et/ou fonctionnelle. On l’utilise au delà de 10 machines et jusqu’à 1000 équipements.",
                    "L’architecture 3-tiers permet d’assurer la performance et la résilience du LAN et de son interconnexion avec le WAN. Elle permet une évolutivité importante, au-delà de 1000 équipements.",
                    "Une fois le réseau en service, notre rôle est d’assurer la qualité du service rendu aux utilisateurs."
                  ],
                  "images": []
                }
              ]
            },
            {
              "id": "p3c2-s2",
              "title": "Optimisation d’un réseau LAN",
              "slides": [
                {
                  "num": 190,
                  "title": "Enjeux et techniques d’optimisation",
                  "text": [
                    "02 - Optimisation d’un réseau LAN",
                    "Enjeux et techniques d’optimisation",
                    "PARTIE 3",
                    "L’optimisation du réseau, même bien conçu au départ, est une préoccupation majeure d’un administrateur réseau et de son équipe. En effet :",
                    "Les entreprises sont de plus en plus dépendantes de la disponibilité de leurs outils informatiques.",
                    "Les utilisateurs, habitués à la haute disponibilité des services qu’ils utilisent à titre personnel (réseaux sociaux, streaming...) ont désormais les mêmes attentes que dans le milieu professionnel.",
                    "De plus en plus de services sont mis en place, souvent de plus en plus consommateurs de puissance et de bande passante.",
                    "Malgré les progrès réalisés par les outils d’administration, les réseaux ne sont pas encore capables de s’auto-optimiser.",
                    "C’est donc au service d’administration réseau (IT) que revient la tâche de faire fonctionner le réseau avec la meilleure performance possible.",
                    "Enjeux",
                    "Il existe différentes manières d’optimiser un réseau, comme :",
                    "Optimiser la segmentation du réseau",
                    "Mettre en place la QoS (Quality of Service)",
                    "Optimiser le routage",
                    "Mettre en place une surveillance proactive",
                    "Provisionner de nouvelles capacités",
                    "Les 3 premières techniques seront détaillées dans les parties à venir de ce cours.",
                    "Nous allons étudier dans cette section les techniques d’optimisation par la surveillance et le provisionnement de nouvelles capacités.",
                    "Techniques"
                  ],
                  "images": []
                },
                {
                  "num": 191,
                  "title": "Network Management System",
                  "text": [
                    "02 - Optimisation d’un réseau LAN",
                    "Network Management System",
                    "PARTIE 3",
                    "Un NMS (Network Management System) fournit une visualisation globale du fonctionnement du réseau, incluant :",
                    "Les alertes et alarmes concernant les équipements et les erreurs de transmission ;",
                    "L’utilisation des ressources, notamment le stockage et la bande passante ;",
                    "Les connexions au réseau, notamment liées au BYOD (Bring Your Own Device) ;",
                    "Les alertes de sécurité.",
                    "Le NMS permet d’identifier les problèmes de fond à optimiser. C’est aussi une porte d’entrée pour identifier les équipements à dépanner comme nous le verrons dans la prochaine section."
                  ],
                  "images": [
                    "image90.png"
                  ]
                },
                {
                  "num": 192,
                  "title": "Ajout de capacités",
                  "text": [
                    "02 - Optimisation d’un réseau LAN",
                    "Ajout de capacités",
                    "PARTIE 3",
                    "L’ajout de capacités consiste à installer de nouveaux équipements ou à remplacer des équipements existants par des équipements plus performants.",
                    "Il s’agit d’opérations coûteuses qui doivent donc être mises en œuvre seulement une fois que les autres techniques ont été mises en œuvre :",
                    "Segmentation du réseau, QoS, optimisation du routage.",
                    "Analyse des éléments remontés par le NMS.",
                    "Identification des parties du réseau posant problème.",
                    "Élimination du gaspillage (stockage non nécessaire ou flux réseaux non pertinents).",
                    "L’ajout de capacités doit être planifié pour perturber au minimum le fonctionnement du réseau. Il est possible de :",
                    "Planifier les opérations le soir ou le week-end si l’entreprise fonctionne uniquement pendant les heures de bureau.",
                    "Mettre en place une redondance ou activer le nouveau matériel avant de retirer l’ancien dans le cas d’un remplacement.",
                    "Une fois les capacités augmentées, il est nécessaire d’évaluer l’impact sur le trafic, les ressources disponibles et l’amélioration de l’expérience utilisateur."
                  ],
                  "images": []
                },
                {
                  "num": 193,
                  "title": "Bilan",
                  "text": [
                    "02 - Optimisation d’un réseau LAN",
                    "Bilan",
                    "PARTIE 3",
                    "L’optimisation du réseau est une activité de fond de l’administrateur réseau.",
                    "L’installation d’un outil de visualisation globale, sous la forme d’un NMS, est indispensable.",
                    "L’ajout de capacités est une technique coûteuse qui ne doit venir qu’en dernier ressort quand toutes les optimisations ont été apportées telles qu’une meilleure segmentation, la mise en place ou l’amélioration de la QoS et l’optimisation du routage.",
                    "La troisième et dernière partie de ce chapitre traite d’une activité tout aussi importante et non planifiable : le dépannage."
                  ],
                  "images": []
                }
              ]
            },
            {
              "id": "p3c2-s3",
              "title": "Dépannage d’un réseau LAN",
              "slides": [
                {
                  "num": 195,
                  "title": "ITIL et la gestion des incidents",
                  "text": [
                    "02 - Dépannage d’un réseau LAN",
                    "ITIL et la gestion des incidents",
                    "PARTIE 3",
                    "La gestion des incidents est un sujet majeur de l’administration d’un réseau comme le montre l’intégration de cette problématique dans les bonnes pratiques ITIL.",
                    "ITIL est un ensemble d’ouvrages rassemblant les bonnes pratiques de management d’un système d’information.",
                    "L’ouvrage spécifique à l’exploitation des services définit la gestion des incidents comme « la restauration d’un fonctionnement normal ».",
                    "L’objectif principal est le rétablissement des services le plus rapidement possible :",
                    "Une solution temporaire mise en œuvre rapidement est préférable à une solution parfaite mais plus longue.",
                    "Une fois les services rétablis, la recherche des causes et la mise en place d’une solution optimale est réalisée dans un second temps, dans le cadre de la gestion des problèmes.",
                    "ITIL décompose la gestion des incidents en 6 opérations :",
                    "Détection et enregistrement des incidents",
                    "Assistance initiale à l’utilisateur affecté",
                    "Enquête et diagnostic",
                    "Résolution ou restauration",
                    "Clôture",
                    "Suivi et communication"
                  ],
                  "images": []
                },
                {
                  "num": 196,
                  "title": "Avantages et difficultés de la gestion des incidents",
                  "text": [
                    "02 - Dépannage d’un réseau LAN",
                    "Avantages et difficultés de la gestion des incidents",
                    "PARTIE 3",
                    "La mise en place d’une politique de gestion des incidents formalisée permet de :",
                    "Réduire l’impact des incidents.",
                    "Détecter les incidents plus rapidement.",
                    "Résoudre les incidents plus vite, même si la solution initiale doit être complétée dans un second temps.",
                    "Garder une trace des incidents et de leur résolution pour repérer et résoudre les problèmes de fond dans le cadre de l’optimisation.",
                    "Améliorer la satisfaction des utilisateurs.",
                    "La formalisation de la politique des incidents peut provoquer différents problèmes :",
                    "Une résistance au changement de la part des utilisateurs pouvant aller jusqu’au refus d’utiliser les outils mis en place.",
                    "Un budget insuffisant face aux besoins pouvant nuire à l’efficacité du système voire empirer la situation.",
                    "Avantages",
                    "Difficultés"
                  ],
                  "images": []
                },
                {
                  "num": 197,
                  "title": "Outils de gestion des incidents",
                  "text": [
                    "02 - Dépannage d’un réseau LAN",
                    "Outils de gestion des incidents",
                    "PARTIE 3",
                    "Un outil de gestion des incidents doit pouvoir gérer les 3 phases : avant, pendant et après l’incident.",
                    "La phase de détection d’incident nécessite le suivi du NMS et de disposer de moyens d’alertes (tickets de support, hotline..).",
                    "La phase de résolution implique la communication dans l’équipe, auprès des personnes affectées (clients, services) et la coordination des efforts.",
                    "La phase de suivi nécessite de conserver la trace de l’incident et de mener une enquête dite de « Post Mortem » pour prévenir de futures incidents.",
                    "Un nombre important d’outils existe sur le marché. La sélection peut s’effectuer en fonction des fonctionnalités et du coût.",
                    "Atlassian publie un outil Jira Service Management particulièrement adapté aux organisations ayant une activité de développement logiciel. Il gère le flux d’information entre les équipes dev et les équipes ops pour optimiser le temps de réponse.",
                    "GLPI est un outil Open Source complexe d’administration du système d’information intégrant des fonctions d’inventaire, de surveillance et de réponse aux incidents.",
                    "Zendesk est un outil SaaS assurant les fonctions de support utilisateur, de création de tickets et de base de connaissances.",
                    "Les outils et le marché évoluant très vite, Il est recommandé d’effectuer un benchmark complet avant de sélectionner un outil.",
                    "Fonctionnalités attendues",
                    "Outils de gestion"
                  ],
                  "images": []
                }
              ]
            }
          ],
          "videoIds": [
            "s7sP6O2EvCo",
            "LD4F3fIuIDo",
            "OW_SSioX9H4",
            "JPxmtzQUVDk",
            "6TFl93LGNPM",
            "LVPLv0PQUqA",
            "6A5lt6uKZVI"
          ],
          "quizId": "q8"
        },
        {
          "id": "p3c3",
          "number": 3,
          "title": "Mise en œuvre des VLAN",
          "hours": 10,
          "sections": [
            {
              "id": "p3c3-s1",
              "title": "Principe de fonctionnement des VLAN",
              "slides": [
                {
                  "num": 202,
                  "title": "Concept des VLAN",
                  "text": [
                    "03 - Principe de fonctionnement des VLAN",
                    "Concept des VLAN",
                    "Nous avons défini un LAN comme un ensemble d’hôtes géographiquement proches qui font partie du même sous-réseau.",
                    "Tous les hôtes d’un même LAN partagent le même domaine de diffusion.",
                    "Du point de vue d’un switch, en l’absence de VLAN :",
                    "Toute trame de broadcast est transmise à tous les ports physiques, en dehors de celui de l’émetteur.",
                    "La séparation des domaines de diffusion implique l’utilisation de switchs différents.",
                    "La mise en place de VLAN permet de séparer les domaines de diffusion entre différents hôtes connectés à un même switch.",
                    "Par exemple, dans des salles de classe, un domaine de diffusion séparé peut être mis en place à partir du LAN existant pour :",
                    "Les PC des enseignants",
                    "Les PC des étudiants",
                    "Cette séparation a plusieurs avantages qui sont détaillés juste après.",
                    "PARTIE 3"
                  ],
                  "images": []
                },
                {
                  "num": 203,
                  "title": "Avantages des VLAN",
                  "text": [
                    "03 - Principe de fonctionnement des VLAN",
                    "Avantages des VLAN",
                    "La création de domaines de diffusions séparés et plus petits comporte les avantages suivants :",
                    "Une économie de ressources (bande passante, processeur) du fait du moindre nombre de machines recevant chaque trame de broadcast.",
                    "Une sécurité améliorée, en séparant les hôtes qui transmettent des données sensibles et en réduisant le nombre d’hôtes qui reçoivent chaque broadcast.",
                    "Une conception plus flexible, en créant des domaines de diffusion par fonction plutôt que sur le seul concept géographique.",
                    "Par exemple dans une université, les flux réseaux des étudiants, enseignants, de la comptabilité et de la direction peuvent être séparés.",
                    "Une amélioration de l’identification des problèmes sur le réseau, grâce à une meilleure compartimentation.",
                    "Les VLAN permettent d’obtenir cette séparation sans investir dans de nouveaux matériels, ce qui en fait une solution économiquement intéressante.",
                    "PARTIE 3"
                  ],
                  "images": []
                },
                {
                  "num": 204,
                  "title": "Types de VLAN",
                  "text": [
                    "03 - Principe de fonctionnement des VLAN",
                    "Types de VLAN",
                    "5 types de VLAN peuvent être configurés sur un switch.",
                    "VLAN par défaut :",
                    "Tous les ports sont configurés sur ce VLAN si aucune configuration n’est effectuée.",
                    "Le VLAN par défaut a pour id VLAN 1. Cet id ne peut pas être supprimé.",
                    "VLAN d’administration :",
                    "Par défaut l’administration s’effectue sur l’id VLAN 1 et est mélangée aux autres flux.",
                    "La configuration d’un VLAN d’administration permet de créer un domaine de diffusion séparé pour la gestion des équipements.",
                    "En cas de congestion de trafic ce VLAN se voit affecter la priorité pour permettre la résolution des problèmes.",
                    "VLAN de données :",
                    "Aussi appelé VLAN utilisateur ou VLAN d’accès, on en crée autant que de domaines de diffusion séparés nécessaires.",
                    "Un id différent de 1 doit être associé à chaque VLAN créé. Les hôtes concernés sont ensuite associés à cet id.",
                    "VLAN voix :",
                    "Un VLAN voix préserve la bande passante nécessaire pour les applications de voix sur IP.",
                    "VLAN natif :",
                    "Le VLAN natif reçoit les flux non taggés lorsqu’un port d’agrégation est configuré avec le protocole 802.1Q que nous introduisons juste après.",
                    "PARTIE 3"
                  ],
                  "images": []
                },
                {
                  "num": 205,
                  "title": "Association des ports à un VLAN",
                  "text": [
                    "03 - Principe de fonctionnement des VLAN",
                    "Association des ports à un VLAN",
                    "La mise en place de différents VLAN sur un switch s’effectue via son interface d’administration.",
                    "L’administrateur associe un VLAN à chaque port physique du switch :",
                    "L’identifiant VLAN associé à un port donné est appelée PVID.",
                    "Par défaut tous les ports sont associés au PVID 1, ce qui crée un seul domaine de diffusion pour tout le switch.",
                    "Dans notre exemple, nous affectons l’id 10 ou 20 aux ports utilisés par les hôtes.",
                    "Cette opération met à jour une table d’association à l’intérieur du switch.",
                    "PARTIE 3"
                  ],
                  "images": [
                    "image91.png"
                  ]
                },
                {
                  "num": 206,
                  "title": "Protocole 802.1Q et communication inter-VLAN",
                  "text": [
                    "03 - Principe de fonctionnement des VLAN",
                    "Protocole 802.1Q et communication inter-VLAN",
                    "Dans l’exemple à droite, 2 VLAN de données sont créés, d’id 10 et 20.",
                    "Une fois les domaines de diffusion séparés, les hôtes ne peuvent transmettre des trames (couche 2) qu’à l’intérieur de leur VLAN respectif.",
                    "Pour communiquer avec un hôte situé sur un autre VLAN, un port associé à chaque VLAN peut être connecté à un routeur.",
                    "La communication se fait alors par IP, protocole de couche 3.",
                    "Cette méthode consomme un port physique et un câble Ethernet par VLAN, sur le switch comme sur le routeur, comme le montre la première illustration.",
                    "Pour optimiser les ressources, le protocole 802.1Q permet de n’utiliser qu’un seul port transporter les données des différents VLAN de données.",
                    "Ce port est configuré comme port d’agrégation (ou trunk).",
                    "Lorsqu’une trame doit passer sur le port natif, un en-tête 802.1 Q est inséré dans l’en-tête de la trame, contenant l’id du VLAN.",
                    "Une trame ainsi étendue est dite taggée. La seconde illustration montre le tag 802.1Q au milieu de la trame Ethernet.",
                    "Le protocole 802.1Q peut également être utilisé entre plusieurs switch.",
                    "PARTIE 3"
                  ],
                  "images": [
                    "image92.png"
                  ]
                },
                {
                  "num": 207,
                  "title": "Switch de niveau 3",
                  "text": [
                    "03 - Principe de fonctionnement des VLAN",
                    "Switch de niveau 3",
                    "Comme nous l’avons vu, le protocole 802.1Q permet de n’utiliser qu’un seul câble entre le switch et le routeur pour faire passer le trafic des différents VLAN, comme l’illustre la figure à droite.",
                    "L’utilisation d’un routeur pour faire transiter un trafic d’un VLAN à l’autre n’est toutefois pas optimale :",
                    "Le routeur représente un équipement supplémentaire qui a un coût.",
                    "S’il n’est pas suffisamment performant, le routeur devient un point de ralentissement du trafic.",
                    "Une optimisation possible est l’utilisation d’un switch de couche 3.",
                    "Ce switch permet de conserver la communication par trame à l’intérieur d’un VLAN et de communiquer par paquet IP pour la communication inter-VLAN, comme le montre la seconde illustration.",
                    "Un seul équipement est ainsi nécessaire pour assurer les fonctions de commutation et de routage inter˗VLAN.",
                    "PARTIE 3"
                  ],
                  "images": [
                    "image93.png"
                  ]
                },
                {
                  "num": 208,
                  "title": "Bilan",
                  "text": [
                    "03 - Principe de fonctionnement des VLAN",
                    "Bilan",
                    "Le trafic non taggé (par exemple, en provenance d’un point d’accès WiFi) est dirigé vers le VLAN natif. Par défaut, il utilise l’id 1.",
                    "En plus des VLAN de données et du VLAN natif, il est possible de configurer un VLAN de gestion et un VLAN audio pour lesquels le trafic est priorisé.",
                    "Les ports non configurés sont sur le VLAN par défaut, d’id 1.",
                    "Dans la section suivante, nous entrons dans le concret de la configuration des VLAN sur un switch.",
                    "Les VLAN permettent de séparer le domaine de diffusion d’un switch. Cela permet d’améliorer la performance et la sécurité.",
                    "Une fois les hôtes séparés dans des VLAN de données différents, ils ne peuvent plus communiquer directement par trame Ethernet.",
                    "Un routeur ou un switch de niveau 3 est nécessaire pour assurer la communication entre hôtes de VLAN différents.",
                    "Le protocole 802.1Q permet d’ajouter un en-tête spécifique pour tagger les trames.",
                    "Si les VLAN sont répartis sur plusieurs switchs, un port spécial, appelé port d’agrégation ou trunk est utilisé pour transporter les données taguées sur un seul câble Ethernet.",
                    "PARTIE 3"
                  ],
                  "images": []
                }
              ]
            },
            {
              "id": "p3c3-s2",
              "title": "Configuration des VLAN",
              "slides": [
                {
                  "num": 210,
                  "title": "Création d’un VLAN en ligne de commande",
                  "text": [
                    "03 - Configuration des VLAN",
                    "Création d’un VLAN en ligne de commande",
                    "Le moyen le plus rapide et efficace pour configurer les VLAN d’un switch est l’interface en ligne de commande.",
                    "Cette interface est disponible en simulation sur le logiciel Cisco Packet Tracer et est accessible sur tous les équipements CISCO par la console d’administration ou via une connexion distante telnet ou ssh.",
                    "Ci-dessous, nous illustrons les commandes permettant la création d’un nouveau VLAN d’id 200.",
                    "Dans cet exemple :",
                    "La commande config active le mode configuration.",
                    "La commande vlan database ouvre la base des VLAN du switch.",
                    "La commande vlan 200 crée un nouveau VLAN d’id 200.",
                    "La commande end finalise la configuration.",
                    "PARTIE 3"
                  ],
                  "images": [
                    "image94.png"
                  ]
                },
                {
                  "num": 211,
                  "title": "Affichage des VLAN d’un switch",
                  "text": [
                    "03 - Configuration des VLAN",
                    "Affichage des VLAN d’un switch",
                    "Une fois le nouveau VLAN créé, nous pouvons afficher l’ensemble des VLAN actifs avec la commande show vlan, comme illustré ci-après.",
                    "Dans cet exemple, on constate l’existence du LAN par défaut d’id 1, ainsi que de 2 VLAN de données d’id 100 créés précédemment et du VLAN nouvellement créé d’id 200.",
                    "PARTIE 3"
                  ],
                  "images": [
                    "image95.png"
                  ]
                },
                {
                  "num": 212,
                  "title": "Attribution des ports à un VLAN",
                  "text": [
                    "03 - Configuration des VLAN",
                    "Attribution des ports à un VLAN",
                    "Les commandes suivantes permettent d’attribuer le port gi2 au VLAN de donnée d’id 200.",
                    "conf t active le mode configuration.",
                    "Int gi2 active la configuration du port gi2.",
                    "switchport mode access définit un port VLAN de type données.",
                    "switchport access vlan 200 associe le port au VLAN d’id 200.",
                    "no shut active le port.",
                    "end finalise la configuration.",
                    "PARTIE 3"
                  ],
                  "images": [
                    "image96.png"
                  ]
                },
                {
                  "num": 213,
                  "title": "Affichage des ports configurés",
                  "text": [
                    "03 - Configuration des VLAN",
                    "Affichage des ports configurés",
                    "La commande show vlan affiche la table d’association du switch.",
                    "On constate que le port gi2 a bien été associé au VLAN d’id 200.",
                    "PARTIE 3"
                  ],
                  "images": [
                    "image97.png"
                  ]
                },
                {
                  "num": 214,
                  "title": "Configuration d’un port d’agrégation",
                  "text": [
                    "03 - Configuration des VLAN",
                    "Configuration d’un port d’agrégation",
                    "Lorsque que le LAN support des différents VLAN est composé de plusieurs switch, on configure un port d’agrégation pour mutualiser les transferts de données avec le protocole 802.1Q.",
                    "Les commande suivantes permettent de configurer le port gi3 comme port d’agrégation (ou trunk) :",
                    "config active le mode configuration ;",
                    "Int gi3 active la configuration du port gi3 ;",
                    "switchport mode trunk définit un port VLAN de type agrégation ;",
                    "switchport trunk allowed vlan add 200 autorise le trafic du VLAN d’id 200 à utiliser le trunk ;",
                    "no shut active le port ;",
                    "end finalise la configuration.",
                    "PARTIE 3"
                  ],
                  "images": [
                    "image98.png"
                  ]
                },
                {
                  "num": 215,
                  "title": "Mode des ports",
                  "text": [
                    "03 - Configuration des VLAN",
                    "Mode des ports",
                    "La commande show vlan affiche la table d’association du switch après l’opération.",
                    "Dans les exemples précédents, gi2 a été configuré en mode access (données) et gi3 en mode trunk (agrégration).",
                    "Cisco propose 2 modes complémentaires, configurables avec la commande switchport mode :",
                    "dynamic-desirable négocie activement avec l’autre switch pour passer en mode agrégation ou non.",
                    "dynamic-auto attend passivement une demande de bascule en mode agrégation.",
                    "Si les 2 ports de chaque switch restent en mode auto (passif), la négociation ne sera pas déclenchée.",
                    "PARTIE 3"
                  ],
                  "images": [
                    "image99.png"
                  ]
                },
                {
                  "num": 216,
                  "title": "Bilan",
                  "text": [
                    "03 - Configuration des VLAN",
                    "Bilan",
                    "La configuration en ligne de commande est une méthode de configuration souple qui peut s’effectuer en branchant une console sur un équipement ou à distance via telnet ou ssh.",
                    "Cisco Packet Tracer fournit également une interface en ligne de commande pour simuler un réseau.",
                    "Pour la configuration des vlan sur un switch Cisco, les commandes importantes sont :",
                    "Pour afficher la configuration, on peut utiliser :",
                    "show vlan pour afficher une vue globale ;",
                    "show vlan suivi d’un id de VLAN pour afficher la configuration d’un vlan donné ;",
                    "show interfaces suivi d’un id de port pour afficher la configuration d’un port donné.",
                    "En ajoutant trunk après l’id de port, on obtient les informations spécifiques à l’agrégation",
                    "Pour bien assimiler ces commandes, il faut les pratiquer",
                    "Utiliser un matériel déconnecté d’un réseau de production, ou un logiciel de simulation.",
                    "PARTIE 3"
                  ],
                  "images": []
                }
              ]
            }
          ],
          "videoIds": [
            "oVBhjm4tbCY",
            "IQ7YoXQiRdI",
            "wzcUrlNRM1Y",
            "UvWECVxvEe8",
            "IGfucWK2Ys4",
            "m7Kw7KTrU_8",
            "PACo8KKlnd4",
            "WKhtMU2uK6w",
            "suVO_hwzRf4",
            "jVBZHSp7JtU",
            "vGa0cW_rlgI",
            "DcTbkJBqLdY",
            "AmdfC5y096Y",
            "8_1kCAiAzHQ"
          ],
          "quizId": "q9"
        }
      ]
    },
    {
      "id": "p4",
      "number": 4,
      "title": "Mise en œuvre du routage d’un réseau d’entreprise",
      "hours": 30,
      "description": "Fonctionnement du routage, routes statiques et protocole RIP.",
      "chapters": [
        {
          "id": "p4c1",
          "number": 1,
          "title": "Fonctionnement du routage",
          "hours": 15,
          "sections": [
            {
              "id": "p4c1-s1",
              "title": "Détermination du chemin",
              "slides": [
                {
                  "num": 222,
                  "title": "De la commutation au routage",
                  "text": [
                    "01 - Détermination du chemin",
                    "De la commutation au routage",
                    "Dans la partie précédente, nous avons vu le fonctionnement de la commutation.",
                    "La commutation fonctionne en couche 2 du modèle OSI.",
                    "Elle consiste à acheminer une trame au sein d’un même sous-réseau, entre un hôte et :",
                    "la destination, si elle se situe sur le même domaine de diffusion (VLAN ou sous-réseau) ;",
                    "la passerelle du sous-réseau sinon ;",
                    "Commutation",
                    "Le routage prend le relais dès qu’une trame est acheminée vers un routeur faisant office de passerelle pour le sous-réseau.",
                    "La trame est alors décapsulée pour récupérer le paquet IP.",
                    "Le routage s’effectue ainsi via la couche 3 du modèle OSI.",
                    "L’objectif du routeur est alors de déterminer le chemin vers le routeur du sous-réseau du destinataire hôte.",
                    "Le destinataire peut se situer à l’extérieur du LAN géré par l’organisation. Le paquet traverse alors un ou plusieurs réseaux formant un WAN.",
                    "Routage",
                    "PARTIE 4"
                  ],
                  "images": []
                },
                {
                  "num": 223,
                  "title": "Logique de routage",
                  "text": [
                    "01 - Détermination du chemin",
                    "Logique de routage",
                    "Lorsqu’un routeur reçoit une trame sur une interface source, il récupère le paquet par décapsulation.",
                    "L’en-tête du paquet contient l’adresse IP de destination",
                    "Si l’adresse IP appartient à un sous-réseau connecté à une de ses interfaces, le routeur transmet le paquet à l’hôte possédant l’IP visée.",
                    "Sinon, le paquet est transmis au routeur suivant le plus susceptible de le rapprocher de sa destination.",
                    "Le routeur dispose d’une route par défaut qui est utilisée s’il n’a pas d’information particulière lui indiquant à quel routeur spécifique transmettre le paquet.",
                    "PARTIE 4"
                  ],
                  "images": [
                    "image100.png"
                  ]
                },
                {
                  "num": 224,
                  "title": "Une logique non déterministe",
                  "text": [
                    "01 - Détermination du chemin",
                    "Une logique non déterministe",
                    "Chaque étape du chemin emprunté par le paquet est décidée en temps réel par le routeur qu’il atteint.",
                    "Il n’y a donc pas de détermination préalable d’un chemin complet. Le chemin est défini en temps réel, paquet par paquet.",
                    "Si les conditions changent entre 2 paquets, les chemins empruntés peuvent être différents vers une même adresse de destination.",
                    "Si le protocole TCP est utilisé en couche 4, les paquets sont remis en ordre si nécessaire pour reformer les trames. Les trames incomplètes sont retransmises par l’expéditeur.",
                    "C’est pourquoi TCP est utilisé pour les applications nécessitant une intégrité totale des données transférées.",
                    "Dans le cas d’UDP, les paquets non reçus ou reçus trop tard sont tout simplement ignorés. Seuls les datagrammes complets sont transmis à la couche application.",
                    "C’est pourquoi UDP est utilisé pour des applications où un retour en arrière est inutile, comme le streaming ou la voix sur IP.",
                    "La section suivante présente comment s’effectue concrètement la transmission des paquets.",
                    "PARTIE 4"
                  ],
                  "images": []
                }
              ]
            },
            {
              "id": "p4c1-s2",
              "title": "Transmission de paquets",
              "slides": [
                {
                  "num": 226,
                  "title": "Validation de la trame reçue par le routeur",
                  "text": [
                    "01 - Transmission de paquets",
                    "Validation de la trame reçue par le routeur",
                    "Lorsqu’un routeur reçoit une trame sur une de ses interfaces, il vérifie la somme de contrôle dans les métadonnées de la trame (illustrée ci-contre).",
                    "Si la somme de contrôle est invalide, la trame est jetée",
                    "Sinon, le routeur effectue une seconde vérification : il compare l’adresse MAC de destination contenue dans le champ Destination avec l’adresse MAC l’interface qui a reçu la trame",
                    "Si le routeur n’est pas destinataire, la trame est jetée",
                    "S’il est bien destinataire, le routeur décapsule la trame pour récupérer le paquet.",
                    "Composition d'une trame Ethernet",
                    "en-tête d'un paquet IP",
                    "PARTIE 4"
                  ],
                  "images": [
                    "image101.png"
                  ]
                },
                {
                  "num": 227,
                  "title": "Récupération de l’adresse IP de destination",
                  "text": [
                    "01 - Transmission de paquets",
                    "Récupération de l’adresse IP de destination",
                    "Une fois que le paquet est décapsulé, une dernière vérification est effectuée dans l’en-tête du paquet (illustrée ci-contre)",
                    "La valeur contenue dans le champ Time To Live (TTL) est lue et décrémentée de 1",
                    "Si la valeur atteint 0, le paquet est jeté",
                    "Sinon le routeur récupère l’IP de destination dans le champ Destination IP Address",
                    "En fonction de l’IP, le routeur transmet le paquet",
                    "Soit vers un autre routeur",
                    "Soit vers l’hôte de destination",
                    "Nous traitons ces 2 cas dans la suite de la section.",
                    "Composition d'une trame Ethernet",
                    "en-tête d'un paquet IP",
                    "PARTIE 4"
                  ],
                  "images": [
                    "image101.png"
                  ]
                },
                {
                  "num": 228,
                  "title": "Transmission vers un autre routeur",
                  "text": [
                    "01 - Transmission de paquets",
                    "Transmission vers un autre routeur",
                    "Lorsque le routeur doit transmettre le paquet vers un autre routeur, la liaison n’est pas nécessairement Ethernet.",
                    "C’est généralement le cas lorsque le routeur suivant est situé à une grande distance parce qu’il faut parcourir un WAN.",
                    "Dans ce cas, le routeur encapsule le paquet dans une trame compatible avec la technologie de la liaison.",
                    "Les protocoles les plus utilisés dans un WAN sont :",
                    "HDLC (High-Level Data Link Control.",
                    "PPP (Point-to-Point Protocol).",
                    "Le routeur qui reçoit la trame décapsule la trame et réitère la démarche de détermination de la prochaine étape du chemin.",
                    "PARTIE 4"
                  ],
                  "images": [
                    "image102.png"
                  ]
                },
                {
                  "num": 229,
                  "title": "Transmission vers un réseau directement connecté",
                  "text": [
                    "01 - Transmission de paquets",
                    "Transmission vers un réseau directement connecté",
                    "Si la destination se situe sur un sous-réseau directement connecté au routeur, le routeur fait appel au service de la couche de liaison pour encapsuler le paquet dans une trame Ethernet.",
                    "Sa propre adresse MAC est insérée dans le champ source de la trame.",
                    "L’adresse MAC de la destination est insérée dans insérée dans le champ destination de la trame.",
                    "Le protocole ARP permet de récupérer l’adresse MAC à partir de l’adresse IP.",
                    "L’adresse IP est récupérée dans le champ Source IP Address de l’en-tête IP.",
                    "Le champ type contient la version du protocole IP utilisé par le paquet.",
                    "Le champ data contient le paquet IP lui-même.",
                    "La trame est ensuite transmise par commutation vers l’hôte de destination.",
                    "PARTIE 4"
                  ],
                  "images": [
                    "image103.png"
                  ]
                },
                {
                  "num": 230,
                  "title": "Transmission vers une destination connectée en WIFI",
                  "text": [
                    "01 - Transmission de paquets",
                    "Transmission vers une destination connectée en WIFI",
                    "Si l’hôte des destinations est connectée sans fil à un point d’accès, le routeur crée une trame Ethernet et la transmet au point d’accès.",
                    "Le point d’accès décapsule la trame Ethernet, encapsule une trame 802.11 et transmet la trame sur son canal d’émission.",
                    "Tous les équipements associés au point d’accès reçoivent la trame.",
                    "Les équipements non concernés ignorent la trame ;",
                    "Le destinataire décapsule la trame pour obtenir le paquet ;",
                    "Le paquet est ensuite remonté à la couche transport qui reconstitue le segment (pour TCP) ou le datagramme (pour UDP) ;",
                    "La couche application reconstitue finalement les données dont elle est le destinataire final.",
                    "PARTIE 4"
                  ],
                  "images": [
                    "image104.png"
                  ]
                },
                {
                  "num": 231,
                  "title": "Bilan",
                  "text": [
                    "01 - Transmission de paquets",
                    "Bilan",
                    "L’organisation en couche du modèle TCP/IP simplifie la transmission des paquets.",
                    "Quel que soit la nature de la liaison suivante (Ethernet, PPP) HDLC, 802.11,…) , la couche réseau s’appuie sur les services de la couche liaison pour encapsuler et transmettre une trame.",
                    "Le destinataire réalise des décapsulations successives pour reconstituer le paquet puis le segment et enfin les données utiles à la couche application.",
                    "PARTIE 4"
                  ],
                  "images": [
                    "image105.png"
                  ]
                }
              ]
            },
            {
              "id": "p4c1-s3",
              "title": "Fonctions et configurations d’un routeur",
              "slides": [
                {
                  "num": 233,
                  "title": "Configuration physique",
                  "text": [
                    "01 - Fonctions et configurations d’un routeur",
                    "Configuration physique",
                    "La première étape de la configuration est la définition de son emplacement.",
                    "Si le routeur sert de passerelle vers internet, cet emplacement est souvent contraint par l’emplacement de l’arrivée du câble, de la fibre ou de la prise téléphonique pour les connexions xDSL.",
                    "Dans les réseaux de type SOHO, le routeur est généralement une box installée sur un meuble.",
                    "Dans les réseaux d’entreprise, l’arrivée est généralement dans un local technique de l’immeuble.",
                    "Le routeur est généralement installé à proximité des commutateurs de cœur de réseau et/ou de distribution.",
                    "Dans le cas d’une box, le commutateur est généralement intégré sous la forme de 4 ports RJ45.",
                    "PARTIE 4"
                  ],
                  "images": [
                    "image106.png"
                  ]
                }
              ]
            },
            {
              "id": "p4c1-s4",
              "title": "Fonctions et configuration d’un routeur",
              "slides": [
                {
                  "num": 234,
                  "title": "Validation du fonctionnement",
                  "text": [
                    "01 - Fonctions et configuration d’un routeur",
                    "Validation du fonctionnement",
                    "Une fois le routeur installé, câblé et alimenté, plusieurs voyants doivent être allumée :",
                    "Le voyant d’alimentation confirme la bonne alimentation électrique ;",
                    "Les voyants de connexion confirment la bonne connexion au WAN d’un côté et au LAN de l’autre ;",
                    "Si le routeur intègre un point d’accès WIFI, il peut être nécessaire de visser les antennes.",
                    "Une fois la vérification visuelle terminée, il est possible de faire un test de connexion",
                    "En branchant un ordinateur portable sur un port RJ45.",
                    "En connectant un smartphone en WIFI sur le point d’accès.",
                    "PARTIE 4"
                  ],
                  "images": [
                    "image107.png"
                  ]
                },
                {
                  "num": 235,
                  "title": "Configuration avec passerelle séparée",
                  "text": [
                    "01 - Fonctions et configuration d’un routeur",
                    "Configuration avec passerelle séparée",
                    "Dans un contexte d’entreprise, le routeur intégré à une box d’opérateur peut ne pas répondre aux besoins en termes de nombre de ports, de sécurité ou de fonctionnalités avancées.",
                    "Dans ce cas, le routeur intégré à la box doit être désactivé pour ne servir que de passerelle.",
                    "Le routeur professionnel sera alors connecté à la box sur son port WAN, et fournira l’ensemble des fonctions de routage.",
                    "Pour finaliser la configuration d’un routeur, les étapes suivantes sont à suivre",
                    "Mettre-à-jour le micrologiciel du routeur si nécessaire ;",
                    "Se connecter à l’interface d’administration web ou en ligne de commande ;",
                    "Créer un mot de passe d’administration pour sécuriser la connexion.",
                    "Nous continuons cette section avec les fonctions supplémentaires qu’un routeur peut proposer au delà de la détermination du chemin et de la transmission de paquet associée vue dans les sections précédentes.",
                    "PARTIE 4"
                  ],
                  "images": []
                },
                {
                  "num": 236,
                  "title": "Fonction pare-feu",
                  "text": [
                    "01 - Fonctions et configuration d’un routeur",
                    "Fonction pare-feu",
                    "Certains routeurs intègrent un pare-feu.",
                    "Celui-ci permet de filtrer le trafic réseau à partir de règles sur les connexions entrantes, sortantes ou routées à travers le système.",
                    "Une configuration courante dans un réseau SOHO consiste à interdire tout trafic en provenance d’internet et à autoriser tout le trafic sortant.",
                    "Lorsque l’organisation intègre des serveurs web qui doivent être accessibles de l’extérieur :",
                    "On met alors en place un sous-réseau spécifique appelé DMZ (zone démilitarisée).",
                    "Les règles du pare-feu sont modifiées pour permettre l’accès aux serveurs publics sur les ports pour lesquels des services sont accessibles (web, mail, VPN…).",
                    "L’utilisation d’équipements personnels dans le cadre du BYOD peut au contraire conduire à restreindre le trafic sortant.",
                    "PARTIE 4"
                  ],
                  "images": [
                    "image108.png"
                  ]
                },
                {
                  "num": 237,
                  "title": "Fonction serveur DHCP",
                  "text": [
                    "01 - Fonctions et configuration d’un routeur",
                    "Fonction serveur DHCP",
                    "Dans certains réseaux un serveur dédié peut servir à attribuer les adresses IP dynamiquement par le protocole DHCP vu précédemment.",
                    "Certains routeurs intègrent directement cette fonction.",
                    "L’interface d’administration permet de définir des adresses IP fixes pour des adresses MAC connues, ainsi que des plages d’adresses flottantes pour les adresses inconnues.",
                    "Cela permet notamment d’affecter les postes invités sur un VLAN particulier.",
                    "Nous savons maintenant comment configurer un routeur et les fonctions supplémentaires qu’il peut proposer.",
                    "La section suivante revient en détail la fonction principale d’un routeur : le routage.",
                    "PARTIE 4"
                  ],
                  "images": [
                    "image109.png"
                  ]
                }
              ]
            },
            {
              "id": "p4c1-s5",
              "title": "Principes de routage",
              "slides": [
                {
                  "num": 239,
                  "title": "Tables de routage",
                  "text": [
                    "01 - Principes de routage",
                    "Tables de routage",
                    "Nous avons vu au début de ce chapitre qu’un routeur fait suivre les paquets à destination d’un autre réseau vers un autre routeur.",
                    "Le choix du routeur suivant est effectué à partir de sa table de routage.",
                    "La table de routage inclut les champs suivants :",
                    "Subnet (ou Destination) : il s’agit de l’adresse du sous-réseau visé par l’entrée dans la table ;",
                    "Netmask : il s’agit du masque du sous-réseau ;",
                    "Interface : il s’agit de l’identifiant du port physique vers lequel envoyer le paquet si sa destination est comprise dans le sous-réseau ;",
                    "Next hop (ou Gateway): L’adresse IP du routeur du sous-réseau vers lequel le paquet va être adressé ;",
                    "Metric : un coût d’utilisation de la liaison. Si plusieurs chemins sont possibles pour l’adresse de destination d’un paquet donné, le paquet sera transmis vers le chemin le moins coûteux.",
                    "PARTIE 4"
                  ],
                  "images": [
                    "image110.png"
                  ]
                },
                {
                  "num": 240,
                  "title": "Route par défaut et routes connectées",
                  "text": [
                    "01 - Principes de routage",
                    "Route par défaut et routes connectées",
                    "La table de routage contient au minimum une route par défaut.",
                    "Cette route par défaut définit l’adresse utilisée si aucune règle spécifique n’est applicable pour un paquet reçu.",
                    "Par exemple, la commande ip route 0.0.0.0 0.0.0.0 192.168.0.1 définit l’adresse 192.168.0.1 comme route par défaut.",
                    "La table de routage contient également les sous-réseaux connectés au routeur. Ils sont insérés automatiquement lorsqu’une IP du sous-réseau est attribuée au routeur et que l’interface est activée.",
                    "Les routes connectées sont prioritaires sur toutes les autres routes (la valeur metric est à 0).",
                    "PARTIE 4"
                  ],
                  "images": []
                },
                {
                  "num": 241,
                  "title": "Matching et forwarding",
                  "text": [
                    "01 - Principes de routage",
                    "Matching et forwarding",
                    "Lorsque qu’une trame arrive sur un routeur, sa validité est vérifiée, ainsi que l’adresse MAC de destination qui doit correspondre à l’adresse MAC de l’interface du routeur.",
                    "Si les 2 conditions sont réunies, le paquet est décapsulé.",
                    "L’IP de destination est comparée aux adresses de sous-réseaux (subnet) stockées dans la table de routage.",
                    "Si une adresse correspond, le paquet est envoyé vers le routeur situé à l’adresse indiquée dans l’entrée Next Router (ou Next Hop / Gateway, selon les tables).",
                    "Le remplissage de la table de routeur peut s’effectuer de manière statique ou dynamique, ce que nous allons voir dans la prochaine section.",
                    "PARTIE 4"
                  ],
                  "images": [
                    "image111.png"
                  ]
                }
              ]
            },
            {
              "id": "p4c1-s6",
              "title": "Routage IP statique et dynamique",
              "slides": [
                {
                  "num": 243,
                  "title": "Routage statique",
                  "text": [
                    "01 - Routage IP statique et dynamique",
                    "Routage statique",
                    "Une table de routage contient automatiquement les routes connectées, correspondant aux sous-réseaux directement connectés au routeur. Une route connectée est ajoutée lorsqu’une adresse IP du sous-réseau est attribuée au routeur.",
                    "Le routage statique consiste à ajouter manuellement des entrées dans la table de routage.",
                    "La commande ip route permet d’ajouter une nouvelle entrée. Elle est suivie de :",
                    "L’adresse du réseau de destination ;",
                    "Le masque de sous-réseau associé ;",
                    "L’identifiant de l’interface de sortie OU l’adresse IP du routeur de destination, comme illustré ci-contre.",
                    "PARTIE 4"
                  ],
                  "images": [
                    "image112.png"
                  ]
                },
                {
                  "num": 244,
                  "title": "Exemple d’ajout de routes statiques",
                  "text": [
                    "01 - Routage IP statique et dynamique",
                    "Exemple d’ajout de routes statiques",
                    "ip route 172.16.2.0 255.255.255.0 S0/0/0",
                    "dirige le trafic à destination du sous réseau 172.16.2.0/24 via l’interface de sortie S0/0/0.",
                    "ip route 172.16.3.0 255.255.255.0 172.16.5.3",
                    "dirige le trafic à destination du sous réseau 172.16.3.0/24 vers l’adresse IP 172.16.5.3, appartenant au sous-réseau de la liaison entre les 2 routeurs.",
                    "L’ajout de la route par défaut se fait en utilisant 0.0.0.0 comme adresse de réseau et comme masque de sous-réseau.",
                    "Une route peut également être configurée vers un seul hôte, en spécifiant son adresse et un masque de 255.255.255.255.",
                    "L’ensemble des routes de la table de routage peut être affiché avec la commande",
                    "show ip route",
                    "Si une interface est désactivée, les routes utilisant cette interface n’apparaissent pas.",
                    "PARTIE 4"
                  ],
                  "images": [
                    "image113.png"
                  ]
                },
                {
                  "num": 245,
                  "title": "Vers le routage dynamique",
                  "text": [
                    "01 - Routage IP statique et dynamique",
                    "Vers le routage dynamique",
                    "La configuration manuelle du routage statique est intéressante pour apprendre les fondamentaux du routage.",
                    "En pratique, les routeurs implémentent des mécanismes de routage dynamique par lesquels les routeurs informent les routeurs voisins des routes disponibles.",
                    "Ces mécanismes d’apprentissage permettent la mise-à-jour en continu des routes disponibles et assurent le fonctionnement d’internet de manière dynamique.",
                    "Il existe 2 principales méthodes de routage dynamique :",
                    "La routage à vecteur de distance.",
                    "Le routage à état de liaison.",
                    "Le prochain chapitre présente ces 2 méthodes ainsi qu’un exemple de chaque méthode : RIP et OSPF.",
                    "PARTIE 4"
                  ],
                  "images": []
                }
              ]
            }
          ],
          "videoIds": [
            "-hggyq2b3-A",
            "BdkHjsV3ngo",
            "dloJFnTV9fw",
            "adTwdPia1VY",
            "UgkNmBpfGj8",
            "ASoWY1NpScI",
            "_BQlOxxvhcA"
          ],
          "quizId": "q10"
        },
        {
          "id": "p4c2",
          "number": 2,
          "title": "Le routage dynamique",
          "hours": 15,
          "sections": [
            {
              "id": "p4c2-s1",
              "title": "Routage dynamique",
              "slides": [
                {
                  "num": 250,
                  "title": "Principe du routage à vecteur de distance",
                  "text": [
                    "02 - Routage dynamique",
                    "Principe du routage à vecteur de distance",
                    "Le routage à vecteur de distance fonctionne selon le principe d’une information de proximité.",
                    "Cette information est composée de :",
                    "Une direction",
                    "Un coût",
                    "Pour un routeur,",
                    "la direction est l’une des interfaces de sorties du routeur,",
                    "le coût est le nombre de routeurs à traverser pour atteindre la destination.",
                    "Ainsi, si deux interfaces permettent d’atteindre l’IP de destination mais que",
                    "l’interface 1 va faire traverser 5 routeurs,",
                    "l’interface 2 nécessite de traverser 8 routeurs,",
                    "alors le paquet sera dirigé vers l’interface 1.",
                    "Voyons maintenant comment cela fonctionne en pratique",
                    "PARTIE 4"
                  ],
                  "images": []
                },
                {
                  "num": 251,
                  "title": "Fonctionnement du routage à vecteur de distance",
                  "text": [
                    "02 - Routage dynamique",
                    "Fonctionnement du routage à vecteur de distance",
                    "Lorsqu’un routage à vecteur de distance est actif, tous les routeurs du réseau transmettent en broadcast à intervalle régulier la totalité de leur table de routage sur toutes leurs interfaces",
                    "Les routeurs qui reçoivent l’information comparent le contenu reçu avec les entrées de leur propre table de routage. 3 opérations sont ensuite effectuées",
                    "Si une destination nouvelle est présente dans la table reçue, l’entrée est ajoutée à la table",
                    "Si une destination existante présente un coût différent, le routeur met à jour la valeur du coût",
                    "Si une destination existante contient un chemin différent, le routeur compare les coût et conserve l’entrée avec le coût le plus bas.",
                    "Avec cet algorithme, chaque routeur a une vision auto centrée du réseau où chaque chemin est défini via ses voisins directs, avec une longueur dépendant du coût associé.",
                    "On perle de vecteur de distance car chaque chemin peut être représenté par un vecteur (destination, coût).",
                    "PARTIE 4"
                  ],
                  "images": [
                    "image114.gif",
                    "image115.gif"
                  ]
                },
                {
                  "num": 252,
                  "title": "Limites du routage à vecteur de distance",
                  "text": [
                    "02 - Routage dynamique",
                    "Limites du routage à vecteur de distance",
                    "Les protocoles de routage à vecteur de distance présentent 2 limites fondamentales, qu’elle que soit l’implémentation proposée",
                    "Une charge réseau importante, causée par",
                    "les transmissions régulières",
                    "la transmission de l’intégralité de la table de routage",
                    "L’utilisation du broadcast comme mode de diffusion dans les mises en œuvre les plus simples",
                    "Un manque de réactivité au changement.",
                    "Un changement se propage d’un seul voisin à chaque mise-à-jour",
                    "Le temps de convergence est long, généralement de plusieurs minutes.",
                    "C’est pourquoi un autre type de fonctionnement a été proposé, le routage à état de liaison que nous allons présenter dans la section suivante.",
                    "PARTIE 4"
                  ],
                  "images": []
                },
                {
                  "num": 254,
                  "title": "Principe du routage à état de liaison",
                  "text": [
                    "02 - Routage dynamique",
                    "Principe du routage à état de liaison",
                    "Le routage à état de liaison fonctionne selon le principe d’une connaissance détaillée de la route à suivre",
                    "Comme pour le routage à vecteur de distance, chaque routeur transmet de l’information à ses voisins. Par contre,",
                    "L’information n’est émise qu’en cas de changement et non à intervalle régulier",
                    "L’information de contient que des mises-à-jour et non la table complète",
                    "La diffusion se fait en Multicast et non en Broadcast",
                    "Les mises-à-jour sont retransmises immédiatement aux voisins",
                    "PARTIE 4"
                  ],
                  "images": []
                },
                {
                  "num": 255,
                  "title": "Fonctionnement du routage à état de liaison",
                  "text": [
                    "02 - Routage dynamique",
                    "Fonctionnement du routage à état de liaison",
                    "L’information transmise vers un routeur ne contient plus des destinations associées à des coûts, mais des descriptions de liaisons. Chaque description contient",
                    "L’adresse IP du réseau",
                    "L’identifiant du routeur qui y donne accès",
                    "La nature de la liaison (Ethernet, PPP, …)",
                    "Un coût d’accès, défini en fonction du protocole",
                    "Un état (actif, éteint, …)",
                    "Les descriptions sont communes à tous les routeurs",
                    "Chaque routeur génère ensuite sa propre table de routage à partir des descriptions qui le concernent.",
                    "PARTIE 4"
                  ],
                  "images": []
                },
                {
                  "num": 256,
                  "title": "Limites du routage à état de liaison",
                  "text": [
                    "02 - Routage dynamique",
                    "Limites du routage à état de liaison",
                    "Le routage à état de liaison réduit l’impact sur le réseau, mais possède 3 inconvénients par rapport au routage à vecteur de distance",
                    "Les calculs nécessitent une puissance de calcul et une mémoire conséquentes. Certains routeurs bas de gamme en sont incapables, le coût matériel peut donc être plus important",
                    "La granularité des mises-à-jour doit être bien configurée, pour éviter des changements en cascade à cause d’une simple microcoupure (si la durée est trop basse) ou une interruption de service prolongée (si la durée est trop haute)",
                    "La complexité de mise en œuvre est beaucoup plus importante que pour un protocole à vecteur de distance.",
                    "La prochaine section présente RIP, un protocole à vecteur de distance. Nous concluons ensuite ce chapitre avec la présentation d’OSPF, le protocole à état de liaison le plus utilisé.",
                    "PARTIE 4"
                  ],
                  "images": []
                },
                {
                  "num": 258,
                  "title": "Présentation de RIP",
                  "text": [
                    "02 - Routage dynamique",
                    "Présentation de RIP",
                    "RIP (Routing Information Protocol) est un protocole à vecteur de distance s’appuyant sur l’algorithme de Bellman-Ford",
                    "Cet algorithme calcule un plus court chemin dans un graphe orienté pondéré, c’est-à-dire avec un coût affecté à chaque liaison",
                    "RIP est principalement utilisé dans les réseaux de petite taille, pour éviter l’engorgement du réseau par la transmission de tables de routage trop importantes",
                    "Il existe 3 versions",
                    "RIP V1, introduit en juin 1988 par la RFC 1058, qui transmet les tables de routage en broadcast",
                    "RIPng pour le routage IPv6, formalisé en janvier 1997 par la RFC 2080.",
                    "RIPng utilise l’adresse Multicast FF02::9 en remplacement du broadcast",
                    "RIP V2, normalisé en 1998 par la RFC 2453, qui apporte les améliorations suivantes",
                    "Le support des masques de sous-réseau",
                    "L’utilisation de l’adresse Multicast 224.0.0.9 en remplacement du broadcast",
                    "L’authentification par mot de passe",
                    "En tant que protocole à vecteur de distance, RIP utilise la notion de coût. Pour RIP, le coût est le nombre de routeurs à traverser pour atteindre la destination",
                    "Au delà de 15, une route est considérée comme invalide. Cette valeur est largement inférieure au TTL (Time To Live) d’un paquet IP, ce qui en fait une limitation très importante à prendre en compte.",
                    "PARTIE 4"
                  ],
                  "images": []
                },
                {
                  "num": 259,
                  "title": "Mise en place de RIP",
                  "text": [
                    "02 - Routage dynamique",
                    "Mise en place de RIP",
                    "La mise en place de RIP commence par la configuration de chaque routeur, avec les étapes suivantes",
                    "Associer une IP à chaque interface (port) connectée à un sous-réseau.",
                    "Cela provoque l’initialisation de la table de routage avec les routes connectées",
                    "Définir les routes statiques éventuellement nécessaires, comme la route par défaut",
                    "Activer le protocole avec les commandes suivantes",
                    "router rip active RIP",
                    "network suivi de l’adresse du réseau de chaque sous-réseau connecté au routeur ajoute une destination possible pour les paquets et l’envoi en Multicast des informations",
                    "version 2 active la version 2 de RIP",
                    "no auto summary évite l’agrégation des sous-réseaux en réseaux de classe A, B ou C",
                    "Des commandes plus avancées peuvent être utilisées, comme :",
                    "timers basic , qui permet d’ajuster les temps avant d’envoyer des messages RIP",
                    "passive-interface suivi du nom de l’interface, qui supprime l’envoi d’informations RIP vers cette interface",
                    "Cette commande est notamment utile si le sous-réseau ne contient que des switch et des terminaux.",
                    "PARTIE 4"
                  ],
                  "images": []
                },
                {
                  "num": 260,
                  "title": "Fonctionnement de RIPV2",
                  "text": [
                    "02 - Routage dynamique",
                    "Fonctionnement de RIPV2",
                    "Chaque fois qu’un routeur diffuse sa table de routage (par défaut, toutes les 30 secondes), chaque routeur destinataire examine les éléments reçus",
                    "Pour chaque entrée de la table reçue",
                    "la valeur de coût est incrémentée de 1, pour tenir compte de la liaison vers le routeur ayant transmis l’information",
                    "si la destination est nouvelle, l’entrée est ajoutée",
                    "si la destination est déjà existante, l’entrée est remplacée si le coût est moindre",
                    "Avec cette méthode, si R1 doit passer par R2 et R3 pour atteindre R4, il faut 3 mises-à-jour pour que la route soit connue.",
                    "Cette lenteur de convergence est le problème principal de RIP, avec l’utilisation des ressources réseaux.",
                    "PARTIE 4"
                  ],
                  "images": [
                    "image116.png"
                  ]
                },
                {
                  "num": 261,
                  "title": "Gestion des pannes",
                  "text": [
                    "02 - Routage dynamique",
                    "Gestion des pannes",
                    "Nous avons vu que lorsqu’un routeur reçoit une table de routage, il met-à-jour une entrée si le coût associé pour une destination connue est plus petit",
                    "Une exception à cette règle est que si un routeur augmente subitement le coût d’une route existante, le routeur recevant va accepter cette information",
                    "En cas de panne, la valeur de 16 (>15, donc indiquant une route inaccessible) sera acceptée puis propagée aux routeurs suivants",
                    "Le temps de convergence reste le problème principale pour la gestion des pannes, chaque routeur recevant l’information plus tardivement en fonction de son éloignement",
                    "Un second mécanisme de gestion des pannes utilise un compteur de temps : si aucune mise-à-jour n’est reçue pour une route après un temps déterminé, la route est supprimée.",
                    "PARTIE 4"
                  ],
                  "images": [
                    "image117.png"
                  ]
                },
                {
                  "num": 262,
                  "title": "Gestion des boucles",
                  "text": [
                    "02 - Routage dynamique",
                    "Gestion des boucles",
                    "L’algorithme de Bellman-Ford est sensible aux boucles et peut rapidement faire converger une valeur à 16, rendant une interface inaccessible",
                    "Pour éviter cela, RIPv2 incorpore des mécanismes de protection, dont les principaux sont",
                    "Le Count to Infinity : si une valeur atteint 16, le compte s’arrête, 16 indiquant une route hors service",
                    "Le split horizon : les routes apprises sont diffusées à tous les participants sauf à l’interface ayant fourni la valeur",
                    "Le poison reverse : les informations apprises sont diffusées vers l’émetteur avec une valeur infinie, pour empêcher leur prise en compte.",
                    "PARTIE 4"
                  ],
                  "images": [
                    "image118.png"
                  ]
                },
                {
                  "num": 263,
                  "title": "Bilan",
                  "text": [
                    "02 - Routage dynamique",
                    "Bilan",
                    "Le protocole RIP, dans sa version 2, est parfaitement exploitable pour un réseau de petite taille",
                    "Son avantage principal est la simplicité de mise en œuvre",
                    "Il souffre toutefois de 2 défauts qui le rendent impraticable pour des réseaux de grande taille",
                    "Une consommation excessive de ressources sur le réseau",
                    "Un temps de convergence important",
                    "Dans un contexte de réseau d’entreprise complexe, le protocole OSPF sera privilégié. Nous terminerons ce chapitre avec sa présentation.",
                    "PARTIE 4"
                  ],
                  "images": []
                }
              ]
            }
          ],
          "videoIds": [
            "zEL1LvVZN2w",
            "ajALmp1JTsI",
            "E1wJ12gEZSc",
            "AgEgL9HrViI",
            "3mhbC4zFRlQ",
            "rPvtfcsiDO0"
          ],
          "quizId": "q11"
        }
      ]
    }
  ],
  "videos": [
    {
      "id": "ti-4bkdi33Y",
      "ep": 0,
      "title": "Introduction",
      "fullTitle": "EP0 - Introduction"
    },
    {
      "id": "iT1mJwbygq0",
      "ep": 1,
      "title": "Introduction aux réseaux",
      "fullTitle": "EP01-Introduction aux réseaux"
    },
    {
      "id": "s-SZSdI3Mag",
      "ep": 2,
      "title": "- Hub",
      "fullTitle": "EP02-- Hub"
    },
    {
      "id": "37FH8j5Hr9g",
      "ep": 3,
      "title": "-Concentrateur(Hub)",
      "fullTitle": "EP03--Concentrateur(Hub)"
    },
    {
      "id": "QCCCEEAH4ho",
      "ep": 4,
      "title": "-commutateur(Switch)",
      "fullTitle": "EP04--commutateur(Switch)"
    },
    {
      "id": "b4W0hQNDaGk",
      "ep": 5,
      "title": "Bridge",
      "fullTitle": "EP05 - Bridge"
    },
    {
      "id": "rUSMkh-Y56U",
      "ep": 6,
      "title": "Bandwidth and Bitrate",
      "fullTitle": "EP06 - Bandwidth and Bitrate"
    },
    {
      "id": "Hjwr_ZLlVfE",
      "ep": 7,
      "title": "Topologie en bus",
      "fullTitle": "EP07 - Topologie en bus"
    },
    {
      "id": "UjdTbJs3_Bc",
      "ep": 8,
      "title": "Topologie en Anneau",
      "fullTitle": "EP08 - Topologie en Anneau"
    },
    {
      "id": "RUkeMoed65M",
      "ep": 9,
      "title": "Topologie en étoile",
      "fullTitle": "EP09 - Topologie en étoile"
    },
    {
      "id": "mcsMQPNgy0Q",
      "ep": 10,
      "title": "modèle OSI - partie 1",
      "fullTitle": "EP10 - modèle OSI - partie 1"
    },
    {
      "id": "g9sCxLou0Dk",
      "ep": 11,
      "title": "OSI Model - Part 2",
      "fullTitle": "EP11 - OSI Model - Part 2"
    },
    {
      "id": "AJbIXpGuY6Y",
      "ep": 12,
      "title": "Modèle TCP/IP",
      "fullTitle": "EP12 - Modèle TCP/IP"
    },
    {
      "id": "REH1QlhFyyU",
      "ep": 13,
      "title": "Supports de transmission: Câble en Cuivre",
      "fullTitle": "EP13 - Supports de transmission: Câble en Cuivre"
    },
    {
      "id": "rIkif5bMkTQ",
      "ep": 14,
      "title": "Transmission media: straight-through and crossover UTP cables",
      "fullTitle": "EP14 - Transmission media: straight-through and crossover UTP cables"
    },
    {
      "id": "0p8pklfaJ7o",
      "ep": 15,
      "title": "Supports de transmission: Fibre optique",
      "fullTitle": "EP15 - Supports de transmission: Fibre optique"
    },
    {
      "id": "gotkLhbKkPs",
      "ep": 16,
      "title": "Supports de transmission: ondes électromagnétiques (réseaux sans fils)",
      "fullTitle": "EP16 - Supports de transmission: ondes électromagnétiques (réseaux sans fils)"
    },
    {
      "id": "z4Oy_-NJpvQ",
      "ep": 17,
      "title": "Adressage IPv4 Partie 1",
      "fullTitle": "EP17 - Adressage IPv4 Partie 1"
    },
    {
      "id": "Rbhd2_BLqMA",
      "ep": 18,
      "title": "Adressage IPv4 Partie 2",
      "fullTitle": "EP18 - Adressage IPv4 Partie 2"
    },
    {
      "id": "wO4TvicVz1A",
      "ep": 19,
      "title": "Adressage IPv4: Exercice",
      "fullTitle": "EP19 - Adressage IPv4: Exercice"
    },
    {
      "id": "AEMo3SSj1uU",
      "ep": 20,
      "title": "IPv4 Addressing Part 3 + Exercise",
      "fullTitle": "EP20 - IPv4 Addressing Part 3 + Exercise"
    },
    {
      "id": "PpMqGag9UTI",
      "ep": 21,
      "title": "Adressage IPv4 partie 4 + exercice",
      "fullTitle": "EP21 - Adressage IPv4 partie 4 + exercice"
    },
    {
      "id": "gwWwJqhLnls",
      "ep": 22,
      "title": "Adressage IPv4 partie 5 + exercice",
      "fullTitle": "EP22 - Adressage IPv4 partie 5 + exercice"
    },
    {
      "id": "EGxmwvzIVZ0",
      "ep": 23,
      "title": "Subnetting IPv4 partie 1",
      "fullTitle": "EP23 - Subnetting IPv4 partie 1"
    },
    {
      "id": "n3XbQjTQvPo",
      "ep": 24,
      "title": "Subnetting IPv4 partie 2",
      "fullTitle": "EP24 - Subnetting IPv4 partie 2"
    },
    {
      "id": "-P3SKwBSGCc",
      "ep": 25,
      "title": "IPv4 Subnetting Part 3",
      "fullTitle": "EP25 - IPv4 Subnetting Part 3"
    },
    {
      "id": "cUKrN03SYcU",
      "ep": 26,
      "title": "Subnetting IPv4: Exercice",
      "fullTitle": "EP26 - Subnetting IPv4: Exercice"
    },
    {
      "id": "jLQSmstVFl0",
      "ep": 27,
      "title": "Subnetting IPv4: Exercice 2",
      "fullTitle": "EP27 - Subnetting IPv4: Exercice 2"
    },
    {
      "id": "XuWPmGw52q0",
      "ep": 28,
      "title": "VLSM partie 1",
      "fullTitle": "EP28 - VLSM partie 1"
    },
    {
      "id": "guYOztgFga4",
      "ep": 29,
      "title": "VLSM partie 2",
      "fullTitle": "EP29 - VLSM partie 2"
    },
    {
      "id": "EkeY-yAirTI",
      "ep": 30,
      "title": "VLSM partie 3",
      "fullTitle": "EP30 - VLSM partie 3"
    },
    {
      "id": "GWlScfrcO6I",
      "ep": 31,
      "title": "VLSM Exercice",
      "fullTitle": "EP31 - VLSM Exercice"
    },
    {
      "id": "19pkGaOuf-A",
      "ep": 32,
      "title": "IPv6 partie 1",
      "fullTitle": "EP32 - IPv6 partie 1"
    },
    {
      "id": "L0iRc38JSe0",
      "ep": 33,
      "title": "IPv6: Exercice 1",
      "fullTitle": "EP33 - IPv6: Exercice 1"
    },
    {
      "id": "Gac5nJ5AWwA",
      "ep": 34,
      "title": "IPv6: Exercice 2",
      "fullTitle": "EP34 - IPv6: Exercice 2"
    },
    {
      "id": "e2cCu45o8x0",
      "ep": 35,
      "title": "IPv6 Part 2",
      "fullTitle": "EP35 - IPv6 Part 2"
    },
    {
      "id": "J09HzRTQ__o",
      "ep": 36,
      "title": "IPv6 partie 3",
      "fullTitle": "EP36 - IPv6 partie 3"
    },
    {
      "id": "SlbBvbOO8So",
      "ep": 37,
      "title": "IPv6 partie 4",
      "fullTitle": "EP37 - IPv6 partie 4"
    },
    {
      "id": "yh-fqkXpWyM",
      "ep": 38,
      "title": "IPv6 partie 5",
      "fullTitle": "EP38 - IPv6 partie 5"
    },
    {
      "id": "U5V38XS-K6s",
      "ep": 39,
      "title": "IPv6 partie 6",
      "fullTitle": "EP39 - IPv6 partie 6"
    },
    {
      "id": "1SprrDVjFH0",
      "ep": 40,
      "title": "Subnetting IPv6",
      "fullTitle": "EP40 - Subnetting IPv6"
    },
    {
      "id": "eHe-SdIneh0",
      "ep": 41,
      "title": "- Protocole ICMP (Ping)",
      "fullTitle": "EP41-- Protocole ICMP (Ping)"
    },
    {
      "id": "YXmtsCUtN-w",
      "ep": 42,
      "title": "Protocole DHCP",
      "fullTitle": "EP42 - Protocole DHCP"
    },
    {
      "id": "rmkhKYvkDmw",
      "ep": 43,
      "title": "Protocole DNS",
      "fullTitle": "EP43 - Protocole DNS"
    },
    {
      "id": "odDx3e6rkwg",
      "ep": 44,
      "title": "TP DHCP et DNS",
      "fullTitle": "EP44 - TP DHCP et DNS"
    },
    {
      "id": "XHNwgmmqWjo",
      "ep": 45,
      "title": "Protocoles des emails (SMTP, POP, IMAP)",
      "fullTitle": "EP45 - Protocoles des emails (SMTP, POP, IMAP)"
    },
    {
      "id": "s7sP6O2EvCo",
      "ep": 46,
      "title": "Composantes d'un routeur",
      "fullTitle": "EP46 - Composantes d'un routeur"
    },
    {
      "id": "LD4F3fIuIDo",
      "ep": 47,
      "title": "Configuration de base d'un routeur.",
      "fullTitle": "EP47 - Configuration de base d'un routeur."
    },
    {
      "id": "OW_SSioX9H4",
      "ep": 48,
      "title": "Configuration de base d'un routeur -suite-",
      "fullTitle": "EP48 - Configuration de base d'un routeur -suite-"
    },
    {
      "id": "JPxmtzQUVDk",
      "ep": 49,
      "title": "Accès à distance par telnet",
      "fullTitle": "EP49 - Accès à distance par telnet"
    },
    {
      "id": "6TFl93LGNPM",
      "ep": 50,
      "title": "Accès à distance par SSH",
      "fullTitle": "EP50 - Accès à distance par SSH"
    },
    {
      "id": "LVPLv0PQUqA",
      "ep": 51,
      "title": "SSH vs Telnet (démonstration GNS3)",
      "fullTitle": "EP51 - SSH vs Telnet (démonstration GNS3)"
    },
    {
      "id": "6A5lt6uKZVI",
      "ep": 52,
      "title": "Configurer une interface loopback",
      "fullTitle": "EP52 - Configurer une interface loopback"
    },
    {
      "id": "XLrPNq5H7Dc",
      "ep": 53,
      "title": "Processus de démarrage d'un IOS pour un switch",
      "fullTitle": "EP53 - Processus de démarrage d'un IOS pour un switch"
    },
    {
      "id": "aS0gelqZjO4",
      "ep": 54,
      "title": "IVR Configuration",
      "fullTitle": "EP54 - IVR Configuration"
    },
    {
      "id": "UeNa1FAQGc0",
      "ep": 55,
      "title": "Configurer le paramètre duplex",
      "fullTitle": "EP55 - Configurer le paramètre duplex"
    },
    {
      "id": "XH7ZCAOMR0c",
      "ep": 56,
      "title": "Auto-MDIX et Speed",
      "fullTitle": "EP56 - Auto-MDIX et Speed"
    },
    {
      "id": "D_vARYQECss",
      "ep": 57,
      "title": "Concepts de commutation",
      "fullTitle": "EP57 - Concepts de commutation"
    },
    {
      "id": "kugm8ChDhNI",
      "ep": 58,
      "title": "Store and Forward vs Cut Through",
      "fullTitle": "EP58 - Store and Forward vs Cut Through"
    },
    {
      "id": "2kEjilW9xMY",
      "ep": 59,
      "title": "CCNA2 - Domain de collision vs Domain de diffusion",
      "fullTitle": "EP59 - CCNA2 - Domain de collision vs Domain de diffusion"
    },
    {
      "id": "oVBhjm4tbCY",
      "ep": 60,
      "title": "VLAN",
      "fullTitle": "EP60 - VLAN"
    },
    {
      "id": "IQ7YoXQiRdI",
      "ep": 61,
      "title": "Benefits of VLANs",
      "fullTitle": "EP61 - Benefits of VLANs"
    },
    {
      "id": "wzcUrlNRM1Y",
      "ep": 62,
      "title": "Types of VLANs",
      "fullTitle": "EP62 - Types of VLANs"
    },
    {
      "id": "UvWECVxvEe8",
      "ep": 63,
      "title": "Configurer les VLANs",
      "fullTitle": "EP63 - Configurer les VLANs"
    },
    {
      "id": "IGfucWK2Ys4",
      "ep": 64,
      "title": "Trunking Protocol(protocole d'agrégation des VLANs)",
      "fullTitle": "EP64 - Trunking Protocol(protocole d'agrégation des VLANs)"
    },
    {
      "id": "m7Kw7KTrU_8",
      "ep": 65,
      "title": "Configuration du trunk",
      "fullTitle": "EP65 - Configuration du trunk"
    },
    {
      "id": "PACo8KKlnd4",
      "ep": 66,
      "title": "VLAN Natif",
      "fullTitle": "EP66 - VLAN Natif"
    },
    {
      "id": "WKhtMU2uK6w",
      "ep": 67,
      "title": "Configuration de VLAN natif",
      "fullTitle": "EP67 - Configuration de VLAN natif"
    },
    {
      "id": "suVO_hwzRf4",
      "ep": 68,
      "title": "Protocole DTP",
      "fullTitle": "EP68 - Protocole DTP"
    },
    {
      "id": "jVBZHSp7JtU",
      "ep": 69,
      "title": "Configuration du Protocole DTP",
      "fullTitle": "EP69 - Configuration du Protocole DTP"
    },
    {
      "id": "vGa0cW_rlgI",
      "ep": 70,
      "title": "Exercice VLAN",
      "fullTitle": "EP70 - Exercice VLAN"
    },
    {
      "id": "DcTbkJBqLdY",
      "ep": 71,
      "title": "Exercice 2 VLAN",
      "fullTitle": "EP71 - Exercice 2 VLAN"
    },
    {
      "id": "AmdfC5y096Y",
      "ep": 72,
      "title": "Exercice 3 VLAN",
      "fullTitle": "EP72 - Exercice 3 VLAN"
    },
    {
      "id": "8_1kCAiAzHQ",
      "ep": 73,
      "title": "Routage Statique partie 1",
      "fullTitle": "EP73 - Routage Statique partie 1"
    },
    {
      "id": "-hggyq2b3-A",
      "ep": 74,
      "title": "Routage Statique partie 2",
      "fullTitle": "EP74 - Routage Statique partie 2"
    },
    {
      "id": "BdkHjsV3ngo",
      "ep": 75,
      "title": "Routage Statique partie 3 : Exercice",
      "fullTitle": "EP75 - Routage Statique partie 3 : Exercice"
    },
    {
      "id": "dloJFnTV9fw",
      "ep": 76,
      "title": "Routage statique: distance Administrative",
      "fullTitle": "EP76 - Routage statique: distance Administrative"
    },
    {
      "id": "adTwdPia1VY",
      "ep": 77,
      "title": "Route par défaut",
      "fullTitle": "EP77 - Route par défaut"
    },
    {
      "id": "UgkNmBpfGj8",
      "ep": 78,
      "title": "Route par défaut: Exercice",
      "fullTitle": "EP78 - Route par défaut: Exercice"
    },
    {
      "id": "ASoWY1NpScI",
      "ep": 79,
      "title": "Routes récapitulatives (Route Summarization)",
      "fullTitle": "EP79 - Routes récapitulatives (Route Summarization)"
    },
    {
      "id": "_BQlOxxvhcA",
      "ep": 80,
      "title": "Routage dynamique",
      "fullTitle": "EP80 - Routage dynamique"
    },
    {
      "id": "zEL1LvVZN2w",
      "ep": 81,
      "title": "Routage RIP",
      "fullTitle": "EP81 - Routage RIP"
    },
    {
      "id": "ajALmp1JTsI",
      "ep": 82,
      "title": "Boucles de routage RIP",
      "fullTitle": "EP82 - Boucles de routage RIP"
    },
    {
      "id": "E1wJ12gEZSc",
      "ep": 83,
      "title": "Boucles de routage RIP - suite -",
      "fullTitle": "EP83 - Boucles de routage RIP - suite -"
    },
    {
      "id": "AgEgL9HrViI",
      "ep": 84,
      "title": "RIP TIMERS",
      "fullTitle": "EP84 - RIP TIMERS"
    },
    {
      "id": "3mhbC4zFRlQ",
      "ep": 85,
      "title": "RIP TIMERS démonstration sur GNS3",
      "fullTitle": "EP85 - RIP TIMERS démonstration sur GNS3"
    },
    {
      "id": "rPvtfcsiDO0",
      "ep": 86,
      "title": "Configuration RIPv2",
      "fullTitle": "EP86 - Configuration RIPv2"
    }
  ],
  "quizzes": [
    {
      "id": "q1",
      "chapterId": "p1c1",
      "title": "Les différents types de réseaux",
      "partId": "p1",
      "questions": [
        {
          "question": "Quel outil permet de simuler un réseau tout en minimisant la mémoire utilisée ?",
          "options": [
            "Excel",
            "GNS3",
            "Cisco Packet Tracer"
          ],
          "answer": [
            2
          ],
          "slide": 9
        },
        {
          "question": "Quelle catégorie fait référence à un découpage fonctionnel ?",
          "options": [
            "Extranet",
            "WAN",
            "Architecture 2-tiers"
          ],
          "answer": [
            0
          ],
          "slide": 15
        },
        {
          "question": "Quelle topologie dépend d’un équipement central ?",
          "options": [
            "Bus",
            "Étoile",
            "Point à point",
            "Mesh"
          ],
          "answer": [
            1
          ],
          "slide": 23
        },
        {
          "question": "Le réseau en maille est :",
          "options": [
            "Coûteux",
            "Peu fiable",
            "Le plus utilisé dans un LAN"
          ],
          "answer": [
            0
          ],
          "slide": 24
        },
        {
          "question": "Le BYOD permet :",
          "options": [
            "De scanner les transferts sur un réseau",
            "D’intégrer des équipements personnels dans un réseau",
            "De retransmettre une donnée en cas d’erreur"
          ],
          "answer": [
            1
          ],
          "slide": 30
        },
        {
          "question": "Le cloud computing :",
          "options": [
            "Utilise le refroidissement des nuages",
            "Est une clé USB qui augmente la capacité de calculs",
            "Est un ensemble de services gérés par des prestataires externes"
          ],
          "answer": [
            2
          ],
          "slide": 31
        }
      ]
    },
    {
      "id": "q2",
      "chapterId": "p1c2",
      "title": "Les réseaux locaux",
      "partId": "p1",
      "questions": [
        {
          "question": "Par quoi sont causées les collisions",
          "options": [
            "Par 2 équipements qui communiquent en même temps",
            "Par une vitesse excessive",
            "Par une rupture de câble"
          ],
          "answer": [
            0
          ],
          "slide": 51
        },
        {
          "question": "Un réseau local est associé à quelle catégorie ?",
          "options": [
            "PAN",
            "WAN",
            "LAN"
          ],
          "answer": [
            2
          ],
          "slide": 36
        },
        {
          "question": "Une adresse MAC est une adresse",
          "options": [
            "Logique",
            "Physique",
            "Temporaire"
          ],
          "answer": [
            1
          ],
          "slide": 43
        },
        {
          "question": "Le connecteur le plus courant en Ethernet est",
          "options": [
            "USB C",
            "RJ 45",
            "IEEE34"
          ],
          "answer": [
            1
          ],
          "slide": 39
        },
        {
          "question": "Quel équipement crée un canal virtuel pour chaque communication pour éviter les collisions ?",
          "options": [
            "Le concentrateur",
            "Le commutateur",
            "La carte réseau"
          ],
          "answer": [
            1
          ],
          "slide": 49
        },
        {
          "question": "Un point d’accès WIFI fonctionne",
          "options": [
            "En half-duplex",
            "En full-duplex",
            "En wi-duplex"
          ],
          "answer": [
            0
          ],
          "slide": 51
        }
      ]
    },
    {
      "id": "q3",
      "chapterId": "p1c4",
      "title": "Les systèmes numériques",
      "partId": "p1",
      "questions": [
        {
          "question": "Le support de transmission le plus utiliser dans les réseaux locaux :",
          "options": [
            "Câble à paire torsadée",
            "Câble coaxial",
            "Fibre optique"
          ],
          "answer": [
            0
          ],
          "slide": 66
        },
        {
          "question": "La fibre optique permet la transmission de :",
          "options": [
            "la lumière",
            "des signaux électriques",
            "ondes radio"
          ],
          "answer": [
            0
          ],
          "slide": 69
        },
        {
          "question": "La transmission sans fil peut être effectuée via :",
          "options": [
            "des ondes radio",
            "des micro-ondes",
            "l’infrarouge",
            "Tout les réponses sont vrais"
          ],
          "answer": [
            3
          ],
          "slide": 76
        },
        {
          "question": "Sous quel format sont transmis les données physiquement ?",
          "options": [
            "En binaire, électriquement ou optiquement",
            "En décimal, par modulation de fréquence",
            "En hexadécimal, par modulation d’amplitude"
          ],
          "answer": [
            0
          ],
          "slide": 79
        },
        {
          "question": "Le système hexadécimal permet",
          "options": [
            "De mieux représenter les échanges physiques",
            "De représenter un nombre de manière plus concise",
            "De représenter une adresse IPv4"
          ],
          "answer": [
            1
          ],
          "slide": 81
        },
        {
          "question": "Les octets d’une adresse IPv4 sont séparés",
          "options": [
            "Par un point",
            "Par un double-point",
            "Par un point virgule"
          ],
          "answer": [
            0
          ],
          "slide": 129
        }
      ]
    },
    {
      "id": "q4",
      "chapterId": "p2c1",
      "title": "Les modèles OSI et TCP/IP",
      "partId": "p2",
      "questions": [
        {
          "question": "La couche physique est responsable du ______?",
          "options": [
            "Codage en ligne",
            "Codage de canal",
            "Modulation",
            "Tout les réponses sont vrais"
          ],
          "answer": [
            3
          ],
          "slide": 95
        },
        {
          "question": "Laquelle des tâches suivantes n’est pas effectuée par la couche liaison de données?",
          "options": [
            "Contrôle d’erreur",
            "Contrôle de flux",
            "Codage de canal"
          ],
          "answer": [
            2
          ],
          "slide": 94
        },
        {
          "question": "La couche réseau concerne les _______?",
          "options": [
            "bits",
            "trames",
            "packets"
          ],
          "answer": [
            2
          ],
          "slide": 93
        },
        {
          "question": "Lequel des éléments suivants est un protocole de liaison de données?",
          "options": [
            "Ethernet",
            "Protocole point à point",
            "HDLC",
            "Tout les réponses sont vrais"
          ],
          "answer": [
            3
          ],
          "slide": 94
        },
        {
          "question": "Lequel des éléments suivants n’est pas une fonction de la couche réseau?",
          "options": [
            "routage",
            "inter-réseaux",
            "contrôle de la congestion",
            "Aucune de ces réponses n’est vraie."
          ],
          "answer": [
            3
          ],
          "slide": 93
        },
        {
          "question": "Quelle couche fournit les services à l’utilisateur?",
          "options": [
            "Couche Application",
            "Couche Session",
            "Couche Présentation"
          ],
          "answer": [
            0
          ],
          "slide": 103
        }
      ]
    },
    {
      "id": "q5",
      "chapterId": "p2c2",
      "title": "Comprendre la commutation Ethernet",
      "partId": "p2",
      "questions": [
        {
          "question": "Dans quel couche du modèle OSI s’effectue la commutation ?",
          "options": [
            "Couche 1 (physique)",
            "Couche 2 (liaison)",
            "Couche 3 (réseau)"
          ],
          "answer": [
            1
          ],
          "slide": 94
        },
        {
          "question": "Quel équipement réalise la commutation ?",
          "options": [
            "Le hub",
            "Le switch",
            "Le routeur"
          ],
          "answer": [
            1
          ],
          "slide": 116
        },
        {
          "question": "Quel équipement élimine les situations de collision ?",
          "options": [
            "Le hub",
            "Le point d’accès WIFI",
            "Le switch"
          ],
          "answer": [
            2
          ],
          "slide": 120
        },
        {
          "question": "Quelle adresse MAC est renvoyée par ARP si le destinataire est sur un sous-réseau différent de l’hôte ?",
          "options": [
            "L’adresse de l’hôte lui-même",
            "L’adresse du routeur",
            "Une réponse vide est renvoyée"
          ],
          "answer": [
            1
          ],
          "slide": 157
        },
        {
          "question": "Quel est le rôle de CSMA/CD ?",
          "options": [
            "Empêcher les collisions",
            "Avertir d’une collision",
            "Enregistrer les collisions"
          ],
          "answer": [
            1
          ],
          "slide": 120
        },
        {
          "question": "Quel est le rôle de CSMA/CA ?",
          "options": [
            "Empêcher les collisions",
            "Avertir d’une collision",
            "Enregistrer les collisions"
          ],
          "answer": [
            0
          ],
          "slide": 120
        }
      ]
    },
    {
      "id": "q6",
      "chapterId": "p2c3",
      "title": "L’adressage IP",
      "partId": "p2",
      "questions": [
        {
          "question": "Les 4 octets de l’adresse IP consiste de l’_________?",
          "options": [
            "adresse réseau",
            "adresse de l’hôte",
            "adresse réseau et adresse hôte"
          ],
          "answer": [
            2
          ],
          "slide": 130
        },
        {
          "question": "Quelle est la longueur de l’adresse IPv4 ?",
          "options": [
            "8 bits",
            "16 bits",
            "32 bits",
            "48 bits"
          ],
          "answer": [
            2
          ],
          "slide": 129
        },
        {
          "question": "Identifiez parmi les adresse IP suivants ceux qui appartiennent à la classe A.",
          "options": [
            "129.10.10.245",
            "128.10.10.245",
            "121.10.10.245"
          ],
          "answer": [
            2
          ],
          "slide": 137
        },
        {
          "question": "IPv6 résout quel problème principal ?",
          "options": [
            "Le manque de champs dans l’en-tête IPv4",
            "La pénurie d’adresses IPv4 publiques",
            "Les collisions sur un réseau WIFI"
          ],
          "answer": [
            1
          ],
          "slide": 130
        },
        {
          "question": "Un réseau de classe B correspond à quel CIDR ?",
          "options": [
            "/8",
            "/16",
            "/24"
          ],
          "answer": [
            1
          ],
          "slide": 137
        },
        {
          "question": "Que permet VLSM ?",
          "options": [
            "De doubler la vitesse du flux",
            "De créer des communications full duplex en WIFI",
            "De créer des sous-réseaux de taille variable"
          ],
          "answer": [
            2
          ],
          "slide": 145
        }
      ]
    },
    {
      "id": "q7",
      "chapterId": "p2c4",
      "title": "Protocoles et services réseau",
      "partId": "p2",
      "questions": [
        {
          "question": "Comment s’appelle le client DNS ?",
          "options": [
            "Gestionnaire DNS",
            "Contrôleur DNS",
            "Résolveur DNS"
          ],
          "answer": [
            2
          ],
          "slide": 153
        },
        {
          "question": "Lequel des périphériques suivants attribut les adresses IP aux hôtes ?",
          "options": [
            "Serveur DHCP",
            "Serveur DNS",
            "Serveur FTP"
          ],
          "answer": [
            0
          ],
          "slide": 154
        },
        {
          "question": "ICMP est principalement utilisé pour _______?",
          "options": [
            "les fonctions d’erreur et de diagnostic",
            "l’adressage",
            "expédition"
          ],
          "answer": [
            0
          ],
          "slide": 159
        },
        {
          "question": "Choisissez le numéro de port du FTP.",
          "options": [
            "80",
            "20",
            "23",
            "21"
          ],
          "answer": [
            3
          ],
          "slide": 155
        },
        {
          "question": "Identifiez le protocole principalement utilisé pour charger des pages web?",
          "options": [
            "DNS",
            "HTML",
            "HTTP",
            "FTP"
          ],
          "answer": [
            2
          ],
          "slide": 152
        },
        {
          "question": "Quelle est la différence entre Telnet et SSH",
          "options": [
            "Telnet s’utilise avec Windows et SSH avec Linux",
            "Telnet n’a pas besoin de mot de passe",
            "Telnet ne crypte pas les communications"
          ],
          "answer": [
            2
          ],
          "slide": 161
        }
      ]
    },
    {
      "id": "q8",
      "chapterId": "p3c2",
      "title": "Mise en place d’un réseau LAN",
      "partId": "p3",
      "questions": [
        {
          "question": "Quel objectif est commun à la conception, l’optimisation et le dépannage ?",
          "options": [
            "Réduire les coûts",
            "Offrir le meilleur service à l’utilisateur",
            "Assurer le suivi d’un réseau existant"
          ],
          "answer": [
            1
          ],
          "slide": 190
        },
        {
          "question": "Pourquoi est-il intéressant de sélectionner un seul constructeur ?",
          "options": [
            "TCP/IP n’est pas interopérable",
            "Pour ne pas s’encombrer de plusieurs catalogues",
            "Pour disposer de fonctionnalités propriétaires spécifiques"
          ],
          "answer": [
            2
          ],
          "slide": 197
        },
        {
          "question": "Par quoi débute la phase de conception?",
          "options": [
            "Le choix d’un constructeur",
            "La création d’un diagramme de réseau",
            "L’analyse du besoin"
          ],
          "answer": [
            2
          ],
          "slide": 179
        },
        {
          "question": "Que fournit ITIL ?",
          "options": [
            "Un ensemble de bonnes pratiques",
            "Une liste d’outils",
            "Un comparatif des meilleurs matériels"
          ],
          "answer": [
            0
          ],
          "slide": 195
        },
        {
          "question": "En cas de panne, qu’est-ce qui est le plus important ?",
          "options": [
            "Rétablir le système de manière optimale",
            "Cacher l’information aux clients",
            "Rétablir les services au plus vite"
          ],
          "answer": [
            2
          ],
          "slide": 197
        },
        {
          "question": "Quelle optimisation doit être menée en dernier recours ?",
          "options": [
            "La mise en place d’un système de surveillance du réseau",
            "La segmentation du réseau",
            "L’achat de nouvelles capacités"
          ],
          "answer": [
            2
          ],
          "slide": 190
        }
      ]
    },
    {
      "id": "q9",
      "chapterId": "p3c3",
      "title": "Mise en œuvre des VLAN",
      "partId": "p3",
      "questions": [
        {
          "question": "Quel élément est modifié par la mise en place de VLAN ?",
          "options": [
            "Le domaine de collision",
            "Le domaine de diffusion",
            "Le masque de sous-réseau"
          ],
          "answer": [
            1
          ],
          "slide": 122
        },
        {
          "question": "Que permet un switch de niveau 3 ?",
          "options": [
            "L’activation des VLAN",
            "La communication par paquets entre les VLAN",
            "La communication par trames entre les VLAN"
          ],
          "answer": [
            1
          ],
          "slide": 207
        },
        {
          "question": "Que permet le protocole 802.1Q ?",
          "options": [
            "L’activation des VLAN",
            "Le partage entre 2 switch sur un seul lien physique",
            "La communication par trames entre les VLAN"
          ],
          "answer": [
            1
          ],
          "slide": 206
        },
        {
          "question": "Quelle commande configure une interface comme port d’agrégation ?",
          "options": [
            "switchport mode dynamic-auto",
            "switchport mode trunk",
            "switchport mode access"
          ],
          "answer": [
            1
          ],
          "slide": 215
        },
        {
          "question": "Quel changement effectue le trunking 802.1Q sur un en-tête de trame Ethernet ?",
          "options": [
            "Encapsulation de la trame originale dans une autre",
            "Ajout d’un en-tête de 4 octets",
            "Modification de l’adresse MAC"
          ],
          "answer": [
            1
          ],
          "slide": 208
        },
        {
          "question": "Quelle commande active le port ?",
          "options": [
            "activate",
            "no shut",
            "end"
          ],
          "answer": [
            1
          ],
          "slide": 212
        }
      ]
    },
    {
      "id": "q10",
      "chapterId": "p4c1",
      "title": "Fonctionnement du routage",
      "partId": "p4",
      "questions": [
        {
          "question": "Comment est déterminé le chemin d’un paquet IP ?",
          "options": [
            "Il est calculé en amont",
            "Chaque étape est définie par le routeur courant",
            "Le chemin est aléatoire"
          ],
          "answer": [
            1
          ],
          "slide": 224
        },
        {
          "question": "Comment sont transmis les paquets d’un routeur à l’autre ?",
          "options": [
            "Le paquet est transmis directement",
            "Le paquet est encapsulé dans une trame",
            "Le paquet est décapsulé dans un segment"
          ],
          "answer": [
            1
          ],
          "slide": 226
        },
        {
          "question": "Quel équipement permet de filtrer le trafic en fonction de règles sur les connexion entrantes et sortantes ?",
          "options": [
            "Le routeur",
            "Le système de prévention d’intrusion (IPS)",
            "Le pare-feu"
          ],
          "answer": [
            2
          ],
          "slide": 236
        },
        {
          "question": "Quelles routes sont ajoutées automatiquement à la table de routage ?",
          "options": [
            "Les routes statiques",
            "Les routes connectées",
            "Les routes par défaut"
          ],
          "answer": [
            1
          ],
          "slide": 240
        },
        {
          "question": "Quelle commande permet d’afficher la table de routage ?",
          "options": [
            "show routing table",
            "show ip table",
            "show ip route"
          ],
          "answer": [
            2
          ],
          "slide": 244
        },
        {
          "question": "Que peut-on utiliser pour indiquer le chemin à suivre en routage statique avec la commande ip route ?",
          "options": [
            "L’adresse de destination",
            "Le nom de l’interface",
            "L’adresse MAC de l’interface"
          ],
          "answer": [
            1
          ],
          "slide": 244
        }
      ]
    },
    {
      "id": "q11",
      "chapterId": "p4c2",
      "title": "Le routage dynamique",
      "partId": "p4",
      "questions": [
        {
          "question": "Lequel des énoncés ci-dessous décrit mieux le routage dynamique ?",
          "options": [
            "Le routage est ajusté automatiquement en fonction du trafic réseau ou des changements de topologie.",
            "Le routage est géré par des serveur RARP",
            "Le routage repose sur le fait qu’il n’existe qu’un seul chemin entre deux points.",
            "Le routage est configuré de manière explicite"
          ],
          "answer": [
            0
          ],
          "slide": 255
        },
        {
          "question": "Quelles sont les fonctions des protocoles de routage dynamique ? (Choisissez deux réponses.)",
          "options": [
            "Mettre à jour les tables de routage",
            "Minimiser la surcharge de routage",
            "Éviter d'exposer des informations réseau",
            "Détecter le réseau",
            "Choisir le chemin spécifié par l'administrateur"
          ],
          "answer": [
            0,
            3
          ],
          "slide": 252
        },
        {
          "question": "Quel est l‘inconvénient de l'utilisation des protocoles de routage dynamique",
          "options": [
            "La complexité de leur configuration augmente à mesure que la taille du réseau évolué",
            "Ils nécessitent l'intervention d'un administrateur en cas de modification du chemin de trafic",
            "Ils envoient des messages non sécurisées par défaut concernant l‘ état du réseau"
          ],
          "answer": [
            2
          ],
          "slide": 256
        },
        {
          "question": "Quels protocoles de routage ne supportent pas les masques de sous‐réseau de longueur variable (VLSM) ?",
          "options": [
            "Rip v1",
            "OSPF"
          ],
          "answer": [
            0
          ],
          "slide": 258
        },
        {
          "question": "Quel protocole de routage se limite a la mise en œuvre de réseau de petite taille en raison de son inadéquation aux réseaux de grande taille?",
          "options": [
            "OSPF",
            "RIP",
            "EIGRP"
          ],
          "answer": [
            1
          ],
          "slide": 258
        }
      ]
    }
  ]
};
