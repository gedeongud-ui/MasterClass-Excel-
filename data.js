const WHATSAPP_NUMBER = "242050447163";
const DISPLAY_PHONE = "05 044 71 63";

// mode: "quiz" pour Partie I & Partie II (Cours -> Suivant -> Quiz de validation max 10 questions)
// mode: "practice" à partir de la Partie III (Cours -> Suivant -> Exercice d'application Excel)
const LESSONS = [
  // ================= PARTIE I : FONDATIONS (MODE QUIZ) =================
  {
    id: 1,
    part: "Partie I • Fondations",
    isCongo: false,
    mode: "quiz",
    title: "Chapitre 1 : Découvrir l'environnement Microsoft Excel",
    tags: ["Audio inclus", "Quiz de validation", "Interface", "Ctrl + S"],
    theoryHtml: `
      <h3>1. Qu'est-ce que Microsoft Excel ?</h3>
      <p>Microsoft Excel est un logiciel tableur et grapheur édité par Microsoft. Il se présente comme une grille composée de colonnes (repérées par des lettres de A à XFD) et de lignes (numérotées de 1 à 1 048 576), dont l'intersection forme des cellules comme A1, B2 ou D10.</p>
      <p>C'est un véritable moteur de calcul, d'organisation et d'analyse de données : dès qu'une donnée change, les formules recalculent automatiquement les résultats.</p>
      <h3>2. Les 6 zones indispensables de l'écran Excel</h3>
      <ul>
        <li><strong>Barre d'accès rapide</strong> (en haut à gauche) : commandes toujours accessibles (Enregistrer, Annuler, Rétablir).</li>
        <li><strong>Ruban</strong> : organisé en onglets (Fichier, Accueil, Insertion, Mise en page, Formules, Données, Révision, Affichage).</li>
        <li><strong>Zone Nom</strong> : affiche l'adresse de la cellule active (ex. B2).</li>
        <li><strong>Barre de formule</strong> : affiche le contenu réel ou la formule cachée derrière le résultat d'une cellule.</li>
        <li><strong>Grille de calcul</strong> : zone où l'on saisit textes, nombres, dates et formules.</li>
        <li><strong>Barre d'état et onglets</strong> (en bas) : onglets des feuilles du classeur, bouton + d'ajout et curseur de Zoom.</li>
      </ul>
      <h3>3. Enregistrer son travail sans jamais le perdre</h3>
      <p>Appuyez sur <strong>Ctrl + S</strong>, choisissez votre dossier de travail, vérifiez que le type est <strong>Classeur Excel (*.xlsx)</strong> et prenez le réflexe de sauvegarder toutes les 5 à 10 minutes.</p>
    `,
    shortcuts: [
      { key: "Ctrl + S", desc: "Enregistrer le classeur" },
      { key: "Ctrl + Z", desc: "Annuler la dernière action" },
      { key: "Ctrl + Y", desc: "Rétablir" }
    ],
    quizzes: [
      {
        q: "Comment appelle-t-on l'intersection d'une colonne et d'une ligne dans Excel ?",
        options: ["Un onglet", "Une cellule (ex. B2)", "Un ruban", "Un classeur"],
        answer: 1,
        explanation: "L'intersection d'une colonne (lettre) et d'une ligne (numéro) forme une cellule, comme A1 ou B2."
      },
      {
        q: "Quelle zone affiche la formule réelle cachée derrière le résultat affiché dans une cellule ?",
        options: ["La barre d'état", "La Zone Nom", "La barre de formule", "L'onglet Affichage"],
        answer: 2,
        explanation: "La barre de formule (à droite de la Zone Nom) révèle la formule exacte contenue dans la cellule."
      },
      {
        q: "Quel raccourci clavier permet d'enregistrer rapidement son travail dans Excel ?",
        options: ["Ctrl + P", "Ctrl + S", "Ctrl + T", "Alt + F4"],
        answer: 1,
        explanation: "Ctrl + S enregistre immédiatement le classeur."
      },
      {
        q: "Quelle est l'extension standard d'un classeur Microsoft Excel moderne ?",
        options: [".docx", ".xlsx", ".pdf", ".pptx"],
        answer: 1,
        explanation: "Un classeur Excel standard s'enregistre au format .xlsx."
      },
      {
        q: "Où se trouvent les onglets Accueil, Insertion, Formules et Données ?",
        options: ["Dans le Ruban", "Dans la barre d'état", "Dans la Zone Nom", "Dans l'explorateur Windows"],
        answer: 0,
        explanation: "Tous ces onglets composent le Ruban supérieur d'Excel."
      }
    ]
  },
  {
    id: 2,
    part: "Partie I • Fondations",
    isCongo: false,
    mode: "quiz",
    title: "Chapitre 2 : Organiser classeurs, feuilles, lignes et colonnes",
    tags: ["Audio inclus", "Quiz de validation", "Feuilles", "Figer les volets"],
    theoryHtml: `
      <h3>1. Maîtriser les feuilles d'un classeur</h3>
      <ul>
        <li><strong>Ajouter une feuille</strong> : cliquez sur le bouton <strong>+</strong> en bas des onglets (ou appuyez sur <strong>Maj + F11</strong>).</li>
        <li><strong>Renommer</strong> : double-cliquez sur le nom de l'onglet (ou clic droit &gt; Renommer) et validez avec Entrée.</li>
        <li><strong>Colorier un onglet</strong> : clic droit sur l'onglet &gt; Couleur d'onglet.</li>
        <li><strong>Dupliquer</strong> : maintenez <strong>Ctrl</strong> tout en faisant glisser l'onglet à la souris.</li>
        <li><strong>Supprimer</strong> : clic droit &gt; Supprimer (attention : suppression définitive).</li>
      </ul>
      <h3>2. Lignes, colonnes et confort d'affichage</h3>
      <ul>
        <li><strong>Ajustement automatique</strong> : double-cliquez entre deux lettres de colonnes pour adapter la largeur au texte.</li>
        <li><strong>Masquer / Afficher</strong> : sélectionnez les lignes ou colonnes &gt; clic droit &gt; Masquer.</li>
        <li><strong>Figer les volets</strong> : onglet <em>Affichage &gt; Figer les volets &gt; Figer la ligne supérieure</em> pour garder les en-têtes visibles en défilant vers le bas.</li>
      </ul>
    `,
    shortcuts: [
      { key: "Maj + F11", desc: "Insérer une nouvelle feuille" },
      { key: "Ctrl + Glisser", desc: "Dupliquer un onglet" },
      { key: "Ctrl + Molette", desc: "Zoomer / Dézoomer" }
    ],
    quizzes: [
      {
        q: "Quel raccourci clavier insère une nouvelle feuille de calcul dans le classeur ?",
        options: ["Maj + F11", "Ctrl + N", "Ctrl + F1", "Alt + ="],
        answer: 0,
        explanation: "Maj + F11 (ou le bouton + en bas) ajoute une nouvelle feuille."
      },
      {
        q: "Comment dupliquer rapidement une feuille entière à la souris ?",
        options: ["Double-cliquer sur l'onglet", "Maintenir Ctrl en faisant glisser l'onglet", "Appuyer sur Suppr", "Cliquer sur Fractionner"],
        answer: 1,
        explanation: "Maintenir la touche Ctrl pendant le glissement crée une copie complète de l'onglet."
      },
      {
        q: "Quelle commande permet de garder la ligne des titres toujours visible lorsqu'on descend dans un grand tableau ?",
        options: ["Fusionner et centrer", "Affichage > Figer les volets > Figer la ligne supérieure", "Masquer la ligne", "Supprimer les doublons"],
        answer: 1,
        explanation: "Figer la ligne supérieure bloque la ligne 1 en haut de l'écran pendant le défilement."
      },
      {
        q: "Comment ajuster automatiquement la largeur d'une colonne au contenu le plus long ?",
        options: ["Double-cliquer sur la séparation entre deux lettres de colonnes", "Appuyer sur Ctrl + Z", "Cliquer sur l'onglet Fichier", "Colorier l'onglet"],
        answer: 0,
        explanation: "Un double-clic entre deux en-têtes de colonnes déclenche l'ajustement automatique."
      },
      {
        q: "Que se passe-t-il lorsqu'on supprime une feuille de calcul via clic droit > Supprimer ?",
        options: ["Elle va dans la corbeille Excel", "La suppression est définitive", "Elle est simplement masquée", "Elle est copiée dans un autre fichier"],
        answer: 1,
        explanation: "La suppression d'une feuille contenant des données est définitive (Ctrl + Z ne la restaure pas)."
      }
    ]
  },
  {
    id: 3,
    part: "Partie I • Fondations",
    isCongo: false,
    mode: "quiz",
    title: "Chapitre 3 : Saisie rapide et poignée de recopie (« la tirette »)",
    tags: ["Audio inclus", "Quiz de validation", "Poignée de recopie"],
    theoryHtml: `
      <h3>1. Saisir, déplacer, effacer et annuler</h3>
      <ul>
        <li><strong>Validation</strong> : appuyez sur <strong>Entrée</strong> pour descendre d'une ligne, <strong>Tab</strong> pour passer à droite.</li>
        <li><strong>Déplacer</strong> : approchez le curseur sur le bord d'une sélection (flèche à 4 pointes) et faites glisser.</li>
        <li><strong>Effacer et Annuler</strong> : touche <strong>Suppr</strong> pour effacer le contenu seul ; <strong>Ctrl + Z</strong> pour annuler, <strong>Ctrl + Y</strong> pour rétablir.</li>
      </ul>
      <h3>2. Maîtriser la poignée de recopie (« la tirette »)</h3>
      <p>Placez le curseur sur le petit carré vert dans le coin inférieur droit d'une cellule sélectionnée (+), maintenez le clic gauche et étirez vers le bas ou la droite :</p>
      <ul>
        <li><strong>Répéter une valeur</strong> : une seule valeur saisie (ex. <em>Payé</em>) est dupliquée sur toute la plage.</li>
        <li><strong>Suites logiques et calendaires</strong> : saisissez 1 et 3 puis étirez pour obtenir 5, 7, 9... Saisissez Lundi, Janvier ou Article 1 et étirez pour incrémenter automatiquement.</li>
      </ul>
    `,
    shortcuts: [
      { key: "Tab", desc: "Valider et passer à droite" },
      { key: "Entrée", desc: "Valider et descendre" },
      { key: "Suppr", desc: "Effacer le contenu" }
    ],
    quizzes: [
      {
        q: "Où se situe la poignée de recopie (« la tirette ») sur une cellule sélectionnée ?",
        options: ["Dans le coin supérieur gauche", "Dans le coin inférieur droit (petit carré vert)", "Dans la barre d'état", "Sur le Ruban"],
        answer: 1,
        explanation: "La poignée de recopie est le petit carré vert situé en bas à droite de la sélection."
      },
      {
        q: "Si vous saisissez « Janvier » dans une cellule et étirez la poignée de recopie vers le bas, qu'affiche Excel ?",
        options: ["Janvier répété partout", "Février, Mars, Avril...", "Une erreur #VALEUR!", "1, 2, 3..."],
        answer: 1,
        explanation: "Excel reconnaît nativement les mois et les jours et les incrémente automatiquement."
      },
      {
        q: "Quelle touche permet d'effacer uniquement le contenu d'une cellule sans supprimer sa mise en forme ?",
        options: ["Suppr", "Échap", "F4", "Tab"],
        answer: 0,
        explanation: "La touche Suppr efface le contenu de la cellule tout en conservant ses bordures et formats."
      },
      {
        q: "Quelle touche permet de valider une saisie et de passer directement à la cellule située à droite ?",
        options: ["Tab", "Ctrl + S", "Maj + F11", "F12"],
        answer: 0,
        explanation: "La touche Tab valide la cellule et déplace la sélection vers la colonne de droite."
      }
    ]
  },
  {
    id: 4,
    part: "Partie I • Fondations",
    isCongo: false,
    mode: "quiz",
    title: "Chapitre 4 : Mise en page, impression et export PDF",
    tags: ["Audio inclus", "Quiz de validation", "Export PDF", "Ctrl + P"],
    theoryHtml: `
      <h3>1. Mise en page avant impression</h3>
      <p>Dans l'onglet <strong>Mise en page</strong> :</p>
      <ul>
        <li>Réglez l'<strong>Orientation</strong> (Portrait ou Paysage) et les <strong>Marges</strong>.</li>
        <li>Réglez <strong>Largeur sur 1 page</strong> (et Hauteur sur Automatique) pour éviter qu'un tableau large soit coupé sur deux feuilles à l'impression.</li>
        <li>Définissez la <strong>Zone d'impression</strong> et ajoutez date, heure et numéros de page via <em>Insertion &gt; En-tête et pied de page</em>.</li>
      </ul>
      <h3>2. Aperçu et export PDF</h3>
      <p>Vérifiez toujours le rendu avec <strong>Ctrl + P</strong>. Pour exporter en PDF, cliquez sur <em>Fichier &gt; Enregistrer sous</em>, choisissez le type <strong>PDF (*.pdf)</strong>, puis sélectionnez Feuille active, Classeur entier ou Sélection dans Options.</p>
    `,
    shortcuts: [
      { key: "Ctrl + P", desc: "Aperçu avant impression" },
      { key: "F12", desc: "Enregistrer sous (PDF)" }
    ],
    quizzes: [
      {
        q: "Quel réglage empêche un tableau large d'être coupé sur deux pages en largeur lors de l'impression ?",
        options: ["Largeur : 1 page (Hauteur : Automatique)", "Zoom à 200 %", "Masquer le quadrillage", "Figer les volets"],
        answer: 0,
        explanation: "Régler la mise à l'échelle sur Largeur = 1 page force toutes les colonnes à tenir sur la largeur de la feuille."
      },
      {
        q: "Quel raccourci clavier ouvre directement l'aperçu avant impression ?",
        options: ["Ctrl + P", "Ctrl + T", "Ctrl + 1", "Alt + F11"],
        answer: 0,
        explanation: "Ctrl + P affiche l'aperçu avant impression et les options d'imprimante."
      },
      {
        q: "Quelle orientation est recommandée pour imprimer un tableau comportant beaucoup de colonnes ?",
        options: ["Paysage", "Portrait", "Carré", "Vertical"],
        answer: 0,
        explanation: "L'orientation Paysage offre plus d'espace horizontal pour les tableaux larges."
      },
      {
        q: "Comment partager un tableau Excel figé et propre à un client qui n'a pas Excel ?",
        options: ["L'exporter au format PDF (*.pdf)", "Lui envoyer un raccourci clavier", "Masquer toutes les colonnes", "Changer la couleur de l'onglet"],
        answer: 0,
        explanation: "L'export en PDF conserve exactement votre mise en page sur tous les appareils."
      }
    ]
  },

  // ================= PARTIE II : STRUCTURE & FIABILITÉ (MODE QUIZ) =================
  {
    id: 5,
    part: "Partie II • Structure & Fiabilité",
    isCongo: false,
    mode: "quiz",
    title: "Chapitre 5 : Soigner l'apparence et comprendre les formats",
    tags: ["Audio inclus", "Quiz de validation", "Ctrl + 1", "Dates"],
    theoryHtml: `
      <h3>1. Mise en forme visuelle et règle sur la fusion</h3>
      <p>Dans l'onglet <strong>Accueil</strong>, utilisez les bordures, le renvoi à la ligne automatique et les couleurs avec sobriété. Utilisez <strong>Fusionner et centrer</strong> uniquement pour les titres généraux au-dessus d'un tableau (ex. A1:D1), <strong>jamais</strong> à l'intérieur d'une liste de données.</p>
      <h3>2. Formats de cellules (Ctrl + 1) et secret des dates</h3>
      <p>Appuyez sur <strong>Ctrl + 1</strong> pour choisir la catégorie adaptée : Standard, Nombre, Monétaire, Comptabilité, Pourcentage, Date ou Personnalisée.</p>
      <p><strong>À retenir sur les dates :</strong> Excel enregistre chaque date sous forme d'un nombre séquentiel (nombre de jours écoulés depuis le 1er janvier 1900). Si une date s'affiche comme un entier (ex. 46000), ouvrez Format de cellule (Ctrl + 1) et appliquez le format Date.</p>
    `,
    shortcuts: [
      { key: "Ctrl + 1", desc: "Ouvrir Format de cellule" },
      { key: "Ctrl + ;", desc: "Insérer la date du jour" }
    ],
    quizzes: [
      {
        q: "Quel raccourci clavier ouvre directement la boîte de dialogue Format de cellule ?",
        options: ["Ctrl + 1", "Ctrl + T", "Ctrl + E", "F4"],
        answer: 0,
        explanation: "Ctrl + 1 ouvre la fenêtre complète des formats de nombres, alignements, polices et bordures."
      },
      {
        q: "Pourquoi une date peut-elle parfois s'afficher sous forme d'un nombre entier comme 46000 dans Excel ?",
        options: ["C'est une erreur de calcul", "Excel stocke les dates comme le nombre de jours écoulés depuis le 1er janvier 1900", "La cellule est verrouillée", "Le fichier est corrompu"],
        answer: 1,
        explanation: "En interne, Excel gère les dates comme des numéros de série ; il suffit d'appliquer le format Date (Ctrl + 1)."
      },
      {
        q: "Où est-il autorisé d'utiliser « Fusionner et centrer » ?",
        options: ["Partout dans les colonnes de données", "Uniquement pour un titre général au-dessus d'un tableau", "Dans les cellules contenant des formules SOMME", "Jamais dans Excel"],
        answer: 1,
        explanation: "Fusionner des cellules à l'intérieur d'une base de données bloque les tris, filtres et formules."
      }
    ]
  },
  {
    id: 6,
    part: "Partie II • Structure & Fiabilité",
    isCongo: false,
    mode: "quiz",
    title: "Chapitre 6 : La règle d'or des données et Tableaux Structurés",
    tags: ["Audio inclus", "Quiz de validation", "Ctrl + T", "Tableau Structuré"],
    theoryHtml: `
      <h3>1. La règle d'or d'une base de données fiable</h3>
      <ul>
        <li><strong>1 ligne = 1 enregistrement</strong> et <strong>1 colonne = 1 seul type d'information</strong>.</li>
        <li>Une seule ligne d'en-têtes claire, sans ligne vide, sans colonne vide, sans sous-total intercalé et sans cellule fusionnée dans les données.</li>
      </ul>
      <h3>2. Convertir en Tableau Structuré (Ctrl + T)</h3>
      <p>Cliquez à l'intérieur de votre tableau et appuyez sur <strong>Ctrl + T</strong> (ou <em>Insertion &gt; Tableau</em>). Vérifiez que « Mon tableau comporte des en-têtes » est coché puis cliquez sur OK. Vous profitez de l'extension automatique des formules et de la <strong>Ligne des totaux</strong>.</p>
    `,
    shortcuts: [
      { key: "Ctrl + T", desc: "Convertir en Tableau Structuré" },
      { key: "Ctrl + Maj + T", desc: "Activer / masquer la ligne des totaux" }
    ],
    quizzes: [
      {
        q: "Quelle est la règle d'or d'une base de données structurée sur Excel ?",
        options: ["1 ligne = 1 enregistrement et 1 colonne = 1 seul type d'information", "Laisser une ligne vide entre chaque client", "Fusionner les cellules identiques", "Mettre des sous-totaux toutes les 5 lignes"],
        answer: 0,
        explanation: "Une table propre sans lignes vides ni cellules fusionnées permet des analyses fiables."
      },
      {
        q: "Quel raccourci clavier transforme une plage de données en Tableau Structuré ?",
        options: ["Ctrl + T", "Ctrl + P", "Ctrl + S", "Alt + F11"],
        answer: 0,
        explanation: "Ctrl + T convertit immédiatement la plage en Tableau Structuré dynamique."
      },
      {
        q: "Quel avantage offre un Tableau Structuré lorsqu'on ajoute une nouvelle ligne en bas ?",
        options: ["Il étend automatiquement les formules et la mise en forme", "Il supprime l'ancienne ligne", "Il exporte automatiquement en PDF", "Il ferme le classeur"],
        answer: 0,
        explanation: "Les formules et styles du Tableau Structuré s'appliquent automatiquement aux nouvelles lignes."
      }
    ]
  },
  {
    id: 7,
    part: "Partie II • Structure & Fiabilité",
    isCongo: false,
    mode: "quiz",
    title: "Chapitre 7 : Sécuriser la saisie et automatiser l'affichage",
    tags: ["Audio inclus", "Quiz de validation", "Listes déroulantes", "Mise en forme conditionnelle"],
    theoryHtml: `
      <h3>1. Listes déroulantes et validation des données</h3>
      <p>Sélectionnez les cellules cibles &gt; <em>Données &gt; Validation des données</em> &gt; choisissez <strong>Liste</strong> (source : <code>En cours;Validé;Annulé</code>) ou un contrôle numérique (ex. Décimal supérieur à 0) avec un message d'alerte d'erreur.</p>
      <h3>2. Cases à cocher et Mise en forme conditionnelle</h3>
      <ul>
        <li><strong>Cases à cocher</strong> : <em>Insertion &gt; Case à cocher</em> (une case cochée vaut VRAI, décochée vaut FAUX).</li>
        <li><strong>Mise en forme conditionnelle</strong> : <em>Accueil &gt; Mise en forme conditionnelle</em> pour colorer automatiquement les seuils, doublons ou retards.</li>
        <li><strong>Modèle réutilisable</strong> : enregistrez un tableau vierge prêt à l'emploi au format <strong>Modèle Excel (*.xltx)</strong>.</li>
      </ul>
    `,
    shortcuts: [
      { key: "Alt + ↓", desc: "Déployer une liste déroulante au clavier" }
    ],
    quizzes: [
      {
        q: "Dans Validation des données > Liste, quel caractère sépare les différents choix saisis manuellement ?",
        options: ["Le point-virgule (;)", "Le symbole dollar ($)", "L'astérisque (*)", "Le dièse (#)"],
        answer: 0,
        explanation: "En version française d'Excel, les éléments d'une liste se séparent par un point-virgule (;)."
      },
      {
        q: "Quelle valeur logique renvoie une case à cocher lorsqu'elle est cochée ?",
        options: ["VRAI", "FAUX", "OUI", "100"],
        answer: 0,
        explanation: "Une case cochée vaut VRAI et une case décochée vaut FAUX."
      },
      {
        q: "Quel outil permet de colorer automatiquement en rouge toute cellule contenant le mot « Annulé » ?",
        options: ["La mise en forme conditionnelle", "La poignée de recopie", "Figer les volets", "Le zoom"],
        answer: 0,
        explanation: "La mise en forme conditionnelle applique un style automatiquement selon la valeur de la cellule."
      },
      {
        q: "Sous quelle extension enregistre-t-on un modèle Excel réutilisable ?",
        options: [".xltx", ".txt", ".jpg", ".mp3"],
        answer: 0,
        explanation: "L'extension .xltx correspond aux modèles Excel réutilisables."
      }
    ]
  },
  {
    id: 8,
    part: "Partie II • Structure & Fiabilité",
    isCongo: false,
    mode: "quiz",
    title: "Chapitre 8 : Nettoyer et préparer des données brutes",
    tags: ["Audio inclus", "Quiz de validation", "Doublons", "Ctrl + E"],
    theoryHtml: `
      <h3>Trois outils puissants pour assainir un fichier</h3>
      <ul>
        <li><strong>Supprimer les doublons</strong> : cliquez dans le tableau &gt; <em>Données &gt; Supprimer les doublons</em> &gt; cochez les colonnes clés &gt; OK.</li>
        <li><strong>Convertir du texte en colonnes</strong> : sélectionnez la colonne &gt; <em>Données &gt; Convertir &gt; Délimité</em> &gt; cochez le séparateur (point-virgule, virgule, espace) &gt; Terminer.</li>
        <li><strong>Remplissage instantané (Ctrl + E)</strong> : saisissez le premier résultat attendu dans la colonne voisine (par exemple extraire un prénom d'un nom complet), puis appuyez sur <strong>Ctrl + E</strong> pour appliquer automatiquement le même modèle à toute la colonne.</li>
      </ul>
    `,
    shortcuts: [
      { key: "Ctrl + E", desc: "Remplissage instantané (Flash Fill)" }
    ],
    quizzes: [
      {
        q: "Que fait le raccourci Ctrl + E (Remplissage instantané) dans Excel ?",
        options: ["Il détecte le modèle de saisie de votre premier exemple et complète toute la colonne", "Il imprime la feuille", "Il ferme Excel", "Il supprime toutes les formules"],
        answer: 0,
        explanation: "Ctrl + E (Flash Fill) extrait ou reformate automatiquement les données selon votre premier exemple."
      },
      {
        q: "Quel outil permet de séparer « Nom;Prénom;Ville » contenu dans une seule colonne en trois colonnes distinctes ?",
        options: ["Données > Convertir > Délimité", "Accueil > Fusionner", "Insertion > Graphique", "Affichage > Fractionner"],
        answer: 0,
        explanation: "L'assistant Convertir découpe une colonne selon un séparateur (point-virgule, virgule, espace...)."
      },
      {
        q: "Quelle précaution prendre avant d'utiliser « Supprimer les doublons » sur un fichier important ?",
        options: ["Travailler sur une copie de l'onglet ou sauvegarder le fichier avant", "Fusionner toutes les lignes", "Passer en mode Paysage", "Désactiver le clavier"],
        answer: 0,
        explanation: "Supprimer les doublons efface définitivement les lignes en double ; garder une copie sécurise vos données."
      }
    ]
  },

  // ================= PARTIE III : FORMULES & LOGIQUE (MODE PRATIQUE) =================
  {
    id: 9,
    part: "Partie III • Formules & Logique",
    isCongo: false,
    mode: "practice",
    title: "Chapitre 9 : Les fondamentaux du calcul et les références ($)",
    tags: ["Audio inclus", "Exercice d'application", "Références $", "Touche F4"],
    theoryHtml: `
      <h3>1. Syntaxe, opérateurs et fonctions essentielles</h3>
      <p>Toute formule commence par le signe <strong>=</strong> et respecte l'ordre mathématique : parenthèses, puissances, multiplications/divisions (*, /), additions/soustractions (+, -).</p>
      <div class="formula-card">=SOMME(plage) | =MOYENNE(plage) | =MIN(plage) | =MAX(plage) | =NBVAL(plage) | =NB(plage)</div>
      <h3>2. Références relatives, absolues ($A$1), mixtes et touche F4</h3>
      <p>Lors de la recopie d'une formule, une référence relative (<code>B2</code>) se décale automatiquement. Le symbole <strong>$</strong> fige la colonne et/ou la ligne : <code>$B$2</code> (absolue), <code>$B2</code> ou <code>B$2</code> (mixte). Appuyez sur la touche <strong>F4</strong> pour faire défiler les combinaisons de $.</p>
    `,
    shortcuts: [
      { key: "F4", desc: "Figer les références ($)" },
      { key: "Alt + =", desc: "Somme automatique" }
    ],
    exerciseHtml: `
      <ol>
        <li>Calculez en <strong>C2</strong> la commission de 5 % de Mboungou en multipliant ses ventes (<code>B2</code>) par le taux figé en <code>$E$1</code> : tapez <code>=B2*$E$1</code>.</li>
        <li>Calculez ensuite la commission d'Okemba en <strong>C3</strong> avec <code>=B3*$E$1</code>.</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> la commission en C2 doit être <strong>10 000</strong> (et 16 000 en C3).</div>
    `,
    grid: [
      ["Vendeur", "Ventes_FCFA", "Commission", "Taux", 0.05],
      ["Mboungou", 200000, "", "", ""],
      ["Okemba", 320000, "", "", ""]
    ],
    defaultCell: "C2",
    targetCell: "C2",
    expectedValue: 10000
  },
  {
    id: 10,
    part: "Partie III • Formules & Logique",
    isCongo: false,
    mode: "practice",
    title: "Chapitre 10 : Décider avec les fonctions logiques (SI, ET, OU)",
    tags: ["Audio inclus", "Exercice d'application", "SI", "ET / OU"],
    theoryHtml: `
      <h3>1. La fonction SI et SI.CONDITIONS</h3>
      <p>La fonction <strong>SI</strong> teste une condition et renvoie une valeur si elle est vraie, et une autre si elle est fausse :</p>
      <div class="formula-card">=SI(test_logique; valeur_si_vrai; valeur_si_faux)</div>
      <h3>2. Combiner plusieurs critères avec ET / OU</h3>
      <p><strong>ET</strong> exige que toutes les conditions soient vraies simultanément ; <strong>OU</strong> exige qu'au moins une soit vraie :</p>
      <div class="formula-card">=SI(ET(B2&gt;=100000; C2="Centre"); "Prime"; "Standard")</div>
    `,
    shortcuts: [
      { key: "Maj + F3", desc: "Assistant Insérer une fonction" }
    ],
    exerciseHtml: `
      <ol>
        <li>En <strong>D2</strong>, affichez <code>"Prime"</code> si le montant (<code>B2</code>) est supérieur ou égal à 100 000 <strong>ET</strong> la zone (<code>C2</code>) vaut <code>"Centre"</code>, sinon <code>"Standard"</code>.</li>
        <li>Formule attendue : <code>=SI(ET(B2&gt;=100000;C2="Centre");"Prime";"Standard")</code>.</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> la cellule D2 doit afficher <strong>Prime</strong>.</div>
    `,
    grid: [
      ["Agent", "Montant", "Zone", "Statut_Perf"],
      ["Kibamba", 150000, "Centre", ""],
      ["Malonga", 120000, "Sud", ""]
    ],
    defaultCell: "D2",
    targetCell: "D2",
    expectedValue: "Prime"
  },
  {
    id: 11,
    part: "Partie III • Formules & Logique",
    isCongo: false,
    mode: "practice",
    title: "Chapitre 11 : Calculs multicritères, dates et fonctions texte",
    tags: ["Audio inclus", "Exercice d'application", "SOMME.SI.ENS", "FIN.MOIS"],
    theoryHtml: `
      <h3>1. Fonctions multicritères (*.SI.ENS)</h3>
      <p>Dans <code>SOMME.SI.ENS</code> et <code>MOYENNE.SI.ENS</code>, la plage à calculer est toujours placée en <strong>premier argument</strong> :</p>
      <div class="formula-card">=SOMME.SI.ENS(E2:E100; B2:B100; "Vente"; C2:C100; "Nord")</div>
      <h3>2. Dates et fonctions texte</h3>
      <p><code>AUJOURDHUI()</code>, <code>FIN.MOIS(A2; 0)</code>, <code>NB.JOURS.OUVRES(début; fin)</code>, <code>SUPPRESPACE(texte)</code>, <code>NOMPROPRE(texte)</code>, <code>GAUCHE</code>, <code>DROITE</code>, <code>STXT</code>.</p>
    `,
    shortcuts: [
      { key: "Ctrl + Maj + :", desc: "Insérer l'heure actuelle" }
    ],
    exerciseHtml: `
      <ol>
        <li>Calculez en <strong>D5</strong> le cumul des ventes de la zone <strong>"Centre"</strong> avec : <code>=SOMME.SI.ENS(C2:C4;B2:B4;"Centre")</code>.</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> le total Centre en D5 doit valoir <strong>230 000</strong>.</div>
    `,
    grid: [
      ["Agent", "Zone", "Ventes", "Synthèse"],
      ["A1", "Centre", 150000, ""],
      ["A2", "Nord", 90000, ""],
      ["A3", "Centre", 80000, ""],
      ["", "", "Total Centre :", ""]
    ],
    defaultCell: "D5",
    targetCell: "D5",
    expectedValue: 230000
  },

  // ================= PARTIE IV : RECHERCHE & AUDIT (MODE PRATIQUE) =================
  {
    id: 12,
    part: "Partie IV • Recherche & Audit",
    isCongo: false,
    mode: "practice",
    title: "Chapitre 12 : Chercher et croiser (RECHERCHEV, RECHERCHEX, INDEX/EQUIV)",
    tags: ["Audio inclus", "Exercice d'application", "RECHERCHEX", "INDEX/EQUIV"],
    theoryHtml: `
      <h3>1. RECHERCHEV et RECHERCHEX</h3>
      <p><code>RECHERCHEX</code> sépare la plage de recherche et la plage de renvoi, cherche dans n'importe quelle direction et gère nativement les valeurs absentes :</p>
      <div class="formula-card">=RECHERCHEX(A2; Catalogue!$A$2:$A$50; Catalogue!$B$2:$B$50; "Introuvable")</div>
      <h3>2. INDEX + EQUIV</h3>
      <div class="formula-card">=INDEX(plage_renvoi; EQUIV(valeur_cherchée; plage_recherche; 0))</div>
    `,
    shortcuts: [
      { key: "F4", desc: "Figer les plages de recherche" }
    ],
    exerciseHtml: `
      <ol>
        <li>Sur Excel, utilisez <code>RECHERCHEX</code> pour rapatrier les prix depuis un onglet Catalogue.</li>
        <li>Dans la grille ci-dessous, calculez le montant de la commande P02 en <strong>C2</strong> (<code>=B2*E2</code>).</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> le montant en C2 doit afficher <strong>125 000</strong>.</div>
    `,
    grid: [
      ["Code", "Qté", "Montant", "Code_Cat", "PU_FCFA"],
      ["P02", 5, "", "P02", 25000],
      ["P01", 2, "", "P01", 10000]
    ],
    defaultCell: "C2",
    targetCell: "C2",
    expectedValue: 125000
  },
  {
    id: 13,
    part: "Partie IV • Recherche & Audit",
    isCongo: false,
    mode: "practice",
    title: "Chapitre 13 : Les tableaux dynamiques d'Excel 365",
    tags: ["Audio inclus", "Exercice d'application", "UNIQUE", "FILTRE", "TRIER"],
    theoryHtml: `
      <h3>Formules dynamiques à déversement</h3>
      <p>Une formule dynamique déverse plusieurs résultats dans les cellules voisines (si la zone de destination n'est pas vide, Excel affiche <code>#PROPAGATION!</code>) :</p>
      <div class="formula-card">=UNIQUE(A2:A100)<br>=FILTRE(A2:D100; (C2:C100="Validé")*(D2:D100&gt;50000); "Aucun résultat")<br>=TRIER(A2:D100; 4; -1)</div>
    `,
    shortcuts: [
      { key: "Ctrl + Maj + Entrée", desc: "Validation matricielle classique" }
    ],
    exerciseHtml: `
      <ol>
        <li>Sur Excel 365, extrayez la liste unique et triée avec <code>=TRIER(UNIQUE(A2:A50))</code>.</li>
        <li>Dans la grille ci-dessous, calculez la moyenne des ventes validées en <strong>C5</strong> via <code>=MOYENNE(C2:C4)</code>.</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> la moyenne en C5 doit être égale à <strong>80 000</strong>.</div>
    `,
    grid: [
      ["Produit", "Statut", "Montant"],
      ["Clavier", "Validé", 60000],
      ["Écran", "Validé", 120000],
      ["Câble", "Validé", 60000],
      ["Moyenne", "", ""]
    ],
    defaultCell: "C5",
    targetCell: "C5",
    expectedValue: 80000
  },
  {
    id: 14,
    part: "Partie IV • Recherche & Audit",
    isCongo: false,
    mode: "practice",
    title: "Chapitre 14 : Zéro erreur : audit, protection et collaboration",
    tags: ["Audio inclus", "Exercice d'application", "SIERREUR", "Protection"],
    theoryHtml: `
      <h3>1. Les 7 erreurs Excel et SIERREUR</h3>
      <p>Diagnostiquez <code>#N/A</code>, <code>#VALEUR!</code>, <code>#NOM?</code>, <code>#REF!</code>, <code>#DIV/0!</code>, <code>#NOMBRE!</code> et <code>#PROPAGATION!</code>. Interceptez-les proprement avec :</p>
      <div class="formula-card">=SIERREUR(formule; 0)</div>
      <h3>2. Protéger une feuille</h3>
      <p>Sélectionnez les cellules modifiables &gt; <strong>Ctrl + 1</strong> &gt; <em>Protection</em> &gt; décochez <strong>Verrouillée</strong>, puis activez <em>Révision &gt; Protéger la feuille</em>.</p>
    `,
    shortcuts: [
      { key: "Alt + M + P", desc: "Repérer les antécédents" }
    ],
    exerciseHtml: `
      <ol>
        <li>Évitez l'erreur <code>#DIV/0!</code> lorsque le nombre de clients est égal à zéro : en <strong>C2</strong>, saisissez <code>=SIERREUR(A2/B2;0)</code>.</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> la cellule C2 doit afficher proprement <strong>0</strong>.</div>
    `,
    grid: [
      ["Total_Ventes", "Nb_Clients", "Panier_Moyen"],
      [150000, 0, ""]
    ],
    defaultCell: "C2",
    targetCell: "C2",
    expectedValue: 0
  },

  // ================= PARTIE V : ANALYSE & VISUELS (MODE PRATIQUE) =================
  {
    id: 15,
    part: "Partie V • Analyse & Visuels",
    isCongo: false,
    mode: "practice",
    title: "Chapitre 15 : Trier, filtrer et Tableaux Croisés Dynamiques (TCD)",
    tags: ["Audio inclus", "Exercice d'application", "TCD", "Segments"],
    theoryHtml: `
      <h3>1. Tris multicritères et filtres</h3>
      <p>Activez les filtres avec <strong>Ctrl + Maj + L</strong> et utilisez <em>Données &gt; Trier</em> pour trier sur plusieurs niveaux.</p>
      <h3>2. Tableau Croisé Dynamique (TCD)</h3>
      <p>Cliquez dans le tableau &gt; <em>Insertion &gt; Tableau croisé dynamique</em>. Répartissez les champs dans <strong>Filtres, Colonnes, Lignes et Valeurs</strong>, ajoutez un <strong>Segment</strong> pour filtrer visuellement et actualisez avec <strong>Alt + F5</strong>.</p>
    `,
    shortcuts: [
      { key: "Ctrl + Maj + L", desc: "Activer les filtres" },
      { key: "Alt + F5", desc: "Actualiser un TCD" }
    ],
    exerciseHtml: `
      <ol>
        <li>Sur Excel, construisez un TCD par Vendeur et Région avec un Segment connecté.</li>
        <li>Dans la grille ci-dessous, calculez la part du Vendeur A en <strong>C2</strong> (<code>=B2/B4</code>).</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> la part en C2 doit être <strong>0,4</strong> (soit 40 %).</div>
    `,
    grid: [
      ["Vendeur", "CA_FCFA", "Part"],
      ["Vendeur A", 400000, ""],
      ["Vendeur B", 600000, 0.6],
      ["Total", 1000000, 1]
    ],
    defaultCell: "C2",
    targetCell: "C2",
    expectedValue: 0.4
  },
  {
    id: 16,
    part: "Partie V • Analyse & Visuels",
    isCongo: false,
    mode: "practice",
    title: "Chapitre 16 : Graphiques percutants, Sparklines et cartes",
    tags: ["Audio inclus", "Exercice d'application", "Graphiques", "Sparklines"],
    theoryHtml: `
      <h3>1. Graphiques et Graphiques Croisés Dynamiques</h3>
      <p>Dans l'onglet <strong>Insertion</strong>, choisissez Histogramme pour comparer, Courbes pour une évolution temporelle, ou Secteurs pour une répartition simple.</p>
      <h3>2. Sparklines et Cartes</h3>
      <p>Les <strong>Sparklines</strong> (<em>Insertion &gt; Graphiques sparkline</em>) insèrent un mini-graphique de tendance directement dans une cellule.</p>
    `,
    shortcuts: [
      { key: "Alt + F1", desc: "Insérer un graphique rapidement" }
    ],
    exerciseHtml: `
      <ol>
        <li>Insérez un graphique en courbes et des Sparklines sur votre suivi mensuel.</li>
        <li>Dans la grille ci-dessous, calculez la variation entre Janvier et Février en <strong>D2</strong> (<code>=C2-B2</code>).</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> la variation en D2 doit être <strong>75 000</strong>.</div>
    `,
    grid: [
      ["Agence", "Janvier", "Février", "Variation"],
      ["Brazzaville", 325000, 400000, ""]
    ],
    defaultCell: "D2",
    targetCell: "D2",
    expectedValue: 75000
  },
  {
    id: 17,
    part: "Partie V • Analyse & Visuels",
    isCongo: false,
    mode: "practice",
    title: "Chapitre 17 : Power Query et simulation de scénarios (Valeur cible)",
    tags: ["Audio inclus", "Exercice d'application", "Power Query", "Valeur cible"],
    theoryHtml: `
      <h3>1. Power Query</h3>
      <p>Cliquez dans votre tableau &gt; <em>Données &gt; À partir d'un tableau ou d'une plage</em>. Nettoyez colonnes et types dans l'éditeur (chaque action est mémorisée dans Étapes appliquées) puis cliquez sur <em>Fermer et charger</em>.</p>
      <h3>2. Valeur cible</h3>
      <p><em>Données &gt; Analyse de scénarios &gt; Valeur cible</em> résout automatiquement la valeur d'entrée nécessaire pour atteindre un objectif chiffré.</p>
    `,
    shortcuts: [
      { key: "Alt + F5", desc: "Actualiser Power Query" }
    ],
    exerciseHtml: `
      <ol>
        <li>Utilisez <strong>Valeur cible</strong> sur Excel pour trouver combien d'unités à 5 000 FCFA donnent 250 000 FCFA.</li>
        <li>Dans la grille ci-dessous, vérifiez le chiffre d'affaires en <strong>C2</strong> avec 50 unités (<code>=A2*B2</code>).</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> le chiffre d'affaires en C2 doit être <strong>250 000</strong>.</div>
    `,
    grid: [
      ["Quantité", "Prix_FCFA", "Objectif_CA"],
      [50, 5000, ""]
    ],
    defaultCell: "C2",
    targetCell: "C2",
    expectedValue: 250000
  },

  // ================= PARTIE VI : NIVEAU EXPERT & PROJETS (MODE PRATIQUE) =================
  {
    id: 18,
    part: "Partie VI • Niveau Expert & Projets",
    isCongo: false,
    mode: "practice",
    title: "Chapitre 18 : Concevoir un Tableau de Bord (Dashboard) interactif",
    tags: ["Audio inclus", "Exercice d'application", "Dashboard", "3 onglets"],
    theoryHtml: `
      <h3>Architecture en 3 onglets : Data, Calculs, Dashboard</h3>
      <ul>
        <li><strong>Data</strong> : Tableaux Structurés ou requêtes Power Query.</li>
        <li><strong>Calculs</strong> : Tableaux Croisés Dynamiques et synthèses.</li>
        <li><strong>Dashboard</strong> : 3 à 5 KPI clés en haut, quadrillage masqué (<em>Affichage &gt; Quadrillage</em>), 2 ou 3 couleurs cohérentes et Segments connectés.</li>
      </ul>
    `,
    shortcuts: [
      { key: "Ctrl + F1", desc: "Réduire / développer le ruban" }
    ],
    exerciseHtml: `
      <ol>
        <li>Organisez votre classeur en 3 onglets (<code>Data</code>, <code>Calculs</code>, <code>Dashboard</code>).</li>
        <li>Dans la grille ci-dessous, calculez le KPI Marge nette en <strong>C4</strong> (<code>=C2-C3</code>).</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> la marge nette en C4 doit valoir <strong>420 000</strong>.</div>
    `,
    grid: [
      ["Indicateur_KPI", "Période", "Valeur_FCFA"],
      ["Chiffre d'affaires", "T1 2026", 1200000],
      ["Charges totales", "T1 2026", 780000],
      ["Marge nette", "T1 2026", ""]
    ],
    defaultCell: "C4",
    targetCell: "C4",
    expectedValue: 420000
  },
  {
    id: 19,
    part: "Partie VI • Niveau Expert & Projets",
    isCongo: false,
    mode: "practice",
    title: "Chapitre 19 : Automatiser avec les Macros, VBA et raccourcis d'expert",
    tags: ["Audio inclus", "Exercice d'application", "Macros .xlsm", "VBA"],
    theoryHtml: `
      <h3>Enregistrer une macro et explorer le code VBA</h3>
      <p>Affichez l'onglet <strong>Développeur</strong> &gt; <em>Enregistrer une macro</em> &gt; exécutez vos actions &gt; <em>Arrêter l'enregistrement</em>. Enregistrez impérativement au format <strong>*.xlsm</strong> et ouvrez l'éditeur VBA avec <strong>Alt + F11</strong>.</p>
    `,
    shortcuts: [
      { key: "Alt + F11", desc: "Ouvrir l'éditeur VBA" },
      { key: "Ctrl + Flèches", desc: "Navigation rapide" }
    ],
    exerciseHtml: `
      <ol>
        <li>Enregistrez une macro de mise en forme et sauvegardez le classeur en <code>.xlsm</code>.</li>
        <li>Dans la grille ci-dessous, calculez en <strong>B2</strong> un bonus de 10 % si l'objectif dépasse 500 000 FCFA : <code>=SI(A2&gt;500000;A2*0.1;0)</code>.</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> le bonus en B2 doit être <strong>60 000</strong>.</div>
    `,
    grid: [
      ["Objectif_Atteint", "Bonus_10%"],
      [600000, ""]
    ],
    defaultCell: "B2",
    targetCell: "B2",
    expectedValue: 60000
  },
  {
    id: 20,
    part: "Partie VI • Niveau Expert & Projets",
    isCongo: false,
    mode: "practice",
    title: "Chapitre 20 : Les 5 Projets Complets de A à Z",
    tags: ["Audio inclus", "Exercice d'application", "5 Projets complets"],
    theoryHtml: `
      <h3>Les 5 projets de synthèse MasterClass</h3>
      <ol>
        <li><strong>Projet 1 — Gestionnaire de budget et trésorerie</strong> : Ctrl + T, listes déroulantes, cases à cocher, <code>SOMME.SI.ENS</code> et export PDF.</li>
        <li><strong>Projet 2 — Suivi commercial et classement automatique</strong> : <code>$</code>, <code>SI + ET/OU</code>, <code>TRIER</code> et <code>RECHERCHEX</code>.</li>
        <li><strong>Projet 3 — Convertisseur de devises &amp; simulateur de prix</strong> : table des taux, <code>SI.NON.DISP</code>, protection et Valeur cible.</li>
        <li><strong>Projet 4 — Suivi de stock &amp; réapprovisionnement</strong> : entrées/sorties, alertes <code>SI</code> et extraction dynamique <code>FILTRE</code>.</li>
        <li><strong>Projet 5 — Tableau de bord décisionnel multi-critères</strong> : Power Query, TCD, Segments et Sparklines.</li>
      </ol>
    `,
    shortcuts: [
      { key: "Ctrl + S", desc: "Sauvegarde régulière" }
    ],
    exerciseHtml: `
      <ol>
        <li>Réalisez les projets complets sur Excel et envoyez vos fichiers au formateur sur WhatsApp pour correction finale.</li>
        <li>Dans la grille ci-dessous, calculez le budget disponible en <strong>C4</strong> (<code>=C2-C3</code>).</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> le disponible en C4 doit valoir <strong>350 000</strong>.</div>
    `,
    grid: [
      ["Poste_Projet", "Devise", "Montant"],
      ["Budget Alloué", "FCFA", 1500000],
      ["Dépenses Engagées", "FCFA", 1150000],
      ["Disponible", "FCFA", ""]
    ],
    defaultCell: "C4",
    targetCell: "C4",
    expectedValue: 350000
  },

  // ================= PARTIE VII : SPÉCIAL CONGO-BRAZZAVILLE (MODE PRATIQUE) =================
  {
    id: 21,
    part: "Partie VII • Spécial Congo-Brazzaville",
    isCongo: true,
    mode: "practice",
    title: "Module A : Comptabilité SYSCOHADA & Suivi Caisse/Banque en FCFA",
    tags: ["Audio inclus", "Exercice d'application", "SYSCOHADA", "FCFA (XAF)", "Caisse 571"],
    theoryHtml: `
      <h3>1. Repères SYSCOHADA au quotidien</h3>
      <ul>
        <li><strong>571</strong> : Caisse (espèces en FCFA) • <strong>521</strong> : Banques locales (Brazzaville / Pointe-Noire) • <strong>585</strong> : Virements de fonds internes.</li>
        <li><strong>Classe 6</strong> : Charges (carburant, fournitures, loyers, télécom) • <strong>Classe 7</strong> : Ventes et prestations.</li>
      </ul>
      <h3>2. Règle d'or de la caisse en FCFA</h3>
      <p>Une caisse physique ne peut jamais descendre sous <strong>0 FCFA</strong>. On contrôle chaque ligne par un solde progressif et une alerte logique :</p>
      <div class="formula-card">Solde = Solde_Précédent + Encaissement - Décaissement<br>Contrôle =SI(Solde&lt;0; "ALERTE SOLDE NÉGATIF"; "OK")</div>
    `,
    shortcuts: [
      { key: "Ctrl + 1", desc: "Format # ##0 \"FCFA\"" },
      { key: "Ctrl + T", desc: "Tableau Structuré" }
    ],
    exerciseHtml: `
      <ol>
        <li>Sur Excel, tenez le journal de caisse (571) des <em>Établissements Ngouabi &amp; Fils (Brazzaville)</em> avec un solde d'ouverture de <strong>250 000 FCFA</strong>.</li>
        <li>Dans la grille ci-dessous, calculez le solde après la vente en <strong>D3</strong> (<code>=D2+B3-C3</code>), puis le solde après l'achat carburant en <strong>D4</strong> (<code>=D3+B4-C4</code>).</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> le solde en D3 doit être <strong>430 000</strong> et le solde final en D4 doit être <strong>385 000</strong> FCFA.</div>
    `,
    grid: [
      ["Compte_Libellé", "Encaissement", "Décaissement", "Solde_FCFA"],
      ["Solde d'ouverture", 0, 0, 250000],
      ["701 - Vente comptant", 180000, 0, ""],
      ["605 - Carburant/Fournitures", 0, 45000, ""]
    ],
    defaultCell: "D4",
    targetCell: "D4",
    expectedValue: 385000
  },
  {
    id: 22,
    part: "Partie VII • Spécial Congo-Brazzaville",
    isCongo: true,
    mode: "practice",
    title: "Module B : Facturation, TVA (18 %) & Suivi des Créances Clients",
    tags: ["Audio inclus", "Exercice d'application", "TVA 18 %", "NIU", "ARRONDI"],
    theoryHtml: `
      <h3>1. Facture commerciale conforme au Congo-Brazzaville</h3>
      <p>Intégrez les mentions légales (NIU, RCCM, n° séquentiel) et automatisez le calcul HT, TVA (<strong>18 %</strong>) et Net à payer TTC arrondi au franc CFA entier :</p>
      <div class="formula-card">TVA_18% =ARRONDI(Total_HT * 0.18; 0)<br>Statut_Créance =SI(Reste&lt;=0; "Soldée"; SI(Echeance&lt;AUJOURDHUI(); "En retard"; "En cours"))</div>
    `,
    shortcuts: [
      { key: "F4", desc: "Figer la cellule Taux_TVA" }
    ],
    exerciseHtml: `
      <ol>
        <li>Dans la grille ci-dessous, calculez la TVA (18 %) en <strong>B3</strong> (<code>=ARRONDI(B2*0.18;0)</code>) puis le Net TTC en <strong>B4</strong> (<code>=B2+B3</code>).</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> la TVA en B3 vaut <strong>91 080</strong> et le Net TTC en B4 vaut <strong>597 080</strong> FCFA.</div>
    `,
    grid: [
      ["Rubrique_Facture", "Montant_FCFA"],
      ["Total Hors Taxes (HT)", 506000],
      ["TVA (18 %)", ""],
      ["Net à payer TTC", ""]
    ],
    defaultCell: "B4",
    targetCell: "B4",
    expectedValue: 597080
  },
  {
    id: 23,
    part: "Partie VII • Spécial Congo-Brazzaville",
    isCongo: true,
    mode: "practice",
    title: "Module C : Gestion de Stock, Prix de Revient & Logistique",
    tags: ["Audio inclus", "Exercice d'application", "Prix de revient", "Frais d'approche"],
    theoryHtml: `
      <h3>1. Coût d'achat rendu / Prix de revient unitaire</h3>
      <p>Entre Pointe-Noire, Brazzaville ou les départements, le coût réel intègre l'achat et les frais de transport/manutention :</p>
      <div class="formula-card">Cout_Revient_Unitaire = (Achat_FCFA + Transport_FCFA) / Quantite_Recue</div>
      <h3>2. Stock disponible et alerte de commande</h3>
      <div class="formula-card">Stock_Actuel = Stock_Initial + Entrees - Sorties<br>Alerte =SI(Stock_Actuel&lt;=Seuil_Alerte; "À COMMANDER"; "Stock OK")</div>
    `,
    shortcuts: [
      { key: "Ctrl + Maj + L", desc: "Filtrer les articles à commander" }
    ],
    exerciseHtml: `
      <ol>
        <li>Calculez le coût unitaire de revient de 50 cartons d'huile achetés 850 000 FCFA avec 75 000 FCFA de transport : entrez <code>=(C2+D2)/B2</code> en <strong>E2</strong>.</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> le coût unitaire de revient en E2 doit afficher <strong>18 500</strong> FCFA.</div>
    `,
    grid: [
      ["Article", "Qté", "Achat_FCFA", "Transport_FCFA", "Revient_Unit"],
      ["Carton Huile 20L", 50, 850000, 75000, ""]
    ],
    defaultCell: "E2",
    targetCell: "E2",
    expectedValue: 18500
  },
  {
    id: 24,
    part: "Partie VII • Spécial Congo-Brazzaville",
    isCongo: true,
    mode: "practice",
    title: "Module D : Trésorerie Prévisionnelle & Budget PME / Projet",
    tags: ["Audio inclus", "Exercice d'application", "Plan de trésorerie", "Valeur cible"],
    theoryHtml: `
      <h3>Piloter ses liquidités mois par mois en FCFA</h3>
      <p>Un plan de trésorerie anticipe les encaissements et décaissements mensuels afin d'éviter les tensions de liquidités :</p>
      <div class="formula-card">Flux_Net_Mois = Encaissements - Décaissements<br>Tresorerie_Cumulee = Tresorerie_Precedente + Flux_Net_Mois</div>
    `,
    shortcuts: [
      { key: "Alt + A + W + G", desc: "Accès rapide Valeur cible" }
    ],
    exerciseHtml: `
      <ol>
        <li>En partant d'une caisse initiale de <strong>300 000 FCFA</strong>, calculez le flux net de Janvier en <strong>B4</strong> (<code>=B2-B3</code>) puis la trésorerie fin Janvier en <strong>B5</strong> (<code>=300000+B4</code>).</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> la trésorerie fin Janvier en B5 doit valoir <strong>430 000</strong> FCFA.</div>
    `,
    grid: [
      ["Poste_Trésorerie", "Janvier"],
      ["Encaissements", 650000],
      ["Décaissements", 520000],
      ["Flux net du mois", ""],
      ["Trésorerie fin mois", ""]
    ],
    defaultCell: "B5",
    targetCell: "B5",
    expectedValue: 430000
  },
  {
    id: 25,
    part: "Partie VII • Spécial Congo-Brazzaville",
    isCongo: true,
    mode: "practice",
    title: "Module E : Préparer et Nettoyer ses Données Excel pour Sage",
    tags: ["Audio inclus", "Exercice d'application", "Sage Comptabilité", "Sage Paie", "SUPPRESPACE"],
    theoryHtml: `
      <h3>Éviter les rejets d'importation dans Sage Comptabilité &amp; Sage Paie</h3>
      <p>Avant d'exporter un fichier Excel vers un logiciel comptable ou de paie, nettoyez systématiquement les espaces invisibles, harmonisez la casse et formatez les dates/codes :</p>
      <div class="formula-card">=MAJUSCULE(SUPPRESPACE(EPURAGE(A2)))<br>=NOMPROPRE(SUPPRESPACE(B2))<br>=TEXTE(C2; "jj/mm/aaaa")</div>
    `,
    shortcuts: [
      { key: "Ctrl + H", desc: "Rechercher et remplacer" }
    ],
    exerciseHtml: `
      <ol>
        <li>Nettoyez le libellé brut en <strong>B2</strong> avec la formule : <code>=NOMPROPRE(SUPPRESPACE(A2))</code>.</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> la cellule B2 doit afficher proprement <strong>Vente Comptoir</strong>.</div>
    `,
    grid: [
      ["Libelle_Brut", "Libelle_Propre_Sage"],
      ["   vente   comptoir  ", ""]
    ],
    defaultCell: "B2",
    targetCell: "B2",
    expectedValue: "Vente Comptoir"
  }
];


