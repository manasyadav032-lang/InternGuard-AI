import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
    ShieldCheck,
    House,
    ScanSearch,
    History,
    Info,
    User,
    LogIn,
    LogOut,
    UserPlus,
    Menu,
    X
} from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import "../styles/Navbar.css";

function Navbar() {
    const { user, isAuthenticated, logout } = useAuth();

    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

    const closeMenu = () => setMenuOpen(false);

    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname]);

    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setMenuOpen(false);
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        };
    }, []);

    const handleLogout = () => {
        logout();
        closeMenu();
    };

    return (
        <motion.header
            className="navbar"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
        >
            <NavLink
                to="/"
                className="navbar-logo"
                onClick={closeMenu}
            >
                <ShieldCheck size={32} />

                <span>
                    InternGuard
                    <span className="logo-ai">-AI</span>
                </span>
            </NavLink>

            <button
                type="button"
                className="mobile-menu-toggle"
                onClick={() => setMenuOpen(prev => !prev)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="navbar-content"
            >
                {menuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>

            <div
                id="navbar-content"
                className={`navbar-content ${menuOpen ? "menu-open" : ""}`}
            >
                <nav className="nav-links" aria-label="Main navigation">

                    <NavLink to="/" end onClick={closeMenu}>
                        <House size={18} />
                        Home
                    </NavLink>

                    <NavLink to="/analyzer" onClick={closeMenu}>
                        <ScanSearch size={18} />
                        Analyzer
                    </NavLink>

                    <NavLink to="/history" onClick={closeMenu}>
                        <History size={18} />
                        History
                    </NavLink>

                    <NavLink to="/about" onClick={closeMenu}>
                        <Info size={18} />
                        About
                    </NavLink>

                </nav>

                <div className="nav-auth">

                    {isAuthenticated ? (
                        <>
                            <div className="nav-user">
                                <User size={18} />
                                <span>{user?.name}</span>
                            </div>

                            <button
                                type="button"
                                className="nav-logout"
                                onClick={handleLogout}
                            >
                                <LogOut size={18} />
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <NavLink
                                to="/login"
                                className="nav-login"
                                onClick={closeMenu}
                            >
                                <LogIn size={18} />
                                Login
                            </NavLink>

                            <NavLink
                                to="/register"
                                className="nav-cta"
                                onClick={closeMenu}
                            >
                                <UserPlus size={18} />
                                Register
                            </NavLink>
                        </>
                    )}

                </div>
            </div>
        </motion.header>
    );
}

export default Navbar;