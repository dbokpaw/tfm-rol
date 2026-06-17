/* Script para la funcionalidad del formulario de compra con cantidades por libro */

class PurchaseForm {
    constructor() {
        this.bookCheckboxes = document.querySelectorAll('.book-checkbox');          //Obtenemos así todos los checkboxes de los libros, podemos seleccionar o deseleccionarlos
        this.quantityInputs = document.querySelectorAll('.quantity-input');         //Esto es para controlar la cantidad de libros que se van a comprar
        this.decrementBtns = document.querySelectorAll('.quantity-btn.decrement');  //Reducir en uno la cantidad de libro que toque
        this.incrementBtns = document.querySelectorAll('.quantity-btn.increment');  //Aumenta en uno lo mismo
        this.summaryItems = document.getElementById('summaryItems');                //Obtiene el contenedor donde se muestran los items del resumen, ie muestra la lista de libros seleccionados en el resumen de la compra
        this.precioTotal = document.getElementById('precioTotal');                  //Obbtiene el precio total
        this.form = document.getElementById('purchaseForm');                        //Obtiene el formulario principal de compra para manejar el envío etc
        this.orderSummary = document.querySelector('.order-summary');               //Obtiene el contenedor del resumen del pedido, la selección visual del resumen
        
        // Elementos para los nuevos campos
        this.nombreInput = document.getElementById('nombre'); 
        this.edadInput = document.getElementById('edad');
        this.codigoPostalInput = document.getElementById('codigo_postal');
        this.colectivoSelect = document.getElementById('colectivo');
        this.emailInput = document.getElementById('email');
        this.helpBtn = document.querySelector('.help-btn');
        
        // Seleccionar ambos botones de edad
        this.decrementEdadBtn = document.querySelector('.number-btn.decrement');
        this.incrementEdadBtn = document.querySelector('.number-btn.increment');
        
        this.submitBtn = this.form ? this.form.querySelector('button[type="submit"]') : null; //Esto es para verificar si existe el formulario, por un lado. Luego busca un botón con el atributo submit dentro del formulario. Si no existe, se da valor null por defecto
        
        this.libros = {
            'as_chalk_fades_away': { precio: 19.99, nombre: 'As chalk fades away' },
            'forget_me_nots': { precio: 14.50, nombre: 'Forget me nots' },
            'why_didnt_you_stop_me': { precio: 7.99, nombre: 'Why didn\'t you stop me?' },
            'simpatia_mujer_ficticia': { precio: 12.99, nombre: 'Simpatía por la mujer ficticia' }
        };
        
        this.init(); //Llama al método init, un método de inicialización justo después de configurar todas las propiedades del objeto
    }
    
    init() {
        this.initializeFields();    // Esto resetea el estado
        this.bindEvents();          // Conecta eventos
        this.updateSummary();       // Muestra los datos iniciales
        this.setupNewFields();      // Configura extras del ej4
    }
    
    initializeFields() {
        // 1. Al cargarse la página se inicialice el cuadro de texto de edad con el valor 21.
        if (this.edadInput) {
            this.edadInput.value = 21;
            this.updateEdadButtonStates();  //Indica que hay botones relacionados con la edad que necesitan actualizar su estado basándose en el valor actual del campo de edad
        }
        
        // 2. Al cargarse la página se inicialice el cuadro de texto del código postal con el valor 00000.
        if (this.codigoPostalInput) {
            this.codigoPostalInput.value = '00000';
        }
    }
    
