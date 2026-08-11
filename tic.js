//joueur

let joueur = {
    nom : "joueur",
    symbole: "0",
    score: 0
};

let cpu = {
    nom : "CPU",
    symbole: "X",
    score: 0
};

//est ce que la partie est terminé?
let partieTerminee = false;

//à qui le tour?
let auJoueurDeJouer = true;

const cases = document.getElementsByClassName("case");
const message =document.getElementById("message")

//combinaisons gagnantes : points clées
const combinaisonsGagnantes = [[0,1,2],[3,4,5],[6,7,8], //lignes
[0,3,6],[1,4,7],[2,5,8], //colonnes
[0,4,8],[2,4,6]]; //diagonales

function remplirCase(caseIndex, symbole) {
    caseIndex.textContent = symbole;
    //marquage
    caseIndex.classList.add("coche");

    if(symbole==="0" || symbole==="O"){
        caseIndex.classList.add("rond");
    }else if(symbole==="X"){
        caseIndex.classList.add("croix");

    }
}

//match nul

function nombreCasesRemplies() {
    let compteur = 0;
    for (let i = 0; i < cases.length; i++) {
        if (cases[i].classList.contains("coche")){ 
            compteur++;
        }
    }
    return compteur;
}


// jouer joue
remplirCase(caseCliquee, joueur.symbole);
if(quigagne(joueur)){
    finDePartie(joueur);
    document.querySelector(".winner").textContent=
    joueur.nom + " a gagné";
}

//affichage du score

function afficherScore(){
    let scoreJoueur = document.querySelector(".you-score");
    let scoreCPU = document.querySelector(".cpu-score");

   if(scoreJoueur) scoreJoueur.textContent = joueur.score;
   if(scoreCPU) scoreCPU.textContent = cpu.score;
}

//vérification du joueur gagnant

function quigagne(joueurATester) { 
    //parcours de chaque combinaison gagnante possible

    for(let i = 0; i < combinaisonsGagnantes.length; i++) {
        let a = combinaisonsGagnantes[i][0];
        let b = combinaisonsGagnantes[i][1];
        let c = combinaisonsGagnantes[i][2];

        if(
            cases[a].textContent === joueurATester.symbole &&
            cases[b].textContent === joueurATester.symbole &&
            cases[c].textContent === joueurATester.symbole
        ){
            cases[a].style.color = "#f59e0b";
            cases[b].style.color = "#f59e0b";
            cases[c].style.color = "#f59e0b";
            return true;
        }
    }
    return false;
}

//fin de partie
function finDePartie(gagnant) {
    partieTerminee = true;
    gagnant.score++;
    afficherScore();

    let message = document.getElementById("message")
    if(message) message.textContent= joueur.nom + " a gagné !";
}

function matchNul() {
    partieTerminee = true;

     let message = document.getElementById("message")
    if(message) message.textContent=  "Match nul";
}

//jouer une case
function jouerCase(id){
    let caseCliquee = document.getElementById(id);
    let statut = document.querySelector(".letour");

    if(partieTerminee || !auJoueurDeJouer || caseCliquee.classList.contains("coche")) {
        return;
    }

    remplirCase(caseCliquee, joueur.symbole);

    if (quigagne(joueur)) {
        finDePartie(joueur);
        return;
    }
    if(nombreCasesRemplies() === 9){
        matchNul();
        return;
    }

    auJoueurDeJouer = false;
    mettre();
    //  if(statut){
    //     statut.textContent= "Tour du CPU...";
    //     statut.classList.remove("croix");
    //     statut.classList.add("rond");
    // }


    setTimeout(tourCPU, 600);
}

function tourCPU (){
    if(partieTerminee) return;

    let statut = document.querySelector(".letour");
    let caseVides =[];

   
    for (let i = 0; i < cases.length; i++){
        if(!cases[i].classList.contains("coche")){
            caseVides.push(cases[i]);
        }
    }
    if(caseVides.length > 0){
        let indexAleatoire = Math.floor(Math.random() * caseVides.length);
        let caseChoisie = caseVides[indexAleatoire];

        remplirCase(caseChoisie, cpu.symbole);

        if (quigagne(cpu)){
            finDePartie(cpu);
            return;
        }
        if(nombreCasesRemplies() === 9){
            matchNul();
            return;
        }
    }
    auJoueurDeJouer = true;
    mettre();
    //  if(statut) {
    //     statut.textContent="A votre tour";
    //     statut.classList.remove("croix");
    //     statut.classList.add("rond");
    // }
    // if(message) message.textContent = "A votre tour !" ;
}


function mettre(){
    let statut =document.querySelector(".letour");

    if(!statut) return ;

       if(auJoueurDeJouer){ 
        statut.textContent ="A votre tour !"
        statut.classList.remove("croix");
        statut.classList.add("rond");
    }else {
         statut.textContent ="Au tour du CPU !"
        statut.classList.remove("rond");
        statut.classList.add("croix");
    }


 }

// Bouton rejouer
function resetGame(){
    partieTerminee = false;
    auJoueurDeJouer = true;
   
    mettre();

    for(let i = 0; i < cases.length; i++){
        cases[i].textContent ="";
        cases[i].classList.remove("coche");
        cases[i].style.color ="";
    }
};


// Reinitialiser le score
function resetScore(){
    joueur.score = 0 ;
    cpu.score = 0;

    afficherScore();

}

// changements
// const game = document.getElementById('game');
// const tour = document.getElementById('tour');
// function passerAutourCPU(){
//     game.classList.replace('turn-player','turn-cpu');
//     tour.textContent="C' est au tour du CPU";

// }

// function passerAutourJoueur(){
//     game.classList.replace('turn-cpu','turn-player');
//     tour.textContent="C' est votre tour !";
    
// }


