/**
 * LOGIQUE JAVASCRIPT COMMUNE (script.js)
 * Ce script gère l'interactivité, le stockage local et le transfert de données entre pages.
 */

// Attendre que le DOM soit chargé pour éviter des erreurs d'éléments introuvables
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. GESTION DU TRANSFERT DE TITRE (livres.html -> emprunt.html)
    // Cette fonction est appelée par les boutons "Emprunter" sur la page des livres.
    window.preparerEmprunt = (titreLivre) => {
        // On stocke temporairement le titre dans le localStorage pour le récupérer sur la page suivante
        localStorage.setItem('livreSelectionne', titreLivre);
        // Redirection vers la page du formulaire
        window.location.href = 'emprunt.html';
    };

    // 2. AUTO-REMPLISSAGE DU FORMULAIRE (Sur emprunt.html)
    const inputLivre = document.getElementById('livre_titre');
    if (inputLivre) {
        const titreAttendu = localStorage.getItem('livreSelectionne');
        if (titreAttendu) {
            inputLivre.value = titreAttendu;
            // On vide le stockage temporaire après utilisation
            localStorage.removeItem('livreSelectionne');
        }
    }

    // 3. ENREGISTREMENT DE L'EMPRUNT (Sur emprunt.html)
    const formEmprunt = document.getElementById('form-emprunt');
    if (formEmprunt) {
        formEmprunt.addEventListener('submit', (e) => {
            // Empêche le rechargement de la page par défaut
            e.preventDefault();

            // Récupération des valeurs saisies
            const nouvelEmprunt = {
                etudiant: document.getElementById('nom_etudiant').value,
                livre: document.getElementById('livre_titre').value,
                date: document.getElementById('date_emprunt').value
            };

            // Récupérer la liste existante ou créer un tableau vide si c'est le premier
            const empruntsExistants = JSON.parse(localStorage.getItem('liste_emprunts')) || [];
            
            // Ajouter le nouvel objet au tableau
            empruntsExistants.push(nouvelEmprunt);

            // Sauvegarder dans le localStorage sous forme de chaîne JSON
            localStorage.setItem('liste_emprunts', JSON.stringify(empruntsExistants));

            // Feedback utilisateur
            const message = document.getElementById('confirmation-msg');
            message.innerText = "Emprunt enregistré avec succès !";
            message.style.color = "green";

            // Réinitialiser le formulaire
            formEmprunt.reset();
        });
    }

    // 4. AFFICHAGE DYNAMIQUE DES EMPRUNTS (Sur emprunts.html)
    const tableCorps = document.getElementById('corps-emprunts');
    if (tableCorps) {
        const donnees = JSON.parse(localStorage.getItem('liste_emprunts')) || [];

        // Parcourir les données et créer les éléments HTML dynamiquement
        donnees.forEach(item => {
            const tr = document.createElement('tr'); // Création de la ligne

            // Création et injection des cellules (Nom, Livre, Date)
            const tdNom = document.createElement('td');
            tdNom.textContent = item.etudiant;
            tr.appendChild(tdNom);

            const tdLivre = document.createElement('td');
            tdLivre.textContent = item.livre;
            tr.appendChild(tdLivre);

            const tdDate = document.createElement('td');
            tdDate.textContent = item.date;
            tr.appendChild(tdDate);

            // Ajout de la ligne au corps du tableau
            tableCorps.appendChild(tr);
        });
    }
});