function decouvrirSurprise() {
    const surprise = document.getElementById("surprise");
    const musique = document.getElementById("musique");

    surprise.classList.add("surprise-visible");

    musique.play().catch(function() {
        alert("Impossible de lancer la musique. Vérifie le fichier audio.");
    });
}
