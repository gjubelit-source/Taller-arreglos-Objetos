function contarPares(matriz) {
  let contador = 0;

  matriz.forEach(fila => {
    fila.forEach(numero => {
      if (numero % 2 === 0) {
        contador++;}
});});
return contador;
}