const express = require("express");
const upload = require("../middleares/uploadFile");
const Product = require("../models/Product");
const fs = require("fs");
const router = express.Router();

// CRUD operations

// POST /api/products
router.post("/create", upload.array("images", 5), (req, res) => {
  const { name, category, price, description } = req.body;
  const images = req.files.map((file) => file.path);

  const newProduct = new Product({
    name,
    category,
    price,
    description,
    images,
  });

  newProduct
    .save()
    .then(() => {
      res
        .status(201)
        .json({ message: "Product added successfully", newProduct });
    })
    .catch((error) => {
      console.log(error);
    });
});

// 📄 Get All Products
router.get("/read", async (req, res) => {
  try {
    const products = await Product.find().sort({ _id: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Error fetching products" });
  }
});

// ❌ Delete Product
router.delete("/delete/:productid", async (req, res) => {
  try {
    const product = await Product.findById(req.params.productid);
    console.log(product);

    if (!product) return res.status(404).json({ message: "Product not found" });

    // Delete associated images
    product.images.forEach((img) => {
      const filePath = `${img}`;
      console.log(filePath);

      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    });

    await product.deleteOne();
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error deleting product", error: err.message });
  }
});

// 📝 Update Product
router.put("/update/:id", upload.array("images", 5), async (req, res) => {
  try {
    const { name, category, price, description } = req.body;
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // If new images uploaded, replace old ones
    if (req.files.length > 0) {
      // delete old images
      product.images.forEach((img) => {
        const filePath = `${img}`;
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
      });
      product.images = req.files.map((f) => f.path);
    }

    product.name = name;
    product.category = category;
    product.price = price;
    product.description = description;

    await product.save();
    res.json({ message: "Product updated successfully", product });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "Error updating product", error: err.message });
  }
});

module.exports = router;