from flask import Flask
from flask import render_template
from flask import redirect,session


# Función auxiliar para verificar sesión de usuario
def sesionIniciada():
    return session.get("logueado") == True

# Función auxiliar para verificar sesión de admin (si querés separar roles)
def sesionIniciadaAdmin():
    return session.get("admin") == True

def route(app):
    
    #app=variable que nombre ycomo instancia Flask; route=programa que se dedica a hacer eso, enrutador, establece las rutas
    @app.route("/")   
    @app.route("/home")
    def home():
        param = {"mensaje": "Bienvenido/a a la página principal"}
        return render_template("HTMLFINAL (1).html", param=param)

    @app.route("/iniciodesesion")
    def iniciodesesion():
        param = {}
        return render_template("iniciodesesion (1).html", param=param)

    @app.route("/registrarse")
    def registrarse():
        param = {}
        return render_template("registrarse.html", param=param)

    @app.route("/perfil")
    def perfil():
        if sesionIniciada():
            param = {}  
            return render_template("perfil (1).html", param=param)
        else:
            return redirect("/")

    @app.route("/compra")
    def compra():
        if sesionIniciada():
            param = {}
            return render_template("compra.html", param=param)
        else:
            return redirect("/")

    @app.route("/reservas")
    def reservas():
        if sesionIniciada():
            param = {}
            return render_template("reservas (1).html", param=param)
        else:
            return redirect("/")

    @app.route("/venta")
    def venta():
        if sesionIniciada():
            param = {}
            return render_template("venta (1).html", param=param)
        else:
            return redirect("/")

    @app.route("/administrador")
    def administrador():
        if sesionIniciadaAdmin():
            param = {}
            return render_template("Administrador.html", param=param)
        else:
            return redirect("/")

    @app.route("/EditarMesasAdmin")
    def EditarMesasAdmin():
        if sesionIniciadaAdmin():
            param = {}
            return render_template("EditarMesasAdmin.html", param=param)
        else:
            return redirect("/")

    @app.route("/EditarEntradasAdmin")
    def EditarEntradasAdmin():
        if sesionIniciadaAdmin():
            param = {}
            return render_template("EditarEntradasAdmin.html", param=param)
        else:
            return redirect("/")

    # Ruta dinámica para páginas no encontradas
    @app.route('/<name>')
    def general(name):
        return f'Página "{name}" no encontrada'
