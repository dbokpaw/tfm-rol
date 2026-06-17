<?php
/* Plantilla base para todas las páginas del sitio */

class Plantilla {
    // Propiedades de la página
    private $author = "";
    private $page_title = "";
    private $page_css = "";
    private $page_specific_js = "";
    private $content = "";
    private $additional_head = "";
    private $require_login = false;
    private $is_public_page = false;
    private $allowed_roles = [];

    // Propiedades de autentificación
    private $isLogged = false;
    private $currentRol = '';
    private $username = '';
    private $userId = '';
    
    // Constructor
    public function __construct($params = array()) {
        // Iniciar sesión si no está iniciada
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }
        
        // Priorizar datos de sesión sobre GET para mayor seguridad
        if (isset($_SESSION['user_id'])) {
            $this->isLogged = true;
            $this->userId = $_SESSION['user_id'];
            $this->currentRol = $_SESSION['rol'] ?? 'Usuario';
            $this->username = $_SESSION['username'] ?? '';
        } else {
            // Fallback a GET (para compatibilidad con código existente)
            $this->isLogged = isset($_GET["isLogged"]) ? $_GET["isLogged"] == 'true' : false;
            $this->currentRol = isset($_GET["rol"]) ? $_GET["rol"] : 'Usuario';
            $this->username = isset($_GET["username"]) ? $_GET["username"] : '';
            $this->userId = isset($_GET["user_id"]) ? $_GET["user_id"] : '';
        }

        // Establecer propiedades desde los parámetros
        $this->author = $params['author'] ?? 'Sofía González';
        $this->page_title = $params['page_title'] ?? 'Mi rincón en la web';
        $this->page_css = $params['page_css'] ?? 'styles.php';
        $this->page_specific_js = $params['page_specific_js'] ?? '';
        $this->additional_head = $params['additional_head'] ?? '';
        $this->require_login = $params['require_login'] ?? false;
        $this->is_public_page = $params['is_public_page'] ?? false;
        $this->allowed_roles = $params['allowed_roles'] ?? [];

        // Definir la ruta base
        if (!defined('ROOT_PATH')) {
            define('ROOT_PATH', __DIR__);
        }
    }
    
    // Método para establecer el contenido
    public function setContent($content) {
        $this->content = $content;
    }
    
    // Método para agregar contenido al head
    public function addToHead($html) {
        $this->additional_head .= $html . "\n";
    }
    
    // Método para obtener el username
    public function getUsername() {
        return $this->username;
    }
    
    // Método para obtener el rol actual
    public function getCurrentRol() {
        return $this->currentRol;
    }
    
    // Método para obtener el userId
    public function getUserId() {
        return $this->userId;
    }
    
    // Método para verificar si es admin
    public function isAdmin() {
        return $this->isLogged && ($this->currentRol === 'Administrador' || $this->currentRol === 'admin');
    }
    
    // Método para obtener parámetros de autenticación para URLs
    private function getAuthParams() {
        if ($this->isLogged) {
            return '?isLogged=true&username=' . urlencode($this->username) . '&rol=' . urlencode($this->currentRol);
        }
        return '';
    }
    
    // Método para verificar si el usuario está logueado
    private function checkAuthentication() {
        // Si es una página pública, no requiere login
        if ($this->is_public_page) {
            return true;
        }
        
        // Si requiere login pero no está logueado, mostrar contenido restringido
        if ($this->require_login && !$this->isLogged) {
            $this->content = $this->getNotLoggedMessage();
            return false;
        }
        
        // Verificar si el usuario tiene el rol necesario para acceder a la página
        if (!empty($this->allowed_roles) && !in_array($this->currentRol, $this->allowed_roles)) {
            $this->content = $this->getRoleDeniedMessage();
            return false;
        }
    
        return true;
    }
    
    // Mensaje cuando no se ha iniciado sesión
    private function getNotLoggedMessage() {
        return '
        <section class="error-section">
            <h2>¡Acceso denegado!</h2>
            <p>Debes iniciar sesión para ver el contenido.</p>
            <a href="login.php" class="btn">Ir al inicio de sesión</a>
        </section>
        ';
    }
    
    // Mensaje cuando no tiene el rol adecuado
    private function getRoleDeniedMessage() {
        return '
        <section class="error-section">
            <h2>¡Acceso restringido!</h2>
            <p>No tienes permisos para acceder a esta página.</p>
            <p>Tu rol actual: <strong>' . htmlspecialchars($this->currentRol) . '</strong></p>
            <a href="index.php' . $this->getAuthParams() . '" class="btn">Volver al inicio</a>
        </section>
        ';
    }
    
    // Método para obtener la clase CSS según el rol
    private function getRoleClass() {
        if ($this->isLogged) {
            return $this->isAdmin() ? 'role-admin' : 'role-user';
        }
        return 'role-guest';
    }
    
    // MÉTODO MODIFICADO: Incluir los asistentes flotantes (SIEMPRE, para pruebas)
    private function incluirAsistentes() {
        ?>
        <!-- Scripts de asistentes -->
        <script>
            // Variable global para indicar que el usuario es admin
            const usuarioAdmin = true;
            // URL de la API Flask
            const API_URL = 'http://127.0.0.1:5000';
            console.log('API_URL desde Plantilla:', API_URL);
        </script>
        <script src="asistentes/asistenteUI.js"></script>
        <script src="asistentes/ergon.js"></script>
        <script src="asistentes/hodos.js"></script>
        <script src="asistentes/hodos-chat.js"></script>
        <script src="asistentes/iniciar.js"></script>
        <?php
    }
    
    // Método para renderizar la página completa
    public function render() {
        // Verificar autenticación
        $this->checkAuthentication();
        
        // Obtener clase CSS según rol
        $roleClass = $this->getRoleClass();
        
        // Iniciar el buffer de salida
        ob_start();
        
        // Pasar variables a los archivos incluidos
        $author = $this->author;
        $page_title = $this->page_title;
        $page_css = $this->page_css;
        $page_specific_js = $this->page_specific_js;
        $additional_head = $this->additional_head;
        
        // Variables de autenticación para navbar.php
        $isLogged = $this->isLogged;
        $username = $this->username;
        $currentRol = $this->currentRol;
        $authParams = $this->getAuthParams();
        
        // Incluir header con la clase de rol
        include ROOT_PATH . '/includes/header.php';
        include ROOT_PATH . '/includes/navbar.php';
        
        // Contenedor principal
        echo '<div class="container ' . $roleClass . '">';
        
        // Sidebar
        include ROOT_PATH . '/includes/sidebar.php';
        
        // Contenido principal
        echo '<main class="content">';
        
        // Mostrar el contenido específico de la página
        echo $this->content;
        
        echo '</main>';
        echo '</div>';
        
        // Incluir footer (este archivo NO debe cerrar body/html)
        include ROOT_PATH . '/includes/footer.php';
        
        // Script específico de la página en caso de que exista
        if (!empty($this->page_specific_js)) {
            echo '<script src="js/' . htmlspecialchars($this->page_specific_js) . '"></script>';
        }
        
        // Incluir asistentes flotantes
        $this->incluirAsistentes();
        
        // Obtener el contenido del buffer
        $output = ob_get_clean();
        
        // Reemplazar la clase en el body
        $output = str_replace(
            '<body>', 
            '<body class="' . $roleClass . '">', 
            $output
        );
        
        // Enviar la salida
        echo $output;
    }
}

// Si se llama directamente a este archivo, redirigir
if (basename($_SERVER['PHP_SELF']) == basename(__FILE__)) {
    header('Location: index.php');
    exit;
}
?>