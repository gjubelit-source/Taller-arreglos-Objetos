function buscarNumero(matriz, numeroEncontrado) {
  for (let i = 0; i < matriz.length; i++) {
    let fila = matriz[i];

    for (let j = 0; j < fila.length; j++) {
      if (fila[j] === numeroEncontrado) {
        console.log("se encontro  en fila:", i, "columna", j);
    }} }}

    