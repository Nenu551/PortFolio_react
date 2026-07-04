import React, { useState, useEffect } from 'react';
import { NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Handle scroll effect for glassmorphism
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    const navLinkClass = ({ isActive }) =>
        `relative text-base font-medium transition-colors duration-300 after:content-[''] after:absolute after:bottom-[-6px] after:left-1/2 after:-translate-x-1/2 after:h-[2px] after:bg-gradient-to-r after:from-indigo-500 after:to-purple-500 after:transition-all after:duration-300 after:rounded-sm hover:text-white hover:after:w-full ${isActive ? 'text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.2)] after:w-full' : 'text-slate-400 after:w-0'}`;

    const mobileLinkClass = ({ isActive }) =>
        `block text-[1.3rem] font-medium transition-all duration-300 py-4 border-b border-white/5 relative ${isActive ? 'text-white pl-[15px] border-white/10 before:content-[""] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1 before:h-[60%] before:bg-gradient-to-b before:from-indigo-500 before:to-purple-500 before:rounded' : 'text-slate-400 hover:text-white hover:pl-[15px] hover:border-white/10'}`;

    return (
        <nav className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-[400ms] font-sans ${isScrolled ? 'py-4 bg-slate-950/85 backdrop-blur-md border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.3)]' : 'py-6 bg-transparent'}`}>
            <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
                <NavLink to="/" className="font-sans text-[1.8rem] font-extrabold text-transparent bg-gradient-to-r from-white to-indigo-300 bg-clip-text decoration-transparent transition-transform duration-300 tracking-[1px] hover:scale-105" onClick={closeMenu}>
                    Nena.portfolio
                </NavLink>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-10">
                    <NavLink to="/" className={navLinkClass}>Home</NavLink>
                    <NavLink to="/about" className={navLinkClass}>About</NavLink>
                    <NavLink to="/skill" className={navLinkClass}>Skill</NavLink>
                    <NavLink to="/project" className={navLinkClass}>Project</NavLink>
                </div>

                <div className="hidden md:block">
                    <NavLink to="/contact" className="inline-block bg-white/5 border border-white/10 text-white px-7 py-2.5 rounded-full font-sans font-medium text-[0.95rem] transition-all duration-300 cursor-pointer backdrop-blur-sm decoration-transparent hover:bg-indigo-500/15 hover:border-indigo-500 hover:-translate-y-0.5 hover:shadow-[0_4px_15px_rgba(99,102,241,0.3)]" onClick={closeMenu}>
                        Let's Talk
                    </NavLink>
                </div>

                {/* Mobile Menu Toggle */}
                <button className="md:hidden flex items-center justify-center bg-transparent border-none text-white text-[1.8rem] cursor-pointer z-[1001] p-0" onClick={toggleMenu} aria-label="Toggle Menu">
                    {isMenuOpen ? <FiX /> : <FiMenu />}
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden fixed top-0 right-0 w-[70%] max-w-[320px] h-screen bg-slate-900/98 backdrop-blur-xl flex flex-col pt-24 px-8 pb-8 gap-6 transition-transform duration-300 ease-in-out shadow-[-10px_0_30px_rgba(0,0,0,0.5)] z-[999] border-l border-white/5 transform ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <NavLink to="/" onClick={closeMenu} className={mobileLinkClass}>Home</NavLink>
                <NavLink to="/about" onClick={closeMenu} className={mobileLinkClass}>About</NavLink>
                <NavLink to="/skill" onClick={closeMenu} className={mobileLinkClass}>Skill</NavLink>
                <NavLink to="/project" onClick={closeMenu} className={mobileLinkClass}>Project</NavLink>
            </div>

            {/* Overlay for mobile menu */}
            {isMenuOpen && <div className="md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-[998]" onClick={closeMenu}></div>}
        </nav>
    );
};

export default Navbar;