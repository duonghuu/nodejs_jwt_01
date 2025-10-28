import { authController } from "@controllers/authController";
import { homeController } from "@controllers/homeController";
import { responsysController } from "@controllers/responsysController";
import { Router } from "express";
import { basicAuth } from "@middleware/isAuthenticated";

const router = Router();

router.get("/", homeController.handleHomePage);
router.get("/add-product", homeController.handleAddProduct);
router.post("/responsys/register", responsysController.handleRegister);
router.post("/responsys/signup_s2s", responsysController.handleSignupS2S);
router.post("/responsys/trigger_s2s", responsysController.handleTriggerS2S);

router.get("/api/register", authController.handleRegister);
router.post("/api/login", authController.handleLogin);
router.get("/api/profile", basicAuth, authController.handleProfile);

export default router;