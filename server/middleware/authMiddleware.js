const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");

function authMiddleware(req, res, next) {
    const authHeader = req.headers.authorization;

    // Check Authorization Header
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            error: "Authentication required"
        });
    }

    const token = authHeader.slice(7).trim();

    try {
        // Verify JWT Token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            {
                algorithms: ["HS256"]
            }
        );

        if (
            typeof decoded.userId !== "string" ||
            !mongoose.isValidObjectId(decoded.userId)
        ) {
            return res.status(401).json({
                error: "Invalid token"
            });
        }

        // Attach User ID to Request
        req.userId = decoded.userId;

        // Continue to Protected API
        next();

    } catch (error) {
        return res.status(401).json({
            error: "Invalid or expired token"
        });
    }
}

module.exports = authMiddleware;