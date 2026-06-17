<?php
// Incluir la plantilla
require_once 'Plantilla.php';

// Configurar parámetros de la página
$params = array(
    'author' => "Sofía González",
    'page_title' => "Datos del contacto — Mi rincón en la web",
    'page_css' => "styles.php",
    'page_specific_css' => "css/procesar.css", // CSS específico si lo tienes
    'meta_description' => "Confirmación de recepción de tu mensaje de contacto. Hemos recibido tu consulta y te responderemos pronto.",
    'meta_keywords' => "confirmación contacto, mensaje recibido, procesar contacto, consulta recibida"
);

// Crear instancia de la plantilla
$plantilla = new Plantilla($params);

// Agregar CSS específico si existe
if (isset($params['page_specific_css']) && file_exists($params['page_specific_css'])) {
    $plantilla->addToHead('<link rel="stylesheet" href="' . $params['page_specific_css'] . '">');
}

// Contenido específico de la página procesarContacto.php
$contenido = '
    <img src="img/separadorsuerte.png" alt="Encabezado" class="header">

    <h1>Datos del contacto RECIBIDOS ———— información <strong>procesada</strong> con éxito ✨</h1>

    <!-- Sección de resultados -->
    <section class="results-section">
        <div class="results-container">
';

// Procesar el formulario de contacto
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    
    // Validar campos requeridos
    $camposRequeridos = ['nombre', 'apellidos', 'telefono', 'email', 'consulta'];
    $camposFaltantes = [];
    
    foreach ($camposRequeridos as $campo) {
        if (empty($_POST[$campo])) {
            $camposFaltantes[] = $campo;
        }
    }
    
    if (!empty($camposFaltantes)) {
        $contenido .= '
            <div class="error-message">
                <h3>❌ Campos obligatorios faltantes</h3>
                <p>Los siguientes campos son obligatorios y no se han completado:</p>
                <ul>';
        
        foreach ($camposFaltantes as $campo) {
            $nombresCampos = [
                'nombre' => 'Nombre',
                'apellidos' => 'Apellidos',
                'telefono' => 'Teléfono',
                'email' => 'Email',
                'consulta' => 'Consulta'
            ];
            $contenido .= '<li>' . ($nombresCampos[$campo] ?? $campo) . '</li>';
        }
        
        $contenido .= '
                </ul>
                <p>Por favor, vuelve al formulario y completa todos los campos obligatorios.</p>
            </div>
            <div class="action-buttons">
                <a href="contactar.php" class="btn btn-primary">
                    <span class="btn-icon">⬅</span>
                    Volver al formulario
                </a>
            </div>';
    } else {
        // Procesar datos con éxito
        $nombre = htmlspecialchars($_POST['nombre']);
        $apellidos = htmlspecialchars($_POST['apellidos']);
        $telefono = htmlspecialchars($_POST['telefono']);
        $email = htmlspecialchars($_POST['email']);
        $consulta = htmlspecialchars($_POST['consulta']);
        
        // Procesar motivo
        $motivo = isset($_POST['motivo']) ? $_POST['motivo'] : 'evaluacion';
        $motivosTraduccion = [
            'evaluacion' => 'Evaluación',
            'sugerencias' => 'Sugerencias',
            'criticas' => 'Críticas'
        ];
        $motivoTexto = $motivosTraduccion[$motivo] ?? 'Evaluación';
        
        // Procesar estudios
        $estudiosSeleccionados = [];
        if (isset($_POST['estudios']) && is_array($_POST['estudios'])) {
            $estudiosTraduccion = [
                'bachillerato' => 'Bachillerato',
                'grado' => 'Grado',
                'master' => 'Máster',
                'doctorado' => 'Doctorado'
            ];
            
            foreach ($_POST['estudios'] as $estudio) {
                if (isset($estudiosTraduccion[$estudio])) {
                    $estudiosSeleccionados[] = $estudiosTraduccion[$estudio];
                }
            }
        }
        
        // Generar número de referencia único
        $numeroReferencia = 'CT-' . strtoupper(substr(md5(uniqid()), 0, 8));
        $fechaHora = date('d/m/Y H:i:s');
        
        $contenido .= '
            <div class="success-message">
                <h3>✅ ¡Mensaje enviado con éxito!</h3>
                <p>Gracias por contactarme. He recibido tu mensaje y te responderé lo antes posible.</p>
                <div class="confirmation-details">
                    <div class="detail-item">
                        <span class="detail-label">Número de referencia:</span>
                        <span class="detail-value">' . $numeroReferencia . '</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Fecha y hora:</span>
                        <span class="detail-value">' . $fechaHora . '</span>
                    </div>
                </div>
            </div>
            
            <!-- Resumen de datos -->
            <div class="data-summary">
                <h3>📋 Resumen de tu mensaje</h3>
                <div class="summary-grid">';
        
        // Información personal
        $contenido .= '
                    <div class="summary-card">
                        <h4 class="card-title">
                            <span class="card-icon">👤</span>
                            Información personal
                        </h4>
                        <div class="card-content">
                            <div class="data-row">
                                <span class="data-label">Nombre:</span>
                                <span class="data-value">' . $nombre . ' ' . $apellidos . '</span>
                            </div>
                            <div class="data-row">
                                <span class="data-label">Email:</span>
                                <span class="data-value">' . $email . '</span>
                            </div>
                            <div class="data-row">
                                <span class="data-label">Teléfono:</span>
                                <span class="data-value">' . $telefono . '</span>
                            </div>
                        </div>
                    </div>';
        
        // Detalles de la consulta
        $contenido .= '
                    <div class="summary-card">
                        <h4 class="card-title">
                            <span class="card-icon">📝</span>
                            Detalles de la consulta
                        </h4>
                        <div class="card-content">
                            <div class="data-row">
                                <span class="data-label">Motivo:</span>
                                <span class="data-value badge badge-' . $motivo . '">' . $motivoTexto . '</span>
                            </div>';
        
        if (!empty($estudiosSeleccionados)) {
            $contenido .= '
                            <div class="data-row">
                                <span class="data-label">Nivel de estudios:</span>
                                <span class="data-value">' . implode(', ', $estudiosSeleccionados) . '</span>
                            </div>';
        }
        
        $contenido .= '
                        </div>
                    </div>';
        
        // Mensaje
        $contenido .= '
                    <div class="summary-card full-width">
                        <h4 class="card-title">
                            <span class="card-icon">💬</span>
                            Tu mensaje
                        </h4>
                        <div class="card-content">
                            <div class="message-content">
                                ' . nl2br($consulta) . '
                            </div>
                            <div class="message-info">
                                <span class="char-count">' . strlen($consulta) . ' caracteres</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>';
        
        // Información adicional
        $contenido .= '
            <div class="additional-info">
                <h3>📞 Información adicional</h3>
                <div class="info-grid">
                    <div class="info-item">
                        <h4>¿Qué sucede ahora?</h4>
                        <ul>
                            <li>Revisaré tu mensaje personalmente</li>
                            <li>Recibirás una respuesta en <strong>' . $email . '</strong></li>
                            <li>Tiempo de respuesta: 24-48 horas</li>
                        </ul>
                    </div>
                    <div class="info-item">
                        <h4>Otros medios de contacto</h4>
                        <ul>
                            <li>Email: <a href="mailto:sogonz06@ucm.es">sogonz06@ucm.es</a></li>
                            <li>GitHub: <a href="https://github.com/dbokpaw" target="_blank">dbokpaw</a></li>
                        </ul>
                    </div>
                </div>
            </div>
            
            <!-- Botones de acción -->
            <div class="action-buttons">
                <a href="contactar.php" class="btn btn-primary">
                    <span class="btn-icon">✉️</span>
                    Enviar otro mensaje
                </a>
                <a href="index.php" class="btn btn-secondary">
                    <span class="btn-icon">🏠</span>
                    Ir al inicio
                </a>
                <button onclick="window.print()" class="btn btn-print">
                    <span class="btn-icon">🖨️</span>
                    Imprimir
                </button>
            </div>';
    }
    
} else {
    // Si no se envió por POST
    $contenido .= '
        <div class="error-message">
            <h3>❌ Acceso incorrecto</h3>
            <p>Esta página solo es accesible después de enviar el formulario de contacto.</p>
            <p>Por favor, completa el formulario para poder procesar tu mensaje.</p>
        </div>
        <div class="action-buttons">
            <a href="contactar.php" class="btn btn-primary">
                <span class="btn-icon">⬅</span>
                Volver al formulario de contacto
            </a>
        </div>';
}

// Cerrar las secciones HTML
$contenido .= '
        </div>
    </section>';

// Establecer el contenido en la plantilla
$plantilla->setContent($contenido);

// Renderizar la página completa
$plantilla->render();