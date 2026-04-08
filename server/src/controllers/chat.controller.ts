import type { Request, Response, NextFunction } from "express";
import { queryKnowledgeBase } from "../services/rag.service.ts";

export const chatWithAgent = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ success: false, message: "Valid messages array is required." });
      return;
    }

    const aiResponse = await queryKnowledgeBase(messages);
    res.status(200).json({ success: true, reply: aiResponse });
  } catch (error) {
    next(error);
  }
};
