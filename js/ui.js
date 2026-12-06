
// INTERFAZ DE PERÚVERSE

export function initNavigation() {

    const homeSection = document.getElementById("home-section");
    const inventorySection = document.getElementById("inventory-section");

    const exploreButton = document.getElementById("explore-button");
    const backHomeButton = document.getElementById("back-home");
    const inventoryButton = document.querySelector('[data-section="inventory"]');

    function showSection(section) {

        homeSection.hidden = section !== "home";
        inventorySection.hidden = section !== "inventory";

    }

    exploreButton.addEventListener("click", function() {
        showSection("inventory");
    });

    backHomeButton.addEventListener("click", function() {
        showSection("home");
    });

    if (inventoryButton) {
        inventoryButton.addEventListener("click", function() {
            showSection("inventory");
        });
    }

}

export function initMenuMessages() {

    const menuCards = document.querySelectorAll(".menu-card");
    const message = document.getElementById("message");

    const messages = {
        tienda: "¡La tienda estará disponible próximamente!",
        colecciones: "¡Tus colecciones llegarán próximamente!",
        evolucion: "¡Pronto podrás evolucionar tus cartas!"
    };

    menuCards.forEach(function(card) {

        card.addEventListener("click", function() {

            const section = card.dataset.section;

            if (messages[section]) {
                message.textContent = messages[section];
            }

        });

    });

}
