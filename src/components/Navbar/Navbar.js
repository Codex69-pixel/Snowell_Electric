import React, { useEffect, useState } from "react";
import { NavLink } from 'react-router-dom';
import './Navbar.css'
import logo from '../../assets/logo.png'

const Navbar = () => {
    const [sticky, setSticky] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            setSticky(window.scrollY > 50);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const toggleMenu = () => setMenuOpen(v => !v);

    const closeMenu = () => setMenuOpen(false);

    return (
        <nav className={`container main-nav ${sticky ? 'dark-nav' : ''}`}>
            <div className="nav-left">
                <NavLink to="/" className="logo-link" onClick={closeMenu}>
                    <img src={logo} alt="Snowell logo" className="logo" />
                </NavLink>
            </div>

            <button
                className={`menu-toggle ${menuOpen ? 'open' : ''}`}
                aria-label="Toggle navigation"
                aria-expanded={menuOpen}
                onClick={toggleMenu}
            >
                <span className="hamburger" />
            </button>

            <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
                <ul>
                    <li>
                        <NavLink to="/" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/products" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>
                            Products
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/About" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>
                            About
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/testimonials" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>
                            Testimonials
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/contact" onClick={closeMenu} className="btn-link">
                            <button className="btn">Contact Us</button>
                        </NavLink>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;