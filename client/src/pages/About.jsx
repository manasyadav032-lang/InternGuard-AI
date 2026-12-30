import "../styles/About.css";
import { motion } from "framer-motion";
import {
    ShieldCheck,
    ScanSearch,
    BrainCircuit,
    Database,
    Code2,
    ExternalLink,
    AlertTriangle
} from "lucide-react";

function About() {
    const features = [
        {
            icon: ScanSearch,
            title: "Internship Verification",
            description: "Analyze internship offers and identify suspicious recruitment patterns."
        },
        {
            icon: BrainCircuit,
            title: "AI-Powered Analysis",
            description: "Generate risk assessments, red flags and actionable recommendations."
        },
        {
            icon: ShieldCheck,
            title: "Web-Based Research",
            description: "Research company information using AI-powered web search."
        },
        {
            icon: Database,
            title: "Analysis History",
            description: "Save, review and manage previous analysis reports."
        }
    ];

    return (
        <main className="about-page">

            <motion.section
                className="about-hero"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
            >
                <ShieldCheck size={60} />
                <h1>About InternGuard-AI</h1>
                <h2>Apply Smart. Stay Safe.</h2>
                <p>
                    An AI-powered platform designed to help students
                    identify suspicious internship offers and make
                    informed career decisions.
                </p>
            </motion.section>

            <section className="about-section">
                <h2>Our Mission</h2>
                <p>
                    To empower students with accessible tools that help
                    identify recruitment fraud and evaluate internship
                    opportunities before making important decisions.
                </p>
            </section>

            <section className="about-section">
                <h2>How It Works</h2>

                <div className="about-steps">
                    <div>01. Enter Internship Details</div>
                    <div>02. AI Analysis & Research</div>
                    <div>03. Review Risk Assessment</div>
                    <div>04. Make an Informed Decision</div>
                </div>
            </section>

            <section className="about-section">
                <h2>Key Features</h2>

                <div className="about-grid">
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <motion.div
                                className="about-card"
                                key={feature.title}
                                whileHover={{ y: -6 }}
                            >
                                <Icon size={32} />
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </motion.div>
                        );
                    })}
                </div>
            </section>

            <section className="about-section">
                <Code2 size={32} />
                <h2>Technology Stack</h2>

                <div className="tech-stack">
                    {[
                        "React.js",
                        "Node.js",
                        "Express.js",
                        "MongoDB",
                        "Adaption AI",
                        "Framer Motion",
                        "Axios"
                    ].map((tech) => (
                        <span key={tech}>{tech}</span>
                    ))}
                </div>
            </section>

            <section className="about-disclaimer">
                <AlertTriangle size={28} />
                <h2>AI Disclaimer</h2>
                <p>
                    InternGuard-AI provides indicative risk assessments,
                    not guaranteed fraud detection. AI-generated information
                    may be incomplete or inaccurate. Always independently
                    verify internship offers through official sources.
                </p>
            </section>

            <section className="about-developer">
                <h2>Meet the Developer</h2>
                <h3>Manas Yadav</h3>
                <p>B.Tech Computer Science & Engineering</p>
                <p>IIMT Engineering College</p>

                <a
                    href="https://github.com/manasyadav032-lang"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <ExternalLink size={20} />
                    GitHub Profile
                </a>
            </section>

        </main>
    );
}

export default About;