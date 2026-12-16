/* Copyright (c) 2026 eele14. All Rights Reserved. */

const ecranFormulaire = document.querySelector("#ecran-formulaire");
const formulaireAgent = document.querySelector("#formulaire-agent");
const ecranJeu = document.querySelector("#ecran-jeu");
const imageScene = document.querySelector("#image-scene");

const nomJoueur = document.querySelector("#nom-joueur");
const etatSysteme = document.querySelector("#etat-systeme");
const listeInventaire = document.querySelector("#liste-inventaire");

const texteHistoire = document.querySelector("#texte-histoire");
const listeChoix = document.querySelector("#liste-choix");

const niveauAlerte = document.querySelector("#niveau-alerte");

let alerte = 0;
let specialiteChoisie = "";
let outilChoisi = "";

formulaireAgent.addEventListener("submit", (event) => {

event.preventDefault();

const champNom = document.querySelector("#champ-nom").value;
const radioSpecialite = document.querySelector('input[name="specialite"]:checked').value;
const radioOutil = document.querySelector('input[name="outil"]:checked').value;

nomJoueur.textContent = champNom;
etatSysteme.textContent = "Infiltration en cours";
listeInventaire.textContent = radioOutil;

ecranFormulaire.classList.add("cache");
ecranJeu.classList.remove("cache");

specialiteChoisie = radioSpecialite;
outilChoisi = radioOutil;


  localStorage.setItem("nomAgent", champNom);
  localStorage.setItem("specialiteAgent", radioSpecialite);
  localStorage.setItem("outilAgent", radioOutil);

afficherScene("scene1");

});

const histoire = {
  scene1: {
    texte: "Scène 1 : Tu arrives devant Nexus Corp. Une caméra balaie l'entrée principale, mais une grille d'aération est ouverte sur le côté.",
    image: "images/scene1.jpeg",
    choix: [
      { texte: "Passer discrètement par la grille d'aération", vers: "scene2", alerte: 0 },
      { texte: "Crocheter la serrure de la porte principale", vers: "scene2", alerte: 20 }
    ]
  },
  scene2: {
    texte: "Scène 2 : Tu es dans le couloir technique. Un boîtier électronique verrouille la porte blindée.",
    image: "images/scene2.jpeg",
    choix: [
      { texte: "[Électronique] Court-circuiter le boîtier sans bruit", vers: "scene3", alerte: 0, condition: "electronique" },
      { texte: "Chercher un conduit secondaire pour contourner la porte", vers: "scene3", alerte: 10 },
      { texte: "Forcer le capot du boîtier à la main", vers: "scene3", alerte: 25 }
    ]
  },
  scene3: {
    texte: "Scène 3 : Un garde de nuit surveille l'accès à l'ascenseur du sous-sol.",
    image: "images/scene3.jpeg",
    choix: [
      { texte: "[Ingénierie Sociale] Te faire passer pour un technicien", vers: "scene4", alerte: 0, condition: "social" },
      { texte: "Attendre sa ronde et passer discrètement derrière lui", vers: "scene4", alerte: 10 },
      { texte: "Courir vers l'ascenseur pendant qu'il regarde son écran", vers: "scene4", alerte: 25 }
    ]
  },
  scene4: {
    texte: "Scène 4 : Tu atteins le sas du centre de données. Un terminal bloque l'entrée avec un mot de passe.",
    image: "images/scene4.jpeg",
    choix: [
      { texte: "[Réseau] Contourner l'authentification via le terminal", vers: "scene5", alerte: 0, condition: "reseau" },
      { texte: "Chercher un indice sur le bureau voisin", vers: "scene5", alerte: 10 },
      { texte: "Tenter plusieurs mots de passe au hasard", vers: "scene5", alerte: 25 }
    ]
  },
    scene5: {
    texte: "Scène 5 : Te voilà devant le serveur central de Nexus Corp. Les dossiers secrets sont accessibles.",
    image: "images/scene5.jpeg",
    choix: [
      { texte: "[Multimètre modifié] Réguler la tension du serveur pour copier sans trace", vers: "scene6", alerte: 0, outil: "Multimètre modifié" },
      { texte: "[Clé de décryptage] Extraire les dossiers chiffrés en silence", vers: "scene6", alerte: 0, outil: "Clé de décryptage" },
      { texte: "[Cloneur de badge RFID] Simuler un accès administrateur local", vers: "scene6", alerte: 0, outil: "Cloneur de badge RFID" },
      { texte: "Copier les fichiers lentement sans outil", vers: "scene6", alerte: 10 },
      { texte: "Lancer un transfert rapide à pleine puissance", vers: "scene6", alerte: 25 }
    ]
  },

  scene6: {
    texte: "Scène 6 : Le transfert est terminé, mais la ronde de nuit automatique verrouille le bâtiment ! Les portes coupe-feu commencent à descendre.",
    image: "images/scene6.jpeg",
    choix: [
      { texte: "Passer par l'escalier de secours vers les étages supérieurs", vers: "scene7", alerte: 0 },
      { texte: "Traverser le hall principal avant la fermeture", vers: "fin_verrouillage", alerte: 50 }
    ]
  },
  scene7: {
    texte: "Scène 7 : Tu débouches sur la passerelle technique qui mène au toit du bâtiment.",
    image: "images/scene7.jpeg",
    choix: [
      { texte: "Longer le mur à l'abri des projecteurs", vers: "scene8", alerte: 0 },
      { texte: "Traverser rapidement la passerelle à découvert", vers: "scene8", alerte: 20 }
    ]
  },
  scene8: {
    texte: "Scène 8 : Sur le toit, une antenne relais transmet les alertes internes de Nexus Corp.",
    image: "images/scene8.jpeg",
    choix: [
      { texte: "Brouiller discrètement la fréquence radio", vers: "scene9", alerte: 0 },
      { texte: "Couper brutalement le câble d'alimentation", vers: "scene9", alerte: 15 }
    ]
  },
  scene9: {
    texte: "Scène 9 : Tu atteins l'échelle extérieure donnant sur la ruelle arrière.",
    image: "images/scene9.jpeg",
    choix: [
      { texte: "Descendre lentement sans faire vibrer le métal", vers: "scene10", alerte: 0 },
      { texte: "Glisser rapidement jusqu'au bas de l'échelle", vers: "scene10", alerte: 20 }
    ]
  },
  scene10: {
    texte: "Scène 10 : Te voilà devant le portail de sortie avec les données. Un véhicule de patrouille approche au loin.",
    image: "images/scene10.jpeg",
    choix: [
      { texte: "Effacer tes traces numériques et franchir le portail discret", vers: "fin_fantome", alerte: 0 },
      { texte: "Envoyer les fichiers en urgence avant de sauter le mur", vers: "fin_compromis", alerte: 20 }
    ]
  },
  fin_fantome: {
    texte: "FIN FANTÔME : Mission accomplie ! Tu quittes Nexus Corp avec toutes les preuves sans laisser de trace.",
    image: "images/fin_fantome.jpeg",
    choix: []
  },
  fin_compromis: {
    texte: "FIN COMPROMIS : Les données sont transmises, mais la sécurité a repéré ton intrusion.",
    image: "images/fin_compromis.jpeg",
    choix: []
  },
  fin_verrouillage: {
    texte: "FIN VERROUILLAGE TOTAL : Les portes blindées se referment sur toi et l'alarme retentit. Tu es capturé.",
    image: "images/fin_verrouillage.jpeg",
    choix: []
  }
};





