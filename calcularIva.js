function calcularIVA(precios) {

return precios.map(precio => precio * 1.19);

}



let  precios = [100, 200, 300];
let  preciosConIVA = calcularIVA(precios);
console.log(preciosConIVA); 