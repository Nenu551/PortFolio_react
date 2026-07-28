import React, { useState, useEffect, useRef } from 'react';
import ProjectCard from '../components/ProjectCard';
import {
    FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGithub
} from 'react-icons/fa';
import { SiRedux, SiNextdotjs, SiExpress, SiMongodb, SiFirebase, SiGit } from 'react-icons/si';

const projectsData = [
    {
        id: 1,
        title: "Real-Time Chat Application",
        description: "Real-time messaging, chat rooms, typing indicators, message editing and deletion, user presence tracking.",
        image: "https://media.geeksforgeeks.org/wp-content/uploads/20240223113231/Online-Chat-Application.webp",
        techStack: ["Next.js", "React", "Firebase"],
        githubLink: "https://github.com/Nenu551/chat_app_nextJs",
        liveLink: "https://topschat.netlify.app/"
    },
    {
        id: 3,
        title: "E-Commerce Website",
        description: "Product listing, cart management, user authentication, and secure checkout flow.",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        techStack: ["Html", "Css", "React", "Redux", "firebase", "Json Server"],
        githubLink: "https://github.com/Nenu551?tab=repositories",
        liveLink: "https://ecommercetops.netlify.app/"
    },
    {
        id: 5,
        title: "Bhugarbha chemical",
        description: "Bhugarbha chemical is a chemical trading company website that sells various types of chemicals to customers across India.",
        image: "https://media.gettyimages.com/id/2167761164/photo/oil-refinery-plant-chemical-factory-oil-and-gas-industrial-zone-oil-pipeline-with-valves-in.jpg?s=612x612&w=gi&k=20&c=L0jiNc6ZisjHJp9KcpDjSlqTfd1U2Ls3JN2SVs2wxGI=",
        techStack: ["Html", "Css", "Tailwind", "Javascript"],
        githubLink: "https://github.com/Nenu551/chemicalWeb",
        liveLink: "https://chemicalweb2810.netlify.app/"
    },
    {
        id: 6,
        title: "Anime search Project",
        description: "A full-stack Next.js and Apollo GraphQL application for seamlessly exploring anime with personalized user watchlists.",
        image: "https://imgsrv.crunchyroll.com/cdn-cgi/image/fit=cover,format=auto,quality=85,width=1920/keyart/GRJ0X2V5Y-backdrop_wide",
        techStack: ["Next.js", "React", "Firebase", "Graph-Ql"],
        githubLink: "https://github.com/Nenu551/Aniverse",
        liveLink: "https://aniverse-omega-beryl.vercel.app/"
    }
];

// Reusing Animated Counter Component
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

