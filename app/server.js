const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// PostgreSQL connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Create table if it does not exist
async function initializeDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS items (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      category VARCHAR(100),
      quantity INTEGER NOT NULL,
      price NUMERIC(10, 2) NOT NULL
    );
  `);
}
app.get("/", (req, res) => {
  res.send("Inventory CRUD App is running on Minikube");
});
// Health check endpoint for Docker/Kubernetes
app.get("/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.status(200).json({ status: "healthy", database: "connected" });
  } catch (error) {
    res.status(500).json({ status: "unhealthy", database: "disconnected" });
  }
});

// CREATE item
app.post("/items", async (req, res) => {
  try {
    const { name, category, quantity, price } = req.body;

    const result = await pool.query(
      "INSERT INTO items (name, category, quantity, price) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, category, quantity, price]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Failed to create item" });
  }
});

// READ all items
app.get("/items", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM items ORDER BY id ASC");
    res.status(200).json(result.rows);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch items" });
  }
});

// READ single item
app.get("/items/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query("SELECT * FROM items WHERE id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Item not found" });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch item" });
  }
});

// UPDATE item
app.put("/items/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, quantity, price } = req.body;

    const result = await pool.query(
      "UPDATE items SET name=$1, category=$2, quantity=$3, price=$4 WHERE id=$5 RETURNING *",
      [name, category, quantity, price, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Item not found" });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Failed to update item" });
  }
});
// DELETE all items
app.delete("/items", async (req, res) => {
  try {
    await pool.query("DELETE FROM items");
    res.status(200).json({ message: "All items deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete all items" });
  }
});
// DELETE item
app.delete("/items/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM items WHERE id=$1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Item not found" });
    }

    res.status(200).json({ message: "Item deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete item" });
  }
});

// Start server
initializeDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Inventory CRUD app running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Database initialization failed:", error);
    process.exit(1);
  });