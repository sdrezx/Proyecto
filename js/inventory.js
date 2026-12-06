// INVENTARIO DE PERÚVERSE

export function initInventoryTabs() {

    const inventoryTabs = document.querySelectorAll(".inventory-tab");

    const packagesContent = document.getElementById("packages-content");

    const duplicatesContent = document.getElementById("duplicates-content");

    inventoryTabs.forEach(function(tab) {

        tab.addEventListener("click", function() {

            const selectedTab = tab.dataset.tab;

            inventoryTabs.forEach(function(item) {
                item.classList.remove("active");
            });

            tab.classList.add("active");

            if (selectedTab === "packages") {

                packagesContent.hidden = false;
                duplicatesContent.hidden = true;

            } else if (selectedTab === "duplicates") {

                packagesContent.hidden = true;
                duplicatesContent.hidden = false;

            }

        });

    });

}