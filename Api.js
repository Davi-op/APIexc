const input = document.getElementById("gameInput");
const button = document.getElementById("searchBtn");
const results = document.getElementById("results");
const message = document.getElementById("message");

button.addEventListener("click", buscarJogos);

async function buscarJogos() {
  const nome = input.value.trim();

  // Limpa resultados anteriores
  results.innerHTML = "";
  message.textContent = "";

  // Validação campo vazio
  if (nome === "") {
    message.textContent = "Digite um jogo!";
    return;
  }

  try {
    const response = await fetch(`https://www.cheapshark.com/api/1.0/games?title=${nome}`);

    if (!response.ok) {
      throw new Error("Erro na requisição");
    }

    const data = await response.json();

    // Nenhum resultado
    if (data.length === 0) {
      message.textContent = "Nenhum jogo encontrado";
      return;
    }

    // Limita a 5 resultados
    const jogos = data.slice(0, 5);

    jogos.forEach(jogo => {
      const div = document.createElement("div");
      div.classList.add("game");

      div.innerHTML = `
        <h3>${jogo.external}</h3>
        <img src="${jogo.thumb}" alt="${jogo.external}">
        <p>Preço mais barato: $${jogo.cheapest}</p>
      `;

      results.appendChild(div);
    });

  } catch (error) {
    message.textContent = "Erro ao buscar dados";
    console.error(error);
  }
}