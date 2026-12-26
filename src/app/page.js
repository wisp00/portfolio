'use client'; 

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '@/data/portfolio';
import { Header } from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import EducationCard from '@/components/EducationCard';
import SkillBox from '@/components/SkillBox';
import ProjectCard from '@/components/ProjectCard';
import Mainhero from '@/components/Mainhero';
import FooterReveal from '@/components/FooterReveal';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
    const { user, skills_categories, socials, education, projects } = portfolioData;

    const pageRef = useRef(null);
    const introSectionRef = useRef(null);
    const wordmarkRef = useRef(null);
    const heroSectionRef = useRef(null);

    useEffect(() => {
    const ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        mm.add('(prefers-reduced-motion: no-preference)', () => {
            if (!introSectionRef.current || !wordmarkRef.current) return;

            gsap.to(wordmarkRef.current, {
                scale: 48,
                force3d: false,
                ease: 'power2.in',
                scrollTrigger: {
                    trigger: introSectionRef.current,
                    start: 'top top',
                    end: '+=550',
                    scrub: 1,
                    pin: true,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                },
            });
        });
    }, pageRef);

    // Recalculate trigger positions after Header mounts
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
        cancelAnimationFrame(raf);
        ctx.revert();
    };
}, []);

    return (
        <div ref={pageRef} className="min-h-screen antialiased bg-secondary text-white">
            {/* <Header user={user} socials={socials} /> */}
            <FooterReveal footer={<Footer user={user} socials={socials} />}>
                <main>
                    <Mainhero
                        ref={introSectionRef}
                        wordmarkRef={wordmarkRef}
                        user={user}
                        title="PORTFOLIO."
                        bgColor="#67ACA8"
                        textColor="#FFEFD2"
                        zoomOrigin="56%, 50%"
                    />
                    <Hero ref={heroSectionRef} user={user} />

                    <section id="about" className="min-h-[70vh] flex items-center justify-center py-24 bg-main"> 
                        <div className="max-w-7xl mx-auto px-6">
                            <div className="text-center mb-16 font-poppins uppercase">
                                <h2 className="text-8xl font-black text-secondary tracking-tighter ">About Me</h2>
                                <div className="mb-8 h-1.5 w-40 bg-contrast mt-4 rounded-full mx-auto"></div>
                                {/* <div className="bg-secondary border-5 border-contrast rounded-2xl p-6 sm:p-10 font-sans"> */}
                                    <div className="text-center-justified max-w-3xl mx-auto space-y-6">
                                    <p className="text-2xl text-extrabold leading-relaxed text-background whitespace-pre-line">
                                        {user?.about}
                                    </p>
                                    <p className="text-2xl text-extrabold leading-relaxed text-background whitespace-pre-line">
                                        {user?.about2}
                                    </p>
                                </div>
                                {/* </div> */}
                            </div>
                        </div>
                    </section>

                    <section id="education" className="py-24 bg-main">
                        <div className="max-w-6xl mx-auto px-4 w-full font-poppins ">
                            <div className="text-center mb-12">
                                <h2 className="text-8xl font-extrabold text-secondary uppercase tracking-tighter">Education</h2>
                                <div className="h-1.5 w-50 bg-contrast mx-auto mt-4 rounded-full"></div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24 ">
                                {education?.filter(item => item.type === 'education').map((edu, index) => (
                                    <EducationCard key={`edu-${index}`} {...edu} />
                                ))}
                            </div>

                        <div className="text-center mb-12">
                                <h2 className="text-8xl font-extrabold uppercase tracking-tight text-secondary">
                                    Certificates
                                </h2>
                                <div className="h-1.5 w-50 bg-contrast mx-auto mt-4 rounded-full"></div>
                                </div>
                                <div className="max-w-9xl mx-auto">
                                <div className="card-container">
                                    <div className="comic-card w-full max-w-none" role="region" aria-label="Certificates">
                                    <div className="font-poppins flex items-start gap-4 sm:gap-10">
                                        <div className="font-poppins flex-1 min-w-0 ">
                                        {/* <h3 className="text-4xl font-bold uppercase text-[#212121] mb-6">
                                            Certificates
                                        </h3> */}
                                        <ul className="space-y-5">
                                            {education
                                            ?.filter((item) => item.type === 'certification')
                                            .map((cert, index) => (
                                                <li
                                                key={`cert-${index}`}
                                                className="flex flex-col border-b-2 border-dashed border-[#212121]/20 pb-4 last:border-b-0 last:pb-0"
                                                >
                                                <div className="flex justify-between items-start gap-4">
                                                    <span className="text-2xl font-bold text-black leading-snug">
                                                    {cert.degree}
                                                    </span>
                                                    {cert.year && (
                                                    <span className="whitespace-nowrap text-m font-medium text-black bg-secondary border border-black px-2 py-0.5">
                                                        {cert.year}
                                                    </span>
                                                    )}
                                                </div>
                                                {cert.school && (
                                                    <span className="text-xl font-medium text-black mt-1">
                                                    {cert.school}
                                                    </span>
                                                )}
                                                {cert.score && (
                                                    <span className="text-m text-black mt-1 font-medium italic">
                                                    Score: {cert.score}
                                                    </span>
                                                )}
                                                </li>
                                            ))}
                                        </ul>
                                        </div>
                                    </div>
                                    </div>
                                </div>
                                </div>
                        </div>
                    </section>

                    <section id="skills" className="py-24 bg-main overflow-hidden">
                        <div className="max-w-7xl mx-auto px-6">
                            <div className="font-poppins uppercase text-center mb-16">
                                <h2 className="text-8xl font-black text-secondary tracking-tighter">Skills & Tech Stack</h2>
                                <div className="h-1.5 w-50 bg-contrast mt-4 rounded-full mx-auto"></div>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-textcolor">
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

                    <section id="projects" className="py-24 bg-main">
                        <div className="max-w-7xl mx-auto px-6">
                            <div className="text-center mb-16 font-poppins uppercase">
                                <h2 className="text-8xl font-black text-secondary tracking-tighter">Featured Work</h2>
                                <div className="h-1.5 w-50 bg-contrast mx-auto mt-4 rounded-full"></div>
                            </div>
                            
                            <div className={`${
                                projects?.length === 1
                                ? 'flex justify-center' 
                                : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12'
                            } items-stretch`}>
                                {projects?.map((project, index) => (
                                    <div key={`project-${index}`} className={projects.length === 5 ? 'w-full max-w-xl' : ''}>
                                        <ProjectCard project={project} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>            
                </main>

            </FooterReveal>
        </div>
    );
}