function mejorJugador(jugadores) {
  let mejorNombre = "";
  let mejorPuntaje = 0;

  jugadores.forEach(jugador => {
    let suma = 0;

    jugador.puntos.forEach(punto => {
      suma=suma+ punto;
    });

    if (suma > mejorPuntaje) {
      mejorPuntaje = suma;
      mejorNombre = jugador.nombre;
    }
  });

  console.log(mejorNombre + mejorPuntaje);
}
let jugadores = [
  { nombre: "juan", puntos: [10, 50, 30] },
  { nombre: "camilo", puntos: [15, 15, 10] }
];

mejorJugador(jugadores);