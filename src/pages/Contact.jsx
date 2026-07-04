import React, { useState } from 'react';
import {
    FaEnvelope, FaPhone, FaMapMarkerAlt,
    FaGithub, FaLinkedin, FaTwitter, FaInstagram,
    FaWhatsapp
} from 'react-icons/fa';
import emailjs from "@emailjs/browser";
import toast from 'react-hot-toast';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setIsSubmitting(true);
        const toastId = toast.loading('Sending message...');

        try {
            const result = await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                {
                    from_name: formData.name,
                    from_email: formData.email,
                    subject: formData.subject,
                    message: formData.message,
                },
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            );

            console.log(result);

            toast.success("Message sent successfully!", { id: toastId });

            setFormData({
                name: "",
                email: "",
                subject: "",
                message: "",
            });
        } catch (error) {
            console.error(error);
            toast.error("Failed to send message", { id: toastId });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-slate-950 text-slate-50 font-sans min-h-screen relative overflow-hidden pt-32 pb-24 px-6 flex items-center justify-center">
            {/* Ambient Glows removed for clean modern look */}

            <div className="relative z-10 w-full max-w-6xl flex flex-col gap-16">
                {/* Header */}
                <div className="text-center lg:text-left max-w-2xl mx-auto lg:mx-0">
                    <h1 className="font-sans text-5xl md:text-6xl font-extrabold mb-4 tracking-tight bg-gradient-to-br from-white to-indigo-300 bg-clip-text text-transparent">Let's work together</h1>
                    <p className="text-slate-400 text-lg leading-relaxed">
                        I'm currently available to take on new projects.
                        Let's build something beautiful.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[350px_1fr] gap-12 lg:gap-16 items-start">
                    {/* Left side: Info */}
                    <div className="flex flex-col gap-14">
                        <div className="flex flex-col gap-5">
                            <h3 className="font-sans text-lg text-white mb-2 uppercase tracking-widest font-semibold">Contact Details</h3>
                            <a href="mailto:Knenaram02@gmail.com" className="flex items-center gap-5 text-slate-400 text-lg decoration-transparent transition-colors duration-300 hover:text-white group">
                                <span className="flex items-center justify-center w-12 h-12 bg-white/5 border border-white/10 rounded-xl text-indigo-500 text-xl transition-all duration-300 group-hover:bg-indigo-500/10 group-hover:border-indigo-500/30 group-hover:scale-105"><FaEnvelope /></span>
                                Knenaram02@gmail.com
                            </a>
                            <a href="tel:+917850945467" className="flex items-center gap-5 text-slate-400 text-lg decoration-transparent transition-colors duration-300 hover:text-white group">
                                <span className="flex items-center justify-center w-12 h-12 bg-white/5 border border-white/10 rounded-xl text-indigo-500 text-xl transition-all duration-300 group-hover:bg-indigo-500/10 group-hover:border-indigo-500/30 group-hover:scale-105"><FaPhone /></span>
                                +91 7850945467
                            </a>
                            <div className="flex items-center gap-5 text-slate-400 text-lg decoration-transparent">
                                <span className="flex items-center justify-center w-12 h-12 bg-white/5 border border-white/10 rounded-xl text-indigo-500 text-xl"><FaMapMarkerAlt /></span>
                                Rajasthan, India
                            </div>
                        </div>

                        <div className="flex flex-col gap-5">
                            <h3 className="font-sans text-lg text-white mb-2 uppercase tracking-widest font-semibold">Social Profiles</h3>
                            <div className="flex gap-4">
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
                    </div>

                    {/* Right side: Form */}
                    <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-14 shadow-2xl">
                        <form onSubmit={handleSubmit} className="flex flex-col gap-10">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                                <div className="relative">
                                    <input
                                        type="text"
                                        name="name"
                                        id="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder=" "
                                        className="peer w-full bg-transparent border-b-2 border-white/10 py-3 text-lg text-white font-sans focus:outline-none focus:border-indigo-500 transition-colors resize-none placeholder-transparent"
                                    />
                                    <label htmlFor="name" className="absolute left-0 -top-3 text-sm text-indigo-400 font-medium transition-all duration-300 pointer-events-none peer-placeholder-shown:top-3 peer-placeholder-shown:text-lg peer-placeholder-shown:text-slate-400 peer-focus:-top-3 peer-focus:text-sm peer-focus:text-indigo-400 peer-focus:font-medium">Your Name</label>
                                </div>
                                <div className="relative">
                                    <input
                                        type="email"
                                        name="email"
                                        id="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder=" "
                                        className="peer w-full bg-transparent border-b-2 border-white/10 py-3 text-lg text-white font-sans focus:outline-none focus:border-indigo-500 transition-colors resize-none placeholder-transparent"
                                    />
                                    <label htmlFor="email" className="absolute left-0 -top-3 text-sm text-indigo-400 font-medium transition-all duration-300 pointer-events-none peer-placeholder-shown:top-3 peer-placeholder-shown:text-lg peer-placeholder-shown:text-slate-400 peer-focus:-top-3 peer-focus:text-sm peer-focus:text-indigo-400 peer-focus:font-medium">Your Email</label>
                                </div>
                            </div>
                            <div className="relative">
                                <input
                                    type="text"
                                    name="subject"
                                    id="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    placeholder=" "
                                    className="peer w-full bg-transparent border-b-2 border-white/10 py-3 text-lg text-white font-sans focus:outline-none focus:border-indigo-500 transition-colors resize-none placeholder-transparent"
                                />
                                <label htmlFor="subject" className="absolute left-0 -top-3 text-sm text-indigo-400 font-medium transition-all duration-300 pointer-events-none peer-placeholder-shown:top-3 peer-placeholder-shown:text-lg peer-placeholder-shown:text-slate-400 peer-focus:-top-3 peer-focus:text-sm peer-focus:text-indigo-400 peer-focus:font-medium">Subject</label>
                            </div>
                            <div className="relative">
                                <textarea
                                    name="message"
                                    id="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    placeholder=" "
                                    rows="5"
                                    className="peer w-full bg-transparent border-b-2 border-white/10 py-3 text-lg text-white font-sans focus:outline-none focus:border-indigo-500 transition-colors resize-none placeholder-transparent"
                                ></textarea>
                                <label htmlFor="message" className="absolute left-0 -top-3 text-sm text-indigo-400 font-medium transition-all duration-300 pointer-events-none peer-placeholder-shown:top-3 peer-placeholder-shown:text-lg peer-placeholder-shown:text-slate-400 peer-focus:-top-3 peer-focus:text-sm peer-focus:text-indigo-400 peer-focus:font-medium">Your Message</label>
                            </div>
                            <button
                                type="submit"
                                className={`mt-4 px-8 py-4 rounded-xl font-sans font-semibold text-lg text-white bg-gradient-to-br from-indigo-500 to-purple-500 border-none cursor-pointer transition-all duration-300 flex items-center justify-center overflow-hidden ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(99,102,241,0.4)]'}`}
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
