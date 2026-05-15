const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// ================= APP INIT (MUST BE FIRST) =================
const app = express();

// ================= MIDDLEWARE =================
app.use(cors());
app.use(express.json());

// ================= MONGODB =================
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => {
    console.log("MongoDB Connection Error:", err);
    process.exit(1);
  });

// ================= MODELS =================
const Product = require("./models/Product");
const Cart = require("./models/Cart");

// ================= TEST ROUTE =================
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// ================= PRODUCTS =================
app.get("/products", async (req, res) => {
  console.log("PRODUCT ROUTE HIT");

  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error fetching products" });
  }
});

// ================= CART =================
app.post("/cart/add", async (req, res) => {
  try {
    const { productId, name, price, image } = req.body;

    let item = await Cart.findOne({ productId });

    if (item) {
      item.quantity += 1;
    } else {
      item = new Cart({
        productId,
        name,
        price,
        image,
        quantity: 1
      });
    }

    await item.save();

    res.json({ message: "Added to cart" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Cart error" });
  }
});

app.get("/cart", async (req, res) => {
  const items = await Cart.find();
  res.json(items);
});

// ================= SERVER =================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});