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

formulaireAgent.addEventListener("submit", (event) => {

event.preventDefault();


const champNom = document.querySelector("#champ-nom").value;
const radioSpecialite = document.querySelector('input[name="specialite"]:checked').value;
const radioOutil = document.querySelector('input[name="outil"]:checked').value;
const radioCouleur = document.querySelector('input[name="couleur"]:checked').value;

nomJoueur.textContent = champNom;
etatSysteme.textContent = "Infiltration en cours";
listeInventaire.textContent = radioOutil;

document.documentElement.style.setProperty("--couleur-principale", radioCouleur);

ecranFormulaire.classList.add("cache");
ecranJeu.classList.remove("cache");

specialiteChoisie = radioSpecialite;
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
  }



  function afficherScene(nomScene) {

   const scene = histoire[nomScene];
   
   texteHistoire.textContent = scene.texte;
   listeChoix.innerHTML = "";
    
   imageScene.src = scene.image;
   imageScene.classList.remove("cache");

  }




 