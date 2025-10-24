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

Edita el archivo local.env para ajustar tus credenciales y configuración.

⚠️ Importante:

Si tu base de datos no requiere contraseña, comenta o elimina las líneas correspondientes al campo MYSQL_PASSWORD en el archivo .env.

Asegúrate de que la base de datos MySQL esté levantada y corriendo antes de ejecutar el comando npm run start.
De lo contrario, el proyecto no podrá establecer la conexión.

Ejemplo de local.env:

```bash
MYSQL_HOST=localhost
MYSQL_USER=root
# MYSQL_PASSWORD=tu_contraseña   ← comentar si no se usa contraseña
MYSQL_DATABASE=todo_app_db
PORT=3000
```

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

---

### 7. Creación de la base de datos MySQL

Si aún no tienes creada la base de datos, sigue estos pasos:

Abre una terminal y accede a MySQL:
```bash
mysql -u root -p
```

(Si no tienes contraseña, simplemente presiona Enter al pedirla.)

Una vez dentro del cliente de MySQL, ejecuta:
```bash
CREATE DATABASE todo_app_db;
```

(Opcional) Verifica que se haya creado correctamente:
```bash
SHOW DATABASES;
```

Si deseas usar un usuario distinto de root, créalo con permisos sobre esa base:
```bash
CREATE USER 'user'@'localhost' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON todo_app_db.* TO 'user'@'localhost';
FLUSH PRIVILEGES;
```

Después de crear la base, actualiza el archivo local.env con el usuario y contraseña que configuraste.


---

### Notas adicionales

Si se modifica el puerto o las credenciales de la base de datos, actualiza el archivo local.env.

En caso de error de conexión a la base de datos, verifica que:

El servicio MySQL esté activo.

El usuario y la base de datos existan.

El valor de MYSQL_PASSWORD esté correcto o comentado si no se usa.