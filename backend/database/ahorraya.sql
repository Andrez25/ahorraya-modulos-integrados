CREATE DATABASE IF NOT EXISTS ahorraya
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE ahorraya;

CREATE TABLE IF NOT EXISTS administradores (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario VARCHAR(50) NOT NULL UNIQUE,
  contrasena_hash VARCHAR(255) NOT NULL,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  ciudad VARCHAR(60) NOT NULL,
  fecha_registro DATE NOT NULL,
  busquedas INT NOT NULL DEFAULT 0,
  estado ENUM('Activo', 'Inactivo', 'Nuevo') NOT NULL DEFAULT 'Nuevo'
);

INSERT INTO usuarios (nombre, ciudad, fecha_registro, busquedas, estado) VALUES
('Maria Garcia', 'Bogota', '2026-07-20', 143, 'Activo'),
('Carlos Lopez', 'Medellin', '2026-07-25', 87, 'Activo'),
('Ana Martinez', 'Cali', '2026-08-01', 56, 'Inactivo'),
('Juan Rodriguez', 'Barranquilla', '2026-08-05', 112, 'Activo'),
('Sofia Hernandez', 'Cartagena', '2026-08-10', 34, 'Nuevo'),
('Diego Torres', 'Bucaramanga', '2026-08-12', 98, 'Activo'),
('Isabella Ramirez', 'Manizales', '2026-08-15', 21, 'Nuevo'),
('Miguel Sanchez', 'Pereira', '2026-08-18', 76, 'Activo'),
('Valentina Gomez', 'Cucuta', '2026-08-20', 45, 'Inactivo'),
('Sebastian Diaz', 'Ibague', '2026-08-22', 63, 'Activo');

CREATE TABLE IF NOT EXISTS productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  precio_min INT NOT NULL,
  precio_max INT NOT NULL,
  supermercado_barato VARCHAR(60) NOT NULL,
  veces_buscado INT NOT NULL DEFAULT 0
);

INSERT INTO productos (nombre, precio_min, precio_max, supermercado_barato, veces_buscado) VALUES
('Leche entera 1L', 2700, 3800, 'D1', 1243),
('Arroz blanco 1kg', 3200, 4500, 'Ara', 1087),
('Aceite vegetal 1L', 7800, 11000, 'D1', 892),
('Azucar blanca 1kg', 3100, 4200, 'Ara', 784),
('Huevos x30', 9500, 13500, 'Olimpica', 1432),
('Pan tajado 500g', 5200, 7800, 'D1', 654),
('Pollo entero 1kg', 8900, 13000, 'Exito', 543),
('Jabon lavaplatos', 2900, 4500, 'Ara', 421),
('Detergente 1kg', 11000, 16000, 'D1', 398),
('Yogurt natural', 3400, 5600, 'Carulla', 312);
