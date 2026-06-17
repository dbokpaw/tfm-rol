<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo htmlspecialchars($page_title); ?></title>
    
    <!-- CSS Principal -->
    <link rel="stylesheet" href="css/base.css">
    <link rel="stylesheet" href="css/<?php echo htmlspecialchars($page_css); ?>">
    <link rel="stylesheet" href="css/asistentes.css">
    
    <?php echo $additional_head; ?>
</head>
<body>