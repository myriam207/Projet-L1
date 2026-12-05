// ======================================
// 1. DÉCOUVRIR LA SURPRISE
// ======================================

function decouvrirSurprise() {
    const surprise = document.getElementById("surprise");

    if (surprise) {
        surprise.classList.add("surprise-visible");
    }
}


// ======================================
// 2. DÉMARRER LA CHANSON
// ======================================

function demarrerNotreChanson() {
    const musique = document.getElementById("musique");
    const ecran = document.getElementById("demarrage-musique");

    if (!musique || !ecran) {
        alert("Impossible de trouver le lecteur de musique.");
        return;
    }

    musique.play()
        .then(function () {
            ecran.classList.add("disparition");

            setTimeout(function () {
                ecran.classList.remove("visible");
                ecran.classList.remove("disparition");
                decouvrirSurprise();
            }, 1000);
        })
        .catch(function () {
            alert("La chanson ne démarre pas. Vérifie le fichier musique/jamais.mp3.");
        });
}


// ======================================
// 3. OUVRIR LES PETITES ENVELOPPES
// ======================================

function ouvrirMessage(id, bouton) {
    const message = document.getElementById(id);

    if (!message) return;

    message.classList.toggle("message-visible");

    const instruction = bouton.querySelector(".instruction");

    if (instruction) {
        instruction.textContent =
            message.classList.contains("message-visible")
                ? "Enveloppe ouverte ❤️"
                : "Ouvre ton message ✨";
    }
}


// ======================================
// 4. OUVRIR LA GRANDE LETTRE
// ======================================
function ouvrirLettre(bouton) {
    const lettre = document.getElementById("ma-lettre");
    const scene = document.getElementById("enveloppe-scene");
    const musique = document.getElementById("musiqueLettre");

    if (!lettre) {
        alert("Je ne trouve pas la lettre dans la page.");
        return;
    }

    const estOuverte = lettre.classList.toggle("visible");

    if (scene) {
        scene.classList.toggle("ouverte", estOuverte);
    }

    const indication = bouton.querySelector(".ouvrir-indication");

    if (indication) {
        indication.textContent = estOuverte
            ? "Ta lettre est ouverte ❤️"
            : "Ouvrir ma lettre ✨";
    }

    if (musique) {
        if (estOuverte) {
            musique.play().catch(function () {
                console.log("Appuie sur Lecture pour écouter la chanson.");
            });
        } else {
            musique.pause();
            musique.currentTime = 0;
        }
    }
}



// ======================================
// 5. LE GRAND FINAL
// ======================================

function lancerFinal() {
    const surprise = document.getElementById("surprise-finale");
    const bouton = document.getElementById("bouton-final");

    if (!surprise || !bouton) return;

    surprise.classList.add("active");
    bouton.style.display = "none";
}


// ======================================
// 6. AU CHARGEMENT DE LA PAGE
// ======================================

document.addEventListener("DOMContentLoaded", function () {
    const musique = document.getElementById("musique");
    const ecran = document.getElementById("demarrage-musique");

    if (!musique || !ecran) return;

    musique.play()
        .then(function () {
            ecran.classList.remove("visible");
            decouvrirSurprise();
        })
        .catch(function () {
            // Le navigateur peut bloquer la lecture automatique.
            // Dans ce cas, le bouton permet de démarrer la chanson.
            ecran.classList.add("visible");
        });
});
