
import { initNavigation, initMenuMessages } from "./ui.js";
import { initInventoryTabs } from "./inventory.js";
import { loadGame } from "./state.js";

// INICIO DE PERÚVERSE

function initGame() {

    // Cargar datos guardados
    loadGame();

    // Inicializar navegación
    initNavigation();

    // Inicializar mensajes del menú
    initMenuMessages();

    // Inicializar pestañas del inventario
    initInventoryTabs();

    console.log("¡PERÚVERSE iniciado correctamente!");

}

// Iniciar el juego
document.addEventListener("DOMContentLoaded", initGame);
