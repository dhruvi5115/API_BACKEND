require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Import Routes and Models
const userRoutes = require("./routes/UserRoutes"); // now matches your file name
const Products = require("./models/Products");

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// MongoDB Connection (Mongoose 7+)
mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/mydb")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// Product APIs
app.post("/add-p-api", async (req, res) => {
  try {
    const product = await Products.create(req.body);
    res.status(201).json({ success: true, message: "Product Added", product });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get("/display-p-api", async (req, res) => {
  try {
    const products = await Products.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Browser test routes (optional)
app.get("/add-product", async (req, res) => {
  try {
    const sampleProduct = {
      product_name: "iPhone",
      product_details: "Best Phone",
      product_price: 85000,
    };
    await Products.create(sampleProduct);
    res.send("Sample product added ✅");
  } catch (err) {
    res.status(500).send("Error adding sample product ❌");
  }
});

app.get("/display-p", async (req, res) => {
  try {
    const products = await Products.find();
    res.send(products);
  } catch (err) {
    res.status(500).send("Error fetching products ❌");
  }
});

// User APIs
app.use("/api/users", userRoutes);

// Root route
app.get("/", (req, res) => {
  res.send("🚀 MongoDB + API Running");
});

// Start Server
app.listen(port, () => {
  console.log(`✅ Server started on port ${port}`);
});