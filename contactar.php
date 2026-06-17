<?php
// Incluir la plantilla
require_once 'Plantilla.php';

// Configurar parámetros de la página
$params = array(
    'author' => "Sofía González",
    'page_title' => "Contactar — Mi rincón en la web",
    'page_css' => "styles.php",
    'require_login' => true,
    'allowed_roles' => ['Usuario', 'Administrador'],
    'meta_description' => "Ponte en contacto conmigo para consultas, sugerencias o colaboraciones. Formulario de contacto y otros medios de comunicación.",
    'meta_keywords' => "contacto, formulario contacto, email, consultas, sugerencias, crítica, colaboración"
);

// Crear instancia de la plantilla
$plantilla = new Plantilla($params);

// Contenido específico de la página contactar.php
$contenido = '
    <img src="img/separadorsuerte.png" alt="Encabezado" class="header">

    <h1>𝓒𝓸𝓷𝓽𝓪𝓬𝓽 & <strong>CONNECT</strong> WITH ME (that sounds overly <em>s̲o̲c̲i̲a̲b̲l̲e̲</em> .ᐣ ) ———— feels like <strong>𝐜𝐨𝐦𝐦𝐮𝐧𝐢𝐜𝐚𝐭𝐢𝐨𝐧</strong></h1>

    <!-- Formulario de contacto -->
    <section class="contact-form-section">
        <form action="procesarContacto.php" method="POST" class="contact-form" id="contactForm">
            
            <!-- Información personal -->
            <fieldset class="form-fieldset">
                <legend class="form-legend">Información personal</legend>
                
                <div class="form-row">
                    <div class="form-group">
                        <label for="nombre" class="form-label">Nombre *</label>
                        <input type="text" id="nombre" name="nombre" class="form-input" 
                               maxlength="20" required autofocus
                               placeholder="Tu nombre">
                        <span class="form-hint">Máximo 20 caracteres</span>
                    </div>
                    
                    <div class="form-group">
                        <label for="apellidos" class="form-label">Apellidos *</label>
                        <input type="text" id="apellidos" name="apellidos" class="form-input" 
                               maxlength="20" required
                               placeholder="Tus apellidos">
                        <span class="form-hint">Máximo 20 caracteres</span>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="telefono" class="form-label">Teléfono *</label>
                        <input type="tel" id="telefono" name="telefono" class="form-input" 
                               pattern="[0-9]{9}" required
                               placeholder="123456789">
                        <span class="form-hint">9 dígitos sin espacios</span>
                    </div>
                    
                    <div class="form-group">
                        <label for="email" class="form-label">Email *</label>
                        <input type="email" id="email" name="email" class="form-input" 
                               required
                               placeholder="tu@email.com">
                        <span class="form-hint">Email válido requerido</span>
                    </div>
                </div>
            </fieldset>

            <!-- Motivo de consulta -->
            <fieldset class="form-fieldset">
                <legend class="form-legend">Motivo de la consulta</legend>
                
                <div class="radio-group">
                    <label class="radio-label">
                        <input type="radio" name="motivo" value="evaluacion" checked class="radio-input">
                        <span class="radio-custom"></span>
                        Evaluación
                    </label>
                    
                    <label class="radio-label">
                        <input type="radio" name="motivo" value="sugerencias" class="radio-input">
                        <span class="radio-custom"></span>
                        Sugerencias
                    </label>
                    
                    <label class="radio-label">
                        <input type="radio" name="motivo" value="criticas" class="radio-input">
                        <span class="radio-custom"></span>
                        Críticas
                    </label>
                </div>
            </fieldset>

            <!-- Estudios -->
            <fieldset class="form-fieldset">
                <legend class="form-legend">Nivel de estudios</legend>
                
                <div class="checkbox-group">
                    <label class="checkbox-label">
                        <input type="checkbox" name="estudios[]" value="bachillerato" class="checkbox-input">
                        <span class="checkbox-custom"></span>
                        Bachillerato
                    </label>
                    
                    <label class="checkbox-label">
                        <input type="checkbox" name="estudios[]" value="grado" class="checkbox-input">
                        <span class="checkbox-custom"></span>
                        Grado
                    </label>
                    
                    <label class="checkbox-label">
                        <input type="checkbox" name="estudios[]" value="master" class="checkbox-input">
                        <span class="checkbox-custom"></span>
                        Máster
                    </label>
                    
                    <label class="checkbox-label">
                        <input type="checkbox" name="estudios[]" value="doctorado" class="checkbox-input">
                        <span class="checkbox-custom"></span>
                        Doctorado
                    </label>
                </div>
            </fieldset>

            <!-- Consulta -->
            <div class="form-group full-width">
                <label for="consulta" class="form-label">Tu consulta *</label>
                <textarea id="consulta" name="consulta" class="form-textarea" 
                          maxlength="255" required
                          placeholder="Escribe tu mensaje aquí..."></textarea>
                <div class="textarea-info">
                    <span class="char-count">0</span>/255 caracteres
                </div>
            </div>

            <!-- Botón de envío -->
            <div class="form-actions">
                <button type="submit" class="submit-btn">
                    <span class="btn-text">Enviar mensaje</span>
                    <span class="btn-icon">✉️</span>
                </button>
                
                <button type="reset" class="reset-btn">
                    Limpiar Formulario
                </button>
            </div>

            <!-- Información adicional -->
            <div class="form-info">
                <p>Otros medios de contacto:</p>
                <p>Email: <a href="mailto:sogonz06@ucm.es">sogonz06@ucm.es</a></p>
                <p>Todos los campos marcados con * son obligatorios.</p>
            </div>
        </form>
        <!-- Cierre del formulario -->
    </section>
';

// Establecer el contenido en la plantilla
$plantilla->setContent($contenido);

// Renderizar la página completa
$plantilla->render();