// role-toggle.js
document.addEventListener('DOMContentLoaded', function() {
    // Verificar si existe el botón de cambio de rol
    const roleToggleBtn = document.getElementById('roleToggle'); // Cambiado a 'roleToggle'
    
    if (roleToggleBtn) {
        // Verificar el rol actual en localStorage o establecer por defecto 'usuario'
        let currentRole = localStorage.getItem('currentRole') || 'usuario';
        
        // Aplicar el rol actual al cargar la página
        applyRoleTheme(currentRole);
        updateButtonText(roleToggleBtn, currentRole);
        
        // Agregar evento de clic al botón
        roleToggleBtn.addEventListener('click', function() {
            // Alternar entre roles
            currentRole = (currentRole === 'usuario') ? 'admin' : 'usuario';
            
            // Aplicar el nuevo rol
            applyRoleTheme(currentRole);
            updateButtonText(roleToggleBtn, currentRole);
            
            // Guardar en localStorage
            localStorage.setItem('currentRole', currentRole);
            
            // Mostrar notificación
            showRoleChangeNotification(currentRole);
        });
    }
    
    // Función para aplicar el tema según el rol
    function applyRoleTheme(role) {
        // Eliminar clases anteriores
        document.body.classList.remove('role-usuario', 'role-admin');
        
        // Añadir la clase correspondiente
        if (role === 'admin') {
            document.body.classList.add('role-admin');
        }
        
        // Clase específica para debugging
        document.body.setAttribute('data-role', role);
    }
    
    // Función para actualizar el texto del botón
    function updateButtonText(button, role) {
        const nextRole = (role === 'usuario') ? 'Admin' : 'Usuario';
        const roleIcon = role === 'admin' ? '🔧' : '👤';
        
        // Actualizar contenido del botón
        button.querySelector('.role-icon').textContent = roleIcon;
        button.querySelector('.role-text').textContent = `Cambiar a ${nextRole}`;
        
        // Añadir clase activa para estilos
        if (role === 'admin') {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
        
        // Actualizar título
        button.setAttribute('title', `Modo actual: ${role === 'usuario' ? 'Usuario' : 'Administrador'}`);
    }
    
    // Función para mostrar notificación de cambio
    function showRoleChangeNotification(role) {
        // Eliminar notificación anterior si existe
        const existingNotification = document.querySelector('.role-notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Crear nueva notificación
        const notification = document.createElement('div');
        notification.className = `role-notification`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${role === 'admin' ? '🔧' : '👤'}</span>
                <span>Modo ${role === 'usuario' ? 'Usuario' : 'Administrador'} activado</span>
            </div>
        `;
        
        // Añadir estilos inline para la notificación
        notification.style.cssText = `
            position: fixed;
            top: 70px;
            right: 20px;
            background: ${role === 'admin' ? '#16213e' : '#fefef9'};
            color: ${role === 'admin' ? '#e6e6e6' : '#4f4e4e'};
            padding: 12px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px ${role === 'admin' ? 'rgba(0, 0, 0, 0.3)' : 'rgba(0, 0, 0, 0.1)'};
            border: 1px solid ${role === 'admin' ? '#393e46' : '#eeeeee'};
            font-family: 'Inter', sans-serif;
            font-size: 14px;
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 9999;
            transform: translateY(-20px);
            opacity: 0;
            transition: transform 0.3s ease, opacity 0.3s ease;
        `;
        
        // Añadir al cuerpo
        document.body.appendChild(notification);
        
        // Mostrar con animación
        setTimeout(() => {
            notification.style.transform = 'translateY(0)';
            notification.style.opacity = '1';
        }, 10);
        
        // Ocultar después de 2 segundos
        setTimeout(() => {
            notification.style.transform = 'translateY(-20px)';
            notification.style.opacity = '0';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 2000);
    }
});