// server.js
const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");

const app = express();
const PORT = 8004;

// Middleware to parse form data
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// ✅ MySQL Database Connection
const db = mysql.createConnection({
  host: "127.0.0.1",      // same as Workbench
  port: 3306,             // use 3004 if that's what you set, otherwise 3306
  user: "root",           // same username
  password: "Pgopinath2006", // same password you stored in Vault
  database: "tshirtshop123"  // same schema name
});
   // must match the DB you created


// Connect to DB
db.connect(err => {
  if (err) {
    console.error("❌ Database connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL database");
  }
});
// Route to view all orders
app.get("/orders", (req, res) => {
  db.query("SELECT * FROM orders", (err, results) => {
    if (err) {
      res.status(500).send("Error fetching orders");
    } else {
      res.json(results); // shows all orders as JSON
    }
  });
});


// ✅ Route to handle form submission
app.post("/submit", (req, res) => {
  const {
    idname,
    size,
    sleeve,
    pocket,
    detailtype,
    tshirtname,
    tshirtnumber,
    tshirtsamy
  } = req.body;

  const sql = `
    INSERT INTO orders 
    (idname, size, sleeve, pocket, detailtype, tshirtname, tshirtnumber, tshirtsamy)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [idname, size, sleeve, pocket, detailtype, tshirtname, tshirtnumber, tshirtsamy],
    (err, result) => {
      if (err) {
        console.error("❌ Error inserting data:", err);
        res.status(500).send("Error saving order");
      } else {
        console.log("✅ Order saved with ID:", result.insertId);
        res.send("Order submitted successfully!");
      }
    }
  );
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
