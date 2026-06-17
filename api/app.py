from flask import Flask, request, jsonify # La clase principal para crear la app web. El jsonify es para convertir diccionarios u objetos de Python a JSON, muuy útil para enviar respuestas al frontend
from flask_cors import CORS # Permite que el frontend se comunique con este backend
import sqlite3 # Biblioteca que trabaja con bases de datos SQLite → consultas select, insert, update y delete
import os # Básicamente para interactuar con el sist operativo
import json # Para trabajar con formato json
import random # Para seleccionar los planetas aleatorios, generar códigos únicos o los ejemplos de datos de prueba, tmb muy útil
from datetime import datetime # Para manejar fechas y horas

app = Flask(__name__)
CORS(app)

DB_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'tfm_rol.db')

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

# Datos básicos para inserción en BD (para evitar duplicación por si acaso)
SESIONES_PARABOLA_BASICAS = [
    (101, '📝 Sesión 0: Preparación - Creación de personajes', 'Parabŏla'),
    (102, '🚀 Sesión 1: Aterrizaje y primer acercamiento', 'Parabŏla'),
    (103, '⚙️ Sesión 2: La forja de las palabras', 'Parabŏla'),
    (104, '🔥 Sesión 3: Palabras cálidas junto al fuego', 'Parabŏla'),
    (105, '👋 Sesión 4: Palabras de despedida', 'Parabŏla')
]

# Datos completos de las sesiones de Parabola (para respuestas API)
SESIONES_PARABOLA = [
    {
        'id': 1,
        'nombre': 'Sesión 0: Preparación de la campaña - Creación de personajes',
        'titulo': '📝 Sesión 0: Preparación - Creación de personajes',
        'descripcion': '¡Bienvenidos, tripulación! Antes de despegar, debemos preparar nuestra identidad. Completaremos las fichas de personaje, definiremos afinidades con nuestros compañeros y leeremos el manual de rol.',
        'contenido': 'B.2 - Géneros discursivos (texto descriptivo), B.3 - Procesos comunicativos (hablar, escuchar, leer, escribir)',
        'competencias_clave': ['CCL1', 'CCL2', 'CCL3', 'CCL5', 'CD2', 'CD3', 'CE1', 'CP2', 'CPSAA4', 'CPSAA5', 'STEM1'],
        'competencias_especificas': ['2', '3', '5'],
        'criterios_evaluacion': ['2.1', '2.2', '3.2', '5.1', '5.2'],
        'duracion': '55 minutos',
        'bloque': 'B',
        'planeta': 'Parabŏla',
        'tipo': 'introduccion'
    },
    {
        'id': 2,
        'nombre': 'Sesión 1: Aterrizaje y primer acercamiento',
        'titulo': '🚀 Sesión 1: Aterrizaje y primer acercamiento',
        'descripcion': '¡Hemos llegado a Parabŏla! La nave se prepara para el aterrizaje. Los sensores detectan actividad en la superficie. Debemos explorar este nuevo mundo.',
        'contenido': 'B.2 - Géneros discursivos (texto narrativo y descriptivo), B.3.1 - Hablar y escuchar',
        'competencias_clave': ['CCL1', 'CCL2', 'CCL3', 'CCL5', 'CD2', 'CD3', 'CE1', 'CP2', 'CPSAA4', 'STEM1'],
        'competencias_especificas': ['2', '3'],
        'criterios_evaluacion': ['2.1', '2.2', '3.2'],
        'duracion': '55 minutos',
        'bloque': 'B',
        'planeta': 'Parabŏla',
        'tipo': 'exploracion'
    },
    {
        'id': 3,
        'nombre': 'Sesión 2: La forja de las palabras',
        'titulo': '⚙️ Sesión 2: La forja de las palabras - Categorías gramaticales',
        'descripcion': 'Los parabolḗ nos reciben con una petición especial: su Forja de Palabras ha dejado de funcionar. Necesitan nuestra ayuda para identificar y clasificar las palabras.',
        'contenido': 'B.2 - Texto narrativo y descriptivo, B.3.1 - Hablar y escuchar, D.1 - Categorías gramaticales, D.3 - Formación de palabras',
        'competencias_clave': ['CC1', 'CC2', 'CC3', 'CCL1', 'CCL2', 'CCL3', 'CCL5', 'CD2', 'CD3', 'CE1', 'CP2', 'CP3', 'CPSAA3', 'CPSAA4', 'CPSAA5', 'STEM1', 'STEM2'],
        'competencias_especificas': ['2', '3', '9', '10'],
        'criterios_evaluacion': ['2.1', '2.2', '3.2', '9.2', '9.3', '9.5', '10.2'],
        'duracion': '55 minutos',
        'bloque': 'B, D',
        'planeta': 'Parabŏla',
        'tipo': 'aventura'
    },
    {
        'id': 4,
        'nombre': 'Sesión 3: Palabras cálidas junto al fuego',
        'titulo': '🔥 Sesión 3: Palabras cálidas junto al fuego - Los adjetivos',
        'descripcion': 'Los parabolḗ nos invitan a reunirnos junto al fuego. Algo extraño ocurre: cuando hablan nuestra lengua, cometen errores con los adjetivos.',
        'contenido': 'B.2 - Texto narrativo y descriptivo, B.3.1 - Hablar y escuchar, D.1 - Adjetivos',
        'competencias_clave': ['CC1', 'CC2', 'CC3', 'CCL1', 'CCL2', 'CCL3', 'CCL5', 'CD2', 'CD3', 'CE1', 'CP2', 'CP3', 'CPSAA3', 'CPSAA4', 'CPSAA5', 'STEM1', 'STEM2'],
        'competencias_especificas': ['2', '3', '9', '10'],
        'criterios_evaluacion': ['2.1', '2.2', '3.2', '9.2', '9.3', '9.5', '10.2'],
        'duracion': '55 minutos',
        'bloque': 'B, D',
        'planeta': 'Parabŏla',
        'tipo': 'desafio'
    },
    {
        'id': 5,
        'nombre': 'Sesión 4: Palabras de despedida',
        'titulo': '👋 Sesión 4: Palabras de despedida - Cartel cultural',
        'descripcion': 'Ha llegado el momento de partir. Los parabolḗ nos piden que les enseñemos algo valioso de la Tierra. Diseñaremos un cartel cultural.',
        'contenido': 'A.1 - Diversidad lingüística, B.2 - Texto narrativo y descriptivo, B.3 - Comunicación, D.1 - Determinantes, pronombres, adverbios',
        'competencias_clave': ['CC1', 'CC2', 'CC3', 'CCEC1', 'CCEC3', 'CCL1', 'CCL2', 'CCL3', 'CCL5', 'CD2', 'CD3', 'CE1', 'CP2', 'CP3', 'CPSAA3', 'CPSAA4', 'CPSAA5', 'STEM1', 'STEM2'],
        'competencias_especificas': ['1', '2', '3', '5', '9', '10'],
        'criterios_evaluacion': ['1.1', '2.1', '2.2', '3.2', '5.1', '5.2', '9.2', '9.3', '9.5', '10.2'],
        'duracion': '55 minutos',
        'bloque': 'A, B, D',
        'planeta': 'Parabŏla',
        'tipo': 'final'
    }
]

