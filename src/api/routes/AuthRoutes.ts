import { Router } from "express";
import { AuthController } from "../controller/AuthController";
import { AuthRepository } from "../../infrastructure/repositories/AuthRepository";
import { AuthService } from "../../application/services/AuthService";

const router = Router();

const authRepository = new AuthRepository();
const userService = new AuthService(authRepository);
const authController = new AuthController(userService);

router.post('/', authController.login);

export default router;