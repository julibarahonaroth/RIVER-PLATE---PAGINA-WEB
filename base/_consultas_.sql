/* POR CONSOLA O POR SHELL DEL XAMMP */


-- mysql -h localhost -u root -p


-- mysql (el nombre del software)

-- -h localhost (indica que lo que sigue es la direccion del host)

-- -u root (indica el nombre del usuario, en este caso es root)

-- -p (indica que voy a ingresar el password)

-- enter


/* una vez ingresado en el servidor de mysql */

/* comando para mostrar las bases de datos en ese servidor */
--  [(none)]> show databases;

/* comando para seleccionar una base de datos */
--  [(none)]> use nombre_base;
--  database changed

/* comando para mostrar tablas de esa base de datos */
--  [nombre_base]> show tables;

/* comando para mostrar estructura de una tabla */
--  [nombre_base]> describe nombre_tabla;