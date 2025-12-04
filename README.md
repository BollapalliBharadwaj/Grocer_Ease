# DailyGrocer v5.5 — run: npm install && npm run dev

## JSON-Server + Axios (Order History Manager)

This project has been updated to satisfy the full-stack requirements:

- **JSON-Server** is used as a lightweight backend.
- **Axios** is used for all HTTP calls to JSON-Server.
- A **Order History (JSON-Server)** page provides full **CRUD** (Create, Read, Update, Delete) on order history data.

### How to run

In one terminal, start the JSON-Server backend:

```bash
npm run server
```

This will start JSON-Server at `http://localhost:4000` using `db.json`.

In another terminal, start the Vite dev server:

```bash
npm run dev
```

Then open the app in your browser and navigate to the **“History”** page from the top navigation bar to test the CRUD operations, and to **“Recipes” → specific recipe** to use the **“Add all to cart”** button.
