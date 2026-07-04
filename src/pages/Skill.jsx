import React, { useState, useEffect, useRef } from 'react';
import {
    FaHtml5, FaCss3Alt, FaJs, FaReact,
    FaUsers, FaLightbulb, FaComments, FaBookOpen, FaCheckCircle
} from 'react-icons/fa';
import { SiNextdotjs } from 'react-icons/si';
import { Link, useNavigate } from 'react-router-dom';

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
        <h3 ref={countRef} className="font-sans text-5xl md:text-6xl font-extrabold bg-gradient-to-br from-indigo-300 to-purple-400 bg-clip-text text-transparent mb-2">
            {count}{suffix}
        </h3>
    );
};

// Animated Progress Bar Component
const ProgressBar = ({ targetProgress }) => {
    const [progress, setProgress] = useState(0);
    const barRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    // Slight delay for better visual effect
                    setTimeout(() => setProgress(targetProgress), 300);
                    observer.disconnect();
                }
            },
            { threshold: 0.5 }
        );

        if (barRef.current) {
            observer.observe(barRef.current);
        }
        return () => observer.disconnect();
    }, [targetProgress]);

    return (
        <div className="w-full h-3.5 bg-white/10 rounded-full overflow-hidden relative mt-2 shadow-[inset_0_2px_5px_rgba(0,0,0,0.2)]" ref={barRef}>
            <div
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-[1500ms] ease-out relative flex items-center justify-end"
                style={{ width: `${progress}%` }}
            >
                <span className="absolute right-2.5 text-xs text-white font-bold drop-shadow-md">{progress}%</span>
            </div>
        </div>
    );
};

