<?php
// Iniciar sesión
session_start();

// Credenciales válidas
$usuarios_validos = [
    'user' => [
        'password' => 'user',
        'rol' => 'Usuario',
        'id' => 1
    ],
    'admin' => [
        'password' => 'admin',
        'rol' => 'Administrador',
        'id' => 2
    ]
];

// Obtener datos del formulario
$username = isset($_POST['nombre']) ? trim($_POST['nombre']) : '';
$password = isset($_POST['password']) ? trim($_POST['password']) : '';

// Validar credenciales
if (isset($usuarios_validos[$username]) && $usuarios_validos[$username]['password'] === $password) {
    // Cuando las credenciales son correctas, guardar en SESIÓN
    $_SESSION['user_id'] = $usuarios_validos[$username]['id'];
    $_SESSION['username'] = $username;
    $_SESSION['rol'] = $usuarios_validos[$username]['rol'];
    $_SESSION['logged_in'] = true;
    
    // Redirigir a index.php SIN parámetros en la URL
    header("Location: index.php");
    exit;
} else {
    // Cuando las credenciales son incorrectas
    header("Location: login.php?error=1");
    exit;
}
?>