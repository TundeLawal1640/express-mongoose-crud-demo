const mongoose = require("mongoose");
const Product = require("./model/product");

// data base connection
mongoose.mongoose
  .connect("mongodb://127.0.0.1:27017/mongooseTogether")
  .then(() => {
    console.log("Connected to Database!!!");
  })
  .catch((err) => {
    console.log("Unable to connect to Database", err);
  });

const product = [
  {
    name: "MacBook Pro M3",
    price: 1599,
    category: "laptops",
  },
  {
    name: "iPhone 15 Pro",
    price: 999,
    category: "phone",
  },
  {
    name: "Denim Jacket",
    price: 85,
    category: "clothing",
  },
  {
    name: "Samsung Galaxy S24",
    price: 899,
    category: "phone",
  },
  {
    name: "Dell XPS 15",
    price: 1200,
    category: "laptops",
  },
  {
    name: "Summer Floral Dress",
    price: 45,
    category: "clothing",
  },
  {
    name: "Google Pixel 8",
    price: 699,
    category: "phone",
  },
  {
    name: "HP Spectre x360",
    price: 1150,
    category: "laptops",
  },
  {
    name: "Cotton T-Shirt",
    price: 25,
    category: "clothing",
  },
  {
    name: "Lenovo ThinkPad X1",
    price: 1350,
    category: "laptops",
  },
];

// const seedDb = async () => {
//   Product.insertMany(product)
//     .then(() => {
//       console.log("Product created successfully");
//     })
//     .catch((err) => {
//       console.error("unable to create product", err);
//     });
// };

// seedDb();
