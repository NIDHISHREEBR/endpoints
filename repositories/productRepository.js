let products = [
{
    id:1,
    productName:"Wireless Mouse",
    price:799,
    category:"Electronics",
    stock:10
}
];

exports.getAllProducts = ()=>{
    return products;
};

exports.getProductById = (id)=>{
    return products.find(p => p.id === id);
};

exports.addProduct = (data)=>{
    const newProduct = {
        id: products.length + 1,
        ...data
    };

    products.push(newProduct);
    return newProduct;
};

exports.updateProduct = (id,data)=>{

    const product = products.find(p => p.id === id);

    if(!product) return null;

    Object.assign(product,data);
    return product;
};

exports.deleteProduct = (id)=>{

    const index = products.findIndex(p => p.id === id);

    if(index === -1) return false;

    products.splice(index,1);
    return true;
};