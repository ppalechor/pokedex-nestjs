const form = document.getElementById('pokemonForm');
const pokemonesDiv = document.getElementById('pokemones');

const api = '/api/pokemon'; 

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const data = {
    nombre: form.nombre.value,
    tipo: form.tipo.value,
    nivel: parseInt(form.nivel.value),
  };

  const res = await fetch(api, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  if (res.ok) {
    form.reset();
    cargarPokemones(); // Recargar lista
  } else {
    alert('Error al crear Pokémon');
  }
});

async function cargarPokemones() {
  pokemonesDiv.innerHTML = '';
  const res = await fetch(api);
  const pokemones = await res.json();

  pokemones.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <h3>${p.nombre}</h3>
      <p>Tipo: ${p.tipo}</p>
      <p>Nivel: ${p.nivel}</p>
    `;
    pokemonesDiv.appendChild(card);
  });
}

cargarPokemones();
