const express = require("express");
const router = express.Router();

const productController = require("../controllers/productController");
const { validateProduct } = require("../middleware/validation");

router.get("/", productController.getProducts);
router.get("/:id", productController.getProductById);
router.get("/category/:category", productController.getByCategory);
router.get("/low-stock", productController.getLowStock);

router.post("/", validateProduct, productController.addProduct);
router.put("/:id", validateProduct, productController.updateProduct);
router.put("/:id/stock", productController.updateStock);

router.delete("/:id", productController.deleteProduct);

module.exports = router;