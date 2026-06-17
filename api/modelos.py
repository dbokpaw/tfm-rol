import sqlite3
import os
import json
from datetime import datetime

# Esta es la ruta donde se creará el archivo de la base de datos
DB_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'tfm_rol.db')

def crear_base_datos():
    """Crea todas las tablas de la base de datos si no existen"""
    
    print("🔄 Conectando a la base de datos...")
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    # 1. Tabla de usuarios (para el login de administrador)
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS usuarios (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre_usuario TEXT UNIQUE NOT NULL,
            contraseña_hash TEXT NOT NULL,
            rol TEXT DEFAULT 'admin'
        )
    ''')
    
    # 2. Tabla de contenidos del BOCM (para que Ergon pueda consultarlos)
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS contenidos_bocm (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            codigo TEXT UNIQUE NOT NULL,
            descripcion TEXT NOT NULL,
            bloque TEXT NOT NULL,
            competencias_asociadas TEXT,  -- Las vamos a guardar como JSON
            criterios_evaluacion TEXT,     -- Los vamos a guardar como JSON
            planeta_asociado TEXT           -- Para vincular con la campaña
        )
    ''')
    
    # 3. Tabla de sesiones de rol
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS sesiones (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre_sesion TEXT NOT NULL,
            fecha TEXT NOT NULL,
            planeta TEXT NOT NULL,
            contenido_curricular_id INTEGER,
            FOREIGN KEY (contenido_curricular_id) REFERENCES contenidos_bocm (id)
        )
    ''')
    
    # 4. Tabla de alumnos (con sus personajes)
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS alumnos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            apellidos TEXT NOT NULL,
            nombre_personaje TEXT NOT NULL,
            equipo TEXT DEFAULT 'Tripulación Lingua-1'
        )
    ''')
    
    # 5. Tabla de progreso (la más importante para Hodos, ojoo)
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS progreso_alumnos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            alumno_id INTEGER NOT NULL,
            sesion_id INTEGER NOT NULL,
            participacion TEXT,  -- 'baja', 'media', 'alta'
            comprension TEXT,    -- 'baja', 'media', 'alta'
            notas TEXT,
            fecha_registro TEXT DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (alumno_id) REFERENCES alumnos (id),
            FOREIGN KEY (sesion_id) REFERENCES sesiones (id)
        )
    ''')
    
    print("✅ Tablas creadas/verificadas")
    
    # INSERTAMOS DATOS DE EJEMPLO
    
    # Se verifica si ya hay datos insertando un alumno de prueba
    cursor.execute("SELECT COUNT(*) FROM alumnos")
    count_alumnos = cursor.fetchone()[0] #Con este método se capta la siguiente fila (caso) del conjunto de datos activo
    
    if count_alumnos == 0:
        print("📝 Insertando datos de ejemplo...")
        
        # 1. Insertamos usuarios (admin) Vamos a usar texto plano, no vaya a ser
        cursor.execute('''
            INSERT INTO usuarios (nombre_usuario, contraseña_hash, rol)
            VALUES (?, ?, ?)
        ''', ('admin', 'admin123', 'admin'))
        
        # 2. Insertamos los alumnos
        alumnos_ejemplo = [
            ('Sandra', 'Ramos', 'Red Han', 'Tripulación Lingua-1'),
            ('Lucas', 'González', 'Ikenty', 'Tripulación Lingua-1'),
            ('Berta', 'Martínez', 'Starling', 'Tripulación Lingua-1')
        ]
        
        for alumno in alumnos_ejemplo:
            cursor.execute('''
                INSERT INTO alumnos (nombre, apellidos, nombre_personaje, equipo)
                VALUES (?, ?, ?, ?)
            ''', alumno)
        
        print(f"   ✅ Insertados {len(alumnos_ejemplo)} alumnos")
        
    # Mostramos resumen final
    cursor.execute("SELECT COUNT(*) FROM alumnos")
    total_alumnos = cursor.fetchone()[0]
    cursor.execute("SELECT COUNT(*) FROM contenidos_bocm")
    total_contenidos = cursor.fetchone()[0]
    cursor.execute("SELECT COUNT(*) FROM sesiones")
    total_sesiones = cursor.fetchone()[0]
    cursor.execute("SELECT COUNT(*) FROM progreso_alumnos")
    total_progresos = cursor.fetchone()[0]
    
    print("\n📊 RESUMEN DE LA BASE DE DATOS")
    print(f"   - Alumnos: {total_alumnos}")
    print(f"   - Contenidos curriculares: {total_contenidos}")
    print(f"   - Sesiones: {total_sesiones}")
    print(f"   - Registros de progreso: {total_progresos}")
    
    conn.close()
    print(f"\n📍 Base de datos ubicada en: {DB_PATH}")

# Si ejecutamos este archivo directamente, crea la base de datos
if __name__ == "__main__":
    crear_base_datos()