import React, { useState, useEffect } from "react";
import axios from "axios";
import { apiUrl } from "../api";

const Supplier = () => {
  const [product, setProduct] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
  });
  const [images, setImages] = useState([]);
  const [productList, setProductList] = useState([]);
  const [editingProductId, setEditingProductId] = useState(null);

  // Fetch all products on load
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(apiUrl + "/supplier/read");
      setProductList(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImages([...e.target.files]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", product.name);
    formData.append("category", product.category);
    formData.append("price", product.price);
    formData.append("description", product.description);
    images.forEach((img) => formData.append("images", img));

    try {
      if (editingProductId) {
        // Update product
        await axios.put(
          `${apiUrl}/supplier/update/${editingProductId}`,
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );
        alert("✅ Product updated successfully!");
      } else {
        // Add new product
        await axios.post(`${apiUrl}/supplier/create`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("✅ Product added successfully!");
      }

      // Reset form
      setProduct({ name: "", category: "", price: "", description: "" });
      setImages([]);
      setEditingProductId(null);
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("❌ Failed to save product");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;

    try {
      await axios.delete(`${apiUrl}/supplier/delete/${id}`);
      alert("🗑️ Product deleted");
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("❌ Failed to delete product");
    }
  };

  const handleEdit = (item) => {
    setEditingProductId(item._id);
    setProduct({
      name: item.name,
      category: item.category,
      price: item.price,
      description: item.description,
    });
    setImages([]); // clear previous images
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4 fw-bold">Supplier Product Dashboard</h2>

      {/* Add/Edit Product Form */}
      <div className="row justify-content-center mb-5">
        <div className="col-md-8">
          <div className="card shadow border-0 rounded-4">
            <div className="card-header bg-dark text-white text-center rounded-top-4">
              <h5 className="mb-0">
                {editingProductId ? "Edit Product" : "Add New Clothing Product"}
              </h5>
            </div>
            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Product Name</label>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    value={product.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Category</label>
                  <select
                    className="form-select"
                    name="category"
                    value={product.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select category</option>
                    <option value="Men">Men</option>
                    <option value="Women">Women</option>
                    <option value="Kids">Kids</option>
                    <option value="Accessories">Accessories</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Price (₹)</label>
                  <input
                    type="number"
                    className="form-control"
                    name="price"
                    value={product.price}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Description</label>
                  <textarea
                    className="form-control"
                    name="description"
                    rows="3"
                    value={product.description}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Product Images
                  </label>
                  <input
                    type="file"
                    className="form-control"
                    accept="image/*"
                    multiple
                    onChange={handleImageChange}
                  />
                  <div className="form-text">
                    {editingProductId
                      ? "You can re-upload to replace existing images (optional)"
                      : ""}
                  </div>
                </div>

                {images.length > 0 && (
                  <div className="row mb-3">
                    {Array.from(images).map((img, index) => (
                      <div className="col-4 col-md-3 mb-3" key={index}>
                        <img
                          src={URL.createObjectURL(img)}
                          alt="preview"
                          className="img-fluid rounded shadow-sm"
                        />
                      </div>
                    ))}
                  </div>
                )}

                <div className="text-center">
                  <button className="btn btn-dark px-4 py-2 fw-semibold rounded-3">
                    {editingProductId ? "Update Product" : "Add Product"}
                  </button>
                  {editingProductId && (
                    <button
                      type="button"
                      className="btn btn-secondary ms-2 px-4 py-2 rounded-3"
                      onClick={() => {
                        setEditingProductId(null);
                        setProduct({
                          name: "",
                          category: "",
                          price: "",
                          description: "",
                        });
                        setImages([]);
                      }}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Product List */}
      <div className="row">
        <h4 className="fw-bold mb-3">All Products</h4>
        {productList.length === 0 ? (
          <p>No products found.</p>
        ) : (
          productList.map((item) => (
            <div className="col-md-4 mb-4" key={item._id}>
              <div className="card shadow-sm border-0 rounded-4">
                <img
                  src={
                    item.images.length > 0
                      ? `${apiUrl}/${item.images[0]}`
                      : "https://via.placeholder.com/200"
                  }
                  className="card-img-top rounded-top-4"
                  alt={item.name}
                  style={{ height: "230px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="fw-bold">{item.name}</h5>
                  <p className="text-muted mb-1">{item.category}</p>
                  <p className="mb-1">
                    <strong>₹{item.price}</strong>
                  </p>
                  <p className="small text-secondary">{item.description}</p>

                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-outline-primary btn-sm w-50"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-outline-danger btn-sm w-50"
                      onClick={() => handleDelete(item._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Supplier;