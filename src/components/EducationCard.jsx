import React from 'react';
import Image from 'next/image'; // Import the Next.js Image component

export default function EducationCard({ year, degree, school, gpa, score, description, logo }) {
    return (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
                <div className="w-14 h-14 flex-shrink-0 bg-slate-50 rounded-lg overflow-hidden border border-slate-100 relative">
                    {/* Next.js Image component handles the logo */}
                    {logo ? (
                        <Image 
                            src={logo} 
                            alt={school || "Logo"} 
                            fill // Makes image fill the container
                            className="object-contain p-2" 
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">
                            N/A
                        </div>
                    )}
                </div>
                <div className="flex-1">
                    {year && <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">{year}</span>}
                    {degree && <h3 className="text-xl font-bold text-slate-900 mt-1">{degree}</h3>}
                    {school && <p className="text-slate-700 font-medium">{school}</p>}
                    {gpa && <p className="text-slate-700 text-sm italic">GPA: {gpa}</p>}
                    {score && <p className="text-slate-700 ">Score: {score}</p>}
                    <p className="text-slate-600 mt-3 leading-relaxed text-sm">{description}</p>
                </div>
            </div>
        </div>
    );
}