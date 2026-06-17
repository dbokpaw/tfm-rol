<?php
// Incluimos la plantilla
require_once 'Plantilla.php';

// Configuramos parámetros de la página
$params = array(
    'author' => "Sofía González",
    'page_title' => "Universo",
    'page_css' => "styles.php",
    'require_login' => false,
);

// Creamos instancia de la plantilla
$plantilla = new Plantilla($params);

// Contenido específico de la página universo.php
$contenido = '
<div class="universo-page">
    <div class="universo-content">
        <!-- Mensaje de bienvenida flotante -->
        <div class="universo-mensaje">
            ✦ Bienvenida, tripulación ✦
        </div>
        
        <!-- Contenedor de planetas -->
        <div class="planetas-container">
            <!-- Parábola (poesía) - ARRIBA IZQUIERDA -->
            <div class="planeta mediano" data-nombre="Parábola" style="top: 10%; left: 15%; animation-delay: 0s;">
                <img src="img/parabola.png" alt="Parábola - Poesía">
            </div>
            
            <!-- Cinturón de asteroides (narrativa) - CENTRO IZQUIERDA -->
            <div class="planeta grande" data-nombre="Cinturón de Asteroides" style="top: 40%; left: 10%; animation-delay: 1s;">
                <img src="img/cinturón de asteroides.png" alt="Cinturón de Asteroides - Narrativa">
            </div>
            
            <!-- Narratio (narrativa) - ABAJO IZQUIERDA -->
            <div class="planeta pequeno" data-nombre="Narratio" style="bottom: 15%; left: 20%; animation-delay: 2s;">
                <img src="img/narratio.png" alt="Narratio - Narrativa">
            </div>
            
            <!-- Lirika (lírica) - CENTRO DERECHA (MÁS A LA DERECHA) -->
            <div class="planeta mediano" data-nombre="Lirika" style="top: 30%; right: 5%; animation-delay: 1.5s;">
                <img src="img/lirika.png" alt="Lirika - Lírica">
            </div>
            
            <!-- Logos (ensayo) - ABAJO DERECHA -->
            <div class="planeta grande" data-nombre="Logos" style="bottom: 20%; right: 10%; animation-delay: 0.5s;">
                <img src="img/logos.png" alt="Logos - Ensayo">
            </div>
        </div>
    </div>
</div>
';

// Establecemos el contenido en la plantilla
$plantilla->setContent($contenido);

// Renderizamos la página completa
$plantilla->render();
?>