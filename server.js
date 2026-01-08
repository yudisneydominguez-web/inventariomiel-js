const express = require('express');
const cors = require('cors');
const fs = require('fs'); // Módulo para leer y escribir archivos
const path = require('path');

const app = express();
const PORT = 3000;
const filePath = path.join(__dirname, 'db.json'); // Ruta al archivo db.json

app.use(cors());
app.use(express.json());

// Función mejorada para leer el archivo JSON sin errores
const leerDatos = () => {
    try {
        if (!fs.existsSync(filePath)) {
            // Si el archivo no existe, lo crea con un array vacío []
            fs.writeFileSync(filePath, '[]', 'utf-8');
            return [];
        }
        const data = fs.readFileSync(filePath, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        console.error("Error leyendo db.json:", error);
        return [];
    }
};

// Función para escribir en el archivo JSON
const escribirDatos = (datos) => {
    fs.writeFileSync(filePath, JSON.stringify(datos, null, 2));
};

// Obtener productos desde el archivo
app.get('/api/productos', (req, res) => {
    const inventario = leerDatos();
    res.json(inventario);
});

// Agregar producto y guardarlo en el archivo db.json
app.post('/api/productos', (req, res) => {
    const inventario = leerDatos();
    inventario.push(req.body);
    escribirDatos(inventario); // Aquí es donde ocurre la magia
    res.status(201).json({ mensaje: "Guardado en db.json" });
});

// Eliminar producto del archivo
app.delete('/api/productos/:index', (req, res) => {
    const inventario = leerDatos();
    inventario.splice(req.params.index, 1);
    escribirDatos(inventario);
    res.json({ mensaje: "Eliminado de db.json" });
});

app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));

