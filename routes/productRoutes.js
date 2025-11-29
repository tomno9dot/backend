import express from "express";
import Product from "../models/productmodel.js";
import mongoose from "mongoose";
import { CreateProduct, DeleteProduct, getProducts, UpdateProduct } from "../controllers/productController.js";

const router = express.Router();

router.get("/", getProducts)
router.post("/", CreateProduct)
router.put("/:id", UpdateProduct)
router.delete("/:id", DeleteProduct)

export default router