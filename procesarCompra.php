<?php
// Incluir la plantilla
require_once 'Plantilla.php';

// Configurar parámetros de la página
$params = array(
    'author' => "Sofía González",
    'page_title' => "Procesando compra — Mi rincón en la web",
    'page_css' => "styles.php",
    'meta_description' => "Procesamiento de tu pedido de libros. Confirmación de compra, detalles del pedido e información de envío.",
    'meta_keywords' => "procesar compra, confirmación pedido, detalles compra, seguimiento envío, libros comprados"
);

// Crear instancia de la plantilla
$plantilla = new Plantilla($params);

// Contenido específico de la página procesarCompra.php
$contenido = '
    <img src="img/separadorsuerte.png" alt="Encabezado" class="header">

    <h1>𝓟𝓻𝓸𝓬𝓮𝓼𝓪𝓷𝓭𝓸 <strong>COMPRA</strong> ———— información <strong>𝐫𝐞𝐜𝐢𝐛𝐢𝐝𝐚</strong> con éxito ✨</h1>

    <!-- Sección de resultados -->
    <section class="results-section">
        <div class="results-container">
';

// Procesar el formulario de compra
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    
    // Validar que todos los campos requeridos estén presentes
    $camposRequeridos = ['nombre', 'direccion', 'email', 'telefono'];
    $camposFaltantes = [];
    
    foreach ($camposRequeridos as $campo) {
        if (empty($_POST[$campo])) {
            $camposFaltantes[] = $campo;
        }
    }
    
    if (!empty($camposFaltantes)) {
        $contenido .= '
            <div class="error-message">
                <h3>❌ Error en el procesamiento</h3>
                <p>Faltan campos obligatorios:</p>
                <ul>';
        
        foreach ($camposFaltantes as $campo) {
            $contenido .= '<li>' . htmlspecialchars($campo) . '</li>';
        }
        
        $contenido .= '
                </ul>
                <p>Por favor, completa todos los campos marcados como obligatorios.</p>
            </div>
            <div class="action-buttons">
                <a href="comprar.php" class="back-btn">⬅ Volver al formulario</a>
            </div>';
    } else {
        // Procesar la compra con éxito
        $nombre = htmlspecialchars($_POST['nombre']);
        $email = htmlspecialchars($_POST['email']);
        $telefono = htmlspecialchars($_POST['telefono']);
        $direccion = htmlspecialchars($_POST['direccion']);
        $edad = isset($_POST['edad']) ? htmlspecialchars($_POST['edad']) : '';
        $sexo = isset($_POST['sexo']) ? htmlspecialchars($_POST['sexo']) : '';
        $colectivo = isset($_POST['colectivo']) ? htmlspecialchars($_POST['colectivo']) : '';
        $codigo_postal = isset($_POST['codigo_postal']) ? htmlspecialchars($_POST['codigo_postal']) : '';
        
        $contenido .= '
            <div class="success-message">
                <h3>✅ ¡Pedido procesado con éxito!</h3>
                <p>Tu pedido ha sido recibido y está siendo procesado. Recibirás un email de confirmación en breve.</p>
            </div>
            
            <!-- Información del cliente -->
            <div class="customer-info">
                <h3>📋 Información del cliente</h3>
                <div class="info-grid">
                    <div class="info-item"><strong>Nombre:</strong> ' . $nombre . '</div>';
        
        if (!empty($edad)) {
            $contenido .= '<div class="info-item"><strong>Edad:</strong> ' . $edad . ' años</div>';
        }
        
        if (!empty($sexo)) {
            $contenido .= '<div class="info-item"><strong>Sexo:</strong> ' . ucfirst($sexo) . '</div>';
        }
        
        if (!empty($colectivo)) {
            $contenido .= '<div class="info-item"><strong>Colectivo:</strong> ' . strtoupper($colectivo) . '</div>';
        }
        
        $contenido .= '
                    <div class="info-item"><strong>Email:</strong> ' . $email . '</div>
                    <div class="info-item"><strong>Teléfono:</strong> ' . $telefono . '</div>';
        
        if (!empty($codigo_postal)) {
            $contenido .= '<div class="info-item"><strong>Código Postal:</strong> ' . $codigo_postal . '</div>';
        }
        
        $contenido .= '
                    <div class="info-item full-width"><strong>Dirección de envío:</strong> ' . $direccion . '</div>
                </div>
            </div>';
        
        // Detalles del pedido
        if (isset($_POST['libros']) && is_array($_POST['libros'])) {
            // Información de los libros
            $librosInfo = [
                'as_chalk_fades_away' => [
                    'nombre' => 'As chalk fades away',
                    'precio' => 19.99,
                    'genero' => 'Ficción contemporánea · Romance',
                    'paginas' => '500 páginas',
                    'imagen' => 'img/Portada ACFA A5300.png'
                ],
                'forget_me_nots' => [
                    'nombre' => 'Forget me nots', 
                    'precio' => 14.50,
                    'genero' => 'Romance · Fantasía',
                    'paginas' => '200 páginas',
                    'imagen' => 'img/forget me nots.png'
                ],
                'why_didnt_you_stop_me' => [
                    'nombre' => 'Why didn\'t you stop me?',
                    'precio' => 7.99,
                    'genero' => 'Ciencia ficción',
                    'paginas' => '50 páginas',
                    'imagen' => 'img/Why didnt you stop me Portada.png'
                ],
                'simpatia_mujer_ficticia' => [
                    'nombre' => 'Simpatía por la mujer ficticia',
                    'precio' => 12.99,
                    'genero' => 'Fantasía · Romance · Misterio',
                    'paginas' => '100 páginas',
                    'imagen' => 'img/sympathy for lady fiction 3.png'
                ]
            ];
            
            $totalPedido = 0;
            $totalLibros = 0;
            $librosSeleccionados = [];
            
            // Filtrar libros seleccionados
            foreach ($_POST['libros'] as $libroId => $datosLibro) {
                if (isset($datosLibro['seleccionado']) && $datosLibro['seleccionado'] == '1' && isset($librosInfo[$libroId])) {
                    $cantidad = isset($datosLibro['cantidad']) ? intval($datosLibro['cantidad']) : 1;
                    $librosSeleccionados[$libroId] = [
                        'info' => $librosInfo[$libroId],
                        'cantidad' => $cantidad
                    ];
                }
            }
            
            if (!empty($librosSeleccionados)) {
                $contenido .= '
                    <div class="order-details">
                        <h3>📦 Detalles del pedido</h3>
                        <div class="order-items">';
                
                foreach ($librosSeleccionados as $libroId => $libroData) {
                    $precioUnitario = $libroData['info']['precio'];
                    $cantidad = $libroData['cantidad'];
                    $subtotal = $precioUnitario * $cantidad;
                    
                    $totalPedido += $subtotal;
                    $totalLibros += $cantidad;
                    
                    $contenido .= '
                        <div class="order-item">
                            <div class="item-image">
                                <img src="' . $libroData['info']['imagen'] . '" alt="' . $libroData['info']['nombre'] . '" class="book-thumbnail">
                            </div>
                            <div class="item-content">
                                <div class="item-header">
                                    <span class="item-name">' . $libroData['info']['nombre'] . '</span>
                                    <span class="item-quantity">x' . $cantidad . '</span>
                                </div>
                                <div class="item-details">
                                    <span class="item-genre">' . $libroData['info']['genero'] . '</span>
                                    <span class="item-pages">' . $libroData['info']['paginas'] . '</span>
                                </div>
                                <div class="item-price">
                                    €' . number_format($precioUnitario, 2) . ' × ' . $cantidad . ' = <strong>€' . number_format($subtotal, 2) . '</strong>
                                </div>
                            </div>
                        </div>';
                }
                
                $contenido .= '
                        </div>';
                
                // Calcular envío (simplificado)
                $costoEnvio = 0;
                if ($totalPedido < 25) {
                    $costoEnvio = 2.99; // Envío estándar para España Peninsular
                }
                
                $totalFinal = $totalPedido + $costoEnvio;
                
                // Resumen del pedido
                $contenido .= '
                        <div class="order-summary">
                            <h4>Resumen del pedido</h4>
                            <div class="summary-grid">
                                <div class="summary-row">
                                    <span>Total de libros:</span>
                                    <span>' . $totalLibros . '</span>
                                </div>
                                <div class="summary-row">
                                    <span>Subtotal:</span>
                                    <span>€' . number_format($totalPedido, 2) . '</span>
                                </div>
                                <div class="summary-row">';
                
                if ($costoEnvio > 0) {
                    $contenido .= '
                                    <span>Envío:</span>
                                    <span>€' . number_format($costoEnvio, 2) . '</span>';
                } else {
                    $contenido .= '
                                    <span>Envío:</span>
                                    <span class="free-shipping">¡GRATIS!</span>';
                }
                
                $contenido .= '
                                </div>
                                <div class="summary-row total">
                                    <span><strong>Total a pagar:</strong></span>
                                    <span><strong>€' . number_format($totalFinal, 2) . '</strong></span>
                                </div>
                            </div>
                        </div>
                    </div>';
                
                // Generar número de pedido único
                $numeroPedido = 'SG-' . date('Ymd') . '-' . strtoupper(substr(md5(uniqid()), 0, 6));
                
                // Información de envío
                $fechaActual = new DateTime();
                $fechaEnvio = clone $fechaActual;
                $fechaEnvio->modify('+1 weekday');
                $fechaEntrega = clone $fechaActual;
                $fechaEntrega->modify('+3 weekdays');
                
                $contenido .= '
                    <!-- Información de envío -->
                    <div class="shipping-estimate">
                        <h3>🚚 Información de envío</h3>
                        <div class="shipping-details">
                            <div class="shipping-info-item">
                                <strong>Número de pedido:</strong>
                                <span class="order-number">' . $numeroPedido . '</span>
                            </div>
                            <div class="shipping-info-item">
                                <strong>Fecha estimada de envío:</strong>
                                <span>' . $fechaEnvio->format('d/m/Y') . '</span>
                            </div>
                            <div class="shipping-info-item">
                                <strong>Fecha estimada de entrega:</strong>
                                <span>' . $fechaEntrega->format('d/m/Y') . '</span>
                            </div>
                            <div class="shipping-info-item">
                                <strong>Método de envío:</strong>
                                <span>' . ($costoEnvio > 0 ? 'Estándar (3-5 días laborables)' : 'Gratuito (3-5 días laborables)') . '</span>
                            </div>
                            <div class="shipping-info-item">
                                <strong>Estado del pedido:</strong>
                                <span class="status pending">Procesando</span>
                            </div>
                        </div>
                    </div>';
                
                // Información adicional
                $contenido .= '
                    <!-- Información adicional -->
                    <div class="additional-info">
                        <h3>📝 Información adicional</h3>
                        <div class="info-content">
                            <div class="info-item">
                                <span class="info-icon">✍️</span>
                                <span class="info-text">Todos los libros incluyen firma personalizada de la autora</span>
                            </div>
                            <div class="info-item">
                                <span class="info-icon">📧</span>
                                <span class="info-text">Recibirás un email de confirmación con los detalles de tu pedido en <strong>' . $email . '</strong></span>
                            </div>
                            <div class="info-item">
                                <span class="info-icon">⏰</span>
                                <span class="info-text">Para cualquier modificación o cancelación, contacta dentro de las próximas 24 horas</span>
                            </div>
                            <div class="info-item">
                                <span class="info-icon">📞</span>
                                <span class="info-text">Horario de atención: Lunes a Viernes de 9:00 a 18:00</span>
                            </div>
                        </div>
                    </div>';
            } else {
                $contenido .= '
                    <div class="warning-message">
                        <h3>⚠️ No se han seleccionado libros</h3>
                        <p>No se han seleccionado libros para el pedido. Por favor, vuelve al formulario para seleccionar al menos un libro.</p>
                    </div>';
            }
        } else {
            $contenido .= '
                <div class="warning-message">
                    <h3>⚠️ No se han seleccionado libros</h3>
                    <p>No se han seleccionado libros para el pedido. Por favor, vuelve al formulario para seleccionar al menos un libro.</p>
                </div>';
        }
        
        // Botones de acción
        $contenido .= '
            <div class="action-buttons">
                <a href="comprar.php" class="btn btn-primary">
                    <span class="btn-icon">🛒</span>
                    Realizar otro pedido
                </a>
                <a href="index.php" class="btn btn-secondary">
                    <span class="btn-icon">🏠</span>
                    Ir al inicio
                </a>
                <button onclick="window.print()" class="btn btn-tertiary">
                    <span class="btn-icon">🖨️</span>
                    Imprimir confirmación
                </button>
            </div>';
    }
    
} else {
    // Si no se envió por POST
    $contenido .= '
        <div class="error-message">
            <h3>❌ Error en el acceso</h3>
            <p>No se han recibido datos del formulario de compra.</p>
            <p>Por favor, completa el formulario de compra antes de acceder a esta página.</p>
        </div>
        <div class="action-buttons">
            <a href="comprar.php" class="btn btn-primary">
                <span class="btn-icon">⬅</span>
                Volver al formulario de compra
            </a>
        </div>';
}

