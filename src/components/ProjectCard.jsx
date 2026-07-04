import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const ProjectCard = ({ title, description, image, techStack, githubLink, liveLink }) => {
    return (
        <div className="flex flex-col bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl overflow-hidden transition-transform duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] hover:border-indigo-500/40 group">
            <div className="relative w-full h-56 overflow-hidden">
                <img src={image} alt={title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-slate-900/70 flex justify-center items-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="flex gap-4">
                        <a href={githubLink} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-indigo-500 text-white flex justify-center items-center text-xl no-underline translate-y-5 opacity-0 transition-all duration-300 hover:bg-white hover:text-indigo-500 group-hover:translate-y-0 group-hover:opacity-100" aria-label="GitHub Repository">
                            <FaGithub />
                        </a>
                        <a href={liveLink} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-indigo-500 text-white flex justify-center items-center text-xl no-underline translate-y-5 opacity-0 transition-all duration-300 hover:bg-white hover:text-indigo-500 group-hover:translate-y-0 group-hover:opacity-100 delay-[50ms]" aria-label="Live Demo">
                            <FaExternalLinkAlt />
                        </a>
                    </div>
                </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
                <p className="text-slate-400 text-base leading-relaxed mb-6 flex-1">{description}</p>
                <div className="flex flex-wrap gap-2">
                    {techStack.map((tech, index) => (
                        <span key={index} className="bg-indigo-500/10 text-indigo-300 text-sm px-3 py-1 rounded-full border border-indigo-500/20">{tech}</span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;
