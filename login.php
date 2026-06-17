<?php
require_once 'Plantilla.php';

// Configuramos como página pública (no requiere login)
$params = array(
    'author' => "Sofía González",
    'page_title' => "Iniciar sesión — Mi rincón en la web",
    'page_css' => "styles.php?page=login",
    'is_public_page' => true
);

$plantilla = new Plantilla($params);

// Determinamos mensaje de error
$error_message = '';
if (isset($_GET['error'])) {
    if ($_GET['error'] == '1') {
        $error_message = '<div class="error-message compact"><p>❌ Usuario o contraseña incorrectos</p></div>';
    } elseif ($_GET['error'] == 'acceso_denegado') {
        $error_message = '<div class="error-message compact"><p>⚠️ Debes iniciar sesión para acceder a esa página</p></div>';
    }
}

$contenido = '
    <section class="login-section">
        <h2 class="section-title">
            <span class="title-icon">🔐</span>
            Acceso al sistema
        </h2>
        
        <!-- Mostrar mensaje de error si existe -->
        ' . $error_message . '
        
        <form action="procesarLogin.php" method="POST" class="login-form" id="loginForm">
            <fieldset class="form-fieldset">
                <legend class="form-legend">Credenciales de acceso</legend>
                
                <div class="form-group">
                    <label for="nombre" class="form-label required">Usuario</label>
                    <input type="text" id="nombre" name="nombre" class="form-input" required 
                           placeholder="Introduce tu usuario" autofocus
                           pattern="[a-zA-Z0-9]+" title="Solo letras y números">
                    <span class="form-hint">Ejemplo: user o admin</span>
                </div>
                
                <div class="form-group">
                    <label for="password" class="form-label required">Contraseña</label>
                    <input type="password" id="password" name="password" class="form-input" required 
                           placeholder="Introduce tu contraseña"
                           pattern=".{4,}" title="Mínimo 4 caracteres">
                    <span class="form-hint">La misma que el usuario para credenciales de prueba</span>
                </div>
            </fieldset>
            
            <div class="form-actions">
                <button type="submit" name="enviar" class="submit-btn">
                    <span class="btn-text">Iniciar sesión</span>
                    <span class="btn-icon">🔑</span>
                </button>
                
                <button type="reset" class="reset-btn">
                    <span class="btn-text">Limpiar</span>
                    <span class="btn-icon">🗑️</span>
                </button>
            </div>
            
            <div class="form-info">
                <h3>💡 Credenciales de prueba</h3>
                <div class="credentials-grid">
                    <div class="credential-card">
                        <h4>Modo Usuario</h4>
                        <p><strong>Usuario:</strong> <code>user</code></p>
                        <p><strong>Contraseña:</strong> <code>user</code></p>
                    </div>
                    <div class="credential-card">
                        <h4>Modo Administrador</h4>
                        <p><strong>Usuario:</strong> <code>admin</code></p>
                        <p><strong>Contraseña:</strong> <code>admin</code></p>
                    </div>
                </div>
                <p class="info-note">Ambos modos ofrecen experiencias visuales diferentes</p>
            </div>
        </form>
    </section>
';

$plantilla->setContent($contenido);
$plantilla->render();
?>