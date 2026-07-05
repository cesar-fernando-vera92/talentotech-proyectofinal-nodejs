# Proyecto final NodeJs Talento Tech

## 📌 Descripción

API REST construida con Node.js y Express para manejar productos y usuarios.  
Incluye:

- Autenticación con JWT.
- Persistencia en Firestore (Cloud Firestore).
- Middlewares de autenticación.
- Validación básica de emails.
 

## Ejecutar localmente

Clonar el proyecto

```bash
  git clone https://github.com/cesar-fernando-vera92/talentotech-proyectofinal-nodejs
```


Acceder al directorio del proyecto

```bash
  cd TalentoTech-ProyectoFinal-Nodejs
```
Configurar tus variables de entorno
```bash
  PORT=""
  FRONTEND_URL=""
  
  #database keys
  API_KEY= ""
  AUTH_DOMAIN= ""
  PROJECT_ID= ""
  STORAGE_BUCKET= ""
  MESSAGING_SENDER_ID= ""
  APP_ID= ""
  
  JWT_SECRET=""
```

Ejecutar el programa

```bash
  npm start
```


## 🚧Endpoints

### 📦Products

#### Listar productos
**GET** `/api/products`  
Obtiene todos los productos.

---

#### Obtener un producto
**GET** `/api/products/:id`  
Obtiene un producto por su ID.

---

#### Crear producto
**POST** `/api/products/create`  
Crea un nuevo producto.  
**Requiere autenticación (Bearer Token)**

**Body (JSON):**
```json
{
  "nombre": "aceite",
  "precio": 2300,
  "cantidad": 2
}
```

---

#### Eliminar producto
**DELETE** `/api/products/:id`  
Elimina un producto por su ID.  
**Requiere autenticación (Bearer Token)**

---

#### Actualizar producto
**PUT** `/api/products/:id`  
Actualiza un producto por su ID.  
**Requiere autenticación (Bearer Token)**

**Body (JSON):**
```json
{
  "nombre": "Coca Cola Zero",
  "precio": 3000,
  "cantidad": 1
}
```

---

### 🚻Users

#### Crear usuario
**POST** `/api/users/create`  
Crea un nuevo usuario.

**Body (JSON):**
```json
{
  "username": "prueba",
  "email": "prueba@gmail.com",
  "password": "prueba123"
}
```

---

### 🔐Auth

#### Login
**POST** `/api/auth/login`  
Inicia sesión y devuelve un token JWT.

**Body (JSON):**
```json
{
  "email": "prueba@gmail.com",
  "password": "prueba123"
}
```

---

**Notas:**
- Los endpoints de creación, actualización y eliminación de productos requieren autenticación mediante Bearer Token.
- El token se obtiene en el endpoint de login.

## 💻 Tecnologías

- [Node.js](https://nodejs.org)  
- [Express.js](https://expressjs.com)  
- [Firebase Firestore](https://firebase.google.com/products/firestore)  
- [jsonwebtoken](https://github.com/auth0/node-jsonwebtoken)  
- [dotenv](https://github.com/motdotla/dotenv)  


