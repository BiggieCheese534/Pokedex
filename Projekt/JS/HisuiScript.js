async function loadHisui() {
  const pNames = document.querySelectorAll(".nazwaP");
  const pImages = document.querySelectorAll(".pokeImg");

  for (let i = 0; i < 7; i++) {
    const id = 899 + i;
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const data = await res.json();

    pNames[i].innerHTML = `${data.name}<br>#${String(data.id).padStart(4, "0")}`;
    pImages[i].src = data.sprites.front_default;

    pNames[i].setAttribute("data-id", id);
    pImages[i].setAttribute("data-id", id);

    const saveId = id;
    pNames[i].addEventListener("click", () => {
      localStorage.setItem("selectedPokemonId", saveId);
      window.location.href = "Pokemon.html";
    });
    pImages[i].addEventListener("click", () => {
      localStorage.setItem("selectedPokemonId", saveId);
      window.location.href = "Pokemon.html";
    });
  }

  const hisuiForms = [
    "growlithe-hisui", "arcanine-hisui", "voltorb-hisui", "electrode-hisui",
    "typhlosion-hisui", "qwilfish-hisui", "sneasel-hisui", "samurott-hisui",
    "lilligant-hisui", "zorua-hisui", "zoroark-hisui", "braviary-hisui",
    "sliggoo-hisui", "goodra-hisui", "avalugg-hisui", "decidueye-hisui"
  ];

  for (let i = 0; i < hisuiForms.length; i++) {
    const formName = hisuiForms[i];
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon-form/${formName}`);
    const data = await res.json();

    const slot = 7 + i;
    pNames[slot].innerHTML = `${data.name}<br>(Hisui Form)`;
    pImages[slot].src = data.sprites.front_default;

    pNames[slot].setAttribute("data-id", formName);
    pImages[slot].setAttribute("data-id", formName);

    const saveName = formName;
    pNames[slot].addEventListener("click", () => {
      localStorage.setItem("selectedPokemonId", saveName);
      window.location.href = "Pokemon.html";
    });
    pImages[slot].addEventListener("click", () => {
      localStorage.setItem("selectedPokemonId", saveName);
      window.location.href = "Pokemon.html";
    });
  }
}

window.onload = loadHisui;
