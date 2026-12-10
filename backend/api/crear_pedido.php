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
$pedido = json_decode($datos, true); // true, indica que queremos convertir los objetos JSON en
                                     // arrays asociativos si no pudiera interpretar el JSON
                                     // correctamente json_decode() devuelve null

/*
1. React recoge y organiza los datos del cliente y los productos del carrito.

2. fetch() envía esos datos al servidor mediante una petición HTTP POST.

3. En este caso no utilizamos la clase FormData (que también se puede
   utilizar con formularios no controlados).

   FormData crea un objeto con pares clave-valor que el navegador envía
   como multipart/form-data. PHP puede interpretar esos datos y acceder
   a ellos mediante $_POST.

   En nuestro caso enviamos el objeto pedido convertido a formato JSON
   mediante JSON.stringify().

4. PHP recibe el contenido JSON y utiliza json_decode() para convertirlo
   en un array asociativo que pueda manejar.
*/

if ($pedido === null) {
    echo json_encode([
        "error" => "No se han recibido datos válidos" // array asociativo
                                                      // recordemos que en los arrays asociativos
                                                      // utilizamos las claves en lugar de índices numéricos
        /*
            json_encode()

            Convierte ese array asociativo de PHP en una cadena con formato JSON.

            El resultado sería:
            {
                "error": "No se han recibido datos válidos"
            }
            
            echo envía ese JSON como respuesta HTTP.

            NOTA IMPORTANTE: importante: no estamos mostrando una página HTML con un mensaje de error.
                             Estamos enviando una respuesta JSON que React podrá recibir y procesar
        */
    ]);
    exit; // detiene por completo la ejecución del archivo PHP crear_pedido.php
}

// Siguiente paso: comprobar que hemos recibido las dos partes antes de intentar guardar nada
//  en la base de datos.
if (!isset($pedido["datosCliente"]) || !isset($pedido["detallesPedido"])) {
    echo json_encode([
        "error" => "Faltan datos del pedido"
    ]);
        /*
            PHP crea el array asociativo a partir del JSON que le enviamos
            desde React mediante fetch():

            $pedido = [
                "datosCliente" => ["nombre" => "Juan"],
                "detallesPedido" => []
            ];

            isset() comprueba que existen las claves "datosCliente" y
            "detallesPedido" y que sus valores no son null.

            Si alguna no existe, isset() devuelve false.
            El operador ! invierte el resultado y se ejecuta el bloque
            que envía el mensaje de error a React.
        */
    exit;
}

// "detallesPedido" => []  Ahora vamos a comprobar que detallesPedido contenga productos.            
// Hasta ahora hemos comprobado que la clave existe y que su valor
// no es null, pero todavía falta comprobar que el array no esté vacío.
// Para evitar terminar guardando un pedido con los datos del cliente, pero sin ningún producto asociado
if (empty($pedido["detallesPedido"])) {
    echo json_encode([
        "error" => "El pedido no contiene productos"
    ]);
    exit;
}

// Vamos a comprobar los datos individuales del cliente.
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

$totalPedido = 0; /* Variable donde almacenaremos el importe total del pedido.
                     La inicializamos fuera del foreach para acumular los subtotales.*/
$preciosVerificados = []; // aqui se va a guardar el precio de cada producto comprado por el cliente extraido de la API

