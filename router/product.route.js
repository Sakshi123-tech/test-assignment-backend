import express from "express";
import { getAllProducts } from "../Controllers/product.controller.js";

const product = express.Router();

// GET /api/products
product.get("/", getAllProducts);

export default product;
