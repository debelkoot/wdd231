
const discoverCards = document.querySelector("#discover-cards");
const visitMessage = document.querySelector("#visit-message");

async function getAttractions() {
    try {
        const response = await fetch("data/discover.json");

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const attractions = await response.json();

        if (!Array.isArray(attractions) || attractions.length !== 8) {
            throw new Error("The attraction data must contain eight places.");
        }

        displayAttractions(attractions);

    } catch (error) {
        console.error("Error loading attractions:", error);
        discoverCards.textContent =
            "The places could not be loaded. Please try again later.";
    }
}

function displayAttractions(attractions) {
    discoverCards.innerHTML = "";

    attractions.forEach((place, index) => {
        const card = document.createElement("article");
        card.className = "discover-card";
        card.style.gridArea = `item${index + 1}`;

        const heading = document.createElement("h2");
        heading.textContent = place.name;

        const figure = document.createElement("figure");
        const image = document.createElement("img");

        image.src = place.image;
        image.alt = place.alt;
        image.width = 300;
        image.height = 200;
        image.loading = "lazy";
        image.decoding = "async";

        figure.appendChild(image);

        const address = document.createElement("address");
        address.textContent = place.address;

        const description = document.createElement("p");
        description.textContent = place.description;

        const button = document.createElement("a");
        button.className = "learn-more";
        button.textContent = "Learn More";
        button.href =
            `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.maps)}`;
        button.target = "_blank";
        button.rel = "noopener noreferrer";
        button.setAttribute(
            "aria-label",
            `Find ${place.name} on Google Maps`
        );

        card.append(
            heading,
            figure,
            address,
            description,
            button
        );

        discoverCards.appendChild(card);
    });
}

function displayVisitMessage() {
    const currentDate = Date.now();
    const storageKey = "adamaDiscoverLastVisit";

    try {
        const lastVisit = localStorage.getItem(storageKey);

        if (!lastVisit) {
            visitMessage.textContent =
                "Welcome! Let us help you discover interesting places in Adama.";
        } else {
            const difference = currentDate - Number(lastVisit);
            const days = Math.floor(
                difference / (1000 * 60 * 60 * 24)
            );

            if (!Number.isFinite(difference) || difference < 0) {
                visitMessage.textContent =
                    "Welcome back! Enjoy discovering Adama.";
            } else if (days === 0) {
                visitMessage.textContent =
                    "Back so soon! Awesome! Thanks for visiting again.";
            } else if (days === 1) {
                visitMessage.textContent =
                    "You last visited 1 day ago. Welcome back!";
            } else {
                visitMessage.textContent =
                    `You last visited ${days} days ago. Welcome back!`;
            }
        }

        localStorage.setItem(storageKey, currentDate.toString());

    } catch (error) {
        console.error("Local storage is unavailable:", error);
        visitMessage.textContent =
            "Welcome! Enjoy discovering interesting places in Adama.";
    }
}

displayVisitMessage();
getAttractions();
