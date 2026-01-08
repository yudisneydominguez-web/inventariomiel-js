# 🍯 Inventario de Productos de Miel

Sistema de gestión de inventario artesanal desarrollado con **Node.js** y **Vanilla JavaScript**. Los datos se almacenan de forma persistente en un archivo JSON local.

## 🚀 Características
* Registro de productos (nombre, categoría, cantidad y precio).
* Visualización dinámica mediante tarjetas (cards).
* Persistencia de datos en servidor local con `db.json`.
* Eliminación de productos en tiempo real.

## 🛠️ Tecnologías utilizadas
* **Frontend**: HTML5, CSS3, JavaScript (Fetch API).
* **Backend**: Node.js, Express.js, CORS.
* **Almacenamiento**: JSON (File System).

## 📦 Instalación y Uso
1. Clona el repositorio.
2. Abre la terminal en la carpeta del proyecto y ejecuta:
   ```bash
   npm install


 ## 🗺️ Diagrama de Flujo de Datos

```mermaid
graph LR
    A[Formulario HTML] -->|JSON Fetch| B(Servidor Express)
    B -->|fs.writeFile| C[(Archivo db.json)]
    C -->|fs.readFile| B
    B -->|JSON Response| A  


  ## 📊 Arquitectura del Sistema
Para este proyecto, diseñé una arquitectura cliente-servidor que permite la persistencia de datos mediante una API REST.

![Diagrama de Arquitectura](./img/Arquitectura1.png)

* **Frontend**: Interfaz dinámica que captura los datos del usuario y se comunica mediante Fetch API.
* **Backend**: Servidor Node.js con Express que gestiona las operaciones CRUD.
* **Base de Datos**: Archivo JSON que actúa como almacenamiento persistente.

## 📱 Interfaz de Usuario
El diseño es minimalista y responsivo, enfocado en la facilidad de uso para la gestión de inventarios.

![Captura de Pantalla del Sistema](./img/Pantalla.png)  

### 2. Una sección de "Autor"


```markdown
---
## 👤 Autor
Desarrollado por **yudisneydominguez** - [Tu GitHub](https://github.com/yudisney)
