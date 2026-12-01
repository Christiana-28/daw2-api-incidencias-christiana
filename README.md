# API de Incidencias

API REST desarrollada con Node.js, Express y TypeScript para gestionar incidencias. Los datos se almacenan temporalmente en memoria.

## Tecnologías

- Node.js
- Express
- TypeScript
- pnpm

## Instalación

```bash
pnpm install
```

## Ejecución en desarrollo

```bash
pnpm dev
```

## Compilación

```bash
pnpm build
```

## Ejecución local

```bash
pnpm start:local
```

## Estructura del proyecto

- `interfaces`: define los tipos e interfaces de las incidencias.
- `repositories`: gestiona el almacenamiento y acceso a los datos.
- `services`: contiene la lógica de negocio.
- `controllers`: procesa las solicitudes HTTP y devuelve las respuestas.
- `routes`: define las rutas de la API.

## Endpoints

### Health check

- `GET /health`
- Respuesta: `200 OK`

```json
{
  "status": "ok"
}
```

### Listar incidencias

- `GET /api/v1/incidents`
- Respuesta: `200 OK`

### Obtener incidencia por ID

- `GET /api/v1/incidents/:id`
- `200 OK`: incidencia encontrada.
- `400 Bad Request`: ID inválido.
- `404 Not Found`: incidencia inexistente.

### Crear incidencia

- `POST /api/v1/incidents`
- `201 Created`: incidencia creada.
- `400 Bad Request`: datos inválidos.
- `409 Conflict`: título duplicado.

Ejemplo de body:

```json
{
  "title": "Teclado roto",
  "priority": "high"
}
```

Las prioridades permitidas son `low` y `high`. El título se recorta automáticamente y no se permiten títulos duplicados. Las incidencias nuevas se crean con `resolved: false` y un ID generado automáticamente.

## Almacenamiento

Actualmente se utiliza un repositorio en memoria. En una futura versión, este repositorio podría sustituirse por uno conectado a MongoDB sin modificar la estructura general de las capas de la aplicación.
