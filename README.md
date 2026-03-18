# REST API (Express + TypeScript)

A simple REST API for managing items, built with Express and TypeScript.

## Features

- CRUD endpoints for `items`
- Request validation with Zod
- Swagger UI docs using **two approaches**:
  - JSDoc-based OpenAPI generation
  - Centralized YAML OpenAPI file

## Tech Stack

- Node.js
- Express
- TypeScript
- Zod
- Swagger UI

## Project Structure

```text
.
├── docs/
│   └── openapi.yaml
├── src/
│   ├── app.ts
│   ├── controllers/
│   ├── middelware/
│   ├── repositories/
│   ├── routes/
│   ├── schema/
│   ├── services/
│   ├── swagger-jsdoc.ts
│   └── swagger-yaml.ts
└── package.json
```

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Run in development

```bash
npm run dev
```

Server runs at:

- `http://localhost:3000`

## API Documentation (Swagger)

Both Swagger approaches are enabled:

- JSDoc docs: `http://localhost:3000/api-docs/jsdoc`
- YAML docs: `http://localhost:3000/api-docs/yaml`

## Available Scripts

- `npm run dev` - Run app in watch mode using `tsx`
- `npm run start` - Start app with `tsx`
- `npm run build` - Compile TypeScript
- `npm run rundev` - Build then run `dist/app.js` with nodemon

## API Endpoints

- `GET /items` - List all items
- `GET /items/:id` - Get one item by ID
- `POST /items` - Create item
- `PUT /items/:id` - Update item
- `DELETE /items/:id` - Delete item

## Example Request Body

`POST /items`

```json
{
  "name": "Milk",
  "isInStore": true,
  "amountInStore": 10
}
```

## Notes

- Validation is handled via Zod schemas in `src/schema/item.schema.ts`.
- If `npm run build` does not work, verify your TypeScript config filename is exactly `tsconfig.json`.
