-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 08-11-2025 a las 23:38:32
-- Versión del servidor: 10.4.28-MariaDB
-- Versión de PHP: 8.2.4

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `farmacia_db`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `carrito`
--

CREATE TABLE `carrito` (
  `id` int(11) NOT NULL,
  `usuario_id` int(11) NOT NULL,
  `producto_id` int(11) NOT NULL,
  `cantidad` int(11) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `detalle_pedidos`
--

CREATE TABLE `detalle_pedidos` (
  `id` int(11) NOT NULL,
  `pedido_id` int(11) NOT NULL,
  `producto_id` int(11) DEFAULT NULL,
  `nombre_producto` varchar(100) DEFAULT NULL,
  `precio` decimal(10,2) DEFAULT NULL,
  `cantidad` int(11) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `detalle_pedidos`
--

INSERT INTO `detalle_pedidos` (`id`, `pedido_id`, `producto_id`, `nombre_producto`, `precio`, `cantidad`) VALUES
(1, 2, 2, 'Vitamina C 1g', 60.00, 1),
(2, 2, 3, 'Gel antibacterial', 45.00, 1),
(3, 3, 2, 'Vitamina C 1g', 60.00, 1),
(4, 3, 4, 'Ibuprofeno 400mg', 55.00, 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pedidos`
--

CREATE TABLE `pedidos` (
  `id` int(11) NOT NULL,
  `fecha` timestamp NOT NULL DEFAULT current_timestamp(),
  `total` decimal(10,2) NOT NULL,
  `nombre_cliente` varchar(100) DEFAULT NULL,
  `email_cliente` varchar(100) DEFAULT NULL,
  `estado` enum('pendiente','pagado','cancelado') DEFAULT 'pagado'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `pedidos`
--

INSERT INTO `pedidos` (`id`, `fecha`, `total`, `nombre_cliente`, `email_cliente`, `estado`) VALUES
(1, '2025-11-07 00:50:13', 100.00, 'Aziel Israel', 'marinisrael25@gmail.com', 'pagado'),
(2, '2025-11-07 00:55:07', 105.00, 'Aziel Israel', 'marinisrael25@gmail.com', 'pagado'),
(3, '2025-11-07 17:03:54', 115.00, 'Gustavo', 'miguelyael@gmail.com', 'pagado');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `productos`
--

CREATE TABLE `productos` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `descripcion` text DEFAULT NULL,
  `precio` decimal(10,2) NOT NULL,
  `categoria` enum('medicina','suplemento','higiene','otros') DEFAULT 'otros',
  `imagen` varchar(255) DEFAULT NULL,
  `stock` int(11) DEFAULT 0,
  `fecha_creacion` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `productos`
--

INSERT INTO `productos` (`id`, `nombre`, `descripcion`, `precio`, `categoria`, `imagen`, `stock`, `fecha_creacion`) VALUES
(1, 'Paracetamol 500mg', 'Tabletas para aliviar el dolor y la fiebre.', 35.00, 'medicina', 'paracetamol.jpg', 50, '2025-11-05 03:35:01'),
(2, 'Vitamina C 1g', 'Refuerza el sistema inmunológico.', 60.00, 'suplemento', 'vitaminac.jpg', 40, '2025-11-05 03:35:01'),
(3, 'Gel antibacterial', 'Protección efectiva contra bacterias.', 45.00, 'higiene', 'gel.jpg', 100, '2025-11-05 03:35:01'),
(4, 'Ibuprofeno 400mg', 'Antiinflamatorio y analgésico.', 55.00, 'medicina', 'ibuprofeno.jpg', 60, '2025-11-05 03:35:01'),
(5, 'Jabón antibacterial Dettol', 'Elimina el 99.9% de las bacterias, ideal para el cuidado diario.', 40.00, 'higiene', 'jabon_dettol.jpg', 80, '2025-11-07 17:43:03'),
(6, 'Pasta dental Colgate Total', 'Protección completa para dientes y encías.', 35.00, 'higiene', 'colgate.jpg', 100, '2025-11-07 17:43:03'),
(7, 'Enjuague bucal Listerine', 'Previene el mal aliento y elimina bacterias.', 65.00, 'higiene', 'listerine.jpg', 70, '2025-11-07 17:43:03'),
(8, 'Desodorante Rexona', 'Protección contra el sudor durante 48 horas.', 55.00, 'higiene', 'rexona.jpg', 60, '2025-11-07 17:43:03'),
(9, 'Omeprazol 20mg', 'Medicamento para el alivio de la acidez y reflujo gástrico.', 45.00, 'medicina', 'omeprazol.jpg', 50, '2025-11-07 17:43:03'),
(10, 'Loratadina 10mg', 'Antialérgico para aliviar síntomas de alergias.', 38.00, 'medicina', 'loratadina.jpg', 65, '2025-11-07 17:43:03'),
(11, 'Diclofenaco 50mg', 'Antiinflamatorio para dolores musculares o articulares.', 42.00, 'medicina', 'diclofenaco.jpg', 70, '2025-11-07 17:43:03'),
(12, 'Salbutamol Inhalador', 'Broncodilatador para aliviar síntomas del asma.', 120.00, 'medicina', 'salbutamol.jpg', 30, '2025-11-07 17:43:03'),
(13, 'Calcio + Vitamina D', 'Ayuda a fortalecer huesos y dientes.', 85.00, 'suplemento', 'calcio_vitd.jpg', 40, '2025-11-07 17:43:03'),
(14, 'Omega 3 1000mg', 'Apoya la salud del corazón y el sistema circulatorio.', 95.00, 'suplemento', 'omega3.jpg', 35, '2025-11-07 17:43:03'),
(15, 'Proteína Whey 1kg', 'Suplemento de proteína para deportistas.', 350.00, 'suplemento', 'whey.jpg', 25, '2025-11-07 17:43:03'),
(16, 'Magnesio 500mg', 'Ayuda a reducir el cansancio y la fatiga.', 70.00, 'suplemento', 'magnesio.jpg', 50, '2025-11-07 17:43:03'),
(17, 'Alcohol en Gel 500ml', 'Gel desinfectante para manos.', 50.00, 'otros', 'alcohol_gel.jpg', 120, '2025-11-07 17:43:03'),
(18, 'Mascarilla quirúrgica (paquete 50)', 'Mascarillas desechables de 3 capas.', 110.00, 'otros', 'mascarilla.jpg', 90, '2025-11-07 17:43:03'),
(19, 'Algodón Farmacéutico 100g', 'Para limpieza y curaciones médicas.', 25.00, 'otros', 'algodon.jpg', 150, '2025-11-07 17:43:03'),
(20, 'Termómetro infrarrojo', 'Mide la temperatura sin contacto.', 180.00, 'otros', 'termometro.jpg', 40, '2025-11-07 17:43:03');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `carrito`
--
ALTER TABLE `carrito`
  ADD PRIMARY KEY (`id`),
  ADD KEY `usuario_id` (`usuario_id`),
  ADD KEY `producto_id` (`producto_id`);

--
-- Indices de la tabla `detalle_pedidos`
--
ALTER TABLE `detalle_pedidos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pedido_id` (`pedido_id`);

--
-- Indices de la tabla `pedidos`
--
ALTER TABLE `pedidos`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `productos`
--
ALTER TABLE `productos`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `carrito`
--
ALTER TABLE `carrito`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `detalle_pedidos`
--
ALTER TABLE `detalle_pedidos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de la tabla `pedidos`
--
ALTER TABLE `pedidos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `productos`
--
ALTER TABLE `productos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `carrito`
--
ALTER TABLE `carrito`
  ADD CONSTRAINT `carrito_ibfk_1` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `carrito_ibfk_2` FOREIGN KEY (`producto_id`) REFERENCES `productos` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `detalle_pedidos`
--
ALTER TABLE `detalle_pedidos`
  ADD CONSTRAINT `detalle_pedidos_ibfk_1` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
