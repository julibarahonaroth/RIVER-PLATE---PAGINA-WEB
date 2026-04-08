

#uno de los parametros requeridos o no
#pass #cuando quiero armar una plantilla pero todavia no se que codigo poner en cada funcion, utilizo pass - SOLO USO PARA ESTO

def dividir(a, b):
    res=""
    try: #atrapo el error -si no da error, se ejecuta try
        div=a/b
        res="{} / {} = {}".format(a,b,a/b)
    except: #si da error se ejecuta el except
        res="hay un error"
    
    return res

def main():
    a = 10
    b=0
    print(dividir(a,b))

main()


