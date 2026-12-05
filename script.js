
// ELEMENTOS PRINCIPALES

const homeSection = document.getElementById("home-section");
const inventorySection = document.getElementById("inventory-section");

const exploreButton = document.getElementById("explore-button");
const backButton = document.getElementById("back-home");

const message = document.getElementById("message");

// PESTAÑAS DEL INVENTARIO

const inventoryTabs = document.querySelectorAll(".inventory-tab");

const packagesContent = document.getElementById("packages-content");
const duplicatesContent = document.getElementById("duplicates-content");

// ACCESOS DEL MENÚ

const menuCards = document.querySelectorAll(".menu-card");


// ABRIR INVENTARIO

exploreButton.addEventListener("click", function() {

    homeSection.hidden = true;
    inventorySection.hidden = false;

});


// VOLVER AL MENÚ

backButton.addEventListener("click", function() {

    inventorySection.hidden = true;
    homeSection.hidden = false;

});


// CAMBIAR PESTAÑAS DEL INVENTARIO

inventoryTabs.forEach(function(tab) {

    tab.addEventListener("click", function() {

        // Obtener la pestaña seleccionada
        const selectedTab = tab.dataset.tab;

        // Quitar la clase active de todas las pestañas
        inventoryTabs.forEach(function(item) {
            item.classList.remove("active");
        });

        // Activar la pestaña seleccionada
        tab.classList.add("active");

        // Mostrar el contenido correspondiente
        if (selectedTab === "packages") {

            packagesContent.hidden = false;
            duplicatesContent.hidden = true;

        } else if (selectedTab === "duplicates") {

            packagesContent.hidden = true;
            duplicatesContent.hidden = false;

        }

    });

});


// ACCESOS DEL MENÚ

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
