const HODOS_SPRITES = {
    'normal': '/tfm_rol/asistentes/sprites/hodos-normal.png',
    'hablando': '/tfm_rol/asistentes/sprites/hodos-hablando.png',
    'registrando': '/tfm_rol/asistentes/sprites/hodos-pensando.png',
    'feliz': '/tfm_rol/asistentes/sprites/hodos-feliz.png'
};

class Hodos extends AsistenteUI {
    constructor() {
        super('Hodos', 'right', HODOS_SPRITES);
        this.alumnos = [];
        this.sesiones = [];
        this.progreso = [];
        this.cargarDatos();
        window.hodos = this;
    }
    
    async cargarDatos() {
        //Aseguramos que las sesiones de Parabola existen en la base de datos
        try {
            const respuesta = await llamarAPI('sesiones/parabola/insertar', {});
            console.log('📥 Sesiones Parabŏla:', respuesta);
        } catch (error) {
            console.warn('No se pudieron insertar sesiones automáticamente:', error);
        }
        // Cargar alumnos
        const alumnos = await obtenerAPI('alumnos');
        if (alumnos.length > 0) {
            this.alumnos = alumnos;
        } else {
            this.alumnos = [
                { id: 1, nombre: 'Sandra', apellidos: 'Ramos', nombre_personaje: 'Red Han' },
                { id: 2, nombre: 'Lucas', apellidos: 'González', nombre_personaje: 'Ikenty' },
                { id: 3, nombre: 'Berta', apellidos: 'Martínez', nombre_personaje: 'Starling' }
            ];
        }
        
        // Sesiones de Parabola
        const sesionesParabola = [
            { id: 101, nombre_sesion: '📝 Sesión 0: Preparación - Creación de personajes', planeta: 'Parabŏla' },
            { id: 102, nombre_sesion: '🚀 Sesión 1: Aterrizaje y primer acercamiento', planeta: 'Parabŏla' },
            { id: 103, nombre_sesion: '⚙️ Sesión 2: La forja de las palabras', planeta: 'Parabŏla' },
            { id: 104, nombre_sesion: '🔥 Sesión 3: Palabras cálidas junto al fuego', planeta: 'Parabŏla' },
            { id: 105, nombre_sesion: '👋 Sesión 4: Palabras de despedida', planeta: 'Parabŏla' }
        ];
        
        // Cargamos sesiones de la BD
        const sesionesBD = await obtenerAPI('sesiones');
        
        // primero las de Parabŏla, luego las de la BD
        if (sesionesBD.length > 0) {
            // Filtramos para no duplicar si ya existen en la BD
            const idsParabola = sesionesParabola.map(s => s.id);
            const sesionesBDsinDuplicar = sesionesBD.filter(s => !idsParabola.includes(s.id));
            this.sesiones = [...sesionesParabola, ...sesionesBDsinDuplicar];
            console.log(`✅ Hodos: ${sesionesParabola.length} sesiones Parabŏla + ${sesionesBDsinDuplicar.length} sesiones BD`);
        } else {
            this.sesiones = sesionesParabola;
            console.log(`✅ Hodos: Usando ${sesionesParabola.length} sesiones de Parabŏla`);
        }
        
        // Cargamos progreso
        const progreso = await obtenerAPI('progreso');
        if (progreso.length > 0) {
            this.progreso = progreso;
        }
        
        console.log('✅ Hodos datos cargados');
    }
    
    onClick() {
        this.mostrarMenuPrincipal();
    }
    
