
const cardsContainer = document.querySelector("#discover-cards");
const visitMessage = document.querySelector("#visit-message");

const LAST_VISIT_KEY = "adamaDiscoverLastVisit";

function displayVisitMessage() {
  const now = Date.now();
  const previousVisit = localStorage.getItem(LAST_VISIT_KEY);

  if (!previousVisit) {
    visitMessage.textContent =
      "Welcome! Let us know if you have any questions about the places in Adama.";
  } else {
    const elapsedTime = now - Number(previousVisit);
    const days = Math.floor(elapsedTime / (1000 * 60 * 60 * 24));

    if (days < 1) {
      visitMessage.textContent = "Welcome back! You visited this page less than a day ago.";
    } else if (days === 1) {
      visitMessage.textContent = "Welcome back! Your last visit was yesterday.";
    } else {
      visitMessage.textContent = `Welcome back! Your last visit was ${days} days ago.`;
    }
  }

  localStorage.setItem(LAST_VISIT_KEY, String(now));
}

function createPlaceCard(place) {
  const card = document.createElement("article");
  card.classList.add("discover-card");

  const heading = document.createElement("h3");
  heading.textContent = place.name;

  const figure = document.createElement("figure");
  const image = document.createElement("img");

  image.src = place.image;
  image.alt = place.alt;
  image.loading = "lazy";
  image.decoding = "async";
  image.width = 600;
  image.height = 400;

  figure.appendChild(image);

  const address = document.createElement("address");
  address.textContent = place.address;

  const description = document.createElement("p");
  description.textContent = place.description;

  const link = document.createElement("a");
  link.href = place.maps;
  link.textContent = "Learn More";
  link.classList.add("learn-more");
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", `Learn more about ${place.name} on Google Maps`);

  card.append(heading, figure, address, description, link);

  return card;
}

async function loadPlaces() {
  try {
    const response = await fetch("data/discover.json");

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const places = await response.json();

    if (!Array.isArray(places) || places.length !== 8) {
      throw new Error("The discovery data must contain exactly eight places.");
    }

    cardsContainer.replaceChildren();

    places.forEach((place) => {
      cardsContainer.appendChild(createPlaceCard(place));
    });
  } catch (error) {
    cardsContainer.textContent =
      "Sorry, the discovery places could not be loaded. Please try again later.";
    console.error("Error loading discovery data:", error);
  }
}

displayVisitMessage();
loadPlaces();
