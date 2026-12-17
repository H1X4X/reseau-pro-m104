/* ============================================================
   Réseau Pro — Pack Examen : banque de questions originale
   et flashcards. Chargé avant js/app.js.
   ============================================================ */
window.PREMIUM = {
  questions: [
    /* ---------- Partie 1 · Chapitre 1 : Les différents types de réseaux ---------- */
    {
      id: 'x01', chapterId: 'p1c1', slide: 19,
      question: 'Quelle topologie relie directement deux terminaux sans équipement intermédiaire ?',
      options: ['Point-à-point', 'En bus', 'En étoile', 'En anneau'],
      answer: [0],
      explanation: 'La topologie point-à-point connecte directement 2 terminaux, par exemple un smartphone et un ordinateur reliés par un câble USB.'
    },
    {
      id: 'x02', chapterId: 'p1c1', slide: 23,
      question: 'Quel est l’inconvénient principal de la topologie en étoile ?',
      options: ['La panne de l’équipement central paralyse tout le réseau', 'Elle est impossible à faire évoluer', 'Elle oblige à crypter tout le trafic', 'Aucun : elle n’a aucun point de défaillance unique'],
      answer: [0],
      explanation: 'Tous les équipements dépendent de l’équipement central : s’il tombe en panne, plus personne ne peut communiquer.'
    },
    {
      id: 'x03', chapterId: 'p1c1', slide: 15,
      question: 'Quelle catégorie de réseau est réservée aux partenaires sélectionnés d’une organisation ?',
      options: ['L’intranet', 'L’extranet', 'Internet', 'Le PAN'],
      answer: [1],
      explanation: 'L’intranet est interne à l’organisation, l’extranet est ouvert à des partenaires autorisés, Internet est public.'
    },
    {
      id: 'x04', chapterId: 'p1c1', slide: 16,
      question: 'Selon le critère architectural, comment classe-t-on les réseaux ?',
      options: ['Selon la manière dont les applications répartissent présentation, traitement et gestion des données', 'Selon leur étendue géographique', 'Selon les services proposés et les restrictions d’accès', 'Selon la façon dont les équipements sont interconnectés'],
      answer: [0],
      explanation: 'Géographique = étendue, fonctionnel = services et restrictions, topologique = interconnexion, architectural = répartition des fonctions applicatives.'
    },
    {
      id: 'x05', chapterId: 'p1c1', slide: 24,
      question: 'Pourquoi la topologie maillée est-elle appréciée pour l’interconnexion des réseaux au niveau Internet ?',
      options: ['Parce qu’il n’existe aucun point de défaillance unique et que plusieurs chemins sont possibles', 'Parce qu’elle est la moins coûteuse à déployer', 'Parce qu’elle fonctionne sans adressage IP', 'Parce qu’elle repose sur un seul équipement central'],
      answer: [0],
      explanation: 'Chaque équipement peut être joint par plusieurs chemins : la panne d’un lien n’isole pas le réseau, mais le maillage complet coûte cher.'
    },

    /* ---------- Partie 1 · Chapitre 2 : Les réseaux locaux ---------- */
    {
      id: 'x06', chapterId: 'p1c2', slide: 38,
      question: 'Quelle norme IEEE correspond à Ethernet ?',
      options: ['IEEE 802.11', 'IEEE 802.3', 'IEEE 802.1Q', 'IEEE 802.15'],
      answer: [1],
      explanation: 'Ethernet est normalisé par l’IEEE sous la référence 802.3. 802.11 désigne le Wi-Fi et 802.1Q le marquage des VLAN.'
    },
    {
      id: 'x07', chapterId: 'p1c2', slide: 44,
      question: 'Combien de bits compose une adresse MAC ?',
      options: ['32 bits', '48 bits', '64 bits', '128 bits'],
      answer: [1],
      explanation: '48 bits : 24 bits pour l’identifiant du constructeur (OUI) et 24 bits pour l’adresse unique de la carte.'
    },
    {
      id: 'x08', chapterId: 'p1c2', slide: 45,
      question: 'Quelle adresse MAC utilise-t-on pour une trame de broadcast ?',
      options: ['00:00:00:00:00:00', 'FF:FF:FF:FF:FF:FF', '01:00:5E:00:00:01', 'L’adresse MAC de la passerelle'],
      answer: [1],
      explanation: 'Le broadcast est adressé à l’adresse dont les 48 bits sont à 1, soit FF:FF:FF:FF:FF:FF.'
    },
    {
      id: 'x09', chapterId: 'p1c2', slide: 50,
      question: 'Quel mode de commutation vérifie l’intégrité de chaque trame avant de la transmettre ?',
      options: ['Le mode direct (cut-through)', 'Le mode différé (store-and-forward)', 'Le mode mixte (fragment-free)', 'Le mode half-duplex'],
      answer: [1],
      explanation: 'Le mode store-and-forward contrôle la trame (FCS) avant de la retransmettre : plus lent, mais il évite de propager des trames erronées.'
    },
    {
      id: 'x10', chapterId: 'p1c2', slide: 51,
      question: 'Quel équipement ne fonctionne qu’en half-duplex ?',
      options: ['Le commutateur (switch)', 'Le concentrateur (hub)', 'Le routeur', 'La carte réseau Gigabit'],
      answer: [1],
      explanation: 'Un concentrateur répète le signal sur tous ses ports : il ne peut pas émettre et recevoir en même temps.'
    },

    /* ---------- Partie 1 · Chapitre 3 : Les supports de transmission ---------- */
    {
      id: 'x11', chapterId: 'p1c3', slide: 69,
      question: 'Pourquoi la fibre optique est-elle insensible aux interférences électromagnétiques ?',
      options: ['Parce qu’elle transmet la lumière et non des signaux électriques', 'Parce qu’elle est blindée par une gaine métallique', 'Parce qu’elle utilise la modulation de fréquence', 'Parce qu’elle est toujours enterrée'],
      answer: [0],
      explanation: 'La fibre transporte un signal lumineux : les perturbations électromagnétiques n’ont donc aucun effet sur elle.'
    },
    {
      id: 'x12', chapterId: 'p1c3', slide: 66,
      question: 'Quel est l’intérêt de torsader les deux brins d’une paire torsadée ?',
      options: ['Augmenter la vitesse de la lumière', 'Diminuer les interférences électriques', 'Supprimer totalement l’atténuation', 'Rendre le câble insensible au bruit'],
      answer: [1],
      explanation: 'La torsade réduit les interférences électromagnétiques, mais la paire torsadée reste sensible au bruit et sujette à l’atténuation.'
    },
    {
      id: 'x13', chapterId: 'p1c3', slide: 67,
      question: 'Quelle affirmation est vraie à propos du câble coaxial ?',
      options: ['Il est moins coûteux que la paire torsadée', 'Il est blindé et peu sensible aux interférences', 'Il ne transmet que des signaux lumineux', 'Il ne peut pas transporter plusieurs chaînes TV'],
      answer: [1],
      explanation: 'Le blindage du coaxial le protège des interférences, mais il coûte plus cher qu’une paire torsadée et craint les infiltrations d’eau.'
    },
    {
      id: 'x14', chapterId: 'p1c3', slide: 70,
      question: 'Quel est l’inconvénient de la fibre optique ?',
      options: ['Elle est très sensible aux interférences électromagnétiques', 'Son cœur est fragile et elle reste coûteuse', 'Elle génère des étincelles', 'Sa bande passante est très faible'],
      answer: [1],
      explanation: 'La fibre offre un très haut débit sur de longues distances, mais son cœur est fragile, elle craint l’humidité et son coût reste élevé.'
    },
    {
      id: 'x15', chapterId: 'p1c3', slide: 72,
      question: 'À quelle distance faut-il généralement installer des relais pour un faisceau hertzien ?',
      options: ['Tous les 50 km environ', 'Tous les 500 m', 'Tous les 5 km', 'Tous les 500 km'],
      answer: [0],
      explanation: 'À cause de la courbure de la Terre, des relais sont nécessaires en moyenne tous les 50 km pour régénérer le signal.'
    },

    /* ---------- Partie 1 · Chapitre 4 : Les systèmes numériques ---------- */
    {
      id: 'x16', chapterId: 'p1c4', slide: 79,
      question: 'Combien de bits compose un octet ?',
      options: ['4 bits', '8 bits', '16 bits', '32 bits'],
      answer: [1],
      explanation: 'Les bits sont regroupés par 8 pour former un octet, qui peut représenter une valeur de 0 à 255.'
    },
    {
      id: 'x17', chapterId: 'p1c4', slide: 80,
      question: 'Quelle est la valeur décimale du nombre binaire 11001010 ?',
      options: ['198', '202', '204', '210'],
      answer: [1],
      explanation: '128 + 64 + 8 + 2 = 202.'
    },
    {
      id: 'x18', chapterId: 'p1c4', slide: 79,
      question: 'Combien de valeurs différentes un octet peut-il représenter ?',
      options: ['8', '128', '255', '256'],
      answer: [3],
      explanation: 'Un octet code 2⁸ = 256 valeurs, de 0 à 255 inclus.'
    },
    {
      id: 'x19', chapterId: 'p1c4', slide: 81,
      question: 'Combien de bits représente un chiffre hexadécimal ?',
      options: ['2 bits', '4 bits', '8 bits', '16 bits'],
      answer: [1],
      explanation: 'Un chiffre hexadécimal correspond à 4 bits : deux chiffres suffisent donc pour écrire un octet.'
    },

    /* ---------- Partie 2 · Chapitre 1 : Modèles OSI et TCP/IP ---------- */
    {
      id: 'x20', chapterId: 'p2c1', slide: 87,
      question: 'Quelle organisation a développé le modèle OSI ?',
      options: ['L’IEEE', 'L’ISO', 'L’IETF', 'L’IANA'],
      answer: [1],
      explanation: 'Le modèle OSI a été développé par l’Organisation internationale de normalisation (ISO) à partir de la fin des années 1970.'
    },
    {
      id: 'x21', chapterId: 'p2c1', slide: 90,
      question: 'Quelle couche OSI gère le cryptage, l’encodage et la compression des données ?',
      options: ['La couche application', 'La couche présentation', 'La couche session', 'La couche transport'],
      answer: [1],
      explanation: 'La couche 6 (présentation) prépare les données pour le récepteur : cryptage, encodage et compression.'
    },
    {
      id: 'x22', chapterId: 'p2c1', slide: 92,
      question: 'Quel protocole de la couche transport privilégie la rapidité au détriment de la fiabilité ?',
      options: ['TCP', 'UDP', 'ICMP', 'ARP'],
      answer: [1],
      explanation: 'TCP est connecté et fiable ; UDP est non connecté et privilégie la simplicité et la rapidité.'
    },
    {
      id: 'x23', chapterId: 'p2c1', slide: 108,
      question: 'Quelles couches du modèle OSI sont regroupées dans la couche application de TCP/IP ?',
      options: ['Les couches 1, 2 et 3', 'Les couches 4 et 5', 'Les couches 5, 6 et 7', 'Les couches 6 et 7 uniquement'],
      answer: [2],
      explanation: 'TCP/IP regroupe les couches haute d’OSI (application, présentation, session) dans une seule couche application.'
    },
    {
      id: 'x24', chapterId: 'p2c1', slide: 109,
      question: 'Quel équipement est décrit comme un périphérique de couche 1 ?',
      options: ['Le switch', 'Le routeur', 'Le concentrateur (hub)', 'Le pare-feu'],
      answer: [2],
      explanation: 'Le hub retransmet simplement le signal physique sans analyser les trames : il agit en couche 1.'
    },

    /* ---------- Partie 2 · Chapitre 2 : Comprendre la commutation Ethernet ---------- */
    {
      id: 'x25', chapterId: 'p2c2', slide: 115,
      question: 'Quel champ de la trame Ethernet permet de vérifier son intégrité ?',
      options: ['Le préambule', 'Le SFD', 'Le FCS', 'Le champ Type'],
      answer: [2],
      explanation: 'Le FCS (Frame Check Sequence) contient la somme de contrôle de la trame.'
    },
    {
      id: 'x26', chapterId: 'p2c2', slide: 116,
      question: 'Que fait un switch lorsqu’une trame arrive avec un FCS invalide ?',
      options: ['Il la corrige automatiquement', 'Il la supprime', 'Il la renvoie à l’émetteur', 'Il la diffuse à tous les ports'],
      answer: [1],
      explanation: 'Le switch vérifie la somme de contrôle : si elle est invalide, la trame est supprimée.'
    },
    {
      id: 'x27', chapterId: 'p2c2', slide: 116,
      question: 'Quelle adresse le switch lit-il pour apprendre sur quel port se trouve un hôte ?',
      options: ['L’adresse IP source', 'L’adresse MAC source', 'L’adresse MAC de destination', 'Le port UDP source'],
      answer: [1],
      explanation: 'Le switch enregistre l’adresse MAC source de la trame dans sa table d’adresses, associée au port sur lequel elle est arrivée.'
    },
    {
      id: 'x28', chapterId: 'p2c2', slide: 122,
      question: 'Qu’est-ce qu’un domaine de diffusion ?',
      options: ['L’ensemble des hôtes pouvant être atteints par un broadcast sans traverser de routeur', 'L’ensemble des hôtes partageant le même câble et risquant une collision', 'Un lien trunk entre deux switchs', 'L’ensemble des routeurs d’un réseau'],
      answer: [0],
      explanation: 'Le domaine de diffusion regroupe les hôtes d’un même sous-réseau joignables directement en couche 2.'
    },
    {
      id: 'x29', chapterId: 'p2c2', slide: 121,
      question: 'Un LAN composé uniquement de commutateurs, sans concentrateur :',
      options: ['Crée un domaine de collision par port et supprime les collisions en full-duplex', 'Forme un seul grand domaine de collision', 'Ne peut pas fonctionner en full-duplex', 'Diffuse chaque trame à tous les ports'],
      answer: [0],
      explanation: 'Chaque port de switch constitue son propre domaine de collision ; en full-duplex, émission et réception sont simultanées, donc aucune collision n’est possible.'
    },

    /* ---------- Partie 2 · Chapitre 3 : L’adressage IP ---------- */
    {
      id: 'x30', chapterId: 'p2c3', slide: 133,
      question: 'Combien de bits compose une adresse IPv6 ?',
      options: ['32 bits', '64 bits', '128 bits', '256 bits'],
      answer: [2],
      explanation: 'Une adresse IPv6 est codée sur 128 bits, soit 16 octets, notés en hexadécimal.'
    },
    {
      id: 'x31', chapterId: 'p2c3', slide: 139,
      question: 'Quelle notation CIDR correspond à la plage privée 172.16.0.0 – 172.31.255.255 ?',
      options: ['10.0.0.0/8', '172.16.0.0/12', '192.168.0.0/16', '169.254.0.0/16'],
      answer: [1],
      explanation: 'La plage 172.16.0.0 – 172.31.255.255 est le bloc privé 172.16.0.0/12 (le deuxième octet va de 16 à 31).'
    },
    {
      id: 'x32', chapterId: 'p2c3', slide: 141,
      question: 'Un réseau 192.168.1.0/24 est découpé en sous-réseaux /26. Combien d’hôtes utilisables compte chaque sous-réseau ?',
      options: ['30', '62', '64', '126'],
      answer: [1],
      explanation: 'Un /26 laisse 6 bits pour les hôtes : 2⁶ − 2 = 62 adresses utilisables (on retire l’adresse réseau et le broadcast).'
    },
    {
      id: 'x33', chapterId: 'p2c3', slide: 138,
      question: 'Quel est le masque de sous-réseau correspondant au préfixe CIDR /26 ?',
      options: ['255.255.255.0', '255.255.255.128', '255.255.255.192', '255.255.255.224'],
      answer: [2],
      explanation: '26 bits à 1 : 255.255.255.192 (les deux derniers bits de l’octet sont à 0).'
    },
    {
      id: 'x34', chapterId: 'p2c3', slide: 145,
      question: 'Combien de sous-réseaux obtient-on en empruntant 3 bits à la partie hôte ?',
      options: ['3', '6', '8', '16'],
      answer: [2],
      explanation: 'Chaque bit emprunté divise par deux : 2³ = 8 sous-réseaux.'
    },
    {
      id: 'x35', chapterId: 'p2c3', slide: 146,
      question: 'Quel préfixe faut-il choisir pour un sous-réseau devant héberger 9 machines, en limitant le gaspillage d’adresses ?',
      options: ['/26', '/27', '/28', '/29'],
      answer: [2],
      explanation: '9 machines exigent au moins 4 bits d’hôte (2⁴ − 2 = 14 adresses utilisables) : /28 convient, alors que /29 n’en offre que 6.'
    },

    /* ---------- Partie 2 · Chapitre 4 : Protocoles et services réseau ---------- */
    {
      id: 'x36', chapterId: 'p2c4', slide: 153,
      question: 'Quel protocole traduit un nom de domaine en adresse IP ?',
      options: ['DHCP', 'DNS', 'ARP', 'HTTP'],
      answer: [1],
      explanation: 'DNS (Domain Name System) résout un nom de domaine (FQDN) en adresse IP. Il utilise le port 53.'
    },
    {
      id: 'x37', chapterId: 'p2c4', slide: 152,
      question: 'Sur quel port TCP le serveur web HTTP écoute-t-il par défaut ?',
      options: ['21', '23', '53', '80'],
      answer: [3],
      explanation: 'HTTP utilise TCP sur le port 80. Le port 21 est réservé à FTP et le 23 à Telnet.'
    },
    {
      id: 'x38', chapterId: 'p2c4', slide: 158,
      question: 'Quelle est la particularité d’une requête ARP ?',
      options: ['C’est un broadcast de couche 2 reçu par tous les hôtes du domaine de diffusion', 'C’est un unicast envoyé directement au routeur', 'C’est un message ICMP de type echo request', 'C’est une requête TCP sur le port 53'],
      answer: [0],
      explanation: 'La requête ARP est une trame de diffusion de couche 2 : tous les hôtes du domaine de diffusion la reçoivent, seul celui qui possède l’IP demandée répond.'
    },
    {
      id: 'x39', chapterId: 'p2c4', slide: 156,
      question: 'Quel protocole de messagerie sert à l’envoi des e-mails sur le port 25 ?',
      options: ['POP3', 'IMAP', 'SMTP', 'FTP'],
      answer: [2],
      explanation: 'SMTP (Simple Mail Transfer Protocol) gère l’envoi des messages, historiquement sur le port 25.'
    },
    {
      id: 'x40', chapterId: 'p2c4', slide: 161,
      question: 'Quels ports utilisent respectivement Telnet et SSH, et pourquoi SSH est-il préféré ?',
      options: ['Telnet : 23, SSH : 22 — SSH chiffre les communications', 'Telnet : 22, SSH : 23 — Telnet chiffre les communications', 'Telnet : 21, SSH : 25 — SSH est plus rapide', 'Telnet : 80, SSH : 443 — SSH utilise UDP'],
      answer: [0],
      explanation: 'Telnet écoute sur le port 23 et transmet tout en clair ; SSH utilise le port 22 et chiffre la session.'
    },
    {
      id: 'x41', chapterId: 'p2c4', slide: 160,
      question: 'Quel outil envoie une requête d’écho ICMP pour vérifier qu’un hôte est joignable ?',
      options: ['ping', 'SSH', 'FTP', 'DNS'],
      answer: [0],
      explanation: 'ping envoie une requête d’écho ICMP et attend une réponse pour tester la connectivité d’un hôte.'
    },

    /* ---------- Partie 3 · Chapitre 1 : Définir la commutation ---------- */
    {
      id: 'x42', chapterId: 'p3c1', slide: 171,
      question: 'Quel équipement rediffuse les données reçues sur tous ses ports sans sélectionner le destinataire ?',
      options: ['Le switch', 'Le hub (concentrateur)', 'Le routeur', 'Le pare-feu'],
      answer: [1],
      explanation: 'Le hub rediffuse chaque trame sur tous ses ports ; chaque hôte doit vérifier si la trame lui est destinée.'
    },
    {
      id: 'x43', chapterId: 'p3c1', slide: 172,
      question: 'Quelle est la différence principale entre un switch et un hub ?',
      options: ['Le switch analyse l’adresse MAC de destination pour n’envoyer la trame qu’aux bons ports', 'Le switch fonctionne en couche 1', 'Le hub crée un canal virtuel pour chaque communication', 'Le switch ne peut pas fonctionner en full-duplex'],
      answer: [0],
      explanation: 'Le switch lit l’adresse MAC de destination et aiguille la trame vers le ou les ports concernés ; le hub répète tout sur tous les ports.'
    },
    {
      id: 'x44', chapterId: 'p3c1', slide: 174,
      question: 'Quel type de switch permet de faire communiquer des VLAN entre eux en exploitant les informations de la couche 3 ?',
      options: ['Un switch L1', 'Un switch L2', 'Un switch L3', 'Un hub'],
      answer: [2],
      explanation: 'Le switch de niveau 3 (L3) analyse les paquets IP et assure le routage entre les VLAN.'
    },
    {
      id: 'x45', chapterId: 'p3c1', slide: 173,
      question: 'Quel est le rôle principal d’un switch de couche accès ?',
      options: ['Connecter les équipements utilisateurs d’un sous-réseau', 'Relier directement le réseau au fournisseur d’accès Internet', 'Filtrer le trafic entre les VLAN', 'Assurer le routage dynamique OSPF'],
      answer: [0],
      explanation: 'La couche accès raccorde les postes, imprimantes et points d’accès au réseau ; la distribution agrège le trafic vers le WAN ou les autres étages.'
    },

    /* ---------- Partie 3 · Chapitre 2 : Mise en place d’un réseau LAN ---------- */
    {
      id: 'x46', chapterId: 'p3c2', slide: 183,
      question: 'Quelle architecture ajoute une couche cœur aux couches accès et distribution ?',
      options: ['L’architecture SOHO', 'L’architecture 2-tiers', 'L’architecture 3-tiers', 'La DMZ'],
      answer: [2],
      explanation: 'L’architecture 3-tiers ajoute une couche cœur qui interconnecte les switchs de distribution ; elle devient utile à partir d’environ 1000 équipements.'
    },
    {
      id: 'x47', chapterId: 'p3c2', slide: 182,
      question: 'Quel est le rôle d’une DMZ dans une architecture d’entreprise ?',
      options: ['Héberger les serveurs accessibles depuis l’extérieur', 'Connecter les postes utilisateurs au switch d’accès', 'Remplacer le routeur par un simple commutateur', 'Diffuser les VLAN à tous les étages'],
      answer: [0],
      explanation: 'La DMZ (zone démilitarisée) regroupe les serveurs exposés vers l’extérieur, séparés du réseau LAN des utilisateurs.'
    },
    {
      id: 'x48', chapterId: 'p3c2', slide: 191,
      question: 'Que permet un NMS (Network Management System) ?',
      options: ['Surveiller le réseau : alertes, utilisation des ressources et connexions', 'Attribuer automatiquement les adresses IP aux imprimantes', 'Chiffrer les échanges entre VLAN', 'Bloquer les requêtes DNS sortantes'],
      answer: [0],
      explanation: 'Un NMS fournit une visualisation globale du réseau : alarmes, utilisation du stockage et de la bande passante, connexions et alertes de sécurité.'
    },
    {
      id: 'x49', chapterId: 'p3c2', slide: 195,
      question: 'Que vise la gestion des incidents selon ITIL ?',
      options: ['Rétablir le fonctionnement normal du service le plus rapidement possible', 'Réduire le nombre d’équipements du réseau', 'Supprimer toute trace des incidents', 'Augmenter la bande passante disponible'],
      answer: [0],
      explanation: 'ITIL définit la gestion des incidents comme la restauration d’un fonctionnement normal du service dans les meilleurs délais.'
    },
    {
      id: 'x50', chapterId: 'p3c2', slide: 188,
      question: 'Quel est l’ordre correct des 5 étapes d’un projet de conception de réseau LAN ?',
      options: ['Analyse du besoin → choix de l’architecture → sélection du matériel → diagramme et validation → mise en place', 'Sélection du matériel → analyse du besoin → mise en place → diagramme → validation', 'Choix de l’architecture → mise en place → analyse du besoin → diagramme → matériel', 'Diagramme → matériel → analyse du besoin → architecture → mise en place'],
      answer: [0],
      explanation: 'La conception commence toujours par l’analyse du besoin, puis vient le choix de l’architecture, le matériel, le diagramme validé et enfin le déploiement.'
    },
    {
      id: 'x51', chapterId: 'p3c2', slide: 181,
      question: 'De quelles couches est composée une architecture 2-tiers ?',
      options: ['Accès et distribution', 'Accès, distribution et cœur', 'Accès et cœur', 'Distribution et cœur'],
      answer: [0],
      explanation: 'L’architecture 2-tiers associe une couche accès (équipements utilisateurs) et une couche distribution (transfert du trafic dans le LAN ou vers le WAN).'
    },

    /* ---------- Partie 3 · Chapitre 3 : Mise en œuvre des VLAN ---------- */
    {
      id: 'x52', chapterId: 'p3c3', slide: 203,
      question: 'Quels sont les avantages de la création de VLAN ?',
      options: ['Réduire les domaines de diffusion, améliorer la sécurité et la flexibilité', 'Augmenter le nombre de collisions sur le réseau', 'Supprimer le besoin d’adressage IP', 'Remplacer le routeur par un hub'],
      answer: [0],
      explanation: 'Des domaines de diffusion plus petits économisent les ressources, améliorent la sécurité et rendent la conception du réseau plus flexible.'
    },
    {
      id: 'x53', chapterId: 'p3c3', slide: 204,
      question: 'Quel est l’identifiant du VLAN par défaut sur un switch ?',
      options: ['0', '1', '10', '100'],
      answer: [1],
      explanation: 'Tous les ports sont placés sur le VLAN par défaut d’identifiant 1, qui ne peut pas être supprimé.'
    },
    {
      id: 'x54', chapterId: 'p3c3', slide: 205,
      question: 'Que désigne le PVID d’un port de switch ?',
      options: ['L’identifiant du VLAN associé à ce port', 'L’adresse MAC du port', 'Le débit du port en Gb/s', 'Le port utilisé pour l’administration SSH'],
      answer: [0],
      explanation: 'Le PVID (Port VLAN ID) est l’identifiant VLAN attribué à un port physique. Par défaut, il vaut 1.'
    },
    {
      id: 'x55', chapterId: 'p3c3', slide: 212,
      question: 'Quelle commande Cisco associe le port gi2 au VLAN 200 en mode accès ?',
      options: ['switchport access vlan 200', 'switchport mode trunk', 'interface vlan 200', 'vlan 200 ip address'],
      answer: [0],
      explanation: 'Après être entré dans la configuration du port (interface gi2), la commande switchport access vlan 200 l’associe au VLAN 200.'
    },
    {
      id: 'x56', chapterId: 'p3c3', slide: 206,
      question: 'Comment un hôte du VLAN 10 peut-il communiquer avec un hôte du VLAN 20 ?',
      options: ['Par routage IP, via un routeur ou un switch de niveau 3', 'Par une simple trame broadcast', 'Directement via un hub', 'En changeant son adresse MAC'],
      answer: [0],
      explanation: 'Les VLAN séparent les domaines de diffusion : la communication entre VLAN nécessite un routage IP (routeur relié aux VLAN ou switch L3).'
    },
    {
      id: 'x57', chapterId: 'p3c3', slide: 208,
      question: 'Quel type de VLAN reçoit le trafic non étiqueté (untagged) ?',
      options: ['Le VLAN natif', 'Le VLAN de gestion', 'Le VLAN audio', 'Le VLAN 4094'],
      answer: [0],
      explanation: 'Le trafic non taggé, par exemple en provenance d’un point d’accès Wi-Fi, est dirigé vers le VLAN natif (VLAN 1 par défaut).'
    },

    /* ---------- Partie 4 · Chapitre 1 : Fonctionnement du routage ---------- */
    {
      id: 'x58', chapterId: 'p4c1', slide: 227,
      question: 'Quel champ IPv4 le routeur décrémente-t-il à chaque saut pour éviter les boucles ?',
      options: ['Le TTL', 'Le FCS', 'Le port source', 'Le masque de sous-réseau'],
      answer: [0],
      explanation: 'Le champ Time To Live est décrémenté de 1 par chaque routeur traversé.'
    },
    {
      id: 'x59', chapterId: 'p4c1', slide: 227,
      question: 'Que fait le routeur lorsque le TTL d’un paquet atteint 0 ?',
      options: ['Il jette le paquet', 'Il le renvoie à la source', 'Il remet le TTL à 255', 'Il le diffuse à tous les hôtes'],
      answer: [0],
      explanation: 'Quand le TTL atteint 0, le paquet est jeté : cela empêche qu’il tourne indéfiniment en boucle dans le réseau.'
    },
    {
      id: 'x60', chapterId: 'p4c1', slide: 240,
      question: 'Quelle commande Cisco définit une route par défaut vers 192.168.0.1 ?',
      options: ['ip route 0.0.0.0 0.0.0.0 192.168.0.1', 'ip route 192.168.0.1 255.255.255.0', 'route default 192.168.0.1', 'ip default-gateway 0.0.0.0'],
      answer: [0],
      explanation: 'La route par défaut utilise le réseau 0.0.0.0 et le masque 0.0.0.0, suivis de l’adresse du routeur suivant.'
    },
    {
      id: 'x61', chapterId: 'p4c1', slide: 226,
      question: 'Un routeur reçoit une trame dont l’adresse MAC de destination ne correspond pas à l’adresse MAC de son interface. Que fait-il ?',
      options: ['Il la jette', 'Il la route quand même', 'Il la diffuse sur tous ses ports', 'Il la renvoie à l’émetteur'],
      answer: [0],
      explanation: 'Le routeur vérifie d’abord le FCS puis l’adresse MAC de destination ; si elle ne correspond pas à son interface, la trame est rejetée.'
    },
    {
      id: 'x62', chapterId: 'p4c1', slide: 229,
      question: 'Quel protocole le routeur utilise-t-il pour trouver l’adresse MAC d’un hôte situé sur un réseau directement connecté ?',
      options: ['ARP', 'DNS', 'DHCP', 'RIP'],
      answer: [0],
      explanation: 'Pour encapsuler le paquet dans une trame Ethernet, le routeur utilise ARP afin d’obtenir l’adresse MAC du destinataire (ou du prochain routeur).'
    },
    {
      id: 'x63', chapterId: 'p4c1', slide: 239,
      question: 'Que contient une table de routage ?',
      options: ['Des réseaux de destination, des masques, des interfaces et des passerelles ou coûts', 'Les adresses MAC de tous les hôtes du réseau', 'Les mots de passe des routeurs', 'Les noms DNS des serveurs web'],
      answer: [0],
      explanation: 'Chaque entrée de la table de routage indique un sous-réseau (Subnet), un masque (Netmask), une interface et éventuellement le routeur suivant et un coût.'
    },

    /* ---------- Partie 4 · Chapitre 2 : Le routage dynamique ---------- */
    {
      id: 'x64', chapterId: 'p4c2', slide: 258,
      question: 'Quel algorithme le protocole RIP utilise-t-il ?',
      options: ['Dijkstra', 'Bellman-Ford', 'CSMA/CD', 'VLSM'],
      answer: [1],
      explanation: 'RIP est un protocole à vecteur de distance fondé sur l’algorithme de Bellman-Ford ; OSPF utilise l’algorithme de Dijkstra.'
    },
    {
      id: 'x65', chapterId: 'p4c2', slide: 250,
      question: 'Quelle métrique RIP utilise-t-il pour comparer les routes ?',
      options: ['Le nombre de sauts (routeurs traversés)', 'La bande passante disponible', 'Le délai en millisecondes', 'Le coût financier du lien'],
      answer: [0],
      explanation: 'La métrique de RIP est le nombre de sauts : chaque routeur traversé compte pour 1.'
    },
    {
      id: 'x66', chapterId: 'p4c2', slide: 261,
      question: 'Quelle valeur de métrique RIP indique une destination inaccessible ?',
      options: ['15', '16', '255', '0'],
      answer: [1],
      explanation: 'RIP considère 16 comme l’infini : une route dont la métrique atteint 16 est déclarée inaccessible (métrique maximale valide : 15).'
    },
    {
      id: 'x67', chapterId: 'p4c2', slide: 260,
      question: 'À quelle fréquence RIPv2 diffuse-t-il sa table de routage par défaut ?',
      options: ['Toutes les 30 secondes', 'Toutes les 10 secondes', 'Toutes les 90 secondes', 'Uniquement au démarrage du routeur'],
      answer: [0],
      explanation: 'RIPv2 diffuse périodiquement sa table de routage à ses voisins, par défaut toutes les 30 secondes.'
    },
    {
      id: 'x68', chapterId: 'p4c2', slide: 263,
      question: 'Quel protocole à état de liaison est privilégié pour les réseaux d’entreprise complexes ?',
      options: ['RIP', 'OSPF', 'DHCP', 'ARP'],
      answer: [1],
      explanation: 'RIP consomme beaucoup de ressources et converge lentement : sur un réseau d’entreprise complexe, on privilégie OSPF.'
    },
    {
      id: 'x69', chapterId: 'p4c2', slide: 262,
      question: 'Quelle technique RIPv2 empêche de renvoyer une route vers l’interface d’où elle a été apprise ?',
      options: ['Le split horizon', 'Le count to infinity', 'Le TTL', 'Le VLSM'],
      answer: [0],
      explanation: 'Le split horizon interdit de réannoncer une route sur l’interface par laquelle elle a été apprise, ce qui limite les boucles de routage.'
    }
  ],

  flashcards: [
    { chapterId: 'p1c1', front: 'LAN', back: 'Local Area Network — réseau local à l’échelle d’un bâtiment ou d’un site (quelques centaines de mètres).' },
    { chapterId: 'p1c1', front: 'MAN', back: 'Metropolitan Area Network — réseau métropolitain qui interconnecte plusieurs sites d’une ville ou d’un campus.' },
    { chapterId: 'p1c1', front: 'WAN', back: 'Wide Area Network — réseau étendu à l’échelle d’un pays ou du monde (ex. Internet).' },
    { chapterId: 'p1c1', front: 'PAN', back: 'Personal Area Network — réseau personnel de très courte distance (ex. Bluetooth).' },
    { chapterId: 'p1c1', front: 'Intranet / Extranet / Internet', back: 'Intranet : interne à l’organisation. Extranet : ouvert à des partenaires autorisés. Internet : public, mondial.' },
    { chapterId: 'p1c2', front: 'Adresse MAC', back: 'Identifiant physique de 48 bits d’une carte réseau : 24 bits OUI (constructeur) + 24 bits uniques. Écrite en hexadécimal.' },
    { chapterId: 'p1c2', front: 'Adresse de broadcast', back: 'FF:FF:FF:FF:FF:FF (48 bits à 1) : la trame est reçue par toutes les machines du domaine de diffusion.' },
    { chapterId: 'p1c2', front: 'CSMA/CD', back: 'Méthode d’accès d’Ethernet filaire avec concentrateur : écoute du support puis détection des collisions.' },
    { chapterId: 'p1c2', front: 'CSMA/CA', back: 'Méthode d’accès du Wi-Fi (IEEE 802.11) : évitement des collisions, car les équipements sans fil ne se détectent pas forcément.' },
    { chapterId: 'p1c2', front: 'Half-duplex / Full-duplex', back: 'Half-duplex : émettre ou recevoir, pas les deux à la fois (hub). Full-duplex : émettre et recevoir simultanément (switch).' },
    { chapterId: 'p1c2', front: 'Switch (commutateur)', back: 'Équipement de couche 2 qui lit l’adresse MAC de destination et aiguille la trame vers le bon port grâce à sa table d’adresses MAC.' },
    { chapterId: 'p1c2', front: 'Hub (concentrateur)', back: 'Équipement de couche 1 qui répète le signal reçu sur tous ses ports, sans filtrer les destinataires.' },
    { chapterId: 'p1c2', front: 'Domaine de collision', back: 'Ensemble d’interfaces dont les trames peuvent entrer en collision (hôtes reliés à un hub, ou sans fil via un point d’accès).' },
    { chapterId: 'p1c2', front: 'Domaine de diffusion', back: 'Ensemble des hôtes d’un même sous-réseau pouvant être atteints par un broadcast sans traverser de routeur.' },
    { chapterId: 'p1c3', front: 'Supports guidés / non guidés', back: 'Guidés : paire torsadée, coaxial, fibre optique. Non guidés : ondes radio (faisceaux hertziens), infrarouge.' },
    { chapterId: 'p1c3', front: 'Fibre optique', back: 'Transmet la lumière : très haut débit (10–100 Gbps), insensible aux interférences, longues distances (10–100 km). Cœur fragile et coût élevé.' },
    { chapterId: 'p1c4', front: 'Octet', back: 'Groupe de 8 bits pouvant représenter 256 valeurs (0 à 255), écrit en 2 chiffres hexadécimaux.' },
    { chapterId: 'p2c1', front: 'Modèle OSI', back: 'Modèle conceptuel ISO en 7 couches, de 1 (physique) à 7 (application) : physique, liaison, réseau, transport, session, présentation, application.' },
    { chapterId: 'p2c1', front: 'Encapsulation', back: 'À l’émission, chaque couche basse ajoute son en-tête aux données de la couche supérieure (données → segment → paquet → trame → bits).' },
    { chapterId: 'p2c1', front: 'TCP vs UDP', back: 'TCP : connecté, fiable (three-way handshake, retransmission). UDP : non connecté, rapide, sans garantie de livraison.' },
    { chapterId: 'p2c3', front: 'IPv4 / IPv6', back: 'IPv4 : 32 bits en décimal pointé (ex. 192.168.1.1). IPv6 : 128 bits en hexadécimal, séparés par des deux-points.' },
    { chapterId: 'p2c3', front: 'Adresses privées IPv4', back: '10.0.0.0/8 · 172.16.0.0/12 (172.16–172.31) · 192.168.0.0/16.' },
    { chapterId: 'p2c3', front: 'VLSM', back: 'Variable Length Subnet Mask : découper un réseau en sous-réseaux de tailles différentes selon le nombre d’hôtes de chaque service.' },
    { chapterId: 'p2c4', front: 'ARP', back: 'Address Resolution Protocol : trouve l’adresse MAC correspondant à une adresse IP. Requête ARP = broadcast de couche 2.' },
    { chapterId: 'p2c4', front: 'DNS', back: 'Domain Name System — résout un nom de domaine (FQDN) en adresse IP. Port 53.' },
    { chapterId: 'p2c4', front: 'DHCP', back: 'Dynamic Host Configuration Protocol — attribue dynamiquement une adresse IP et un masque à un hôte. Port serveur 67.' },
    { chapterId: 'p2c4', front: 'HTTP / FTP', back: 'HTTP : protocole du web, TCP port 80. FTP : transfert de fichiers, TCP ports 21 (contrôle) et 20 (données).' },
    { chapterId: 'p2c4', front: 'Telnet vs SSH', back: 'Telnet : port 23, non chiffré. SSH : port 22, chiffré, recommandé pour l’administration distante.' },
    { chapterId: 'p2c4', front: 'ICMP / ping', back: 'ICMP sert aux messages d’erreur et de diagnostic. ping envoie une requête d’écho ICMP et attend une réponse.' },
    { chapterId: 'p3c1', front: 'Switch L3', back: 'Switch de niveau 3 capable de router les paquets IP entre VLAN, sans passer par un routeur dédié.' },
    { chapterId: 'p3c2', front: 'Architecture 2-tiers / 3-tiers', back: '2-tiers : accès + distribution. 3-tiers : accès + distribution + cœur (réseaux d’environ 1000 équipements et plus).' },
    { chapterId: 'p3c3', front: 'VLAN', back: 'Réseau local virtuel : découpe logique d’un switch en plusieurs domaines de diffusion. VLAN par défaut : ID 1.' },
    { chapterId: 'p3c3', front: '802.1Q / Trunk', back: 'Protocole qui ajoute une étiquette de 4 octets pour transporter plusieurs VLAN sur un même lien physique (port trunk).' },
    { chapterId: 'p4c1', front: 'Route par défaut', back: 'Route 0.0.0.0/0 utilisée quand aucune route plus spécifique ne correspond : ip route 0.0.0.0 0.0.0.0 <passerelle>.' },
    { chapterId: 'p4c1', front: 'TTL', back: 'Time To Live : décrémenté de 1 par chaque routeur ; si TTL = 0, le paquet est jeté (évite les boucles infinies).' },
    { chapterId: 'p4c2', front: 'RIP', back: 'Protocole à vecteur de distance (Bellman-Ford), métrique = nombre de sauts (max 15, 16 = inaccessible), diffusion toutes les 30 s.' },
    { chapterId: 'p4c2', front: 'OSPF', back: 'Protocole à état de liaison (algorithme de Dijkstra) adapté aux réseaux d’entreprise de grande taille.' }
  ]
};
