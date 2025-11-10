-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 10-11-2025 a las 06:30:33
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `farmacia_unificada`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `detalle_pedidos`
--

CREATE TABLE `detalle_pedidos` (
  `id` int(11) NOT NULL,
  `pedido_id` int(11) DEFAULT NULL,
  `nombre_producto` varchar(100) DEFAULT NULL,
  `cantidad` int(11) DEFAULT NULL,
  `precio` decimal(10,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pedidos`
--

CREATE TABLE `pedidos` (
  `id` int(11) NOT NULL,
  `nombre_cliente` varchar(100) DEFAULT NULL,
  `email_cliente` varchar(100) DEFAULT NULL,
  `fecha` timestamp NOT NULL DEFAULT current_timestamp(),
  `total` decimal(10,2) DEFAULT NULL,
  `estado` enum('pendiente','pagado','cancelado') DEFAULT 'pendiente'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `productos`
--

CREATE TABLE `productos` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `descripcion` text DEFAULT NULL,
  `precio` decimal(10,2) NOT NULL,
  `imagen` varchar(255) DEFAULT NULL,
  `stock` int(11) DEFAULT 0,
  `categoria` varchar(60) DEFAULT 'general'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `productos`
--

INSERT INTO `productos` (`id`, `nombre`, `descripcion`, `precio`, `imagen`, `stock`, `categoria`) VALUES
(64, 'Paracetamol 500mg', 'Analgésico y antipirético', 25.50, 'paracetamol.jpg', 100, 'Medicina'),
(65, 'Ibuprofeno 400mg', 'Antiinflamatorio y analgésico', 28.00, 'ibuprofeno.jpg', 90, 'Medicina'),
(66, 'Omeprazol 20mg', 'Tratamiento de gastritis y reflujo', 32.00, 'omeprazol.jpg', 80, 'Medicina'),
(67, 'Diclofenaco 50mg', 'Antiinflamatorio para dolores musculares', 30.00, 'diclofenaco.jpg', 70, 'Medicina'),
(68, 'Salbutamol Inhalador', 'Broncodilatador para el asma', 110.00, 'salbutamol.jpg', 40, 'Medicina'),
(69, 'Omega 3 1000mg', 'Suplemento natural para el corazón', 85.00, 'omega3.jpg', 60, 'Suplemento'),
(70, 'Vitamina C 1g', 'Refuerza el sistema inmunológico', 60.00, 'vitaminac.jpg', 80, 'Suplemento'),
(71, 'Magnesio 500mg', 'Suplemento para músculos y huesos', 70.00, 'magnesio.jpg', 75, 'Suplemento'),
(72, 'Calcio + Vitamina D', 'Fortalece huesos y dientes', 90.00, 'calcio_vitd.jpg', 85, 'Suplemento'),
(73, 'Gel antibacterial', 'Elimina el 99% de bacterias', 45.00, 'gel.jpg', 100, 'Higiene'),
(74, 'Alcohol en Gel 250ml', 'Desinfectante de manos', 40.00, 'alcohol_gel.jpg', 100, 'Higiene'),
(75, 'Algodón 100g', 'Algodón puro para uso médico', 25.00, 'algodon.jpg', 90, 'Higiene'),
(76, 'Jabón Dettol Antibacterial', 'Elimina bacterias y cuida tu piel', 38.00, 'jabon_dettol.jpg', 95, 'Higiene'),
(77, 'Desodorante Rexona', 'Protección duradera contra el sudor', 55.00, 'rexona.jpg', 80, 'Cuidado personal'),
(78, 'Mascarilla facial', 'Mascarilla desechable de 3 capas', 15.00, 'mascarilla.jpg', 200, 'Higiene'),
(79, 'Proteína Whey 1kg', 'Suplemento para aumento de masa muscular', 350.00, 'whey.jpg', 50, 'Suplemento'),
(80, 'Termómetro Digital', 'Mide temperatura corporal con precisión', 120.00, 'termometro.jpg', 45, 'Salud'),
(81, 'Pasta dental Colgate', 'Protege dientes y encías', 28.00, 'colgate.jpg', 120, 'Higiene');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `email` varchar(120) NOT NULL,
  `password` varchar(255) NOT NULL,
  `rol` enum('usuario','administrador','supervisor') NOT NULL DEFAULT 'usuario'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `nombre`, `email`, `password`, `rol`) VALUES
(1, 'Brandon', 'brandon@correo.com', '$2y$10$123456789123456789123uH7', 'administrador'),
(2, 'Aziel', 'aziel@correo.com', '$2y$10$123456789123456789123uH7', 'supervisor'),
(3, 'Juan', 'juan@correo.com', '$2y$10$123456789123456789123uH7', 'usuario');

--
-- Índices para tablas volcadas
--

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
-- AUTO_INCREMENT de la tabla `detalle_pedidos`
--
ALTER TABLE `detalle_pedidos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `pedidos`
--
ALTER TABLE `pedidos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `productos`
--
ALTER TABLE `productos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=82;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `detalle_pedidos`
--
ALTER TABLE `detalle_pedidos`
  ADD CONSTRAINT `detalle_pedidos_ibfk_1` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
