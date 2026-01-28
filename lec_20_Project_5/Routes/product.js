import express from "express";
import {
  addProduct,
  deleteProductById,
  getAllProducts,
  getproductById,
  updateProductById,
} from "../Controllers/product.js";

const router = express.Router();

// Add product
// @api -/api/product/add
router.post("/add", addProduct);

// Get All Products :

router.get("/all", getAllProducts);

// Get Product by id :
router.get("/:id", getproductById);

// Update product by id :
router.put('/:id',updateProductById)

// Delete Product by id:
router.delete('/:id',deleteProductById)

export default router;
