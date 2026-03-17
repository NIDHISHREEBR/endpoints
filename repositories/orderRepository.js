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

exports.deleteOrder = (id) => {
    const index = orders.findIndex(o => o.id === id);

    if (index === -1) return false;

    orders.splice(index, 1);
    return true;
};