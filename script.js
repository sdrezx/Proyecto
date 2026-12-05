

const message = document.getElementById("message");

const exploreButton = document.getElementById("explore-button");

const menuCards = document.querySelectorAll(".menu-card");

// Botón principal
exploreButton.addEventListener("click", function() {
    message.textContent = "¡Pronto comenzará tu aventura por el Perú!";
});

// Accesos del menú
menuCards.forEach(function(card) {
    card.addEventListener("click", function() {
        const section = card.dataset.section;

        const messages = {
            tienda: "La tienda de paquetes estará disponible próximamente.",
            album: "Tu álbum de cartas estará disponible próximamente.",
            colecciones: "Las colecciones estarán disponibles próximamente.",
            evolucion: "El sistema de evolución estará disponible próximamente."
        };

        message.textContent = messages[section];
    });
});
