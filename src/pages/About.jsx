import React, { useState, useEffect, useRef } from 'react';
import {
    FaDownload, FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs,
    FaGitAlt, FaGithub, FaBriefcase, FaGraduationCap
} from 'react-icons/fa';
import {
    SiRedux, SiNextdotjs, SiExpress, SiMongodb, SiFirebase,
    SiPostman
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { Link, useNavigate } from 'react-router-dom';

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

const About = () => {
    const navigate = useNavigate();

    const handleNavigate = (path) => {
        window.scrollTo(0, 0);
        navigate(path);
    };

    return (
        <div className="min-h-screen relative overflow-x-hidden pt-24 px-6 bg-gradient-to-br from-slate-950 to-slate-900 text-slate-50 font-sans">
            {/* Header Section */}
            <section className="relative z-10 max-w-6xl mx-auto py-16 text-center pt-8">
                <h1 className="font-sans text-5xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-white to-indigo-300 bg-clip-text text-transparent">About Me</h1>
                <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
                    Get to know more about me, my journey, skills, and passion for web development.
                </p>
            </section>

            {/* Profile Section */}
            <section className="relative z-10 max-w-6xl mx-auto py-16 flex flex-col lg:flex-row gap-12 p-8 md:p-16 items-center transition-transform duration-300 hover:-translate-y-1 hover:border-indigo-500/30 hover:shadow-[0_15px_35px_rgba(0,0,0,0.2)] bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl mb-16">
                <div className="w-64 h-64 shrink-0 rounded-full overflow-hidden shadow-[inset_0_0_0_6px_rgba(255,255,255,0.1),0_15px_35px_rgba(0,0,0,0.3)] border-8 border-white/10">
                    <img
                        src="/secondImages.jpg"
                        alt="Nena Ram"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="flex-1">
                    <h2 className="font-sans text-4xl text-white mb-2 font-bold">Nena Ram</h2>
                    <h3 className="text-lg font-medium text-indigo-500 mb-6">Frontend Developer | React Developer | MERN Stack Developer</h3>
                    <p className="text-base leading-relaxed text-slate-400 mb-8">
                        Hello! I'm Nena Ram, an AI Enhanced Front-end Developer with a strong foundation in modern web technologies.
                        I specialize in building elegant, accessible, and highly responsive web applications using React.js and Next.js.
                        My journey in tech is driven by an intense passion for problem-solving and turning complex ideas into intuitive digital solutions.
                        I am dedicated to continuous learning and consistently seek to contribute to innovative projects.
                    </p>
                    <a href="/Nena_Ram_Resume.pdf" download="Nena_Ram_Resume.pdf" className="px-8 py-3 rounded-full font-semibold text-base cursor-pointer transition-all duration-300 border-none outline-none inline-flex items-center gap-3 bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-[0_4px_15px_rgba(99,102,241,0.3)] hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(99,102,241,0.5)]">
                        <FaDownload /> Download Resume
                    </a>
                </div>
            </section>

            {/* My Journey Section */}
            <section className="relative z-10 max-w-6xl mx-auto py-16">
                <h2 className="font-sans text-4xl font-bold mb-10 text-center bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-transparent">My Journey</h2>
                <div className="p-8 md:p-12 transition-transform duration-300 hover:-translate-y-1 hover:border-indigo-500/30 hover:shadow-[0_15px_35px_rgba(0,0,0,0.2)] bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl">
                    <p className="text-lg leading-relaxed text-slate-400 mb-6">
                        My journey began with a curiosity for how websites operate, leading me to master the fundamentals of <b className="text-white font-semibold">HTML, CSS, and JavaScript</b>.
                        Fascinated by the interactive and scalable nature of the web, I quickly dived into <b className="text-white font-semibold">React.js</b> and <b className="text-white font-semibold">Tailwind CSS</b> to build dynamic user interfaces.
                    </p>
                    <p className="text-lg leading-relaxed text-slate-400 mb-6">
                        Realizing the power of full-stack development, I transitioned into mastering the <b className="text-white font-semibold">MERN Stack</b> through intensive coursework at Tops Institute.
                        Concurrently, I gained highly valuable professional experience working as a <b className="text-white font-semibold">Research Analyst</b> at Arcgate Technology LLP,
                        where I sharpened my data analysis and problem-solving skills by investigating financial patterns and optimizing risk assessment processes.
                    </p>
                    <p className="text-lg leading-relaxed text-slate-400">
                        Today, my focus is entirely on engineering real-world applications—ranging from scalable e-commerce platforms to real-time communication systems.
                        I aim to push the boundaries of my technical capabilities while adhering to clean code practices and superior user experience design.
                    </p>
                </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto relative z-10 py-16">
                {/* Education Section */}
                <section>
                    <h2 className="font-sans text-4xl font-bold mb-10 text-center bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-transparent">Education</h2>
                    <div className="flex flex-col gap-6 pl-4 border-l-2 border-indigo-500/30">
                        <div className="relative p-8 ml-6 transition-transform duration-300 hover:translate-x-2 hover:border-indigo-500/40 hover:shadow-[0_10px_25px_rgba(0,0,0,0.2)] bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl">
                            <div className="absolute -left-12 top-6 w-10 h-10 bg-slate-900 border-2 border-indigo-500 rounded-full flex justify-center items-center text-indigo-500 text-xl z-10"><FaGraduationCap /></div>
                            <div>
                                <h3 className="text-xl text-white mb-1 font-bold">MERN Stack Development Course</h3>
                                <h4 className="text-base font-medium text-slate-400 mb-3">Tops Institute, Ahmedabad</h4>
                                <span className="inline-block px-3 py-1 bg-indigo-500/15 text-indigo-300 rounded-full text-sm font-semibold mb-4">2025 – Present</span>
                                <p className="text-slate-400 leading-relaxed text-sm">Comprehensive training covering MongoDB, Express.js, React, and Node.js for Full Stack mastery.</p>
                            </div>
                        </div>
                        <div className="relative p-8 ml-6 transition-transform duration-300 hover:translate-x-2 hover:border-indigo-500/40 hover:shadow-[0_10px_25px_rgba(0,0,0,0.2)] bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl">
                            <div className="absolute -left-12 top-6 w-10 h-10 bg-slate-900 border-2 border-indigo-500 rounded-full flex justify-center items-center text-indigo-500 text-xl z-10"><FaGraduationCap /></div>
                            <div>
                                <h3 className="text-xl text-white mb-1 font-bold">Bachelor of Computer Application</h3>
                                <h4 className="text-base font-medium text-slate-400 mb-3">Mohanlal Sukhadia University, Udaipur</h4>
                                <span className="inline-block px-3 py-1 bg-indigo-500/15 text-indigo-300 rounded-full text-sm font-semibold mb-4">2022 – 2025</span>
                                <p className="font-semibold text-white mb-2">CGPA: 8.88</p>
                                <p className="text-slate-400 leading-relaxed text-sm">Strong focus on software engineering principles, algorithms, and practical programming.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Experience Section */}
                <section>
                    <h2 className="font-sans text-4xl font-bold mb-10 text-center bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-transparent">Experience</h2>
                    <div className="flex flex-col gap-6 pl-4 border-l-2 border-indigo-500/30">
                        <div className="relative p-8 ml-6 transition-transform duration-300 hover:translate-x-2 hover:border-indigo-500/40 hover:shadow-[0_10px_25px_rgba(0,0,0,0.2)] bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl">
                            <div className="absolute -left-12 top-6 w-10 h-10 bg-slate-900 border-2 border-indigo-500 rounded-full flex justify-center items-center text-indigo-500 text-xl z-10"><FaBriefcase /></div>
                            <div>
                                <h3 className="text-xl text-white mb-1 font-bold">Research Analyst</h3>
                                <h4 className="text-base font-medium text-slate-400 mb-3">Arcgate Technology LLP, Udaipur</h4>
                                <span className="inline-block px-3 py-1 bg-indigo-500/15 text-indigo-300 rounded-full text-sm font-semibold mb-4">Feb 2024 – Dec 2025</span>
                                <ul className="text-slate-400 pl-5 text-sm leading-relaxed list-disc mt-2 space-y-2">
                                    <li>Investigated suspicious financial activities and identified fraud patterns using advanced data analysis.</li>
                                    <li>Collaborated effectively with compliance teams to refine and improve fraud detection processes.</li>
                                    <li>Prepared comprehensive analytical reports and provided actionable insights for risk assessment.</li>
                                    <li>Continuously monitored transactions to maintain operational security and organizational integrity.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            {/* Skills Overview Section */}
            <section className="relative z-10 max-w-6xl mx-auto py-16">
                <h2 className="font-sans text-4xl font-bold mb-10 text-center bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-transparent">Skills Overview</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="p-10 transition-transform duration-300 hover:-translate-y-1 hover:border-indigo-500/30 hover:shadow-[0_10px_25px_rgba(0,0,0,0.2)] bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl">
                        <h3 className="font-sans text-2xl text-white mb-6 border-b-2 border-white/10 pb-3 font-bold">Frontend</h3>
                        <div className="flex flex-wrap gap-4">
                            <span className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-slate-400 text-base font-medium transition-all duration-300 hover:text-white hover:bg-indigo-500/15 hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(0,0,0,0.2)] hover:border-orange-500"><FaHtml5 /> HTML</span>
                            <span className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-slate-400 text-base font-medium transition-all duration-300 hover:text-white hover:bg-indigo-500/15 hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(0,0,0,0.2)] hover:border-blue-500"><FaCss3Alt /> CSS</span>
                            <span className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-slate-400 text-base font-medium transition-all duration-300 hover:text-white hover:bg-indigo-500/15 hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(0,0,0,0.2)] hover:border-yellow-400"><FaJs /> JavaScript</span>
                            <span className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-slate-400 text-base font-medium transition-all duration-300 hover:text-white hover:bg-indigo-500/15 hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(0,0,0,0.2)] hover:border-cyan-400"><FaReact /> React</span>
                            <span className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-slate-400 text-base font-medium transition-all duration-300 hover:text-white hover:bg-indigo-500/15 hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(0,0,0,0.2)] hover:border-purple-500"><SiRedux /> Redux</span>
                            <span className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-slate-400 text-base font-medium transition-all duration-300 hover:text-white hover:bg-indigo-500/15 hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(0,0,0,0.2)] hover:border-white"><SiNextdotjs /> Next.js</span>
                        </div>
                    </div>

                    <div className="p-10 transition-transform duration-300 hover:-translate-y-1 hover:border-indigo-500/30 hover:shadow-[0_10px_25px_rgba(0,0,0,0.2)] bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl">
                        <h3 className="font-sans text-2xl text-white mb-6 border-b-2 border-white/10 pb-3 font-bold">Tools</h3>
                        <div className="flex flex-wrap gap-4">
                            <span className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-slate-400 text-base font-medium transition-all duration-300 hover:text-white hover:bg-indigo-500/15 hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(0,0,0,0.2)] hover:border-orange-600"><FaGitAlt /> Git</span>
                            <span className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-slate-400 text-base font-medium transition-all duration-300 hover:text-white hover:bg-indigo-500/15 hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(0,0,0,0.2)] hover:border-white"><FaGithub /> GitHub</span>
                            <span className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-slate-400 text-base font-medium transition-all duration-300 hover:text-white hover:bg-indigo-500/15 hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(0,0,0,0.2)] hover:border-blue-400"><VscVscode /> VS Code</span>
                            <span className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-slate-400 text-base font-medium transition-all duration-300 hover:text-white hover:bg-indigo-500/15 hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(0,0,0,0.2)] hover:border-orange-500"><SiPostman /> Postman</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Achievements & Fun Facts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto relative z-10 py-16">
                <section>
                    <h2 className="font-sans text-4xl font-bold mb-10 text-center bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-transparent">Achievements</h2>
                    <div className="flex flex-col gap-6">
                        <div className="p-6 transition-all duration-300 hover:translate-x-1 hover:bg-white/10 hover:border-indigo-500/40 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl">
                            <h4 className="text-xl text-white mb-2 font-bold">Research Analyst Completed</h4>
                            <p className="text-slate-400 text-base">Successfully completed ~2 years contributing to data analysis and risk assessment.</p>
                        </div>
                        <div className="p-6 transition-all duration-300 hover:translate-x-1 hover:bg-white/10 hover:border-indigo-500/40 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl">
                            <h4 className="text-xl text-white mb-2 font-bold">Real-Time Chat App Built</h4>
                            <p className="text-slate-400 text-base">Developed full-featured application using Next.js, React, and Firebase Realtime Database.</p>
                        </div>
                        <div className="p-6 transition-all duration-300 hover:translate-x-1 hover:bg-white/10 hover:border-indigo-500/40 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl">
                            <h4 className="text-xl text-white mb-2 font-bold">Portfolio Projects Created</h4>
                            <p className="text-slate-400 text-base">Engineered comprehensive E-Commerce platforms and dynamic dashboards.</p>
                        </div>
                        <div className="p-6 transition-all duration-300 hover:translate-x-1 hover:bg-white/10 hover:border-indigo-500/40 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl">
                            <h4 className="text-xl text-white mb-2 font-bold">MERN Stack Learning Progress</h4>
                            <p className="text-slate-400 text-base">Rapidly advancing backend and database management skills at Tops Institute.</p>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="font-sans text-4xl font-bold mb-10 text-center bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-transparent">Fun Facts</h2>
                    <div className="flex flex-col gap-6">
                        <div className="p-6 transition-all duration-300 hover:translate-x-1 hover:bg-white/10 hover:border-indigo-500/40 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl text-lg text-slate-200 flex items-center leading-relaxed">
                            ✨ Deeply passionate about writing clean, robust, and scalable code.
                        </div>
                        <div className="p-6 transition-all duration-300 hover:translate-x-1 hover:bg-white/10 hover:border-indigo-500/40 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl text-lg text-slate-200 flex items-center leading-relaxed">
                            🚀 Love exploring and staying ahead with new, modern web technologies.
                        </div>
                        <div className="p-6 transition-all duration-300 hover:translate-x-1 hover:bg-white/10 hover:border-indigo-500/40 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl text-lg text-slate-200 flex items-center leading-relaxed">
                            🧩 Enjoy solving logical coding challenges in my free time to sharpen my skills.
                        </div>
                        <div className="p-6 transition-all duration-300 hover:translate-x-1 hover:bg-white/10 hover:border-indigo-500/40 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl text-lg text-slate-200 flex items-center leading-relaxed">
                            🌐 Extremely interested in pushing boundaries in full-stack AI-enhanced development.
                        </div>
                    </div>
                </section>
            </div>
            
            {/* Call To Action Section */}
            <section className="relative z-10 max-w-6xl mx-auto text-center p-8 md:p-24 mb-16 bg-gradient-to-br from-indigo-500/10 to-purple-500/5 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl">
                <h2 className="font-sans text-5xl mb-6 font-bold bg-gradient-to-r from-white to-indigo-300 bg-clip-text text-transparent">Let's Work Together</h2>
                <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-8">I'm actively seeking internship, freelance, and full-time opportunities to contribute and grow as a developer.</p>
                <div className="flex gap-6 justify-center flex-wrap">
                    <button className="px-10 py-4 rounded-full font-semibold text-lg cursor-pointer transition-all duration-300 border-none outline-none inline-flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-[0_4px_15px_rgba(99,102,241,0.3)] hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(99,102,241,0.5)]" onClick={() => handleNavigate('/contact')}>Contact Me</button>
                    <button className="px-10 py-4 rounded-full font-semibold text-lg cursor-pointer transition-all duration-300 outline-none inline-flex items-center justify-center bg-transparent border-2 border-white/10 text-slate-50 backdrop-blur-sm hover:border-indigo-500 hover:bg-indigo-500/10 hover:-translate-y-1" onClick={() => handleNavigate('/project')}>View Projects</button>
                </div>
            </section>
        </div>
    );
};

export default About;