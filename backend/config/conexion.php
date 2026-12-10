<?php

// Datos para la conexión
$host = "localhost";
$bd = "tienda-online";
$usuario = "root";
$password = "";

try {

    $conexion = new PDO( // Clase PHP que permite crear y gestionar conexiones a bases de datos.
        "mysql:host=$host;dbname=$bd;charset=utf8mb4",
        $usuario,
        $password
    ); // Creamos un objeto PDO e intentamos establecer la conexión con la BD.

    $conexion->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // setAttribute(): establece una configuración del objeto PDO.
    // PDO::ATTR_ERRMODE: indica que queremos configurar el modo de gestión de errores.
    // PDO::ERRMODE_EXCEPTION: indica que los errores se comuniquen mediante excepciones.

} catch (PDOException $e) { 

    // PDOException es una clase que representa las excepciones
    // que pueden producirse al trabajar con PDO.

    echo "Error de conexión: " . $e->getMessage();

    // $e: es un objeto que contiene información sobre la excepción.
    // getMessage(): devuelve el mensaje que describe el error.

}

?>
