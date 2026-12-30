const mongoose = require("mongoose");

const analysisSchema = new mongoose.Schema(
    {
      
            userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    },

        companyName: {
            type: String,
            required: true
        },

        riskScore: {
            type: Number,
            min: 0,
            max: 100,
            default: null
        },

        riskLevel: {
            type: String,
            enum: ["Low", "Medium", "High", "Unknown"],
            required: true
        },

        summary: {
            type: String,
            required: true
        },

        redFlags: [String],

        verifiedFacts: [String],

        recommendations: [String],

        sources: [mongoose.Schema.Types.Mixed]
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Analysis", analysisSchema);