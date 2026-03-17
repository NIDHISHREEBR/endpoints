const categoryRepository = require("../repositories/categoryRepository");

exports.getCategories = (req,res)=>{
    res.json(categoryRepository.getAllCategories());
};

exports.addCategory = (req,res)=>{
    const category = categoryRepository.addCategory(req.body);
    res.status(201).json(category);
};

exports.deleteCategory = (req, res) => {
    const id = parseInt(req.params.id);
    const result = categoryRepository.deleteCategory(id);

    if (!result) {
        return res.status(404).json({ message: "Category not found" });
    }

    res.json({ message: "Category deleted" });
};