import React from 'react';
import Image from 'next/image';

export default function EducationCard({ year, degree, school, gpa, score, description, logo }) {
    return (
        <div className="card-container">
            <div className="comic-card" role="article" aria-label={degree || school || 'Education'}>
                <div className="flex items-start gap-4">
                    <div className="w-14 h-14 flex-shrink-0 bg-white rounded-lg overflow-hidden border-2 border-[#212121] relative">
                        {logo ? (
                            <Image
                                src={logo}
                                alt={school || 'Logo'}
                                fill
                                className="object-contain p-2"
                                sizes="56px"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center font-poppins text-xs text-[#212121]/60">
                                N/A
                            </div>
                        )}
                    </div>

                    <div className="flex-1 min-w-0 font-poppins">
                        {year && (
                            <span className="inline-block text-s font-bold text-black bg-contrast border border-[#212121] px-2 py-0.5 uppercase tracking-wider">
                                {year}
                            </span>
                        )}
                        {degree && (
                            <h3 className="text-2xl font-bold text-black tracking-tighter mt-1.5 leading-snug">
                                {degree}
                            </h3>
                        )}
                        {school && (
                            <p className="text-black font-semibold text-xl mt-0.5">
                                {school}
                            </p>
                        )}
                        {gpa && (
                            <p className="text-black text-l font-semibold italic mt-1">
                                GPA: {gpa}
                            </p>
                        )}
                        {score && (
                            <p className="text-black text-m font-medium italic mt-1">
                                Score: {score}
                            </p>
                        )}
                        {description && (
                            <p className="text-black mt-3 leading-relaxed text-l text-justify-center hyphens-auto">
                                {description}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}