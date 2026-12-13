/* Copyright (c) 2026 eele14. All Rights Reserved. */

const ecranFormulaire = document.querySelector("#ecran-formulaire");
const formulaireAgent = document.querySelector("#formulaire-agent");
const ecranJeu = document.querySelector("#ecran-jeu");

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

