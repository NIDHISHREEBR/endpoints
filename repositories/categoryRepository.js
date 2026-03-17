let categories = [
{
    id:1,
    categoryName:"Electronics"
}
];

exports.getAllCategories = ()=>{
    return categories;
};

exports.addCategory = (data)=>{

    const newCategory = {
        id: categories.length + 1,
        ...data
    };

    categories.push(newCategory);

    return newCategory;
};

exports.deleteCategory = (id) => {
    const index = categories.findIndex(c => c.id === id);

    if (index === -1) return false;

    categories.splice(index, 1);
    return true;
};