# Funciones auxiliares

def obtener_icono_sesion(tipo):
    """Devuelve el icono según el tipo de sesión"""
    iconos = {
        'introduccion': '📝',
        'exploracion': '🚀',
        'aventura': '⚙️',
        'desafio': '🔥',
        'final': '👋'
    }
    return iconos.get(tipo, '🌟')

def generar_texto_sesion(sesion):
    """Genera el texto narrativo para una sesión de Parabŏla"""
    
    textos_intro = {
        'introduccion': '🌟 ¡Tripulación! Es hora de preparar nuestra identidad antes de partir.',
        'exploracion': '✨ El planeta Parabŏla aparece en el visor. ¡Nos preparamos para el aterrizaje!',
        'aventura': '💫 Los parabolḗ nos necesitan. Su Forja de Palabras ha dejado de funcionar.',
        'desafio': '🔥 La noche cae sobre Parabŏla. Los parabolḗ nos invitan a reunirnos junto al fuego.',
        'final': '🌍 Ha llegado el momento de partir. Pero antes, los parabolḗ quieren aprender de nosotros.'
    }
    
    intro = textos_intro.get(sesion['tipo'], '🚀 ¡Nueva misión disponible!')
    
    return f"""
{intro}

{sesion['titulo']}

{sesion['descripcion']}

⏱️ Duración: {sesion['duracion']}

📚 Contenido: {sesion['contenido']}

¿Preparados para la misión? 🎲
    """.strip()