(function attachFourProgressiveLevels() {
  const EXTRA_PRO_CASES = {
    9: {
      story: "<p><strong>Cas réel — Société Kongo Distribution (Brazzaville) :</strong> Lors de la clôture mensuelle des commissions de représentation, le service commercial transmet la grille des ventes nettes par représentant ainsi que le taux de commission contractuel applicable en cellule <strong>E2</strong> (8 %). La direction financière demande d'affecter à chaque représentant sa commission exacte en colonne <strong>C</strong>, en veillant à ce que la recopie vers le bas ne décalera pas le taux de référence.</p>",
      grid: [
        ["Représentant", "Ventes_Nettes", "Commission", "Taux_Contrat", 0.08],
        ["Mboungou", 450000, "", "", ""],
        ["Okemba", 625000, "", "", ""],
        ["Ndinga", 380000, "", "", ""]
      ],
      defaultCell: "C2",
      targetCell: "C3",
      expectedValue: 50000
    },
    10: {
      story: "<p><strong>Cas réel — Prime d'objectifs Agences (Brazzaville &amp; Pointe-Noire) :</strong> Pour toucher la prime trimestrielle d'excellence, un commercial doit réaliser un chiffre d'affaires d'au moins <strong>250 000 FCFA</strong> et opérer dans l'agence <strong>\"Pointe-Noire\"</strong>. Dans le tableau ci-dessous, la colonne <strong>D</strong> doit déterminer automatiquement l'éligibilité de chaque dossier en renvoyant <code>\"Prime\"</code> ou <code>\"Standard\"</code>.</p>",
      grid: [
        ["Commercial", "CA_Trimestre", "Agence", "Résultat"],
        ["Ngoma", 280000, "Pointe-Noire", ""],
        ["Sassou", 310000, "Brazzaville", ""],
        ["Kibamba", 240000, "Pointe-Noire", ""]
      ],
      defaultCell: "D2",
      targetCell: "D2",
      expectedValue: "Prime"
    },
    11: {
      story: "<p><strong>Cas réel — Audit des encaissements par pôle (Congo) :</strong> Le contrôleur de gestion consolide les opérations du mois selon le type d'opération (<code>\"Vente\"</code> ou <code>\"Avoir\"</code>) et la région. Il faut calculer en <strong>D6</strong> le total des montants correspondant aux opérations de type <code>\"Vente\"</code> dans la région <code>\"Centre\"</code>.</p>",
      grid: [
        ["Réf", "Type_Op", "Région", "Montant"],
        ["OP-01", "Vente", "Centre", 195000],
        ["OP-02", "Vente", "Nord", 140000],
        ["OP-03", "Vente", "Centre", 255000],
        ["OP-04", "Avoir", "Centre", 50000],
        ["", "", "Vente Centre :", ""]
      ],
      defaultCell: "D6",
      targetCell: "D6",
      expectedValue: 450000
    },
    12: {
      story: "<p><strong>Cas réel — Contrôle de facturation &amp; tarification (Brazzaville) :</strong> Une commande client porte sur une référence produit et une quantité commandée. Le tarif unitaire de référence figure dans le tableau de droite. Calculez en colonne <strong>C</strong> le montant total de la ligne 2 en croisant la référence de la commande avec le tarif unitaire correspondant.</p>",
      grid: [
        ["Référence", "Quantité", "Montant_Ligne", "Réf_Tarif", "PU_FCFA"],
        ["ART-10", 12, "", "ART-05", 15000],
        ["ART-05", 8, "", "ART-10", 35000],
        ["ART-12", 4, "", "ART-12", 50000]
      ],
      defaultCell: "C2",
      targetCell: "C2",
      expectedValue: 420000
    },
    13: {
      story: "<p><strong>Cas réel — Analyse des ventes validées (Pointe-Noire) :</strong> Sur un extrait de journal commercial, certaines lignes sont validées et d'autres en attente. La direction souhaite connaître le montant moyen des commandes validées figurant dans la colonne Montant afin d'évaluer le panier moyen validé.</p>",
      grid: [
        ["Dossier", "Statut", "Montant_FCFA"],
        ["CMD-101", "Validé", 140000],
        ["CMD-102", "Validé", 220000],
        ["CMD-103", "Validé", 180000],
        ["Panier moyen", "", ""]
      ],
      defaultCell: "C5",
      targetCell: "C5",
      expectedValue: 180000
    },
    14: {
      story: "<p><strong>Cas réel — Fiabilisation d'un ratio de rentabilité :</strong> Lors d'une revue mensuelle, un centre de coûts n'a enregistré aucune unité produite sur la période (0 unité), ce qui provoque une division par zéro lorsqu'on divise les coûts fixes par le volume. Sécurisez le calcul du coût unitaire en <strong>C2</strong> afin qu'aucune erreur d'affichage n'apparaisse et qu'une valeur numérique propre (0) soit renvoyée.</p>",
      grid: [
        ["Coûts_Fixes", "Unités_Produites", "Coût_Unitaire"],
        [480000, 0, ""]
      ],
      defaultCell: "C2",
      targetCell: "C2",
      expectedValue: 0
    },
    15: {
      story: "<p><strong>Cas réel — Répartition du chiffre d'affaires par commercial :</strong> Avant de présenter les résultats en comité de direction, l'analyste doit calculer la part relative du commercial <strong>Mboungou</strong> sur le chiffre d'affaires global de l'équipe (exprimée en proportion décimale dans la colonne Part).</p>",
      grid: [
        ["Commercial", "CA_FCFA", "Part_CA"],
        ["Mboungou", 750000, ""],
        ["Okemba", 1250000, 0.625],
        ["Total_Équipe", 2000000, 1]
      ],
      defaultCell: "C2",
      targetCell: "C2",
      expectedValue: 0.375
    },
    16: {
      story: "<p><strong>Cas réel — Évolution mensuelle des recettes (Brazzaville) :</strong> Le responsable financier compare les encaissements de Février à ceux de Janvier pour mesurer la croissance brute en FCFA sur l'agence de Brazzaville. Calculez l'écart en valeur absolue dans la colonne Variation.</p>",
      grid: [
        ["Agence", "Janvier_FCFA", "Février_FCFA", "Écart_FCFA"],
        ["Brazzaville", 640000, 795000, ""]
      ],
      defaultCell: "D2",
      targetCell: "D2",
      expectedValue: 155000
    },
    17: {
      story: "<p><strong>Cas réel — Modélisation de chiffre d'affaires prévisionnel :</strong> Un prestataire de services à Pointe-Noire facture à l'unité. Pour valider son budget prévisionnel avec 75 unités facturées au tarif unitaire indiqué, déterminez le chiffre d'affaires total correspondant dans la colonne Objectif_CA.</p>",
      grid: [
        ["Quantité_Prévue", "Tarif_Unit_FCFA", "Objectif_CA"],
        [75, 12000, ""]
      ],
      defaultCell: "C2",
      targetCell: "C2",
      expectedValue: 900000
    },
    18: {
      story: "<p><strong>Cas réel — Synthèse KPI pour comité de direction :</strong> Le tableau de bord exécutif consolide le chiffre d'affaires net et l'ensemble des charges d'exploitation de la période. Calculez en <strong>C4</strong> le résultat net opérationnel (Marge nette) à afficher sur le tableau de bord.</p>",
      grid: [
        ["Indicateur_KPI", "Période", "Montant_FCFA"],
        ["Chiffre d'affaires", "S1 2026", 2450000],
        ["Charges d'exploitation", "S1 2026", 1620000],
        ["Marge nette", "S1 2026", ""]
      ],
      defaultCell: "C4",
      targetCell: "C4",
      expectedValue: 830000
    },
    19: {
      story: "<p><strong>Cas réel — Règle d'attribution d'une prime d'accélération :</strong> La politique commerciale accorde une prime exceptionnelle de <strong>10 %</strong> du chiffre d'affaires uniquement aux dossiers dépassant le seuil de <strong>500 000 FCFA</strong> (0 sinon). Calculez la prime applicable en <strong>B2</strong> pour le dossier présenté.</p>",
      grid: [
        ["Montant_Dossier", "Prime_Exceptionnelle"],
        [850000, ""]
      ],
      defaultCell: "B2",
      targetCell: "B2",
      expectedValue: 85000
    },
    20: {
      story: "<p><strong>Cas réel — Pilotage budgétaire d'un projet d'équipement :</strong> Sur une enveloppe budgétaire allouée de 2 800 000 FCFA, plusieurs factures fournisseurs ont déjà été engagées. Déterminez en <strong>C4</strong> le reliquat budgétaire réellement disponible avant de lancer une nouvelle commande.</p>",
      grid: [
        ["Poste_Budget", "Devise", "Montant"],
        ["Enveloppe Globale", "FCFA", 2800000],
        ["Engagements Validés", "FCFA", 1975000],
        ["Reliquat Disponible", "FCFA", ""]
      ],
      defaultCell: "C4",
      targetCell: "C4",
      expectedValue: 825000
    },
    21: {
      story: "<p><strong>Cas réel — Arrêté de caisse espèces (Compte 571 — Brazzaville) :</strong> En fin de journée, le caissier doit justifier le solde de la caisse principale (571) après l'enregistrement des encaissements clients et des règlements en espèces. Calculez le solde final en <strong>D4</strong> à partir du solde d'ouverture et des mouvements successifs.</p>",
      grid: [
        ["Compte_Libellé", "Encaissement", "Décaissement", "Solde_FCFA"],
        ["571 - Solde d'ouverture", 0, 0, 420000],
        ["701 - Encaissement client", 310000, 0, ""],
        ["624 - Transport / Courses", 0, 85000, ""]
      ],
      defaultCell: "D4",
      targetCell: "D4",
      expectedValue: 645000
    },
    22: {
      story: "<p><strong>Cas réel — Établissement d'une facture client (TVA 18 % — Congo) :</strong> Pour une prestation facturée 845 000 FCFA Hors Taxes, le service comptable doit déterminer la TVA collectée (18 %, arrondie au franc CFA entier) puis le montant total TTC dû par le client en <strong>B4</strong>.</p>",
      grid: [
        ["Rubrique_Facture", "Montant_FCFA"],
        ["Total Hors Taxes (HT)", 845000],
        ["TVA collectée (18 %)", ""],
        ["Net à payer TTC", ""]
      ],
      defaultCell: "B4",
      targetCell: "B4",
      expectedValue: 997100
    },
    23: {
      story: "<p><strong>Cas réel — Calcul du coût de revient rendu entre Pointe-Noire et Brazzaville :</strong> Une entreprise importe 120 cartons de marchandises pour un montant d'achat de 1 620 000 FCFA et engage 240 000 FCFA de fret et manutention. Déterminez le coût de revient unitaire réel par carton en <strong>E2</strong> pour fixer un prix de vente rentable.</p>",
      grid: [
        ["Article", "Quantité", "Achat_FCFA", "Fret_FCFA", "Revient_Unitaire"],
        ["Carton Marchandise", 120, 1620000, 240000, ""]
      ],
      defaultCell: "E2",
      targetCell: "E2",
      expectedValue: 15500
    },
    24: {
      story: "<p><strong>Cas réel — Prévision de trésorerie mensuelle d'une PME :</strong> Avec une trésorerie de départ de 500 000 FCFA, l'entreprise prévoit 1 150 000 FCFA d'encaissements et 890 000 FCFA de décaissements sur le mois. Calculez en <strong>B5</strong> la trésorerie prévisionnelle en fin de mois.</p>",
      grid: [
        ["Poste_Trésorerie", "Mois_1"],
        ["Encaissements prévus", 1150000],
        ["Décaissements prévus", 890000],
        ["Flux net mensuel", ""],
        ["Trésorerie fin de mois", ""]
      ],
      defaultCell: "B5",
      targetCell: "B5",
      expectedValue: 760000
    },
    25: {
      story: "<p><strong>Cas réel — Nettoyage d'un libellé comptable avant import Sage :</strong> Un export brut issu d'une caisse contient des espaces superflus en début, milieu et fin de chaîne ainsi qu'une casse irrégulière. Formatez proprement le libellé en <strong>B2</strong> (première lettre de chaque mot en majuscule, espaces normalisés) afin qu'il soit accepté sans rejet dans Sage Comptabilité.</p>",
      grid: [
        ["Libellé_Brut_Export", "Libellé_Sage_Propre"],
        ["   règlement   fournisseur   ", ""]
      ],
      defaultCell: "B2",
      targetCell: "B2",
      expectedValue: "Règlement Fournisseur"
    }
  };

  LESSONS.forEach(lesson => {
    if (lesson.mode !== "practice") return;
    const pro = EXTRA_PRO_CASES[lesson.id] || {
      story: `<p><strong>Cas réel d'entreprise :</strong> ${lesson.title}. Analysez les données du tableau ci-dessous et calculez le résultat attendu dans la cellule <strong>${lesson.targetCell}</strong> à l'aide des fonctions étudiées dans ce chapitre.</p>`,
      grid: lesson.grid,
      defaultCell: lesson.defaultCell,
      targetCell: lesson.targetCell,
      expectedValue: lesson.expectedValue
    };

    // Niveau 1 : Débutant (guidé avec indice)
    const lvl1 = {
      key: "debutant",
      badge: "Niveau 1 • Débutant",
      title: "Débutant — Application guidée",
      instructionsHtml: lesson.exerciseHtml,
      grid: lesson.grid.map(r => [...r]),
      defaultCell: lesson.defaultCell,
      targetCell: lesson.targetCell,
      expectedValue: lesson.expectedValue
    };

    // Niveau 2 : Amateur (cas pratique avec moins d'étapes, indice conservé)
    const lvl2 = {
      key: "amateur",
      badge: "Niveau 2 • Amateur",
      title: "Amateur — Cas pratique intermédiaire",
      instructionsHtml: `<p>Appliquez la méthode du chapitre sur ce cas pratique sans détailler chaque clic.</p><div class="control-hint"><strong>Indice de vérification :</strong> la cellule cible <strong>${pro.targetCell}</strong> doit afficher <strong>${typeof pro.expectedValue === "number" ? pro.expectedValue.toLocaleString("fr-FR") : pro.expectedValue}</strong>.</div>`,
      grid: pro.grid.map(r => [...r]),
      defaultCell: pro.defaultCell,
      targetCell: pro.targetCell,
      expectedValue: pro.expectedValue
    };

    // Niveau 3 : Semi-professionnel (aucune indication de formule ni d'étape)
    const lvl3 = {
      key: "semi_pro",
      badge: "Niveau 3 • Semi-professionnel",
      title: "Semi-professionnel — Mise en situation sans guide",
      instructionsHtml: `<p>Renseignez la formule appropriée dans la cellule <strong>${pro.targetCell}</strong> selon les règles du chapitre. Aucune indication de formule n'est fournie à ce niveau.</p>`,
      grid: pro.grid.map(r => [...r]),
      defaultCell: pro.defaultCell,
      targetCell: pro.targetCell,
      expectedValue: pro.expectedValue
    };

    // Niveau 4 : Professionnel (cas réel profond, aucune instruction ni indice)
    const lvl4 = {
      key: "professionnel",
      badge: "Niveau 4 • Professionnel",
      title: "Professionnel — Cas réel complet",
      instructionsHtml: `<div class="pro-case-box">${pro.story}</div>`,
      grid: pro.grid.map(r => [...r]),
      defaultCell: pro.defaultCell,
      targetCell: pro.targetCell,
      expectedValue: pro.expectedValue
    };

    lesson.levels = [lvl1, lvl2, lvl3, lvl4];
  });
})();
