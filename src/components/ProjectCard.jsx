'use client';

    import React, { useEffect, useState } from 'react';
    import { createPortal } from 'react-dom';
    import Image from 'next/image';

    export default function ProjectCard({ project }) {
        const [isOpen, setIsOpen] = useState(false);
        const [selectedImage, setSelectedImage] = useState(null);
        const galleryCount = project?.gallery?.length ?? 0;
        const stats = project?.stats || [
            { value: galleryCount, label: 'images' },
            { value: project?.stack?.length || '05', label: 'Tools' },
            { value: project?.year},
        ];

        // Accepts pdf: '/a.pdf' or pdf: ['/a.pdf', '/b.pdf']
        const pdfs = [project?.pdf].flat().filter(Boolean);

        // Lock page scroll while the card is expanded
        useEffect(() => {
            if (!isOpen) return;

            const html = document.documentElement;
            const previousOverflow = html.style.overflow;
            const previousPadding = html.style.paddingRight;
            const scrollbarWidth = window.innerWidth - html.clientWidth;

            html.style.overflow = 'hidden';
            html.style.paddingRight = `${scrollbarWidth}px`; // avoids a sideways jump

            return () => {
                html.style.overflow = previousOverflow;
                html.style.paddingRight = previousPadding;
            };
        }, [isOpen]);

        return (
            <>
                <div className="card-container">
                    <article
                        onClick={() => setIsOpen(true)}
                        className="comic-card w-full max-w-none h-full cursor-pointer justify-between font-sans"
                    >
                        <div className="card-image-container relative !h-52 w-full mb-4">
                            {project?.image && (
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition-transform duration-500"
                                    sizes="(max-width: 768px) 100vw, 400px"
                                />
                            )}
                            {/* <span className="absolute top-3 right-3 font-mono text-[11px] font-bold uppercase tracking-wider text-[#fefae8] bg-[#d92b2b] px-2 py-0.5 border-2 border-[#212121]">
                                ● {project?.status || 'Project'}
                            </span> */}
                        </div>

                        <div className="flex-1 flex flex-col justify-between">
                            <div>
                                <div className="inline-block font-mono text-xs font-bold uppercase tracking-widest text-[#212121] bg-contrast border border-[#212121] px-2 py-0.5 mb-2">
                                    {project?.handle || project?.category || 'Project'}
                                </div>

                                <h3 className="font-extrabold uppercase tracking-tighter leading-[0.95] text-2xl sm:text-3xl text-[#212121] mb-3">
                                    {project?.title}
                                </h3>

                                <p className="mt-2 text-justify hyphens-auto text-m leading-relaxed text-[#212121]/85 font-medium">
                                    {project?.description}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsOpen(true);
                                }}
                                className="action-button mt-6 w-full py-2.5 px-4 font-poppins bg-#ffd900 font-extrabold uppercase tracking-wider text-xs text-[#212121] hover:text-[#fefae8]"
                            >
                                + More
                            </button>
                            {/* {project?.link && (
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    aria-label={`Open ${project.title} link`}
                                    className="action-button py-2.5 px-3.5 font-mono font-bold uppercase tracking-wider text-xs text-[#212121] hover:text-[#fefae8] inline-flex items-center gap-1.5"
                                >
                                    <span>Link</span>
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5h5v5M10 14L19 5M19 13v6H5V5h6" />
                                    </svg>
                                </a>
                                )} */}
                        </div>
                    </article>
                </div>

                {isOpen && createPortal(
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
                        <div
                            className="absolute inset-0 bg-[#050505]/80 backdrop-blur-md"
                            onClick={() => setIsOpen(false)}
                        />

                        <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto overscroll-contain bg-[#fefae8] border-[3px] border-[#212121] rounded-lg text-[#212121] shadow-[10px_10px_0_#212121] font-poppins">
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                aria-label="Close modal"
                                className="action-button absolute top-6 right-6 z-10 text-[#212121] hover:text-[#fefae8]"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>

                            <div className="p-8 sm:p-12">
                                <div className="inline-block font-mono text-xs font-bold uppercase tracking-widest text-[#212121] bg-[#F5A89A] border-2 border-[#212121] px-2.5 py-1 mb-3">
                                    {project?.category || 'PROJECT DETAILS'}
                                </div>
                                <h2 className="font-extrabold uppercase tracking-tighter text-3xl sm:text-4xl text-[#212121] mb-6">
                                    {project?.title}
                                </h2>

                                {project?.gallery?.length > 0 && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                                        {project.gallery.map((img, i) => (
                                            <div
                                                key={i}
                                                className="relative h-64 group cursor-zoom-in overflow-hidden rounded-md border-2 border-[#212121] shadow-[4px_4px_0_#212121] bg-[#2b80d9]"
                                                onClick={() => setSelectedImage(img)}
                                            >
                                                <Image
                                                    src={img}
                                                    alt={`${project.title} gallery ${i + 1}`}
                                                    fill
                                                    className="object-cover transition-transform group-hover:scale-105"
                                                    sizes="(max-width: 768px) 100vw, 420px"
                                                />
                                                <div className="absolute inset-0 bg-[#212121]/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                    <span className="text-[#212121] text-xs font-extrabold bg-[#F5A89A] px-3 py-1 uppercase tracking-widest border-2 border-[#212121] shadow-[2px_2px_0_#212121]">
                                                        Click to Expand
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                {pdfs.map((pdf, i) => (
                                    <div key={pdf} className="mb-6">
                                        <iframe
                                            src={pdf}
                                            title={`${project.title} PDF ${i + 1}`}
                                            className="hidden md:block w-full h-[70vh] bg-white border-2 border-[#212121] rounded-md shadow-[4px_4px_0_#212121]"
                                        />
                                        <a
                                            href={pdf}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-block mt-3 text-xs font-extrabold uppercase tracking-widest bg-[#F5A89A] text-[#212121] border-2 border-[#212121] px-3 py-2 shadow-[2px_2px_0_#212121]"
                                        >
                                            Open PDF {pdfs.length > 1 ? i + 1 : ''} in new tab
                                        </a>
                                    </div>
                                ))}
                                <div className="bg-white border-2 border-[#212121] rounded-md p-6 shadow-[4px_4px_0_#212121]">
                                    <p className="text-justify hyphens-auto text-[#212121] text-base sm:text-lg leading-relaxed whitespace-pre-line font-medium">
                                        {project?.long_description || project?.description}
                                    </p>
                                </div>
                                {project?.tech?.length > 0 && (
                                <div className="flex flex-wrap gap-2 mt-6">
                                    {project.tech.map((item, idx) => (
                                        <span
                                            key={idx}
                                            className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wide text-[#212121] bg-white border-2 border-[#212121] px-2.5 py-1 shadow-[2px_2px_0_#212121]"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                                )}
                            </div>
                        </div>
                    </div>,
                    document.body
                )}
                {selectedImage && createPortal(
                    <div
                        className="fixed inset-0 z-[200] flex items-center justify-center bg-[#050505]/95 transition-all p-4 md:p-12 cursor-zoom-out"
                        onClick={() => setSelectedImage(null)}
                    >
                        <button
                            type="button"
                            aria-label="Close image preview"
                            className="action-button fixed top-8 right-8 z-10 text-[#212121] hover:text-[#fefae8]"
                        >
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <div className="relative w-full h-full">
                            <Image
                                src={selectedImage}
                                alt="Zoomed preview"
                                fill
                                className="object-contain"
                                sizes="100vw"
                            />
                        </div>
                    </div>,
                    document.body
                )}
            </>
        );
    }