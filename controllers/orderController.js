const orderRepository = require("../repositories/orderRepository");

exports.getOrders = (req,res)=>{
    res.json(orderRepository.getOrders());
};

exports.createOrder = (req,res)=>{
    const order = orderRepository.createOrder(req.body);
    res.status(201).json(order);
};