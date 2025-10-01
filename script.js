const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");
const creatureName = document.getElementById("creature-name");
const creatureId = document.getElementById("creature-id");
const weight = document.getElementById("weight");
const height = document.getElementById("height");
const hp = document.getElementById("hp");
const attack = document.getElementById("attack");
const defense = document.getElementById("defense");
const specialAttack = document.getElementById("special-attack");
const specialDefense = document.getElementById("special-defense");
const speed = document.getElementById("speed");
const types = document.getElementById("types");

const BASE = "https://rpg-creature-api.freecodecamp.rocks/api/creature/";

const fetchData = async () => {
  const creatureQuery = searchInput.value.trim();
  if (!creatureQuery) return;

  try {
    const res = await fetch(`${BASE}${creatureQuery.toLowerCase()}`);

    if (!res.ok) {
      alert("Creature not found");
      resetDisplay();
      return;
    }

    const data = await res.json();
    displayData(data);
  } catch (err) {
    alert("Creature not found");
    resetDisplay();
  }
};

const displayData = (data) => {
  // Nome e ID
  creatureName.textContent = data.name.toUpperCase();
  creatureId.textContent = `#${data.id}`;
  weight.textContent = `Weight: ${data.weight}`;
  height.textContent = `Height: ${data.height}`;

  // Tipos
  types.innerHTML = "";
  data.types.forEach((t) => {
    const span = document.createElement("span");
    span.textContent = t.name.toUpperCase();
    types.appendChild(span);
  });

  // Stats (array → procurar cada nome)
  const statsMap = {};
  data.stats.forEach((s) => {
    statsMap[s.name] = s.base_stat;
  });

  hp.textContent = statsMap["hp"] || "";
  attack.textContent = statsMap["attack"] || "";
  defense.textContent = statsMap["defense"] || "";
  specialAttack.textContent = statsMap["special-attack"] || "";
  specialDefense.textContent = statsMap["special-defense"] || "";
  speed.textContent = statsMap["speed"] || "";
};

const resetDisplay = () => {
  creatureName.textContent = "";
  creatureId.textContent = "";
  weight.textContent = "";
  height.textContent = "";
  hp.textContent = "";
  attack.textContent = "";
  defense.textContent = "";
  specialAttack.textContent = "";
  specialDefense.textContent = "";
  speed.textContent = "";
  types.innerHTML = "";
};

searchButton.addEventListener("click", fetchData);
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    fetchData();
  }
});
