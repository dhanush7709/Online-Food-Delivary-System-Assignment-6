const loadButton = document.getElementById("loadButton");
const restaurantList = document.getElementById("restaurantList");
const statusMessage = document.getElementById("status");

async function loadRestaurants() {
    loadButton.disabled = true;
    statusMessage.textContent = "Loading restaurants...";
    restaurantList.replaceChildren();

    try {
        const response = await fetch("./restaurants.json");

        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }

        const restaurants = await response.json();

        for (const restaurant of restaurants) {
            const listItem = document.createElement("li");
            listItem.textContent =
                `${restaurant.name} — ${restaurant.category} — ${restaurant.location}`;
            restaurantList.appendChild(listItem);
        }

        statusMessage.textContent = `${restaurants.length} restaurants loaded.`;
    } catch (error) {
        statusMessage.textContent =
            "Could not load restaurant details. Please try again.";
        console.error(error);
    } finally {
        loadButton.disabled = false;
    }
}

loadButton.addEventListener("click", loadRestaurants);