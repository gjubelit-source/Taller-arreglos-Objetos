function valorInventario(productos) {
  let total = 0;

  productos.forEach(productico => {
    total=totaal+ productico.precio * productico.stock;
  });

  return total;
}