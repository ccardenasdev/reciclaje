# ReciclaConecta ♻️

Página web para comprar y vender material reciclable en Medellín con un precio justo y claro.
Conecta a quienes venden (hogares, recicladores, empresas) con quienes compran (acopios, gestores,
impresión 3D, reparadores), y revisa los permisos ambientales para los residuos especiales.

Proyecto final · JavaScript Full Stack (Desarrollo Web)
Autora: Carol Estefani Cárdenas Rodríguez · Compañero: Johan

## Tecnologías

- **Frontend:** React + Vite, React Router (rutas anidadas, `Outlet`, `useParams`, `useNavigate`), Material UI y CSS
  propio con efectos 3D (`perspective`, `transform-style: preserve-3d`).
- **Backend:** Express 5 + Mongoose 8 + MongoDB Atlas, `bcryptjs` y `jsonwebtoken` para el inicio de sesión.
- **Despliegue:** frontend en Vercel (`https://reciclaconecta.vercel.app`) y backend en Render (`render.yaml`).

## Cómo correrlo

```bash
# 1. Backend
cd backend
cp .env.example .env      # y llena las variables (ver abajo)
npm install
npm run crear-admin       # crea el primer administrador (solo una vez)
npm run seed              # opcional: publicaciones de ejemplo
npm run dev               # http://localhost:3000

# 2. Frontend (en otra terminal, desde la raíz)
echo VITE_API_URL=http://localhost:3000 > .env.local
yarn
yarn dev                  # http://localhost:5173
```

Sin `VITE_API_URL` el frontend funciona en modo de prueba con los `.json` de `public/data/`: se puede mirar, pero
el inicio de sesión, publicar y ofertar muestran un aviso de que hace falta el backend.

### Pruebas

```bash
yarn build && yarn lint        # en la raíz
cd backend && npm test         # node --test: reglas de permisos por material y niveles
```

La colección de Postman está en `backend/postman/ReciclaConecta API` (carpetas Conexión, Auth, Tareas, Publicaciones,
Ofertas, Documentos y Admin, con los casos de error 400, 401, 403 y 409). Para la carpeta Admin, pon `adminCorreo` y
`adminContrasena` en las variables de la colección; no los guardes en Git. Las cuentas que crea la colección terminan
en `@reciclaconecta.test`.

## Variables de entorno

**Backend (`backend/.env`, y en Render):**

| Variable | Para qué sirve |
| --- | --- |
| `MONGO_URI` | Conexión a MongoDB Atlas (secreta) |
| `PORT` | Puerto local (en Render lo pone Render) |
| `ALLOWED_ORIGINS` | Dominios que pueden llamar a la API, separados por coma |
| `JWT_SECRET` | Frase larga y aleatoria para firmar las sesiones (secreta) |
| `JWT_EXPIRA` | Duración de la sesión, por ejemplo `7d` |
| `ADMIN_CORREO` / `ADMIN_CONTRASENA` | Datos del primer admin para `npm run crear-admin` (secretos) |

**Frontend (`.env.local` en tu computador; `.env.production` para Vercel):**

| Variable | Valor |
| --- | --- |
| `VITE_API_URL` | URL del backend, sin `/` al final |

## Usuarios, roles y verificación

- **Roles:** `vendedor`, `comprador` (se pueden tener los dos) y `admin`. El registro nunca da el rol admin: el primer
  admin se crea con `npm run crear-admin`.
- **Tipo de persona:** natural o empresa (las empresas dan razón social y NIT).
- **Nivel de verificación** (lo calcula el backend cada vez que el admin aprueba o rechaza un documento):
  - `basico`: cuenta nueva o solo con cédula.
  - `verificado`: cédula + RUT aprobados.
  - `gestor_licenciado`: cédula + RUT + licencia ambiental, registro de gestor RAEE, inscripción de gestor ACU o
    permiso de acopiador de aceite usado.
- **Privacidad:** el celular y el correo del vendedor solo los ven el dueño, el comprador elegido y un admin.

## Reglas por material (nivel de permiso)

La única fuente de verdad es `backend/src/data/materiales.js`; `public/data/precios.json` debe coincidir (lo revisa
`npm test`).

