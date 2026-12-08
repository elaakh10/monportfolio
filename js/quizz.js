// Quizz : calcule la note et affiche les bonnes réponses.
// Chaque question (<fieldset>) porte l'index de la bonne réponse dans data-bonne.

const form = document.getElementById("quizz");
const resultat = document.getElementById("resultat");

// Clic sur « Valider »
form.addEventListener("submit", function (e) {
  e.preventDefault(); // empêche le rechargement de la page

  const questions = form.querySelectorAll(".question");
  let note = 0;

  questions.forEach(function (question) {
    const bonne = question.dataset.bonne;               // index de la bonne réponse
    const choix = question.querySelector("input:checked"); // réponse du visiteur (ou null)
    const labels = question.querySelectorAll("label");
    const correction = question.querySelector(".correction");
    const estJuste = choix !== null && choix.value === bonne;

    if (estJuste) note++;

    // Couleur de la carte : vert si juste, rouge sinon
    question.classList.remove("juste", "faux");
    question.classList.add(estJuste ? "juste" : "faux");

    // Message de correction sous la question
    correction.hidden = false;
    if (estJuste) {
      correction.textContent = "Bonne réponse !";
    } else {
      const debut = choix ? "Faux. " : "Sans réponse. ";
      correction.textContent = debut + "Réponse correcte : " + labels[bonne].textContent.trim();
    }
  });

  // Affichage de la note sur le total, puis sur 20
  const total = questions.length;
  const surVingt = (note / total * 20).toFixed(1);
  resultat.hidden = false;
  resultat.textContent = "Votre note : " + note + " / " + total + " (" + surVingt + " / 20)";
  resultat.scrollIntoView({ behavior: "smooth", block: "center" });
});

// Clic sur « Recommencer » : on efface les corrections
form.addEventListener("reset", function () {
  resultat.hidden = true;
  form.querySelectorAll(".question").forEach(function (question) {
    question.classList.remove("juste", "faux");
    question.querySelector(".correction").hidden = true;
  });
});
