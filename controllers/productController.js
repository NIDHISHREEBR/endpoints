const productRepository = require("../repositories/productRepository");

exports.getProducts = (req,res)=>{
    res.json(productRepository.getAllProducts());
};

exports.getProductById = (req,res)=>{
    const product = productRepository.getProductById(parseInt(req.params.id));

    if(!product){
        return res.status(404).json({message:"Product not found"});
    }

    res.json(product);
};

exports.addProduct = (req,res)=>{
    const product = productRepository.addProduct(req.body);
    res.status(201).json(product);
};

exports.updateProduct = (req,res)=>{
    const product = productRepository.updateProduct(parseInt(req.params.id), req.body);

    if(!product){
        return res.status(404).json({message:"Product not found"});
    }

    res.json(product);
};

exports.deleteProduct = (req,res)=>{
    const result = productRepository.deleteProduct(parseInt(req.params.id));

    if(!result){
        return res.status(404).json({message:"Product not found"});
    }

    res.json({message:"Product deleted"});
};

exports.getByCategory = (req, res) => {
    const category = req.params.category;
    const products = productRepository.getAllProducts()
        .filter(p => p.category.toLowerCase() === category.toLowerCase());

    res.json(products);
};

exports.getLowStock = (req, res) => {
    const products = productRepository.getAllProducts()
        .filter(p => p.stock < 5);

    res.json(products);
};

exports.updateStock = (req, res) => {
    const id = parseInt(req.params.id);
    const { stock } = req.body;

    const product = productRepository.getProductById(id);

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    product.stock = stock;

    res.json({
        message: "Stock updated",
        product
    });
};