    crearBoton(texto, onClick, color = '#f3c2ea', textColor = '#2c3e50') {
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
    
    // Método para prevenir que los clics en selects afecten al bocadillo
    prevenirCierre(e) {
        e.stopPropagation();
    }
    
    mostrarMenuPrincipal() {
        const contenedor = document.createElement('div');
        contenedor.style.cssText = 'text-align: center; padding: 10px;';
        
        const titulo = document.createElement('strong');
        titulo.style.cssText = 'color: #f3c2ea; font-size: 18px; display: block; margin-bottom: 15px;';
        titulo.textContent = '📊 HODOS - Registro de Progreso';
        contenedor.appendChild(titulo);
        
        contenedor.appendChild(this.crearBoton('📝 Registrar nueva sesión', () => this.mostrarFormularioRegistro()));
        contenedor.appendChild(this.crearBoton('🏆 Ver ranking', () => this.mostrarRanking()));
        contenedor.appendChild(this.crearBoton('📈 Estadísticas globales', () => this.mostrarEstadisticas()));
        contenedor.appendChild(this.crearBoton('❌ Cerrar', () => this.callar(), '#c4dafa'));
        
        this.bocadilloElement.className = 'bocadillo bocadillo-input';
        this.hablar(contenedor, 3000);
    }
    
    mostrarFormularioRegistro() {
        const contenedor = document.createElement('div');
        contenedor.style.cssText = 'padding: 5px; max-height: 450px; overflow-y: auto;';
        
        const titulo = document.createElement('strong');
        titulo.style.cssText = 'color: #f3c2ea; display: block; margin-bottom: 15px; font-size: 16px;';
        titulo.textContent = '📝 Registrar progreso';
        contenedor.appendChild(titulo);
        
        // Función para crear selects con prevención de cierre
        const crearSelect = (name, options, defaultValue = '') => {
            const select = document.createElement('select');
            select.name = name;
            select.style.cssText = `
                width: 100%;
                padding: 12px;
                margin: 8px 0;
                border: 2px solid #f3c2ea;
                border-radius: 15px;
                background: white;
                font-size: 14px;
                cursor: pointer;
            `;
            
            select.addEventListener('mousedown', (e) => e.stopPropagation());
            select.addEventListener('click', (e) => e.stopPropagation());
            select.addEventListener('change', (e) => e.stopPropagation());
            
            select.innerHTML = options;
            return select;
        };
        
        // Select de alumnos
        const opcionesAlumnos = '<option value="">📋 Selecciona un alumno...</option>' + 
            this.alumnos.map(a => `<option value="${a.id}">👤 ${a.nombre} ${a.apellidos} (${a.nombre_personaje})</option>`).join('');
        const selectAlumno = crearSelect('alumno_id', opcionesAlumnos);
        
        // Select de sesiones (AHORA CON LAS DE PARABŎLA INCLUIDAS)
        const opcionesSesiones = '<option value="">🚀 Selecciona una sesión...</option>' + 
            this.sesiones.map(s => `<option value="${s.id}">🌍 ${s.nombre_sesion}</option>`).join('');
        const selectSesion = crearSelect('sesion_id', opcionesSesiones);
        
        // Select de participación
        const opcionesPart = `
            <option value="alta">🌟 Alta - Participó activamente</option>
            <option value="media">⭐ Media - Participó con ayuda</option>
            <option value="baja">📉 Baja - Poco participativa</option>
        `;
        const selectPart = crearSelect('participacion', opcionesPart);
        
        // Select de comprensión
        const opcionesComp = `
            <option value="alta">🎯 Alta - Comprendió perfectamente</option>
            <option value="media">📚 Media - Comprendió con ayuda</option>
            <option value="baja">🔍 Baja - Necesita refuerzo</option>
        `;
        const selectComp = crearSelect('comprension', opcionesComp);
        
        // Notas (textarea)
        const textarea = document.createElement('textarea');
        textarea.rows = 3;
        textarea.placeholder = '📝 Observaciones (opcional)...';
        textarea.style.cssText = `
            width: 100%;
            padding: 12px;
            margin: 8px 0;
            border: 2px solid #f3c2ea;
            border-radius: 15px;
            font-family: inherit;
            font-size: 14px;
            resize: vertical;
        `;
        textarea.addEventListener('mousedown', (e) => e.stopPropagation());
        textarea.addEventListener('click', (e) => e.stopPropagation());
        
        contenedor.appendChild(selectAlumno);
        contenedor.appendChild(selectSesion);
        contenedor.appendChild(selectPart);
        contenedor.appendChild(selectComp);
        contenedor.appendChild(textarea);
        
        // Botones
        const divBotones = document.createElement('div');
        divBotones.style.cssText = 'display: flex; gap: 10px; margin-top: 15px;';
        
        const btnGuardar = this.crearBoton('💾 Guardar registro', async () => {
            if (!selectAlumno.value || !selectSesion.value || !selectPart.value || !selectComp.value) {
                alert('❌ Por favor, completa todos los campos obligatorios');
                return;
            }
            
            const registro = {
                alumno_id: parseInt(selectAlumno.value),
                sesion_id: parseInt(selectSesion.value),
                participacion: selectPart.value,
                comprension: selectComp.value,
                notas: textarea.value
            };
            
            console.log('📤 Enviando registro a API:', registro);
            
            const resultado = await this.guardarRegistro(registro);
            
            if (resultado && resultado.success) {
                // Mostramos mensaje de éxito y cerrar
                this.hablar('✅ ¡Progreso guardado correctamente!', 2000);
                setTimeout(() => this.callar(), 2000);
                
                // Notificar a Ergon
                if (window.ergon) {
                    window.ergon.notificarNuevoRegistro(registro.alumno_id);
                }
            } else {
                alert('❌ Error al guardar el registro: ' + (resultado?.error || 'Error desconocido'));
            }
        }, '#f3c2ea', '#2c3e50');
        
        btnGuardar.style.flex = '2';
        
        const btnCancelar = this.crearBoton('🔙 Cancelar', () => {
            this.callar();
        }, '#c4dafa', '#2c3e50');
        btnCancelar.style.flex = '1';
        
        divBotones.appendChild(btnGuardar);
        divBotones.appendChild(btnCancelar);
        contenedor.appendChild(divBotones);
        
        // Usamos el método hablar que NO se cierra automáticamente (por el mismo problema del que hablaba para versión 1)
        this.bocadilloElement.innerHTML = '';
        this.bocadilloElement.appendChild(contenedor);
        this.bocadilloElement.style.opacity = '1';
        this.bocadilloElement.style.pointerEvents = 'all';
        this.bocadilloElement.classList.add('bocadillo-input');
        
        // Limpiamos cualquier timeout pendiente
        if (this._tiempoOut) {
            clearTimeout(this._tiempoOut);
            this._tiempoOut = null;
        }
    }
    
    mostrarRanking() {
        const contenedor = document.createElement('div');
        contenedor.style.cssText = 'text-align: center; padding: 5px; max-height: 400px; overflow-y: auto;';
        
        const titulo = document.createElement('strong');
        titulo.style.cssText = 'color: #f3c2ea; display: block; margin-bottom: 15px; font-size: 16px;';
        titulo.textContent = '🏆 RANKING DE TRIPULANTES';
        contenedor.appendChild(titulo);
        
        // Usamos datos reales del progreso en caso de que existan
        if (this.progreso && this.progreso.length > 0) {
            const rankings = this.alumnos.map(alumno => {
                const progresos = this.progreso.filter(p => p.alumno_id === alumno.id);
                const puntos = progresos.reduce((acc, p) => {
                    let puntosSesion = 0;
                    puntosSesion += p.participacion === 'alta' ? 3 : p.participacion === 'media' ? 2 : 1;
                    puntosSesion += p.comprension === 'alta' ? 3 : p.comprension === 'media' ? 2 : 1;
                    return acc + puntosSesion;
                }, 0);
                
                return {
                    nombre: alumno.nombre,
                    personaje: alumno.nombre_personaje,
                    sesiones: progresos.length,
                    puntos: puntos,
                    nivel: this.calcularNivel(puntos)
                };
            }).sort((a, b) => b.puntos - a.puntos);
            
            rankings.forEach((r, i) => {
                const card = document.createElement('div');
                card.style.cssText = `
                    background: #f8f9fa;
                    padding: 15px;
                    margin: 10px 0;
                    border-radius: 15px;
                    border-left: 4px solid ${i === 0 ? '#FFD700' : i === 1 ? '#C0C0C0' : '#CD7F32'};
                    text-align: left;
                `;
                
                card.innerHTML = `
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="font-size: 20px;">${i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'}</span>
                        <span style="background: ${i === 0 ? '#FFD700' : i === 1 ? '#C0C0C0' : '#CD7F32'}; padding: 3px 10px; border-radius: 12px; font-size: 12px;">${r.nivel}</span>
                    </div>
                    <strong style="font-size: 16px; margin: 5px 0; display: block;">${r.nombre} (${r.personaje})</strong>
                    <div style="display: flex; justify-content: space-between; margin-top: 10px;">
                        <span>📊 ${r.sesiones} sesiones</span>
                        <span>⭐ ${r.puntos} pts</span>
                    </div>
                `;
                
                contenedor.appendChild(card);
            });
        } else {
            // Datos de ejemplo si no hay progreso
            const rankings = [
                { nombre: 'Sandra', personaje: 'Red Han', sesiones: 5, puntos: 25, nivel: 'Comandante' },
                { nombre: 'Berta', personaje: 'Starling', sesiones: 4, puntos: 20, nivel: 'Oficial' },
                { nombre: 'Lucas', personaje: 'Ikenty', sesiones: 3, puntos: 12, nivel: 'Piloto' }
            ];
            
            rankings.forEach((r, i) => {
                const card = document.createElement('div');
                card.style.cssText = `
                    background: #f8f9fa;
                    padding: 15px;
                    margin: 10px 0;
                    border-radius: 15px;
                    border-left: 4px solid ${i === 0 ? '#FFD700' : i === 1 ? '#C0C0C0' : '#CD7F32'};
                    text-align: left;
                `;
                
                card.innerHTML = `
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="font-size: 20px;">${i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'}</span>
                        <span style="background: ${i === 0 ? '#FFD700' : i === 1 ? '#C0C0C0' : '#CD7F32'}; padding: 3px 10px; border-radius: 12px; font-size: 12px;">${r.nivel}</span>
                    </div>
                    <strong style="font-size: 16px; margin: 5px 0; display: block;">${r.nombre} (${r.personaje})</strong>
                    <div style="display: flex; justify-content: space-between; margin-top: 10px;">
                        <span>📊 ${r.sesiones} sesiones</span>
                        <span>⭐ ${r.puntos} pts</span>
                    </div>
                `;
                
                contenedor.appendChild(card);
            });
        }
        
        contenedor.appendChild(this.crearBoton('🔙 Volver', () => this.mostrarMenuPrincipal(), '#c4dafa', '#2c3e50'));
        
        this.hablar(contenedor, 5000);
    }
    
    mostrarEstadisticas() {
        const contenedor = document.createElement('div');
        contenedor.style.cssText = 'text-align: center; padding: 5px; max-height: 400px; overflow-y: auto;';
        
        const titulo = document.createElement('strong');
        titulo.style.cssText = 'color: #f3c2ea; display: block; margin-bottom: 15px; font-size: 16px;';
        titulo.textContent = '📊 ESTADÍSTICAS GLOBALES';
        contenedor.appendChild(titulo);
        
        // Calcular estadísticas con datos reales si existen
        const totalSesiones = this.sesiones.length;
        const totalAlumnos = this.alumnos.length;
        const totalRegistros = this.progreso.length;
        
        let sumaPart = 0, sumaComp = 0;
        this.progreso.forEach(p => {
            sumaPart += p.participacion === 'alta' ? 3 : p.participacion === 'media' ? 2 : 1;
            sumaComp += p.comprension === 'alta' ? 3 : p.comprension === 'media' ? 2 : 1;
        });
        
        const mediaPart = totalRegistros ? (sumaPart / totalRegistros).toFixed(1) : 0;
        const mediaComp = totalRegistros ? (sumaComp / totalRegistros).toFixed(1) : 0;
        
        // Contamos sesiones por planeta
        const sesionesPorPlaneta = {};
        this.sesiones.forEach(s => {
            sesionesPorPlaneta[s.planeta] = (sesionesPorPlaneta[s.planeta] || 0) + 1;
        });
        
        const card = document.createElement('div');
        card.style.cssText = 'background: #f8f9fa; padding: 20px; border-radius: 15px;';
        card.innerHTML = `
            <div style="margin: 15px 0;">
                <div style="display: flex; justify-content: space-around; margin-bottom: 20px;">
                    <div style="text-align: center;">
                        <div style="font-size: 24px; font-weight: bold; color: #f3c2ea;">${totalSesiones}</div>
                        <div style="font-size: 12px;">Sesiones</div>
                    </div>
                    <div style="text-align: center;">
                        <div style="font-size: 24px; font-weight: bold; color: #f3c2ea;">${totalAlumnos}</div>
                        <div style="font-size: 12px;">Alumnos</div>
                    </div>
                    <div style="text-align: center;">
                        <div style="font-size: 24px; font-weight: bold; color: #f3c2ea;">${totalRegistros}</div>
                        <div style="font-size: 12px;">Registros</div>
                    </div>
                </div>
                
                <div style="display: flex; justify-content: space-around; margin-bottom: 20px;">
                    <div style="text-align: center;">
                        <div style="font-size: 16px; font-weight: bold;">${mediaPart}/3</div>
                        <div style="font-size: 12px;">Participación</div>
                    </div>
                    <div style="text-align: center;">
                        <div style="font-size: 16px; font-weight: bold;">${mediaComp}/3</div>
                        <div style="font-size: 12px;">Comprensión</div>
                    </div>
                </div>
                
                <strong style="display: block; margin: 15px 0 10px;">🌍 Sesiones por planeta:</strong>
                ${Object.entries(sesionesPorPlaneta).map(([planeta, num]) => `
                    <div style="margin: 8px 0;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
                            <span style="font-size: 12px;">${planeta}</span>
                            <span style="font-size: 12px;">${num}</span>
                        </div>
                        <div style="background: #e0e0e0; height: 6px; border-radius: 3px;">
                            <div style="background: #f3c2ea; width: ${(num/totalSesiones)*100}%; height: 6px; border-radius: 3px;"></div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        
        contenedor.appendChild(card);
        contenedor.appendChild(this.crearBoton('🔙 Volver', () => this.mostrarMenuPrincipal(), '#c4dafa', '#2c3e50'));
        
        this.hablar(contenedor, 5000);
    }
    
    calcularNivel(puntos) {
        if (puntos >= 50) return 'Comandante';
        if (puntos >= 30) return 'Oficial';
        if (puntos >= 15) return 'Piloto';
        return 'Cadete';
    }
    
    async guardarRegistro(registro) {
        try {
            console.log('📤 Guardando registro:', registro);
            const respuesta = await llamarAPI('hodos/registrar', registro);
            
            console.log('📥 Respuesta de API:', respuesta);
            
            if (respuesta && !respuesta.error) {
                console.log('✅ Registro guardado:', respuesta);
                await this.actualizarDatosLocales();
                return { success: true, respuesta };
            } else {
                throw new Error(respuesta?.error || 'Error al guardar');
            }
        } catch (error) {
            console.error('❌ Error guardando registro:', error);
            return { success: false, error: error.message };
        }
    }
    
    async actualizarDatosLocales() {
        try {
            console.log('🔄 Actualizando datos locales...');
            
            const nuevosProgresos = await obtenerAPI('progreso');
            if (nuevosProgresos.length > 0) {
                this.progreso = nuevosProgresos;
                console.log('✅ Progresos actualizados:', this.progreso.length, 'registros');
            }
            
            const nuevosAlumnos = await obtenerAPI('alumnos');
            if (nuevosAlumnos.length > 0) {
                this.alumnos = nuevosAlumnos;
            }
            
            const nuevasSesiones = await obtenerAPI('sesiones');
            if (nuevasSesiones.length > 0) {
                // Combinamos con sesiones de Parabŏla sin duplicar
                const sesionesParabola = this.sesiones.filter(s => s.id >= 100 && s.id <= 105);
                const idsParabola = sesionesParabola.map(s => s.id);
                const nuevasSinDuplicar = nuevasSesiones.filter(s => !idsParabola.includes(s.id));
                this.sesiones = [...sesionesParabola, ...nuevasSinDuplicar];
            }
            
        } catch (error) {
            console.error('❌ Error actualizando datos:', error);
        }
    }
}

window.hodos = new Hodos();
console.log('✅ Hodos cargado con formulario corregido, sesiones de Parabŏla y sin cierre automático');