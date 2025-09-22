// server/index.js
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Conexión a MySQL
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // tu contraseña
  database: "empleado"
});

// Conectar a la base de datos
db.connect(err => {
  if (err) {
    console.error("Error al conectar a MySQL:", err);
    return;
  }
  console.log("Conectado a MySQL correctamente");
});

// ==========================
// ENDPOINTS DEL CRUD
// ==========================

// Crear empleado
app.post("/create", (req, res) => {
  const { nombre, edad, pais, cargo, anios } = req.body;
  if (!nombre || !edad || !pais || !cargo || !anios) {
    return res.status(400).send("Faltan datos obligatorios");
  }

  const query = 'INSERT INTO empleados(nombre, edad, pais, cargo, anios) VALUES (?, ?, ?, ?, ?)';
  db.query(query, [nombre, edad, pais, cargo, anios], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Error al registrar empleado");
    }
    res.send({ message: "Empleado registrado con éxito", id: result.insertId });
  });
});

// Leer todos los empleados
app.get("/empleados", (req, res) => {
  db.query("SELECT * FROM empleados", (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Error al obtener empleados");
    }
    res.send(results);
  });
});

// Actualizar empleado por id
app.put("/update/:id", (req, res) => {
  const { id } = req.params;
  const { nombre, edad, pais, cargo, anios } = req.body;

  const query = ` UPDATE empleados SET nombre=?, edad=?, pais=?, cargo=?, anios=? WHERE id=?`;
  db.query(query, [nombre, edad, pais, cargo, anios, id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Error al actualizar empleado");
    }
    if (result.affectedRows === 0) {
      return res.status(404).send("Empleado no encontrado");
    }
    res.send({ message: "Empleado actualizado con éxito" });
  });
});

// Eliminar empleado por id
app.delete("/delete/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM empleados WHERE id=?", [id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Error al eliminar empleado");
    }
    if (result.affectedRows === 0) {
      return res.status(404).send("Empleado no encontrado");
    }
    res.send({ message: "Empleado eliminado con éxito" });
  });
});

// ==========================
// INICIAR SERVIDOR
// ==========================
app.listen(3001, () => {
  console.log("Servidor corriendo en puerto 3001");
});
