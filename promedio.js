function promedioEstudiantes(estudiantes) {
  estudiantes.map(estudiante => {
    let suma = 0;

    for (let i = 0; i < estudiante.notas.length; i++) {
      suma=suma+ estudiante.notas[i];
    }

    let  promedio=suma / estudiante.notas.length;

    console.log(`${estudiante.nombre}  ${promedio}`);
  });
}
let  estudiantes = [
  { nombre: "Ana", notas: [4, 5, 3] },
  { nombre: "Jube", notas: [3, 2, 4] }
];

promedioEstudiantes(estudiantes);