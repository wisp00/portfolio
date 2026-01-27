// src/data/portfolio.js
export const portfolioData = {
    user: {
        name: 'Satria Hidayat',
        role: 'Fresh Graduate Developer',
        bio: 'Freshly graduated and fueled by a passion for growth.',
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
            { name: 'Next.js', icon: '/logo/nextjs-icon.svg' },
            { name: 'React', icon: '/logo/react.svg' },
            { name: 'Tailwind', icon: '/logo/tailwindcss-icon.svg' },
            { name: 'Git', icon: '/logo/git-icon.svg' },
            { name: 'PostgreSQL', icon: '/logo/postgresql.svg' },
            { name: 'Javascript', icon: '/logo/javascript.svg' },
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
            year: '2023',
            degree: 'TOEIC',
            school: 'ETS (Educational Testing Service)',
            score: '835/990',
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
    ],
    projects: [
        {
            title: 'Inventory Forecast',
            description: 'Inventory Forecast using Linear Regression and ARIMA.',
            long_description: "This project develops a grocery store stock demand prediction system using linear regression and ARIMA...",
            image: '/image/pResult.png',
            gallery: [
                '/image/pLogin.png',
                '/image/pUpload.png',
                '/image/pResult.png',
                '/image/pDatabase.png',
            ],
            tech: ['Python', 'Flask', 'MySQL', 'Bootstrap'],
            link: 'https://github.com/wisp00/inventoryforecast'
        },
    ]
};