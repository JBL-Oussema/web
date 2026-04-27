// ===== ATTENDRE QUE LA PAGE SOIT CHARGEE =====
document.addEventListener('DOMContentLoaded', function() {

    // ===== EFFET VAGUE SUR LES BOUTONS =====
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            let vague = document.createElement('span');
            vague.style.cssText = `
                position: absolute;
                background: rgba(255,255,255,0.4);
                border-radius: 50%;
                width: 10px;
                height: 10px;
                top: ${e.offsetY - 5}px;
                left: ${e.offsetX - 5}px;
                animation: vague 0.5s ease-out forwards;
                pointer-events: none;
            `;
            this.appendChild(vague);
            setTimeout(() => vague.remove(), 500);
        });
    });

    // ===== NAVBAR QUI CHANGE AU SCROLL =====
    window.addEventListener('scroll', function() {
        let nav = document.querySelector('nav');
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // ===== ANIMATION CARTES AU SCROLL =====
    let cards = document.querySelectorAll('.card');
    let observer = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 150);
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => observer.observe(card));

    // ===== COMPTEUR ANIMÉ =====
    function animerCompteur(element, fin, duree) {
        let debut = 0;
        let increment = fin / (duree / 16);
        let timer = setInterval(() => {
            debut += increment;
            if (debut >= fin) {
                debut = fin;
                clearInterval(timer);
            }
            element.textContent = Math.floor(debut) + '+';
        }, 16);
    }

    let compteurObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                let nombres = document.querySelectorAll('.nombre');
                nombres.forEach(nombre => {
                    let valeur = parseInt(nombre.getAttribute('data-valeur'));
                    animerCompteur(nombre, valeur, 2000);
                });
                compteurObserver.disconnect();
            }
        });
    }, { threshold: 0.5 });

    let section = document.querySelector('.compteur-section');
    if (section) compteurObserver.observe(section);

});

// ===== RESERVATION =====
function confirmerReservation() {
    alert("✅ Réservation confirmée ! Nous vous contacterons bientôt.");
}

// ===== TOURNOIS =====
function creerTournoi() {
    let nom = document.getElementById("nom-tournoi").value;
    let sport = document.getElementById("sport-tournoi").value;
    let date = document.getElementById("date-tournoi").value;
    let equipes = document.getElementById("equipes-tournoi").value;

    if (nom === "" || date === "") {
        alert("⚠️ Merci de remplir le nom et la date du tournoi !");
        return;
    }

    let dateFormatee = new Date(date).toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    let nouvelleCarte = document.createElement("div");
    nouvelleCarte.classList.add("card");
    nouvelleCarte.innerHTML = `
        <div class="icon">🏆</div>
        <h3>${nom}</h3>
        <p>📅 ${dateFormatee}</p>
        <p>⚽ ${sport}</p>
        <p>👥 ${equipes}</p>
        <br>
        <a href="#" class="btn" style="width:100%; text-align:center;">Rejoindre</a>
    `;

    document.getElementById("liste-tournois").appendChild(nouvelleCarte);
    document.getElementById("nom-tournoi").value = "";
    document.getElementById("date-tournoi").value = "";
    document.getElementById("desc-tournoi").value = "";

    alert("🏆 Tournoi créé ! Il apparaît maintenant dans la liste.");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===== CONTACT =====
function envoyerMessage() {
    let nom = document.getElementById("contact-nom").value;
    let email = document.getElementById("contact-email").value;
    let message = document.getElementById("contact-message").value;

    if (nom === "" || email === "") {
        alert("⚠️ Merci de remplir tous les champs !");
        return;
    }

    alert("✅ Message envoyé ! Nous vous répondrons bientôt, " + nom + " 😊");
    document.getElementById("contact-nom").value = "";
    document.getElementById("contact-email").value = "";
    document.getElementById("contact-message").value = "";
}