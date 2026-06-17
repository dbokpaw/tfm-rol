<?php
// Incluir la plantilla
require_once 'Plantilla.php';

// Configurar parámetros de la página
$params = array(
    'author' => "Sofía González",
    'page_title' => "Alumnos — Mi rincón en la web",
    'page_css' => "styles.php",
    'require_login' => true,
    'allowed_roles' => ['Usuario', 'Administrador'],
    'page_specific_js' => "timeline.js",
    'meta_description' => "El listado de alumnos que participan en las sesiones de rol",
    'meta_keywords' => "alumnos, listado de alumnos, lengua y literatura, enseñanza"
);


// Crear instancia de la plantilla
$plantilla = new Plantilla($params);

// Contenido específico de la página curriculum.php
$contenido = '
    <img src="img/separadorsuerte.png" alt="Encabezado" class="header">

    <h1>ALUMNAS Y ALUMNOS EN <strong>MOVIMIENTO</strong>  &  APRENDIZAJE (that sounds overly <em>o̲r̲g̲a̲n̲i̲z̲e̲d̲</em> .ᐣ ) ———— feels like <strong>𝐩𝐫𝐨𝐝𝐮𝐜𝐭𝐢𝐯𝐞</strong> mess</h1>

    <!-- Línea cronológica -->
    <section class="timeline-section">
        <div class="timeline">
            <!-- Nodo 1 -->
            <div class="timeline-node" data-year="2018">
                <div class="node-circle"></div>
                <span class="node-year">1</span>
            </div>
            
            <!-- Nodo 2 -->
            <div class="timeline-node" data-year="2023">
                <div class="node-circle"></div>
                <span class="node-year">2</span>
            </div>
            
            <!-- Nodo 3 -->
            <div class="timeline-node" data-year="2024">
                <div class="node-circle"></div>
                <span class="node-year">3</span>
            </div>
            
            <!-- Nodo 4 -->
            <div class="timeline-node" data-year="2025">
                <div class="node-circle"></div>
                <span class="node-year">4</span>
            </div>
        </div>

        <!-- Contenido de la timeline -->
        <div class="timeline-content">
            <!-- Contenido 2018 -->
            <div class="timeline-item" id="content-2018">
                <h3>Sandra Ramos</h3>
                <ul class="timeline-list">
                    <li>Red Han</li>
                    <li>Ascendencia: oficial de control de misión</li>
                    <li>Trasfondo: astronauta</li>
                    <li>Clase: 1ºA</li>
                    <li>Iniciativa: +6</li>
                </ul>
            </div>

            <!-- Contenido 2023 -->
            <div class="timeline-item" id="content-2023">
                <h3>Lucas González</h3>
                <ul class="timeline-list">
                    <li>Ikenty</li>
                    <li>Ascendencia: oficial atrapado en el infierno orbital</li>
                    <li>Trasfondo: astronauta</li>
                    <li>Clase: 1ºA</li>
                    <li>Iniciativa: +2</li>
                </ul>
            </div>

            <!-- Contenido 2024 -->
            <div class="timeline-item" id="content-2024">
                <h3>Berta Martínez</h3>
                <ul class="timeline-list">
                    <li>Starling</li>
                    <li>Ascendencia: oficial especializado en misiones de larga duración</li>
                    <li>Trasfondo: astronauta</li>
                    <li>Clase: 1ºA</li>
                    <li>Iniciativa: +4</li>
                </ul>
            </div>

            <!-- Contenido 2025 -->
            <div class="timeline-item" id="content-2025">
                <h3>Otros alumnos</h3>
                <ul class="timeline-list">
                    <li>Nombre del personaje</li>
                    <li>Ascendencia</li>
                    <li>Trasfondo</li>
                    <li>Clase: 1ºA</li>
                    <li>Iniciativa</li>
                </ul>
            </div>
        </div>
    </section>

    <!-- Habilidades técnicas -->
    <section class="skills-section">
        <h2>Atributos</h2>
        <div class="skills-grid">
            <div class="skill-category">
                <h3>Atributos generales</h3>
                <ul>
                    <li>Fuerza</li>
                    <li>Destreza</li>
                    <li>Constitución</li>
                    <li>Inteligencia</li>
                    <li>Sabiduría</li>
                    <li>Carisma</li>
                </ul>
            </div>
            <div class="skill-category">
                <h3>Defensas y combate</h3>
                <ul>
                    <li>Puntos de golpe (HP)</li>
                    <li>Clase de armadura (CA): el traje espacial</li>
                    <li>Fortaleza</li>
                    <li>Reflejos</li>
                    <li>Voluntad</li>
                </ul>
            </div>
        </div>
    </section>

';

// Establecer el contenido en la plantilla
$plantilla->setContent($contenido);

// Renderizar la página completa
$plantilla->render();