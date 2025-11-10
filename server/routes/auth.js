// ✅ server/routes/auth.js
import express from "express";
import { registrarUsuario, loginUsuario } from "../controllers/authController.js";

const router = express.Router();

// ✅ Registrar usuario
router.post("/register", registrarUsuario);

// ✅ Login de usuario
router.post("/login", loginUsuario);

export default router;