    bindEvents() {
        // Eventos para los checkboxes de libros
        this.bookCheckboxes.forEach(checkbox => {                                               //Array con los checkboxes, itera sobre cada checkbox
            checkbox.addEventListener('change', () => this.handleBookSelection(checkbox));      //Cuando cambia el estado del checkbox, llama al método handleBookSelection que recibe el checkbox donde se ha hecho click
        });
        
        // Eventos para los botones de cantidad
        this.decrementBtns.forEach(btn => {
            btn.addEventListener('click', () => this.handleQuantityChange(btn, -1));
        });
        
        this.incrementBtns.forEach(btn => {
            btn.addEventListener('click', () => this.handleQuantityChange(btn, 1));
        });
        
        // Validación del formulario antes de enviar
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.enviar(e));
        }
        
        // Reset del formulario
        if (this.form) {
            this.form.addEventListener('reset', () => this.resetFormulario());
        }
        
        // Interceptar clic en botón de submit
        if (this.submitBtn) {
            this.submitBtn.addEventListener('click', (e) => {
                if (this.form) {
                    e.preventDefault();
                    this.enviar(e);
                }
            });
        }
    }
    
    setupNewFields() {
        // Configurar el botón de ayuda para el nombre
        if (this.helpBtn) {
            this.helpBtn.addEventListener('click', () => this.solicitarNombreCompleto());
        }
        
        // Configurar botones de incremento/decremento de edad
        if (this.decrementEdadBtn) {
            this.decrementEdadBtn.addEventListener('click', () => this.decrementarEdad());
        }
        
        if (this.incrementEdadBtn) {
            this.incrementEdadBtn.addEventListener('click', () => this.incrementarEdad());
        }
        
        // Validar código postal al salir del campo
        if (this.codigoPostalInput) {
            this.codigoPostalInput.addEventListener('blur', () => this.validarCodigoPostal());
        }
        
        // Validar longitud del nombre mientras se escribe
        if (this.nombreInput) {
            this.nombreInput.addEventListener('input', () => this.validarLongitudNombre());
        }
        
        // Validar edad cuando cambia
        if (this.edadInput) {
            this.edadInput.addEventListener('input', () => {
                this.updateEdadButtonStates();
                this.validarEdad();
            });
        }
        
        // Recalcular descuentos cuando cambie el colectivo
        if (this.colectivoSelect) {
            this.colectivoSelect.addEventListener('change', () => this.updateSummary());
        }
        
        // Establecer foco en el campo de nombre al cargar
        setTimeout(() => {
            if (this.nombreInput) {
                this.nombreInput.focus();
            }
        }, 100);
    }
    
    // Funciones para los nuevos campos
    
    solicitarNombreCompleto() {
        const nombre = prompt("Por favor, introduce tu nombre:", "");
        const apellidos = prompt("Por favor, introduce tus apellidos:", "");
        
        if (nombre && apellidos) {
            const nombreCompleto = `${nombre} ${apellidos}`;
            if (nombreCompleto.length <= 20) {
                this.nombreInput.value = nombreCompleto;
            } else {
                alert("El nombre completo no puede superar los 20 caracteres. Se usará solo el nombre.");
                this.nombreInput.value = nombre.substring(0, 20);
            }
        } else if (nombre) {
            this.nombreInput.value = nombre.substring(0, 20);
        }
    }
    
    incrementarEdad() {
        if (this.edadInput) {
            let edad = parseInt(this.edadInput.value) || 0;
            if (edad < 120) {
                this.edadInput.value = edad + 1;
                this.updateEdadButtonStates();
            }
        }
    }
    
    decrementarEdad() {
        if (this.edadInput) {
            let edad = parseInt(this.edadInput.value) || 0;
            // 4. Como el formulario es sólo para mayores de edad, se requiere que no se pueda disminuir el cuadro de edad por debajo de 18.
            if (edad > 18) {
                this.edadInput.value = edad - 1;
                this.updateEdadButtonStates();
            } else {
                this.mostrarNotificacion("Edad mínima", "La edad mínima permitida es 18 años.");
            }
        }
    }
    
    updateEdadButtonStates() {
        if (!this.edadInput || !this.decrementEdadBtn || !this.incrementEdadBtn) return; //Esto verifica que existan 3 elem dom antes de seguir, por si acaso vaya
        
        const edad = parseInt(this.edadInput.value) || 0; //Para obtener el valor númerico del campo de edad. Si no es un núm válido se usa el cero como por defecto
        
        // Deshabilitar botón "-" si la edad es 18 o menos
        this.decrementEdadBtn.disabled = edad <= 18;
        
        // Deshabilitar botón "+" si la edad es 120 o más
        this.incrementEdadBtn.disabled = edad >= 120;
    }
    
    validarEdad() {
        if (!this.edadInput) return true;
        
        const edad = parseInt(this.edadInput.value) || 0;
        
        if (edad < 18) {
            this.mostrarErrorCampo(this.edadInput, "Debes ser mayor de edad (18 años o más)");
            return false;
        }
        
        this.limpiarErrorCampo(this.edadInput);
        return true;
    }
    
    validarCodigoPostal() {
        if (!this.codigoPostalInput) return true;
        
        const cp = this.codigoPostalInput.value.trim();
        let esValido = true;
        let mensaje = "";
        
        // 9. Antes de enviar los datos del formulario se requiere comprobar que el código postal contiene exactamente cinco caracteres. Si no es así, lo notificará al usuario y pondrá el foco en ese control y lo seleccionará. 
        if (cp.length !== 5) {
            esValido = false;
            mensaje = "El código postal debe tener exactamente 5 caracteres.";
        }
        // 10. Se requiere comprobar que en el código postal sólo haya dígitos. Si no es así, lo notificará al usuario y pondrá el foco en ese control y lo seleccionará.  
        else if (!/^\d+$/.test(cp)) {
            esValido = false;
            mensaje = "El código postal solo puede contener dígitos (0-9).";
        }
        
        if (!esValido) {
            this.mostrarErrorCampo(this.codigoPostalInput, mensaje);    //Muestra mensaje de error
            this.codigoPostalInput.focus();                             //Ponemos el cursor en este campo
            this.codigoPostalInput.select();                            //Con esto seleccionamos todo el texto para que sea fácil borrar
            return false;                                               //Salimos de la función e indicamos que hubo un error
        }
        
        this.limpiarErrorCampo(this.codigoPostalInput); //Quitamos cualquier error previo
        return true;
    }
    
    validarEmail() {
        if (!this.emailInput) return true;
        
        const email = this.emailInput.value.trim();
        // 11. Se requiere comprobar que el mail de contacto sea del dominio “ucm.es”. Si no es así, lo notificará al usuario y pondrá el foco en ese control. 
        if (email && !email.endsWith('@ucm.es')) {
            this.mostrarErrorCampo(this.emailInput, "El email debe ser del dominio 'ucm.es'");
            this.emailInput.focus();
            this.emailInput.select();
            return false;
        }
        
        this.limpiarErrorCampo(this.emailInput);
        return true;
    }
    
    validarLongitudNombre() {
        if (!this.nombreInput) return;
        
        const nombre = this.nombreInput.value;
        if (nombre.length > 20) {
            this.nombreInput.value = nombre.substring(0, 20);
            this.mostrarNotificacion(
                "Límite de caracteres",
                "El nombre no puede superar los 20 caracteres."
            );
        }
    }
    
    // 12. Se requiere establecer una serie de descuentos sobre el precio final de acuerdo con el colectivo seleccionado, de la siguiente forma: si es “Estudiante” 5%, “PDI” 10% y “PAS” 15%.
    getDescuentoPorColectivo() {
        if (!this.colectivoSelect || !this.colectivoSelect.value) return 0;
        
        const descuentos = {
            'estudiante': 5,
            'pdi': 10,
            'pas': 15
        };
        
        return descuentos[this.colectivoSelect.value] || 0;
    }
    
    aplicarDescuento(precioTotal) {
        const descuentoPorcentaje = this.getDescuentoPorColectivo();
        if (descuentoPorcentaje === 0) return precioTotal;
        
        const descuento = precioTotal * (descuentoPorcentaje / 100);
        return precioTotal - descuento;
    }
    
    // Métodos existentes 
    
    handleBookSelection(checkbox) {
        const libroId = checkbox.getAttribute('data-libro');
        const bookOption = checkbox.closest('.book-option');
        const quantityControls = bookOption.querySelector('.book-quantity-controls');
        
        if (checkbox.checked) {
            bookOption.classList.add('selected');
            quantityControls.classList.remove('hidden');
            this.updateButtonStates(libroId);
        } else {
            bookOption.classList.remove('selected');
            quantityControls.classList.add('hidden');
            // Resetear cantidad a 1 cuando se deselecciona
            const quantityInput = bookOption.querySelector('.quantity-input');
            quantityInput.value = 1;
            this.updateSubtotal(libroId);
        }
        
        this.updateSummary();
        this.updateShippingInfo();
    }
    
    handleQuantityChange(btn, change) {
        const libroId = btn.getAttribute('data-libro');
        const quantityInput = document.querySelector(`.quantity-input[data-libro="${libroId}"]`);
        let currentQuantity = parseInt(quantityInput.value);
        let newQuantity = currentQuantity + change;
        
        // Validar límites
        if (newQuantity >= 1 && newQuantity <= 10) {
            quantityInput.value = newQuantity;
            this.updateSubtotal(libroId);
            this.updateSummary();
            this.updateShippingInfo();
            this.updateButtonStates(libroId);
        }
    }
    
    updateSubtotal(libroId) {
        const quantityInput = document.querySelector(`.quantity-input[data-libro="${libroId}"]`);
        const subtotalSpan = document.querySelector(`.quantity-subtotal span[data-libro="${libroId}"]`);
        const precio = this.libros[libroId].precio;
        const cantidad = parseInt(quantityInput.value);
        const subtotal = precio * cantidad;
        
        subtotalSpan.textContent = subtotal.toFixed(2);
    }
    
    updateButtonStates(libroId) {
        const quantityInput = document.querySelector(`.quantity-input[data-libro="${libroId}"]`);
        const decrementBtn = document.querySelector(`.decrement[data-libro="${libroId}"]`);
        const incrementBtn = document.querySelector(`.increment[data-libro="${libroId}"]`);
        const currentQuantity = parseInt(quantityInput.value);
        
        if (decrementBtn) decrementBtn.disabled = currentQuantity <= 1;
        if (incrementBtn) incrementBtn.disabled = currentQuantity >= 10;
    }
    
    updateSummary() {
        // Limpiar el resumen
        this.summaryItems.innerHTML = '';
        
        let subtotal = 0;
        let hasItems = false;
        
        // Revisar cada libro
        Object.keys(this.libros).forEach(libroId => {
            const checkbox = document.querySelector(`.book-checkbox[data-libro="${libroId}"]`);
            const quantityInput = document.querySelector(`.quantity-input[data-libro="${libroId}"]`);
            
            if (checkbox && checkbox.checked) {
                hasItems = true;
                const cantidad = parseInt(quantityInput.value);
                const precio = this.libros[libroId].precio;
                const itemSubtotal = precio * cantidad;
                subtotal += itemSubtotal;
                
                const itemDiv = document.createElement('div');
                itemDiv.className = 'summary-item';
                itemDiv.innerHTML = `
                    <span class="summary-item-name">${this.libros[libroId].nombre}</span>
                    <span class="summary-item-quantity">x${cantidad}</span>
                    <span class="summary-item-price">€${itemSubtotal.toFixed(2)}</span>
                `;
                this.summaryItems.appendChild(itemDiv);
            }
        });
        
        if (!hasItems) {
            this.summaryItems.innerHTML = '<p class="empty-summary">No hay libros seleccionados</p>';
            this.orderSummary.classList.remove('has-items');
            this.precioTotal.textContent = `€0.00`;
            return;
        }
        
        this.orderSummary.classList.add('has-items');
        
        // Calcular descuento según colectivo
        const descuentoPorcentaje = this.getDescuentoPorColectivo();
        const totalConDescuento = this.aplicarDescuento(subtotal);
        const descuentoAplicado = subtotal - totalConDescuento;
        
        // Mostrar descuento si aplica
        if (descuentoAplicado > 0) {
            const descuentoDiv = document.createElement('div');
            descuentoDiv.className = 'summary-descuento';
            descuentoDiv.innerHTML = `
                <span class="summary-descuento-label">Descuento (${descuentoPorcentaje}%):</span>
                <span class="summary-descuento-value">-€${descuentoAplicado.toFixed(2)}</span>
            `;
            this.summaryItems.appendChild(descuentoDiv);
        }
        
        // Actualizar el total
        this.precioTotal.textContent = `€${totalConDescuento.toFixed(2)}`;
    }
    
    updateShippingInfo() {
        const total = this.getTotalPrice();
        const formInfo = document.querySelector('.form-info');
        
        if (!formInfo) return;
        
        // Quitar clases anteriores
        formInfo.classList.remove('envio-gratis', 'envio-pago');
        
        // Añadir clase según el total
        if (total >= 25) {
            formInfo.classList.add('envio-gratis');
        } else if (total > 0) {
            formInfo.classList.add('envio-pago');
        }
    }
    
    getTotalPrice() {
        let total = 0;
        
        Object.keys(this.libros).forEach(libroId => {
            const checkbox = document.querySelector(`.book-checkbox[data-libro="${libroId}"]`);
            const quantityInput = document.querySelector(`.quantity-input[data-libro="${libroId}"]`);
            
            if (checkbox && checkbox.checked) {
                const cantidad = parseInt(quantityInput.value);
                const precio = this.libros[libroId].precio;
                total += precio * cantidad;
            }
        });
        
        // Aplicar descuento
        return this.aplicarDescuento(total);
    }
    
    // 6. Se requiere realizar algunas comprobaciones antes de enviar el formulario. Para empezar, se requiere implementar una función enviar() que mostrará un cuadro de confirmación al usuario para que confirme (o no) que lo quiere enviar. 
    enviar(e) {
        e.preventDefault();
        
        // Primero hay que validar todo el formulario
        if (!this.validarFormularioCompleto()) {
            return false;
        }
        
        // Esto muestra el cuadro de confirmación
        const confirmacion = confirm(
            "¿Estás segura/o/e de que quieres enviar el formulario?\n\n" +
            "Por favor, revisa que todos los datos sean correctos antes de continuar."
        );
        
        if (confirmacion) {
            // Si el usuario confirma, se envía el formulario
            this.form.submit();
        }
        
        return confirmacion;
    }
    
    /* ERRORES */
    validarFormularioCompleto() {
        let errores = [];
        
        // Validamos selección de libros
        let hasSelectedBooks = false;
        this.bookCheckboxes.forEach(checkbox => {
            if (checkbox.checked) {
                hasSelectedBooks = true;
            }
        });
        
        if (!hasSelectedBooks) {
            errores.push('Por favor, selecciona al menos un libro');
        }
        
        // 7. Antes de enviar los datos del formulario se requiere que se haya seleccionado una opción en los botones de radio de sexo. En el caso de no haberlo seleccionado se requiere informar al usuario e impedir el envío de los datos. 
        const sexoSeleccionado = this.form.querySelector('input[name="sexo"]:checked');
        if (!sexoSeleccionado) {
            errores.push('Por favor, selecciona tu sexo');
        }
        
        // 8. Antes de enviar los datos del formulario se requiere que se haya seleccionado una opción en la lista desplegable colectivo. En el caso de no haberlo seleccionado se requiere informar al usuario e impedir el envío de los datos. 
        if (this.colectivoSelect && (!this.colectivoSelect.value || this.colectivoSelect.value === '')) {
            errores.push('Por favor, selecciona un colectivo');
        }
        
        // 9-10. Valida el código postal según los 5c y que solo haya dígitos
        if (!this.validarCodigoPostal()) {
            errores.push('El código postal no es válido');
        }
        
        // 11. Valida el correo para que sea del dominio especificado
        if (!this.validarEmail()) {
            errores.push('El email debe ser del dominio @ucm.es');
        }
        
        // Valida la edad para que sea mínimo 18
        if (!this.validarEdad()) {
            errores.push('Debes ser mayor de edad (18 años o más)');
        }
        
        // Valida los campos requeridos básicos
        const camposRequeridos = ['nombre', 'direccion', 'telefono'];
        camposRequeridos.forEach(campoName => {
            const campo = this.form.querySelector(`[name="${campoName}"]`);
            if (campo && !campo.value.trim()) {
                const label = campo.previousElementSibling?.textContent?.replace('*', '').trim() || 
                             campo.name.replace('_', ' ');
                errores.push(`${label} es obligatorio`);
            }
        });
        
        if (errores.length > 0) {
            this.mostrarError(errores.join('<br>'));
            return false;
        }
        
        return true;
    }
    
    mostrarError(mensaje) {
        this.removerErrores();
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.innerHTML = mensaje;
        
        this.form.parentNode.insertBefore(errorDiv, this.form);
        
        // Hacer scroll hasta el error
        errorDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.classList.add('fade-out');
                setTimeout(() => {
                    if (errorDiv.parentNode) {
                        errorDiv.parentNode.removeChild(errorDiv);
                    }
                }, 300);
            }
        }, 8000);
    }
    
    mostrarErrorCampo(campo, mensaje) {
        this.limpiarErrorCampo(campo);
        
        const errorSpan = document.createElement('span');
        errorSpan.className = 'field-error';
        errorSpan.textContent = mensaje;
        
        campo.parentNode.appendChild(errorSpan);
        campo.classList.add('error');
    }
    
    limpiarErrorCampo(campo) {
        const errorSpan = campo.parentNode.querySelector('.field-error');
        if (errorSpan) {
            errorSpan.remove();
        }
        campo.classList.remove('error');
    }
    
    mostrarNotificacion(titulo, mensaje) {
        // Quitar las notificaciones anteriores
        const notificacionesPrevias = document.querySelectorAll('.notification');
        notificacionesPrevias.forEach(notif => notif.remove());
        
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <div class="notification-header">
                <strong>${titulo}</strong>
                <button class="notification-close">&times;</button>
            </div>
            <div class="notification-body">
                ${mensaje.replace(/\n/g, '<br>')}
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Muestra con animación
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        // Botón para cerrar
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        });
        
        // Auto-cerrar después de 5 segundos
        setTimeout(() => {
            if (notification.parentNode) {
                notification.classList.remove('show');
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.remove();
                    }
                }, 300);
            }
        }, 5000);
    }
    
    removerErrores() {
        const errores = document.querySelectorAll('.error-message');
        errores.forEach(error => error.remove());
        
        const fieldErrors = document.querySelectorAll('.field-error');
        fieldErrors.forEach(error => error.remove());
        
        const errorFields = document.querySelectorAll('.error');
        errorFields.forEach(field => field.classList.remove('error'));
    }
    
    resetFormulario() {
        // Esto para resetear selecciones
        setTimeout(() => {
            // Resetear libros
            this.bookCheckboxes.forEach(checkbox => {
                checkbox.checked = false;
                const libroId = checkbox.getAttribute('data-libro');
                const bookOption = checkbox.closest('.book-option');
                const quantityControls = bookOption.querySelector('.book-quantity-controls');
                const quantityInput = bookOption.querySelector('.quantity-input');
                
                if (bookOption) bookOption.classList.remove('selected');
                if (quantityControls) quantityControls.classList.add('hidden');
                if (quantityInput) quantityInput.value = 1;
                this.updateSubtotal(libroId);
            });
            
            // Reinicializar campos específicos
            this.initializeFields();
            
            // Resetear otros campos
            if (this.colectivoSelect) this.colectivoSelect.value = '';
            
            // Resetear radio buttons de sexo
            const sexoRadios = this.form.querySelectorAll('input[name="sexo"]');
            sexoRadios.forEach(radio => radio.checked = false);
            
            this.updateSummary();
            this.removerErrores();
            
            // Reestablecer foco en el nombre
            if (this.nombreInput) {
                setTimeout(() => this.nombreInput.focus(), 100);
            }
        }, 0);
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    new PurchaseForm();
});