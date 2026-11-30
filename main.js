/*
  COSC 219 — Lab 9 · main.js
  Connects the async trail functions to the Bootstrap page.
*/

import { TRAIL_IDS } from "./api.js";
import { getTrailSafe, withTimeout, uiState } from "./app.js";

// Grab the four state panels and filter controls from the page
const panels = {
  loading: document.querySelector("#state-loading"),
  error: document.querySelector("#state-error"),
  empty: document.querySelector("#state-empty"),
  loaded: document.querySelector("#state-loaded"),
};

const filterForm = document.querySelector("#filter-form");
const searchInput = document.querySelector("#search-input");
const ratingSelect = document.querySelector("#rating-select");

// Show only one state panel at a time using Bootstrap's d-none class
function show(state) {
  for (const [name, el] of Object.entries(panels)) {
    el.classList.toggle("d-none", name !== state);
  }
}

// Create one Bootstrap card column; trail data is added with textContent only
function card(trail) {
  const col = document.createElement("div");
  col.className = "col";
  col.innerHTML = `
    <div class="card h-100">
      <div class="card-body">
        <h2 class="card-title h5"></h2>
        <p class="card-text text-body-secondary mb-0"></p>
      </div>
    </div>
  `;

  col.querySelector(".card-title").textContent = trail.name;
  col.querySelector(".card-text").textContent = `${trail.km} km · ${trail.rating}`;
  return col;
}

// Load all trails in parallel, apply the filters, and update the visible panel
async function load() {
  show(uiState({ loading: true }));

  try {
    const results = await withTimeout(
      Promise.all(TRAIL_IDS.map((id) => getTrailSafe(id))),
      2000
    );
    const trails = results.filter(Boolean);

    const query = searchInput.value.trim().toLowerCase();
    const rating = ratingSelect.value;

    const filtered = trails.filter((trail) => {
      const matchesName = trail.name.toLowerCase().includes(query);
      const matchesRating = !rating || trail.rating === rating;
      return matchesName && matchesRating;
    });

    const state = uiState({ loading: false, error: null, items: filtered });
    if (state === "loaded") {
      panels.loaded.replaceChildren(...filtered.map(card));
    }
    show(state);
  } catch (err) {
    panels.error.textContent = err.message || "Could not load trails.";
    show(uiState({ error: err }));
  }
}

// Reload when the user submits the filter form or clicks Load
filterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  load();
});

// Load trails as soon as the page opens
load();
