SHOW DATABASES;

-- seleccionar base de datos a usar 
USE base;

-- ver tablas de base
SHOW TABLES;

-- ver estructura de tabla 
DESCRIBE usuario;

-- ver datos en la tabla
SELECT * FROM usuario;

SELECT*FROM usuario WHERE id=4;


-- cargar datos a la tabla
INSERT INTO usuario
(id,nombre,apellido,fecha,localidad,email,telefono,clave)
VALUES
(NULL,"mariana","lopez","1992-05-14","perez","mlopez@gmail.com",23456789,"Lopizza"),
(NULL,"lucas","martinez","1985-11-30","sanchez","lmartinez@hotmail.com",87654321,"Martini"),
(NULL,"sofia","gomez","1990-03-21","ramirez","sgomez@yahoo.com",56789012,"Sogome"),
(NULL,"javier","rodriguez","1978-08-05","fernandez","jrodriguez@outlook.com",34567890,"Javirod"),
(NULL,"camila","fernandez","1988-07-10","gonzalez","cfernandez@gmail.com",12345678,"Camilita");


-- borrar datos
DELETE FROM usuario WHERE id=17;

-- modificar datos
UPDATE usuario SET apellido="Marion" WHERE id=12;

SELECT * FROM reservas;
INSERT INTO `reservas` 
(`id`, `id_mesa`, `id_usuario`, `fecha_hora_ingreso`, `fecha_hora_salida`, `estado`) 
VALUES 
(NULL, '1', '4', '2024-06-14 14:13:23.000000', '2024-06-14 14:13:23.000000', 'activo');

SELECT * FROM mesa;
INSERT INTO mesa
(id,numero_mesa,description,imagen)
VALUES
(NULL,3,"Mesa con vista a la cancha - 4 personas","imagen2");


--INNER JOIN (unir tablas de la base)
SELECT ProductID, ProductName, CategoryName
FROM Products
INNER JOIN Categories ON Products.CategoryID = Categories.CategoryID;


SELECT reservas.fecha_hora_ingreso, usuario.nombre
FROM reservas
INNER JOIN usuario ON  usuario.id=reservas.id_usuario;


CHECK TABLE mesa;
REPAIR TABLE mesa;
SHOW TABLE STATUS LIKE 'mesa';