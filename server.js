require("dotenv").config();
const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const { products: sampleProducts } = require("./data/products");
const app = express();
const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, "public");
app.use(express.json());
app.use(express.static(PUBLIC_DIR, { maxAge: "1d", etag: true }));

let connected = false, Product;
if (process.env.MONGODB_URI) {
  const schema = new mongoose.Schema({
    name: { type: String, required: true }, category: { type: String, required: true, index: true },
    price: { type: Number, required: true, min: 0 }, description: { type: String, required: true },
    image: { type: String, required: true }, rating: { type: Number, default: 4.5 },
    featured: { type: Boolean, default: false }
  }, { timestamps: true });
  Product = mongoose.models.Product || mongoose.model("Product", schema);
  mongoose.connect(process.env.MONGODB_URI).then(() => {
    connected = true; console.log("MongoDB connected.");
  }).catch(err => console.error("MongoDB unavailable; using sample catalog:", err.message));
}
async function allProducts() {
  if (connected && Product) {
    const records = await Product.find().lean();
    if (records.length) return records;
  }
  return sampleProducts;
}
app.get("/api/health", (_req, res) => res.json({
  status: "ok", database: connected ? "connected" : "sample-data", service: "ShopSphere API"
}));
app.get("/api/products", async (req, res, next) => {
  try {
    let items = await allProducts();
    const search = String(req.query.search || "").trim().toLowerCase();
    const category = String(req.query.category || "all");
    if (search) items = items.filter(p => `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(search));
    if (category !== "all") items = items.filter(p => p.category.toLowerCase() === category.toLowerCase());
    if (req.query.sort === "price-low") items.sort((a,b) => a.price-b.price);
    if (req.query.sort === "price-high") items.sort((a,b) => b.price-a.price);
    if (req.query.sort === "rating") items.sort((a,b) => b.rating-a.rating);
    if (req.query.sort === "featured") items.sort((a,b) => Number(b.featured)-Number(a.featured));
    res.json({ count: items.length, products: items });
  } catch (err) { next(err); }
});
app.get("/api/products/:id", async (req, res, next) => {
  try {
    const item = (await allProducts()).find(p => String(p._id || p.id) === req.params.id);
    if (!item) return res.status(404).json({ message: "Product not found." });
    res.json(item);
  } catch (err) { next(err); }
});
app.get("*", (_req, res) => res.sendFile(path.join(PUBLIC_DIR, "index.html")));
app.use((err, _req, res, _next) => {
  console.error(err); res.status(500).json({ message: "Something went wrong. Please try again." });
});
app.listen(PORT, () => console.log(`ShopSphere running on port ${PORT}`));
