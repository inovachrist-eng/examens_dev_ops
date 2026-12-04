const champ = document.getElementById("nouvelle-tache");
const bouton = document.getElementById("btn-ajouter");
const ul = document.getElementById("liste-taches");
const compteur = document.getElementById("compteur");

function mettreAJourCompteur() {
    const n = ul.querySelectorAll("li:not(.terminee)").length;
    compteur.textContent = n + " tâche(s) restante(s)";
}

function ajouterTache() {
    const texte = champ.value.trim();

    if (texte === "") return;

    const li = document.createElement("li");
    li.className = "tache";
    li.textContent = texte;

    li.addEventListener("click", function () {
        li.classList.toggle("terminee");
        mettreAJourCompteur();
    });

    ul.appendChild(li);
    champ.value = "";

    mettreAJourCompteur();
}

bouton.addEventListener("click", ajouterTache);