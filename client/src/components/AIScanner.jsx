import { ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import "../styles/AIScanner.css";

function AIScanner() {
    return (
        <motion.section
            className="ai-scanner"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            role="status"
        >
            <div className="scanner-heading">
                <span className="scanner-status-dot" />
                INTERNGUARD AI ENGINE
            </div>

            <div className="scanner-radar" aria-hidden="true">

                <div className="radar-ring ring-one" />
                <div className="radar-ring ring-two" />
                <div className="radar-ring ring-three" />
                <div className="radar-ring ring-four" />

                <div className="radar-horizontal" />
                <div className="radar-vertical" />

                <div className="radar-sweep" />
                <div className="radar-outer-ring" />

                <div className="radar-point point-one" />
                <div className="radar-point point-two" />
                <div className="radar-point point-three" />
                <div className="radar-point point-four" />

                <div className="scanner-shield">
                    <ShieldCheck size={48} />
                </div>

            </div>

            <h2>AI SCANNING IN PROGRESS</h2>

            <div className="scanner-progress" aria-hidden="true">
                <div className="scanner-progress-bar" />
            </div>

            <p>Analyzing internship details...</p>

            <div className="scanner-capabilities">
                <span>Company Verification</span>
                <span>Fraud Detection</span>
                <span>Risk Assessment</span>
            </div>

            <div className="scanner-footer">
                POWERED BY ADAPTION AI
            </div>

        </motion.section>
    );
}

export default AIScanner;