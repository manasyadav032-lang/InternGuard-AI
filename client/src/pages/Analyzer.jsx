import { useState } from "react";
import { ShieldCheck, ScanSearch, LoaderCircle } from "lucide-react";
import { motion } from "framer-motion";
import { analyzeInternship } from "../services/api";
import "../styles/Analyzer.css";
import AnalysisResult from "../components/AnalysisResult";
import AIScanner from "../components/AIScanner";

function Analyzer() {
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState("");

    const handleAnalyze = async (e) => {
        e.preventDefault();

        if (!text.trim()) {
            setError("Please enter internship details.");
            return;
        }

        setLoading(true);
        setError("");
        setResult(null);

        try {
            const data = await analyzeInternship(text.trim());
            setResult(data);
        } catch (err) {
            setError(
                err.response?.data?.error ||
                "Analysis failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="analyzer-page">
            <motion.section
                className="analyzer-container"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <ShieldCheck size={48} />

                <h1>Internship Analyzer</h1>

                <p>
                    Enter your internship offer details to identify
                    potential fraud and suspicious activities.
                </p>

                <form onSubmit={handleAnalyze}>
                    <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Paste your internship offer, email or company details here..."
                        maxLength={10000}
                        rows={8}
                        disabled={loading}
                    />

                    <p>{text.length} / 10000 characters</p>

                    <button
                        type="submit"
                        disabled={loading || !text.trim()}
                    >
                        {loading ? (
                            <>
                                <LoaderCircle size={20} />
                                Analyzing...
                            </>
                        ) : (
                            <>
                                <ScanSearch size={20} />
                                Analyze Internship
                            </>
                        )}
                    </button>
                </form>

                {error && <p role="alert">{error}</p>}

                {loading && <AIScanner />}

{!loading && result && <AnalysisResult result={result} />}
            </motion.section>
        </main>
    );
}

export default Analyzer;