from flask import Flask
from route import route  

def main():
    app = Flask(__name__, template_folder='templates', static_folder='static')
    app.config['SECRET_KEY'] = 'RIVER 2004'

    route(app)
    app.run('0.0.0.0', 5100, debug=True)

main()
