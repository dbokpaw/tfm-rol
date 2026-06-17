document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Iniciando asistentes...');
    
    try {
        // Añadimos al DOM
        if (window.ergon) {
            document.body.appendChild(window.ergon.crear());
            console.log('✅ Ergon añadido');
        }
        
        if (window.hodos) {
            document.body.appendChild(window.hodos.crear());
            console.log('✅ Hodos añadido');
        }
        
        // Esperamos a que todos los métodos estén disponibles
        setTimeout(() => {
            console.log('🔍 Verificando métodos:', {
                ergon: window.ergon ? '✓' : '✗',
                hodos: window.hodos ? '✓' : '✗',
                ergonNotificar: window.ergon && typeof window.ergon.notificarNuevoRegistro === 'function' ? '✓' : '✗',
                hodosGuardar: window.hodos && typeof window.hodos.guardarRegistro === 'function' ? '✓' : '✗'
            });
        }, 500);
        
        // Mensajes de bienvenida
        setTimeout(() => {
            if (window.ergon) window.ergon.hablar('🤖 Hola, soy Ergon', 3000);
        }, 1000);
        
        setTimeout(() => {
            if (window.hodos) window.hodos.hablar('📊 Y yo Hodos', 3000);
        }, 2000);
        
    } catch (error) {
        console.error('❌ Error:', error);
    }
});