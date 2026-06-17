<?php
// Incluir la plantilla
require_once 'Plantilla.php';

// Configurar parámetros de la página
$params = array(
    'author' => "Sofía González",
    'page_title' => "Mi rincón en la web",
    'page_css' => "styles.php",
    'require_login' => false,

);

// Crear instancia de la plantilla
$plantilla = new Plantilla($params);

// Contenido específico de la página index.php
$contenido = '
    <img src="img/separadorsuerte.png" alt="Encabezado" class="header">

    <h1>𝓘 WANT TO BE <strong>CREATIVE</strong> & INNOVATIVE (that sounds overly <em>a̲m̲b̲i̲t̲i̲o̲u̲s̲</em> .ᐣ ) ———— feels like a <strong>𝐩𝐮𝐫𝐩𝐨𝐬𝐞</strong></h1>

    <div class="gif-row">
        <img src="img/00.png" alt="img 1">
        <img src="img/01.png" alt="img 2">
    </div>

    <div class="texto-principal">
        <p>
            ㅤ ៸៸ <strong>Sofía González</strong> (Madrid; ' . (date("Y") - 2000) . ' años). ﹟ Teórica literaria :: escritora de narrativa y ensayo, diseñadora gráfica e ilustradora… Salto de proyecto en proyecto <strong>Ubicación › Madrid</strong> ;; Especialidades ──── Tecnologías : : HTML5, CSS3, JavaScript, PHP  ──── Arte : : CSP, Photopea, GIMP ! / ⟨ 💻 ⟩
        </p>

        <table class="info-table">
            <tr>
                <td><a href="alumnas.php">✦ Alumnas</a></td>
                <td><a href="fdp.php">✦ Ficha de personajes</a></td>
                <td><a href="https://www.ucm.es/master-letrasdigitales/">✦ Formación</a></td>
            </tr>
            <tr>
                <td><a href="comprar.php">✦ Servicios</a></td>
                <td><a href="contactar.php">✦ Contacto</a></td>
                <td><a href="https://github.com/dbokpaw">✦ Portfolio</a></td>
            </tr>
        </table>

        <!-- Sección de servicios -->
        <section class="services-overview">
            <h2>Servicios que ofrezco</h2>
            <div class="services-grid">
                <article class="service-card">
                    <h3>Desarrollo Web</h3>
                    <p>Creación de sitios web modernos y responsive usando las últimas tecnologías.</p>
                </article>
                <article class="service-card">
                    <h3>Comisiones literarias</h3>
                    <p>Escritura de proyectos digitales, narrativa y ensayo.</p>
                </article>
                <article class="service-card">
                    <h3>Comisiones artísticas</h3>
                    <p>Creación de portadas, ilustraciones o proyectos transmedia.</p>
                </article>
                <article class="service-card">
                    <h3>Catálogo de obras</h3>
                    <p>En el catálogo de obras podrá comprar los libros disponibles.</p>
                </article>
            </div>
        </section>
    </div>
';

// Establecer el contenido en la plantilla
$plantilla->setContent($contenido);

// Renderizar la página completa
$plantilla->render();