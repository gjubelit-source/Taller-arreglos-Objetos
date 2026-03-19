function buscarNumero(matriz, numeroBuscado) {
  for (let i = 0; i < matriz.length; i++) {
    let fila = matriz[i];

    for (let j = 0; j < fila.length; j++) {
      if (fila[j] === numeroBuscado) {
        console.log("Encontrado en fila:", i, "columna:", j);
      }
    }
  }
}