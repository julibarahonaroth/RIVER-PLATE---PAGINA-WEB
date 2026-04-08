// funcion para verificar horario
function verificarHorario() {
    const horarioDropdown = document.getElementById('time-dropdown')
    const horarioSeleccionado = horarioDropdown.value

    const opcionesValidas = ['12:30pm','14:00pm', '20:30pm', '22:30pm'] //son los values de las opciones de horarios

    if (!opcionesValidas.includes(horarioSeleccionado) ) {
      return 0
    } else {
      return 1
    }
}
// funcion obtiene fecha ingresada
function obtenerFechaIngresada() {
  const fechaInput = document.getElementById('day-dropdown')
  const valorInput = fechaInput.value

  if ( valorInput == "" || valorInput == null ){
    return 0
  } else {
    const fechaIngresada = new Date(valorInput)
    return fechaIngresada
  }
}
// funcion verifica dia ingresado sea valido
function verificarDia(){
  const diaMin = new Date() // a la constante diamin se le asigna objeto con fecha actual 
  diaMin.setDate(diaMin.getDate()+1) // .setDate establece el dia que .getDate() obtiene de 'diamin' + 1

  const diaSeleccionado = obtenerFechaIngresada()

  if ( diaSeleccionado === 0){
    return 0
  } else {
    if ( diaMin.getTime() > diaSeleccionado.getTime() ){ // si diaMin es mayor, entonces diaMin es posterior a diaSeleccionado
      return 0
    } else {
      return 1
    }
  }
}
// funcion verifica datos y dispara alertas
function verificarDatos(){
  const alertaDia = verificarDia()
  const alertaHorario = verificarHorario()
  const msg = "dia no valido\n"+"horario no valido"
  if ( alertaDia === 0 && alertaHorario===0){
    alert("Dia no valido. \nHorario no valido.")
  }
  else if (alertaHorario === 0 && alertaDia===1 ){
    alert("Horario no valido.")
  }
  else if (alertaHorario === 1 && alertaDia===0 ){
    alert("Dia no valido.")
  }
  else if ( alertaDia===1 && alertaHorario===1){
    alert("Reserva confirmada.")
  }
}
