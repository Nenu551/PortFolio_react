import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    FaGithub,
    FaLinkedin,
    FaEnvelope,
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaReact,
    FaNodeJs,
    FaWhatsapp
} from 'react-icons/fa';
import { SiRedux, SiMongodb } from 'react-icons/si';
import Footer from '../components/Footer';
import Skill from './Skill';
import Project from './Project';

// Animated Counter Component
const AnimatedCounter = ({ end, suffix = "", duration = 2000 }) => {
    const [count, setCount] = useState(0);
    const countRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.5 }
        );

        if (countRef.current) {
            observer.observe(countRef.current);
        }
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        let startTime = null;
        let animationFrame;

        const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);

            setCount(Math.floor(progress * end));

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            }
        };

        animationFrame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrame);
    }, [end, duration, isVisible]);

    return (
        <h3 ref={countRef} className="font-sans text-6xl font-extrabold bg-gradient-to-br from-indigo-300 to-purple-400 bg-clip-text text-transparent mb-2">
            {count}{suffix}
        </h3>
    );
};

const Home = () => {
    const navigate = useNavigate();

    const handleNavigate = (path) => {
        window.scrollTo(0, 0);
        navigate(path);
    };

    // Dynamic typing effect for the title
    const [titleText, setTitleText] = useState("");
    const titles = ["Frontend Developer", "React Developer", "MERN Stack Developer"];
    const [titleIndex, setTitleIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const typingSpeed = isDeleting ? 50 : 100;
        const currentTitle = titles[titleIndex];

        const timeout = setTimeout(() => {
            if (!isDeleting && titleText === currentTitle) {
                setTimeout(() => setIsDeleting(true), 1500);
            } else if (isDeleting && titleText === "") {
                setIsDeleting(false);
                setTitleIndex((prev) => (prev + 1) % titles.length);
            } else {
                const nextText = isDeleting
                    ? currentTitle.substring(0, titleText.length - 1)
                    : currentTitle.substring(0, titleText.length + 1);
                setTitleText(nextText);
            }
        }, typingSpeed);

        return () => clearTimeout(timeout);
    }, [titleText, isDeleting, titleIndex]);

    return (
        <div className="min-h-screen relative overflow-x-hidden pt-24 px-6 bg-gradient-to-br from-slate-950 to-slate-900 text-slate-50 font-sans" id="home">
            {/* Ambient Background Elements Removed or you can add tailwind blur blobs here if needed. Leaving clean as requested */}

            {/* Hero Section */}
            <section className="relative z-10 max-w-6xl mx-auto flex flex-col-reverse lg:flex-row items-center justify-center min-h-[calc(100vh-80px)] gap-16 pt-16 pb-24">
                <div className="flex-1 flex flex-col gap-4">
                    <h3 className="text-2xl text-indigo-500 font-medium tracking-wide">Hello, I'm</h3>
                    <h1 className="font-sans text-5xl md:text-7xl font-extrabold leading-tight my-2 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">Nena Ram</h1>
                    <h2 className="text-2xl text-slate-400 font-normal h-10 flex items-center">
                        {titleText}<span className="inline-block text-indigo-500 ml-0.5 animate-pulse">|</span>
                    </h2>
                    <p className="text-lg leading-relaxed text-slate-400 max-w-2xl mt-4">
                        I specialize in building elegant, accessible, and highly responsive web applications.
                        Passionate about transforming complex problems into simple, beautiful, and intuitive designs.
                    </p>
                    <div className="flex gap-4 mt-8 flex-wrap">
                        <a href="/Nena_Ram_Resume.pdf" download="Nena_Ram_Resume.pdf" className="px-8 py-3 rounded-full font-semibold text-base cursor-pointer transition-all duration-300 border-none outline-none inline-flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-[0_4px_15px_rgba(99,102,241,0.3)] hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(99,102,241,0.5)]">Download Resume</a>
                        <button className="px-8 py-3 rounded-full font-semibold text-base cursor-pointer transition-all duration-300 outline-none inline-flex items-center justify-center bg-transparent border-2 border-white/10 text-slate-50 backdrop-blur-sm hover:border-indigo-500 hover:bg-indigo-500/10 hover:-translate-y-1" onClick={() => handleNavigate('/contact')}>Contact Me</button>
                    </div>
                    <div className="flex gap-6 mt-8">
                        <a href="https://github.com/Nenu551?tab=repositories" target="_blank" rel="noreferrer" className="text-slate-400 text-3xl transition-all duration-300 flex items-center justify-center w-12 h-12 rounded-full bg-white/5 border border-white/10 hover:text-white hover:bg-indigo-500 hover:border-indigo-500 hover:-translate-y-1 hover:rotate-12 hover:shadow-[0_10px_20px_rgba(99,102,241,0.4)]" aria-label="GitHub">
                            <FaGithub />
                        </a>
                        <a href="https://www.linkedin.com/in/nena-ram-47109324b" target="_blank" rel="noreferrer" className="text-slate-400 text-3xl transition-all duration-300 flex items-center justify-center w-12 h-12 rounded-full bg-white/5 border border-white/10 hover:text-white hover:bg-indigo-500 hover:border-indigo-500 hover:-translate-y-1 hover:rotate-12 hover:shadow-[0_10px_20px_rgba(99,102,241,0.4)]" aria-label="LinkedIn">
                            <FaLinkedin />
                        </a>
                        <a href="mailto:[knenaram02@gmail.com]" className="text-slate-400 text-3xl transition-all duration-300 flex items-center justify-center w-12 h-12 rounded-full bg-white/5 border border-white/10 hover:text-white hover:bg-indigo-500 hover:border-indigo-500 hover:-translate-y-1 hover:rotate-12 hover:shadow-[0_10px_20px_rgba(99,102,241,0.4)]" aria-label="Email">
                            <FaEnvelope />
                        </a>
                        <a href="https://wa.me/+917850945467" target="_blank" className="text-slate-400 text-3xl transition-all duration-300 flex items-center justify-center w-12 h-12 rounded-full bg-white/5 border border-white/10 hover:text-white hover:bg-indigo-500 hover:border-indigo-500 hover:-translate-y-1 hover:rotate-12 hover:shadow-[0_10px_20px_rgba(99,102,241,0.4)]" aria-label="Whatsapp">
                            <FaWhatsapp />
                        </a>
                    </div>
                </div>
                <div className="flex-1 flex justify-center items-center">
                    <div className="w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden shadow-2xl border-8 border-white/10">
                        <img
                            src="/frontImages.jpg"
                            alt="Nena Ram - Developer"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </section>

            {/* Skills Preview Section */}
            <section id="skills" className="relative z-10 max-w-6xl mx-auto py-24">
                <div className="flex flex-col items-center mb-16">
                    <h2 className="font-sans text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-transparent text-center">My Technical Stack</h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></div>
                </div>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-6">
                    <div className="group flex flex-col items-center justify-center gap-5 p-10 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 transition-all duration-300 hover:-translate-y-2 hover:scale-105 hover:bg-white/10 hover:shadow-2xl hover:border-white/20">
                        <FaHtml5 className="text-6xl text-orange-500 transition-transform duration-300 group-hover:scale-110" />
                        <span className="font-medium text-lg tracking-wide">HTML</span>
                    </div>
                    <div className="group flex flex-col items-center justify-center gap-5 p-10 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 transition-all duration-300 hover:-translate-y-2 hover:scale-105 hover:bg-white/10 hover:shadow-2xl hover:border-white/20">
                        <FaCss3Alt className="text-6xl text-blue-500 transition-transform duration-300 group-hover:scale-110" />
                        <span className="font-medium text-lg tracking-wide">CSS</span>
                    </div>
                    <div className="group flex flex-col items-center justify-center gap-5 p-10 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 transition-all duration-300 hover:-translate-y-2 hover:scale-105 hover:bg-white/10 hover:shadow-2xl hover:border-white/20">
                        <FaJs className="text-6xl text-yellow-400 transition-transform duration-300 group-hover:scale-110" />
                        <span className="font-medium text-lg tracking-wide">JavaScript</span>
                    </div>
                    <div className="group flex flex-col items-center justify-center gap-5 p-10 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 transition-all duration-300 hover:-translate-y-2 hover:scale-105 hover:bg-white/10 hover:shadow-2xl hover:border-white/20">
                        <FaReact className="text-6xl text-cyan-400 transition-transform duration-300 group-hover:scale-110" />
                        <span className="font-medium text-lg tracking-wide">React</span>
                    </div>
                    <div className="group flex flex-col items-center justify-center gap-5 p-10 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 transition-all duration-300 hover:-translate-y-2 hover:scale-105 hover:bg-white/10 hover:shadow-2xl hover:border-white/20">
                        <SiRedux className="text-6xl text-purple-500 transition-transform duration-300 group-hover:scale-110" />
                        <span className="font-medium text-lg tracking-wide">Redux</span>
                    </div>
                </div>
            </section>
            <div className="pt-8">
                <Skill />
            </div>
            <div className="pt-8">
                <Project />
            </div>
        
        </div>
    );
};

export default Home;