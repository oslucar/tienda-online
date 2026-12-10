-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 10-12-2026 a las 11:56:42
-- Versión del servidor: 10.11.19-MariaDB
-- Versión de PHP: 8.3.37

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `tienda-online`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `detalle_pedido`
--

CREATE TABLE `detalle_pedido` (
  `id` int(11) NOT NULL,
  `pedido_id` int(11) NOT NULL,
  `producto_api_id` int(11) NOT NULL,
  `nombre_producto` varchar(150) NOT NULL,
  `imagen` varchar(255) DEFAULT NULL,
  `cantidad` int(11) NOT NULL,
  `precio` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `detalle_pedido`
--

INSERT INTO `detalle_pedido` (`id`, `pedido_id`, `producto_api_id`, `nombre_producto`, `imagen`, `cantidad`, `precio`) VALUES
(7, 3, 6, 'Calvin Klein CK One', 'https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/thumbnail.webp', 1, 49.99),
(8, 3, 18, 'Cat Food', 'https://cdn.dummyjson.com/product-images/groceries/cat-food/thumbnail.webp', 1, 8.99),
(9, 4, 13, 'Bedside Table African Cherry', 'https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/thumbnail.webp', 1, 299.99),
(10, 4, 17, 'Beef Steak', 'https://cdn.dummyjson.com/product-images/groceries/beef-steak/thumbnail.webp', 1, 12.99),
(11, 5, 17, 'Beef Steak', 'https://cdn.dummyjson.com/product-images/groceries/beef-steak/thumbnail.webp', 1, 12.99),
(12, 5, 21, 'Cucumber', 'https://cdn.dummyjson.com/product-images/groceries/cucumber/thumbnail.webp', 1, 1.49),
(13, 5, 25, 'Green Bell Pepper', 'https://cdn.dummyjson.com/product-images/groceries/green-bell-pepper/thumbnail.webp', 1, 1.29),
(14, 6, 7, 'Chanel Coco Noir Eau De', 'https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/thumbnail.webp', 1, 129.99),
(15, 6, 18, 'Cat Food', 'https://cdn.dummyjson.com/product-images/groceries/cat-food/thumbnail.webp', 2, 8.99),
(20, 9, 7, 'Chanel Coco Noir Eau De', 'https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/thumbnail.webp', 1, 129.99),
(21, 9, 3, 'Powder Canister', 'https://cdn.dummyjson.com/product-images/beauty/powder-canister/thumbnail.webp', 1, 14.99),
(22, 9, 9, 'Dolce Shine Eau de', 'https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/thumbnail.webp', 1, 69.99),
(23, 9, 22, 'Dog Food', 'https://cdn.dummyjson.com/product-images/groceries/dog-food/thumbnail.webp', 1, 10.99),
(24, 9, 28, 'Ice Cream', 'https://cdn.dummyjson.com/product-images/groceries/ice-cream/thumbnail.webp', 1, 5.49);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pedidos`
--

CREATE TABLE `pedidos` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `apellidos` varchar(150) NOT NULL,
  `email` varchar(150) NOT NULL,
  `direccion` varchar(255) NOT NULL,
  `fecha` datetime DEFAULT current_timestamp(),
  `total` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `pedidos`
--

INSERT INTO `pedidos` (`id`, `nombre`, `apellidos`, `email`, `direccion`, `fecha`, `total`) VALUES
(3, 'Juan', 'Hernández', 'juan@gmail.com', 'Calle Mayor 15, Madrid', '2026-12-09 15:28:26', 58.98),
(4, 'Susana', 'Dario', 'Susan@gmail.com', 'Calle Bastión 12, Madrid', '2026-12-09 15:32:17', 312.98),
(5, 'Alba', 'María', 'Alba@gmail.com', 'Calle Olmos 16, Madrid', '2026-12-10 10:30:03', 15.77),
(6, 'Alberto', 'Paez', 'AlbertoP@gmail.com', 'Calle Emiratos 45, Madrid', '2026-12-10 10:35:39', 147.97),
(9, 'Ana', 'Toboso', 'AnaToboso@gmail.com', 'Calle Álava 16, Avila', '2026-12-10 11:24:14', 231.45);

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `detalle_pedido`
--
ALTER TABLE `detalle_pedido`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pedido_id` (`pedido_id`);

--
-- Indices de la tabla `pedidos`
--
ALTER TABLE `pedidos`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `detalle_pedido`
--
ALTER TABLE `detalle_pedido`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT de la tabla `pedidos`
--
ALTER TABLE `pedidos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `detalle_pedido`
--
ALTER TABLE `detalle_pedido`
  ADD CONSTRAINT `detalle_pedido_ibfk_1` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