// Cerrar las secciones HTML
$contenido .= '
        </div>
    </section>';

// Agregar CSS específico para esta página
$cssEspecifico = '
    <style>
        .results-section {
            padding: 2rem;
            background-color: var(--color-bg-secondary);
            border-radius: 12px;
            margin-top: 2rem;
        }
        
        .success-message {
            background-color: #d4edda;
            color: #155724;
            padding: 1.5rem;
            border-radius: 8px;
            border-left: 4px solid #28a745;
            margin-bottom: 2rem;
        }
        
        .error-message, .warning-message {
            background-color: #f8d7da;
            color: #721c24;
            padding: 1.5rem;
            border-radius: 8px;
            border-left: 4px solid #dc3545;
            margin-bottom: 2rem;
        }
        
        .warning-message {
            background-color: #fff3cd;
            color: #856404;
            border-left-color: #ffc107;
        }
        
        .customer-info, .order-details, .shipping-estimate, .additional-info {
            background-color: white;
            padding: 1.5rem;
            border-radius: 8px;
            margin-bottom: 1.5rem;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        
        .info-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1rem;
            margin-top: 1rem;
        }
        
        .info-item {
            padding: 0.5rem 0;
        }
        
        .info-item.full-width {
            grid-column: 1 / -1;
        }
        
        .order-items {
            margin-top: 1rem;
        }
        
        .order-item {
            display: flex;
            align-items: center;
            padding: 1rem;
            border-bottom: 1px solid #eee;
            gap: 1rem;
        }
        
        .order-item:last-child {
            border-bottom: none;
        }
        
        .book-thumbnail {
            width: 60px;
            height: 80px;
            object-fit: cover;
            border-radius: 4px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        
        .item-content {
            flex: 1;
        }
        
        .item-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 0.5rem;
        }
        
        .item-name {
            font-weight: 600;
            font-size: 1.1rem;
        }
        
        .item-quantity {
            background-color: var(--color-primary-light);
            color: var(--color-primary);
            padding: 0.25rem 0.5rem;
            border-radius: 4px;
            font-weight: 600;
        }
        
        .item-details {
            display: flex;
            justify-content: space-between;
            color: #666;
            font-size: 0.9rem;
            margin-bottom: 0.5rem;
        }
        
        .item-price {
            text-align: right;
            color: var(--color-primary);
            font-weight: 500;
        }
        
        .order-summary {
            margin-top: 2rem;
            padding-top: 1.5rem;
            border-top: 2px solid #eee;
        }
        
        .summary-grid {
            max-width: 400px;
            margin: 0 auto;
        }
        
        .summary-row {
            display: flex;
            justify-content: space-between;
            padding: 0.5rem 0;
            border-bottom: 1px solid #eee;
        }
        
        .summary-row.total {
            border-top: 2px solid #333;
            border-bottom: none;
            margin-top: 0.5rem;
            padding-top: 1rem;
            font-size: 1.2rem;
        }
        
        .free-shipping {
            color: #28a745;
            font-weight: 600;
        }
        
        .shipping-details {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1rem;
            margin-top: 1rem;
        }
        
        .shipping-info-item {
            padding: 0.75rem;
            background-color: #f8f9fa;
            border-radius: 6px;
        }
        
        .order-number {
            font-family: monospace;
            background-color: #333;
            color: white;
            padding: 0.25rem 0.5rem;
            border-radius: 4px;
            margin-left: 0.5rem;
        }
        
        .status {
            padding: 0.25rem 0.75rem;
            border-radius: 20px;
            font-size: 0.9rem;
            font-weight: 600;
            margin-left: 0.5rem;
        }
        
        .status.pending {
            background-color: #ffc107;
            color: #856404;
        }
        
        .info-content {
            display: grid;
            gap: 1rem;
            margin-top: 1rem;
        }
        
        .info-item {
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }
        
        .info-icon {
            font-size: 1.2rem;
        }
        
        .action-buttons {
            display: flex;
            gap: 1rem;
            margin-top: 2rem;
            flex-wrap: wrap;
        }
        
        .btn {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.75rem 1.5rem;
            border-radius: 8px;
            text-decoration: none;
            font-weight: 600;
            transition: all 0.3s ease;
            border: none;
            cursor: pointer;
            font-size: 1rem;
        }
        
        .btn-primary {
            background-color: var(--color-primary);
            color: white;
        }
        
        .btn-primary:hover {
            background-color: var(--color-primary-dark);
            transform: translateY(-2px);
        }
        
        .btn-secondary {
            background-color: #6c757d;
            color: white;
        }
        
        .btn-secondary:hover {
            background-color: #5a6268;
            transform: translateY(-2px);
        }
        
        .btn-tertiary {
            background-color: #f8f9fa;
            color: #333;
            border: 1px solid #dee2e6;
        }
        
        .btn-tertiary:hover {
            background-color: #e2e6ea;
        }
        
        @media print {
            .action-buttons {
                display: none;
            }
            
            .btn {
                display: none;
            }
        }
    </style>
';

// Agregar CSS específico al head
$plantilla->addToHead($cssEspecifico);

// Establecer el contenido en la plantilla
$plantilla->setContent($contenido);

// Renderizar la página completa
$plantilla->render();