function nombresMayusculas(letras) {
  let  mapa = {
    a: "A", b: "B", c: "C", d: "D", e: "E",
    f: "F", g: "G", h: "H", i: "I", j: "J",
    k: "K", l: "L", m: "M", n: "N", o: "O",
    p: "P", q: "Q", r: "R", s: "S", t: "T",
    u: "U", v: "V", w: "W", x: "X", y: "Y",
    z: "Z"
  };
  return letras.map(obj => {
    let nombre = obj.nombre;
    let nuevo = "";

    for (let i = 0; i < nombre.length; i++) {
      let letra = nombre[i];

      if (mapa[letra]) {
        nuevo=nuevo + mapa[letra];
      } else {
        nuevo=nuevo+ letra;
      }  }
return { nombre: nuevo };
});
}

let  daticos = [
  { nombre: "pepito" },
  { nombre: "juanito" },
  { nombre: "juanita" }
];

console.log(nombresMayusculas(daticos));