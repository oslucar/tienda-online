<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// Incluimos la conexión a la base de datos
require_once "../config/conexion.php";


// Recibimos los datos enviados desde React
$datos = file_get_contents("php://input");

// Convertimos el JSON recibido en un array asociativo de PHP
$pedido = json_decode($datos, true);

if ($pedido === null) {
    echo json_encode([
        "error" => "No se han recibido datos válidos"    
    ]);
    exit; 
}

// Comprobamos que se hayan recibido los datos del cliente y los productos
if (!isset($pedido["datosCliente"]) || !isset($pedido["detallesPedido"])) {
    echo json_encode([
        "error" => "Faltan datos del pedido"
    ]);       
    exit;
}

// Comprobamos que el pedido contenga al menos un producto
if (empty($pedido["detallesPedido"])) {
    echo json_encode([
        "error" => "El pedido no contiene productos"
    ]);
    exit;
}

// Validamos que se hayan recibido todos los datos del cliente
if (
    empty($pedido["datosCliente"]["nombre"]) ||
    empty($pedido["datosCliente"]["apellidos"]) ||
    empty($pedido["datosCliente"]["email"]) ||
    empty($pedido["datosCliente"]["direccion"])
) {
    echo json_encode([
        "error" => "Faltan datos del cliente"
    ]);
    exit;
}

// Inicializamos el total y almacenamos los precios verificados
$totalPedido = 0; 
$preciosVerificados = []; 

// Consultamos los precios reales de los productos en DummyJSON
// No confiamos en los precios enviados desde React, ya que podrían modificarse desde el navegador
foreach ($pedido["detallesPedido"] as $producto) {
  
   // Construimos la URL para consultar cada producto por su ID
   $url = "https://dummyjson.com/products/" . $producto["producto_api_id"];    
   
   $respuesta = file_get_contents($url);
    

   // Convertimos la respuesta JSON en un array asociativo
   $datosProducto = json_decode($respuesta, true);

   if (!isset($datosProducto["price"])) {
        echo json_encode([
        "error" => "No se ha podido obtener el precio del producto"
    ]);
    exit;
    }
     
    // Calculamos el subtotal según el precio verificado y la cantidad solicitada
    $precio = $datosProducto["price"];
    $cantidad = $producto["cantidad"];

    $subtotal = $precio * $cantidad;

    // Acumulamos los subtotales para obtener el importe total del pedido
    $totalPedido += $subtotal;

    // Guardamos el precio verificado de cada producto para utilizarlo al guardar el pedido
    $preciosVerificados[$producto["producto_api_id"]] = $precio;
}

// Guardamos los datos del cliente y el importe total en la tabla pedidos.
$sql = "INSERT INTO pedidos (nombre, apellidos, email, direccion, total)
        VALUES (:nombre, :apellidos, :email, :direccion, :total)"; 
     
// Preparamos la consulta para evitar inyecciones SQL 
$consulta = $conexion->prepare($sql);

// Ejecutamos la consulta con los datos del cliente y el total calculado
$consulta->execute([
    ":nombre" => $pedido["datosCliente"]["nombre"],
    ":apellidos" => $pedido["datosCliente"]["apellidos"],
    ":email" => $pedido["datosCliente"]["email"],
    ":direccion" => $pedido["datosCliente"]["direccion"],
    ":total" => $totalPedido
]);

// Recuperamos el ID generado para asociar los productos al pedido
$idPedido = $conexion->lastInsertId();

$sqlDetalle = "INSERT INTO detalle_pedido
    (pedido_id, producto_api_id, nombre_producto, imagen, cantidad, precio)
    VALUES (:pedido_id, :producto_api_id, :nombre_producto, :imagen, :cantidad, :precio)";

$consultaDetalle = $conexion->prepare($sqlDetalle);

// Guardamos cada producto asociado al pedido creado
foreach ($pedido["detallesPedido"] as $producto) {

    $consultaDetalle->execute([
        ":pedido_id" => $idPedido,
        ":producto_api_id" => $producto["producto_api_id"],
        ":nombre_producto" => $producto["nombre_producto"],
        ":imagen" => $producto["imagen"],
        ":cantidad" => $producto["cantidad"],
        ":precio" => $preciosVerificados[$producto["producto_api_id"]]
    ]);

}

// Devolvemos a React la confirmación del pedido y su identificador
echo json_encode([
    "mensaje" => "Pedido creado correctamente",
    "idPedido" => $idPedido
]); 
?>