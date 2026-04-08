document.addEventListener("DOMContentLoaded", function () {
  const formulario = document.getElementById('formulario');
  const mensajeError = document.getElementById('mensajeError');

  formulario.addEventListener('submit', function (evento) {
      evento.preventDefault(); // Previene el envío del formulario para poder validarlo con Javascript

      let titulo = document.getElementById('titulo').value;
      let deporte = document.getElementById('deporte').value;
      let lugar = document.getElementById('lugar').value;
      let fecha = document.getElementById('fecha').value;
      let entradas = document.getElementById('entradas').value;

      // Validación de los campos
      if (titulo.trim() === '') {
          mensajeError.innerText = 'El campo titulo no puede estar vacío.';
          return;
      }

      if (deporte.trim() === '') {
          mensajeError.innerText = 'El campo deporte no puede estar vacío.';
          return;
      }

      if (lugar === '') {
          mensajeError.innerText = 'El campo lugar no puede estar vacio.';
          return;
      }
      if (fecha === '') {
        mensajeError.innerText = 'El campo fecha no puede estar vacio.';
        return;
    }
    if (entradas === '') {
        mensajeError.innerText = 'Tiene que poner cantidad de entradas disponibles.';
        return;
    }
     

      // Si todo está correcto, se puede proceder a enviar el formulario o hacer alguna otra acción
      mensajeError.innerText = '';
      alert('Formulario enviado con éxito!');
      formulario.submit(); // Descomentar esta línea para permitir el envío del formulario
  });

  function validarEmail(email) {
      const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
      return re.test(String(email).toLowerCase());
  }
});