'use client'; // Required for scroll logic and interactive components

import React from 'react';
import { portfolioData } from '@/data/portfolio';
import { Header } from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import EducationCard from '@/components/EducationCard';
import SkillBox from '@/components/SkillBox';
import ProjectCard from '@/components/ProjectCard';

export default function Home() {
    // Destructure data from our centralized portfolio data file
    const { user, skills_categories, socials, education, projects } = portfolioData;

    return (
        <div className="antialiased text-slate-900 bg-slate-50">
            {/* Header stays at the top */}
            <Header />

            <main>
                {/* HERO SECTION */}
                <Hero user={user} />

                {/* ABOUT SECTION */}
                <section id="about" className="min-h-[70vh] flex items-center justify-center py-24">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-black text-black">About Me</h2>
                            <div className="mb-8 h-1.5 w-20 bg-blue-600 mt-4 rounded-full mx-auto"></div>
                            <div className="max-w-3xl mx-auto space-y-6">
                                <p className="text-lg text-slate-600 leading-relaxed">
                                    {user?.about}
                                </p>
                                <p className="text-lg text-slate-600 leading-relaxed">
                                    {user?.about2}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* EDUCATION & CERTIFICATIONS SECTION */}
                <section id="education" className="py-24 bg-white/50">
                    <div className="max-w-6xl mx-auto px-4 w-full">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl font-extrabold text-black">Education</h2>
                            <div className="h-1.5 w-20 bg-blue-600 mx-auto mt-4 rounded-full"></div>
                        </div>

                        {/* Degrees Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
                            {education?.filter(item => item.type === 'education').map((edu, index) => (
                                <EducationCard key={`edu-${index}`} {...edu} />
                            ))}
                        </div>

                        {/* Certifications UI */}
                        <div className="text-center mb-12">
                            <h2 className="text-4xl font-extrabold text-black">Certifications</h2>
                            <div className="h-1.5 w-20 bg-blue-600 mx-auto mt-4 rounded-full"></div>
                        </div>

                        <div className="max-w-3xl mx-auto">
                            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                                <div className="flex items-start gap-6">
                                    <div className="w-14 h-14 flex-shrink-0 bg-blue-50 rounded-2xl flex items-center justify-center border border-blue-100">
                                        <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                                        </svg>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-slate-900 mb-6">Professional Certificates</h3>
                                        <ul className="space-y-6">
                                            {education?.filter(item => item.type === 'certification').map((cert, index) => (
                                                <li key={`cert-${index}`} className="flex flex-col border-b border-slate-50 pb-4 last:border-0 last:pb-0">
                                                    <div className="flex justify-between items-start gap-4">
                                                        <span className="font-bold text-slate-800 leading-snug">{cert.degree}</span>
                                                        {cert.year && (
                                                            <span className="whitespace-nowrap text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
                                                                {cert.year}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <span className="text-sm text-slate-600 mt-1">{cert.school}</span>
                                                    {cert.score && <span className="text-xs text-slate-400 mt-1 font-medium">Score: {cert.score}</span>}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SKILLS SECTION */}
                <section id="skills" className="py-24 bg-slate-50 overflow-hidden">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-black text-black">Skills & Tech Stack</h2>
                            <div className="h-1.5 w-20 bg-blue-600 mt-4 rounded-full mx-auto"></div>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <SkillBox 
                                title="Currently Using" 
                                skills={skills_categories?.using} 
                                borderColor="border-slate-200" 
                                glowColor="bg-blue-500/10" 
                            />
                            <SkillBox 
                                title="Learning" 
                                skills={skills_categories?.learning} 
                                borderColor="border-slate-200" 
                                glowColor="bg-amber-500/10" 
                            />
                            <SkillBox 
                                title="Others" 
                                skills={skills_categories?.others} 
                                borderColor="border-slate-200" 
                                glowColor="bg-emerald-500/10" 
                            />
                        </div>
                    </div>
                </section>
                
                {/* PROJECTS SECTION */}
                <section id="projects" className="py-24 bg-white">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-black text-black">Featured Work</h2>
                            <div className="h-1.5 w-20 bg-blue-600 mx-auto mt-4 rounded-full"></div>
                        </div>
                        
                        {/* Dynamic Grid: Centered if 1 project, grid if many */}
                        <div className={`${
                            projects?.length === 1 
                            ? 'flex justify-center' 
                            : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10'
                        } items-center`}>
                            {projects?.map((project, index) => (
                                <div key={`project-${index}`} className={projects.length === 1 ? 'w-full max-w-xl' : ''}>
                                    <ProjectCard project={project} />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>            
            </main>

            {/* FOOTER */}
            <Footer user={user} socials={socials} />
        </div>
    );
}