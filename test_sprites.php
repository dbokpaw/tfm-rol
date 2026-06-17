<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Test de Sprites</title>
    <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        .sprite-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 20px;
            margin-top: 20px;
        }
        .sprite-card {
            border: 1px solid #ccc;
            padding: 20px;
            text-align: center;
            border-radius: 10px;
        }
        .sprite-card img {
            width: 150px;
            height: 150px;
            object-fit: contain;
        }
        .sprite-card .nombre {
            font-weight: bold;
            margin-top: 10px;
        }
        .sprite-card .ruta {
            font-size: 12px;
            color: #666;
            word-break: break-all;
        }
        .ok { color: green; font-weight: bold; }
        .error { color: red; font-weight: bold; }
    </style>
</head>
<body>
    <h1>Test de Sprites</h1>
    
    <div class="sprite-grid">
        <?php
        $sprites = [
            'Ergon Normal' => '/tfm_rol/asistentes/sprites/ergon-normal.png',
            'Ergon Hablando' => '/tfm_rol/asistentes/sprites/ergon-hablando.png',
            'Ergon Pensando' => '/tfm_rol/asistentes/sprites/ergon-pensando.png',
            'Ergon Feliz' => '/tfm_rol/asistentes/sprites/ergon-feliz.png',
            'Hodos Normal' => '/tfm_rol/asistentes/sprites/hodos-normal.png',
            'Hodos Hablando' => '/tfm_rol/asistentes/sprites/hodos-hablando.png',
            'Hodos Registrando' => '/tfm_rol/asistentes/sprites/hodos-registrando.png',
            'Hodos Feliz' => '/tfm_rol/asistentes/sprites/hodos-feliz.png',
        ];
        
        foreach ($sprites as $nombre => $ruta):
            $ruta_absoluta = $_SERVER['DOCUMENT_ROOT'] . $ruta;
            $existe = file_exists($ruta_absoluta);
        ?>
        <div class="sprite-card">
            <img src="<?php echo $ruta; ?>" alt="<?php echo $nombre; ?>" 
                 onerror="this.onerror=null; this.src='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiB2aWV3Qm94PSIwIDAgMTUwIDE1MCI+PHJlY3Qgd2lkdGg9IjE1MCIgaGVpZ2h0PSIxNTAiIGZpbGw9IiNmMGYwZjAiLz48dGV4dCB4PSI3NSIgeT0iNzUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk5OSI/Tm8gaW1hZ2U8L3RleHQ+PC9zdmc+';">
            <div class="nombre"><?php echo $nombre; ?></div>
            <div class="ruta"><?php echo $ruta; ?></div>
            <div class="<?php echo $existe ? 'ok' : 'error'; ?>">
                <?php echo $existe ? '✅ Archivo existe' : '❌ Archivo NO existe'; ?>
            </div>
        </div>
        <?php endforeach; ?>
    </div>
</body>
</html>