const express = require('express');
const app = express();
const port = 3010;
app.use(express.json());

let prodcts = [
    {
        id: 1,
        name: 'Product 1'
    },
    {id: 2,
        name: 'Product 2'
    },
    {
        id: 3,
        name: 'Product 3'
    },
];

app.get ('/', (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 1;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const paginatedProducts = prodcts.slice(startIndex, endIndex);  
});

app.get('/products', (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 1;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const paginatedProducts = prodcts.slice(startIndex, endIndex);  
     res.json({
    page: page,
    limit : limit,
    totalProducts: prodcts.length,
    totalPages: Math.ceil(prodcts.length / limit),
    data : paginatedProducts
        });
    
});

app.get('/products/:id', (req, res) => {
    const product = prodcts.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).send('Product not found');
    res.json(product);
});

app.post('/products', (req, res) => {
   
    const newProduct = {
        id: prodcts.length + 1,
        name: req.body.name
    };
    prodcts.push(newProduct);
    res.status(201).json(newProduct);
  
});

app.put('/products/:id', (req, res) => {
    const product = prodcts.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).send('Product not found');
    product.name = req.body.name;
    res.json(product);
});

app.delete('/products/:id', (req, res) => {
    const productIndex = prodcts.findIndex(p => p.id === parseInt(req.params.id));
    if (productIndex === -1) return res.status(404).send('Product not found');
    const deletedProduct = prodcts.splice(productIndex, 1);
    res.json(deletedProduct[0]);
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});