import { Link } from "react-router-dom";
import { ShieldCheck, ExternalLink } from "lucide-react";
import "../styles/Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-brand">
                    <div className="footer-logo">
                        <ShieldCheck size={32} />
                        <h2>InternGuard-<span>AI</span></h2>
                    </div>

                    <h3>Apply Smart. Stay Safe.</h3>

                    <p>
                        Helping students identify suspicious internship
                        offers and make informed career decisions.
                    </p>
                </div>

                <div className="footer-links">
                    <h3>Quick Links</h3>

                    <Link to="/">Home</Link>
                    <Link to="/analyzer">Analyzer</Link>
                    <Link to="/history">History</Link>
                    <Link to="/about">About</Link>
                </div>

                <div className="footer-links">
                    <h3>Technology</h3>

                    <p>Powered by Adaption AI</p>
                    <p>Built with MERN Stack</p>
                </div>

                <div className="footer-links">
                    <h3>Connect With Developer</h3>

                    <a
                        href="https://github.com/manasyadav032-lang"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        GitHub <ExternalLink size={16} />
                    </a>

                    <a
                        href="https://www.linkedin.com/in/manas-yadav-a17019345/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        LinkedIn <ExternalLink size={16} />
                    </a>
                </div>

            </div>

            <div className="footer-disclaimer">
                AI-generated assessments are indicative.
                Always verify internship offers independently.
            </div>

            <div className="footer-bottom">
                <p>
                    © {new Date().getFullYear()} InternGuard-AI.
                    All rights reserved.
                </p>

                <p>Designed & Developed by Manas Yadav</p>
            </div>
        </footer>
    );
}

export default Footer;