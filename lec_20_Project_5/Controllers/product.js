import { Product } from "../Models/Product.js";

// Add product:
export const addProduct = async (req, res) => {
  try {
    let product = await Product.create(req.body);
    res.json({
      message: "Product Added Successfully..",
      product,
      success: true,
    });
  } catch (error) {
    res.json(error.message);
  }
};

// Get all Product :

export const getAllProducts = async (req, res) => {
  try {
    let products = await Product.find();
    if (!products)
      return res.json({ message: "No Product Found..", success: false });

    res.json({ message: "Fetched all products..", products, success: true });
  } catch (error) {
    res.json(error.message);
  }
};

// Get Product by id:

export const getproductById = async (req, res) => {
  const id = req.params.id;
  try {
    let product = await Product.findById(id);
    if (!product) return res.json({ message: "Invalid Id", success: false });

    res.json({ message: "Fetched Specific Product ", product, success: true });
  } catch (error) {
    res.json(error.message);
  }
};

// Update Product by Id:

export const updateProductById = async (req, res) => {
  const id = req.params.id;
  try {
    let product = await Product.findByIdAndUpdate(id, req.body, { new: true });
    if (!product) return res.json({ message: "Invalid Id", success: false });

    res.json({
      message: "Product Updated Successfully...",
      product,
      success: true,
    });
  } catch (error) {
    res.json(error.message);
  }
};

// Delete Product by id :

export const deleteProductById = async (req, res) => {
  const id = req.params.id;
  try {
    let product = await Product.findByIdAndDelete(id);
    if (!product) return res.json({ message: "Invalid Id", success: false });

    res.json({
      message: "Product Deleted Successfully...",
      product,
      success: true,
    });
  } catch (error) {
    res.json(error.message);
  }
};
