let amigos = [];

function agregarAmigo() 
{
  const nombre = document.getElementById('amigo').value.trim();
  if (nombre !== '') 
  {
    amigos.push(nombre);
    document.getElementById('amigo').value = '';
    mostrarListaAmigos(); // <- Actualiza la lista en pantalla
  }
}
// Detectar si se presiona "Enter" dentro del input
document.getElementById('amigo').addEventListener('keydown', function(event)
{
  if (event.key === 'Enter') 
  {
    agregarAmigo();
  }
});

function mostrarListaAmigos() 
{
  const lista = document.getElementById("listaAmigos");
  lista.innerHTML = ""; // Limpiar la lista antes de volver a renderizar

  amigos.forEach(amigo => 
  {
    const li = document.createElement("li");
    li.textContent = amigo;
    lista.appendChild(li);
  });
}

function sortearAmigo() {
  const listaResultado = document.getElementById("resultado");

  if (amigos.length > 0) {
    // Mostrar mensaje tipo loader
    listaResultado.innerHTML = `<li>⏳ Sorteando amigo secreto...</li>`;

    // Esperar 0.5 segundos y luego mostrar el resultado
    setTimeout(() => {
      const indiceAleatorio = Math.floor(Math.random() * amigos.length);
      const amigoSorteado = amigos[indiceAleatorio];

      listaResultado.innerHTML = `<li>🎉 El amigo sorteado es: <strong>${amigoSorteado}</strong></li>`;
    }, 500);
  } else {
    alert('No hay amigos para sortear');
  }
}
