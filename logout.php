<?php
// Iniciamos sesión para poder destruirla
session_start();

// Destruimos todas las variables de sesión
$_SESSION = array();

// Si se usa una cookie de sesión, eliminarla
if (ini_get("session.use_cookies")) {
    $params = session_get_cookie_params();
    setcookie(session_name(), '', time() - 42000,
        $params["path"], $params["domain"],
        $params["secure"], $params["httponly"]
    );
}

// Destruimos la sesión
session_destroy();

// Redirigimos a la página principal
header("Location: index.php");
exit;
?>