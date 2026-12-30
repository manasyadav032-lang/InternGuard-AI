import {
    ShieldAlert,
    ShieldCheck,
    AlertTriangle,
    Lightbulb,
    ExternalLink
} from "lucide-react";

import { motion } from "framer-motion";
import "../styles/AnalysisResult.css";

function AnalysisResult({ result }) {
    const riskColors = {
        High: "#ef4444",
        Medium: "#f59e0b",
        Low: "#22c55e",
        Unknown: "#94a3b8"
    };

    const color = riskColors[result.riskLevel] || riskColors.Unknown;

    return (
        <motion.section
            className="analysis-result"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
        >
            <div className="risk-card">
                <h2>{result.companyName}</h2>

                <div
                    className="risk-circle"
                    style={{ "--risk-color": color }}
                >
                    <h2>{result.riskScore ?? "N/A"}</h2>
                    <span>Risk Score</span>
                </div>

                <h3 style={{ color }}>
                    {result.riskLevel} Risk
                </h3>

                <p>{result.summary}</p>

                <small>
                    AI-generated assessment, not a guarantee
                    of offer legitimacy.
                </small>
            </div>

            <div className="result-grid">
                <div className="result-card red-flags">
                    <h3>
                        <AlertTriangle /> Red Flags
                    </h3>

                    <ul>
                        {result.redFlags.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                </div>

                <div className="result-card verified-facts">
                    <h3>
                        <ShieldCheck /> Verified Facts
                    </h3>

                    <ul>
                        {result.verifiedFacts.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                </div>

                <div className="result-card recommendations">
                    <h3>
                        <Lightbulb /> Recommendations
                    </h3>

                    <ul>
                        {result.recommendations.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                </div>

                <div className="result-card sources">
                    <h3>
                        <ShieldAlert /> Sources
                    </h3>

                    {result.sources.map((source, index) => {
                        const url = typeof source === "string"
                            ? source
                            : source?.url;

                        if (!url || !/^https?:\/\//i.test(url)) {
                            return null;
                        }

                        return (
                            <a
                                key={index}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <ExternalLink size={16} />
                                {source?.citation_id || `Source ${index + 1}`}
                            </a>
                        );
                    })}
                </div>
            </div>
        </motion.section>
    );
}

export default AnalysisResult;