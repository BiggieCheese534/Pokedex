

async function loadSinnoh() {
  const pNames = document.querySelectorAll(".nazwaP");
  const pImages = document.querySelectorAll(".pokeImg");

  pNames.forEach(async (p, index) => {
    const id = index + 387; 
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const data = await res.json();

    p.innerHTML = `${data.name}<br>#00${data.id}`;
    pImages[index].src = data.sprites.front_default;
    
    p.setAttribute("data-id", id); 
    pImages[index].setAttribute("data-id", id);
    
    p.addEventListener("click", () => { 
      localStorage.setItem("selectedPokemonId", id); 
      window.location.href = "Pokemon.html"; });
     pImages[index].addEventListener("click", () => { localStorage.setItem("selectedPokemonId", id);
       window.location.href = "Pokemon.html"; });

     
  });
}

window.onload = loadSinnoh;
