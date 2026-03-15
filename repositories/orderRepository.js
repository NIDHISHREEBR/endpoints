let orders = [];

exports.getOrders = ()=>{
    return orders;
};

exports.createOrder = (data)=>{

    const newOrder = {
        id: orders.length + 1,
        ...data
    };

    orders.push(newOrder);

    return newOrder;
};