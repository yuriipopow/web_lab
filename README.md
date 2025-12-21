# Artificial Trees — CRUD Server

This project includes a small Express server providing a CRUD API for artificial trees and a simple frontend that uses the API.

Run locally:

1. Install dependencies

```bash
npm install
```

2. Start server

```bash
npm start
```

The server listens on `http://localhost:3000` by default and exposes these endpoints:

- `GET /api/trees` — list all trees
- `GET /api/trees/:id` — get a tree
- `POST /api/trees` — create a tree (JSON body)
- `PUT /api/trees/:id` — update a tree (JSON body)
- `DELETE /api/trees/:id` — remove a tree

Frontend pages in this folder (`index.html`, `create_edit_tree.html`) call the API with relative paths, so open them via the server (http://localhost:3000/index.html).
