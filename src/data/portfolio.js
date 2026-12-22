export const portfolioData = {
    user: {
        name: 'Satria Hidayat',
        role: 'Fresh Graduate Developer',
        bio: 'Nice to meet you!.',
        about: 'Greetings! I am Satria Hidayat, a Bachelor of Software Engineering graduate from Politeknik Negeri Padang. While my technical foundation is rooted in code, my curiosity is global. Through the IISMA (Indonesia International Student Mobility Award) program at RUBIKA, France, I expanded my horizons by moving beyond algorithms to learn the creative principles of Art and Design.',
        about2: 'I am a web developer with a background in both software engineering and design. I am capable of building applications from the ground up, ensuring that the backend logic is strong and the frontend experience is polished. My goal is to combine technical precision with design principles to create effective and attractive websites.',
        email: 'satria.hidayat43@gmail.com',
    },
    skills_categories: {
        using: [
            { name: 'MySQL', icon: '/logo/mysql.svg' },
            { name: 'Laravel', icon: '/logo/laravel.svg' },
            { name: 'Php', icon: '/logo/php.svg' },
            { name: 'HTML', icon: '/logo/html-5.svg' },
            { name: 'CSS', icon: '/logo/css-3.svg' },
            { name: 'Python', icon: '/logo/python.svg' },
        ],
        learning: [
            { name: 'Javascript', icon: '/logo/javascript.svg' },
            { name: 'Next.js', icon: '/logo/nextjs-icon.svg' },
            { name: 'React', icon: '/logo/react.svg' },
            { name: 'Tailwind', icon: '/logo/tailwindcss-icon.svg' },
            { name: 'Git', icon: '/logo/git-icon.svg' },
            { name: 'PostgreSQL', icon: '/logo/postgresql.svg' },
        ],
        others: [
            { name: 'English/B2', icon: '/logo/united-kingdom.png' },
            { name: 'Figma', icon: '/logo/figma.svg' },
            { name: 'Photoshop', icon: '/logo/adobe-photoshop.svg' },
            { name: 'Illustrator', icon: '/logo/adobe-illustrator.svg' },
        ]
    },
    socials: {
        github: 'https://github.com/wisp00',
        linkedin: 'https://www.linkedin.com/in/satria-hidayat-ba6650221/',
        email: 'satria.hidayat43@gmail.com'
    },
    education: [
        {
            type: 'education',
            year: '2020 - 2025',
            degree: 'D4 - Teknologi Rekayasa Perangkat Lunak',
            school: 'Politeknik Negeri Padang',
            gpa: '3.54/4.00',
            description: 'Specialized in Software Engineering.',
            logo: '/image/PNP.png'
        },
        {
            type: 'education',
            year: '2023 - 2024',
            degree: 'Art & Design Preparation Class',
            school: 'Rubika Valenciennes',
            description: 'Exchange Student program to Rubika Valenciennes, France. Studied Art and Design.',
            logo: '/image/RUBIKA.png'
        },
        {
            type: 'certification',
            year: '2023',
            degree: 'IISMA 2023',
            school: 'KemenDikBudRisTek',
            description: 'IISMA 2023 Awardee',
            logo: '/image/RUBIKA.png'
        },
        {
            type: 'certification',
            year: 2022,
            degree: 'Artificial Intelligence with Machine Learning',
            school: 'Oracle Academy',
        },
        {
            type: 'certification',
            year: 2023,
            degree: 'Cybersecurity Essentials',
            school: 'Cisco Networking Academy',
        },
        {
            type: 'certification',
            year: '2023',
            degree: 'TOEIC',
            school: 'ETS (Educational Testing Service)',
            score: '835/990',
        },
        {
            type: 'certification',
            year: 2026,
            degree: 'TOEPS (TOEIC English Proficiency Test)',
            school: 'NEO Spectra',
            score: '566',
        },
    ],
    projects: [
        {
            title: 'Inventory Demand Analysis & Forecasting System',
            description:
            'Wholesale inventory forecasting app using Linear Regression and ARIMA on 5 years of sales data (~84% accuracy across ~1,440 items).',
            long_description:
            'Built demand analysis and forecasting models for wholesale inventory management using five years of historical sales records with Linear Regression and ARIMA.\n\nImplemented in Python with the Flask framework and MySQL, completing the system with an average accuracy of approximately 84% across around 1,440 item variants.',
            image: '/image/pResult.png',
            gallery: [
                '/image/pLogin.png',
                '/image/pUpload.png',
                '/image/pResult.png',
                '/image/pDatabase.png',
            ],
            year: 2025,
            tech: ['Python', 'Flask', 'MySQL', 'Linear Regression', 'ARIMA'],
            link: 'https://github.com/wisp00/inventoryforecast'
        },

        {
            title: 'CMS Disdik — Government News & Document Portal',
            description:
                'Web-based CMS and public information portal for Dinas Pendidikan Kota Padang Panjang, integrating news and announcement publishing, TinyMCE rich-text editing, multi-image galleries, hero sliders, and a tracked document bank.',
            long_description:
                'Role: Full-Stack Developer & UI/UX Designer\n\n' +
                'Key Deliverables:\n' +
                'Architected, designed, and developed CMS Disdik as an administrative CMS and public-facing information portal tailored for Dinas Pendidikan Kota Padang Panjang.\n\n' +
                '• Editorial & Announcement Workflow: Built post management supporting category and type classification (Berita, Pengumuman), draft/published states, YouTube embeds, and TinyMCE rich-text authoring.\n' +
                '• Multi-Photo Galleries & Hero Sliders: Implemented thumbnail and multi-image gallery support alongside homepage hero sliders and static informational pages.\n' +
                '• Tracked Document Bank (Bank Dokumen): Engineered an official file repository supporting PDF, Office documents, archives, and image assets with file-size display and download counters.',
            image: '/image/disdikt.png',
            gallery: [
                '/image/disdik1.jpeg',
                '/image/disdik2.jpeg',
                '/image/disdik4.jpeg',
                '/image/disdik3.jpeg',
                '/image/disdik5.jpeg',
                '/image/disdik6.jpeg',
                '/image/disdik7.jpeg',
                '/image/disdik8.jpeg',
            ],
            year: 2026,
            tech: ['Laravel', 'PHP', 'Blade', 'MySQL', 'Tailwind CSS' ],
            link: 'https://github.com/wisp00/inventoryforecast'
        },
        
       {
            title: 'Arcadia ERP — Apparel Manufacturing & Retail System',
            description:
                'On-premise ERP and POS platform for apparel convection and wholesale businesses, integrating garment production tracking, BOM automation, inventory, invoicing, and double-entry accounting.',
            long_description:
                'Role: Lead Full-Stack Developer & UI/UX Designer\n' +
                'Tech Stack: Laravel, Filament, Livewire, Alpine.js, Tailwind CSS, MySQL\n\n' +
                'Key Deliverables:\n' +
                'Architected, designed, and developed Arcadia Software from the ground up as an end-to-end,deployable Enterprise Resource Planning (ERP) and Point of Sale (POS) platform for apparel convection workshops and textile wholesalers.\n\n' +
                '• Multi-Stage Garment Production & BOM Engine: Built production tracking across apparel-specific stages (Draft, Cutting, Sewing, Finishing) with real-time good vs. reject quality analytics and automated Bill of Materials (BOM) population for raw materials and piece-rate labor.\n' +
                '• Wholesale & Retail POS + PDF Invoicing: Engineered an order management system supporting size/color apparel variants, automated stock reservation, accounts receivable tracking, and instant print/PDF invoice generation.\n' +
                '• Automated Double-Entry Accounting & RBAC: Developed an integrated general ledger (Jurnal Umum) that automatically records journal entries from sales, purchases, payroll, and operational expenses across bank, cash, and e-wallet accounts, secured with granular role-based access control (RBAC).',
            image: '/image/erp-thumbnail.png',
            gallery: [
                '/image/erp-dashboard.png',
                '/image/erp-production.png',
                '/image/erp-create.png',
                '/image/erp-view.png',
                '/image/erp-sale.png',
                '/image/erp-invoice.png',
            ],
            year: 2026,
            tech: ['Laravel', 'Filament', 'Livewire', 'Alpine.js', 'Tailwind CSS', 'MySQL'],
            link: 'https://github.com/wisp00'
        },
        {
            title: 'Graphic Design',
            description: 'Graphic Design project that I made .',
            long_description: "This project develops a grocery store stock demand prediction system using linear regression and ARIMA...",
            image: '/image/gd-2.jpg',
            gallery: [
                '/image/gd-1.jpg',
                '/image/gd-2.jpg',
                '/image/gd-3.jpg',
            ],
            year: 2026,
            tech: ['Adobe Illustrator', 'Affinity', 'Photoshop', ],
            link: 'https://github.com/wisp00/inventoryforecast'
        },
        {
            title: 'Art & Design',
            description: 'Art and Design Work.',
            long_description: "This project develops a grocery store stock demand prediction system using linear regression and ARIMA...",
            image: '/image/RUBIKA.png',
            gallery: [
                '/image/pLogin.png',
                '/image/pUpload.png',
                '/image/pResult.png',
                '/image/pDatabase.png',
            ],
            year: 2026,
            tech: ['Laravel', 'PHP', 'MySQL', 'Blade', 'HTML' ],
            link: 'https://github.com/wisp00/inventoryforecast'
        },
    ]
};