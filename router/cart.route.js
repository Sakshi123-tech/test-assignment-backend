import { Router } from "express";
import {
  addToCartItemController,
  getCartItemController,
  updateCartItemQtyController,
  deleteCartItemQtyController
} from "../Controllers/cart.controller.js";

const cartRouter = Router();

cartRouter.post('/create', addToCartItemController);
cartRouter.get('/get', getCartItemController);
cartRouter.put('/update-qty', updateCartItemQtyController);
cartRouter.delete('/delete-cart-item', deleteCartItemQtyController);

export default cartRouter;