const Project = () => {
    return (
        <div className="min-h-screen relative overflow-x-hidden pt-24 px-6 bg-gradient-to-br from-slate-950 to-slate-900 text-slate-50 font-sans">
            {/* Header Section */}
            <section className="relative z-10 max-w-6xl mx-auto py-16 text-center pt-8">
                <h1 className="font-sans text-5xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-white to-indigo-300 bg-clip-text text-transparent">My Projects</h1>
                <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
                    A collection of projects showcasing my skills in React, JavaScript, MERN Stack, and modern web development.
                </p>
            </section>

            {/* Featured Projects Section */}
            <section className="relative z-10 max-w-6xl mx-auto py-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {projectsData.map(project => (
                        <ProjectCard key={project.id} {...project} />
                    ))}
                </div>
            </section>

            {/* Project Statistics Section */}
            <section className="relative z-10 max-w-6xl mx-auto my-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="p-8 text-center bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl transition-transform duration-300 hover:-translate-y-1 hover:border-indigo-500/30 hover:shadow-[0_10px_30px_rgba(0,0,0,0.2)]">
                        <AnimatedCounter end={4} suffix="+" duration={1500} />
                        <p className="text-lg text-slate-400 font-medium">Total Projects</p>
                    </div>
                    <div className="p-8 text-center bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl transition-transform duration-300 hover:-translate-y-1 hover:border-indigo-500/30 hover:shadow-[0_10px_30px_rgba(0,0,0,0.2)]">
                        <AnimatedCounter end={12} suffix="+" duration={2000} />
                        <p className="text-lg text-slate-400 font-medium">Technologies Used</p>
                    </div>
                    <div className="p-8 text-center bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl transition-transform duration-300 hover:-translate-y-1 hover:border-indigo-500/30 hover:shadow-[0_10px_30px_rgba(0,0,0,0.2)]">
                        <AnimatedCounter end={20} suffix="+" duration={2000} />
                        <p className="text-lg text-slate-400 font-medium">GitHub Repositories</p>
                    </div>
                    <div className="p-8 text-center bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl transition-transform duration-300 hover:-translate-y-1 hover:border-indigo-500/30 hover:shadow-[0_10px_30px_rgba(0,0,0,0.2)]">
                        <AnimatedCounter end={4} suffix="+" duration={2000} />
                        <p className="text-lg text-slate-400 font-medium">Completed Projects</p>
                    </div>
                </div>
            </section>

            {/* Technologies Showcase */}
            <section className="relative z-10 max-w-6xl mx-auto py-16 mb-8">
                <h2 className="font-sans text-4xl font-bold mb-10 text-center bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-transparent">Technologies Showcase</h2>
                <div className="flex flex-wrap justify-center gap-6">
                    <div className="flex items-center gap-3 px-6 py-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl text-lg font-medium transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:border-indigo-500 hover:shadow-[0_10px_20px_rgba(0,0,0,0.2)]"><FaHtml5 color="#e34f26" className="text-2xl" /> HTML</div>
                    <div className="flex items-center gap-3 px-6 py-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl text-lg font-medium transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:border-indigo-500 hover:shadow-[0_10px_20px_rgba(0,0,0,0.2)]"><FaCss3Alt color="#1572b6" className="text-2xl" /> CSS</div>
                    <div className="flex items-center gap-3 px-6 py-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl text-lg font-medium transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:border-indigo-500 hover:shadow-[0_10px_20px_rgba(0,0,0,0.2)]"><FaJs color="#f7df1e" className="text-2xl" /> JavaScript</div>
                    <div className="flex items-center gap-3 px-6 py-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl text-lg font-medium transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:border-indigo-500 hover:shadow-[0_10px_20px_rgba(0,0,0,0.2)]"><FaReact color="#61dafb" className="text-2xl" /> React</div>
                    <div className="flex items-center gap-3 px-6 py-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl text-lg font-medium transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:border-indigo-500 hover:shadow-[0_10px_20px_rgba(0,0,0,0.2)]"><SiRedux color="#764abc" className="text-2xl" /> Redux</div>
                    <div className="flex items-center gap-3 px-6 py-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl text-lg font-medium transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:border-indigo-500 hover:shadow-[0_10px_20px_rgba(0,0,0,0.2)]"><SiNextdotjs color="#ffffff" className="text-2xl" /> Next.js</div>
                    <div className="flex items-center gap-3 px-6 py-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl text-lg font-medium transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:border-indigo-500 hover:shadow-[0_10px_20px_rgba(0,0,0,0.2)]"><SiFirebase color="#ffca28" className="text-2xl" /> Firebase</div>
                    <div className="flex items-center gap-3 px-6 py-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl text-lg font-medium transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:border-indigo-500 hover:shadow-[0_10px_20px_rgba(0,0,0,0.2)]"><SiGit color="#f05032" className="text-2xl" /> Git</div>
                    <div className="flex items-center gap-3 px-6 py-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl text-lg font-medium transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:border-indigo-500 hover:shadow-[0_10px_20px_rgba(0,0,0,0.2)]"><FaGithub color="#ffffff" className="text-2xl" /> GitHub</div>
                </div>
            </section>
        </div>
    );
};

export default Project;