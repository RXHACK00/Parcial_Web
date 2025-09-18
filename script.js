const obtenerValorInput = () => {
  let inputTexto = document.getElementById('input_jugador');
  let valor = inputTexto.value;
  peticionApi(valor);
};

const peticionApi = (jugador) => {
  const baseUrl = 'https://www.thesportsdb.com/api/v1/json/3/searchplayers.php?p=';
  const endpoint = `${jugador}`;
  const url = `${baseUrl}${endpoint}`;

  axios
    .get(url)
    .then((res) => {
      if (res.data.player && res.data.player.length > 0) {
        printData(res.data.player[0]);
      } else {
        document.getElementById('show-info').innerHTML =
          '<p style="text-align: center; color: red; font-size: 1.2rem;">Jugador no encontrado. Intenta con otro nombre.</p>';
      }
    })
    .catch((err) => {
      console.log(err);
      document.getElementById('show-info').innerHTML =
        '<p style="text-align: center; color: red; font-size: 1.2rem;">Error al consultar la información. Inténtalo de nuevo.</p>';
    });
};

const printData = (data) => {
  let respuesta = document.getElementById('show-info');

  respuesta.innerHTML = `
    <div id="player-image">
      <img src="${data.strCutout || data.strThumb || 'Mistery.jpg'}" 
           alt="${data.strPlayer}" 
           onerror="this.src='Mistery.jpg'">
    </div>
    <div id="player-details">
      <h3>🏟️ Equipo:</h3> <span>${data.strTeam}</span>
      <h3>🌍 Nacionalidad:</h3> <span>${data.strNationality}</span>
      <h3>📅 Fecha de Nacimiento:</h3> <span>${data.dateBorn}</span>
      <h3>⚽ Posición:</h3> <span>${data.strPosition}</span>
    </div>
  `;
};
