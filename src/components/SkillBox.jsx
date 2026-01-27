import React from 'react';
import Image from 'next/image'; // Import Next.js Image

export default function SkillBox({ title, skills, borderColor, glowColor }) {
    if (!skills) return null;

    return (
        <div className={`relative p-8 rounded-3xl bg-white/5 backdrop-blur-xl border ${borderColor} flex flex-col h-full transition-all duration-300 hover:bg-white/10`}>
            
            {/* Glow effect */}
            <div className={`absolute inset-0 ${glowColor} blur-3xl rounded-3xl -z-10 opacity-50`} />
            
            <h3 className="text-xl font-bold text-black mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                {title}
            </h3>

            <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                    <div 
                        key={index} 
                        className="flex items-center gap-3 bg-slate-100 border border-slate-950 px-4 py-2.5 rounded-xl hover:border-blue-500/50 hover:bg-slate-800 transition-all group"
                    >
                        {/* Using Next.js Image for icons */}
                        <div className="flex-shrink-0">
                            <Image 
                                src={skill.icon} 
                                alt={skill.name} 
                                width={28} // Fixed width for icons
                                height={28} // Fixed height for icons
                                className="h-6 w-auto object-contain grayscale group-hover:grayscale-0 transition-all duration-300" 
                            />
                        </div>
                        <span className="text-slate-950 text-sm font-medium group-hover:text-white transition-colors">
                            {skill.name}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}