def generar_sugerencia_inteligente(contenido, pendientes):
    """Genera textos personalizados según el tipo de contenido (para otros planetas)"""
    
    planeta = contenido['planeta_asociado']
    descripcion = contenido['descripcion']
    
    tipo = 'general'
    if 'comunicación' in descripcion.lower() or 'B.' in contenido['codigo']:
        tipo = 'comunicacion'
    elif 'literatura' in descripcion.lower() or 'C.' in contenido['codigo']:
        tipo = 'literatura'
    elif 'lengua' in descripcion.lower() or 'gramatical' in descripcion.lower() or 'D.' in contenido['codigo']:
        tipo = 'gramatica'
    
    titulos = {
        'comunicacion': [f"📡 Señal de socorro en {planeta}", f"📻 Transmisión interceptada en {planeta}"],
        'literatura': [f"📖 Biblioteca ancestral de {planeta}", f"🎭 Teatro estelar de {planeta}"],
        'gramatica': [f"⚙️ Motor lingüístico de {planeta}", f"🔧 Reparaciones necesarias en {planeta}"],
        'general': [f"🚀 Misión especial en {planeta}", f"🛸 Avistamiento en {planeta}"]
    }
    
    misiones = {
        'comunicacion': [f"Los habitantes necesitan ayuda con: {descripcion}", f"Debemos restablecer las comunicaciones: {descripcion}"],
        'literatura': [f"Han encontrado un texto antiguo sobre: {descripcion}", f"Los poetas locales recitan versos sobre: {descripcion}"],
        'gramatica': [f"El ordenador necesita configurar: {descripcion}", f"Los cristales de energía requieren: {descripcion}"],
        'general': [f"Nueva misión descubierta: {descripcion}", f"Los sensores detectan actividad relacionada con: {descripcion}"]
    }
    
    iconos = {
        'Parabŏla': '🤖',
        'Logos': '📡',
        'Narratio': '📖',
        'Lyriká': '🎭',
        'Cinturón de Asteroides': '☄️',
        'General': '🌌'
    }
    
    titulo = random.choice(titulos.get(tipo, titulos['general']))
    mision = random.choice(misiones.get(tipo, misiones['general']))
    
    texto = f"""
{random.choice(['🌟', '✨', '💫'])} {titulo}

{mision}

📊 Quedan {pendientes} misiones pendientes en este planeta

¿Preparados para la nueva misión? 🚀
    """
    
    return {
        'texto': texto.strip(),
        'titulo': titulo,
        'icono': iconos.get(planeta, '👾')
    }

def manejar_sugerencia_parabola(datos):
    """Maneja la lógica de sugerencias para el planeta Parabŏla"""
    alumno_id = datos.get('alumno_id')
    sesion_especifica = datos.get('sesion_id')
    
    # Si el usuario pide una sesión específica
    if sesion_especifica:
        sesion = next((s for s in SESIONES_PARABOLA if s['id'] == sesion_especifica), None)
        if sesion:
            return jsonify({
                'sugerencia': generar_texto_sesion(sesion),
                'titulo': sesion['titulo'],
                'contenido': {
                    'id': sesion['id'],
                    'codigo': sesion.get('contenido', ''),
                    'descripcion': sesion['descripcion'],
                    'bloque': sesion.get('bloque', ''),
                    'planeta': 'Parabŏla'
                },
                'competencias': sesion['competencias_clave'],
                'competencias_especificas': sesion['competencias_especificas'],
                'criterios_evaluacion': sesion['criterios_evaluacion'],
                'duracion': sesion['duracion'],
                'pendientes': len(SESIONES_PARABOLA),
                'icono': obtener_icono_sesion(sesion['tipo']),
                'es_sesion_real': True
            })
    
    # Calculamos sesiones completadas si hay alumno_id
    sesiones_completadas = []
    if alumno_id:
        conn = get_db_connection()
        try:
            cursor = conn.execute('''
                SELECT DISTINCT s.nombre_sesion
                FROM progreso_alumnos p
                JOIN sesiones s ON p.sesion_id = s.id
                WHERE p.alumno_id = ?
            ''', (alumno_id,))
            sesiones_completadas = [row['nombre_sesion'] for row in cursor.fetchall()]
        finally:
            conn.close()
    
    # Filtramos sesiones no completadas
    sesiones_disponibles = [s for s in SESIONES_PARABOLA 
                           if s['nombre'] not in sesiones_completadas]
    
    # Si todo está completado
    if not sesiones_disponibles:
        return jsonify({
            'sugerencia': '🎉 ¡Has completado todas las sesiones de Parabŏla! ¡Enhorabuena, tripulación! ¿Preparados para el próximo planeta?',
            'titulo': '🎉 ¡Misión cumplida!',
            'contenido': None,
            'competencias': [],
            'pendientes': 0,
            'icono': '🏆',
            'tipo': 'completado'
        })
    
    # Seleccionamos la siguiente sesión (la primera no completada)
    sesion = sesiones_disponibles[0]
    
    return jsonify({
        'sugerencia': generar_texto_sesion(sesion),
        'titulo': sesion['titulo'],
        'contenido': {
            'id': sesion['id'],
            'codigo': sesion.get('contenido', ''),
            'descripcion': sesion['descripcion'],
            'bloque': sesion.get('bloque', ''),
            'planeta': 'Parabŏla'
        },
        'competencias': sesion['competencias_clave'],
        'competencias_especificas': sesion['competencias_especificas'],
        'criterios_evaluacion': sesion['criterios_evaluacion'],
        'duracion': sesion['duracion'],
        'pendientes': len(sesiones_disponibles),
        'total_sesiones': len(SESIONES_PARABOLA),
        'icono': obtener_icono_sesion(sesion['tipo']),
        'es_sesion_real': True
    })

