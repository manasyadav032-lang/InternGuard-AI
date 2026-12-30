require("dotenv").config();

const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");

const authRoutes = require("./routes/auth");
const authMiddleware = require("./middleware/authMiddleware");
const { analyzeInternship } = require("./services/adaption");
const Analysis = require("./models/Analysis");

const app = express();

const PORT = process.env.PORT || 5000;
const isProduction = process.env.NODE_ENV === "production";

const HOST = isProduction ? "0.0.0.0" : "127.0.0.1";

const CLIENT_URL =
    process.env.CLIENT_URL || "http://localhost:5173";

// ========================================
// ENVIRONMENT VARIABLE VALIDATION
// ========================================

const requiredEnv = [
    "MONGODB_URI",
    "ADAPTION_API_KEY",
    "JWT_SECRET"
];

if (isProduction) {
    requiredEnv.push("CLIENT_URL");
}

const missingEnv = requiredEnv.filter(
    key => !process.env[key]?.trim()
);

if (missingEnv.length > 0) {
    console.error(
        "Missing environment variables:",
        missingEnv.join(", ")
    );

    process.exit(1);
}

// ========================================
// SECURITY CONFIGURATION
// ========================================

app.disable("x-powered-by");

// Configure only according to hosting proxy setup
if (process.env.TRUST_PROXY === "1") {
    app.set("trust proxy", 1);
}

app.use(helmet());

app.use(cors({
    origin: CLIENT_URL,
    methods: ["GET", "POST", "DELETE"],
    allowedHeaders: [
        "Content-Type",
        "Authorization"
    ]
}));

// Limit incoming request size
app.use(express.json({
    limit: "100kb"
}));

// Prevent caching of private API responses
app.use("/api", (req, res, next) => {
    res.setHeader("Cache-Control", "no-store");
    next();
});

// ========================================
// GLOBAL RATE LIMITING
// ========================================

const globalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 200,

    message: {
        error: "Too many requests. Please try again later."
    },

    standardHeaders: true,
    legacyHeaders: false
});

app.use("/api", globalLimiter);

// ========================================
// AUTHENTICATION RATE LIMITING
// ========================================

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,

    message: {
        error: "Too many authentication attempts. Please try again after 15 minutes."
    },

    standardHeaders: true,
    legacyHeaders: false
});

app.use("/api/auth/login", authLimiter);
app.use("/api/auth/register", authLimiter);

// Authentication Routes
app.use("/api/auth", authRoutes);

// ========================================
// AI ANALYSIS RATE LIMITING
// ========================================

const analyzeLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,

    message: {
        error: "Analysis limit reached. Please try again after 15 minutes."
    },

    standardHeaders: true,
    legacyHeaders: false
});

// ========================================
// BACKEND HEALTH CHECK
// ========================================

app.get("/", (req, res) => {
    res.send("InternGuard AI Backend is Running!");
});

app.get("/api/health", (req, res) => {

    const databaseConnected =
        mongoose.connection.readyState === 1;

    res.status(databaseConnected ? 200 : 503).json({
        status: databaseConnected
            ? "healthy"
            : "unavailable",

        service: "InternGuard-AI",

        database: databaseConnected
            ? "connected"
            : "disconnected"
    });
});

// ========================================
// INTERNSHIP ANALYSIS API
// ========================================

app.post(
    "/api/analyze",
    authMiddleware,
    analyzeLimiter,

    async (req, res) => {

        const { text } = req.body || {};

        if (
            typeof text !== "string" ||
            !text.trim()
        ) {
            return res.status(400).json({
                error: "Internship details are required"
            });
        }

        const cleanText = text.trim();

        if (cleanText.length > 10000) {
            return res.status(400).json({
                error: "Input cannot exceed 10000 characters"
            });
        }

        let result;

        try {

            result = await analyzeInternship(cleanText);

        } catch (error) {

            console.error(
                "AI Analysis Error:",
                error.code || error.response?.status || "UNKNOWN"
            );

            if (
                error.code === "ECONNABORTED" ||
                error.code === "ETIMEDOUT" ||
                error.response?.status === 504
            ) {
                return res.status(504).json({
                    error: "AI analysis timed out. Please try again."
                });
            }

            if (error.response?.status === 429) {
                return res.status(503).json({
                    error: "AI service is currently busy. Please try again later."
                });
            }

            return res.status(502).json({
                error: "AI service is temporarily unavailable. Please try again."
            });
        }

        try {

            // Save analysis with authenticated user ID

            await Analysis.create({
                ...result,
                userId: req.userId
            });

            return res.json(result);

        } catch (error) {

            console.error(
                "Report Save Error:",
                error.name
            );

            return res.status(500).json({
                error: "Analysis completed but the report could not be saved."
            });
        }
    }
);

