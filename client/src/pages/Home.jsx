import { Link } from "react-router-dom";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import "../styles/Home.css";
import CyberTunnel from "../components/CyberTunnel";

function Home() {
    return (
        <main className="home-page">
            <CyberTunnel />
            <motion.section
                className="hero-section"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <ShieldCheck size={64} />

                <span>AI-Powered Internship Verification</span>

                <h1>Apply Smart. Stay Safe.</h1>

                <p>
                    Detect suspicious internship offers, identify
                    red flags and make informed career decisions
                    with InternGuard-AI.
                </p>

                <Link to="/analyzer" className="primary-button">
                    Analyze Internship
                    <ArrowRight size={20} />
                </Link>
            </motion.section>
        </main>
    );
}

export default Home;