// Ahora vamos a preparar el siguiente paso: calcular el importe total del pedido en PHP.
// Hay un problema y es que el precio viene del navegador y un usuario con ciertos conocimientos podría:
// 1. Abrir las herramientas de desarrollador de Chrome (F12).
// 2. Inspeccionar el código JavaScript o la petición que envía el pedido.
// 3. Modificar el valor del precio de 50 € a 1 €.
// 4. Enviar la petición a PHP con ese precio modificado.
// La idea es sencilla: React puede decirnos qué producto quiere comprar y cuántas unidades, pero PHP
// debe comprobar cuánto cuesta realmente así Así evitamos que alguien pueda comprar un producto
// de 50 € pagando 1 €
foreach ($pedido["detallesPedido"] as $producto) {

   // creamos la url
   $url = "https://dummyjson.com/products/" . $producto["producto_api_id"]; // En PHP el . concatena

   /* hacemos la petición a la API DummyJSON desde PHP
      DummyJSON tiene unas rutas de consulta definidas de antemano
      Por ejemplo:
        https://dummyjson.com/products -> Devuelve la lista de productos.
        https://dummyjson.com/products/15 -> Devuelve los datos del producto cuyo ID es 15.

        La API sabe qué tiene que hacer porque sus desarrolladores han establecido esa correspondencia entre
        las direcciones y las operaciones.

        Además conviene saber que estamos solicitando el producto completo no solo el precio
    */
   
   $respuesta = file_get_contents($url);
     /*
        Por ejemplo nos devuelve:
            {
                "id": 15,
                "title": "Teclado mecánico",
                "price": 49.99,
                "stock": 25,
                "category": "electronics"
                }
    */

   // Ahora que tenemos la respuesta de DummyJSON, necesitamos convertirla para poder acceder a sus datos.
   $datosProducto = json_decode($respuesta, true);
   /*   json_decode() no crea un array asociativo por ejemplo:

        $datosProducto["id"];       // 15
        $datosProducto["title"];    // Teclado mecánico
        $datosProducto["price"];    // 49.99
        $datosProducto["stock"];    // 25
   */

   if (!isset($datosProducto["price"])) {
    echo json_encode([
        "error" => "No se ha podido obtener el precio del producto"
    ]);
    exit;
    }
     
    // Calculamos el subtotal de cada producto teniendo en cuenta
    // su precio y la cantidad de unidades que quiere comprar el cliente.
    $precio = $datosProducto["price"];
    $cantidad = $producto["cantidad"];

    $subtotal = $precio * $cantidad;

    // Ahora vamos a calcular el total general del pedido, sumando los subtotales de todos los productos.
    $totalPedido += $subtotal;

    $preciosVerificados[$producto["producto_api_id"]] = $precio;/* Extraemos el precio de cada producto del carrito desde la api 
                                                                   no debemos fiarnos del precio que llega desde React: alguien
                                                                   podría modificarlo p.ej.:
                                                                   $preciosVerificados = [
                                                                                             15 => 49.99,
                                                                                             20 => 129.99
                                                                                         ];*/
}

// Guardamos los datos del cliente y el importe total en la tabla pedidos.
$sql = "INSERT INTO pedidos (nombre, apellidos, email, direccion, total)
        VALUES (:nombre, :apellidos, :email, :direccion, :total)"; // Utilizamos consultas preparadas de PDO
                                                                   // parámetros para evitar inyecciones SQL

/*
prepare() todavía no inserta nada en la base de datos. Simplemente prepara la consulta
para poder ejecutarla posteriormente.   

PDO realiza lo siguiente:
1. Recibe la instrucción SQL.
2. La prepara para poder ejecutarla posteriormente con sus parámetros.
3. Devuelve un objeto PDOStatement, que guardamos en $consulta.
*/                                                                                                                            
$consulta = $conexion->prepare($sql);

// execute() recoge los valores del array asociativo
// los asocia con los parámetros de la consulta preparada
// ejecuta el INSERT en MYSQL
$consulta->execute([
    ":nombre" => $pedido["datosCliente"]["nombre"],
    ":apellidos" => $pedido["datosCliente"]["apellidos"],
    ":email" => $pedido["datosCliente"]["email"],
    ":direccion" => $pedido["datosCliente"]["direccion"],
    ":total" => $totalPedido
]);

/* 
Recupera el número de ID que MySQL acaba de asignar al pedido de forma automática 
¿Por qué necesitamos ese ID?
Porque después insertaremos los productos en detalle_pedido y tendremos que indicar
a qué pedido pertenece cada uno.
Por ejemplo:
- Tabla pedidos: MYSQL asiga id 25 al pedido.
- Tabla detalle_pedido: todos los productos de esa compra tendrán pedido_id = 25.
*/
$idPedido = $conexion->lastInsertId();

$sqlDetalle = "INSERT INTO detalle_pedido
    (pedido_id, producto_api_id, nombre_producto, imagen, cantidad, precio)
    VALUES (:pedido_id, :producto_api_id, :nombre_producto, :imagen, :cantidad, :precio)";

$consultaDetalle = $conexion->prepare($sqlDetalle);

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

    echo json_encode([
    "mensaje" => "Pedido creado correctamente",
    "idPedido" => $idPedido
    ]); /*
            Esto hará que PHP devuelva un JSON parecido a este:
                {
                    "mensaje": "Pedido creado correctamente",
                    "idPedido": "2"
                }
      */
?>