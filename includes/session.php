<?php
// Iniciar sesión si no está iniciada
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

function isLoggedIn() {
    return isset($_SESSION['user_id']) && $_SESSION['logged_in'] === true;
}

function getCurrentUser() {
    if (!isLoggedIn()) return null;
    
    return [
        'id' => $_SESSION['user_id'],
        'username' => $_SESSION['username'],
        'rol' => $_SESSION['rol']
    ];
}

function isAdmin() {
    return isLoggedIn() && $_SESSION['rol'] === 'Administrador';
}

function requireLogin() {
    if (!isLoggedIn()) {
        header('Location: login.php?error=acceso_denegado');
        exit;
    }
}

function requireAdmin() {
    requireLogin();
    if (!isAdmin()) {
        header('Location: index.php?error=permisos');
        exit;
    }
}
?>