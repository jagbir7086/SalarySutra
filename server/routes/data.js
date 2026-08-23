import express from "express";
import { getFinanceData } from "../controllers/datacontroller.js";

const router = express.Router();

// ✅ यहाँ /finance route define करो
router.get("/finance", getFinanceData);

export default router;
