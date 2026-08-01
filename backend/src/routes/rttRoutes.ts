import { Router } from "express";
import apiKeyAuth from "../middleware/auth";

import {
    issueTicket,
    getStatus
} from "../controllers/rttController";

const router = Router();

// Phát hành vé chính thức (protected)
router.post("/issue", apiKeyAuth, issueTicket);

// Lấy trạng thái RTT
router.get("/status/:tokenId", getStatus);

export default router;