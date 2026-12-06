
 // ESTADO CENTRAL DE PERÚVERSE

export const gameState = {

    version: 1,

    player: {
        coins: 100 // Saldo provisional, pendiente de balancear
    },

    inventory: {
        packages: []
    },

    collection: {
        cards: []
    },

    progress: {
        lastPlayedAt: null
    }

};


// GUARDAR PARTIDA
export function saveGame() {

    try {

        localStorage.setItem(
            "peruverse-save",
            JSON.stringify(gameState)
        );

        console.log("Partida guardada correctamente.");

    } catch (error) {

        console.error("No se pudo guardar la partida:", error);

    }

}


// CARGAR PARTIDA
export function loadGame() {

    const savedGame = localStorage.getItem("peruverse-save");

    if (!savedGame) {
        console.log("Nueva partida de PERÚVERSE.");
        return;
    }

    try {

        const parsedGame = JSON.parse(savedGame);

        if (!parsedGame || typeof parsedGame !== "object") {
            throw new Error("Formato de partida inválido.");
        }

        if (parsedGame.player && typeof parsedGame.player === "object") {
            gameState.player = {
                ...gameState.player,
                ...parsedGame.player
            };
        }

        if (parsedGame.inventory && typeof parsedGame.inventory === "object") {
            gameState.inventory = {
                ...gameState.inventory,
                ...parsedGame.inventory,
                packages: Array.isArray(parsedGame.inventory.packages)
                    ? parsedGame.inventory.packages
                    : []
            };
        }

        if (parsedGame.collection && typeof parsedGame.collection === "object") {
            gameState.collection = {
                ...gameState.collection,
                ...parsedGame.collection,
                cards: Array.isArray(parsedGame.collection.cards)
                    ? parsedGame.collection.cards
                    : []
            };
        }

        if (parsedGame.progress && typeof parsedGame.progress === "object") {
            gameState.progress = {
                ...gameState.progress,
                ...parsedGame.progress
            };
        }

        console.log("Partida cargada correctamente.");

    } catch (error) {

        console.error("Error al cargar la partida:", error);

    }

}
