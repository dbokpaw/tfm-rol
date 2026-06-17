<?php
// navbar.php - NO iniciar sesión aquí, ya se inició en Plantilla.php
// Las variables $isLogged, $username, $currentRol vienen de Plantilla.php
?>

<!-- Barra de navegación superior -->
<nav class="navbar">
    <div class="nav-buttons">
        <button type="button" onclick="history.back()">&#8592;</button>
        <button type="button" onclick="history.forward()">&#8594;</button>
        <button type="button" onclick="location.reload()">&#10227;</button>
        
        <!-- Mostrar información del usuario si está logueado -->
        <?php if ($isLogged ?? false): ?>
            <div class="user-info">
                <span class="user-icon">👤</span>
                <span class="user-name"><?php echo htmlspecialchars($username ?? 'Usuario'); ?></span>
                <span class="user-role <?php echo strtolower($currentRol ?? 'usuario'); ?>">
                    <?php echo htmlspecialchars($currentRol ?? 'Usuario'); ?>
                </span>
            </div>
        <?php endif; ?>
    </div> 
    
    <!-- Menú hamburguesa -->
    <input type="checkbox" id="menuToggle" class="menu-checkbox">
    <label for="menuToggle" class="menu-toggle">
        <span></span>
        <span></span>
        <span></span>
    </label>
    
    <!-- Menú de navegación -->
    <div class="nav-menu">
        <?php if ($isLogged ?? false): ?>
            <a href="logout.php" class="logout-link">
                Cerrar sesión
            </a>
        <?php else: ?>
            <a href="login.php" class="login-link">
                Iniciar sesión
            </a>
        <?php endif; ?>
        
        <a href="index.php">Inicio</a>
        <a href="universo.php">Universo</a>
        <a href="alumnas.php">Alumnas</a>
        <a href="fdp.php">Fichas de personajes</a>
        <a href="contactar.php">Contactar</a>
        <a href="comprar.php">Comprar</a>
        <a href="bootstrap/indexbt.html">Ofertas</a>
    </div>
    
    <!-- AÑADIDO: id y name al campo de búsqueda -->
    <input type="text" class="search-bar" id="busqueda" name="busqueda" placeholder="Buscar información...">
</nav>

<!-- Overlay para cerrar menú -->
<label for="menuToggle" class="menu-overlay"></label>