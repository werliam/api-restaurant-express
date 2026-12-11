[Français](README.md)

# Restaurant In-Hall Service API (Ogodo)

Layered REST API (routes, controllers, services, models, middlewares, HTTP error handling) for staff, tables, menu, and restaurant orders.

## Context

- **Course** : Microservices Web
- **Semester** : Fall 2026
- **Institution** : Collège Ahuntsic (AEC Web Programming)

## Features

- Staff management (create, read, update, delete)
- Table management (availability, reservation)
- Menu management (categories, items)
- Order management (creation, tracking, modification)
- Authentication and authorization (`identifierStaff` middleware)
- Centralized HTTP error handling (`HttpError`, `errorsHandler`)

## Technologies

- Node.js
- Express
- JavaScript (ES modules)
- Vitest (tests)
- Layered architecture (routes → controllers → services → models)

## How to run

```bash
npm install
npm start
```

Tests :
```bash
npm test
```

The code is at the root of the repository (no `code/` folder).

## Structure

- `src/controleurs/` — controllers (list, find, create)
- `src/data/` — seed (initial data)
- `src/errors/` — HTTP error management
- `src/middlewares/` — middlewares (errorsHandler, identifierStaff)
- `src/modeles/` — models (Items, Orders, Staff, Tables)
- `src/services/` — business services (listItems, findItems, validateItems, etc.)

## License

MIT (see LICENSE)

## Author

William Duplessis