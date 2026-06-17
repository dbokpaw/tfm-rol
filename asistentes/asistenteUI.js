// Clase base para los asistentes (versión 2)

class AsistenteUI {
    constructor(nombre, posicion, sprites) {
        console.log(`Construyendo ${nombre}...`);
        this.nombre = nombre;
        this.posicion = posicion;
        this.sprites = sprites || {
            'normal': `data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22200%22%20height%3D%22200%22%3E%3Ccircle%20cx%3D%22100%22%20cy%3D%22100%22%20r%3D%2290%22%20fill%3D%22%234a90e2%22%2F%3E%3Ctext%20x%3D%2270%22%20y%3D%22130%22%20fill%3D%22white%22%20font-size%3D%2280%22%3E${nombre[0]}%3C%2Ftext%3E%3C%2Fsvg%3E`
        };
        this.spriteActual = 'normal';
        this.elemento = null;
        this.imgElement = null;
        this.bocadilloElement = null;
    }
    
    crear() {
        console.log(`Creando elemento para ${this.nombre}`);
        
        this.elemento = document.createElement('div');
        this.elemento.className = `asistente-flotante ${this.posicion}`;
        this.elemento.id = `asistente-${this.nombre.toLowerCase()}`;
        
        this.imgElement = document.createElement('img');
        this.imgElement.src = this.sprites[this.spriteActual];
        this.imgElement.alt = this.nombre;
        this.imgElement.style.width = '100%';
        this.imgElement.style.height = 'auto';
        
        // Manejamos error de carga de imagen por si acaso
        this.imgElement.onerror = () => {
            console.warn(`⚠️ No se pudo cargar sprite de ${this.nombre}, usando fallback`);
            this.imgElement.src = `data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22200%22%20height%3D%22200%22%3E%3Ccircle%20cx%3D%22100%22%20cy%3D%22100%22%20r%3D%2290%22%20fill%3D%22${this.nombre === 'Ergon' ? '%234d82bc' : '%23f3c2ea'}%22%2F%3E%3Ctext%20x%3D%2270%22%20y%3D%22130%22%20fill%3D%22white%22%20font-size%3D%2280%22%3E${this.nombre[0]}%3C%2Ftext%3E%3C%2Fsvg%3E`;
        };
        
        this.bocadilloElement = document.createElement('div');
        this.bocadilloElement.className = 'bocadillo';
        
        this.elemento.appendChild(this.imgElement);
        this.elemento.appendChild(this.bocadilloElement);
        
        // Evento click
        this.elemento.onclick = (e) => {
            e.stopPropagation();
            console.log(`👆 Click en ${this.nombre}`);
            this.onClick();
        };
        
        return this.elemento;
    }
    
    onClick() {
        console.log(`Click en ${this.nombre} - implementar en subclase`);
    }
    
    cambiarSprite(nuevoSprite) {
        if (this.sprites && this.sprites[nuevoSprite]) {
            this.spriteActual = nuevoSprite;
            this.imgElement.src = this.sprites[nuevoSprite];
        }
    }
    
    // IMPORTANTE !! Esto es para aceptar tanto string como elemento DOM
    hablar(contenido, tiempo = 3000) {
        // Limpiamos el bocadillo
        this.bocadilloElement.innerHTML = '';
        
        if (typeof contenido === 'string') {
            this.bocadilloElement.innerHTML = contenido;
        } else if (contenido instanceof HTMLElement) {
            this.bocadilloElement.appendChild(contenido);
        }
        
        // Limpiamos cualquier timeout pendiente, básicamente para evitar ejecuciones si se nos van las manos con el clic o se cierra algo
        if (this._tiempoOut) {
            clearTimeout(this._tiempoOut);
            this._tiempoOut = null;
        }
        
        // Detectamos elementos interactivos
        const tieneInteractivos = this.bocadilloElement.querySelector('button, select, input, textarea, form, [onclick]');
        
        // Siempre visible
        this.bocadilloElement.style.opacity = '1';
        this.bocadilloElement.style.pointerEvents = 'all';
        
        console.log(`${this.nombre} dice (interactivo: ${!!tieneInteractivos})`);
        
        // Solo ocultamos automáticamente en caso de que no tenga interactivos → evitamos el cierre ese raro de la versión 1
        if (!tieneInteractivos && tiempo > 0) {
            this._tiempoOut = setTimeout(() => {
                this.callar();
            }, tiempo);
        }
    }

    callar() {
        // Limpiamos timeout pendiente otra vez
        if (this._tiempoOut) {
            clearTimeout(this._tiempoOut);
            this._tiempoOut = null;
        }
        
        this.bocadilloElement.style.opacity = '0';
        this.bocadilloElement.style.pointerEvents = 'none';
        this.cambiarSprite('normal');
    }
    
    pensando() {
        this.bocadilloElement.innerHTML = '<div class="indicador-escritura"><span></span><span></span><span></span></div>';
        this.bocadilloElement.style.opacity = '1';
        this.cambiarSprite('pensando');
    }
    
    callar() {
        this.bocadilloElement.style.opacity = '0';
        this.bocadilloElement.style.pointerEvents = 'none';
        this.cambiarSprite('normal');
    }
}

// Funciones API VITAAAAAAL !!!!!!
async function llamarAPI(endpoint, datos = {}) {
    const baseURL = 'http://127.0.0.1:5000';
    const url = `${baseURL}/api/${endpoint}`;
    
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos)
        });
        return await response.json();
    } catch (error) {
        console.error('❌ Error:', error);
        return { error: true, mensaje: error.message };
    }
}

async function obtenerAPI(endpoint) {
    const baseURL = 'http://127.0.0.1:5000';
    try {
        const response = await fetch(`${baseURL}/api/${endpoint}`);
        if (!response.ok) return [];
        return await response.json();
    } catch (error) {
        console.error('❌ Error GET:', error);
        return [];
    }
}