# Endpoint [punto de contacto] para Ergon, básicamente las sugerencias

@app.route('/api/ergon/sugerir', methods=['POST']) # La función de abajo se ejecuta cuando se visite la ruta; peticiones tipo post aka enviar datos al servidor
def sugerir_aventura():
    """
    Endpoint para que Ergon sugiera aventuras.
    Para Parabŏla: devuelve las sesiones reales.
    Para otros planetas: usa la lógica de la BD.
    - Lo que ya se ha trabajado (historial de Hodos)
    - Los contenidos pendientes del BOCM
    """
    conn = None
    try:
        datos = request.get_json()
        print(f"📥 Ergon: Recibida petición con datos: {datos}")
        
        planeta = datos.get('planeta', '')
        
        # Caso especial: Parabola (sesiones reales de la Situación de Aprendizaje)
        if planeta == 'Parabŏla':
            return manejar_sugerencia_parabola(datos)
        
        # Otros planetas (lógica con BD)
        conn = get_db_connection()
        
        if datos.get('tema'):
            cursor = conn.execute('''
                SELECT * FROM contenidos_bocm 
                WHERE descripcion LIKE ? 
                ORDER BY planeta_asociado
            ''', (f'%{datos.get("tema")}%',))
        else:
            cursor = conn.execute('''
                SELECT * FROM contenidos_bocm 
                WHERE planeta_asociado = ? 
                ORDER BY bloque
            ''', (planeta,))
        
        todos_contenidos = cursor.fetchall()
        
        if not todos_contenidos:
            return jsonify({
                'error': 'No encontré contenidos',
                'sugerencia': 'Lo siento, no tengo información sobre ese tema.'
            }), 404
        
        # Filtramos contenidos trabajados
        contenidos_trabajados = []
        alumno_id = datos.get('alumno_id')
        if alumno_id:
            cursor_trabajados = conn.execute('''
                SELECT DISTINCT c.id
                FROM progreso_alumnos p
                JOIN sesiones s ON p.sesion_id = s.id
                JOIN contenidos_bocm c ON s.contenido_curricular_id = c.id
                WHERE p.alumno_id = ?
            ''', (alumno_id,))
            contenidos_trabajados = [row['id'] for row in cursor_trabajados.fetchall()]
        
        contenidos_disponibles = [c for c in todos_contenidos 
                                  if c['id'] not in contenidos_trabajados] if contenidos_trabajados else list(todos_contenidos)
        
        if not contenidos_disponibles:
            return jsonify({
                'sugerencia': f'¡Has completado todos los contenidos de {planeta}! ¡Enhorabuena!',
                'titulo': '🎉 ¡Misión cumplida!',
                'contenidos': [],
                'competencias': [],
                'icono': '🏆',
                'tipo': 'completado'
            })
        
        contenido = random.choice(contenidos_disponibles)
        sugerencia = generar_sugerencia_inteligente(contenido, len(contenidos_disponibles))
        
        return jsonify({
            'sugerencia': sugerencia['texto'],
            'titulo': sugerencia['titulo'],
            'contenido': {
                'id': contenido['id'],
                'codigo': contenido['codigo'],
                'descripcion': contenido['descripcion'],
                'bloque': contenido['bloque'],
                'planeta': contenido['planeta_asociado']
            },
            'competencias': json.loads(contenido['competencias_asociadas']) if contenido['competencias_asociadas'] else ['CCL1', 'CCL2'],
            'pendientes': len(contenidos_disponibles),
            'icono': sugerencia['icono'],
            'es_sesion_real': False
        })
        
    except Exception as e:
        print(f"❌ Error en Ergon: {str(e)}")
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

