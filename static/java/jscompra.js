
function calcularTotal(){
  const entradaDropdown = document.getElementById('guests-dropdown');
  const entradaSeleccionada = entradaDropdown.value;
  
  // Definimos un precio fijo para cada entrada
  const precio = 10000;
  const cantidad = +entradaSeleccionada;

  const total = cantidad * precio;

  alert("El subtotal a pagar es " + total);
}

function linkPago(){
  const entradaDropdown = document.getElementById('guests-dropdown');
  const entradaSeleccionada = entradaDropdown.value;

  if (!entradaSeleccionada) {
      alert("Seleccione la cantidad de entradas\n");
  } else {
      // Aquí puedes agregar el código para proceder con el pago
      alert("Proceder al pago con " + entradaSeleccionada + " entradas seleccionadas.");
  }
}