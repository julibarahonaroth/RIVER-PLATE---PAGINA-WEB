import mysql.connector
import mysql.vendor
def conectarBD(miBase="base"):
    #CONECTARSE A LA BASE DE DATOS
    connDB = mysql.connector.connect(
            host="localhost",
            user="root", 
            password="",
            database=miBase
        )
    return connDB
    
def cerrarBD(connDB):
    #CIERRA LA CONEXION DE LA BASE DE DATOS
    if connDB!=None:
        connDB.close()
        
def ejecutarConsulta(connDB,sQuery):
    # SELECT
    base = connDB.cursor()      # es como 'use' <nombre de BD> - memoria local para almacenar la consulta 
    base.execute(sQuery) #envia la informacion hasta la base de datos, deja la consulta en la variable BASE
    resultado = base.fetchall() #con ferchall, extraigo la informacion de 'base'
    return resultado #UNA LISTA

def ejecutar(connDB,sQuery ):
    # INSERT UPDATE DELETE
    # transacción
    res=None
    base = connDB.cursor() #area de memoria donde guardo la info 
    try: 
        base.execute(sQuery)    # INSERT UPDATE DELETE
        connDB.commit()         # commit() si no hay fallas hace efectiva la operacion anterior
        res=base.rowcount       # obtengo las filas afectadas por la operacion
    except mysql.connector.Error as e: 
        print(e,"Falló, se hizo rollback ")
        connDB.rollback()       # rollback() Vuelve hacia atras las opercaciones que se realizaron pq puede haber quedado a la mitad la operacion en la base 
    return res

def consultarDB(mydb,sQuery="",val=None,title=False):
    # Realiza la consulta 'SELECT'
    # recibe 'mydb' una conexion a una base de datos
    # recibe 'sQuery' la cadena con la consulta sql.
    # recibe 'val' valores separados anti sql injection
    # recibe 'title' booleana``
    # retorna una 'list' con el resultado de la consulta
    #     cada fila de la 'list' es una tupla
    #     Si 'title' es True, entonces agrega a la lista
    #     los títulos de las columnas.
    myresult=None
    try:
        if mydb!=None:
            mycursor = mydb.cursor()
            if val==None:
                mycursor.execute(sQuery)
            else:
                mycursor.execute(sQuery,val)
            myresult = mycursor.fetchall()
            # Para obtener los nombres de las columnas
            if title:
                myresult.insert(0,mycursor.column_names)
    except mysql.connector.Error as e:
        print("ERROR ->",e)   
    return myresult

def selectDB(configDB=None,sql="",val=None,title=False):
    ########## SELECT
    # recibe 'configDB' un 'dict' con los parámetros de conexion
    # recibe 'sql' una cadena con la consulta sql
    # recibe 'val' valores separados anti sql injection
    # recibe 'title' booleana
    # retorna una 'list' con el resultado de la consulta
    #     cada fila de la 'list' es una 'tupla'
    #     Si 'title' es True, entonces agrega a la lista los títulos de las columnas.
    resQuery=None
    if configDB!=None:
        mydb=conectarBD(configDB)
        resQuery=consultarDB(mydb,sQuery=sql,val=val,title=title)
        cerrarBD(mydb)
    return resQuery