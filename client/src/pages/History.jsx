import { useEffect, useState } from "react";
import { History as HistoryIcon, LoaderCircle } from "lucide-react";
import { motion } from "framer-motion";
import { getAnalysisHistory, deleteAnalysis } from "../services/api";
import "../styles/History.css";
import AnalysisResult from "../components/AnalysisResult";

function History() {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedReport, setSelectedReport] = useState(null);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const data = await getAnalysisHistory();
                setHistory(data);
            } catch (error) {
                setError("Failed to load analysis history.");
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, []);

    // Delete Report Function
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this report?"
        );

        if (!confirmed) return;

        try {
            await deleteAnalysis(id);

            setHistory((previous) =>
                previous.filter((report) => report._id !== id)
            );

            if (selectedReport?._id === id) {
                setSelectedReport(null);
            }

        } catch (error) {
            console.error("Delete Error:", error);
            alert("Failed to delete report.");
        }
    };

    return (
        <main className="history-page">
            <motion.div
                className="history-container"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <div className="history-header">
                    <HistoryIcon size={40} />
                    <h1>Analysis History</h1>
                    <p>Review your previous internship analyses.</p>
                </div>

                {loading && (
                    <div className="history-loading">
                        <LoaderCircle size={24} />
                        Loading history...
                    </div>
                )}

                {error && <p role="alert">{error}</p>}

                {!loading && !error && history.length === 0 && (
                    <p>No analysis history found.</p>
                )}

                <div className="history-grid">
                    {history.map((report) => (
                        <motion.div
                            className="history-card"
                            key={report._id}
                            whileHover={{ y: -5 }}
                        >
                            <h2>{report.companyName}</h2>

                            <span
                                className={`risk-label ${report.riskLevel.toLowerCase()}`}
                            >
                                {report.riskLevel} Risk
                            </span>

                            <h3>
                                Risk Score: {report.riskScore ?? "N/A"}
                            </h3>

                            <p>{report.summary}</p>

                            <small>
                                {new Date(report.createdAt).toLocaleString()}
                            </small>

                            {/* View Report Button */}
                            <button
                                className="view-report-btn"
                                onClick={() => setSelectedReport(report)}
                            >
                                View Report
                            </button>

                            {/* Delete Report Button */}
                            <button
                                className="delete-report-btn"
                                onClick={() => handleDelete(report._id)}
                            >
                                Delete Report
                            </button>

                        </motion.div>
                    ))}
                </div>

                {selectedReport && (
                    <section className="history-full-report">

                        {/* Close Report Button */}
                        <button
                            className="close-report-btn"
                            onClick={() => setSelectedReport(null)}
                        >
                            Close Report
                        </button>

                        <AnalysisResult result={selectedReport} />

                    </section>
                )}

            </motion.div>
        </main>
    );
}

export default History;