# 🧪 Prueba Técnica — Aplicación Node.js

## 📦 Versión de Node.js
**v24.8.0**

---

## 🚀 Instrucciones para levantar el proyecto

### 1. Instalar dependencias
Ejecuta el siguiente comando en la raíz del proyecto:
```bash
npm install
```

---

### 2. Configurar variables de entorno
En el directorio `/envs`, crea un archivo llamado **`local.env`** basado en el archivo **`example.env`**.

Puedes copiarlo directamente:
```bash
cp envs/example.env envs/local.env
```

Asegúrate de actualizar las variables relacionadas con la base de datos y otros servicios según tu entorno local.

---

### 3. Ejecutar el proyecto

#### En Windows:
```bash
npm run start:local:cross
```

#### En macOS o Linux:
```bash
npm run start:local
```

---

### 4. Acceso al proyecto
Una vez iniciado, el servidor se ejecutará en el puerto especificada en tu `local.env`  
(por ejemplo: `http://localhost:3000`).

---

### 5. Scripts disponibles
| Comando | Descripción |
|----------|--------------|
| `npm run start:local` | Inicia el servidor en entorno local (Linux/Mac). |
| `npm run start:local:cross` | Inicia el servidor en entorno local (Windows). |
| `npm run build` | Compila el proyecto (si aplica). |

---

### 6. Requisitos previos
- Node.js **v24.8.0**
- npm **v10 o superior**
- Base de datos mysql configurada y accesible (según el archivo `.env`)
