import { Request, Response, NextFunction } from "express";

/**
 * Simple API key authentication middleware.
 * Reads API_KEY from process.env and checks x-api-key header.
 * On failure returns 401 with { success: false, message: "Unauthorized" }
 */
export default function apiKeyAuth(req: Request, res: Response, next: NextFunction) {
    const expected = process.env.API_KEY;
    const provided = req.header("x-api-key") || "";

    if (!expected || provided !== expected) {
        return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    return next();
}
