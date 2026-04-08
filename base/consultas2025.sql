

show databases;

use miBase;

--ver tablas
SHOW tables;

--estructura de la tabla
describe evento;
describe usuario; 

--COMANDOS: INSERT - DELETE - UPDATE - SELECT



--MODIFICACIONES EN TABLA USUARIO

--ver o leer una tabla, los datos cargados
SELECT * FROM usuario;


--agregar o insertar elementos
INSERT INTO usuario 
(id,nombre,apellido,fecha,localidad,email,telefono,clave)
VALUES 
(null,"Julieta","Barahona","1975-07-20","Nueva Helvecia","jbarahonaroth@gmail.com",37564615,"julibarahona");
INSERT INTO usuario 
(id,nombre,apellido,fecha,localidad,email,telefono,clave)
VALUES 
(null,"Joaquina","Barahona","2000-06-08","Santo Tome","joaquinabarahona@gmail.com",37678967,"joaquibarahona");



--actualizacion 
UPDATE usuario SET apellido="Martinez" WHERE id=8;

UPDATE usuario SET nombre="Sofia" WHERE id=9;
UPDATE usuario SET nombre="Javier" , apellido="Rodriguez" WHERE id=10;

UPDATE usuario SET nombre="Mariana" WHERE id=7;
UPDATE usuario SET nombre="Lucas" WHERE id=8;


--eliminar 
DELETE FROM usuario WHERE id=1;





--MODIFICACION EN TABLA EVENTO 
INSERT INTO evento 
(id,evento,imagen,tipo_evento,fecha_hora, descripcion,cant_entradas,precio,estado)
VALUES 
(null,"RiverBoca","-","Futbol","2025-10-09 21:00:00","Un superclasico inolvidable, los esperamos 9PM para vivir esta magia y alegría que la mayoría de los argentinos entienden",80000,100000,'Activo');


DELETE FROM evento WHERE id=1;

INSERT INTO evento
(id,evento,imagen,tipo_evento,fecha_hora,descripcion,cant_entradas,precio,estado)
VALUES 
(null,"Panteras vs Leopardas","-","Voleyball","2025-11-10 18:30:00","La final femenina mas esperada de capital, Leoparda vs Panteras, veni y acompañanos a alentar a las jovenes por un potencial enorme",4000,50000,"Activo");


INSERT INTO evento
(id,evento,imagen,tipo_evento,fecha_hora,descripcion,cant_entradas,precio,estado)
VALUES 
(null,"Regatas Corrientes vs River","-","Baquet","2025-07-20 16:30:00","Los jugadores argentinos defendiendo su Liga Nacional como siempre, se van acercando a la semifinal, veremos como termina...",4500,60000,'Postergado');

INSERT INTO evento
(id,evento,imagen,tipo_evento,fecha_hora,descripcion,cant_entradas,precio,estado)
VALUES 
(null,"Argentina vs Colombia","-","Futbol","2025-05-10 22:00:00","Seguimos con las eliminartorias del Mundial 2026, Argentina se enfrenta con Colombia, un rival complicado",10000,100000,'Cancelado');


SELECT * FROM evento;

UPDATE evento SET precio=150000 WHERE id=21;



--MODIFICACION EN LA TABLA MESA
SELECT * FROM mesa;

INSERT INTO mesa 
(id,numero_mesa,description,imagen)
VALUE
(1,1,"mesa simple","-");


INSERT INTO mesa 
(id,numero_mesa,description,imagen)
VALUES 
(null,2,"mesa simple","-"),(null,3,"mesa simple","-"),(null,4,"mesa simple","-"),(null,5,"mesa simple","-"),(null,6,"mesa doble","-"),(null,7,"mesa doble","-"),(null,8,"mesa doble","-"),(null,9,"mesa doble","-"),(null,10,"mesa doble","-"),(null,11,"mesa triple","-"),(null,12,"mesa triple","-"),(null,13,"mesa triple","-"),(null,14,"mesa triple","-"),(null,15,"mesa triple","-");

INSERT INTO mesa 
(id,numero_mesa,description,imagen)
VALUES 
(null,16,"barra","-"),(null,17,"barra","-"),(null,18,"barra","-"),(null,19,"barra","-"),(null,10,"barra","-");

--MODIFICACION EN LA TABLA VENTA
SELECT * FROM venta;

INSERT INTO venta
(id,id_evento,id_usuario,cantidad,valor)
VALUES
(null,18,7,2,200000),(null,18,8,3,300000),(null,18,10,10,1000000),(null,18,13,5,500000);

INSERT INTO venta
(id,id_evento,id_usuario,cantidad,valor)
VALUES
(null,19,7,2,100000),(null,19,8,3,150000),(null,19,10,10,500000),(null,19,13,5,250000);


INSERT INTO venta
(id,id_evento,id_usuario,cantidad,valor)
VALUES
(null,20,7,2,120000),(null,18,8,3,180000),(null,18,10,10,600000),(null,18,13,6,360000);

INSERT INTO venta
(id,id_evento,id_usuario,cantidad,valor)
VALUES
(null,21,7,2,300000),(null,18,8,3,450000),(null,18,10,10,3000000),(null,18,13,5,750000);



--MODIFICACION EN LA TABLA RESERVAS
SELECT * FROM reservas;
SELECT * FROM usuario;

INSERT INTO reservas
(id,id_mesa,id_usuario,fecha_hora_ingreso,fecha_hora_salida,estado)
VALUES
(null,1,7,"2025-07-23 21:00:00","2025-07-23 23:30:00",'Cancelado'),(null,15,10,"2025-07-31 21:00:00","2025-07-23 23:30:00",'Activo'),(null,18,7,"2025-08-01 23:00:00","2025-07-23 1:00:00",'Activo'),(null,16,8,"2025-07-23 21:30:00","2025-07-24 00:00:00",'Activo'),(null,21,8,"2025-07-03 21:00:00","2025-07-03 23:30:00",'Cancelado');

INSERT INTO reservas 
(id,id_mesa,id_usuario,fecha_hora_ingreso,fecha_hora_salida,estado) 
VALUES 
(null,1,8,"2025-07-23 21:30:00","2025-07-23 00:00:00",'Activo'),(null,31,10,"2025-09-01 21:00:00","2025-09-01 23:30:00",'Activo');


