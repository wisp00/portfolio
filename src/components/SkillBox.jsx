import React from 'react';
import Image from 'next/image';

export default function SkillBox({ title, skills }) {
    if (!skills) return null;

    return (
        <div className="card-container">
            <div className="comic-card w-full max-w-none h-full" role="region" aria-label={title || 'Skills'}>
                <h3 className="text-xl font-extrabold uppercase tracking-tight text-[#212121] mb-5 pb-3 border-b-2 border-[#212121] flex items-center gap-2.5 font-sans">
                    <span className="w-3 h-3 rounded-full bg-[#ffd900] border-2 border-[#212121] inline-block animate-pulse"></span>
                    {title}
                </h3>

                <div className="flex flex-wrap gap-3 font-sans">
                    {skills.map((skill, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-2.5 bg-main border-2 border-[#212121] px-3.5 py-2 rounded-lg shadow-[2px_2px_0_#212121] hover:bg-[#ffd900] hover:-translate-y-0.5 transition-all duration-150 group"
                        >
                            {skill.icon && (
                                <div className="flex-shrink-0">
                                    <Image
                                        src={skill.icon}
                                        alt={skill.name}
                                        width={24}
                                        height={24}
                                        className="h-5 w-auto object-contain grayscale group-hover:grayscale-0 transition-all duration-200"
                                    />
                                </div>
                            )}
                            <span className="text-[#212121] text-sm font-bold leading-none">
                                {skill.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}