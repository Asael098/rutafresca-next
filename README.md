# RutaFresca API (Next.js + TypeORM + Oracle Autonomous Database)

Proyecto integrador de la **Unidad III - Bases de Datos en la Nube (LITIID001-C3)**.
API REST construida con **Next.js (App Router)**, **TypeORM** y **`oracledb` en modo thin**, conectada mediante **VPN + Wallet (mTLS)** a Oracle Autonomous Database.

---

## Estructura del proyecto

```text
rutafresca-next/
├── src/
│   ├── data-source.ts                # DataSource de TypeORM (Oracle + Wallet, synchronize: false)
│   ├── entities/                     # 5 entidades exactas de Oracle (ROL, USUARIO, TIPO_PRODUCTO, PRODUCTOR, PRODUCTO)
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx                  # Pantalla de verificación de conexión con datos reales (Paso 1)
│   │   └── api/
│   │       ├── health/route.ts
│   │       ├── roles/                # CRUD + [id]
│   │       ├── usuarios/             # CRUD + [id] + con-rol (INNER JOIN #1)
│   │       ├── tipos-producto/       # CRUD + [id]
│   │       ├── productores/          # CRUD + [id] + con-usuario (INNER JOIN #2)
│   │       └── productos/            # CRUD + [id] + con-tipo, con-productor, detalle-completo (INNER JOIN #3, #4, #5)
│   ├── services/                     # Lógica CRUD + 5 consultas con INNER JOIN
│   ├── mappers/                      # Transformación Entity -> Response DTO (sin columnas internas)
│   ├── lib/http-error.ts             # Manejo de errores HTTP, Zod y códigos ORA-*
│   └── __tests__/                    # Pruebas automatizadas Vitest (éxito y error para cada INNER JOIN)
├── database/script.sql               # Script DDL y datos de prueba de RutaFresca
├── .env.example                      # Plantilla de variables de entorno (sin credenciales reales)
└── README.md
```

---

## Requisitos previos

- **Node.js 18+** (recomendado Node 20 o 24).
- **VPN de la asignatura** conectada antes de ejecutar el proyecto.
- **Wallet de Oracle** descomprimida en una carpeta local (nunca subir al repositorio).
- Script `database/script.sql` ejecutado previamente en tu Autonomous Database (`synchronize: false`).

---

## Instalación y ejecución

1. **Conéctate a la VPN** de la asignatura.
2. **Instala dependencias:**
   ```bash
   npm install
   ```
   Si npm solicita aprobar scripts de `oracledb`:
   ```bash
   npm approve-scripts oracledb
   ```
3. **Configura las variables de entorno:**
   Copia `.env.example` a `.env.local` (o `.env`) y coloca tus credenciales reales:
   ```bash
   cp .env.example .env.local
   ```
   ```env
   DB_USER=TU_USUARIO
   DB_PASSWORD=TU_PASSWORD
   DB_CONNECT_STRING=TU_ALIAS_HIGH
   TNS_ADMIN=C:\ruta\a\tu\wallet
   WALLET_PASSWORD=TU_WALLET_PASSWORD
   PORT=3000
   ```
4. **Inicia el servidor en desarrollo:**
   ```bash
   npm run dev
   ```
   - Página de verificación con datos reales: `http://localhost:3000`
   - Endpoint de salud Oracle: `http://localhost:3000/api/health`

5. **Ejecuta las pruebas automatizadas (Vitest):**
   ```bash
   npm test
   ```

---

## Endpoints disponibles

### Paso 1 · Verificación de conexión
- `GET /` — Página SSR con estado de conexión, conteo real de tablas y tabla de productos desde Oracle.
- `GET /api/health` — Ping (`SELECT 1 FROM DUAL`) y conteo de registros de las 5 tablas.

### Paso 2 · CRUD completo para las 5 tablas
Cada recurso expone `GET` (listar todos), `GET /:id` (consultar por id), `POST` (crear), `PUT /:id` (actualizar) y `DELETE /:id` (eliminar):
- `/api/roles` y `/api/roles/:id`
- `/api/usuarios` y `/api/usuarios/:id`
- `/api/tipos-producto` y `/api/tipos-producto/:id`
- `/api/productores` y `/api/productores/:id`
- `/api/productos` y `/api/productos/:id`

### Paso 3 · Cinco peticiones con INNER JOIN
1. `GET /api/usuarios/con-rol` — `USUARIO` ⋈ `ROL`
2. `GET /api/productores/con-usuario` — `PRODUCTOR` ⋈ `USUARIO` ⋈ `ROL`
3. `GET /api/productos/con-tipo` — `PRODUCTO` ⋈ `TIPO_PRODUCTO`
4. `GET /api/productos/con-productor` — `PRODUCTO` ⋈ `PRODUCTOR`
5. `GET /api/productos/detalle-completo` — `PRODUCTO` ⋈ `PRODUCTOR` ⋈ `TIPO_PRODUCTO`

---

## Ejemplos de cuerpos JSON para pruebas POST / PUT

- **POST `/api/roles`**
  ```json
  { "nombre": "Administrador" }
  ```
- **POST `/api/usuarios`**
  ```json
  { "correo": "nuevo@granja.com", "contrasena": "mi_password_seguro", "idRol": 1 }
  ```
- **POST `/api/tipos-producto`**
  ```json
  { "nombre": "Orgánicos Secos", "vidaAnaquelHoras": 120, "condicionTransporte": "Ambiente Seco", "tempMaxC": 22.5 }
  ```
- **POST `/api/productores`** *(usa `idUsuario` 6, 7 u 8 que están libres en `script.sql`)*
  ```json
  { "idZona": 1, "idUsuario": 6, "nombre": "Rancho Nuevo", "contacto": "Pedro Díaz", "telefono": "4421234567", "direccion": "Km 12 Carretera Norte", "activo": 1 }
  ```
- **POST `/api/productos`**
  ```json
  { "idProductor": 1, "idTipoProducto": 1, "nombre": "Zarzamora Fresca", "descripcion": "Charola 500g", "precioUnitario": 68.50, "unidadMedida": "Charola", "activo": 1 }
  ```
