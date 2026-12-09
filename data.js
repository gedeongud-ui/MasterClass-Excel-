const WHATSAPP_NUMBER = "242050447163";
const DISPLAY_PHONE = "05 044 71 63";

const LESSONS = [
  // PARTIE I
  {
    id: 1,
    part: "Partie I • Fondations",
    isCongo: false,
    title: "Chapitre 1 : Découvrir l'environnement Microsoft Excel",
    tags: ["Débutant", "Interface", "Ctrl + S"],
    theoryHtml: `
      <h3>1. Qu'est-ce que Microsoft Excel ?</h3>
      <p>Microsoft Excel est un tableur-grapheur composé de colonnes (lettres A à XFD) et de lignes (1 à 1 048 576) dont l'intersection forme des cellules (ex. <strong>A1</strong>, <strong>B2</strong>, <strong>D10</strong>). C'est un moteur de calcul dynamique pour la comptabilité, le commerce, les stocks et le suivi budgétaire.</p>
      <h3>2. Les 6 zones indispensables de l'écran</h3>
      <ul>
        <li><strong>Barre d'accès rapide</strong> : Enregistrer, Annuler, Rétablir.</li>
        <li><strong>Ruban</strong> : onglets <em>Fichier, Accueil, Insertion, Mise en page, Formules, Données, Révision, Affichage</em>.</li>
        <li><strong>Zone Nom</strong> : affiche l'adresse de la cellule active (ex. B2).</li>
        <li><strong>Barre de formule</strong> : affiche la formule cachée derrière un résultat.</li>
        <li><strong>Grille de calcul</strong> : zone de saisie des textes, nombres, dates et formules.</li>
        <li><strong>Barre d'état &amp; onglets</strong> : gestion des feuilles et zoom.</li>
      </ul>
      <h3>3. Enregistrer sans jamais perdre son travail</h3>
      <p>Appuyez sur <strong>Ctrl + S</strong>, choisissez le format <strong>Classeur Excel (*.xlsx)</strong> et sauvegardez toutes les 5 à 10 minutes.</p>
    `,
    shortcuts: [
      { key: "Ctrl + S", desc: "Enregistrer" },
      { key: "Ctrl + Z", desc: "Annuler" },
      { key: "Ctrl + Y", desc: "Rétablir" }
    ],
    exerciseHtml: `
      <ol>
        <li>Créez un classeur <code>Exercice_Chapitre_1.xlsx</code> (ou utilisez le simulateur ci-dessous).</li>
        <li>Saisissez les en-têtes : <strong>Article</strong> (A1), <strong>Quantité</strong> (B1), <strong>Prix_FCFA</strong> (C1) et <strong>Total_FCFA</strong> (D1).</li>
        <li>En <strong>D2</strong>, calculez le montant total de la ligne 2 avec la formule <code>=B2*C2</code>.</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> le total en D2 doit afficher <strong>15 000</strong>.</div>
    `,
    grid: [
      ["Article", "Quantité", "Prix_FCFA", "Total_FCFA"],
      ["Cahier 200p", 10, 1500, ""],
      ["Stylo bleu", 20, 250, ""]
    ],
    defaultCell: "D2",
    targetCell: "D2",
    expectedValue: 15000,
    showPublicSolution: true,
    publicSolutionHtml: `
      <h3>Corrigé de démonstration (Chapitre 1)</h3>
      <p>En cellule <strong>D2</strong>, saisissez <code>=B2*C2</code> puis appuyez sur <strong>Entrée</strong>. Excel multiplie 10 par 1 500 et affiche <strong>15 000</strong>. (Sur les chapitres suivants, vous pourrez obtenir les corrigés complets directement auprès du formateur sur WhatsApp).</p>
    `
  },
  {
    id: 2,
    part: "Partie I • Fondations",
    isCongo: false,
    title: "Chapitre 2 : Organiser classeurs, feuilles, lignes et colonnes",
    tags: ["Feuilles", "Figer les volets", "Maj + F11"],
    theoryHtml: `
      <h3>1. Maîtriser les feuilles d'un classeur</h3>
      <ul>
        <li><strong>Ajouter une feuille</strong> : cliquez sur le bouton <strong>+</strong> en bas des onglets (ou <strong>Maj + F11</strong>).</li>
        <li><strong>Renommer &amp; colorier</strong> : double-cliquez sur l'onglet pour le renommer ; clic droit &gt; <em>Couleur d'onglet</em>.</li>
        <li><strong>Dupliquer rapidement</strong> : maintenez <strong>Ctrl</strong> tout en faisant glisser l'onglet.</li>
      </ul>
      <h3>2. Lignes, colonnes et confort d'affichage</h3>
      <ul>
        <li>Double-cliquez entre deux lettres de colonnes pour ajuster automatiquement la largeur.</li>
        <li><strong>Figer les volets</strong> : <em>Affichage &gt; Figer les volets &gt; Figer la ligne supérieure</em> pour garder les titres visibles lors du défilement.</li>
      </ul>
    `,
    shortcuts: [
      { key: "Maj + F11", desc: "Nouvelle feuille" },
      { key: "Ctrl + Glisser", desc: "Dupliquer un onglet" },
      { key: "Ctrl + Molette", desc: "Zoomer" }
    ],
    exerciseHtml: `
      <ol>
        <li>Renommez <code>Feuil1</code> en <strong>Ventes_Janvier</strong> (onglet vert) et dupliquez-la en <strong>Ventes_Fevrier</strong> (onglet bleu).</li>
        <li>Uniformisez les colonnes A:D et figez la ligne 1.</li>
        <li>Dans le simulateur, calculez en <strong>D2</strong> et <strong>D3</strong> les totaux, puis la somme globale en <strong>D4</strong> (<code>=SOMME(D2:D3)</code>).</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> le total global en D4 doit être égal à <strong>45 000</strong>.</div>
    `,
    grid: [
      ["Article", "Quantité", "Prix_Unitaire", "Total"],
      ["Clé USB 32Go", 3, 7000, 21000],
      ["Souris sans fil", 4, 6000, 24000],
      ["TOTAL", "", "", ""]
    ],
    defaultCell: "D4",
    targetCell: "D4",
    expectedValue: 45000,
    showPublicSolution: true,
    publicSolutionHtml: `
      <h3>Corrigé de démonstration (Chapitre 2)</h3>
      <p>1. Double-cliquez sur l'onglet pour le renommer <code>Ventes_Janvier</code>, maintenez <strong>Ctrl</strong> en le glissant pour créer <code>Ventes_Fevrier</code>.<br>
      2. En cellule <strong>D4</strong>, utilisez <code>=SOMME(D2:D3)</code> pour obtenir <strong>45 000</strong>.</p>
    `
  },
  {
    id: 3,
    part: "Partie I • Fondations",
    isCongo: false,
    title: "Chapitre 3 : Saisie rapide et poignée de recopie (« la tirette »)",
    tags: ["Poignée de recopie", "Séries", "Productivité"],
    theoryHtml: `
      <h3>1. Navigation et corrections rapides</h3>
      <p>Appuyez sur <strong>Entrée</strong> pour descendre d'une ligne, <strong>Tab</strong> pour passer à droite, <strong>Suppr</strong> pour effacer le contenu seul, et <strong>Ctrl + Z</strong> pour annuler une erreur.</p>
      <h3>2. La poignée de recopie (+)</h3>
      <p>Placez le curseur sur le petit carré vert dans le coin inférieur droit d'une cellule sélectionnée et étirez :</p>
      <ul>
        <li><strong>Répétition</strong> : une valeur unique (ex. <em>Payé</em>) est dupliquée sur toute la plage.</li>
        <li><strong>Incrémentation intelligente</strong> : <em>Lundi</em>, <em>Janvier</em>, <em>Article 1</em> ou une suite <em>1 ; 3</em> s'incrémentent automatiquement.</li>
      </ul>
    `,
    shortcuts: [
      { key: "Tab", desc: "Cellule à droite" },
      { key: "Entrée", desc: "Cellule en dessous" },
      { key: "Ctrl + D", desc: "Recopier vers le bas" }
    ],
    exerciseHtml: `
      <ol>
        <li>Sur Excel, saisissez <strong>Article 1</strong> en A2 et étirez jusqu'en A11, puis <strong>Janvier</strong> en E1 jusqu'à <strong>Juin</strong> en J1.</li>
        <li>Dans le simulateur, complétez la progression arithmétique en <strong>A4</strong> (suite de 10, 20, 30...) et calculez le total en <strong>B5</strong>.</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> le total des ventes du trimestre (B2:B4) en <strong>B5</strong> doit donner <strong>180 000</strong>.</div>
    `,
    grid: [
      ["Mois", "Recettes_FCFA"],
      ["Janvier", 50000],
      ["Février", 60000],
      ["Mars", 70000],
      ["Total Trimestre", ""]
    ],
    defaultCell: "B5",
    targetCell: "B5",
    expectedValue: 180000,
    showPublicSolution: false
  },
  {
    id: 4,
    part: "Partie I • Fondations",
    isCongo: false,
    title: "Chapitre 4 : Mise en page, impression et export PDF",
    tags: ["PDF", "Ctrl + P", "Orientation Paysage"],
    theoryHtml: `
      <h3>1. Éviter les tableaux coupés à l'impression</h3>
      <p>Dans l'onglet <strong>Mise en page</strong> :</p>
      <ul>
        <li>Choisissez l'<strong>Orientation</strong> (Portrait ou Paysage).</li>
        <li>Réglez <strong>Largeur : 1 page</strong> et <strong>Hauteur : Automatique</strong> pour qu'un tableau large tienne toujours sur une seule page en largeur.</li>
        <li>Définissez la <strong>Zone d'impression</strong> et ajoutez les numéros de page dans l'en-tête/pied de page.</li>
      </ul>
      <h3>2. Aperçu et export PDF propre</h3>
      <p>Contrôlez avec <strong>Ctrl + P</strong>, puis cliquez sur <em>Fichier &gt; Enregistrer sous &gt; PDF (*.pdf)</em>.</p>
    `,
    shortcuts: [
      { key: "Ctrl + P", desc: "Aperçu avant impression" },
      { key: "F12", desc: "Enregistrer sous (PDF/XLSX)" }
    ],
    exerciseHtml: `
      <ol>
        <li>Préparez un relevé de frais en orientation <strong>Paysage</strong>, largeur <strong>1 page</strong>, et exportez-le en PDF.</li>
        <li>Dans le simulateur, calculez le net à payer en <strong>C4</strong> (<code>=C2-C3</code>).</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> le net en C4 doit valoir <strong>215 000</strong>.</div>
    `,
    grid: [
      ["Rubrique", "Code", "Montant_FCFA"],
      ["Total Brut", "BRUT", 250000],
      ["Retenues", "RET", 35000],
      ["Net à payer", "NET", ""]
    ],
    defaultCell: "C4",
    targetCell: "C4",
    expectedValue: 215000,
    showPublicSolution: false
  },

  // PARTIE II
  {
    id: 5,
    part: "Partie II • Structure & Fiabilité",
    isCongo: false,
    title: "Chapitre 5 : Soigner l'apparence et comprendre les formats",
    tags: ["Ctrl + 1", "Dates Excel", "Formats"],
    theoryHtml: `
      <h3>1. Mise en forme et règle sur la fusion</h3>
      <p>Utilisez <strong>Fusionner et centrer</strong> uniquement pour le titre général au-dessus d'un tableau (ex. <code>A1:D1</code>), <strong>jamais</strong> à l'intérieur d'une base de données.</p>
      <h3>2. Formats de cellules (Ctrl + 1) et secret des dates</h3>
      <p>Excel stocke chaque date sous forme d'un entier (nombre de jours depuis le 1er janvier 1900). Si une date affiche <code>46000</code>, appuyez sur <strong>Ctrl + 1</strong> et appliquez le format <strong>Date</strong>.</p>
    `,
    shortcuts: [
      { key: "Ctrl + 1", desc: "Format de cellule" },
      { key: "Ctrl + G", desc: "Gras" },
      { key: "Ctrl + ;", desc: "Insérer la date du jour" }
    ],
    exerciseHtml: `
      <ol>
        <li>Formatez une colonne Date en Date et une colonne Montant en Monétaire FCFA.</li>
        <li>Dans le simulateur, calculez en <strong>C3</strong> le montant TTC avec une TVA de 18% sur le montant HT en B3 (<code>=B3*1.18</code>).</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> le montant TTC en C3 doit être <strong>118 000</strong>.</div>
    `,
    grid: [
      ["Facture", "Montant_HT", "Montant_TTC"],
      ["FAC-01", 50000, 59000],
      ["FAC-02", 100000, ""]
    ],
    defaultCell: "C3",
    targetCell: "C3",
    expectedValue: 118000,
    showPublicSolution: false
  },
  {
    id: 6,
    part: "Partie II • Structure & Fiabilité",
    isCongo: false,
    title: "Chapitre 6 : La règle d'or des données et Tableaux Structurés",
    tags: ["Ctrl + T", "Tableau Structuré", "Ligne des totaux"],
    theoryHtml: `
      <h3>1. La règle d'or d'une base de données fiable</h3>
      <ul>
        <li><strong>1 ligne = 1 enregistrement</strong> et <strong>1 colonne = 1 seul type d'information</strong>.</li>
        <li>Une seule ligne d'en-têtes claire, sans ligne vide, sans colonne vide ni sous-total intercalé.</li>
      </ul>
      <h3>2. Convertir en Tableau Structuré (Ctrl + T)</h3>
      <p>Cliquez dans votre tableau et appuyez sur <strong>Ctrl + T</strong> : vos formules s'étendent automatiquement à chaque nouvelle ligne et vous pouvez activer la <strong>Ligne des totaux</strong> en un clic.</p>
    `,
    shortcuts: [
      { key: "Ctrl + T", desc: "Créer un Tableau Structuré" },
      { key: "Ctrl + Maj + T", desc: "Activer la ligne des totaux" }
    ],
    exerciseHtml: `
      <ol>
        <li>Convertissez un tableau de dépenses en Tableau Structuré avec <strong>Ctrl + T</strong> et activez la Ligne des totaux.</li>
        <li>Dans le simulateur, calculez le total des montants en <strong>C5</strong> via <code>=SOMME(C2:C4)</code>.</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> le total en C5 doit afficher <strong>95 000</strong>.</div>
    `,
    grid: [
      ["Catégorie", "Libellé", "Montant"],
      ["Transport", "Course taxi", 15000],
      ["Fournitures", "Papier A4", 25000],
      ["Télécom", "Forfait fibre", 55000],
      ["Total", "", ""]
    ],
    defaultCell: "C5",
    targetCell: "C5",
    expectedValue: 95000,
    showPublicSolution: false
  },
  {
    id: 7,
    part: "Partie II • Structure & Fiabilité",
    isCongo: false,
    title: "Chapitre 7 : Sécuriser la saisie et automatiser l'affichage",
    tags: ["Listes déroulantes", "Mise en forme conditionnelle", "Modèle .xltx"],
    theoryHtml: `
      <h3>1. Listes déroulantes &amp; Validation des données</h3>
      <p>Allez dans <em>Données &gt; Validation des données &gt; Liste</em> et saisissez vos choix séparés par un point-virgule (ex. <code>En cours;Validé;Annulé</code>) pour éliminer les fautes de frappe.</p>
      <h3>2. Cases à cocher et Mise en forme conditionnelle</h3>
      <ul>
        <li><em>Insertion &gt; Case à cocher</em> : une case cochée vaut <strong>VRAI</strong>, décochée <strong>FAUX</strong>.</li>
        <li><em>Accueil &gt; Mise en forme conditionnelle</em> : colore automatiquement les retards, doublons ou seuils critiques.</li>
      </ul>
    `,
    shortcuts: [
      { key: "Alt + ↓", desc: "Ouvrir une liste déroulante" }
    ],
    exerciseHtml: `
      <ol>
        <li>Créez une liste déroulante <code>En attente;Expédié;Livré;Annulé</code> et mettez en rouge le statut <em>Annulé</em>.</li>
        <li>Dans le simulateur, comptez le nombre de commandes <strong>"Livré"</strong> en <strong>B6</strong> avec <code>=NB.SI(B2:B5;"Livré")</code>.</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> le nombre de commandes livrées en B6 doit être <strong>2</strong>.</div>
    `,
    grid: [
      ["Commande", "Statut"],
      ["CMD-01", "Livré"],
      ["CMD-02", "Annulé"],
      ["CMD-03", "Livré"],
      ["CMD-04", "En attente"],
      ["Nb Livrées", ""]
    ],
    defaultCell: "B6",
    targetCell: "B6",
    expectedValue: 2,
    showPublicSolution: false
  },
  {
    id: 8,
    part: "Partie II • Structure & Fiabilité",
    isCongo: false,
    title: "Chapitre 8 : Nettoyer et préparer des données brutes",
    tags: ["Doublons", "Convertir", "Ctrl + E"],
    theoryHtml: `
      <h3>Trois outils indispensables pour nettoyer un fichier</h3>
      <ul>
        <li><strong>Supprimer les doublons</strong> : <em>Données &gt; Supprimer les doublons</em> en cochant les colonnes clés.</li>
        <li><strong>Convertir du texte en colonnes</strong> : <em>Données &gt; Convertir &gt; Délimité</em> (point-virgule, virgule, espace).</li>
        <li><strong>Remplissage instantané (Ctrl + E)</strong> : saisissez le premier exemple extrait dans la colonne voisine et appuyez sur <strong>Ctrl + E</strong>.</li>
      </ul>
    `,
    shortcuts: [
      { key: "Ctrl + E", desc: "Remplissage instantané (Flash Fill)" }
    ],
    exerciseHtml: `
      <ol>
        <li>Nettoyez une liste brute avec <em>Supprimer les doublons</em> et testez <strong>Ctrl + E</strong> pour extraire les prénoms.</li>
        <li>Dans le simulateur, utilisez <code>=NBVAL(A2:A5)</code> en <strong>A6</strong> pour compter le nombre d'éléments non vides.</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> le résultat en A6 doit être <strong>4</strong>.</div>
    `,
    grid: [
      ["Code_Client"],
      ["CL-101"],
      ["CL-102"],
      ["CL-103"],
      ["CL-104"],
      [""]
    ],
    defaultCell: "A6",
    targetCell: "A6",
    expectedValue: 4,
    showPublicSolution: false
  },

  // PARTIE III
  {
    id: 9,
    part: "Partie III • Formules & Logique",
    isCongo: false,
    title: "Chapitre 9 : Les fondamentaux du calcul et les références ($)",
    tags: ["Références $", "Touche F4", "Alt + ="],
    theoryHtml: `
      <h3>1. Fonctions statistiques essentielles</h3>
      <div class="formula-card">=SOMME(plage) | =MOYENNE(plage) | =MIN(plage) | =MAX(plage) | =NBVAL(plage)</div>
      <h3>2. Références relatives, absolues ($A$1) et touche F4</h3>
      <p>Lors de la recopie d'une formule, une référence relative (<code>B2</code>) se décale. Appuyez sur <strong>F4</strong> pour figer la ligne et la colonne (<code>$B$2</code>) ou nommez directement la cellule dans la Zone Nom (ex. <code>Taux_Base</code>).</p>
    `,
    shortcuts: [
      { key: "F4", desc: "Figer les références ($)" },
      { key: "Alt + =", desc: "Somme automatique" }
    ],
    exerciseHtml: `
      <ol>
        <li>Calculez en <strong>C2</strong> la commission de 5% en multipliant <code>B2</code> par la cellule figée <code>$E$1</code> : <code>=B2*$E$1</code>.</li>
        <li>Recopiez ensuite sur la ligne 3 en <strong>C3</strong>.</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> la commission en C2 doit être égale à <strong>10 000</strong>.</div>
    `,
    grid: [
      ["Vendeur", "Ventes_FCFA", "Commission", "Taux", 0.05],
      ["Mboungou", 200000, "", "", ""],
      ["Okemba", 320000, "", "", ""]
    ],
    defaultCell: "C2",
    targetCell: "C2",
    expectedValue: 10000,
    showPublicSolution: false
  },
  {
    id: 10,
    part: "Partie III • Formules & Logique",
    isCongo: false,
    title: "Chapitre 10 : Décider avec les fonctions logiques (SI, ET, OU)",
    tags: ["SI", "ET / OU", "NB.SI"],
    theoryHtml: `
      <h3>1. La fonction SI et SI.CONDITIONS</h3>
      <div class="formula-card">=SI(test_logique; valeur_si_vrai; valeur_si_faux)</div>
      <h3>2. Combiner plusieurs conditions avec ET / OU</h3>
      <p><strong>ET</strong> exige que toutes les conditions soient vraies ; <strong>OU</strong> exige qu'au moins une soit vraie :</p>
      <div class="formula-card">=SI(ET(B2&gt;=100000; C2="Centre"); "Prime"; "Standard")</div>
    `,
    shortcuts: [
      { key: "Maj + F3", desc: "Insérer une fonction" }
    ],
    exerciseHtml: `
      <ol>
        <li>En <strong>D2</strong>, attribuez <code>"Prime"</code> si le montant (<code>B2</code>) est &gt;= 100 000 <strong>ET</strong> la zone (<code>C2</code>) vaut <code>"Centre"</code>, sinon <code>"Standard"</code>.</li>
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
    expectedValue: "Prime",
    showPublicSolution: false
  },
  {
    id: 11,
    part: "Partie III • Formules & Logique",
    isCongo: false,
    title: "Chapitre 11 : Calculs multicritères, dates et fonctions texte",
    tags: ["SOMME.SI.ENS", "FIN.MOIS", "SUPPRESPACE"],
    theoryHtml: `
      <h3>1. Calculs multicritères (*.SI.ENS)</h3>
      <p>Dans <code>SOMME.SI.ENS</code> et <code>MOYENNE.SI.ENS</code>, la plage à calculer est toujours en <strong>1er argument</strong> :</p>
      <div class="formula-card">=SOMME.SI.ENS(E2:E100; B2:B100; "Vente"; C2:C100; "Centre")</div>
      <h3>2. Dates et nettoyage texte</h3>
      <p><code>AUJOURDHUI()</code>, <code>FIN.MOIS(A2; 0)</code>, <code>DATEDIF(début; fin; "Y")</code>, <code>SUPPRESPACE()</code>, <code>NOMPROPRE()</code>, <code>GAUCHE()</code>, <code>DROITE()</code>.</p>
    `,
    shortcuts: [
      { key: "Ctrl + Maj + :", desc: "Heure actuelle" }
    ],
    exerciseHtml: `
      <ol>
        <li>Calculez en <strong>D5</strong> le total des ventes de la zone <strong>"Centre"</strong> avec <code>=SOMME.SI.ENS(C2:C4; B2:B4; "Centre")</code>.</li>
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
    expectedValue: 230000,
    showPublicSolution: false
  },

  // PARTIE IV
  {
    id: 12,
    part: "Partie IV • Recherche & Audit",
    isCongo: false,
    title: "Chapitre 12 : Chercher et croiser (RECHERCHEV, RECHERCHEX, INDEX/EQUIV)",
    tags: ["RECHERCHEX", "RECHERCHEV", "INDEX/EQUIV"],
    theoryHtml: `
      <h3>1. RECHERCHEV vs RECHERCHEX</h3>
      <p><code>RECHERCHEX</code> sépare la plage de recherche et la plage de renvoi, cherche dans n'importe quelle direction et gère nativement les valeurs introuvables :</p>
      <div class="formula-card">=RECHERCHEX(A2; Catalogue!$A$2:$A$50; Catalogue!$B$2:$B$50; "Introuvable")</div>
      <h3>2. INDEX + EQUIV (universel)</h3>
      <div class="formula-card">=INDEX(plage_renvoi; EQUIV(valeur_cherchée; plage_recherche; 0))</div>
    `,
    shortcuts: [
      { key: "F4", desc: "Figer la table matrice" }
    ],
    exerciseHtml: `
      <ol>
        <li>Reliez un tableau Commandes à un Catalogue via <code>RECHERCHEX</code> pour rapatrier automatiquement les prix unitaires.</li>
        <li>Dans le simulateur, calculez le montant de la commande en <strong>C2</strong> (<code>=B2*E2</code>).</li>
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
    expectedValue: 125000,
    showPublicSolution: false
  },
  {
    id: 13,
    part: "Partie IV • Recherche & Audit",
    isCongo: false,
    title: "Chapitre 13 : Les tableaux dynamiques d'Excel 365",
    tags: ["UNIQUE", "FILTRE", "TRIER", "SEQUENCE"],
    theoryHtml: `
      <h3>Formules à déversement (propagation automatique)</h3>
      <p>Une formule dynamique déverse plusieurs résultats dans les cellules voisines (si la zone n'est pas vide, Excel affiche <code>#PROPAGATION!</code>) :</p>
      <div class="formula-card">=UNIQUE(A2:A100)<br>=FILTRE(A2:D100; (C2:C100="Validé")*(D2:D100&gt;50000); "Aucun résultat")<br>=TRIER(A2:D100; 4; -1)</div>
    `,
    shortcuts: [
      { key: "Ctrl + Maj + Entrée", desc: "Anciennes matrices" }
    ],
    exerciseHtml: `
      <ol>
        <li>Extrayez la liste unique et triée de vos produits avec <code>=TRIER(UNIQUE(A2:A50))</code>.</li>
        <li>Dans le simulateur, calculez la moyenne des ventes validées en <strong>C5</strong> via <code>=MOYENNE(C2:C4)</code>.</li>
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
    expectedValue: 80000,
    showPublicSolution: false
  },
  {
    id: 14,
    part: "Partie IV • Recherche & Audit",
    isCongo: false,
    title: "Chapitre 14 : Zéro erreur : audit, protection et collaboration",
    tags: ["SIERREUR", "Audit", "Protéger la feuille"],
    theoryHtml: `
      <h3>1. Les 7 erreurs Excel et SIERREUR</h3>
      <p>Diagnostiquez <code>#N/A</code>, <code>#VALEUR!</code>, <code>#NOM?</code>, <code>#REF!</code>, <code>#DIV/0!</code>, <code>#NOMBRE!</code> et <code>#PROPAGATION!</code>, et encadrez vos formules avec :</p>
      <div class="formula-card">=SIERREUR(formule; 0)</div>
      <h3>2. Protéger uniquement les formules</h3>
      <p>Sélectionnez les cellules de saisie utilisateur &gt; <strong>Ctrl + 1</strong> &gt; <em>Protection</em> &gt; décochez <strong>Verrouillée</strong>, puis activez <em>Révision &gt; Protéger la feuille</em>.</p>
    `,
    shortcuts: [
      { key: "Alt + M + P", desc: "Repérer les antécédents" }
    ],
    exerciseHtml: `
      <ol>
        <li>Sécurisez un devis en verrouillant toutes les colonnes de formules et en laissant les quantités modifiables.</li>
        <li>Dans le simulateur, protégez une division par zéro en <strong>C2</strong> avec <code>=SIERREUR(A2/B2; 0)</code>.</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> la cellule C2 doit renvoyer proprement <strong>0</strong> au lieu de #DIV/0!.</div>
    `,
    grid: [
      ["Total_Ventes", "Nb_Clients", "Panier_Moyen"],
      [150000, 0, ""]
    ],
    defaultCell: "C2",
    targetCell: "C2",
    expectedValue: 0,
    showPublicSolution: false
  },

  // PARTIE V
  {
    id: 15,
    part: "Partie V • Analyse & Visuels",
    isCongo: false,
    title: "Chapitre 15 : Trier, filtrer et Tableaux Croisés Dynamiques (TCD)",
    tags: ["TCD", "Segments", "Alt + F5"],
    theoryHtml: `
      <h3>1. Tris multicritères et filtres rapides</h3>
      <p>Activez les filtres avec <strong>Ctrl + Maj + L</strong> et utilisez <em>Données &gt; Trier</em> pour trier par région puis par chiffre d'affaires décroissant.</p>
      <h3>2. Tableau Croisé Dynamique (TCD) &amp; Segments</h3>
      <p>Cliquez dans votre tableau &gt; <em>Insertion &gt; Tableau croisé dynamique</em>. Répartissez vos champs dans <strong>Filtres, Colonnes, Lignes et Valeurs</strong>, et ajoutez des <strong>Segments</strong> pour filtrer visuellement d'un clic. Actualisez toujours avec <strong>Alt + F5</strong>.</p>
    `,
    shortcuts: [
      { key: "Ctrl + Maj + L", desc: "Activer / désactiver les filtres" },
      { key: "Alt + F5", desc: "Actualiser le TCD" }
    ],
    exerciseHtml: `
      <ol>
        <li>Créez un TCD affichant le total des ventes par Vendeur et par Région, accompagné d'un Segment sur la Région.</li>
        <li>Dans le simulateur, calculez la part du vendeur 1 en <strong>C2</strong> (<code>=B2/B4</code>).</li>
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
    expectedValue: 0.4,
    showPublicSolution: false
  },
  {
    id: 16,
    part: "Partie V • Analyse & Visuels",
    isCongo: false,
    title: "Chapitre 16 : Graphiques percutants, Sparklines et cartes",
    tags: ["Graphiques", "Sparklines", "Cartes"],
    theoryHtml: `
      <h3>1. Choisir le bon graphique</h3>
      <ul>
        <li><strong>Histogramme</strong> : comparer des produits ou agences.</li>
        <li><strong>Courbes</strong> : suivre une évolution mensuelle.</li>
        <li><strong>Secteurs</strong> : visualiser une répartition simple (3 à 5 parts max).</li>
      </ul>
      <h3>2. Sparklines et Cartes</h3>
      <p>Les <strong>Sparklines</strong> (<em>Insertion &gt; Graphiques sparkline</em>) insèrent une mini-tendance directement dans une cellule.</p>
    `,
    shortcuts: [
      { key: "Alt + F1", desc: "Créer un graphique instantané" }
    ],
    exerciseHtml: `
      <ol>
        <li>Insérez un graphique en courbes et des Sparklines sur une série mensuelle de chiffre d'affaires.</li>
        <li>Dans le simulateur, calculez la variation entre Janvier et Février en <strong>D2</strong> (<code>=C2-B2</code>).</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> la hausse en D2 doit être <strong>+75 000</strong> (75000).</div>
    `,
    grid: [
      ["Agence", "Janvier", "Février", "Variation"],
      ["Brazzaville", 325000, 400000, ""]
    ],
    defaultCell: "D2",
    targetCell: "D2",
    expectedValue: 75000,
    showPublicSolution: false
  },
  {
    id: 17,
    part: "Partie V • Analyse & Visuels",
    isCongo: false,
    title: "Chapitre 17 : Power Query et simulation de scénarios (Valeur cible)",
    tags: ["Power Query", "Valeur cible", "Automatisation"],
    theoryHtml: `
      <h3>1. Power Query : nettoyer et fusionner automatiquement</h3>
      <p>Allez dans <em>Données &gt; À partir d'un tableau ou d'une plage</em>. Chaque transformation est enregistrée dans les <strong>Étapes appliquées</strong> : le mois prochain, un simple clic sur <em>Actualiser</em> répète tout le travail.</p>
      <h3>2. Valeur cible</h3>
      <p><em>Données &gt; Analyse de scénarios &gt; Valeur cible</em> permet de trouver automatiquement quelle quantité vendre ou quel prix fixer pour atteindre un bénéfice précis.</p>
    `,
    shortcuts: [
      { key: "Alt + F5", desc: "Actualiser la requête Power Query" }
    ],
    exerciseHtml: `
      <ol>
        <li>Utilisez <strong>Valeur cible</strong> pour déterminer combien d'unités vendre à 5 000 FCFA pour atteindre 250 000 FCFA de recettes.</li>
        <li>Dans le simulateur, vérifiez le chiffre d'affaires en <strong>C2</strong> avec une quantité de 50 (<code>=A2*B2</code>).</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> le résultat en C2 doit être <strong>250 000</strong>.</div>
    `,
    grid: [
      ["Quantité", "Prix_FCFA", "Objectif_CA"],
      [50, 5000, ""]
    ],
    defaultCell: "C2",
    targetCell: "C2",
    expectedValue: 250000,
    showPublicSolution: false
  },

  // PARTIE VI
  {
    id: 18,
    part: "Partie VI • Niveau Expert & Projets",
    isCongo: false,
    title: "Chapitre 18 : Concevoir un Tableau de Bord (Dashboard) interactif",
    tags: ["Architecture 3 onglets", "KPI", "Ergonomie"],
    theoryHtml: `
      <h3>Architecture professionnelle en 3 onglets</h3>
      <ul>
        <li><strong>Data</strong> : données brutes en Tableaux Structurés ou Power Query.</li>
        <li><strong>Calculs</strong> : Tableaux Croisés Dynamiques et indicateurs intermédiaires.</li>
        <li><strong>Dashboard</strong> : restitution visuelle épurée (quadrillage masqué via <em>Affichage &gt; Quadrillage</em>, 3 à 5 KPI en haut, segments connectés à tous les TCD).</li>
      </ul>
    `,
    shortcuts: [
      { key: "Ctrl + F1", desc: "Masquer/Afficher le ruban" }
    ],
    exerciseHtml: `
      <ol>
        <li>Structurez un classeur en 3 onglets (<code>Data</code>, <code>Calculs</code>, <code>Dashboard</code>) et masquez le quadrillage sur la vue finale.</li>
        <li>Dans le simulateur, calculez la marge nette en <strong>C4</strong> (<code>=C2-C3</code>).</li>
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
    expectedValue: 420000,
    showPublicSolution: false
  },
  {
    id: 19,
    part: "Partie VI • Niveau Expert & Projets",
    isCongo: false,
    title: "Chapitre 19 : Automatiser avec les Macros, VBA et raccourcis d'expert",
    tags: ["Macros", "VBA Alt + F11", "Format .xlsm"],
    theoryHtml: `
      <h3>Enregistrer une macro sans coder</h3>
      <p>Affichez l'onglet <strong>Développeur</strong>, cliquez sur <em>Enregistrer une macro</em>, réalisez vos manipulations répétitives, puis cliquez sur <em>Arrêter l'enregistrement</em>. Enregistrez impérativement le fichier au format <strong>Classeur Excel prenant en charge les macros (*.xlsm)</strong> et explorez le code avec <strong>Alt + F11</strong>.</p>
    `,
    shortcuts: [
      { key: "Alt + F11", desc: "Ouvrir l'éditeur VBA" },
      { key: "Alt + F8", desc: "Exécuter une macro" },
      { key: "Ctrl + Flèches", desc: "Aller au bord du tableau" }
    ],
    exerciseHtml: `
      <ol>
        <li>Enregistrez une macro de mise en forme automatique de tableau et sauvegardez le classeur en <code>.xlsm</code>.</li>
        <li>Dans le simulateur, testez le calcul de bonus en <strong>B2</strong> : <code>=SI(A2&gt;500000; A2*0.1; 0)</code>.</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> le bonus en B2 doit être <strong>60 000</strong>.</div>
    `,
    grid: [
      ["Objectif_Atteint", "Bonus_10%"],
      [600000, ""]
    ],
    defaultCell: "B2",
    targetCell: "B2",
    expectedValue: 60000,
    showPublicSolution: false
  },
  {
    id: 20,
    part: "Partie VI • Niveau Expert & Projets",
    isCongo: false,
    title: "Chapitre 20 : Les 5 Projets Complets de A à Z",
    tags: ["Synthèse", "5 Projets", "Certification MasterClass"],
    theoryHtml: `
      <h3>Les 5 projets de synthèse du manuel MasterClass</h3>
      <ol>
        <li><strong>Projet 1 — Gestionnaire de budget et trésorerie</strong> : Ctrl + T, listes déroulantes, cases à cocher, <code>SOMME.SI.ENS</code> et export PDF.</li>
        <li><strong>Projet 2 — Suivi commercial et classement automatique</strong> : <code>$</code>, <code>SI + ET/OU</code>, <code>TRIER</code> et <code>RECHERCHEX</code>.</li>
        <li><strong>Projet 3 — Convertisseur de devises &amp; simulateur de prix</strong> : table des taux, <code>SI.NON.DISP</code>, verrouillage des formules et Valeur cible.</li>
        <li><strong>Projet 4 — Suivi de stock &amp; réapprovisionnement</strong> : cumul entrées/sorties, alertes <code>SI</code> et extraction dynamique <code>FILTRE</code>.</li>
        <li><strong>Projet 5 — Tableau de bord décisionnel multi-critères</strong> : Power Query, TCD, Segments et Sparklines.</li>
      </ol>
    `,
    shortcuts: [
      { key: "Ctrl + S", desc: "Sauvegarde régulière" }
    ],
    exerciseHtml: `
      <ol>
        <li>Réalisez au moins 2 projets complets sur Microsoft Excel et envoyez vos fichiers sur WhatsApp pour validation finale.</li>
        <li>Dans le simulateur, calculez le solde final d'un projet en <strong>C4</strong> (<code>=C2-C3</code>).</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> le solde en C4 doit valoir <strong>350 000</strong>.</div>
    `,
    grid: [
      ["Poste_Projet", "Devise", "Montant"],
      ["Budget Alloué", "FCFA", 1500000],
      ["Dépenses Engagées", "FCFA", 1150000],
      ["Disponible", "FCFA", ""]
    ],
    defaultCell: "C4",
    targetCell: "C4",
    expectedValue: 350000,
    showPublicSolution: false
  },

  // PARTIE VII : MODULES SPÉCIAUX CONGO-BRAZZAVILLE
  {
    id: 21,
    part: "Partie VII • Spécial Congo-Brazzaville",
    isCongo: true,
    title: "Module A : Comptabilité SYSCOHADA & Suivi Caisse/Banque en FCFA",
    tags: ["SYSCOHADA", "FCFA (XAF)", "Caisse 571", "Congo-Brazzaville"],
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
        <li>Dans le simulateur ci-dessous, calculez le solde de caisse après la première opération en <strong>D3</strong> (<code>=D2+B3-C3</code>), puis après la deuxième en <strong>D4</strong>.</li>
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
    expectedValue: 385000,
    showPublicSolution: false
  },
  {
    id: 22,
    part: "Partie VII • Spécial Congo-Brazzaville",
    isCongo: true,
    title: "Module B : Facturation, TVA (18 %) & Suivi des Créances Clients",
    tags: ["TVA 18 %", "NIU", "ARRONDI", "Créances 411"],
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
        <li>Créez un modèle de facture automatisé avec <code>RECHERCHEX</code> sur un onglet Catalogue et un onglet de suivi des impayés clients.</li>
        <li>Dans le simulateur, calculez la TVA (18 %) en <strong>B3</strong> (<code>=ARRONDI(B2*0.18;0)</code>) puis le Net TTC en <strong>B4</strong> (<code>=B2+B3</code>).</li>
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
    expectedValue: 597080,
    showPublicSolution: false
  },
  {
    id: 23,
    part: "Partie VII • Spécial Congo-Brazzaville",
    isCongo: true,
    title: "Module C : Gestion de Stock, Prix de Revient & Logistique",
    tags: ["Prix de revient", "Frais d'approche", "Alertes Stock"],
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
        <li>Calculez le coût unitaire de revient de 50 cartons d'huile achetés 850 000 FCFA avec 75 000 FCFA de transport.</li>
        <li>Dans le simulateur, entrez la formule <code>=(C2+D2)/B2</code> en <strong>E2</strong>.</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> le coût unitaire de revient en E2 doit afficher <strong>18 500</strong> FCFA.</div>
    `,
    grid: [
      ["Article", "Qté", "Achat_FCFA", "Transport_FCFA", "Revient_Unit"],
      ["Carton Huile 20L", 50, 850000, 75000, ""]
    ],
    defaultCell: "E2",
    targetCell: "E2",
    expectedValue: 18500,
    showPublicSolution: false
  },
  {
    id: 24,
    part: "Partie VII • Spécial Congo-Brazzaville",
    isCongo: true,
    title: "Module D : Trésorerie Prévisionnelle & Budget PME / Projet",
    tags: ["Plan de trésorerie", "Budget", "Valeur cible"],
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
        <li>Construisez un plan de trésorerie sur 3 mois (Janvier à Mars) démarrant avec <strong>300 000 FCFA</strong> en caisse.</li>
        <li>Dans le simulateur, calculez le flux net de Janvier en <strong>B4</strong> (<code>=B2-B3</code>) et la trésorerie fin Janvier en <strong>B5</strong> (<code>=300000+B4</code>).</li>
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
    expectedValue: 430000,
    showPublicSolution: false
  },
  {
    id: 25,
    part: "Partie VII • Spécial Congo-Brazzaville",
    isCongo: true,
    title: "Module E : Préparer et Nettoyer ses Données Excel pour Sage",
    tags: ["Sage Comptabilité", "Sage Paie", "SUPPRESPACE", "Export propre"],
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
        <li>Dupliquez toujours l'onglet brut avant nettoyage, supprimez les doublons et harmonisez les codes comptes et libellés.</li>
        <li>Dans le simulateur, nettoyez le libellé en <strong>B2</strong> avec <code>=NOMPROPRE(SUPPRESPACE(A2))</code>.</li>
      </ol>
      <div class="control-hint"><strong>Indice de vérification :</strong> la cellule B2 doit afficher proprement <strong>Vente Comptoir</strong>.</div>
    `,
    grid: [
      ["Libelle_Brut", "Libelle_Propre_Sage"],
      ["   vente   comptoir  ", ""]
    ],
    defaultCell: "B2",
    targetCell: "B2",
    expectedValue: "Vente Comptoir",
    showPublicSolution: false
  }
];