// ========================================
// PRIVATE ANALYSIS HISTORY
// ========================================

app.get(
    "/api/history",
    authMiddleware,

    async (req, res) => {

        try {

            const history = await Analysis.find({
                userId: req.userId
            })
            .sort({ createdAt: -1 })
            .lean();

            return res.json(history);

        } catch (error) {

            console.error(
                "History Error:",
                error.name
            );

            return res.status(500).json({
                error: "Failed to fetch analysis history"
            });
        }
    }
);

// ========================================
// SECURE REPORT DELETION
// ========================================

app.delete(
    "/api/history/:id",
    authMiddleware,

    async (req, res) => {

        try {

            const { id } = req.params;

            if (!mongoose.isValidObjectId(id)) {
                return res.status(400).json({
                    error: "Invalid report ID"
                });
            }

            // Only report owner can delete the report

            const report = await Analysis.findOneAndDelete({
                _id: id,
                userId: req.userId
            });

            if (!report) {
                return res.status(404).json({
                    error: "Report not found"
                });
            }

            return res.json({
                message: "Report deleted successfully"
            });

        } catch (error) {

            console.error(
                "Delete Error:",
                error.name
            );

            return res.status(500).json({
                error: "Failed to delete report"
            });
        }
    }
);

// ========================================
// UNKNOWN ROUTE HANDLING
// ========================================

app.use((req, res) => {

    return res.status(404).json({
        error: "Requested endpoint not found"
    });

});

// ========================================
// GLOBAL ERROR HANDLING
// ========================================

app.use((error, req, res, next) => {

    if (res.headersSent) {
        return next(error);
    }

    if (error.type === "entity.too.large") {
        return res.status(413).json({
            error: "Request size is too large"
        });
    }

    if (error.type === "entity.parse.failed") {
        return res.status(400).json({
            error: "Invalid JSON request"
        });
    }

    console.error(
        "Server Error:",
        error.name
    );

    return res.status(500).json({
        error: "Internal server error"
    });

});

// ========================================
// DATABASE CONNECTION & SERVER STARTUP
// ========================================

let server;

mongoose.connect(process.env.MONGODB_URI, {

    dbName: "InternGuardAI",

    serverSelectionTimeoutMS: 15000

})
.then(() => {

    console.log("MongoDB connected successfully!");

    server = app.listen(PORT, HOST, () => {

        console.log(`Server running on port ${PORT}`);

        console.log(
            `Environment: ${isProduction ? "Production" : "Development"}`
        );

    });

    server.on("error", async (error) => {

        console.error("Server Startup Error:", error.code);

        await mongoose.disconnect();

        process.exit(1);

    });

})
.catch((error) => {

    console.error(
        "MongoDB connection failed:",
        error.name
    );

    process.exit(1);

});

// ========================================
// GRACEFUL SERVER SHUTDOWN
// ========================================

let shuttingDown = false;

const shutdown = async () => {

    if (shuttingDown) return;

    shuttingDown = true;

    console.log("Shutting down InternGuard-AI...");

    const forceExit = setTimeout(() => {
        process.exit(1);
    }, 15000);

    forceExit.unref();

    try {

        if (server) {
            await new Promise((resolve, reject) => {
                server.close(error => {
                    if (error) reject(error);
                    else resolve();
                });
            });
        }

        await mongoose.disconnect();

        clearTimeout(forceExit);

        console.log("Server and database disconnected.");

        process.exit(0);

    } catch (error) {

        console.error("Shutdown Error:", error.name);

        process.exit(1);

    }
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);