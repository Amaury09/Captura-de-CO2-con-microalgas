from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS  # <--- 1. Importas la librería
from datetime import datetime

app = Flask(__name__)
CORS(app) # <--- 2. Habilitas el intercambio de datos entre dominios

# Configuración de base de datos y rutas...
# (Aquí va el resto del código de Flask que generamos antes)