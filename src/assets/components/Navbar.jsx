import React, { useState } from "react";
import "./Navbar.css";

const Navbar = ({ onBookNow }) => {
    const [active, setActive] = useState("Home");
    const [menuOpen, setMenuOpen] = useState(false);

    const navLinks = [
        "Home",
        "Pages",
        "Service",
        "Blog",
        "Shop",
        "Contact Us",
    ];

    return (
        <header className="travel-header">
            <nav className="travel-navbar">

                {/* Logo */}
                <a href="/" className="travel-logo">
                    <span className="logo-icon">✈</span>
                    <span>Legend Travels</span>
                </a>

                {/* Navigation */}
                <div className={`nav-menu ${menuOpen ? "show-menu" : ""}`}>
                    {navLinks.map((link) => (
                        <a
                            href={`#${link.toLowerCase().replace(" ", "-")}`}
                            key={link}
                            className={active === link ? "active" : ""}
                            onClick={() => {
                                setActive(link);
                                setMenuOpen(false);
                            }}
                        >
                            {link}
                        </a>
                    ))}
                </div>

                {/* Right Actions */}
                <div className="nav-actions">
                    <button className="search-btn" aria-label="Search">
                        <svg
                            width="23"
                            height="23"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <circle cx="11" cy="11" r="7" />
                            <path d="m16 16 5 5" />
                        </svg>
                    </button>

                    <button className="book-btn" onClick={onBookNow}>
                        Book Now
                    </button>

                    <button
                        className="menu-toggle"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle navigation"
                    >
                        ☰
                    </button>
                </div>

            </nav>
        </header>
    );
};

export default Navbar;
