const ERGON_SPRITES = {
    'normal': '/tfm_rol/asistentes/sprites/ergon-normal.png',
    'hablando': '/tfm_rol/asistentes/sprites/ergon-hablando.png',
    'pensando': '/tfm_rol/asistentes/sprites/ergon-pensando.png',
    'feliz': '/tfm_rol/asistentes/sprites/ergon-feliz.png'
};

class Ergon extends AsistenteUI {
    constructor() {
        super('Ergon', 'left', ERGON_SPRITES);
        
        // Propiedades de la clase
        this.planetas = ['Parabŏla', 'Logos', 'Narratio', 'Lyriká', 'Cinturón de asteroides'];
        this.alumnos = []; // Array para almacenar alumnos
        this.sugerenciaActual = null;
        this.alumnoContexto = null; // Para sugerencias personalizadas
        
        // Base de datos de misiones por planeta
        this.misiones = {
            'Parabŏla': [
                { 
                    id: 'sesion0',
                    titulo: '📝 Sesión 0: Preparación de la campaña - Creación de personajes', 
                    descripcion: '¡Bienvenidos, tripulación! Antes de despegar, debemos preparar nuestra identidad. Completaremos las fichas de personaje, definiremos afinidades con nuestros compañeros y leeremos el manual de rol. Los textos descriptivos serán nuestra herramienta principal para dar vida a nuestros tripulantes.',
                    contenido: 'B.2 - Géneros discursivos (texto descriptivo), B.3 - Procesos comunicativos (hablar, escuchar, leer, escribir)',
                    competencias_clave: ['CCL1', 'CCL2', 'CCL3', 'CCL5', 'CD2', 'CD3', 'CE1', 'CP2', 'CPSAA4', 'CPSAA5', 'STEM1'],
                    competencias_especificas: ['2', '3', '5'],
                    criterios_evaluacion: ['2.1', '2.2', '3.2', '5.1', '5.2'],
                    duracion: '55 minutos',
                    pasos: [
                        'Introducción y objetivos (5 min)',
                        'Formación de grupos (5-10 min)',
                        'Creación de personajes y tabla de afinidades con dados (20-25 min)',
                        'Lectura del manual de rol por turnos (15-20 min)',
                        'Cierre y recordatorio (2-5 min)'
                    ],
                    imagen: '/tfm_rol/asistentes/sprites/misiones/sesion0-creacion.jpg',
                    nivel: 'Introducción'
                },
                { 
                    id: 'sesion1',
                    titulo: '🚀 Sesión 1: Aterrizaje y primer acercamiento', 
                    descripcion: '¡Hemos llegado a Parabŏla! La nave se prepara para el aterrizaje. Los sensores detectan actividad en la superficie. Debemos explorar este nuevo mundo y hacer nuestro primer contacto con sus habitantes, los parabolḗ. ¿Qué nos deparará este planeta?',
                    contenido: 'B.2 - Géneros discursivos (texto narrativo y descriptivo), B.3.1 - Hablar y escuchar',
                    competencias_clave: ['CCL1', 'CCL2', 'CCL3', 'CCL5', 'CD2', 'CD3', 'CE1', 'CP2', 'CPSAA4', 'STEM1'],
                    competencias_especificas: ['2', '3'],
                    criterios_evaluacion: ['2.1', '2.2', '3.2'],
                    duracion: '55 minutos',
                    pasos: [
                        'Activación narrativa: aterrizaje (10-15 min)',
                        'Reunión de tripulación y recapitulación de personajes (10 min)',
                        'Exploración del mundo por iniciativa de alumnos (30 min)'
                    ],
                    imagen: '/tfm_rol/asistentes/sprites/misiones/sesion1-aterrizaje.jpg',
                    nivel: 'Exploración'
                },
                { 
                    id: 'sesion2',
                    titulo: '⚙️ Sesión 2: La forja de las palabras - Categorías gramaticales', 
                    descripcion: 'Los parabolḗ nos reciben con una petición especial: su Forja de Palabras ha dejado de funcionar. Necesitan nuestra ayuda para identificar y clasificar las palabras que dan poder a su sociedad. Los sustantivos y verbos son la clave. ¿Conseguiremos activar de nuevo la forja?',
                    contenido: 'B.2 - Texto narrativo y descriptivo, B.3.1 - Hablar y escuchar, D.1 - Identificación de categorías gramaticales (palabras variables e invariables), D.3 - Procedimientos de formación de palabras',
                    competencias_clave: ['CC1', 'CC2', 'CC3', 'CCL1', 'CCL2', 'CCL3', 'CCL5', 'CD2', 'CD3', 'CE1', 'CP2', 'CP3', 'CPSAA3', 'CPSAA4', 'CPSAA5', 'STEM1', 'STEM2'],
                    competencias_especificas: ['2', '3', '9', '10'],
                    criterios_evaluacion: ['2.1', '2.2', '3.2', '9.2', '9.3', '9.5', '10.2'],
                    duracion: '55 minutos',
                    pasos: [
                        'Introducción narrativa: presentación de los parabolḗ (5 min)',
                        'Formación de roles: elección del Forjador Principal (5 min)',
                        'Trabajo en grupo: La forja de nombres (sustantivos) (10 min)',
                        'Puesta en común y validación alienígena (5-7 min)',
                        'Segunda parte: Los verbos con poder (10-12 min)',
                        'Invasión y combate narrativo (8-10 min)',
                        'Cierre y reflexión (3-5 min)'
                    ],
                    imagen: '/tfm_rol/asistentes/sprites/misiones/sesion2-forja.jpg',
                    nivel: 'Aventura',
                    recurso_dados: true
                },
                { 
                    id: 'sesion3',
                    titulo: '🔥 Sesión 3: Palabras cálidas junto al fuego - Los adjetivos', 
                    descripcion: 'La noche cae sobre Parabŏla. Los parabolḗ nos invitan a reunirnos junto al fuego para compartir historias. Sin embargo, algo extraño ocurre: cuando intentan hablar nuestra lengua, cometen errores curiosos. Han olvidado cómo usar los adjetivos correctamente. ¿Podremos enseñarles el cálido poder de las palabras que describen?',
                    contenido: 'B.2 - Texto narrativo y descriptivo, B.3.1 - Hablar y escuchar, D.1 - Identificación de categorías gramaticales (adjetivos), D.3 - Formación de palabras',
                    competencias_clave: ['CC1', 'CC2', 'CC3', 'CCL1', 'CCL2', 'CCL3', 'CCL5', 'CD2', 'CD3', 'CE1', 'CP2', 'CP3', 'CPSAA3', 'CPSAA4', 'CPSAA5', 'STEM1', 'STEM2'],
                    competencias_especificas: ['2', '3', '9', '10'],
                    criterios_evaluacion: ['2.1', '2.2', '3.2', '9.2', '9.3', '9.5', '10.2'],
                    duracion: '55 minutos',
                    pasos: [
                        'Introducción narrativa: reunión junto al fuego (5 min)',
                        'Activación: Reflexión de expertos con preguntas clave (15 min)',
                        'Presentación de la "lengua alienígena" con errores (5 min)',
                        'Misión de corrección cooperativa (20 min)',
                        'Puesta en común y retroalimentación (7-8 min)',
                        'Cierre reflexivo (2-3 min)'
                    ],
                    imagen: '/tfm_rol/asistentes/sprites/misiones/sesion3-fuego.jpg',
                    nivel: 'Desafío',
                    recurso_fichas: true
                },
                { 
                    id: 'sesion4',
                    titulo: '👋 Sesión 4: Palabras de despedida - Cartel cultural', 
                    descripcion: 'Ha llegado el momento de partir. Los invasores amenazan de nuevo, pero tras el combate, los parabolḗ nos piden un último favor: que les enseñemos algo valioso de nuestro planeta Tierra. Diseñaremos un cartel cultural que muestre lo mejor de la humanidad. Determinantes, pronombres y adverbios serán nuestras herramientas para construir un mensaje inolvidable.',
                    contenido: 'A.1 - Observación de la diversidad lingüística, B.2 - Texto narrativo y descriptivo, B.3 - Hablar, escuchar, leer, escribir, D.1 - Identificación de categorías gramaticales (determinantes, pronombres, adverbios)',
                    competencias_clave: ['CC1', 'CC2', 'CC3', 'CCEC1', 'CCEC3', 'CCL1', 'CCL2', 'CCL3', 'CCL5', 'CD2', 'CD3', 'CE1', 'CP2', 'CP3', 'CPSAA3', 'CPSAA4', 'CPSAA5', 'STEM1', 'STEM2'],
                    competencias_especificas: ['1', '2', '3', '5', '9', '10'],
                    criterios_evaluacion: ['1.1', '2.1', '2.2', '3.2', '5.1', '5.2', '9.2', '9.3', '9.5', '10.2'],
                    duracion: '55 minutos',
                    pasos: [
                        'Introducción narrativa: ataque final y nueva misión (10 min)',
                        'Formación de grupos y explicación del cartel (5 min)',
                        'Diseño y elaboración del cartel cultural (25 min)',
                        'Presentación de los carteles (10-12 min)',
                        'Autoevaluación y coevaluación (5-8 min)',
                        'Cierre narrativo y emocional (2-3 min)'
                    ],
                    imagen: '/tfm_rol/asistentes/sprites/misiones/sesion4-despedida.jpg',
                    nivel: 'Desafío Final',
                    es_trabajo_manual: true
                }
            ],
            'Logos': [
                { titulo: '📡 Señal de socorro', descripcion: 'Una nave emite un mensaje cifrado. Debemos identificar los elementos de la comunicación.', contenido: 'B.1.1 - Elementos de la comunicación', competencias: ['CCL1', 'CCL2', 'CCL5', 'CP2'] },
                { titulo: '📻 Transmisión interestelar', descripcion: 'Interceptamos una transmisión. ¿Qué función del lenguaje predomina?', contenido: 'B.1.2 - Funciones del lenguaje', competencias: ['CCL1', 'CCL2', 'CCL5'] },
                { titulo: '💬 Conversación cósmica', descripcion: 'Los alienígenas quieren aprender a dialogar correctamente.', contenido: 'B.2.4 - El texto dialogado', competencias: ['CCL1', 'CCL5', 'CPSAA3', 'CC2'] }
            ],
            'Narratio': [
                { titulo: '📖 La biblioteca perdida', descripcion: 'Hemos encontrado textos antiguos. Hay que identificar el tipo de narrador.', contenido: 'B.2.2 - El texto narrativo', competencias: ['CCL1', 'CCL2', 'CCL4', 'CCEC1'] },
                { titulo: '🎭 Escape de la prisión estelar', descripcion: 'Para escapar, debemos crear un relato con personajes, tiempo y espacio.', contenido: 'C.2.1 - Lectura guiada de textos narrativos', competencias: ['CCL2', 'CCL4', 'CCEC2'] },
                { titulo: '🖼️ Galería de descripciones', descripcion: 'Los cuadros de la estación necesitan descripciones precisas.', contenido: 'B.2.3 - El texto descriptivo', competencias: ['CCL1', 'CCL2', 'CCL3'] }
            ],
            'Lyriká': [
                { titulo: '🎤 Recital poético estelar', descripcion: 'Preparamos un recital con romances que cuenten nuestras hazañas.', contenido: 'C.2.2 - Recursos literarios', competencias: ['CCL1', 'CCL4', 'CCEC1', 'CCEC2'] },
                { titulo: '📜 Pergaminos antiguos', descripcion: 'Descubrimos poemas con metáforas y símiles. Hay que identificarlos.', contenido: 'C.2.3 - Géneros literarios', competencias: ['CCL4', 'CCEC1', 'CCEC2', 'CCEC3'] },
                { titulo: '🌟 La estrella de la poesía', descripcion: 'Cada verso acerca nuestra nave a la estrella. Recitamos correctamente.', contenido: 'C.2.2 - Lenguaje literario', competencias: ['CCL1', 'CCL4', 'CCEC3'] }
            ],
            'Cinturón de asteroides': [
                { titulo: '☄️ Mensaje de emergencia', descripcion: 'Debemos enviar un mensaje claro. La ortografía es crucial.', contenido: 'B.4.1, B.4.2 - Reglas de acentuación', competencias: ['CCL2', 'STEM1'] },
                { titulo: '🛡️ Escudo ortográfico', descripcion: 'Para activar el escudo, hay que usar correctamente b/v y g/j.', contenido: 'B.4.3, B.4.4 - Uso de mayúsculas y puntuación', competencias: ['CCL2'] },
                { titulo: '🚀 Navegando asteroides', descripcion: 'Cada asteroide tiene una palabra mal escrita. Corrígela para pasar.', contenido: 'B.4.1, B.4.4 - Corrección lingüística', competencias: ['CCL2', 'STEM1'] }
            ]
        };
        
        // Cargamos alumnos al iniciar
        this.cargarAlumnos();
        
        console.log('✅ Ergon listo con misiones dinámicas');
        window.ergon = this;
    }
    
