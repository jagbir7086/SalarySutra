import express from "express";
import { getFinanceData } from "../controllers/dataController.js";

const router = express.Router();

router.get("/finance", getFinanceData);

export default router;
