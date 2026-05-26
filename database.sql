CREATE DATABASE gymtime;

CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  telefono VARCHAR(20),
  password TEXT,
  rol VARCHAR(20),
  fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE membresias (
  id SERIAL PRIMARY KEY,
  usuario_id INTEGER REFERENCES usuarios(id),
  plan VARCHAR(50),
  fecha_inicio DATE,
  fecha_fin DATE,
  estado VARCHAR(20)
);

CREATE TABLE asistencias (
  id SERIAL PRIMARY KEY,
  usuario_id INTEGER REFERENCES usuarios(id),
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE riesgo_socios (
  id SERIAL PRIMARY KEY,
  usuario_id INTEGER REFERENCES usuarios(id),
  nivel_riesgo VARCHAR(20),
  observacion TEXT
);

CREATE TABLE sedes (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100),
  direccion TEXT
);

CREATE TABLE inventario (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100),
  stock INTEGER,
  precio NUMERIC
);

CREATE TABLE ventas (
  id SERIAL PRIMARY KEY,
  total NUMERIC,
  metodo_pago VARCHAR(50),
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE detalle_ventas (
  id SERIAL PRIMARY KEY,
  venta_id INTEGER REFERENCES ventas(id),
  producto_id INTEGER REFERENCES inventario(id),
  cantidad INTEGER,
  subtotal NUMERIC
);

CREATE TABLE caja (
  id SERIAL PRIMARY KEY,
  tipo VARCHAR(20),
  monto NUMERIC,
  descripcion TEXT,
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);