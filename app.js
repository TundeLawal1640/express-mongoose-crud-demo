// const express = require("express");
// const app = express();
// const mongoose = require("mongoose");
// const path = require("path");
// const methodOverride = require("method-override");
// const Product = require("./model/product");
// const seed = require("./seed");

// // data base connection
// mongoose
//   .connect("mongodb://127.0.0.1:27017/mongooseTogether", {
//     useNewUrlParser: true,
//   })
//   .then(() => {
//     console.log("Connected to Database!!!");
//   })
//   .catch((err) => {
//     console.log("Unable to connect to Database", err);
//   });

// //middle wares
// app.set("views", path.join(__dirname, "views"));
// app.set("view engine", "ejs");
// app.use(express.urlencoded({ extended: true }));
// app.use(methodOverride("_method"));

// //route to render all products
// app.get("/products", async (req, res) => {
//   const searchedProduct = await Product.find({});
//   res.render("allProducts", { searchedProduct });
// });

// // ✅ Route to handle form submission (POST)
// app.post("/products", async (req, res) => {
//   const newProduct = new Product(req.body);
//   await newProduct.save();
//   res.redirect("/products");
// });
// //Route to create a new product

// app.get("/products/new", (req, res) => {
//   res.render("newProduct");
// });

// //Route to render details of a single clicked product
// app.get("/products/:id([0-9a-fA-F]{24})", async (req, res) => {
//   const { id } = req.params;
//   const product = await Product.findById(id);
//   if (!product) {
//     return res.status(404).send("invalid route");
//   }
//   res.render("showProductDetails", { product });
// });

// // //Route to edit product details
// // app.put("/products/:id/edit", (req, res) => {
// //   res.send("edit route");
// // });

// //Route to delete product
// app.delete("/products/:id", async (req, res) => {
//   const { id } = req.params;
//   const productToDelete = await Product.findByIdAndDelete(id);
//   res.redirect("/products");
// });
// app.listen(8080, () => {
//   console.log("You are connected on port 8080");
// });

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const Product = require("./model/product");

// Database connection
mongoose
  .connect("mongodb://127.0.0.1:27017/mongooseTogether")
  .then(() => {
    console.log("✅ Connected to Database!!!");
  })
  .catch((err) => {
    console.log("❌ Unable to connect to Database", err);
  });

// Middlewares
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));

// --- ROUTES ---

// 1. Render all products
app.get("/products", async (req, res) => {
  const searchedProduct = await Product.find({});
  res.render("allProducts", { searchedProduct });
});

// 2. Render Form to create a new product (MUST be above /:id)
app.get("/products/new", (req, res) => {
  res.render("newProduct");
});

// 3. Handle Form submission (POST)
app.post("/products", async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    await newProduct.save();
    res.redirect(`/products/${newProduct._id}`);
  } catch (e) {
    res.send("Error saving product: " + e.message);
  }
});

// 4. Render details of a single product
app.get("/products/:id", async (req, res) => {
  const { id } = req.params;

  // Manual validation to prevent CastError/Crash
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).send("Invalid Product ID format");
  }

  const product = await Product.findById(id);
  if (!product) {
    return res.status(404).send("Product not found");
  }
  res.render("showProductDetails", { product });
});

// render details of product to edit
app.get("/products/:id/edit", async (req, res) => {
  const { id } = req.params;

  // Manual validation to prevent CastError/Crash
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).send("Invalid Product ID format");
  }

  const editProduct = await Product.findById(id);
  if (!editProduct) {
    return res.status(404).send("Product not found");
  }
  res.render("edit", { editProduct });
});

// 5. Edit product
app.post("/products/:id/edit", async (req, res) => {
  const { id } = req.params;
  const editProduct = await Product.findById(id);
  if (!editProduct) {
    return res.status(404).send("page not found");
  }
  res.render("edit", { editProduct });
});

// 6. Delete product
app.delete("/products/:id", async (req, res) => {
  const { id } = req.params;
  await Product.findByIdAndDelete(id);
  res.redirect("/products");
});

app.listen(8080, () => {
  console.log("🚀 Server running on port 8080");
});
