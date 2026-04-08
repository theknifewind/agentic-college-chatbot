import { Router } from "express";
import { chatWithAgent } from "../controllers/chat.controller.ts";
import authMiddleware from "../middleware/auth.middleware.ts";

const router = Router();

// Only logged in students can access the chat
router.post("/", authMiddleware, chatWithAgent);

export default router;
