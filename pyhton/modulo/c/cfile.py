from a.afile import suma #importo suma del directorio a
from b.bfile import resta,producto #importo producto y resta del directorio b

def ejecutar():
    a=10
    b=2
    print (suma(a,b))
    print (resta(a,b))
    print (producto(a,b))

#si lo quiero ejecutar a el mismo ejecutar(), debo volver a modulo y luego a a,b

