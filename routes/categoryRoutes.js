const express = require("express");
const router = express.Router();

const categoryController = require("../controllers/categoryController");
const { validateCategory } = require("../middleware/validation");

router.get("/", categoryController.getCategories);
router.post("/", validateCategory, categoryController.addCategory);

module.exports = router;