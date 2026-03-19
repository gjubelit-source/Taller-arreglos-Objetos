function verificarFila(fila) {
  let vistos = [];
  let esValido = true;

  fila.forEach(numero => {
    for (let i = 0; i < vistos.length; i++) {
      if (numero === vistos[i]) {
        esValido = false;
      }
    }
    vistos.push(numero)
  });

  return esValido;
}