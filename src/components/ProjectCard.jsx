'use client'; // Required for useState and click handlers

import React, { useState } from 'react';
import Image from 'next/image';

export default function ProjectCard({ project }) {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);

    return (
        <>
            {/* Main Card */}
            <div onClick={() => setIsOpen(true)} className="group cursor-pointer rounded-[2.5rem] bg-white border border-slate-100 overflow-hidden transition-all duration-500 hover:border-blue-500/50 hover:-translate-y-2 shadow-xl">
                <div className="relative h-64 overflow-hidden">
                    <Image 
                        src={project.image} 
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/10 transition-colors" />
                </div>
                <div className="p-8">
                    <h3 className="text-2xl font-bold text-black mb-2">{project.title}</h3>
                    <p className="text-slate-600 line-clamp-2 text-sm">{project.description}</p>
                </div>
            </div>

            {/* Project Details Modal */}
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
                    {/* Backdrop */}
                    <div className="absolute inset-0 bg-slate-200/40 backdrop-blur-md" onClick={() => setIsOpen(false)} />

                    <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-white/10 rounded-[2.5rem] shadow-2xl">
                        <button onClick={() => setIsOpen(false)} className="absolute top-6 right-6 z-10 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <div className="p-8 sm:p-12">
                            <h2 className="text-4xl font-black text-white mb-6">{project.title}</h2>
                            
                            {/* Gallery Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                                {project.gallery?.map((img, i) => (
                                    <div key={i} className="relative h-64 group cursor-zoom-in overflow-hidden rounded-2xl border border-white/5" onClick={() => setSelectedImage(img)}>
                                        <Image 
                                            src={img} 
                                            alt={`${project.title} gallery ${i}`}
                                            fill
                                            className="object-cover transition-transform group-hover:scale-105" 
                                        />
                                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                            <span className="text-white text-xs font-bold bg-black/40 px-3 py-1 rounded-full uppercase tracking-widest">Click to Expand</span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="prose prose-invert max-w-none">
                                <p className="text-slate-300 text-lg leading-relaxed whitespace-pre-line">
                                    {project.long_description || project.description}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Fullscreen Image Zoom */}
            {selectedImage && (
                <div 
                    className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 transition-all p-4 md:p-12 cursor-zoom-out"
                    onClick={() => setSelectedImage(null)}
                >
                    <button className="absolute top-10 right-10 text-white/50 hover:text-white">
                        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    <div className="relative w-full h-full">
                        <Image 
                            src={selectedImage} 
                            alt="Zoomed" 
                            fill
                            className="object-contain animate-in zoom-in-95 duration-300" 
                        />
                    </div>
                </div>
            )}
        </>
    );
}