import express from "express";
import { getCarrito, addToCarrito, removeFromCarrito } from "../controllers/carritoController.js";

const router = express.Router();

// GET carrito de un usuario (temporal: sin login aún)
router.get("/", getCarrito);

// POST agregar producto al carrito
router.post("/", addToCarrito);

// DELETE remover producto del carrito
router.delete("/:id", removeFromCarrito);

export default router;
