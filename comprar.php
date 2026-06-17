<?php
// Incluir la plantilla
require_once 'Plantilla.php';

// Configurar parámetros de la página
$params = array(
    'author' => "Sofía González",
    'page_title' => "Comprar libros — Mi rincón en la web",
    'page_css' => "styles.php",
    'require_login' => true,
    'allowed_roles' => ['Usuario', 'Administrador'],
    'page_specific_js' => "comprar.js"
);

// Crear instancia de la plantilla
$plantilla = new Plantilla($params);

// Contenido específico de la página comprar.php
$contenido = '
    <img src="img/separadorsuerte.png" alt="Encabezado" class="header">

    <h1>𝓛𝓲𝓫𝓻𝓸𝓼 & <strong>BOOKS</strong> AVAILABLE (that sounds overly <em>c̲o̲m̲m̲e̲r̲c̲i̲a̲l̲</em> .ᐣ ) ———— feels like <strong>𝐬𝐭𝐨𝐫𝐲𝐭𝐞𝐥𝐥𝐢𝐧𝐠</strong></h1>

    <!-- Sección de libros disponibles -->
    <section class="books-gallery">
        <!-- As chalk fades away -->
        <article class="book-card" data-category="ficcion">
            <div class="book-image">
                <img src="img/Portada ACFA A5300.png" alt="As chalk fades away">
            </div>
            <div class="book-content">
                <h3>As chalk fades away</h3>
                <p class="book-description">Seo Jin ha perdido todo: su casa en Gangnam, su estatus, a su marido... Con tal revés, marcha con sus hijos de regreso a su hogar de la infancia, Ansan. Allí debe reconstruir su vida con la sorpresa de que quien lo significó todo para ella y a quien hirió profundamente continúa en su pueblo y ejerce ahora de maestra de sus hijos.</p>
                <div class="book-details">
                    <span class="book-genre">Ficción contemporánea · Romance</span>
                    <span class="book-pages">500 páginas</span>
                </div>
            </div>
        </article>

        <!-- Forget me nots -->
        <article class="book-card" data-category="ficcion">
            <div class="book-image">
                <img src="img/forget me nots.png" alt="Forget me nots">
            </div>
            <div class="book-content">
                <h3>Forget me nots</h3>
                <p class="book-description">Cuando Hye Ran abandona el piso, Starling se ve obligada a convivir con Seung Hee, la única persona con la que jamás ha logrado llevarse del todo bien. La rutina compartida pronto se convierte en un campo de batalla donde los sentimientos enterrados salen a la superficie. Pero Starling esconde algo que no puede confesar: la enfermedad Hanahaki florece en su pecho.</p>
                <div class="book-details">
                    <span class="book-genre">Romance · Fantasía</span>
                    <span class="book-pages">200 páginas</span>
                </div>
            </div>
        </article>

        <!-- Why didn\'t you stop me? -->
        <article class="book-card" data-category="ficcion">
            <div class="book-image">
                <img src="img/Why didnt you stop me Portada.png" alt="Why didn\'t you stop me?">
            </div>
            <div class="book-content">
                <h3>Why didn\'t you stop me?</h3>
                <p class="book-description">Charlotte y Seo Jin lo perdieron todo el día en que los mutantes se declararon como amenaza. Con la posibilidad de cambiar el curso de aquel trágico día, la líder mutante busca la ayuda de la causante de la tragedia.</p>
                <div class="book-details">
                    <span class="book-genre">Ciencia ficción</span>
                    <span class="book-pages">50 páginas</span>
                </div>
            </div>
        </article>

        <!-- Simpatía por la mujer ficticia -->
        <article class="book-card" data-category="ficcion">
            <div class="book-image">
                <img src="img/sympathy for lady fiction 3.png" alt="Simpatía por la mujer ficticia">
            </div>
            <div class="book-content">
                <h3>Simpatía por la mujer ficticia</h3>
                <p class="book-description">Irene es una escritora fantasma que recibe el encargo de escribir el final de una popular saga de misterio. Tras un bloqueo creativo, descubre que el personaje principal ha cobrado vida por arte de magia: Joy.</p>
                <div class="book-details">
                    <span class="book-genre">Fantasía · Romance · Misterio</span>
                    <span class="book-pages">100 páginas</span>
                </div>
            </div>
        </article>

        <!-- Próximos lanzamientos -->
        <article class="book-card upcoming" data-category="proximamente">
            <div class="book-image">
                <img src="img/Portada LPDBH.png" alt="Próximo lanzamiento">
            </div>
            <div class="book-content">
                <h3>La parábola de la buena hija</h3>
                <p class="book-description">Novela en proceso —Xanthe entiende Hallasan. Es capaz de ver sus costuras, su estrategia, la forma en que se mantiene. Por eso al Diwe actual le convence la opción de Xanthe como sucesora, por eso decidió que ella debía ser quien se embarcase en el Galaxy Rail... Porque vender una imagen de diplomacia es la mejor tapadera para el enfrentamiento velado con quienes se oponen a su régimen de gobierno.</p>
                <div class="book-details">
                    <span class="book-genre">Ciencia ficción</span>
                    <span class="book-pages">Próximamente</span>
                </div>
            </div>
        </article>
    </section>

    <!-- Formulario de compra -->
    <section class="purchase-form-section">
        <div class="form-header">
            <h2>Formulario de compra</h2>
            <p>Completa tus datos para adquirir mis libros</p>
        </div>

        <form action="procesarCompra.php" method="POST" class="purchase-form" id="purchaseForm">
            
            <!-- Info del comprador -->
            <fieldset class="form-fieldset">
                <legend class="form-legend">Información personal</legend>
                
                <!-- Nombre del comprador con botón de ayuda -->
                <div class="form-row">
                    <div class="form-group">
                        <label for="nombre" class="form-label">Nombre del comprador *</label>
                        <div class="input-with-help">
                            <input type="text" id="nombre" name="nombre" class="form-input" 
                                   maxlength="20" required autofocus
                                   placeholder="Tu nombre completo">
                            <button type="button" class="help-btn" title="Ayuda para el nombre" 
                                    onclick="mostrarAyudaNombre()">?</button>
                        </div>
                        <span class="form-hint">Máximo 20 caracteres</span>
                    </div>
                </div>

                <!-- Edad con botones de incremento y decremento -->
                <div class="form-row">
                    <div class="form-group">
                        <label for="edad" class="form-label">Edad *</label>
                        <div class="number-controls">
                            <button type="button" class="number-btn decrement" onclick="decrementarEdad()">-</button>
                            <input type="number" id="edad" name="edad" class="form-input number-input" 
                                   required min="1" max="120" value="18">
                            <button type="button" class="number-btn increment" onclick="incrementarEdad()">+</button>
                        </div>
                        <span class="form-hint">Edad entre 1 y 120 años</span>
                    </div>
                </div>

                <!-- Código postal en su propia línea -->
                <div class="form-row">
                    <div class="form-group">
                        <label for="codigo_postal" class="form-label">Código Postal *</label>
                        <input type="text" id="codigo_postal" name="codigo_postal" class="form-input" 
                               maxlength="5" required pattern="[0-9]{5}"
                               placeholder="12345">
                        <span class="form-hint">5 dígitos</span>
                    </div>
                </div>

                <!-- Sexo (con los radio buttons ojo) -->
                <div class="form-row">
                    <div class="form-group">
                        <span class="form-label">Sexo *</span>
                        <div class="radio-group">
                            <label class="radio-label">
                                <input type="radio" name="sexo" value="hombre" required>
                                <span class="radio-custom"></span>
                                <span class="radio-text">Hombre</span>
                            </label>
                            <label class="radio-label">
                                <input type="radio" name="sexo" value="mujer">
                                <span class="radio-custom"></span>
                                <span class="radio-text">Mujer</span>
                            </label>
                            <label class="radio-label">
                                <input type="radio" name="sexo" value="otro">
                                <span class="radio-custom"></span>
                                <span class="radio-text">Otro</span>
                            </label>
                        </div>
                    </div>
                </div>

                <!-- Colectivo (con lista desplegable) -->
                <div class="form-row">
                    <div class="form-group">
                        <label for="colectivo" class="form-label">Colectivo *</label>
                        <select id="colectivo" name="colectivo" class="form-select" required>
                            <option value="" selected disabled>Seleccione un colectivo</option>
                            <option value="estudiante">Estudiante</option>
                            <option value="pdi">PDI</option>
                            <option value="pas">PAS</option>
                        </select>
                        <span class="form-hint">Seleccione su colectivo</span>
                    </div>
                </div>

                <!-- Dirección de envío -->
                <div class="form-row">
                    <div class="form-group full-width">
                        <label for="direccion" class="form-label">Dirección de envío *</label>
                        <input type="text" id="direccion" name="direccion" class="form-input" 
                               maxlength="50" required
                               placeholder="Calle, número, ciudad, código postal">
                        <span class="form-hint">Máximo 50 caracteres</span>
                    </div>
                </div>

                <!-- Email y teléfono -->
                <div class="form-row">
                    <div class="form-group">
                        <label for="email" class="form-label">Email *</label>
                        <input type="email" id="email" name="email" class="form-input" 
                               required
                               placeholder="tu@email.com">
                        <span class="form-hint">Email válido requerido</span>
                    </div>
                    
                    <div class="form-group">
                        <label for="telefono" class="form-label">Teléfono *</label>
                        <input type="tel" id="telefono" name="telefono" class="form-input" 
                               pattern="[0-9]{9}" required
                               placeholder="123456789">
                        <span class="form-hint">9 dígitos sin espacios</span>
                    </div>
                </div>
            </fieldset>

            <!-- Selección de productos -->
            <fieldset class="form-fieldset">
                <legend class="form-legend">Selección de libros</legend>
                
                <div class="books-selection">
                    <!-- As chalk fades away -->
                    <div class="book-option">
                        <div class="book-selection-header">
                            <label class="checkbox-label">
                                <input type="checkbox" name="libros[as_chalk_fades_away][seleccionado]" value="1" 
                                       data-precio="19.99" class="book-checkbox" data-libro="as_chalk_fades_away">
                                <span class="checkbox-custom"></span>
                                <span class="book-option-info">
                                    <strong>As chalk fades away</strong>
                                    <span class="book-option-details">Ficción contemporánea · 500 páginas · €19.99</span>
                                </span>
                            </label>
                        </div>
                        <div class="book-quantity-controls hidden">
                            <label class="quantity-label">Cantidad:</label>
                            <div class="quantity-controls">
                                <button type="button" class="quantity-btn decrement" data-libro="as_chalk_fades_away">-</button>
                                <input type="number" name="libros[as_chalk_fades_away][cantidad]" 
                                       class="form-input quantity-input" value="1" 
                                       min="1" max="10" readonly data-libro="as_chalk_fades_away">
                                <button type="button" class="quantity-btn increment" data-libro="as_chalk_fades_away">+</button>
                            </div>
                            <span class="quantity-subtotal">Subtotal: €<span data-libro="as_chalk_fades_away">19.99</span></span>
                        </div>
                    </div>
                    
                    <!-- Forget me nots -->
                    <div class="book-option">
                        <div class="book-selection-header">
                            <label class="checkbox-label">
                                <input type="checkbox" name="libros[forget_me_nots][seleccionado]" value="1" 
                                       data-precio="14.50" class="book-checkbox" data-libro="forget_me_nots">
                                <span class="checkbox-custom"></span>
                                <span class="book-option-info">
                                    <strong>Forget me nots</strong>
                                    <span class="book-option-details">Romance · Fantasía · 200 páginas · €14.50</span>
                                </span>
                            </label>
                        </div>
                        <div class="book-quantity-controls hidden">
                            <label class="quantity-label">Cantidad:</label>
                            <div class="quantity-controls">
                                <button type="button" class="quantity-btn decrement" data-libro="forget_me_nots">-</button>
                                <input type="number" name="libros[forget_me_nots][cantidad]" 
                                       class="form-input quantity-input" value="1" 
                                       min="1" max="10" readonly data-libro="forget_me_nots">
                                <button type="button" class="quantity-btn increment" data-libro="forget_me_nots">+</button>
                            </div>
                            <span class="quantity-subtotal">Subtotal: €<span data-libro="forget_me_nots">14.50</span></span>
                        </div>
                    </div>
                    
                    <!-- Why didn\'t you stop me? -->
                    <div class="book-option">
                        <div class="book-selection-header">
                            <label class="checkbox-label">
                                <input type="checkbox" name="libros[why_didnt_you_stop_me][seleccionado]" value="1" 
                                       data-precio="7.99" class="book-checkbox" data-libro="why_didnt_you_stop_me">
                                <span class="checkbox-custom"></span>
                                <span class="book-option-info">
                                    <strong>Why didn\'t you stop me?</strong>
                                    <span class="book-option-details">Ciencia ficción · 50 páginas · €7.99</span>
                                </span>
                            </label>
                        </div>
                        <div class="book-quantity-controls hidden">
                            <label class="quantity-label">Cantidad:</label>
                            <div class="quantity-controls">
                                <button type="button" class="quantity-btn decrement" data-libro="why_didnt_you_stop_me">-</button>
                                <input type="number" name="libros[why_didnt_you_stop_me][cantidad]" 
                                       class="form-input quantity-input" value="1" 
                                       min="1" max="10" readonly data-libro="why_didnt_you_stop_me">
                                <button type="button" class="quantity-btn increment" data-libro="why_didnt_you_stop_me">+</button>
                            </div>
                            <span class="quantity-subtotal">Subtotal: €<span data-libro="why_didnt_you_stop_me">7.99</span></span>
                        </div>
                    </div>
                    
                    <!-- Simpatía por la mujer ficticia -->
                    <div class="book-option">
                        <div class="book-selection-header">
                            <label class="checkbox-label">
                                <input type="checkbox" name="libros[simpatia_mujer_ficticia][seleccionado]" value="1" 
                                       data-precio="12.99" class="book-checkbox" data-libro="simpatia_mujer_ficticia">
                                <span class="checkbox-custom"></span>
                                <span class="book-option-info">
                                    <strong>Simpatía por la mujer ficticia</strong>
                                    <span class="book-option-details">Fantasía · Romance · 100 páginas · €12.99</span>
                                </span>
                            </label>
                        </div>
                        <div class="book-quantity-controls hidden">
                            <label class="quantity-label">Cantidad:</label>
                            <div class="quantity-controls">
                                <button type="button" class="quantity-btn decrement" data-libro="simpatia_mujer_ficticia">-</button>
                                <input type="number" name="libros[simpatia_mujer_ficticia][cantidad]" 
                                       class="form-input quantity-input" value="1" 
                                       min="1" max="10" readonly data-libro="simpatia_mujer_ficticia">
                                <button type="button" class="quantity-btn increment" data-libro="simpatia_mujer_ficticia">+</button>
                            </div>
                            <span class="quantity-subtotal">Subtotal: €<span data-libro="simpatia_mujer_ficticia">12.99</span></span>
                        </div>
                    </div>
                </div>

                <!-- Resumen del pedido -->
                <div class="order-summary">
                    <h3 class="summary-title">Resumen de tu pedido</h3>
                    <div class="summary-items" id="summaryItems">
                        <p class="empty-summary">No hay libros seleccionados</p>
                    </div>
                    <div class="summary-total">
                        <strong>Total: <span id="precioTotal">€0.00</span></strong>
                    </div>
                </div>
            </fieldset>

            <!-- Botón de envío -->
            <div class="form-actions">
                <button type="submit" class="submit-btn">
                    <span class="btn-text">Realizar pedido</span>
                    <span class="btn-icon">📦</span>
                </button>
                
                <button type="reset" class="reset-btn">
                    Limpiar formulario
                </button>
            </div>

            <!-- Información adicional -->
            <div class="form-info">
                <p>Todos los libros incluyen firma de la autora</p>
                <p>Envío gratuito en pedidos superiores a €25</p>
                <p>Tiempo de entrega: 3-5 días laborables</p>
                <p>Todos los campos marcados con * son obligatorios.</p>
            </div>
        </form>
    </section>

    <!-- Información de envío -->
    <section class="shipping-info">
        <h2>Información de envío</h2>
        <div class="info-grid">
            <div class="info-item">
                <h3>España Peninsular</h3>
                <p>Envío estándar: €2.99</p>
                <p>Gratis en pedidos > €25</p>
                <p>Entrega: 3-5 días</p>
            </div>
            <div class="info-item">
                <h3>Islas Baleares</h3>
                <p>Envío estándar: €4.99</p>
                <p>Gratis en pedidos > €35</p>
                <p>Entrega: 5-7 días</p>
            </div>
            <div class="info-item">
                <h3>Unión Europea</h3>
                <p>Envío internacional: €8.99</p>
                <p>Entrega: 7-14 días</p>
            </div>
        </div>
    </section>
';

// Establecer el contenido en la plantilla
$plantilla->setContent($contenido);

// Renderizar la página completa
$plantilla->render();