const Skill = () => {
    const navigate = useNavigate();

    const handleNavigate = (path) => {
        window.scrollTo(0, 0);
        navigate(path);
    };

    const techSkills = [
        { name: 'HTML5', icon: <FaHtml5 color="#e34f26" />, progress: 90, desc: 'Semantic tags, forms, web accessibility.' },
        { name: 'CSS3', icon: <FaCss3Alt color="#1572b6" />, progress: 85, desc: 'Flexbox, CSS Grid, animations, responsive design.' },
        { name: 'JavaScript', icon: <FaJs color="#f7df1e" />, progress: 80, desc: 'ES6+, DOM manipulation, APIs, async/await.' },
        { name: 'React.js', icon: <FaReact color="#61dafb" />, progress: 80, desc: 'Hooks, Context API, state management, components.' },
        { name: 'Next.js', icon: <SiNextdotjs color="#ffffff" />, progress: 70, desc: 'SSR, SSG, routing, performance optimization.' }
    ];

    const softSkills = [
        { name: 'Communication Skills', icon: <FaComments />, desc: 'Able to communicate ideas clearly and collaborate effectively with team members.' },
        { name: 'Problem Solving', icon: <FaLightbulb />, desc: 'Enjoy solving coding challenges and finding efficient solutions to technical problems.' },
        { name: 'Team Collaboration', icon: <FaUsers />, desc: 'Work effectively with others to achieve project goals and deliver quality solutions.' },
        { name: 'Continuous Learning', icon: <FaBookOpen />, desc: 'Passionate about learning new technologies and improving development skills.' }
    ];

    const whyHireMe = [
        "Responsive Web Development",
        "Clean and Maintainable Code",
        "Problem-Solving Mindset",
        "Strong Communication Skills"
    ];

    return (
        <div className="min-h-screen relative overflow-x-hidden pt-24 px-6 bg-gradient-to-br from-slate-950 to-slate-900 text-slate-50 font-sans">
            {/* Header Section */}
            <section className="relative z-10 max-w-6xl mx-auto py-16 text-center pt-8">
                <h1 className="font-sans text-5xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-white to-indigo-300 bg-clip-text text-transparent">My Skills</h1>
                <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
                    Technologies, tools, and personal strengths that help me build modern and efficient web applications.
                </p>
            </section>

            {/* Skills Summary Section */}
            <section className="relative z-10 max-w-6xl mx-auto mb-8 p-10 text-center text-lg leading-relaxed text-slate-200 transition-transform duration-300 hover:-translate-y-1 hover:border-indigo-500/40 hover:shadow-[0_10px_30px_rgba(0,0,0,0.2)] bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl">
                <p>
                    I specialize in Frontend Development using HTML, CSS, JavaScript, React, and Next.js. I enjoy building responsive, user-friendly web applications while continuously improving my technical and problem-solving abilities.
                </p>
            </section>

            {/* Technical Skills Section */}
            <section className="relative z-10 max-w-6xl mx-auto py-16">
                <h2 className="font-sans text-4xl font-bold mb-10 text-center bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-transparent">Technical Skills</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {techSkills.map((skill, index) => (
                        <div key={index} className="flex flex-col gap-5 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-indigo-500/50 hover:shadow-[0_15px_35px_rgba(0,0,0,0.3)] bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl">
                            <div className="flex items-center gap-4">
                                <div className="text-4xl flex items-center justify-center w-12 h-12 bg-white/5 rounded-xl">{skill.icon}</div>
                                <h3 className="font-sans text-xl text-white font-bold">{skill.name}</h3>
                            </div>
                            <p className="text-slate-400 text-base leading-relaxed flex-1">{skill.desc}</p>
                            <ProgressBar targetProgress={skill.progress} />
                        </div>
                    ))}
                </div>
            </section>

            {/* Soft Skills Section */}
            <section className="relative z-10 max-w-6xl mx-auto py-16">
                <h2 className="font-sans text-4xl font-bold mb-10 text-center bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-transparent">Soft Skills</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {softSkills.map((skill, index) => (
                        <div key={index} className="text-center p-10 transition-all duration-300 hover:-translate-y-2 hover:bg-white/10 hover:border-indigo-500/40 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl">
                            <div className="text-4xl text-indigo-500 mb-6 flex justify-center items-center">{skill.icon}</div>
                            <h3 className="font-sans text-2xl text-white mb-4 font-bold">{skill.name}</h3>
                            <p className="text-slate-400 text-lg leading-relaxed">{skill.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto relative z-10 py-16">
                {/* Why Hire Me Section */}
                <section>
                    <h2 className="font-sans text-4xl font-bold mb-10 text-center bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-transparent">Why Hire Me</h2>
                    <div className="flex flex-col gap-5">
                        {whyHireMe.map((item, index) => (
                            <div key={index} className="flex items-center gap-5 p-6 text-lg font-medium text-slate-200 transition-all duration-300 hover:translate-x-2 hover:border-indigo-500/40 hover:bg-white/10 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl">
                                <FaCheckCircle className="text-purple-500 text-2xl" />
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Learning Journey Section */}
                <section>
                    <h2 className="font-sans text-4xl font-bold mb-10 text-center bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-transparent">Learning Journey</h2>
                    <div className="flex flex-col gap-5 pl-4 border-l-2 border-indigo-500/20">
                        <div className="relative p-5 ml-6 text-lg font-medium text-slate-200 transition-all duration-300 hover:translate-x-2 hover:border-indigo-500/40 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl group">
                            <div className="absolute -left-9 top-1/2 -translate-y-1/2 w-4 h-4 bg-indigo-500 rounded-full border-4 border-slate-900 shadow-[0_0_0_2px_#6366f1] transition-all duration-300 group-hover:bg-purple-500 group-hover:shadow-[0_0_0_2px_#a855f7]"></div>
                            <p>Started with HTML & CSS</p>
                        </div>
                        <div className="relative p-5 ml-6 text-lg font-medium text-slate-200 transition-all duration-300 hover:translate-x-2 hover:border-indigo-500/40 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl group">
                            <div className="absolute -left-9 top-1/2 -translate-y-1/2 w-4 h-4 bg-indigo-500 rounded-full border-4 border-slate-900 shadow-[0_0_0_2px_#6366f1] transition-all duration-300 group-hover:bg-purple-500 group-hover:shadow-[0_0_0_2px_#a855f7]"></div>
                            <p>Learned JavaScript Fundamentals</p>
                        </div>
                        <div className="relative p-5 ml-6 text-lg font-medium text-slate-200 transition-all duration-300 hover:translate-x-2 hover:border-indigo-500/40 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl group">
                            <div className="absolute -left-9 top-1/2 -translate-y-1/2 w-4 h-4 bg-indigo-500 rounded-full border-4 border-slate-900 shadow-[0_0_0_2px_#6366f1] transition-all duration-300 group-hover:bg-purple-500 group-hover:shadow-[0_0_0_2px_#a855f7]"></div>
                            <p>Built React Projects</p>
                        </div>
                        <div className="relative p-5 ml-6 text-lg font-medium text-slate-200 transition-all duration-300 hover:translate-x-2 hover:border-indigo-500/40 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl group">
                            <div className="absolute -left-9 top-1/2 -translate-y-1/2 w-4 h-4 bg-indigo-500 rounded-full border-4 border-slate-900 shadow-[0_0_0_2px_#6366f1] transition-all duration-300 group-hover:bg-purple-500 group-hover:shadow-[0_0_0_2px_#a855f7]"></div>
                            <p>Exploring Next.js</p>
                        </div>
                        <div className="relative p-5 ml-6 text-lg font-medium text-slate-200 transition-all duration-300 hover:translate-x-2 hover:border-indigo-500/40 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl group">
                            <div className="absolute -left-9 top-1/2 -translate-y-1/2 w-4 h-4 bg-indigo-500 rounded-full border-4 border-slate-900 shadow-[0_0_0_2px_#6366f1] transition-all duration-300 group-hover:bg-purple-500 group-hover:shadow-[0_0_0_2px_#a855f7]"></div>
                            <p>Improving Frontend Development Skills</p>
                        </div>
                    </div>
                </section>
            </div>

            {/* Call To Action Section */}
            <section className="relative z-10 max-w-6xl mx-auto text-center p-8 md:p-20 mb-16 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl">
                <h2 className="font-sans text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-indigo-300 bg-clip-text text-transparent">Ready to Build Amazing Projects Together?</h2>
                <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-8">I'm always excited to learn, collaborate, and contribute to meaningful projects.</p>
                <div className="flex gap-6 justify-center flex-wrap">
                    <button className="px-10 py-4 rounded-full font-semibold text-lg cursor-pointer transition-all duration-300 border-none outline-none inline-flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-[0_4px_15px_rgba(99,102,241,0.3)] hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(99,102,241,0.5)]" onClick={() => handleNavigate('/project')}>View Projects</button>
                    <button className="px-10 py-4 rounded-full font-semibold text-lg cursor-pointer transition-all duration-300 outline-none inline-flex items-center justify-center bg-transparent border-2 border-white/10 text-slate-50 backdrop-blur-sm hover:border-indigo-500 hover:bg-indigo-500/10 hover:-translate-y-1" onClick={() => handleNavigate('/contact')}>Contact Me</button>
                </div>
            </section>
        </div>
    );
};

export default Skill;