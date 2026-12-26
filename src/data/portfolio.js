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
            'Wholesale inventory forecasting app using Linear Regression and ARIMA on nearly 5 years of sales data (~84% MAPE-based accuracy across ~1,440 items).',
            long_description:
            'Developed a web-based system for Toko Jaya Abadi that analyzes wholesale sales history and predicts the quantity of each item expected to sell per month, to support stock planning. The system takes transaction history exported as XLS files, covering November 2019 to August 2024, then cleans and prepares the data before training forecasting models on it.\n\nApplied Linear Regression and ARIMA to analyze sales trends and forecast demand, using Mean Absolute Percentage Error (MAPE) to evaluate each item. Built the application with Python (Flask) and MySQL, integrating data import, cleaning, model training and forecasting into one workflow. The system covers around 1,440 item variants, with an average forecasting accuracy of approximately 84%.',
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
            title: 'Graphic Designs',
            description: 'A curated collection of graphic design, branding, and print collateral projects created for commercial clients.',
            long_description: 
                'A collection of commercial graphic design and branding projects covering print media, visual identity, and marketing collateral\n\n' +
                '1. Promotional Banner Design (Federal Oil Jambi):\n' + 
                'Designed a set of large-format promotional banners for a marketing campaign, consisting of one main campaign banner and one dedicated event banner\n' + 
                '2. Business Card Design (Miftah Group):\n' + 
                'Designed a professional business card for a wholesale clothing store in Makassar, styled with a cohesive color palette aligned directly with the companys existing logo.',
            image: '/image/gd-2.jpg',
            gallery: [
                '/image/gd-1.jpg',
                '/image/gd-2.jpg',
                '/image/gd-3.jpg',
                '/image/bcc.jpg',
                '/image/bcs.jpg',

            ],
            year: 2026,
            tech: ['Adobe Illustrator', 'Affinity', 'Photoshop', 'Figma'],
        },
        {
            title: 'Art & Design',
            description:
                'Memorable art and design workshops I joined during my IISMA exchange program at RUBIKA, Valenciennes.',
            long_description:
                'While these workshops are not part of a formal art and design portfolio, I included them because they were two of the most memorable and fun experiences from my exchange program at RUBIKA in Valenciennes, France.\n\n' +
                '• Workshop Volume\n' +
                'The first was Workshop Volume, where we were split into groups and challenged to turn a real painting into a 3D mockup using recycled materials like cardboard and scrap fabric. My group picked Jean-Honoré Fragonard\'s "L\'Élève intéressante" (The Interesting Student). While my four teammates focused on sculpting the figures, I built the diorama box and its base, crafted and painted several props, and color-matched the backdrop to the original painting.\n\n' +
                '• Workshop Universe\n' +
                'The second was Workshop Universe, where each group took a novel from a shared pool and illustrated selected chapters from it. Our group worked on "Les Temps ultramodernes" by Laurent Genefort, a story where the 1895 discovery of an anti-gravity metal called cavorite pushes humanity into a retro-futuristic 1920s full of flying cities, Mars colonies, and a dimension tethered by the Eiffel Tower. Before drawing anything, we studied the novel, put together moodboards, aligned our art styles, and locked in a color palette for the whole project. My task was to work on the props, the 1920s-style illustration of Marcel\'s house, and vehicles, which you can see on pages 10, 11, and 15.',
            image: '/image/universe2.jpg',
            gallery: [
                '/image/universe2.jpg',
            ],
            pdf: [
                '/doc/volume.pdf',
                '/doc/workshop1.pdf',
            ],
            year: 2026,
            // tech: ['Laravel', 'PHP', 'MySQL', 'Blade', 'HTML' ],
            link: 'https://github.com/wisp00/inventoryforecast'
        },
    ]
};