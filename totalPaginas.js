function totalPaginas(biblioteca) {
  let total = 0;

  biblioteca.libros.forEach(libro => {
total=total+ libro.paginas;});
return total;
}

let  biblioteca = {
  nombre: "Biblioteca",
  libros: [
    { titulo: "cualquiera", paginas:180 },
    { titulo: "otro cualquiera", paginas: 500 }
  ]
};

console.log(totalPaginas(biblioteca));