function afficherScene(nomScene) {
  const scene = histoire[nomScene];

  sessionStorage.setItem("sceneEnCours", nomScene);
  sessionStorage.setItem("alerteEnCours", alerte);

  if (scene.image) {
    imageScene.src = scene.image;
    imageScene.classList.remove("cache");
  } else {
    imageScene.classList.add("cache");
  }

  texteHistoire.textContent = scene.texte;
  listeChoix.innerHTML = "";

  for (let i = 0; i < scene.choix.length; i++) {
    const unChoix = scene.choix[i];

    if ((unChoix.condition === undefined || unChoix.condition === specialiteChoisie) && (unChoix.outil === undefined || unChoix.outil === outilChoisi)) {

      const bouton = document.createElement("button");
      bouton.textContent = unChoix.texte;

      bouton.addEventListener("click", () => {
        alerte = alerte + unChoix.alerte;
        if (alerte > 100) {
          alerte = 100;
        }
        niveauAlerte.textContent = alerte + "%";

        if (alerte >= 100) {
          afficherScene("fin_verrouillage");
        } else {
          afficherScene(unChoix.vers);
        }
      });

      listeChoix.appendChild(bouton);
    }
  }

  if (scene.choix.length === 0) {
    const boutonRejouer = document.createElement("button");
    boutonRejouer.textContent = "Rejouer";

    boutonRejouer.addEventListener("click", () => {
      sessionStorage.clear();
      location.reload();
    });

    listeChoix.appendChild(boutonRejouer);
  }
}

if (localStorage.getItem("nomAgent") !== null) {
  document.querySelector("#champ-nom").value = localStorage.getItem("nomAgent");
}

if (sessionStorage.getItem("sceneEnCours") !== null) {

  nomJoueur.textContent = localStorage.getItem("nomAgent");
  listeInventaire.textContent = localStorage.getItem("outilAgent");
  specialiteChoisie = localStorage.getItem("specialiteAgent");
  outilChoisi = localStorage.getItem("outilAgent");

  alerte = Number(sessionStorage.getItem("alerteEnCours"));

  niveauAlerte.textContent = alerte + "%";
  etatSysteme.textContent = "Infiltration en cours";

  ecranFormulaire.classList.add("cache");
  ecranJeu.classList.remove("cache");

  afficherScene(sessionStorage.getItem("sceneEnCours"));
}
