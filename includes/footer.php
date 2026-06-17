<!-- El footer -->
<footer class="footer">
    <p>&copy; <?php echo date('Y'); ?> Sofía González. Esta web ha sido diseñada para el Trabajo de Fin de Máster en Letras Digitales.</p>
    <p>Diseño inspirado en CV y Portfolio.</p>
    <p>Contacto: <a href="mailto:sogonz06@ucm.es">sogonz06@ucm.es</a></p>
    
    <!-- Mostrar modo actual -->
    <?php if ($isLogged ?? false): ?>
        <p class="current-mode">
            Modo actual: <strong><?php echo $currentRol ?? 'Usuario'; ?></strong>
            <?php if ($username ?? false): ?>
                | Usuario: <strong><?php echo $username; ?></strong>
            <?php endif; ?>
        </p>
    <?php endif; ?>
</footer>