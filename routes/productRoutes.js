const express = require("express");
const router = express.Router();

const productController = require("../controllers/productController");

router.get("/", productController.listProducts);
router.post("/", productController.createProduct);
router.put("/:id", productController.updateProductById);
router.delete("/:id", productController.deleteProductById);

module.exports = router;