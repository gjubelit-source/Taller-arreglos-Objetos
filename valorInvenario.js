function valorInventario(productos) {
  let total = 0;

  productos.forEach(productico => {
    total += productico.precio * productico.stock;
  });

  return total;
}