# Endpoint para listar sesiones de Parabola

@app.route('/api/sesiones/parabola', methods=['GET'])
def listar_sesiones_parabola():
    """Devuelve todas las sesiones reales de Parabŏla"""
    return jsonify(SESIONES_PARABOLA)

@app.route('/api/sesiones/parabola/<int:sesion_id>', methods=['GET'])
def obtener_sesion_parabola(sesion_id):
    """Devuelve una sesión específica de Parabŏla"""
    sesion = next((s for s in SESIONES_PARABOLA if s['id'] == sesion_id), None)
    if sesion:
        return jsonify(sesion)
    return jsonify({'error': 'Sesión no encontrada'}), 404

@app.route('/api/sesiones/parabola/insertar', methods=['POST'])
def insertar_sesiones_parabola():
    """Inserta las sesiones de Parabŏla en la base de datos"""
    conn = None
    try:
        conn = get_db_connection()
        insertadas = 0
        
        for id_sesion, nombre, planeta in SESIONES_PARABOLA_BASICAS:
            try:
                conn.execute('''
                    INSERT OR IGNORE INTO sesiones (id, nombre_sesion, fecha, planeta, contenido_curricular_id)
                    VALUES (?, ?, datetime('now'), ?, NULL)
                ''', (id_sesion, nombre, planeta))
                insertadas += 1
            except Exception as e:
                print(f"Error insertando {nombre}: {e}")
        
        conn.commit()
        
        return jsonify({
            'mensaje': f'✅ {insertadas} sesiones de Parabŏla insertadas/verificadas',
            'insertadas': insertadas
        })
        
    except Exception as e:
        print(f"❌ Error: {str(e)}")
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@app.route('/api/hodos/registrar', methods=['POST'])
def registrar_progreso():
    """Registra el progreso y devuelve estadísticas actualizadas"""
    conn = None
    try:
        datos = request.get_json()
        print(f"📥 Hodos: Recibido registro: {datos}")
        
        required = ['alumno_id', 'sesion_id', 'participacion', 'comprension']
        for campo in required:
            if campo not in datos:
                print(f"❌ Hodos: Falta el campo {campo}")
                return jsonify({'error': f'Falta el campo {campo}'}), 400
        
        conn = get_db_connection()
        
        # Verificamos alumno
        alumno = conn.execute('SELECT id FROM alumnos WHERE id = ?', (datos['alumno_id'],)).fetchone()
        if not alumno:
            return jsonify({'error': f'El alumno con ID {datos["alumno_id"]} no existe'}), 404
        
        # Verificamos sesión
        sesion = conn.execute('SELECT id FROM sesiones WHERE id = ?', (datos['sesion_id'],)).fetchone()
        if not sesion:
            return jsonify({'error': f'La sesión con ID {datos["sesion_id"]} no existe'}), 404
        
        cursor = conn.execute('''
            INSERT INTO progreso_alumnos 
            (alumno_id, sesion_id, participacion, comprension, notas, fecha_registro)
            VALUES (?, ?, ?, ?, ?, datetime('now'))
        ''', (
            datos['alumno_id'],
            datos['sesion_id'],
            datos['participacion'],
            datos['comprension'],
            datos.get('notas', '')
        ))
        
        conn.commit()
        nuevo_id = cursor.lastrowid
        print(f"✅ Hodos: Registro insertado con ID: {nuevo_id}")
        
        stats = conn.execute('''
            SELECT 
                COUNT(*) as total_sesiones,
                AVG(CASE WHEN participacion = 'alta' THEN 3 
                         WHEN participacion = 'media' THEN 2 
                         ELSE 1 END) as media_participacion,
                AVG(CASE WHEN comprension = 'alta' THEN 3 
                         WHEN comprension = 'media' THEN 2 
                         ELSE 1 END) as media_comprension,
                COUNT(DISTINCT s.contenido_curricular_id) as contenidos_trabajados
            FROM progreso_alumnos p
            JOIN sesiones s ON p.sesion_id = s.id
            WHERE p.alumno_id = ?
        ''', (datos['alumno_id'],)).fetchone()
        
        alumno_info = conn.execute('''
            SELECT nombre, apellidos, nombre_personaje 
            FROM alumnos 
            WHERE id = ?
        ''', (datos['alumno_id'],)).fetchone()
        
        return jsonify({
            'mensaje': '✅ Progreso registrado correctamente',
            'id': nuevo_id,
            'alumno': dict(alumno_info) if alumno_info else {},
            'estadisticas': dict(stats) if stats else {},
            'icono': '📊'
        })
        
    except Exception as e:
        print(f"❌ Error en Hodos registrar: {str(e)}")
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@app.route('/api/hodos/estadisticas/<int:alumno_id>', methods=['GET'])
def obtener_estadisticas(alumno_id):
    """Obtiene estadísticas detalladas de un alumno"""
    conn = None
    try:
        print(f"📊 Hodos: solicitando estadísticas para alumno {alumno_id}")
        
        conn = get_db_connection()
        
        alumno = conn.execute('SELECT nombre FROM alumnos WHERE id = ?', (alumno_id,)).fetchone()
        if not alumno:
            return jsonify({'error': f'Alumno con ID {alumno_id} no encontrado'}), 404
        
        completados = conn.execute('''
            SELECT 
                p.*, 
                s.nombre_sesion,
                s.planeta,
                c.descripcion as contenido_desc,
                c.codigo as contenido_codigo,
                c.bloque,
                c.planeta_asociado
            FROM progreso_alumnos p
            JOIN sesiones s ON p.sesion_id = s.id
            JOIN contenidos_bocm c ON s.contenido_curricular_id = c.id
            WHERE p.alumno_id = ?
            ORDER BY p.fecha_registro DESC
        ''', (alumno_id,)).fetchall()
        
        pendientes = conn.execute('''
            SELECT c.*
            FROM contenidos_bocm c
            WHERE c.id NOT IN (
                SELECT DISTINCT s.contenido_curricular_id
                FROM progreso_alumnos p
                JOIN sesiones s ON p.sesion_id = s.id
                WHERE p.alumno_id = ?
            )
            ORDER BY c.planeta_asociado, c.codigo
        ''', (alumno_id,)).fetchall()
        
        stats_planetas = conn.execute('''
            SELECT 
                c.planeta_asociado as planeta,
                COUNT(DISTINCT c.id) as total_contenidos,
                COUNT(DISTINCT CASE WHEN p.id IS NOT NULL THEN c.id END) as completados
            FROM contenidos_bocm c
            LEFT JOIN sesiones s ON s.contenido_curricular_id = c.id
            LEFT JOIN progreso_alumnos p ON p.sesion_id = s.id AND p.alumno_id = ?
            GROUP BY c.planeta_asociado
            ORDER BY c.planeta_asociado
        ''', (alumno_id,)).fetchall()
        
        return jsonify({
            'alumno_id': alumno_id,
            'alumno_nombre': alumno['nombre'],
            'completados': [dict(p) for p in completados],
            'pendientes': [dict(p) for p in pendientes],
            'total_completados': len(completados),
            'total_pendientes': len(pendientes),
            'estadisticas_planetas': [dict(p) for p in stats_planetas]
        })
        
    except Exception as e:
        print(f"❌ Error en Hodos estadísticas: {str(e)}")
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@app.route('/api/contenidos', methods=['GET'])
def listar_contenidos():
    conn = None
    try:
        conn = get_db_connection()
        contenidos = conn.execute('''
            SELECT * FROM contenidos_bocm 
            ORDER BY planeta_asociado, codigo
        ''').fetchall()
        print(f"📚 API: Enviados {len(contenidos)} contenidos")
        return jsonify([dict(c) for c in contenidos])
    except Exception as e:
        print(f"❌ Error listando contenidos: {str(e)}")
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@app.route('/api/contenidos/planeta/<planeta>', methods=['GET'])
def contenidos_por_planeta(planeta):
    conn = None
    try:
        conn = get_db_connection()
        contenidos = conn.execute('''
            SELECT * FROM contenidos_bocm 
            WHERE planeta_asociado = ? 
            ORDER BY codigo
        ''', (planeta,)).fetchall()
        return jsonify([dict(c) for c in contenidos])
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@app.route('/api/alumnos', methods=['GET'])
def listar_alumnos():
    conn = None
    try:
        conn = get_db_connection()
        alumnos = conn.execute('SELECT * FROM alumnos ORDER BY nombre').fetchall()
        print(f"👥 API: Enviados {len(alumnos)} alumnos")
        return jsonify([dict(a) for a in alumnos])
    except Exception as e:
        print(f"❌ Error listando alumnos: {str(e)}")
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@app.route('/api/sesiones', methods=['GET'])
def listar_sesiones():
    conn = None
    try:
        conn = get_db_connection()
        sesiones = conn.execute('''
            SELECT s.*, c.descripcion as contenido_desc, c.codigo as contenido_codigo
            FROM sesiones s
            LEFT JOIN contenidos_bocm c ON s.contenido_curricular_id = c.id
            ORDER BY s.fecha DESC
        ''').fetchall()
        print(f"🚀 API: Enviadas {len(sesiones)} sesiones")
        return jsonify([dict(s) for s in sesiones])
    except Exception as e:
        print(f"❌ Error listando sesiones: {str(e)}")
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@app.route('/api/progreso', methods=['GET'])
def ver_progreso():
    conn = None
    try:
        conn = get_db_connection()
        progresos = conn.execute('''
            SELECT p.*, a.nombre, a.apellidos, a.nombre_personaje, s.nombre_sesion, s.planeta
            FROM progreso_alumnos p
            JOIN alumnos a ON p.alumno_id = a.id
            JOIN sesiones s ON p.sesion_id = s.id
            ORDER BY p.fecha_registro DESC
        ''').fetchall()
        print(f"📊 API: Enviados {len(progresos)} registros de progreso")
        return jsonify([dict(p) for p in progresos])
    except Exception as e:
        print(f"❌ Error listando progreso: {str(e)}")
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@app.route('/api/progreso/alumno/<int:alumno_id>', methods=['GET'])
def progreso_por_alumno(alumno_id):
    conn = None
    try:
        conn = get_db_connection()
        progresos = conn.execute('''
            SELECT p.*, s.nombre_sesion, s.planeta, c.descripcion as contenido_desc,
                   c.codigo as contenido_codigo, c.bloque
            FROM progreso_alumnos p
            JOIN sesiones s ON p.sesion_id = s.id
            JOIN contenidos_bocm c ON s.contenido_curricular_id = c.id
            WHERE p.alumno_id = ?
            ORDER BY p.fecha_registro DESC
        ''', (alumno_id,)).fetchall()
        return jsonify([dict(p) for p in progresos])
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

