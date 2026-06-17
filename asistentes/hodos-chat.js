class HodosChat extends Hodos {
    constructor() {
        super();
        this.modoChat = false;
        this.historialChat = [];
        this.contextoActual = null;
        this.esperandoConfirmacion = false;
        this.accionPendiente = null;
        this.alumnoSeleccionado = null;
        this.chatId = 'chat-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    }

    // Sobrescribimos el menú principal para añadir opción de chat
    mostrarMenuPrincipal() {
        const contenedor = document.createElement('div');
        contenedor.style.cssText = 'text-align: center; padding: 10px; max-width: 300px;';
        
        const titulo = document.createElement('strong');
        titulo.style.cssText = 'color: #f3c2ea; font-size: 18px; display: block; margin-bottom: 15px;';
        titulo.textContent = '📊 HODOS - Registro de Progreso';
        contenedor.appendChild(titulo);
        
        // Botón de chat conversacional
        contenedor.appendChild(this.crearBoton('💬 CHAT CON HODOS', () => this.iniciarChat(), '#9b59b6', 'white'));
        contenedor.appendChild(this.crearBoton('📝 Registrar nueva sesión', () => this.mostrarFormularioRegistro()));
        contenedor.appendChild(this.crearBoton('🏆 Ver ranking', () => this.mostrarRanking()));
        contenedor.appendChild(this.crearBoton('📈 Estadísticas globales', () => this.mostrarEstadisticas()));
        contenedor.appendChild(this.crearBoton('❌ Cerrar', () => this.callar(), '#c4dafa'));
        
        this.bocadilloElement.className = 'bocadillo bocadillo-input';
        this.hablar(contenedor, 0);
    }

    // Modo chat conversacional

    iniciarChat() {
        this.modoChat = true;
        this.contextoActual = 'principal';
        this.esperandoConfirmacion = false;
        this.accionPendiente = null;
        this.alumnoSeleccionado = null;
        this.mostrarInterfazChat();
    }

    mostrarInterfazChat() {
        const contenedor = document.createElement('div');
        contenedor.style.cssText = `
            width: 400px;
            max-height: 550px;
            display: flex;
            flex-direction: column;
            background: white;
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        `;

        // Header del chat
        const header = document.createElement('div');
        header.className = 'chat-header';
        header.style.cssText = `
            background: #f3c2ea;
            color: #2c3e50;
            padding: 15px;
            font-weight: bold;
            display: flex;
            justify-content: space-between;
            align-items: center;
            cursor: move;
        `;
        header.innerHTML = `
            <span>💬 Chat con Hodos</span>
            <button style="background:none; border:none; font-size:20px; cursor:pointer;">✖</button>
        `;
        header.querySelector('button').onclick = (e) => {
            e.stopPropagation();
            this.cerrarChat();
        };

        // Área de mensajes
        const mensajesArea = document.createElement('div');
        mensajesArea.id = 'chat-mensajes-' + this.chatId;
        mensajesArea.className = 'chat-mensajes';
        mensajesArea.style.cssText = `
            flex: 1;
            padding: 15px;
            overflow-y: auto;
            min-height: 350px;
            max-height: 450px;
            background: #f9f9f9;
        `;

        // Sugerencias rápidas
        const sugerencias = this.crearSugerenciasRapidas(mensajesArea);

        // Área del input
        const inputArea = this.crearInputArea(mensajesArea);

        // Ensamblamos
        contenedor.appendChild(header);
        contenedor.appendChild(sugerencias);
        contenedor.appendChild(mensajesArea);
        contenedor.appendChild(inputArea);

        // Mensaje de bienvenida
        this.agregarMensajeBot(mensajesArea, 
            '¡Hola! Soy Hodos, tu asistente de registro. ' +
            'Puedes preguntarme sobre el progreso de los alumnos, ' +
            'estadísticas, contenidos pendientes y más. ' +
            '¿En qué puedo ayudarte?'
        );

        // Prevenimos cierre del bocadillo
        const prevenirCierre = (e) => e.stopPropagation();
        contenedor.addEventListener('click', prevenirCierre);
        contenedor.addEventListener('mousedown', prevenirCierre);

        this.bocadilloElement.className = 'bocadillo bocadillo-chat';
        this.hablar(contenedor, 0);
    }

    crearSugerenciasRapidas(mensajesArea) {
        const sugerencias = document.createElement('div');
        sugerencias.className = 'sugerencias-container';
        sugerencias.style.cssText = `
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            padding: 10px;
            background: #f0f0f0;
        `;

        const sugerenciasLista = [
            '📊 Progreso de Sandra',
            '🏆 Ranking actual',
            '📝 Pendientes de Lucas',
            '📈 Estadísticas globales',
            '🎯 Recomienda misión'
        ];

        sugerenciasLista.forEach(texto => {
            const chip = document.createElement('span');
            chip.className = 'chip-sugerencia';
            chip.textContent = texto;
            chip.style.cssText = `
                background: white;
                padding: 5px 12px;
                border-radius: 20px;
                font-size: 12px;
                cursor: pointer;
                border: 1px solid #f3c2ea;
                transition: all 0.2s;
            `;
            chip.onmouseover = () => chip.style.background = '#f3c2ea';
            chip.onmouseout = () => chip.style.background = 'white';
            chip.onclick = (e) => {
                e.stopPropagation();
                // Si se usan chips, se resetea el estado de confirmación
                this.esperandoConfirmacion = false;
                this.accionPendiente = null;
                this.alumnoSeleccionado = null;
                
                this.procesarEntradaUsuario(texto, mensajesArea);
            };
            sugerencias.appendChild(chip);
        });

        return sugerencias;
    }

    crearInputArea(mensajesArea) {
        const inputArea = document.createElement('div');
        inputArea.className = 'chat-input-container';
        inputArea.style.cssText = `
            display: flex;
            padding: 10px;
            background: white;
            border-top: 1px solid #eee;
        `;

        const input = document.createElement('input');
        input.type = 'text';
        input.placeholder = 'Pregúntame algo...';
        input.className = 'chat-input';
        input.style.cssText = `
            flex: 1;
            padding: 12px;
            border: 2px solid #f3c2ea;
            border-radius: 25px;
            outline: none;
            font-size: 14px;
        `;

        const sendBtn = document.createElement('button');
        sendBtn.className = 'chat-send-btn';
        sendBtn.innerHTML = '📤';
        sendBtn.style.cssText = `
            width: 45px;
            height: 45px;
            margin-left: 10px;
            background: #f3c2ea;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            font-size: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: transform 0.2s;
        `;

        const enviar = () => {
            if (input.value.trim()) {
                this.procesarEntradaUsuario(input.value, mensajesArea);
                input.value = '';
            }
        };

        sendBtn.onclick = (e) => {
            e.stopPropagation();
            enviar();
        };

        input.onkeypress = (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                e.stopPropagation();
                enviar();
            }
        };

        inputArea.appendChild(input);
        inputArea.appendChild(sendBtn);
        
        return inputArea;
    }

    // Procesamiento de entradas

    procesarEntradaUsuario(texto, mensajesArea) {
        // Mostramos mensaje del usuario
        this.agregarMensajeUsuario(mensajesArea, texto);

        // Si es un chip de sugerencia, resetea el estado de confirmación
        if (texto.includes('📊') || texto.includes('🏆') || texto.includes('📝') || 
            texto.includes('📈') || texto.includes('🎯')) {
            this.esperandoConfirmacion = false;
            this.accionPendiente = null;
            this.alumnoSeleccionado = null;
        }

        // Si estamos esperando confirmación
        if (this.esperandoConfirmacion) {
            this.procesarConfirmacion(texto, mensajesArea);
            return;
        }

        // Mostramos "escribiendo..."
        const escribiendo = this.mostrarEscribiendo(mensajesArea);

        // Procesamos mensaje
        setTimeout(async () => {
            escribiendo.remove();
            
            // Procesamos intención del usuario
            const respuesta = await this.procesarIntencion(texto);
            
            // Mostramos respuesta
            if (respuesta.texto) {
                this.agregarMensajeBot(mensajesArea, respuesta.texto, respuesta.datos, respuesta.botones);
            }
            
            // Cambiar sprite según emoción
            if (respuesta.emocion) {
                this.cambiarSprite(respuesta.emocion);
            }
            
        }, 800);
    }

    procesarConfirmacion(texto, mensajesArea) {
        const textoLower = texto.toLowerCase().trim();
        
        console.log('🔍 Procesando confirmación:', textoLower);
        console.log('Acción pendiente:', this.accionPendiente);
        
        // Aceptar múltiples formas de decir SÍ
        if (textoLower.match(/^s[íi]|sip|si|yes|vale|ok|de acuerdo|adelante|claro|aceptar|repasar|quiero|adelante|sí|siempre|dale|vamos|perfecto|está bien|bueno/i)) {
            console.log('✅ Usuario dijo SÍ');
            
            switch (this.accionPendiente) {
                case 'registrar_primera_sesion':
                    this.mostrarFormularioRegistroEnChat(mensajesArea, this.alumnoSeleccionado);
                    break;
                case 'sugerir_mision_por_ergon':
                    // Activamos a Ergon
                    this.activarErgonParaAlumno(this.alumnoSeleccionado, mensajesArea);
                    break;
                case 'ver_pendientes':
                    this.mostrarPendientesAlumno(mensajesArea, this.alumnoSeleccionado);
                    break;
                default:
                    this.agregarMensajeBot(mensajesArea, '¿Qué quieres hacer? Puedes preguntarme por progreso, ranking, etc.');
            }
            
            // Reseteamos estado de confirmación
            this.esperandoConfirmacion = false;
            this.accionPendiente = null;
            this.alumnoSeleccionado = null;
            
        } else if (textoLower.match(/^no|nop|nope|cancelar|ahora no|después|negar|no quiero|pasa|dejar|ninguno|nada|mejor no/i)) {
            console.log('❌ Usuario dijo NO');
            
            this.agregarMensajeBot(mensajesArea, 'De acuerdo, ¿en qué más puedo ayudarte?');
            this.esperandoConfirmacion = false;
            this.accionPendiente = null;
            this.alumnoSeleccionado = null;
            
        } else {
            // No entendió la respuesta
            console.log('🤔 No se entendió la respuesta:', textoLower);
            this.agregarMensajeBot(mensajesArea, 'Por favor, responde "sí" o "no" para continuar.');
        }
    }

    // Activar a Ergon

    activarErgonParaAlumno(alumno, mensajesArea) {
        console.log('🎮 Activando Ergon para alumno:', alumno.nombre);
        
        this.agregarMensajeBot(mensajesArea, `🔍 Llamando a Ergon para sugerir una misión para ${alumno.nombre}...`);
        
        // Reseteamos estado de confirmación antes de llamar a Ergon
        this.esperandoConfirmacion = false;
        this.accionPendiente = null;
        this.alumnoSeleccionado = null;
        
        // Hacemos que Ergon muestre su menú de sugerencias
        setTimeout(() => {
            if (window.ergon) {
                console.log('✅ Ergon encontrado, activando...');
                
                // Guardamos el alumno en el contexto de Ergon
                window.ergon.alumnoContexto = alumno;
                
                // Aseguramos que Ergon sea visible
                if (window.ergon.bocadilloElement) {
                    window.ergon.bocadilloElement.style.opacity = '1';
                    window.ergon.bocadilloElement.style.pointerEvents = 'all';
                }
                
                // Mostramos menú de sugerencias de Ergon
                if (typeof window.ergon.sugerirNuevaAventura === 'function') {
                    console.log('🎲 Llamando a sugerirNuevaAventura');
                    window.ergon.sugerirNuevaAventura('aleatoria');
                } else if (typeof window.ergon.mostrarMenuSugerencias === 'function') {
                    console.log('🎲 Llamando a mostrarMenuSugerencias');
                    window.ergon.mostrarMenuSugerencias();
                } else if (typeof window.ergon.onClick === 'function') {
                    console.log('🎲 Simulando click en Ergon');
                    window.ergon.onClick();
                } else {
                    console.warn('⚠️ Ergon no tiene métodos de sugerencia');
                    this.agregarMensajeBot(mensajesArea, '⚠️ Ergon está disponible pero no tiene el método de sugerencias.');
                }
                
                this.agregarMensajeBot(mensajesArea, 
                    `✅ He activado a Ergon. Mira su bocadillo para ver sugerencias de misión para ${alumno.nombre}.`
                );
            } else {
                console.error('❌ Ergon no está disponible');
                this.agregarMensajeBot(mensajesArea, '❌ No pude contactar con Ergon. ¿Está disponible?');
            }
        }, 1000);
    }

    // Derivación del progreso a Ergon

    async derivarProgresoAErgon(nombreBuscado) {
        const alumno = this.alumnos.find(a => 
            a.nombre.toLowerCase().includes(nombreBuscado.toLowerCase()) ||
            (a.nombre_personaje && a.nombre_personaje.toLowerCase().includes(nombreBuscado.toLowerCase()))
        );
        
        if (!alumno) {
            // Buscamos coincidencias parciales
            const coincidencias = this.alumnos.filter(a => 
                a.nombre.toLowerCase().startsWith(nombreBuscado.toLowerCase()) ||
                (a.nombre_personaje && a.nombre_personaje.toLowerCase().startsWith(nombreBuscado.toLowerCase()))
            );
            
            if (coincidencias.length > 0) {
                return {
                    texto: `¿Querías decir: ${coincidencias.map(a => a.nombre).join(', ')}?`,
                    emocion: 'normal'
                };
            }
            
            return {
                texto: `No encontré al alumno "${nombreBuscado}". Alumnos disponibles: ${this.alumnos.map(a => a.nombre).join(', ')}`,
                emocion: 'normal'
            };
        }
        
        // Forzamos sincronización con Hodos antes de mostrar
        if (window.ergon) {
            if (typeof window.ergon.sincronizarConHodos === 'function') {
                await window.ergon.sincronizarConHodos();
            }
            
            window.ergon.alumnoContexto = alumno;
            
            setTimeout(() => {
                if (typeof window.ergon.mostrarProgresoYRecomendaciones === 'function') {
                    window.ergon.mostrarProgresoYRecomendaciones(alumno);
                } else {
                    console.warn('Ergon no tiene el método mostrarProgresoYRecomendaciones');
                    window.ergon.mostrarMenuSugerencias();
                }
            }, 500);
        }
        
        return {
            texto: `📊 Voy a pedirle a Ergon que te muestre el progreso de ${alumno.nombre} y te recomiende el siguiente paso.\n\n🔍 Habla con él...`,
            emocion: 'feliz'
        };
    }

    // Activar a Ergon → recomendaciones   
    activarErgonParaRecomendacion() {
        // Verificamos que Ergon existe
        if (!window.ergon) {
            return {
                texto: `❌ Lo siento, no puedo contactar con Ergon en este momento.`,
                emocion: 'normal'
            };
        }
    
        // Mostramos mensaje de que vamos a llamar a Ergon
        setTimeout(() => {
            // Llamamos al método de Ergon que muestra una misión aleatoria
            if (typeof window.ergon.sugerirNuevaAventura === 'function') {
                // Hacemos que Ergon muestre su bocadillo primero
                if (window.ergon.bocadilloElement) {
                    window.ergon.bocadilloElement.style.opacity = '1';
                    window.ergon.bocadilloElement.style.pointerEvents = 'all';
                }
                // Llamamos a la función de sugerencia
                window.ergon.sugerirNuevaAventura('aleatoria');
            } else if (typeof window.ergon.mostrarMenuSugerencias === 'function') {
                window.ergon.mostrarMenuSugerencias();
            } else if (typeof window.ergon.onClick === 'function') {
                // Alternativa: simulamos click en Ergon
                window.ergon.onClick();
            }
        }, 500);
        
        return {
            texto: `🔍 Llamando a Ergon para que te recomiende una misión...\n\nHabla con él.`,
            emocion: 'feliz'
        };
    }

    // Mensajes y UI

    agregarMensajeUsuario(area, texto) {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'mensaje-container usuario';
        msgDiv.style.cssText = `
            display: flex;
            justify-content: flex-end;
            margin: 10px 0;
        `;
        
        const bubble = document.createElement('div');
        bubble.className = 'burbuja-usuario';
        bubble.style.cssText = `
            background: #f3c2ea;
            color: #2c3e50;
            padding: 10px 15px;
            border-radius: 20px 20px 5px 20px;
            max-width: 80%;
            word-wrap: break-word;
            font-size: 14px;
        `;
        bubble.textContent = texto;
        
        msgDiv.appendChild(bubble);
        area.appendChild(msgDiv);
        area.scrollTop = area.scrollHeight;
        
        this.historialChat.push({ rol: 'usuario', texto });
    }

    agregarMensajeBot(area, texto, datos = null, botones = null) {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'mensaje-container bot';
        msgDiv.style.cssText = `
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            margin: 10px 0;
        `;
        
        const bubble = document.createElement('div');
        bubble.className = 'burbuja-bot';
        bubble.style.cssText = `
            background: white;
            color: #2c3e50;
            padding: 10px 15px;
            border-radius: 20px 20px 20px 5px;
            max-width: 80%;
            word-wrap: break-word;
            font-size: 14px;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        `;
        
        // Formateamos texto
        if (texto.includes('\n')) {
            bubble.innerHTML = texto.replace(/\n/g, '<br>');
        } else {
            bubble.textContent = texto;
        }
        
        msgDiv.appendChild(bubble);
        
        // Mostrar botones si existen
        if (botones && (botones.si || botones.no)) {
            const botonesDiv = this.crearBotonesConfirmacion(area, botones);
            msgDiv.appendChild(botonesDiv);
        }
        
        area.appendChild(msgDiv);
        
        // Si hay datos estructurados
        if (datos) {
            this.mostrarDatosEstructurados(area, datos);
        }
        
        area.scrollTop = area.scrollHeight;
        this.historialChat.push({ rol: 'bot', texto, datos });
    }

    crearBotonesConfirmacion(area, opciones) {
        const container = document.createElement('div');
        container.style.cssText = `
            display: flex;
            gap: 10px;
            margin-top: 10px;
            margin-left: 10px;
        `;

        if (opciones.si) {
            const btnSi = document.createElement('button');
            btnSi.textContent = '✅ Sí / Repasar';
            btnSi.style.cssText = `
                padding: 8px 20px;
                border: none;
                border-radius: 20px;
                background: #4CAF50;
                color: white;
                font-weight: bold;
                cursor: pointer;
                transition: transform 0.2s;
                font-size: 14px;
            `;
            btnSi.onmouseover = () => btnSi.style.transform = 'scale(1.05)';
            btnSi.onmouseout = () => btnSi.style.transform = 'scale(1)';
            btnSi.onclick = (e) => {
                e.stopPropagation();
                e.preventDefault();
                this.procesarConfirmacion('sí', area);
            };
            container.appendChild(btnSi);
        }

        if (opciones.no) {
            const btnNo = document.createElement('button');
            btnNo.textContent = '❌ No / Cancelar';
            btnNo.style.cssText = `
                padding: 8px 20px;
                border: none;
                border-radius: 20px;
                background: #f44336;
                color: white;
                font-weight: bold;
                cursor: pointer;
                transition: transform 0.2s;
                font-size: 14px;
            `;
            btnNo.onmouseover = () => btnNo.style.transform = 'scale(1.05)';
            btnNo.onmouseout = () => btnNo.style.transform = 'scale(1)';
            btnNo.onclick = (e) => {
                e.stopPropagation();
                e.preventDefault();
                this.procesarConfirmacion('no', area);
            };
            container.appendChild(btnNo);
        }

        return container;
    }

    mostrarEscribiendo(area) {
        const div = document.createElement('div');
        div.className = 'mensaje-container bot';
        div.style.cssText = `
            display: flex;
            justify-content: flex-start;
            margin: 10px 0;
        `;
        
        const bubble = document.createElement('div');
        bubble.style.cssText = `
            background: white;
            padding: 15px 20px;
            border-radius: 20px;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        `;
        
        bubble.innerHTML = '<div class="indicador-escritura"><span></span><span></span><span></span></div>';
        div.appendChild(bubble);
        area.appendChild(div);
        area.scrollTop = area.scrollHeight;
        
        return div;
    }

    mostrarDatosEstructurados(area, datos) {
        if (!datos) return;
        
        const container = document.createElement('div');
        container.className = 'datos-container';
        container.style.cssText = `
            margin-left: 20px;
            margin-bottom: 15px;
            padding: 10px;
            background: #e8f4f8;
            border-radius: 10px;
            font-size: 13px;
            border-left: 3px solid #4d82bc;
        `;
        
        if (datos.tipo === 'progreso_alumno') {
            container.innerHTML = `
                <div class="datos-titulo">📊 ${datos.alumno}</div>
                <div class="datos-fila">
                    <span>✅ Sesiones:</span>
                    <span>${datos.total_sesiones}</span>
                </div>
                <div class="datos-fila">
                    <span>📈 Participación:</span>
                    <span>${datos.participacion}</span>
                </div>
                <div class="datos-fila">
                    <span>🎯 Comprensión:</span>
                    <span>${datos.comprension}</span>
                </div>
                <div class="datos-fila">
                    <span>📚 Contenidos:</span>
                    <span>${datos.contenidos_trabajados}</span>
                </div>
            `;
        } else if (datos.tipo === 'ranking') {
            const rankingHtml = datos.ranking.map((r, i) => `
                <div class="datos-fila">
                    <span>${i+1}. ${r.nombre}</span>
                    <span>⭐ ${r.puntos}</span>
                </div>
            `).join('');
            container.innerHTML = `
                <div class="datos-titulo">🏆 TOP 3</div>
                ${rankingHtml}
            `;
        }
        
        area.appendChild(container);
    }

    // Procesamiento de intenciones

    async procesarIntencion(texto) {
        const textoLower = texto.toLowerCase();
        
        // 1. Saludos
        if (textoLower.match(/hola|buenas|hey|qué tal|qué hay|saludos/i)) {
            return {
                texto: `¡Hola! 👋 ¿En qué puedo ayudarte hoy?\n\n` +
                      `Puedes preguntarme sobre:\n` +
                      `• Progreso de alumnos (ej: "progreso de Sandra")\n` +
                      `• Ranking actual\n` +
                      `• Contenidos pendientes\n` +
                      `• Estadísticas globales\n` +
                      `• Recomendaciones`,
                emocion: 'feliz'
            };
        }
        
        // 2. Progreso de alumno específico → derivar a Ergon
        const matchAlumno = textoLower.match(/(?:progreso|evolución|cómo va|enseñame|muéstrame|dame|ver)\s+(?:de|del|la|a\s+)?(\w+)/i);
        if (matchAlumno) {
            const nombreBuscado = matchAlumno[1];
            return await this.derivarProgresoAErgon(nombreBuscado);
        }
        
        // 3. Ranking
        if (textoLower.match(/ranking|clasificación|top|mejores|tabla/i)) {
            return this.generarRanking();
        }
        
        // 4. Estadísticas globales
        if (textoLower.match(/estadísticas? global|globales|resumen general|cómo vamos|estadísticas/i)) {
            return this.generarEstadisticasGlobales();
        }
        
        // 5. Contenidos pendientes
        const matchPendientes = textoLower.match(/(?:pendientes|faltan|qué le falta|qué les falta|sin trabajar|por hacer)\s+(?:de|a|para)\s+(\w+)/i);
        if (matchPendientes) {
            const nombreBuscado = matchPendientes[1];
            return await this.buscarPendientesAlumno(nombreBuscado);
        }
        
        // 6. Recomendaciones (derivadas a Ergon)
        if (textoLower.match(/recomienda|sugerencia|siguiente misión|ahora qué|qué hacemos ahora|próximo paso|siguiente paso|qué toca|sugiere|misión/i)) {
            // Llamar a Ergon directamente
            return this.activarErgonParaRecomendacion();
        }
        
        // 7. Sesiones
        if (textoLower.match(/sesiones?|misiones?|cuántas sesiones|qué sesiones/i)) {
            return this.mostrarSesiones();
        }
        
        // 8. Ayuda
        if (textoLower.match(/ayuda|help|qué puedes hacer|funciones|comandos/i)) {
            return {
                texto: `🤔 ¿Qué puedo hacer?\n\n` +
                      `• Consultar progreso individual\n` +
                      `• Ver rankings y estadísticas\n` +
                      `• Saber contenidos pendientes\n` +
                      `• Recomendar siguientes pasos\n` +
                      `• Registrar nuevas sesiones\n\n` +
                      `¡Pregúntame lo que necesites!`,
                emocion: 'feliz'
            };
        }
        
        // 9. Respuesta por defecto
        return {
            texto: `No estoy seguro de cómo ayudarte con eso. 😕\n\n` +
                  `Puedes preguntarme cosas como:\n` +
                  `• "Progreso de Sandra"\n` +
                  `• "Ranking actual"\n` +
                  `• "Pendientes de Lucas"\n` +
                  `• "Recomienda una misión"\n` +
                  `• "Estadísticas globales"`,
            emocion: 'normal'
        };
    }

    async buscarPendientesAlumno(nombreBuscado) {
        const alumno = this.alumnos.find(a => 
            a.nombre.toLowerCase().includes(nombreBuscado.toLowerCase())
        );
        
        if (alumno) {
            return await this.obtenerPendientesAlumno(alumno);
        }
        
        return {
            texto: `No encontré al alumno "${nombreBuscado}".`,
            emocion: 'normal'
        };
    }

    async obtenerPendientesAlumno(alumno) {
        try {
            const respuesta = await obtenerAPI(`hodos/estadisticas/${alumno.id}`);
            
            if (respuesta && respuesta.pendientes && respuesta.pendientes.length > 0) {
                const pendientes = respuesta.pendientes;
                const porPlaneta = {};
                
                pendientes.forEach(p => {
                    porPlaneta[p.planeta_asociado] = (porPlaneta[p.planeta_asociado] || 0) + 1;
                });
                
                const planetasStr = Object.entries(porPlaneta)
                    .map(([planeta, num]) => `• ${planeta}: ${num} contenidos`)
                    .join('\n');
                
                // CONFIRMACIÓN: preguntar si quiere que Ergon sugiera una misión
                this.esperandoConfirmacion = true;
                this.accionPendiente = 'sugerir_mision_por_ergon';
                this.alumnoSeleccionado = alumno;
                
                console.log('🎯 Configurando confirmación para sugerir misión (con pendientes)');
                
                return {
                    texto: `🎯 Contenidos pendientes para ${alumno.nombre}\n\n` +
                          `Total: ${pendientes.length} contenidos por trabajar\n\n` +
                          `Por planetas:\n${planetasStr}\n\n` +
                          `¿Quieres que Ergon te sugiera una misión para trabajar alguno?`,
                    botones: { si: true, no: true },
                    emocion: 'normal'
                };
            } else {
                // También activar confirmación cuando NO hay pendientes
                this.esperandoConfirmacion = true;
                this.accionPendiente = 'sugerir_mision_por_ergon';
                this.alumnoSeleccionado = alumno;
                
                console.log('🎯 Configurando confirmación para sugerir misión (sin pendientes - repaso)');
                
                return {
                    texto: `¡Enhorabuena! ${alumno.nombre} ha trabajado todos los contenidos. ¿Quieres repasar o empezar nuevos retos?`,
                    botones: { si: true, no: true },
                    emocion: 'feliz'
                };
            }
        } catch (error) {
            console.error('Error:', error);
            return {
                texto: `No pude obtener los pendientes de ${alumno.nombre}.`,
                emocion: 'normal'
            };
        }
    }

    // Registro de sesiones

    mostrarFormularioRegistroEnChat(mensajesArea, alumno) {
        const formId = 'form-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
        
        const formDiv = document.createElement('div');
        formDiv.id = formId;
        formDiv.style.cssText = `
            background: #e8f4f8;
            padding: 15px;
            border-radius: 10px;
            margin: 10px 0;
            width: 100%;
        `;
        
        // Obtenemos sesiones disponibles
        const sesionesOptions = this.sesiones.map(s => 
            `<option value="${s.id}">${s.nombre_sesion} (${s.planeta})</option>`
        ).join('');
        
        formDiv.innerHTML = `
            <strong style="color:#4d82bc; display:block; margin-bottom:10px;">📝 Registrar sesión para ${alumno.nombre}</strong>
            
            <div style="margin-bottom:10px;">
                <label style="font-size:12px; color:#666;">Sesión:</label>
                <select class="chat-sesion-${formId}" style="width:100%; padding:8px; border:2px solid #f3c2ea; border-radius:10px;">
                    <option value="">Selecciona sesión...</option>
                    ${sesionesOptions}
                </select>
            </div>
            
            <div style="margin-bottom:10px;">
                <label style="font-size:12px; color:#666;">Participación:</label>
                <select class="chat-participacion-${formId}" style="width:100%; padding:8px; border:2px solid #f3c2ea; border-radius:10px;">
                    <option value="alta">🌟 Alta - Participó activamente</option>
                    <option value="media">⭐ Media - Participó con ayuda</option>
                    <option value="baja">📉 Baja - Poco participativa</option>
                </select>
            </div>
            
            <div style="margin-bottom:15px;">
                <label style="font-size:12px; color:#666;">Comprensión:</label>
                <select class="chat-comprension-${formId}" style="width:100%; padding:8px; border:2px solid #f3c2ea; border-radius:10px;">
                    <option value="alta">🎯 Alta - Comprendió perfectamente</option>
                    <option value="media">📚 Media - Comprendió con ayuda</option>
                    <option value="baja">🔍 Baja - Necesita refuerzo</option>
                </select>
            </div>
            
            <button class="btn-guardar-${formId}" 
                    style="width:100%; padding:12px; background:#4CAF50; color:white; border:none; border-radius:25px; font-weight:bold; cursor:pointer;">
                💾 Guardar registro
            </button>
        `;
        
        mensajesArea.appendChild(formDiv);
        mensajesArea.scrollTop = mensajesArea.scrollHeight;
        
        // Añadimos evento al botón
        const btnGuardar = formDiv.querySelector(`.btn-guardar-${formId}`);
        btnGuardar.onclick = (e) => {
            e.stopPropagation();
            
            const sesionSelect = formDiv.querySelector(`.chat-sesion-${formId}`);
            const participacionSelect = formDiv.querySelector(`.chat-participacion-${formId}`);
            const comprensionSelect = formDiv.querySelector(`.chat-comprension-${formId}`);
            
            this.guardarRegistroChat(alumno.id, mensajesArea, {
                sesionId: sesionSelect.value,
                participacion: participacionSelect.value,
                comprension: comprensionSelect.value
            });
        };
    }

    async guardarRegistroChat(alumnoId, mensajesArea, datosForm) {
        const { sesionId, participacion, comprension } = datosForm;
        
        if (!sesionId || !participacion || !comprension) {
            alert('❌ Por favor, completa todos los campos');
            return;
        }
        
        // Mostramos mensaje de "guardando..."
        const guardandoMsg = this.agregarMensajeBot(mensajesArea, '⏳ Guardando registro...');
        
        const registro = {
            alumno_id: alumnoId,
            sesion_id: parseInt(sesionId),
            participacion: participacion,
            comprension: comprension,
            notas: 'Registrado vía chat'
        };
        
        try {
            console.log('📤 Enviando registro a API:', registro);
            
            // 1. Guardamos en la base de datos vía API
            const respuesta = await llamarAPI('hodos/registrar', registro);
            
            console.log('📥 Respuesta completa de API:', respuesta);
            
            // Validación
            if (respuesta && !respuesta.error && respuesta.mensaje) {
                if (guardandoMsg && guardandoMsg.parentNode) {
                    guardandoMsg.remove();
                }
                
                console.log('✅ Registro guardado en BD:', respuesta);
                
                // 2. Actualizamos datos locales de Hodos
                await this.actualizarDatosLocales();
                
                // 3. Notificamos a Ergon que hay nuevos datos
                if (window.ergon && typeof window.ergon.sincronizarConHodos === 'function') {
                    await window.ergon.sincronizarConHodos();
                }
                
                // 4. Reseteamos estado de confirmación
                this.esperandoConfirmacion = false;
                this.accionPendiente = null;
                this.alumnoSeleccionado = null;
                
                // 5. Mensaje de éxito
                this.agregarMensajeBot(mensajesArea, 
                    '✅ ¡Registro guardado correctamente!\n\n' +
                    '¿Qué quieres hacer ahora?'
                );
                
                // 6. Botones de acción rápida
                setTimeout(() => {
                    this.mostrarBotonesAccion(mensajesArea, alumnoId);
                }, 500);
                
            } else {
                // Si hay error, mostramos el mensaje específico
                const errorMsg = respuesta?.error || respuesta?.mensaje || 'Error desconocido';
                console.error('❌ Error en respuesta:', errorMsg);
                throw new Error(typeof errorMsg === 'string' ? errorMsg : 'Error al guardar el registro');
            }
            
        } catch (error) {
            console.error('❌ Error guardando registro:', error);
            
            // Eliminamos el mensaje de "guardando..." si existe
            if (guardandoMsg && guardandoMsg.parentNode) {
                guardandoMsg.remove();
            }
            
            this.agregarMensajeBot(mensajesArea, 
                '❌ Error al guardar el registro\n\n' +
                'Detalles: ' + (error.message || 'Error desconocido') + '\n\n' +
                'Por favor, inténtalo de nuevo.'
            );
        }
    }

    mostrarBotonesAccion(mensajesArea, alumnoId) {
        const botonesDiv = document.createElement('div');
        botonesDiv.style.cssText = 'display:flex; gap:10px; margin-top:10px;';
        
        const alumno = this.getAlumnoById(alumnoId);
        
        const btnProgreso = document.createElement('button');
        btnProgreso.textContent = '📊 Ver progreso';
        btnProgreso.style.cssText = `
            flex:1;
            padding:8px;
            background:#f3c2ea;
            border:none;
            border-radius:20px;
            cursor:pointer;
            font-size:12px;
            transition: transform 0.2s;
        `;
        btnProgreso.onmouseover = () => btnProgreso.style.transform = 'scale(1.05)';
        btnProgreso.onmouseout = () => btnProgreso.style.transform = 'scale(1)';
        btnProgreso.onclick = async (e) => {
            e.stopPropagation();
            
            // Derivamos a Ergon en lugar de mostrar aquí
            if (window.ergon && typeof window.ergon.mostrarProgresoYRecomendaciones === 'function') {
                // Sincronizar primero
                if (typeof window.ergon.sincronizarConHodos === 'function') {
                    await window.ergon.sincronizarConHodos();
                }
                window.ergon.mostrarProgresoYRecomendaciones(alumno);
                this.agregarMensajeBot(mensajesArea, `📊 He llamado a Ergon para mostrarte el progreso de ${alumno.nombre}. Mira su bocadillo.`);
            } else {
                this.agregarMensajeBot(mensajesArea, `Lo siento, no puedo mostrar el progreso ahora.`);
            }
        };
        
        const btnMision = document.createElement('button');
        btnMision.textContent = '🎯 Sugerir misión';
        btnMision.style.cssText = `
            flex:1;
            padding:8px;
            background:#f3c2ea;
            border:none;
            border-radius:20px;
            cursor:pointer;
            font-size:12px;
            transition: transform 0.2s;
        `;
        btnMision.onmouseover = () => btnMision.style.transform = 'scale(1.05)';
        btnMision.onmouseout = () => btnMision.style.transform = 'scale(1)';
        btnMision.onclick = (e) => {
            e.stopPropagation();
            this.activarErgonParaAlumno(alumno, mensajesArea);
        };
        
        botonesDiv.appendChild(btnProgreso);
        botonesDiv.appendChild(btnMision);
        mensajesArea.appendChild(botonesDiv);
        mensajesArea.scrollTop = mensajesArea.scrollHeight;
    }

    // Actualización de datos

    async actualizarDatosLocales() {
        try {
            console.log('🔄 Actualizando datos locales...');
            
            // Recargamos datos desde la API
            const nuevosProgresos = await obtenerAPI('progreso');
            if (nuevosProgresos && nuevosProgresos.length > 0) {
                this.progreso = nuevosProgresos;
                console.log('✅ Progresos actualizados:', this.progreso.length, 'registros');
            }
            
            // Actualizamos también alumnos y sesiones
            const alumnosActualizados = await obtenerAPI('alumnos');
            if (alumnosActualizados.length > 0) {
                this.alumnos = alumnosActualizados;
                console.log('✅ Alumnos actualizados:', this.alumnos.length);
            }
            
            const sesionesActualizadas = await obtenerAPI('sesiones');
            if (sesionesActualizadas.length > 0) {
                this.sesiones = sesionesActualizadas;
                console.log('✅ Sesiones actualizadas:', this.sesiones.length);
            }
            
        } catch (error) {
            console.error('❌ Error actualizando datos:', error);
        }
    }

    getAlumnoById(id) {
        return this.alumnos.find(a => a.id === id) || { nombre: 'Alumno', id: id };
    }

    // Ranking y estadísticas

    generarRanking() {
        // Calculamos puntos basados en progresos reales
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
                puntos: puntos,
                sesiones: progresos.length
            };
        }).sort((a, b) => b.puntos - a.puntos);
        
        const rankingList = rankings.slice(0, 3).map((r, i) => 
            `${i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'} ${r.nombre} (${r.personaje}): ${r.puntos} pts (${r.sesiones} sesiones)`
        ).join('\n');
        
        return {
            texto: `🏆 RANKING ACTUAL\n\n${rankingList}\n\n¿Quieres ver el detalle de algún alumno?`,
            datos: {
                tipo: 'ranking',
                ranking: rankings.slice(0, 3)
            },
            emocion: 'feliz'
        };
    }

    generarEstadisticasGlobales() {
        const totalAlumnos = this.alumnos.length;
        const totalSesiones = this.sesiones.length;
        const totalRegistros = this.progreso.length;
        
        let sumaPart = 0, sumaComp = 0;
        this.progreso.forEach(p => {
            sumaPart += p.participacion === 'alta' ? 3 : p.participacion === 'media' ? 2 : 1;
            sumaComp += p.comprension === 'alta' ? 3 : p.comprension === 'media' ? 2 : 1;
        });
        
        const mediaPart = totalRegistros ? (sumaPart / totalRegistros).toFixed(1) : 0;
        const mediaComp = totalRegistros ? (sumaComp / totalRegistros).toFixed(1) : 0;
        
        return {
            texto: `📊 ESTADÍSTICAS GLOBALES\n\n` +
                  `👥 Alumnos: ${totalAlumnos}\n` +
                  `🚀 Sesiones: ${totalSesiones}\n` +
                  `📝 Registros: ${totalRegistros}\n\n` +
                  `📈 Participación media: ${mediaPart}/3\n` +
                  `🎯 Comprensión media: ${mediaComp}/3\n\n` +
                  `🌟 Total puntos: ${sumaPart + sumaComp}`,
            emocion: 'normal'
        };
    }

    mostrarSesiones() {
        const total = this.sesiones.length;
        const ultimas = this.sesiones.slice(-3).map(s => `• ${s.nombre_sesion} (${s.planeta})`).join('\n');
        
        return {
            texto: `📅 Hemos realizado ${total} sesiones hasta ahora.\n\nÚltimas misiones:\n${ultimas}`,
            emocion: 'normal'
        };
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
            puntos: partSum + compSum,
            contenidos: progresos.length
        };
    }

    cerrarChat() {
        this.modoChat = false;
        this.contextoActual = null;
        this.esperandoConfirmacion = false;
        this.accionPendiente = null;
        this.alumnoSeleccionado = null;
        this.mostrarMenuPrincipal();
    }
}

// Reemplazamos la instancia original de Hodos por la versión con chat
window.hodos = new HodosChat();
console.log('✅ Hodos Chat cargado - Con derivación a Ergon para progreso');