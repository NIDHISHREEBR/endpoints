const orderRepository = require("../repositories/orderRepository");

exports.getOrders = (req,res)=>{
    res.json(orderRepository.getOrders());
};

exports.createOrder = (req,res)=>{
    const order = orderRepository.createOrder(req.body);
    res.status(201).json(order);
};

exports.getOrdersByProduct = (req, res) => {
    const productId = parseInt(req.params.productId);

    const orders = orderRepository.getOrders()
        .filter(o => o.productId === productId);

    res.json(orders);
};

exports.deleteOrder = (req, res) => {
    const id = parseInt(req.params.id);

    const result = orderRepository.deleteOrder(id);

    if (!result) {
        return res.status(404).json({ message: "Order not found" });
    }

    res.json({ message: "Order deleted" });
};