
# Tienda Online

Aplicación web de comercio electrónico desarrollada con React, PHP y MySQL. Permite consultar un catálogo de productos obtenido mediante una API externa, gestionar un carrito de compra y realizar pedidos.

## Capturas de pantalla

- Página principal y catálogo de productos.
![Página principal](capturas/Captura1.png)
- Carrito de compra.
![Carrito de compra](capturas/Captura2.png)
- Formulario de finalización de compra.
![Pedido realizado](capturas/Captura3.png)

## Tecnologías utilizadas

### Frontend
- React
- JavaScript
- Vite
- React Router
- CSS
- Lucide React

### Backend
- PHP
- MySQL
- PDO

### API externa
- [DummyJSON](https://dummyjson.com/): API utilizada para obtener la información del catálogo de productos.

## Funcionalidades

- Visualización dinámica de productos obtenidos desde una API externa.
- Filtrado de productos por categoría.
- Filtro de productos por precio.
- Añadir productos al carrito.
- Modificar las cantidades y eliminar productos del carrito.
- Cálculo automático del importe total.
- Persistencia del carrito mediante `localStorage`.
- Formulario de datos del cliente para finalizar la compra.
- Envío de pedidos al backend mediante `fetch()` y JSON.
- Validación de los datos recibidos en PHP.
- Almacenamiento de pedidos y sus correspondientes productos en MySQL.

## Base de datos

La aplicación utiliza MySQL para almacenar la información de los pedidos.

Se utilizan dos tablas:

**pedidos**

Almacena los datos del cliente, la fecha y el importe total de la compra.

**detalle_pedido**

Almacena los productos incluidos en cada pedido, su identificador en la API, nombre, imagen, cantidad y precio.

El catálogo de productos no se almacena en MySQL, ya que se obtiene directamente de DummyJSON.

## Funcionamiento de la aplicación

1. React solicita los productos a DummyJSON mediante `fetch()`.
2. El usuario consulta el catálogo y aplica los filtros disponibles.
3. Los productos seleccionados se incorporan al carrito.
4. El carrito mantiene su información mediante `localStorage`.
5. Al finalizar la compra, React envía los datos del cliente y los productos al backend mediante una petición POST con formato JSON.
6. PHP recibe y valida los datos.
7. PHP consulta los precios originales en DummyJSON y calcula el importe total del pedido.
8. Finalmente, se guardan el pedido y sus detalles en MySQL.

## Instalación y puesta en marcha

### Requisitos

- XAMPP (Apache, PHP y MySQL).
- Node.js y npm.
- Navegador web.

### 1. Clonar el repositorio

git clone URL_DEL_REPOSITORIO

### 2. Preparar el backend

Copiar la carpeta del proyecto dentro del directorio `htdocs` de XAMPP.

La ruta habitual es:

C:\xampp\htdocs\tienda-online

### 3. Crear la base de datos

Desde phpMyAdmin:

1. Crear una base de datos llamada `tienda-online`.
2. Importar el archivo SQL incluido en el repositorio.

### 4. Configurar la conexión

Revisar el archivo `backend/config/conexion.php` y configurar los datos de conexión a MySQL según el entorno local.

### 5. Instalar las dependencias

Desde la carpeta del proyecto, ejecutar:

npm install

### 6. Iniciar el frontend

npm run dev

Vite mostrará la dirección local desde la que se puede acceder a la aplicación.

**Importante:** Para que la aplicación funcione correctamente, Apache y MySQL deben estar iniciados desde XAMPP.

## Posibles mejoras futuras

- Sistema de registro e inicio de sesión.
- Historial de pedidos por usuario.
- Integración de una pasarela de pago.

Estas funcionalidades no están implementadas en la versión actual.