    // Los métodos principales
        
    onClick() {
        this.mostrarMenuPrincipal();
    }
    
    // Método para crear botones con eventos
    crearBoton(texto, onClick, color = '#4d82bc', textColor = 'white') {
        const btn = document.createElement('button');
        btn.textContent = texto;
        btn.style.cssText = `
            display: block;
            width: 100%;
            margin: 8px 0;
            padding: 12px;
            border: none;
            border-radius: 25px;
            cursor: pointer;
            font-size: 15px;
            font-weight: bold;
            background: ${color};
            color: ${textColor};
            transition: all 0.3s ease;
        `;
        
        btn.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            onClick();
        };
        
        return btn;
    }
    
    mostrarMenuPrincipal() {
        const contenedor = document.createElement('div');
        contenedor.style.cssText = 'text-align: center; padding: 10px;';
        
        const titulo = document.createElement('strong');
        titulo.style.cssText = 'color: #4d82bc; font-size: 18px; display: block; margin-bottom: 15px;';
        titulo.textContent = '🤖 ERGON - Guía curricular';
        contenedor.appendChild(titulo);
        
        contenedor.appendChild(this.crearBoton('🎲 Sugerir misión aleatoria', () => this.sugerirNuevaAventura('aleatoria')));
        contenedor.appendChild(this.crearBoton('🚀 Misión para toda la tripulación', () => this.sugerirAventuraGrupal()));
        contenedor.appendChild(this.crearBoton('🌍 Explorar por planeta', () => this.explorarPlaneta()));
        contenedor.appendChild(this.crearBoton('📊 Ver progreso alumnos', () => this.verProgresoAlumnos()));
        contenedor.appendChild(this.crearBoton('❌ Cerrar', () => this.callar(), '#f3c2ea', '#2c3e50'));
        
        this.bocadilloElement.className = 'bocadillo bocadillo-input';
        this.hablar(contenedor, 0);
    }
    
    // Métodos de sugerencias
    
    sugerirNuevaAventura(tipo = 'aleatoria') {
        this.pensando();
        
        setTimeout(() => {

            // Aseguramos que el bocadillo es visible
            if (this.bocadilloElement) {
                this.bocadilloElement.style.opacity = '1';
                this.bocadilloElement.style.pointerEvents = 'all';
                this.bocadilloElement.classList.add('bocadillo-input');
            }
            // Seleccionamos planeta aleatorio
            const planetasDisponibles = this.planetas;
            const planeta = planetasDisponibles[Math.floor(Math.random() * planetasDisponibles.length)];
            
            // Seleccionamos misión aleatoria de ese planeta
            const misionesPlaneta = this.misiones[planeta];
            const mision = misionesPlaneta[Math.floor(Math.random() * misionesPlaneta.length)];
            
            // Guardamos sugerencia actual
            this.sugerenciaActual = { planeta, ...mision };
            
            const contenedor = document.createElement('div');
            contenedor.style.cssText = 'text-align: left;';
            
            const titulo = document.createElement('strong');
            titulo.style.cssText = 'color: #4d82bc; display: block; margin-bottom: 15px; font-size: 18px;';
            titulo.textContent = mision.titulo;
            contenedor.appendChild(titulo);
            
            const planetaBadge = document.createElement('div');
            planetaBadge.style.cssText = 'background: #e3f2fd; padding: 5px 10px; border-radius: 15px; display: inline-block; margin-bottom: 10px; font-size: 13px;';
            planetaBadge.textContent = `🌍 ${planeta}`;
            contenedor.appendChild(planetaBadge);
            
            const texto = document.createElement('p');
            texto.style.margin = '15px 0';
            texto.textContent = mision.descripcion;
            contenedor.appendChild(texto);
            
            const card = document.createElement('div');
            card.style.cssText = 'background: #f8f9fa; padding: 15px; border-radius: 10px; margin: 15px 0; border-left: 4px solid #4d82bc;';
            card.innerHTML = `
                <small>
                    <strong>📚 Contenido:</strong> ${mision.contenido}<br>
                    <strong>🎯 Competencias:</strong> ${mision.competencias.join(' · ')}
                </small>
            `;
            contenedor.appendChild(card);
            
            const divBotones = document.createElement('div');
            divBotones.style.cssText = 'display: flex; gap: 10px; margin-top: 15px;';
            
            divBotones.appendChild(this.crearBoton('🎲 Otra misión', () => this.sugerirNuevaAventura('aleatoria'), '#84b6f4', '#2c3e50'));
            divBotones.appendChild(this.crearBoton('🔙 Menú', () => this.mostrarMenuPrincipal(), '#c4dafa', '#2c3e50'));
            
            contenedor.appendChild(divBotones);
            
            this.hablar(contenedor, 0);
            this.cambiarSprite('feliz');
        }, 1000);
    }
    
    sugerirAventuraGrupal() {
        this.pensando();
        
        setTimeout(() => {
            // Seleccionamos una misión que trabaje varias competencias
            const misionesGrupales = [
                {
                    titulo: '🚀 Operación: Salvar la nave Lingua-1',
                    descripcion: 'Toda la tripulación debe colaborar para reparar los sistemas. Cada uno tiene una tarea diferente según sus puntos fuertes.',
                    planeta: 'Todos los planetas',
                    contenido: 'Repaso general de contenidos trabajados',
                    competencias: ['CCL1', 'CCL2', 'CCL3', 'CCL4', 'CCL5', 'CPSAA3', 'CC1', 'CC3']
                },
                {
                    titulo: '📡 Mensaje interplanetario',
                    descripcion: 'Debemos enviar un mensaje a la Tierra. Entre todos redactamos, revisamos y corregimos.',
                    planeta: 'Logos + Cinturón',
                    contenido: 'B.1.1, B.4.1 - Comunicación y ortografía',
                    competencias: ['CCL1', 'CCL2', 'CCL5', 'STEM1', 'CPSAA5']
                },
                {
                    titulo: '🎭 Gran gala literaria',
                    descripcion: 'Preparamos una representación para las otras naves. Cada grupo prepara una escena.',
                    planeta: 'Narratio + Lyriká',
                    contenido: 'B.2.2, C.2.2 - Texto narrativo y recursos literarios',
                    competencias: ['CCL4', 'CCEC1', 'CCEC2', 'CCEC3', 'CPSAA3']
                },
                {
                    titulo: '🔍 El misterio de las palabras perdidas',
                    descripcion: 'Los parabolḗ han perdido el significado de algunas palabras importantes. La tripulación debe investigar, buscar definiciones, crear ejemplos y ayudar a restaurar el vocabulario perdido del planeta.',
                    planeta: 'Parabŏla',
                    contenido: 'D.4.1 - Relaciones semánticas: sinonimia, antonimia, polisemia',
                    competencias: ['CCL1', 'CCL2', 'STEM1', 'CPSAA4', 'CC2'],
                    duracion: '55 minutos',
                    tipo: 'investigación',
                    icono: '🔍'
                },
                {
                    titulo: '📖 El gran debate cósmico',
                    descripcion: 'Dos facciones alienígenas tienen opiniones opuestas sobre cómo usar el lenguaje. La tripulación se divide en dos equipos para debatir, usando argumentos bien estructurados y respetando los turnos de palabra.',
                    planeta: 'Logos',
                    contenido: 'B.2.4 - El texto dialogado. La conversación. El debate.',
                    competencias: ['CCL1', 'CCL5', 'CPSAA3', 'CC2', 'CC3'],
                    duracion: '60 minutos',
                    tipo: 'debate',
                    icono: '🗣️'
                },
                {
                    titulo: '🎨 Cápsula del tiempo lingüística',
                    descripcion: 'Creamos una cápsula del tiempo para futuras generaciones. Cada grupo prepara un contenido diferente: un poema, una noticia, una instrucción y una descripción de nuestra civilización.',
                    planeta: 'Todos los planetas',
                    contenido: 'B.2 - Tipos de texto (narrativo, descriptivo, dialogado, prescriptivo)',
                    competencias: ['CCL1', 'CCL2', 'CCL3', 'CCL4', 'CCEC1', 'CCEC3', 'CPSAA5'],
                    duracion: '70 minutos',
                    tipo: 'proyecto',
                    icono: '📦'
                },
                {
                    titulo: '🌍 Feria de lenguas del universo',
                    descripcion: 'Organizamos una feria donde cada grupo representa un planeta y explica las características lingüísticas de sus habitantes. Preparamos carteles, folletos y una breve presentación oral.',
                    planeta: 'Todos los planetas',
                    contenido: 'A.1 - Diversidad lingüística. B.3 - Procesos comunicativos',
                    competencias: ['CCL1', 'CCL5', 'CP2', 'CP3', 'CC1', 'CC2', 'CPSAA3'],
                    duracion: '65 minutos',
                    tipo: 'feria',
                    icono: '🌍'
                },
                {
                    titulo: '⚡ Torneo de palabras encadenadas',
                    descripcion: 'Competencia por equipos: deben formar cadenas de palabras con reglas gramaticales específicas (sustantivo → adjetivo → verbo...). Gana el equipo que más palabras encadene correctamente.',
                    planeta: 'Parabŏla + Cinturón',
                    contenido: 'D.1 - Identificación de categorías gramaticales. B.4 - Ortografía',
                    competencias: ['CCL1', 'CCL2', 'STEM1', 'CPSAA3', 'CC3'],
                    duracion: '40 minutos',
                    tipo: 'competencia',
                    icono: '⚡'
                },
                {
                    titulo: '🎬 Rodamos nuestro corto lingüístico',
                    descripcion: 'Escribimos el guion, asignamos personajes y grabamos un cortometraje de 2-3 minutos. Debe incluir narración, diálogos y al menos 5 recursos literarios diferentes.',
                    planeta: 'Narratio + Lyriká',
                    contenido: 'B.2.2 - Texto narrativo. C.2.2 - Recursos literarios',
                    competencias: ['CCL1', 'CCL2', 'CCL4', 'CCEC1', 'CCEC2', 'CCEC3', 'CD2', 'CD3'],
                    duracion: '80 minutos (puede dividirse en dos sesiones)',
                    tipo: 'audiovisual',
                    icono: '🎬'
                },
                {
                    titulo: '🧩 El rompecabezas de la gramática',
                    descripcion: 'Cada grupo recibe un "rompecabezas" con piezas sueltas (palabras, frases, reglas). Deben ensamblarlas correctamente para formar oraciones y explicar las reglas gramaticales aplicadas.',
                    planeta: 'Parabŏla',
                    contenido: 'D.2.1 - Oración simple: sujeto y predicado. D.3.1 - Lexemas y morfemas',
                    competencias: ['CCL1', 'CCL2', 'STEM1', 'STEM2', 'CPSAA4'],
                    duracion: '50 minutos',
                    tipo: 'lógica',
                    icono: '🧩'
                },
                {
                    titulo: '📰 Periódico de a bordo',
                    descripcion: 'Creamos un periódico con las noticias de la travesía espacial. Cada grupo se encarga de una sección: actualidad, entrevistas, opinión, pasatiempos lingüísticos y el editorial.',
                    planeta: 'Logos + Narratio',
                    contenido: 'B.2 - Géneros discursivos. B.3.2 - Leer y escribir',
                    competencias: ['CCL1', 'CCL2', 'CCL3', 'CCL5', 'CD2', 'CD3', 'CPSAA5'],
                    duracion: '60 minutos',
                    tipo: 'periodismo',
                    icono: '📰'
                },
                {
                    titulo: '🎲 Escape room: El laboratorio de las palabras',
                    descripcion: 'Los alumnos quedan atrapados en un laboratorio. Para escapar, deben resolver 5 pruebas lingüísticas (acentuación, categorías gramaticales, formación de palabras, sinónimos/antónimos, comprensión lectora).',
                    planeta: 'Parabŏla + Cinturón',
                    contenido: 'B.4 - Ortografía. D.1 - Categorías gramaticales. D.3 - Formación de palabras. D.4 - Relaciones semánticas',
                    competencias: ['CCL1', 'CCL2', 'STEM1', 'CPSAA3', 'CPSAA4', 'CC3'],
                    duracion: '60 minutos',
                    tipo: 'escape room',
                    icono: '🎲'
                },
                {
                    titulo: '🖋️ Club de lectura estelar',
                    descripcion: 'Leemos un fragmento de una obra literaria. Cada grupo analiza un aspecto diferente: personajes, narrador, recursos literarios, tema y mensaje. Luego compartimos las conclusiones.',
                    planeta: 'Narratio + Lyriká',
                    contenido: 'C.2.1 - Lectura guiada de textos narrativos. C.2.2 - Recursos literarios',
                    competencias: ['CCL1', 'CCL2', 'CCL4', 'CCEC1', 'CCEC2', 'CCEC3', 'CPSAA3'],
                    duracion: '55 minutos',
                    tipo: 'lectura',
                    icono: '🖋️'
                }
        ];
            
            const mision = misionesGrupales[Math.floor(Math.random() * misionesGrupales.length)];
            
            const contenedor = document.createElement('div');
            contenedor.style.cssText = 'text-align: left;';
            
            const titulo = document.createElement('strong');
            titulo.style.cssText = 'color: #4d82bc; display: block; margin-bottom: 15px; font-size: 18px;';
            titulo.textContent = mision.titulo;
            contenedor.appendChild(titulo);
            
            const texto = document.createElement('p');
            texto.style.margin = '15px 0';
            texto.textContent = mision.descripcion;
            contenedor.appendChild(texto);
            
            const card = document.createElement('div');
            card.style.cssText = 'background: #f8f9fa; padding: 15px; border-radius: 10px; margin: 15px 0;';
            card.innerHTML = `
                <small>
                    <strong>🌍 Planetas implicados:</strong> ${mision.planeta}<br>
                    <strong>📚 Contenido:</strong> ${mision.contenido}<br>
                    <strong>👥 Tipo:</strong> Trabajo en equipo
                </small>
            `;
            contenedor.appendChild(card);
            
            const divBotones = document.createElement('div');
            divBotones.style.cssText = 'display: flex; gap: 10px; margin-top: 15px;';
            divBotones.appendChild(this.crearBoton('🎲 Otra misión grupal', () => this.sugerirAventuraGrupal(), '#84b6f4', '#2c3e50'));
            divBotones.appendChild(this.crearBoton('🔙 Menú', () => this.mostrarMenuPrincipal(), '#c4dafa', '#2c3e50'));
            
            contenedor.appendChild(divBotones);
            
            this.hablar(contenedor, 0);
            this.cambiarSprite('feliz');
        }, 1000);
    }
    
    // Métodos de exploración
    
    explorarPlaneta() {
        const contenedor = document.createElement('div');
        contenedor.style.cssText = 'text-align: center;';
        
        const titulo = document.createElement('strong');
        titulo.style.cssText = 'color: #4d82bc; display: block; margin-bottom: 15px; font-size: 16px;';
        titulo.textContent = '🌍 Selecciona un planeta:';
        contenedor.appendChild(titulo);
        
        this.planetas.forEach(planeta => {
            contenedor.appendChild(this.crearBoton(planeta, () => this.mostrarContenidosPlaneta(planeta), '#84b6f4', '#2c3e50'));
        });
        
        contenedor.appendChild(this.crearBoton('🔙 Volver', () => this.mostrarMenuPrincipal(), '#c4dafa', '#2c3e50'));
        
        this.hablar(contenedor, 0);
    }
    
    mostrarContenidosPlaneta(planeta) {
        const contenedor = document.createElement('div');
        contenedor.style.cssText = 'max-height: 300px; overflow-y: auto;';
        
        const titulo = document.createElement('strong');
        titulo.style.cssText = 'color: #4d82bc; display: block; margin-bottom: 15px; font-size: 16px;';
        titulo.textContent = `📚 Misiones en ${planeta}:`;
        contenedor.appendChild(titulo);
        
        const misiones = this.misiones[planeta] || [{ titulo: 'No hay misiones', descripcion: '', contenido: '' }];
        
        misiones.forEach((mision, index) => {
            const card = document.createElement('div');
            card.style.cssText = 'background: #f8f9fa; padding: 12px; margin: 8px 0; border-radius: 10px; border-left: 4px solid #4d82bc; cursor: pointer; transition: all 0.3s ease;';
            card.onmouseover = () => { card.style.background = '#e3f2fd'; };
            card.onmouseout = () => { card.style.background = '#f8f9fa'; };
            card.onclick = (e) => {
                e.stopPropagation();
                this.mostrarDetalleMisionAvanzado(planeta, mision);
            };
            
            card.innerHTML = `
                <strong style="font-size: 14px;">${mision.titulo}</strong>
                <br>
                <small style="color: #666;">${mision.contenido.substring(0, 30)}...</small>
            `;
            contenedor.appendChild(card);
        });
        
        contenedor.appendChild(this.crearBoton('🔙 Volver a planetas', () => this.explorarPlaneta(), '#c4dafa', '#2c3e50'));
        
        this.hablar(contenedor, 0);
    }
    
    mostrarDetalleMision(planeta, mision) {
        const contenedor = document.createElement('div');
        contenedor.style.cssText = 'text-align: left;';
        
        const titulo = document.createElement('strong');
        titulo.style.cssText = 'color: #4d82bc; display: block; margin-bottom: 10px; font-size: 16px;';
        titulo.textContent = mision.titulo;
        contenedor.appendChild(titulo);
        
        const planetaBadge = document.createElement('div');
        planetaBadge.style.cssText = 'background: #e3f2fd; padding: 3px 8px; border-radius: 12px; display: inline-block; margin-bottom: 10px; font-size: 12px;';
        planetaBadge.textContent = `🌍 ${planeta}`;
        contenedor.appendChild(planetaBadge);
        
        const descripcion = document.createElement('p');
        descripcion.style.margin = '10px 0';
        descripcion.textContent = mision.descripcion;
        contenedor.appendChild(descripcion);
        
        const card = document.createElement('div');
        card.style.cssText = 'background: #f8f9fa; padding: 12px; border-radius: 8px; margin: 10px 0;';
        card.innerHTML = `
            <small>
                <strong>📚 Contenido:</strong> ${mision.contenido}<br>
                <strong>🎯 Competencias:</strong> ${mision.competencias.join(', ')}
            </small>
        `;
        contenedor.appendChild(card);
        
        contenedor.appendChild(this.crearBoton('🔙 Volver a misiones', () => this.mostrarContenidosPlaneta(planeta), '#c4dafa', '#2c3e50'));
        
        this.hablar(contenedor, 0);
    }
    
    // Más detalles de cada misión para Parabola
    mostrarDetalleMisionAvanzado(planeta, mision) {
        const contenedor = document.createElement('div');
        contenedor.style.cssText = 'text-align: left; max-height: 450px; overflow-y: auto;';
        
        // Título
        const titulo = document.createElement('strong');
        titulo.style.cssText = 'color: #4d82bc; display: block; margin-bottom: 10px; font-size: 18px;';
        titulo.textContent = mision.titulo;
        contenedor.appendChild(titulo);
        
        // Badge de planeta
        const planetaBadge = document.createElement('div');
        planetaBadge.style.cssText = 'background: #e3f2fd; padding: 3px 8px; border-radius: 12px; display: inline-block; margin-bottom: 10px; font-size: 12px;';
        planetaBadge.textContent = `🌍 ${planeta} | ⏱️ ${mision.duracion || '55 min'}`;
        contenedor.appendChild(planetaBadge);
        
        // Descripción
        const descripcion = document.createElement('p');
        descripcion.style.margin = '10px 0';
        descripcion.style.fontSize = '13px';
        descripcion.style.lineHeight = '1.5';
        descripcion.textContent = mision.descripcion;
        contenedor.appendChild(descripcion);
        
        // Pasos de la sesión
        if (mision.pasos) {
            const pasosTitulo = document.createElement('div');
            pasosTitulo.style.cssText = 'font-weight: bold; margin: 15px 0 8px 0; color: #4d82bc;';
            pasosTitulo.textContent = '📋 Pasos de la sesión:';
            contenedor.appendChild(pasosTitulo);
            
            const pasosLista = document.createElement('ul');
            pasosLista.style.cssText = 'margin: 0 0 10px 0; padding-left: 20px; font-size: 12px;';
            mision.pasos.forEach(paso => {
                const li = document.createElement('li');
                li.textContent = paso;
                li.style.margin = '5px 0';
                pasosLista.appendChild(li);
            });
            contenedor.appendChild(pasosLista);
        }
        
        // Tarjeta de contenidos
        const card = document.createElement('div');
        card.style.cssText = 'background: #f8f9fa; padding: 12px; border-radius: 8px; margin: 10px 0; font-size: 12px;';
        card.innerHTML = `
            <strong>📚 Contenido:</strong> ${mision.contenido}<br>
            <strong>🎯 Competencias específicas:</strong> ${mision.competencias_especificas?.join(', ') || 'Ver competencias clave'}<br>
            <strong>🔑 Competencias clave:</strong> ${mision.competencias_clave?.join(', ') || 'No especificadas'}<br>
            <strong>📝 Criterios de evaluación:</strong> ${mision.criterios_evaluacion?.join(', ') || 'No especificados'}
        `;
        contenedor.appendChild(card);
        
        // Iconos de recursos
        if (mision.recurso_dados) {
            const recursoBadge = document.createElement('div');
            recursoBadge.style.cssText = 'background: #ffe0b2; padding: 5px 10px; border-radius: 15px; display: inline-block; margin: 5px 5px 0 0; font-size: 11px;';
            recursoBadge.textContent = '🎲 Requiere dados';
            contenedor.appendChild(recursoBadge);
        }
        
        if (mision.recurso_fichas) {
            const recursoBadge = document.createElement('div');
            recursoBadge.style.cssText = 'background: #c8e6c9; padding: 5px 10px; border-radius: 15px; display: inline-block; margin: 5px 5px 0 0; font-size: 11px;';
            recursoBadge.textContent = '📋 Requiere fichas';
            contenedor.appendChild(recursoBadge);
        }
        
        if (mision.es_trabajo_manual) {
            const recursoBadge = document.createElement('div');
            recursoBadge.style.cssText = 'background: #e1bee7; padding: 5px 10px; border-radius: 15px; display: inline-block; margin: 5px 0 0 0; font-size: 11px;';
            recursoBadge.textContent = '🎨 Trabajo manual';
            contenedor.appendChild(recursoBadge);
        }
        
        // Botones
        const divBotones = document.createElement('div');
        divBotones.style.cssText = 'display: flex; gap: 10px; margin-top: 15px; flex-wrap: wrap;';
        
        const btnVolver = this.crearBoton('🔙 Volver a misiones', () => this.mostrarContenidosPlaneta(planeta), '#c4dafa', '#2c3e50');
        const btnSugerir = this.crearBoton('🎲 Sugerir otra misión', () => this.sugerirNuevaAventura('aleatoria'), '#84b6f4', '#2c3e50');
        
        divBotones.appendChild(btnVolver);
        divBotones.appendChild(btnSugerir);
        contenedor.appendChild(divBotones);
        
        this.hablar(contenedor, 0);
        this.cambiarSprite('feliz');
    }
    // Métodos de progreso
    
    verProgresoAlumnos() {
        const contenedor = document.createElement('div');
        contenedor.style.cssText = 'text-align: center; max-height: 400px; overflow-y: auto;';
        
        const titulo = document.createElement('strong');
        titulo.style.cssText = 'color: #4d82bc; display: block; margin-bottom: 15px;';
        titulo.textContent = '📊 Selecciona un tripulante:';
        contenedor.appendChild(titulo);
        
        const alumnosLista = this.alumnos.length > 0 ? this.alumnos : [
            { id: 1, nombre: 'Sandra', nombre_personaje: 'Red Han' },
            { id: 2, nombre: 'Lucas', nombre_personaje: 'Ikenty' },
            { id: 3, nombre: 'Berta', nombre_personaje: 'Starling' }
        ];
        
        alumnosLista.forEach(alumno => {
            contenedor.appendChild(this.crearBoton(
                `${alumno.nombre} (${alumno.nombre_personaje || 'Sin personaje'})`, 
                () => this.mostrarProgresoYRecomendaciones(alumno), 
                '#84b6f4',
                '#2c3e50'
            ));
        });
        
        contenedor.appendChild(this.crearBoton('🔙 Volver', () => this.mostrarMenuPrincipal(), '#c4dafa', '#2c3e50'));
        
        this.hablar(contenedor, 0);
    }
    
    mostrarProgresoAlumno(alumno) {
        const contenedor = document.createElement('div');
        contenedor.style.cssText = 'text-align: left;';
        
        const titulo = document.createElement('strong');
        titulo.style.cssText = 'color: #4d82bc; display: block; margin-bottom: 15px; font-size: 16px;';
        titulo.textContent = `📊 ${alumno.nombre} (${alumno.nombre_personaje || 'Sin personaje'})`;
        contenedor.appendChild(titulo);
        
        // Intentamos obtener datos reales de Hodos
        if (window.hodos && window.hodos.progreso) {
            const progresosAlumno = window.hodos.progreso.filter(p => p.alumno_id === alumno.id);
            
            if (progresosAlumno.length > 0) {
                const stats = this.calcularEstadisticas(progresosAlumno);
                
                const resumen = document.createElement('div');
                resumen.style.cssText = 'background: #f8f9fa; padding: 12px; border-radius: 8px; margin: 15px 0;';
                resumen.innerHTML = `
                    <p style="margin: 5px 0;"><strong>✅ Sesiones completadas:</strong> ${stats.total}</p>
                    <p style="margin: 5px 0;"><strong>📈 Participación media:</strong> ${stats.participacion}</p>
                    <p style="margin: 5px 0;"><strong>🎯 Comprensión media:</strong> ${stats.comprension}</p>
                    <p style="margin: 5px 0;"><strong>🏆 Puntos totales:</strong> ${stats.puntos}</p>
                `;
                contenedor.appendChild(resumen);
            } else {
                contenedor.appendChild(document.createElement('p')).textContent = 'No hay sesiones registradas aún.';
            }
        } else {
            /* Datos de ejemplo
            const stats = [
                { planeta: 'Parabŏla', misiones: 3, completado: 2 },
                { planeta: 'Logos', misiones: 3, completado: 3 },
                { planeta: 'Narratio', misiones: 3, completado: 1 },
                { planeta: 'Lyriká', misiones: 2, completado: 0 },
                { planeta: 'Cinturón', misiones: 3, completado: 2 }
            ];*/
            
            stats.forEach(s => {
                const barra = document.createElement('div');
                barra.style.cssText = 'margin: 10px 0;';
                barra.innerHTML = `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
                        <span style="font-size: 12px;">${s.planeta}</span>
                        <span style="font-size: 12px;">${s.completado}/${s.misiones}</span>
                    </div>
                    <div style="background: #e0e0e0; height: 8px; border-radius: 4px;">
                        <div style="background: #4d82bc; width: ${(s.completado/s.misiones)*100}%; height: 8px; border-radius: 4px;"></div>
                    </div>
                `;
                contenedor.appendChild(barra);
            });
            
            const totalMisiones = stats.reduce((acc, s) => acc + s.misiones, 0);
            const totalCompletadas = stats.reduce((acc, s) => acc + s.completado, 0);
            const progresoGlobal = Math.round((totalCompletadas/totalMisiones)*100);
            
            const resumen = document.createElement('div');
            resumen.style.cssText = 'background: #f8f9fa; padding: 12px; border-radius: 8px; margin: 15px 0;';
            resumen.innerHTML = `
                <p style="margin: 5px 0;"><strong>🎯 Progreso global:</strong> ${progresoGlobal}%</p>
                <p style="margin: 5px 0;"><strong>🏅 Rango:</strong> ${alumno.nivel || 'Cadete'}</p>
                <p style="margin: 5px 0;"><strong>📚 Próxima misión:</strong> ${progresoGlobal < 100 ? 'Completar misiones pendientes' : '🎉 ¡Todo completado!'}</p>
            `;
            contenedor.appendChild(resumen);
        }
        
        contenedor.appendChild(this.crearBoton('🔙 Volver a alumnos', () => this.verProgresoAlumnos(), '#c4dafa', '#2c3e50'));
        
        this.hablar(contenedor, 0);
    }
    
    calcularEstadisticas(progresos) {
        const total = progresos.length;
        let partSum = 0, compSum = 0;
        
        progresos.forEach(p => {
            partSum += p.participacion === 'alta' ? 3 : p.participacion === 'media' ? 2 : 1;
            compSum += p.comprension === 'alta' ? 3 : p.comprension === 'media' ? 2 : 1;
        });
        
        return {
            total,
            participacion: (partSum / total).toFixed(1) + '/3',
            comprension: (compSum / total).toFixed(1) + '/3',
            puntos: partSum + compSum
        };
    }
    
    // Métodos para integración con Hodos
    
    async cargarAlumnos() {
        try {
            const alumnos = await obtenerAPI('alumnos');
            if (alumnos.length > 0) {
                this.alumnos = alumnos;
                console.log('✅ Ergon: Alumnos cargados:', this.alumnos.length);
            }
        } catch (error) {
            console.error('❌ Error cargando alumnos en Ergon:', error);
        }
    }
    
    notificarNuevoRegistro(alumnoId) {
        console.log(`🔔 Ergon notificado: nuevo registro para alumno ${alumnoId}`);
        
        // Buscamos el nombre del alumno
        const alumno = this.alumnos?.find(a => a.id === alumnoId);
        const nombre = alumno ? alumno.nombre : 'desconocido';
        
        // Mostramos un mensaje sutil
        this.hablar(`📊 Hodos me ha notificado que hay nuevos datos de ${nombre}. ¿Quieres ver el progreso actualizado?`, 5000);
    }
    
    mostrarMenuSugerencias() {
        // Si hay un alumno en contexto, mostramos sugerencias personalizadas
        if (this.alumnoContexto) {
            this.hablar(`🎯 Generando sugerencias para ${this.alumnoContexto.nombre}...`, 2000);
            setTimeout(() => {
                this.sugerirNuevaAventura('aleatoria');
                this.alumnoContexto = null; // Limpiamos contexto
            }, 2000);
        } else {
            this.sugerirNuevaAventura('aleatoria');
        }
    }

    // Para mostrar progreso y recomendaciones

    async mostrarProgresoYRecomendaciones(alumno) {
        this.pensando();
        
        try {
            console.log(`📊 Mostrando progreso para: ${alumno.nombre} (ID: ${alumno.id})`);
            
            // Esto es para intentar primero con datos locales de Hodos pq son más rápidos
            let progresoData = null;
            let estadisticasData = null;
            
            if (window.hodos && window.hodos.progreso) {
                // Filtramos progreso local de Hodos
                const progresoLocal = window.hodos.progreso.filter(p => p.alumno_id === alumno.id);
                if (progresoLocal.length > 0) {
                    console.log(`✅ Usando datos locales de Hodos: ${progresoLocal.length} registros`);
                    progresoData = progresoLocal;
                }
            }
            
            // Si no hay datos locales, consultamos API
            if (!progresoData) {
                console.log('🔄 Consultando API para progreso...');
                const apiResponse = await obtenerAPI(`progreso/alumno/${alumno.id}`);
                if (apiResponse && Array.isArray(apiResponse) && apiResponse.length > 0) {
                    progresoData = apiResponse;
                    console.log(`✅ API devolvió ${progresoData.length} registros`);
                }
            }
            
            // Obtenemos estadísticas (pendientes) - siempre de API por ahora
            console.log('🔄 Consultando estadísticas a API...');
            estadisticasData = await obtenerAPI(`hodos/estadisticas/${alumno.id}`);
            console.log('📊 Estadísticas:', estadisticasData);
            
            const tieneProgreso = progresoData && progresoData.length > 0;
            
            const contenedor = document.createElement('div');
            contenedor.style.cssText = 'text-align: left; max-width: 350px; max-height: 400px; overflow-y: auto;';
            
            // Título con personaje
            const titulo = document.createElement('strong');
            titulo.style.cssText = 'color: #4d82bc; display: block; margin-bottom: 15px; font-size: 16px;';
            titulo.textContent = `📊 ${alumno.nombre} (${alumno.nombre_personaje || 'Tripulante'})`;
            contenedor.appendChild(titulo);
            
            if (tieneProgreso) {
                // Calculamos estadísticas
                const stats = this.calcularEstadisticasProgreso(progresoData);
                
                // Mostramos resumen de progreso
                const resumen = document.createElement('div');
                resumen.style.cssText = 'background: #e8f4f8; padding: 12px; border-radius: 10px; margin: 10px 0;';
                resumen.innerHTML = `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                        <span>✅ Sesiones:</span>
                        <strong>${stats.total}</strong>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                        <span>📈 Participación:</span>
                        <strong>${stats.participacion}</strong>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                        <span>🎯 Comprensión:</span>
                        <strong>${stats.comprension}</strong>
                    </div>
                    <div style="display: flex; justify-content: space-between;">
                        <span>🏆 Puntos:</span>
                        <strong>${stats.puntos} pts</strong>
                    </div>
                `;
                contenedor.appendChild(resumen);
            } else {
                // Sin progreso aún
                const sinProgreso = document.createElement('div');
                sinProgreso.style.cssText = 'background: #fff3cd; padding: 12px; border-radius: 10px; margin: 10px 0; color: #856404;';
                sinProgreso.innerHTML = `
                    <strong>📝 Sin sesiones registradas</strong><br>
                    <small>${alumno.nombre} aún no ha completado ninguna misión.</small>
                `;
                contenedor.appendChild(sinProgreso);
            }
            
            // Mostramos contenidos pendientes
            if (estadisticasData && !estadisticasData.error && estadisticasData.pendientes && estadisticasData.pendientes.length > 0) {
                const pendientes = estadisticasData.pendientes;
                const porPlaneta = {};
                pendientes.forEach(p => {
                    porPlaneta[p.planeta_asociado] = (porPlaneta[p.planeta_asociado] || 0) + 1;
                });
                
                const pendientesDiv = document.createElement('div');
                pendientesDiv.style.cssText = 'background: #f8f9fa; padding: 12px; border-radius: 10px; margin: 10px 0;';
                pendientesDiv.innerHTML = `
                    <strong>🎯 Próximas misiones:</strong><br>
                    ${Object.entries(porPlaneta).map(([planeta, num]) => 
                        `• ${planeta}: ${num} contenido${num > 1 ? 's' : ''} pendiente${num > 1 ? 's' : ''}`
                    ).join('<br>')}
                    <br><br>
                    <small>📚 Total: ${pendientes.length} contenidos por trabajar</small>
                `;
                contenedor.appendChild(pendientesDiv);
            } else if (estadisticasData && estadisticasData.total_pendientes === 0) {
                const completadoDiv = document.createElement('div');
                completadoDiv.style.cssText = 'background: #d4edda; padding: 12px; border-radius: 10px; margin: 10px 0; color: #155724;';
                completadoDiv.innerHTML = `
                    <strong>🎉 ¡Enhorabuena!</strong><br>
                    <small>${alumno.nombre} ha completado todos los contenidos.</small>
                `;
                contenedor.appendChild(completadoDiv);
            }
            
            // Botón para sugerir misión
            const btnSugerir = this.crearBoton('🎯 Sugerir siguiente misión', () => {
                this.alumnoContexto = alumno;
                this.sugerirNuevaAventura('aleatoria');
            }, '#4d82bc', 'white');
            contenedor.appendChild(btnSugerir);
            
            // Botón para registrar nueva sesión (llamar a Hodos)
            const btnRegistrar = this.crearBoton('📝 Registrar nueva sesión', () => {
                if (window.hodos) {
                    this.callar();
                    window.hodos.mostrarFormularioRegistro();
                }
            }, '#f3c2ea', '#2c3e50');
            contenedor.appendChild(btnRegistrar);
            
            // Botón de cerrar
            const btnCerrar = this.crearBoton('🔙 Cerrar', () => this.callar(), '#c4dafa', '#2c3e50');
            contenedor.appendChild(btnCerrar);
            
            this.hablar(contenedor, 0);
            this.cambiarSprite('feliz');
            
        } catch (error) {
            console.error('❌ Error mostrando progreso:', error);
            this.hablar(`Lo siento, no pude obtener el progreso de ${alumno.nombre}. Error: ${error.message}`, 5000);
        }
    }

    calcularEstadisticasProgreso(progresos) {
        const total = progresos.length;
        let partSum = 0, compSum = 0;
        
        progresos.forEach(p => {
            partSum += p.participacion === 'alta' ? 3 : p.participacion === 'media' ? 2 : 1;
            compSum += p.comprension === 'alta' ? 3 : p.comprension === 'media' ? 2 : 1;
        });
        
        return {
            total,
            participacion: total > 0 ? (partSum / total).toFixed(1) + '/3' : '0/3',
            comprension: total > 0 ? (compSum / total).toFixed(1) + '/3' : '0/3',
            puntos: partSum + compSum
        };
    }
    async sincronizarConHodos() {
        if (window.hodos) {
            console.log('🔄 Sincronizando Ergon con Hodos...');
            await window.hodos.actualizarDatosLocales();
            this.alumnos = window.hodos.alumnos;
            console.log(`✅ Ergon sincronizado: ${this.alumnos.length} alumnos`);
        }
    }
}

window.ergon = new Ergon();

// Aseguramos que el método notificarNuevoRegistro está disponible
if (window.ergon) {
    // Verificamos que el método existe
    console.log('🔍 Verificando métodos de Ergon:', {
        notificarNuevoRegistro: typeof window.ergon.notificarNuevoRegistro,
        mostrarMenuSugerencias: typeof window.ergon.mostrarMenuSugerencias
    });
}