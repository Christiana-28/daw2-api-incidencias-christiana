# API de incidencias del aula

API REST desarrollada con Node.js, Express y TypeScript para gestionar las incidencias del aula. Los datos se almacenan temporalmente en memoria.

Proyecto basado en el [template-node-ts-api-mongo](https://github.com/oriolcortes/template-node-ts-api-mongo).

## Tecnologías

- Node.js
- Express 5
- TypeScript
- Joi
- pnpm

## Instalación y ejecución

Instalar las dependencias:

```bash
pnpm install
```

Crear el archivo `.env` a partir de `.env.example` y configurar:

```env
PORT=3000
```

Iniciar el servidor en desarrollo:

```bash
pnpm dev
```

Compilar el proyecto:

```bash
pnpm build
```

Ejecutar la versión compilada:

```bash
pnpm start:local
```

Detener previamente el servidor de desarrollo para evitar conflictos de puerto.

## Estructura del proyecto

- **routes:** asocia los métodos y las URLs HTTP con las funciones del controlador.
- **controllers:** recibe las peticiones HTTP, llama a los servicios y construye las respuestas.
- **services:** contiene las reglas de negocio, como comprobar que no existan títulos duplicados.
- **repositories:** gestiona el almacenamiento y acceso a los datos en memoria.
- **interfaces:** define los tipos e interfaces de las incidencias.

También se utilizan:

- **validators:** contiene los esquemas de validación de Joi.
- **middlewares:** contiene los middlewares de validación y tratamiento centralizado de errores.
- **errors:** contiene la clase de error HTTP personalizada.

## Endpoints

| Método | URL                     | Éxito |
| ------ | ----------------------- | ----- |
| GET    | `/health`               | 200   |
| GET    | `/api/v1/incidents`     | 200   |
| GET    | `/api/v1/incidents/:id` | 200   |
| POST   | `/api/v1/incidents`     | 201   |

### Health check

Petición:

```http
GET /health
```

Respuesta (200):

```json
{
  "status": "ok"
}
```

### Listar incidencias

Petición:

```http
GET /api/v1/incidents
```

Respuesta (200):

```json
{
  "data": [
    {
      "id": 1,
      "title": "Proyector sin señal",
      "priority": "high",
      "resolved": false
    },
    {
      "id": 2,
      "title": "Ratón sustituido",
      "priority": "low",
      "resolved": true
    }
  ]
}
```

### Obtener incidencia por ID

Petición:

```http
GET /api/v1/incidents/1
```

Respuesta (200):

```json
{
  "data": {
    "id": 1,
    "title": "Proyector sin señal",
    "priority": "high",
    "resolved": false
  }
}
```

### Crear incidencia

Petición:

```http
POST /api/v1/incidents
Content-Type: application/json

{
  "title": "Teclado del puesto 7",
  "priority": "high"
}
```

Respuesta (201):

```json
{
  "data": {
    "id": 3,
    "title": "Teclado del puesto 7",
    "priority": "high",
    "resolved": false
  }
}
```

## Validación con Joi

El alta de incidencias se valida mediante un esquema Joi y un middleware.

Las condiciones son:

- `title` es obligatorio.
- `title` debe ser un texto no vacío.
- Se eliminan los espacios sobrantes al principio y al final.
- `priority` es obligatorio.
- `priority` solamente admite los valores `low` y `high`.
- Los campos adicionales enviados por el cliente se eliminan.

### Ejemplos de peticiones inválidas

**Título vacío:**

```http
POST /api/v1/incidents
Content-Type: application/json

{
  "title": "   ",
  "priority": "high"
}
```

Respuesta esperada: 400 Bad Request.

**Prioridad inválida:**

```http
POST /api/v1/incidents
Content-Type: application/json

{
  "title": "Teclado roto",
  "priority": "urgent"
}
```

Respuesta esperada: 400 Bad Request.

**Campo obligatorio ausente:**

```http
POST /api/v1/incidents
Content-Type: application/json

{
  "title": "Ratón roto"
}
```

Respuesta esperada: 400 Bad Request.

**Body ausente:**

```http
POST /api/v1/incidents
Content-Type: application/json
```

Respuesta esperada: 400 Bad Request.

**JSON mal formado:**

```http
POST /api/v1/incidents
Content-Type: application/json

{
  "title": "Teclado roto",
  "priority": "high",
```

Respuesta esperada: 400 Bad Request.

## Tratamiento centralizado de errores

Los controladores pasan los errores mediante `next(error)`.

El middleware centralizado recibe los errores y devuelve respuestas JSON con el formato:

```json
{
  "error": "Mensaje descriptivo"
}
```

Códigos HTTP:

- **400:** petición incorrecta o datos de entrada no válidos.
- **404:** incidencia no encontrada.
- **409:** conflicto porque ya existe una incidencia con el mismo título.
- **500:** error interno no controlado.

### Ejemplo de incidencia duplicada

Si ya existe una incidencia llamada `Teclado del puesto 7`, enviar otra con el título `TECLADO DEL PUESTO 7` también produce un conflicto.

Respuesta (409):

```json
{
  "error": "An incident with this title already exists"
}
```

## Recorrido de una petición POST

1. La ruta recibe `POST /api/v1/incidents`.
2. El middleware de validación aplica el esquema Joi al body.
3. Si los datos no son válidos, el middleware pasa el error mediante `next(error)`.
4. Si la validación es correcta, el controlador recibe los datos validados.
5. El controlador llama al servicio para crear la incidencia.
6. El servicio comprueba que no exista otra incidencia con el mismo título.
7. Si existe, produce un error HTTP 409. Si no existe, solicita su creación al repositorio.
8. El repositorio genera el ID, establece `resolved: false`, guarda la incidencia y la devuelve.
9. El controlador responde con HTTP 201 y los datos de la incidencia.

## Pruebas

Las peticiones se pueden ejecutar mediante el archivo `comprobar-api.http` utilizando la extensión REST Client de Visual Studio Code.

Se han comprobado las siguientes operaciones:

- GET `/health`: 200.
- GET `/api/v1/incidents`: 200.
- GET `/api/v1/incidents/1`: 200.
- GET `/api/v1/incidents/9999`: 404.
- POST con datos válidos: 201.
- POST con título vacío: 400.
- POST con prioridad inválida: 400.
- POST con título duplicado: 409.
- POST sin body: 400.
- POST con JSON mal formado: 400.
- POST sin prioridad: 400.

También se ha comprobado la compilación con `pnpm build` y el análisis estático con `pnpm lint`.

## Almacenamiento

Actualmente se utiliza un repositorio en memoria.

Para sustituir el array por MongoDB, cambiaría la capa **repositories**, encargada de acceder y modificar los datos. El servicio mantendría las reglas de negocio sin necesitar conocer los detalles de la base de datos.
