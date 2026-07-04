import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaEnvelope,
    FaPhone, FaMapMarkerAlt, FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs,
    FaWhatsapp
} from 'react-icons/fa';
import { SiRedux, SiNextdotjs, SiExpress, SiMongodb, SiFirebase, SiGit } from 'react-icons/si';

const Footer = () => {
    return (
        <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-slate-50 font-sans pt-24 px-6 pb-8 relative overflow-hidden border-t border-white/5 animate-[fadeIn_1.2s_ease-in-out]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1.5fr] gap-14 max-w-6xl mx-auto mb-20">
                {/* Brand Section */}
                <div>
                    <h2 className="font-sans text-3xl font-extrabold mb-2 bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">Nena Ram</h2>
                    <h3 className="text-lg font-medium text-slate-200 mb-6">Frontend Developer | React Developer | MERN Stack Developer</h3>
                    <p className="text-slate-400 leading-relaxed mb-8 max-w-lg">
                        Passionate about building responsive, scalable, and user-friendly web applications using modern technologies.
                    </p>
                    <div className="flex gap-5 flex-wrap">
                        <a href="https://github.com/Nenu551?tab=repositories" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-slate-400 text-xl transition-all duration-300 border border-white/10 decoration-transparent hover:bg-indigo-500 hover:text-white hover:border-indigo-500 hover:-translate-y-1 hover:scale-110 hover:rotate-3 hover:shadow-[0_10px_20px_rgba(99,102,241,0.4)]" aria-label="GitHub">
                            <FaGithub />
                        </a>
                        <a href="https://www.linkedin.com/in/nena-ram-47109324b/" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-slate-400 text-xl transition-all duration-300 border border-white/10 decoration-transparent hover:bg-indigo-500 hover:text-white hover:border-indigo-500 hover:-translate-y-1 hover:scale-110 hover:rotate-3 hover:shadow-[0_10px_20px_rgba(99,102,241,0.4)]" aria-label="LinkedIn">
                            <FaLinkedin />
                        </a>
                        <a href="https://www.instagram.com/nenaram_kumawat_2810/" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-slate-400 text-xl transition-all duration-300 border border-white/10 decoration-transparent hover:bg-indigo-500 hover:text-white hover:border-indigo-500 hover:-translate-y-1 hover:scale-110 hover:rotate-3 hover:shadow-[0_10px_20px_rgba(99,102,241,0.4)]" aria-label="Instagram">
                            <FaInstagram />
                        </a>
                        <a href="mailto:[knenaram02@gmail.com]" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-slate-400 text-xl transition-all duration-300 border border-white/10 decoration-transparent hover:bg-indigo-500 hover:text-white hover:border-indigo-500 hover:-translate-y-1 hover:scale-110 hover:rotate-3 hover:shadow-[0_10px_20px_rgba(99,102,241,0.4)]" aria-label="Email">
                            <FaEnvelope />
                        </a>
                        <a href="https://wa.me/+917850945467" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-slate-400 text-xl transition-all duration-300 border border-white/10 decoration-transparent hover:bg-indigo-500 hover:text-white hover:border-indigo-500 hover:-translate-y-1 hover:scale-110 hover:rotate-3 hover:shadow-[0_10px_20px_rgba(99,102,241,0.4)]" aria-label="Whatsapp">
                            <FaWhatsapp />
                        </a>
                    </div>
                </div>

                {/* Quick Navigation Links */}
                <div>
                    <h3 className="font-sans text-xl font-bold mb-7 text-white relative inline-block after:content-[''] after:absolute after:w-10 after:h-1 after:bg-gradient-to-r after:from-indigo-500 after:to-purple-500 after:-bottom-2 after:left-0 after:rounded-full">Quick Links</h3>
                    <ul className="list-none p-0 m-0 grid grid-cols-2 gap-5">
                        <li><NavLink to="/" className={({ isActive }) => `text-slate-400 decoration-transparent transition-all duration-300 inline-flex items-center font-medium hover:text-indigo-500 hover:translate-x-2 ${isActive ? 'text-indigo-500 translate-x-2' : ''}`}>Home</NavLink></li>
                        <li><NavLink to="/about" className={({ isActive }) => `text-slate-400 decoration-transparent transition-all duration-300 inline-flex items-center font-medium hover:text-indigo-500 hover:translate-x-2 ${isActive ? 'text-indigo-500 translate-x-2' : ''}`}>About</NavLink></li>
                        <li><NavLink to="/skill" className={({ isActive }) => `text-slate-400 decoration-transparent transition-all duration-300 inline-flex items-center font-medium hover:text-indigo-500 hover:translate-x-2 ${isActive ? 'text-indigo-500 translate-x-2' : ''}`}>Skills</NavLink></li>
                        <li><NavLink to="/project" className={({ isActive }) => `text-slate-400 decoration-transparent transition-all duration-300 inline-flex items-center font-medium hover:text-indigo-500 hover:translate-x-2 ${isActive ? 'text-indigo-500 translate-x-2' : ''}`}>Projects</NavLink></li>
                        <li><NavLink to="/contact" className={({ isActive }) => `text-slate-400 decoration-transparent transition-all duration-300 inline-flex items-center font-medium hover:text-indigo-500 hover:translate-x-2 ${isActive ? 'text-indigo-500 translate-x-2' : ''}`}>Contact</NavLink></li>
                    </ul>
                </div>

                {/* Contact Information */}
                <div className="flex flex-col gap-5">
                    <h3 className="font-sans text-xl font-bold mb-7 text-white relative inline-block after:content-[''] after:absolute after:w-10 after:h-1 after:bg-gradient-to-r after:from-indigo-500 after:to-purple-500 after:-bottom-2 after:left-0 after:rounded-full">Contact Info</h3>
                    <div className="flex items-center gap-5 bg-white/5 p-5 rounded-xl border border-white/5 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:border-indigo-500/30 hover:shadow-[0_10px_20px_rgba(0,0,0,0.15)]">
                        <FaEnvelope className="text-indigo-500 text-xl" />
                        <span className="text-slate-400 font-medium tracking-wide">Knenaram02@gmail.com</span>
                    </div>
                    <div className="flex items-center gap-5 bg-white/5 p-5 rounded-xl border border-white/5 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:border-indigo-500/30 hover:shadow-[0_10px_20px_rgba(0,0,0,0.15)]">
                        <FaPhone className="text-indigo-500 text-xl" />
                        <span className="text-slate-400 font-medium tracking-wide">+91 7850945467</span>
                    </div>
                    <div className="flex items-center gap-5 bg-white/5 p-5 rounded-xl border border-white/5 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:border-indigo-500/30 hover:shadow-[0_10px_20px_rgba(0,0,0,0.15)]">
                        <FaMapMarkerAlt className="text-indigo-500 text-xl" />
                        <span className="text-slate-400 font-medium tracking-wide">India</span>
                    </div>
                </div>
            </div>

            {/* Footer Bottom Bar */}
            <div className="max-w-6xl mx-auto pt-10 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-400 text-sm text-center">
                <p>&copy; 2026 Nena Ram. All Rights Reserved.</p>
                <p>Designed and Developed with ❤️ using React.</p>
            </div>
        </footer>
    );
};

export default Footer;
