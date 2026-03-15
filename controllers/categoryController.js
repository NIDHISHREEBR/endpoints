const categoryRepository = require("../repositories/categoryRepository");

exports.getCategories = (req,res)=>{
    res.json(categoryRepository.getAllCategories());
};

exports.addCategory = (req,res)=>{
    const category = categoryRepository.addCategory(req.body);
    res.status(201).json(category);
};