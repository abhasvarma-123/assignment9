// server.js
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000; // You can change port if needed

// Set EJS as view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Serve static files (like CSS)
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.get("/", (req, res) => {
  res.render("portfolio", { title: "Portfolio - Abha" });
});

app.get("/about", (req, res) => {
  res.render("about", { title: "About Me" });
});

app.get("/skills", (req, res) => {
  res.render("skills", { title: "Skills" });
});

app.get("/contact", (req, res) => {
  res.render("contact", { title: "Contact" });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
