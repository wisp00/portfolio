'use client';

import React from 'react';

const sections = [
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
];

export default function Footer({ user, socials }) {
    const email = user.email.replace('mailto:', '');

    const contacts = [
        { label: email, href: email && `mailto:${email}` },
        { label: 'GitHub', href: socials?.github },
        { label: 'LinkedIn', href: socials?.linkedin },
        { label: 'WhatsApp', href: 'https://wa.me/6285271352926' },
        { label: 'Instagram', href: 'https://www.instagram.com/shatttt_/' },
    ].filter((item) => item.href);

    const scrollToSection = (e, id) => {
        e.preventDefault();
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    const headingClass = 'text-m font-bold uppercase text-main mb-4';
    const linkClass = 'hover:text-contrast transition-colors';

    return (
        <footer className="bg-secondary font-poppins text-main py-16">
            <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-[2fr_1fr_1fr] gap-10">

                {/* Brand */}
                <div className="col-span-2 md:col-span-1 flex flex-col gap-5">
                    <h2 className="text-3xl font-bold">{user.name}</h2>
                    <p className="max-w-xs">
                        Have a project in mind? Let's build and design it together.
                    </p>
                    <p className="text-m mt-auto">
                        Email:
                        satria.hidayat43@gmail.com
                    </p>
                    <p className="text-m mt-auto">
                        © {new Date().getFullYear()} {user.name}. All rights reserved.
                    </p>

                </div>

                {/* Section */}
                <nav aria-label="Footer">
                    <h3 className={headingClass}>Section</h3>
                    <ul className="flex flex-col gap-3">
                        {sections.map(({ id, label }) => (
                            <li key={id}>
                                <a href={`#${id}`} onClick={(e) => scrollToSection(e, id)} className={linkClass}>
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Contact */}
                <div>
                    <h3 className={headingClass}>Contact</h3>
                    <ul className="flex flex-col gap-3">
                        {contacts.map(({ label, href }) => (
                            <li key={label}>
                                <a
                                    href={href}
                                    target={href.startsWith('http') ? '_blank' : undefined}
                                    rel="noopener noreferrer"
                                    className={linkClass}
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </footer>
    );
}