require("dotenv").config();
const mongoose = require("mongoose");

const Product = require("./models/Product"); // ✅ FIXED

mongoose.connect(process.env.MONGO_URI)
.then(async () => {

  await Product.deleteMany();

  await Product.insertMany([
    {
      name: "Cartoon Astronaut T-Shirt",
      price: 78,
      image: "/img/products/f1.jpg",
      brand: "Adidas"
    },
    {
      name: "Green Palm Breeze Shirt",
      price: 98,
      image: "/img/products/f2.jpg",
      brand: "Adidas"
    },
    {
      name: "Vintage Floral Garden Shirt",
      price: 88,
      image: "/img/products/f3.jpg",
      brand: "Adidas"
    }
  ]);

  console.log("Products inserted");
  process.exit();
})
.catch(err => {
  console.log("Error:", err);
});