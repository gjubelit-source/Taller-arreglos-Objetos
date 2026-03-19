function mejorJugador(jugadores) {
  let mejorNombre = "";
  let mayorPuntaje = 0;

  jugadores.forEach(jugador => {
    let suma = 0;

    jugador.puntos.forEach(punto => {
      suma += punto;
    });

    if (suma > mayorPuntaje) {
      mayorPuntaje = suma;
      mejorNombre = jugador.nombre;
    }
  });

  console.log(mejorNombre + " - " + mayorPuntaje);
}

// Ejemplo
const jugadores = [
  { nombre: "Carlos", puntos: [10, 20, 30] },
  { nombre: "Maria", puntos: [15, 25, 10] }
];

mejorJugador(jugadores); // Carlos - 60