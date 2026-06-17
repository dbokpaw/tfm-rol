<?php
header('Content-Type: text/css');

// Determinar qué página está solicitando CSS
$page = $_GET['page'] ?? 'general';

/* —————— La base —————— */
include 'base.css';

/* —————— El layout —————— */
include 'layoutact.css';

/* —————— Los componentes —————— */
include 'componentesact.css';

/* —————— Los formularios —————— */
include 'formsact.css';

/* —————— Diseño responsive específico —————— */
include 'responsiveact2.css';

/* —————— CSS específico de página login —————— */
include 'login.css';

?>