<?php
// Incluir la plantilla
require_once 'Plantilla.php';

// Configurar parámetros de la página
$params = array(
    'author' => "Sofía González",
    'page_title' => "Ficha de personajes — Mi rincón en la web",
    'page_css' => "styles.php",
    'require_login' => true,
    'allowed_roles' => ['Usuario', 'Administrador'],
);

// Crear instancia de la plantilla
$plantilla = new Plantilla($params);

// Contenido específico de la página fdp.php
$contenido = '
    <img src="img/separadorsuerte.png" alt="Encabezado" class="header">

    <h1>𝓟𝓮𝓻𝓼𝓸𝓷𝓪𝓳𝓮𝓼 & <strong>ALTER EGOS</strong> EN ÓRBITA (that sounds overly <em>d̲r̲a̲m̲a̲t̲i̲c̲</em> .ᐣ ) ———— feels like <strong>𝐝𝐢𝐬𝐜𝐨𝐯𝐞𝐫𝐲</strong></h1>
    
    <!-- Galería de personajes -->
    <section class="hobbies-gallery">
        <!-- Red Han -->
        <article class="hobby-card" data-category="creativa">
            <div class="hobby-image">
                <img src="img/redhan.png" alt="Red Han">
            </div>
            <div class="hobby-content">
                <h3>Red Han</h3>
                <ul class="hobby-list">
                    <li>Ascendencia: oficial de control de misión</li>
                    <li>Trasfondo: astronauta</li>
                    <li>Clase: 1ºA</li>
                    <li>Iniciativa: +6</li>
                    <li>PJ roleado por: Sandra Ramos</li>
                </ul>
            </div>
        </article>

        <!-- Ikenty -->
        <article class="hobby-card" data-category="creativa">
            <div class="hobby-image">
                <img src="img/ikenty.png" alt="Ikenty">
            </div>
            <div class="hobby-content">
                <h3>Ikenty</h3>
                <ul class="hobby-list">
                    <li>Ascendencia: oficial atrapado en el infierno orbital</li>
                    <li>Trasfondo: astronauta</li>
                    <li>Clase: 1ºA</li>
                    <li>Iniciativa: +2</li>
                    <li>PJ roleado por: Lucas González</li>
                </ul>
            </div>
        </article>

        <!-- Starling -->
        <article class="hobby-card" data-category="intelectual">
            <div class="hobby-image">
                <img src="img/starling.png" alt="Starling">
            </div>
            <div class="hobby-content">
                <h3>Starling</h3>
                <ul class="hobby-list">
                    <li>Ascendencia: oficial especializado en misiones de larga duración</li>
                    <li>Trasfondo: astronauta</li>
                    <li>Clase: 1ºA</li>
                    <li>Iniciativa: +4</li>
                    <li>PJ roleado por: Berta Martínez</li>
                </ul>
            </div>
        </article>

    </section>

    <!-- Estadísticas de partidas -->
    <section class="hobbies-stats">
        <h2>📊 La campaña en números</h2>
        <div class="stats-grid">
            <div class="stat-item">
                <span class="stat-number">+5</span>
                <span class="stat-label">Relatos escritos</span>
            </div>
            <div class="stat-item">
                <span class="stat-number">4</span>
                <span class="stat-label">Libros leídos</span>
            </div>
            <div class="stat-item">
                <span class="stat-number">17</span>
                <span class="stat-label">Portadas diseñadas</span>
            </div>
            <div class="stat-item">
                <span class="stat-number">37</span>
                <span class="stat-label">% del espacio recorrido</span>
            </div>
        </div>
    </section>

<!-- Lista completa de personajes -->
<section class="hobbies-list-section">
    <h2>Todos los personajes</h2>
    <div class="categories-grid">
        <div class="category">
            <h3>Tripulación de mando</h3>
            <ul>
                <li>Red Han — Oficial de control</li>
                <li>Ikenty — Atrapado en el infierno orbital</li>
                <li>Starling — Especialista en larga duración</li>
                <li>Europa — Navegante interestelar</li>
            </ul>
        </div>
        <div class="category">
            <h3>Robots en la nave Lingua-1</h3>
            <ul>
                <li>Ergon — Guía curricular</li>
                <li>Hodos — Encargado del registro</li>
            </ul>
        </div>
        <div class="category">
            <h3>Personal de tierra</h3>
            <ul>
                <li>Vega — CAPCOM principal</li>
                <li>Orion — Ingeniero de sistemas</li>
                <li>Nova — Médico de misión</li>
            </ul>
        </div>
        <div class="category">
            <h3>Reserva estratégica</h3>
            <ul>
                <li>Sirius — Comunicaciones</li>
                <li>Andrómeda — Investigación científica</li>
                <li>Polaris — Soporte logístico</li>
            </ul>
        </div>
        <div class="category">
            <h3>Legado / Archivados</h3>
            <ul>
                <li>Cassiopeia — Misión Apolo cancelada</li>
                <li>Altair — Primer contacto perdido</li>
                <li>Rigel — Expedición de larga duración (retirado)</li>
            </ul>
        </div>
    </div>
</section>
';

// Establecer el contenido en la plantilla
$plantilla->setContent($contenido);

// Renderizar la página completa
$plantilla->render();