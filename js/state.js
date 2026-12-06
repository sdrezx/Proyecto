// ESTADO PRINCIPAL DE PERÚVERSE

export const gameState = {
    player: {
        coins: 0
    },

    inventory: {
        packages: [],
        duplicates: []
    },

    collections: {
        cards: []
    }
};

// Guardar el estado del juego
export function saveGame() {
    localStorage.setItem("peruverse-save", JSON.stringify(gameState));
}

// Cargar el estado del juego
export function loadGame() {

    const savedGame = localStorage.getItem("peruverse-save");

    if (savedGame) {
        const parsedGame = JSON.parse(savedGame);

        Object.assign(gameState, parsedGame);
    }

}