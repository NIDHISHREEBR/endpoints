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