| Nivel | Materiales | Quién vende | Quién compra o recibe |
| --- | --- | --- | --- |
| `libre` | Cartón, papel, PET, tapas, vidrio, aluminio, chatarra, cobre, aparato para reutilizar | Cualquier usuario con sesión | Cualquier usuario con sesión |
| `verificado` | Electrónicos (RAEE dañados) | Cualquier usuario con sesión | Con registro de gestor RAEE aprobado |
| `verificado` | Aceite de cocina usado | Hogares libre; empresas con inscripción de generador ACU | Con inscripción de gestor ACU aprobada |
| `recoleccion` | Aceite de motor usado | Cualquier usuario con sesión | Con permiso de acopiador de aceite usado |
| `recoleccion` | Residuos hospitalarios | Hogares libre; empresas con registro de generador RESPEL | Con licencia ambiental aprobada |

En `recoleccion` no hay venta ni precio por kilo: la publicación es una "Solicitud de recolección" y el gestor la
acepta proponiendo una fecha y, si aplica, la tarifa del servicio. Si falta un permiso, la API responde **403** con el
documento que falta.

## Rutas del frontend

| URL | Pantalla | Acceso |
| --- | --- | --- |
| `/` | Portada con scroll que separa los materiales por capas | Libre |
| `/publicaciones`, `/publicaciones/:id` | Listado y detalle con ofertas | Libre (ofertar pide sesión) |
| `/publicaciones/crear`, `/publicaciones/editar/:id` | Publicar y editar | Sesión (editar: dueño o admin) |
| `/precios`, `/reglas` | Precios, colores de bolsa, permisos y preparación | Libre |
| `/ingresar`, `/registro` | Inicio de sesión y registro | Libre |
| `/panel`, `/panel/publicaciones`, `/panel/ofertas`, `/panel/documentos`, `/panel/perfil` | Mi panel | Sesión |
| `/admin/verificacion` | Revisión de documentos | Admin |
| `/tareas` | CRUD de tareas (ejercicio de clase) | Libre |

## API

| Método | Ruta | Acceso | Qué hace |
| --- | --- | --- | --- |
| GET | `/estado` | Libre | `{ conectada: true/false }` |
| POST | `/auth/registro` | Libre | Crea la cuenta y devuelve `{ usuario, token }` |
| POST | `/auth/login` | Libre | Devuelve `{ usuario, token }` |
| GET | `/auth/yo` | Sesión | Usuario de la sesión |
| GET | `/publicaciones`, `/publicaciones/:id` | Libre | Sin teléfono ni correo para quien no corresponde |
| POST | `/publicaciones` | Sesión | Publica (revisa el permiso de venta) |
| PUT/PATCH/DELETE | `/publicaciones/:id` | Dueño o admin | Editar o desactivar (borrado lógico) |
| POST | `/publicaciones/:id/ofertas` | Sesión | Ofertar o aceptar recolección (revisa el permiso de compra) |
| PATCH | `/publicaciones/:id/trato` | Dueño o admin | Elegir oferta `{ ofertaId }` |
| DELETE | `/publicaciones/:id/trato` | Dueño o admin | Deshacer el trato |
| POST | `/documentos` | Sesión | Subir JPG, PNG o PDF (máximo 2 MB) |
| GET | `/documentos/mios` | Sesión | Mis documentos, sin el archivo |
| GET | `/admin/documentos?estado=pendiente` | Admin | Documentos por estado |
| GET | `/admin/documentos/:id` | Admin | Documento con el archivo |
| PATCH | `/admin/documentos/:id` | Admin | `{ estado, notaAdmin }` (nota obligatoria al rechazar) |
| GET | `/panel/resumen` | Sesión | Kilos vendidos, total ganado, ofertas nuevas y nivel |
| CRUD | `/tareas` | Libre | Ejercicio de clase |

## Estructura

```
backend/src/
  data/          materiales.js (reglas por material), documentos.js
  models/        usuario, publicacion, documento, tarea
  routes/ → controllers/ → services/
  middlewares/   auth.js (requiereSesion, sesionOpcional), roles.js (requiereRol), logger.js
  scripts/       crearAdmin.js
  pruebas/       permisos.test.js (node --test)
src/
  context/       SesionContext.jsx (token en localStorage)
  hooks/         useCrud, useApi, useInclinacion3D, useContador, useProgresoScroll
  pages/         Inicio, Precios, Reglas, cuenta/, publicaciones/, panel/, admin/, tareas/
  components/    Layout, RutaProtegida, FormularioPublicacion, Cubo3D, Tarjeta3D, portada/, panel/
  data/          barrios, documentos, preparacion, portada
```

---

Información de referencia para el proyecto, no es asesoría legal.
