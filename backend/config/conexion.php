<?php

// Datos para la conexión
$host = "localhost";
$bd = "tienda-online";
$usuario = "root";
$password = "";

try {
    // Creamos la conexión con la base de datos mediante PDO
    $conexion = new PDO( 
        "mysql:host=$host;dbname=$bd;charset=utf8mb4",
        $usuario,
        $password
    ); 

    // Configuramos PDO para gestionar los errores mediante excepciones
    $conexion->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);   

} catch (PDOException $e) {    

    echo "Error de conexión: " . $e->getMessage();
    
}

?>