@app.route('/api/test', methods=['GET'])
def test_conexion():
    return jsonify({'mensaje': 'API funcionando correctamente', 'status': 'ok'})

if __name__ == '__main__':
    print("="*70)
    print("🚀 API INTELIGENTE DE ASISTENTES EDUCATIVOS - TFM ROL")
    print("="*70)
    print("\n📡 ENDPOINTS DISPONIBLES:")
    print("   POST   /api/ergon/sugerir           - Sugerencias personalizadas")
    print("   GET    /api/sesiones/parabola       - Sesiones reales de Parabŏla")
    print("   GET    /api/sesiones/parabola/<id>  - Una sesión de Parabŏla")
    print("   POST   /api/sesiones/parabola/insertar - Insertar sesiones en BD")
    print("   POST   /api/hodos/registrar         - Registrar progreso")
    print("   GET    /api/hodos/estadisticas/<id> - Estadísticas por alumno")
    print("   GET    /api/contenidos              - Todos los contenidos")
    print("   GET    /api/contenidos/planeta/<p>  - Contenidos por planeta")
    print("   GET    /api/alumnos                 - Todos los alumnos")
    print("   GET    /api/sesiones                - Todas las sesiones")
    print("   GET    /api/progreso                - Todo el progreso")
    print("   GET    /api/progreso/alumno/<id>    - Progreso por alumno")
    print("   GET    /api/test                    - Test de conexión")
    print("\n🟢 Servidor corriendo en http://127.0.0.1:5000")
    print("="*70)
    app.run(debug=True, port=5000)