document.addEventListener("DOMContentLoaded", function () {
  const formulario = document.getElementById('formulario1');
  const mensajeError = document.getElementById('mensajeError1');

  formulario.addEventListener('submit', function (evento) {
      evento.preventDefault(); // Previene el envío del formulario para poder validarlo con Javascript

      let titulo = document.getElementById('titulo').value;
      let lugares = document.getElementById('lugares').value;
      let horarios = document.getElementById('horarios_dis').value;

      // Validación de los campos
      if (titulo.trim() === '') {
          mensajeError.innerText = 'El campo Titulo no puede estar vacío.';
          return;
      }

      if (lugares.trim() === '') {
          mensajeError.innerText = 'El campo Lugares disponibles no puede estar vacío.';
          return;
      }

      if (horarios === '') {
          mensajeError.innerText = 'El campo horarios disponibles.';
          return;
      }
      // Si todo está bien, se envia el formulario 
      mensajeError.innerText = '';
      alert('Formulario enviado con éxito!');
      formulario.submit(); // Descomentar esta línea para permitir el envío del formulario
  });
});