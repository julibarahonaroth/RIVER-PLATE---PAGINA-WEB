

/* 
---- TABLA RESERVAS FILTROS -----
*/

const search = document.querySelector('.input-group input'),
    table_rows = document.querySelectorAll('tbody tr'),
    table_headings = document.querySelectorAll('thead th');

// Buscar datos en la tabla
search.addEventListener('input', searchTable);

function searchTable() {
    table_rows.forEach((row, i) => {
        let table_data = row.textContent.toLowerCase(),
            search_data = search.value.toLowerCase();

        row.classList.toggle('hide', table_data.indexOf(search_data) < 0);
        row.style.setProperty('--delay', i / 25 + 's');
    })

    document.querySelectorAll('tbody tr:not(.hide)').forEach((visible_row, i) => {
        visible_row.style.backgroundColor = (i % 2 == 0) ? 'transparent' : '#0000000b';
    });
}

// Ordenar los datos

table_headings.forEach((head, i) => {
    let sort_asc = true;
    head.onclick = () => {
        table_headings.forEach(head => head.classList.remove('active'));
        head.classList.add('active');

        document.querySelectorAll('td').forEach(td => td.classList.remove('active'));
        table_rows.forEach(row => {
            row.querySelectorAll('td')[i].classList.add('active');
        })

        head.classList.toggle('asc', sort_asc);
        sort_asc = head.classList.contains('asc') ? false : true;

        sortTable(i, sort_asc);
    }
})


function sortTable(column, sort_asc) {
    [...table_rows].sort((a, b) => {
        let first_row = a.querySelectorAll('td')[column].textContent.toLowerCase(),
            second_row = b.querySelectorAll('td')[column].textContent.toLowerCase();

        return sort_asc ? (first_row < second_row ? 1 : -1) : (first_row < second_row ? -1 : 1);
    })
        .map(sorted_row => document.querySelector('tbody').appendChild(sorted_row));
}




/*
--------VALIDACION FORMULARIOS-------------
*/

/*Formulario Mesas*/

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







/*Formulario Entradas */

document.addEventListener("DOMContentLoaded", function () {
    const formulario = document.getElementById('formulario2');
    const mensajeError = document.getElementById('mensajeError2');
  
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
  });