  protocole-blackout
  Histoire interactive en HTML, CSS et JavaScript moderne (Projet web )
  Proposition de Projet Web Frontend : Protocole Blackout

  1. Résumé de l'histoire

 Titre provisoire : Protocole Blackout  
 Thème :  Thriller technologique / Infiltration en huis clos

  Synopsis
L'utilisateur incarne une nouvelle recrue engagée pour tester la sécurité nocturne du siège de la société technologique "Nexus Corp". Alors que la mission devait être une simple simulation de routine, une coupure de courant ("Blackout") déclenche le verrouillage automatique du bâtiment et active un protocole de sécurité inconnu. 

Bloqué à l'intérieur, le joueur doit progresser à travers les différents secteurs du bâtiment (hall de sécurité, laboratoire matériel, salle des serveurs, bureaux de la direction, toit) pour trouver un moyen de sortir tout en découvrant ce que cache réellement l'entreprise.

   Structure narrative et mécaniques
- Progression :  L'histoire comptera une douzaine de nœuds narratifs interconnectés.
- Gestion d'état (`runState`) : Le joueur possédera un petit inventaire (ex. : badge d'accès, clé USB cryptée, tournevis de précision) et une jauge de Niveau d'Alertes qui évolue selon la prudence de ses choix.
- Les 3 fins prévues :
  1. Fin "Fantôme" (Succès total) : Le joueur parvient à extraire les données secrètes et à s'échapper par le toit sans que le niveau d'alerte n'atteigne le seuil critique.
  2. Fin "Compromis" (Fuite d'urgence) :Le joueur déclenche l'alarme mais réussit à forcer une issue de secours au sous-sol, sain et sauf mais les mains vides.
  3. Fin "Verrouillage Total" (Échec) : Suite à des choix trop risqués, le système de sécurité isole le joueur dans la salle des serveurs jusqu'à l'arrivée des équipes de garde.

---

  2. Utilisation du formulaire initial pour personnaliser l'expérience

Avant de lancer la narration, l'utilisateur remplira un formulaire de configuration de son profil d'agent. Ce formulaire servira à la fois à la gestion technique de la session (`sessionStorage` / `localStorage`) et à la personnalisation directe de l'histoire :

1. Identifiant unique / Nom de code (Texte requis) :
   - Usage technique : Stocké dans `session:player` et indexé dans `players:index` pour identifier le joueur de façon unique, gérer les sauvegardes (`player:<Nom>:state`) et proposer de Reprendre ou lancer une Nouvelle partie.
   - Usage narratif :  Utilisé dynamiquement dans les dialogues, les messages du terminal et les journaux de sécurité tout au long du récit (ex. : "Connexion établie : Agent [Nom]...").

2. Spécialité / Compétence principale (Liste déroulante ou boutons radio) :
   - Choix entre 3 profils :  Électronique (Hardware),   Réseau (Software). ou   Ingénierie Sociale (Discrétion).
   - Usage narratif : Ce choix est stocké dans l'état du joueur et débloque ou facilite certaines options spécifiques dans les nœuds narratifs (ex. : le profil Électronique pourra court-circuiter un panneau de porte verrouillé sans faire monter le niveau d'alerte, tandis que le profil Réseau pourra pirater un terminal pour obtenir un code d'accès).

3. Outil de départ favori (Boutons radio) :
   - Le joueur choisit un équipement de départ parmi deux options (ex. : Multimètre modifié ou Clé de décryptage).
   - Usage narratif : L'objet est ajouté dès le départ dans l'inventaire du `runState` et permet d'emprunter un chemin alternatif dès le 3e ou 4e nœud de l'histoire.

4. Préférence d'affichage du terminal (Optionnel / Cosmétique) :
   - Choix d'une couleur d'accentuation pour l'interface (ex. : Vert Matrix, Ambre Rétro ou Cyan Cyber).
   - Usage technique et visuel : Enregistré dans l'état du joueur, ce choix applique dynamiquement une classe CSS ou modifie les variables CSS (`--accent-color`) sur la page principale pour personnaliser l'ambiance visuelle de la partie.