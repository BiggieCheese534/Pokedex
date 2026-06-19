const nameDiv = document.getElementById("name");
const imgDiv = document.getElementById("pim");
const typeDiv = document.getElementById("type");
const movesDiv = document.getElementById("moves");
const evoDiv = document.getElementById("evo");
const shinybtn = document.getElementById("menuShiny");
const pokemonId = document.getElementById("1");


let isShiny = false;
let normalSprite = "";
let shinySprite = "";

document.querySelectorAll('.pokemony').forEach(div => {
  div.addEventListener("click", () => {
    window.location.href = `pokemon.html?id=${div.id}`;
  })
})

async function loadPokemon() {
  const id = localStorage.getItem("selectedPokemonId");
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  const data = await res.json();
  normalSprite = data.sprites.front_default;
  shinySprite = data.sprites.front_shiny;

  nameDiv.textContent = data.name.toUpperCase();
  imgDiv.innerHTML = `<img id="pokemonImg" src="${normalSprite}">`;

  const types = data.types.map(t => t.type.name);
  typeDiv.textContent = "Typ: " + types.join(", ");


  const moves = await Promise.all(
    data.moves
      .map(m => {
        const lvl = m.version_group_details.find(v =>
          v.move_learn_method.name === "level-up" &&
          v.version_group.name === "scarlet-violet"
        ) || m.version_group_details.find(v =>
          v.move_learn_method.name === "level-up"
        );
        if (!lvl) return null;
        return { name: m.move.name, level: lvl.level_learned_at };
      })
      .filter(m => m !== null)
      .map(async m => {
        const moveRes = await fetch(`https://pokeapi.co/api/v2/move/${m.name}`);
        const moveData = await moveRes.json();
        return {
          name: m.name,
          level: m.level,
          type: moveData.type.name
        };
      })
  );

  moves.sort((a, b) => a.level - b.level);

  movesDiv.innerHTML = "<center><h3>Ataki</h3></center><ol>" +
    moves.map(m => `<li>lvl ${m.level}: ${m.name} || ${m.type}</li>`).join("") +
    "</ol><br><hr>";

  const speciesUrl = data.species.url;
  loadEvolutions(speciesUrl);
}

async function loadEvolutions(speciesUrl) {
  const speciesRes = await fetch(speciesUrl);
  const speciesData = await speciesRes.json();

  const evoRes = await fetch(speciesData.evolution_chain.url);
  const evoData = await evoRes.json();

  const evoArray = [];

  function traverse(chain, parentIndex = null) {
    const currentIndex = evoArray.length;
    evoArray.push({
      name: chain.species.name.toUpperCase(),
      details: parentIndex !== null ? chain.evolution_details : [],
      parent: parentIndex
    });

    chain.evolves_to.forEach(e => traverse(e, currentIndex));
  }

  traverse(evoData.chain);

  const evoSprites = await Promise.all(
    evoArray.map(async (p, i) => {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${p.name.toLowerCase()}`);
      const data = await res.json();
      return {
        name: p.name,
        sprite: data.sprites.front_default,
        details: p.details
      };
    })
  );

  

  shinybtn.addEventListener("click", function() {
    const img = document.getElementById("pokemonImg");
    if (!img) return;

    isShiny = !isShiny;
    if(isShiny == true) {
      shinybtn.src = "../Obrazy/shinyIconOn.png";
    } else {
      shinybtn.src = "../Obrazy/shinyIconOff.png";
    }
    img.src = isShiny ? shinySprite : normalSprite;
});


  evoDiv.innerHTML = "<center><h1>Ewolucje</h1></center>" + evoSprites.map((p, i) => {
    let info = "";

    if (i > 0 && p.details.length > 0) {
      const d = p.details[0]; 
      if (d.trigger.name === "level-up") info = `(lvl ${d.min_level})`;
      else if (d.trigger.name === "use-item") info = `(Stone: ${d.item.name.replace("-", " ")})`;
      else if (d.trigger.name === "trade") info = `(Trade)`;
    }

    return `
      <div style="display:inline-block; text-align:center; font-size: 30px">
        <img src="${p.sprite}" alt="${p.name}" width="300px" height="auto" id="pokemonImg">
        <div>${p.name} ${info}</div>
      </div>
    `;
  })


}

loadPokemon(pokemonId);
