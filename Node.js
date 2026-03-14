const express = require("express");
const fs = require("fs");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

app.use(bodyParser.json());

// Load products
function loadProducts() {
    const data = fs.readFileSync("products.json");
    return JSON.parse(data);
}

// Save products
function saveProducts(products) {
    fs.writeFileSync("products.json", JSON.stringify(products, null, 2));
}

// Get all products
app.get("/products", (req, res) => {
    const products = loadProducts();
    res.json(products);
});

// Add new product
app.post("/products", (req, res) => {
    const products = loadProducts();
    
    const newProduct = {
        id: Date.now(),
        name: req.body.name,
        quantity: req.body.quantity,
        price: req.body.price
    };

    products.push(newProduct);
    saveProducts(products);

    res.json({ message: "Product added", product: newProduct });
});

// Update product
app.put("/products/:id", (req, res) => {
    let products = loadProducts();
    
    products = products.map(product => {
        if (product.id == req.params.id) {
            product.name = req.body.name || product.name;
            product.quantity = req.body.quantity || product.quantity;
            product.price = req.body.price || product.price;
        }
        return product;
    });

    saveProducts(products);
    res.json({ message: "Product updated" });
});

// Delete product
app.delete("/products/:id", (req, res) => {
    let products = loadProducts();

    products = products.filter(product => product.id != req.params.id);

    saveProducts(products);

    res.json({ message: "Product deleted" });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
