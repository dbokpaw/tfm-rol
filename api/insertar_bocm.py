import sqlite3
import os
import json
from datetime import datetime

# Ruta a la base de datos
DB_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'tfm_rol.db')

def insertar_contenidos_bocm():
    """Inserta los contenidos del BOCM para 1º ESO en la base de datos"""
    
    print("🔄 Conectando a la base de datos...")
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    # Verificamos si ya hay contenidos para no duplicar
    cursor.execute("SELECT COUNT(*) FROM contenidos_bocm")
    count = cursor.fetchone()[0]
    
    if count > 0:
        print("⚠️  La tabla contenidos_bocm ya tiene datos. ¿Quieres continuar? (se borrarán los existentes)")
        respuesta = input("Escribe 'si' para continuar: ")
        if respuesta.lower() == 'si':
            cursor.execute("DELETE FROM contenidos_bocm")
            print("🗑️  Datos existentes eliminados.")
        else:
            print("❌ Operación cancelada.")
            conn.close()
            return
    
    print("📝 Insertando contenidos del BOCM para 1º ESO...")
    
    # BLOQUE A: LAS LENGUAS Y SUS HABLANTES
    contenidos = [
        # BLOQUE A - Sin planeta específico (transversal)
        ('A.1.1', 
         'Observación de la propia biografía lingüística y de la diversidad lingüística del centro. Identificación de las diferentes lenguas habladas en el centro escolar.',
         'A',
         json.dumps(['CCL1', 'CCL5', 'CP2', 'CP3', 'CC1', 'CC2']),
         json.dumps(['1.1', '1.2']),
         'General'),
        
        ('A.1.2',
         'Reconocimiento de las lenguas de España: origen, distribución geográfica y nociones básicas.',
         'A',
         json.dumps(['CCL1', 'CCL5', 'CP2', 'CP3', 'CC1', 'CCEC1']),
         json.dumps(['1.1']),
         'General'),
        
        ('A.1.3',
         'Estrategias de identificación de prejuicios y estereotipos lingüísticos y exploración de formas de evitarlos.',
         'A',
         json.dumps(['CCL5', 'CP3', 'CPSAA3', 'CC1', 'CC2', 'CC3']),
         json.dumps(['1.2']),
         'General'),
        
        # BLOQUE B: COMUNICACIÓN
        # Planeta Logos - La comunicación
        ('B.1.1',
         'Identificación de los componentes del hecho comunicativo: emisor, receptor, mensaje, canal, código, situación.',
         'B',
         json.dumps(['CCL1', 'CCL2', 'CCL5', 'CP2']),
         json.dumps(['2.1', '2.2']),
         'Logos'),
        
        ('B.1.2',
         'Introducción a las funciones del lenguaje: representativa, expresiva y apelativa.',
         'B',
         json.dumps(['CCL1', 'CCL2', 'CCL5']),
         json.dumps(['2.1', '3.1']),
         'Logos'),
        
        # Planeta Parabŏla - Categorías gramaticales y tipos de texto
        ('B.2.1',
         'Análisis de las clases de textos según su intencionalidad. Secuencias textuales básicas: narrativas, descriptivas, dialogadas y prescriptivas.',
         'B',
         json.dumps(['CCL1', 'CCL2', 'CCL3', 'CCL5']),
         json.dumps(['4.1', '5.1', '5.2']),
         'Parabŏla'),
        
        ('B.2.2',
         'El texto narrativo y subgéneros. Formas de la narración. Tipos de narradores.',
         'B',
         json.dumps(['CCL1', 'CCL2', 'CCL4', 'CCEC1', 'CCEC2']),
         json.dumps(['4.1', '5.2']),
         'Narratio'),
        
        ('B.2.3',
         'El texto descriptivo. La lengua en la descripción. Tipos de descripción.',
         'B',
         json.dumps(['CCL1', 'CCL2', 'CCL3']),
         json.dumps(['4.1', '5.2']),
         'Narratio'),
        
        ('B.2.4',
         'El texto dialogado. Textos dialogados orales y escritos. La conversación. El debate.',
         'B',
         json.dumps(['CCL1', 'CCL5', 'CPSAA3', 'CC2', 'CC3']),
         json.dumps(['3.2', '5.2', '10.2']),
         'Logos'),
        
        # Cinturón de Asteroides - Ortografía
        ('B.4.1',
         'Aplicación guiada de la corrección lingüística y revisión ortográfica y gramatical de los textos. La división en sílabas.',
         'B',
         json.dumps(['CCL2', 'STEM1']),
         json.dumps(['5.1', '5.2', '9.1']),
         'Cinturón de Asteroides'),
        
        ('B.4.2',
         'Las reglas de acentuación. La tilde diacrítica.',
         'B',
         json.dumps(['CCL2', 'STEM1']),
         json.dumps(['5.2', '9.1']),
         'Cinturón de Asteroides'),
        
        ('B.4.3',
         'El uso de mayúsculas y minúsculas.',
         'B',
         json.dumps(['CCL2']),
         json.dumps(['5.2']),
         'Cinturón de Asteroides'),
        
        ('B.4.4',
         'Explicación y uso de los signos básicos de puntuación: el punto, la coma, los signos de interrogación y exclamación.',
         'B',
         json.dumps(['CCL2', 'STEM1']),
         json.dumps(['5.2', '9.1']),
         'Cinturón de Asteroides'),
        
        
        # BLOQUE C: EDUCACIÓN LITERARIA
        # Satélite Lyriká - Poesía
        ('C.1.1',
         'Implicación en la lectura libre. Participación en actos culturales vinculados con el circuito literario.',
         'C',
         json.dumps(['CCL1', 'CCL4', 'CPSAA1', 'CCEC1', 'CCEC2']),
         json.dumps(['7.1', '7.2', '7.3']),
         'Lyriká'),
        
        ('C.2.1',
         'Lectura guiada de obras completas y fragmentos relevantes. Características del texto literario y los recursos literarios.',
         'C',
         json.dumps(['CCL1', 'CCL2', 'CCL4', 'CCEC1', 'CCEC2', 'CCEC3', 'CCEC4']),
         json.dumps(['8.1', '8.2', '8.3']),
         'Lyriká'),
        
        ('C.2.2',
         'Aproximación al lenguaje literario y los recursos literarios. Lectura y recitado de textos poéticos.',
         'C',
         json.dumps(['CCL1', 'CCL4', 'CCEC1', 'CCEC2', 'CCEC3', 'CCEC4']),
         json.dumps(['8.1', '8.3']),
         'Lyriká'),
        
        ('C.2.3',
         'Aproximación a los géneros literarios. Introducción al análisis de los rasgos formales del género lírico.',
         'C',
         json.dumps(['CCL4', 'CCEC1', 'CCEC2', 'CCEC3']),
         json.dumps(['8.1', '8.2']),
         'Lyriká'),
        
        # BLOQUE D: REFLEXIÓN SOBRE LA LENGUA
        # Planeta Parabŏla - Categorías gramaticales
        ('D.1.1',
         'Identificación, distinción y caracterización de las categorías gramaticales. Las palabras variables: el nombre, funciones del nombre.',
         'D',
         json.dumps(['CCL1', 'CCL2', 'STEM1', 'STEM2']),
         json.dumps(['9.2', '9.5']),
         'Parabŏla'),
        
        ('D.1.2',
         'El adjetivo. Significado y posición del adjetivo. Funciones del adjetivo.',
         'D',
         json.dumps(['CCL1', 'CCL2', 'STEM1']),
         json.dumps(['9.2', '9.5']),
         'Parabŏla'),
        
        ('D.1.3',
         'Determinantes: identificación y caracterización de los distintos tipos de determinantes. Pronombres personales.',
         'D',
         json.dumps(['CCL1', 'CCL2', 'STEM1']),
         json.dumps(['9.2', '9.4']),
         'Parabŏla'),
        
        ('D.1.4',
         'El verbo. La conjugación verbal. Verbos auxiliares y su conjugación.',
         'D',
         json.dumps(['CCL1', 'CCL2', 'STEM1']),
         json.dumps(['9.2', '9.4']),
         'Parabŏla'),
        
        ('D.1.5',
         'Las palabras invariables: el adverbio, la preposición, la conjunción, la interjección.',
         'D',
         json.dumps(['CCL1', 'CCL2', 'STEM1']),
         json.dumps(['9.2', '9.4']),
         'Parabŏla'),
        
        ('D.2.1',
         'Caracterización, identificación y reconocimiento de la oración simple. Constituyentes de la oración simple: sujeto y predicado.',
         'D',
         json.dumps(['CCL1', 'CCL2', 'STEM1', 'STEM2']),
         json.dumps(['9.4', '9.7']),
         'Parabŏla'),
        
        ('D.3.1',
         'Procedimientos de adquisición y formación de palabras. Lexemas y morfemas flexivos y derivativos.',
         'D',
         json.dumps(['CCL1', 'CCL2', 'STEM1', 'STEM2']),
         json.dumps(['9.6']),
         'Parabŏla'),
        
        ('D.4.1',
         'Reflexión sobre las relaciones semánticas entre palabras: sinonimia y antonimia, monosemia y polisemia.',
         'D',
         json.dumps(['CCL1', 'CCL2', 'STEM1']),
         json.dumps(['9.3', '9.5']),
         'Parabŏla'),
    ]
    
    # Insertamos todos los contenidos
    for contenido in contenidos:
        try:
            cursor.execute('''
                INSERT INTO contenidos_bocm 
                (codigo, descripcion, bloque, competencias_asociadas, criterios_evaluacion, planeta_asociado)
                VALUES (?, ?, ?, ?, ?, ?)
            ''', contenido)
            print(f"   ✅ Insertado: {contenido[0]} - {contenido[1][:50]}...")
        except Exception as e:
            print(f"   ❌ Error insertando {contenido[0]}: {e}")
    
    # Guardamos los cambios
    conn.commit()
    
    # Mostramos el resumen por bloques
    cursor.execute("SELECT bloque, COUNT(*) FROM contenidos_bocm GROUP BY bloque")
    resumen = cursor.fetchall()
    
    print("\n📊 RESUMEN POR BLOQUES")
    for bloque, total in resumen:
        print(f"   - Bloque {bloque}: {total} contenidos")
    
    cursor.execute("SELECT planeta_asociado, COUNT(*) FROM contenidos_bocm GROUP BY planeta_asociado")
    resumen_planetas = cursor.fetchall()
    
    print("\n🌍 RESUMEN POR PLANETAS")
    for planeta, total in resumen_planetas:
        print(f"   - {planeta}: {total} contenidos")
    
    cursor.execute("SELECT COUNT(*) FROM contenidos_bocm")
    total_general = cursor.fetchone()[0]
    print(f"\n📚 TOTAL GENERAL: {total_general} contenidos curriculares")
    
    conn.close()
    print(f"\n📍 Base de datos actualizada en: {DB_PATH}")

def ver_contenidos_por_planeta(planeta):
    """Función de ayuda para ver los contenidos de un planeta específico"""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    cursor.execute('''
        SELECT codigo, descripcion, bloque FROM contenidos_bocm 
        WHERE planeta_asociado = ? 
        ORDER BY codigo
    ''', (planeta,))
    
    resultados = cursor.fetchall()
    conn.close()
    
    print(f"\n📖 Contenidos para {planeta}:")
    for codigo, descripcion, bloque in resultados:
        print(f"   {codigo} [{bloque}]: {descripcion[:80]}...")
    
    return resultados

if __name__ == "__main__":
    print("="*60)
    print("📚 INSERCIÓN DE CONTENIDOS DEL BOCM - 1º ESO")
    print("="*60)
    
    insertar_contenidos_bocm()
    
    print("\n" + "="*60)
    print("¿Quieres ver los contenidos de algún planeta?")
    print("Opciones: General, Logos, Parabŏla, Narratio, Lyriká, Cinturón de Asteroides")
    planeta = input("Escribe el nombre del planeta (o 'no' para salir): ")
    
    if planeta.lower() != 'no':
        ver_contenidos_por_planeta(planeta)