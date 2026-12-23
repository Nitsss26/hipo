(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/app/page.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>HomePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$App$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/App.tsx [app-client] (ecmascript)");
'use client';
;
;
function HomePage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$App$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
        fileName: "[project]/src/app/page.tsx",
        lineNumber: 6,
        columnNumber: 10
    }, this);
}
_c = HomePage;
var _c;
__turbopack_context__.k.register(_c, "HomePage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/data/seedData.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CURRENT_STUDENT_PROFILE",
    ()=>CURRENT_STUDENT_PROFILE,
    "INITIAL_APPLICATIONS",
    ()=>INITIAL_APPLICATIONS,
    "INITIAL_AUDIT_LOGS",
    ()=>INITIAL_AUDIT_LOGS,
    "INITIAL_BATCHES",
    ()=>INITIAL_BATCHES,
    "INITIAL_DRIVES",
    ()=>INITIAL_DRIVES,
    "INITIAL_NOTIFICATIONS",
    ()=>INITIAL_NOTIFICATIONS,
    "INITIAL_SCREENING_TESTS",
    ()=>INITIAL_SCREENING_TESTS,
    "INITIAL_STUDENT_ROSTER",
    ()=>INITIAL_STUDENT_ROSTER,
    "INITIAL_TPO_PROFILE",
    ()=>INITIAL_TPO_PROFILE,
    "INITIAL_UNMASK_REQUESTS",
    ()=>INITIAL_UNMASK_REQUESTS,
    "PARTNER_COLLEGES",
    ()=>PARTNER_COLLEGES,
    "SEEDED_USER_ACCOUNTS",
    ()=>SEEDED_USER_ACCOUNTS
]);
const SEEDED_USER_ACCOUNTS = [
    {
        id: 'usr-admin',
        name: 'Vikramaditya Rao',
        email: 'admin@gog.edu',
        password: 'password123',
        role: 'admin',
        subRole: 'Placement Head',
        status: 'Active'
    },
    {
        id: 'usr-manager',
        name: 'Sneha Iyer',
        email: 'manager@gog.edu',
        password: 'password123',
        role: 'manager',
        subRole: 'OM',
        status: 'Active',
        assignedColleges: [
            'RVITM-BLR',
            'BMSCE-BLR'
        ]
    },
    {
        id: 'usr-manager-2',
        name: 'Arjun Nair',
        email: 'arjun.ad@gog.edu',
        password: 'password123',
        role: 'manager',
        subRole: 'AD',
        status: 'Active',
        assignedColleges: [
            'MSRIT-BLR',
            'PESU-BLR'
        ]
    },
    {
        id: 'usr-tpo-1',
        name: 'Dr. Arvind Kulkarni',
        email: 'tpo@rvitm.edu.in',
        password: 'password123',
        role: 'tpo',
        status: 'Active',
        collegeCode: 'RVITM-BLR'
    },
    {
        id: 'usr-tpo-2',
        name: 'Prof. Nandini Deshpande',
        email: 'placements@bmsce.ac.in',
        password: 'password123',
        role: 'tpo',
        status: 'Active',
        collegeCode: 'BMSCE-BLR'
    },
    {
        id: 'usr-student',
        name: 'Ananya Deshmukh',
        email: 'ananya.deshmukh@rvitm.edu.in',
        password: 'password123',
        role: 'student',
        status: 'Active',
        collegeCode: 'RVITM-BLR'
    },
    {
        id: 'usr-company',
        name: 'Siddharth Nair',
        email: 'siddharth.nair@razorpay.com',
        password: 'password123',
        role: 'company',
        status: 'Active',
        companyId: 'drv-401'
    }
];
const INITIAL_BATCHES = [
    {
        id: 'batch-1',
        driveId: 'drv-401',
        batchName: 'Batch 1 · Bengaluru Tier-1 (Dec)',
        targetColleges: [
            'RVITM-BLR',
            'BMSCE-BLR'
        ],
        driveDate: '2026-12-27',
        maxSeats: 120,
        status: 'Ongoing'
    },
    {
        id: 'batch-2',
        driveId: 'drv-401',
        batchName: 'Batch 2 · Bengaluru Pool (Jan)',
        targetColleges: [
            'MSRIT-BLR',
            'PESU-BLR'
        ],
        driveDate: '2027-01-08',
        maxSeats: 150,
        status: 'Scheduled'
    },
    {
        id: 'batch-3',
        driveId: 'drv-402',
        batchName: 'Zoho Campus Drive · Cohort A',
        targetColleges: [
            'RVITM-BLR',
            'BMSCE-BLR',
            'MSRIT-BLR'
        ],
        driveDate: '2026-12-24',
        maxSeats: 200,
        status: 'Ongoing'
    }
];
const INITIAL_STUDENT_ROSTER = [
    {
        id: 'ros-1',
        collegeCode: 'RVITM-BLR',
        collegeName: 'RV Institute of Technology & Management',
        rollNo: '1RV22CS042',
        name: 'Ananya Deshmukh',
        branch: 'CSE',
        semester: 7,
        cgpa: 8.74,
        backlogs: 0,
        graduationYear: 2026,
        email: 'ananya.deshmukh@rvitm.edu.in',
        phone: '+91 97412 88310',
        skills: [
            'TypeScript',
            'React',
            'Node.js',
            'PostgreSQL',
            'DSA'
        ]
    },
    {
        id: 'ros-2',
        collegeCode: 'RVITM-BLR',
        collegeName: 'RV Institute of Technology & Management',
        rollNo: '1RV22CS078',
        name: 'Karthikeya Verma',
        branch: 'CSE',
        semester: 7,
        cgpa: 9.12,
        backlogs: 0,
        graduationYear: 2026,
        email: 'karthik.verma@rvitm.edu.in',
        phone: '+91 98451 99201',
        skills: [
            'Go',
            'Docker',
            'PostgreSQL',
            'DSA'
        ]
    },
    {
        id: 'ros-3',
        collegeCode: 'RVITM-BLR',
        collegeName: 'RV Institute of Technology & Management',
        rollNo: '1RV22IS031',
        name: 'Rishabh Malhotra',
        branch: 'ISE',
        semester: 7,
        cgpa: 8.15,
        backlogs: 0,
        graduationYear: 2026,
        email: 'rishabh.m@rvitm.edu.in',
        phone: '+91 99162 44120',
        skills: [
            'Java',
            'Spring Boot',
            'MySQL'
        ]
    },
    {
        id: 'ros-4',
        collegeCode: 'RVITM-BLR',
        collegeName: 'RV Institute of Technology & Management',
        rollNo: '1RV22EC014',
        name: 'Meghna Nair',
        branch: 'ECE',
        semester: 7,
        cgpa: 8.42,
        backlogs: 0,
        graduationYear: 2026,
        email: 'meghna.nair@rvitm.edu.in',
        phone: '+91 98860 32145',
        skills: [
            'C++',
            'Java',
            'SQL',
            'Embedded C'
        ]
    },
    {
        id: 'ros-5',
        collegeCode: 'BMSCE-BLR',
        collegeName: 'BMS College of Engineering',
        rollNo: '1BM22CS054',
        name: 'Shreya Hegde',
        branch: 'CSE',
        semester: 7,
        cgpa: 9.05,
        backlogs: 0,
        graduationYear: 2026,
        email: 'shreya.h@bmsce.ac.in',
        phone: '+91 98455 11209',
        skills: [
            'Go',
            'PostgreSQL',
            'DSA',
            'System Design'
        ]
    }
];
const INITIAL_UNMASK_REQUESTS = [
    {
        id: 'unmask-1',
        driveId: 'drv-403',
        driveCode: 'GOG-DRV-403',
        requestedBy: 'Sneha Iyer (OM)',
        reason: 'TPOs at RVITM & BMSCE requested company identity confirmation for Jan 3rd slot scheduling.',
        status: 'Pending',
        createdAt: '2026-12-15T10:20:00Z'
    }
];
const INITIAL_NOTIFICATIONS = [
    {
        id: 'notif-1',
        targetRole: 'admin',
        title: 'Unmask Request Pending',
        message: 'Sneha Iyer (OM) requested Level 1 TPO reveal for GOG-DRV-403.',
        read: false,
        createdAt: '2026-12-15T10:20:00Z'
    },
    {
        id: 'notif-2',
        targetRole: 'tpo',
        title: 'New Masked Drive Published',
        message: 'Enterprise FinTech Partner #GOG-401 (18.5 LPA) is open for registrations.',
        read: false,
        createdAt: '2026-12-14T09:00:00Z'
    },
    {
        id: 'notif-3',
        targetRole: 'student',
        title: 'Screening Passed · Zoho Corp',
        message: 'You scored 100% on GOG-DRV-402 screening test and advanced to Technical Panel.',
        read: false,
        createdAt: '2026-12-13T16:45:00Z'
    }
];
const INITIAL_TPO_PROFILE = {
    tpoName: 'Dr. Arvind Kulkarni',
    designation: 'Dean — Training & Placement',
    collegeName: 'RV Institute of Technology & Management',
    collegeCode: 'RVITM-BLR',
    collegeLogoColor: '#2563EB',
    email: 'tpo@rvitm.edu.in',
    phone: '+91 98450 22190',
    city: 'Bengaluru'
};
const PARTNER_COLLEGES = [
    INITIAL_TPO_PROFILE,
    {
        tpoName: 'Prof. Nandini Deshpande',
        designation: 'Head — Career & Placements',
        collegeName: 'BMS College of Engineering',
        collegeCode: 'BMSCE-BLR',
        collegeLogoColor: '#7C3AED',
        email: 'placements@bmsce.ac.in',
        phone: '+91 98452 77310',
        city: 'Bengaluru'
    },
    {
        tpoName: 'Dr. Rajeshwar Rao',
        designation: 'Director — Corporate Relations',
        collegeName: 'MS Ramaiah Institute of Technology',
        collegeCode: 'MSRIT-BLR',
        collegeLogoColor: '#D97706',
        email: 'tpo@msrit.edu',
        phone: '+91 99001 55420',
        city: 'Bengaluru'
    },
    {
        tpoName: 'Ms. Kavya Srinivasan',
        designation: 'Placement Officer',
        collegeName: 'PES University',
        collegeCode: 'PESU-BLR',
        collegeLogoColor: '#0284C7',
        email: 'careers@pes.edu',
        phone: '+91 97410 33890',
        city: 'Bengaluru'
    }
];
const CURRENT_STUDENT_PROFILE = {
    id: 'STU-2026-084',
    name: 'Ananya Deshmukh',
    rollNo: '1RV22CS042',
    collegeName: 'RV Institute of Technology & Management',
    branch: 'CSE',
    semester: 7,
    cgpa: 8.74,
    backlogs: 0,
    graduationYear: 2026,
    email: 'ananya.deshmukh@rvitm.edu.in',
    phone: '+91 97412 88310',
    resumeUrl: 'https://resume.gog.edu/ananya-deshmukh-2026.pdf',
    profileCompleteness: 94,
    skills: [
        'TypeScript',
        'React',
        'Node.js',
        'PostgreSQL',
        'DSA'
    ]
};
const INITIAL_DRIVES = [
    {
        id: 'drv-401',
        maskedAlias: 'Enterprise FinTech Partner #GOG-401',
        maskLevel: 0,
        isDisplayedToTpo: false,
        revealOnStudentRegistration: true,
        createdAt: '2026-12-08T09:30:00Z',
        screeningTestId: 'test-401',
        company: {
            legalName: 'Razorpay Software Private Limited',
            brandName: 'Razorpay',
            sector: 'FinTech & Payments Infrastructure',
            website: 'https://razorpay.com',
            companySize: '2,500–5,000 employees',
            hqCity: 'Bengaluru',
            about: 'Full-stack payments and banking platform powering millions of Indian businesses with high-throughput APIs and real-time settlement systems.'
        },
        verification: {
            cin: 'U72900KA2014PTC077870',
            gst: '29AAFCR4512Q1Z5',
            employeeCount: '3,140 (LinkedIn) · 2,980 (EPFO)',
            employeeSource: 'LinkedIn',
            hrEmail: 'campus.hiring@razorpay.com',
            yearsOfEstablishment: 12,
            realOfficeLocation: 'SJR Cyber, 1st Floor, Hosur Rd, Adugodi, Bengaluru 560030',
            checks: {
                cinVerified: true,
                gstVerified: true,
                employeeCountVerified: true,
                hrDomainVerified: true,
                establishmentVerified: true,
                officeLocationVerified: true
            },
            score: 100,
            badge: 'gold',
            lastAuditedBy: 'Vikramaditya Rao (Placement Head)',
            auditNotes: 'MCA CIN & GSTIN active. Official domain DKIM verified. Physical office verified.'
        },
        poc: {
            name: 'Siddharth Nair',
            designation: 'Lead — University Relations',
            phone: '+91 98801 44512',
            email: 'siddharth.nair@razorpay.com',
            whatsapp: '+91 98801 44512',
            linkedin: 'linkedin.com/in/siddharth-nair-hr',
            escalationName: 'Meera Krishnan (VP Talent)',
            escalationPhone: '+91 98801 00192'
        },
        opening: {
            driveCode: 'GOG-DRV-401',
            roleTitle: 'Software Development Engineer — I',
            department: 'Core Payments Engineering',
            ctcTotalLpa: 18.5,
            ctcBaseLpa: 14.0,
            stipendMonthly: 65000,
            jobType: 'Intern + PPO',
            workMode: 'Hybrid',
            locations: [
                'Bengaluru'
            ],
            openPositions: 14,
            minCgpa: 7.5,
            allowedBranches: [
                'CSE',
                'ISE',
                'ECE'
            ],
            maxBacklogs: 0,
            graduationYear: 2026,
            requiredSkills: [
                'DSA',
                'Java / Go / Node.js',
                'SQL',
                'REST APIs'
            ],
            rounds: [
                'GOG Screening Test',
                'DSA & System Design',
                'Engineering Manager Round'
            ],
            registrationDeadline: '2026-12-22',
            driveDate: '2026-12-27',
            status: 'Active'
        }
    },
    {
        id: 'drv-402',
        maskedAlias: 'Enterprise SaaS Suite #GOG-402',
        maskLevel: 2,
        isDisplayedToTpo: true,
        revealOnStudentRegistration: true,
        createdAt: '2026-12-06T11:15:00Z',
        screeningTestId: 'test-402',
        company: {
            legalName: 'Zoho Corporation Private Limited',
            brandName: 'Zoho Corp',
            sector: 'B2B Cloud SaaS',
            website: 'https://zoho.com',
            companySize: '10,000+ employees',
            hqCity: 'Chennai',
            about: 'Global enterprise software suite building 55+ cloud applications across CRM, finance, workplace collaboration, and developer platforms.'
        },
        verification: {
            cin: 'U72900TN2010PTC075921',
            gst: '33AAACZ3411M1Z8',
            employeeCount: '15,200 (LinkedIn)',
            employeeSource: 'LinkedIn',
            hrEmail: 'university.talent@zohocorp.com',
            yearsOfEstablishment: 30,
            realOfficeLocation: 'Estancia IT Park, Plot 140 & 151, GST Road, Vallancherry, Chennai 603202',
            checks: {
                cinVerified: true,
                gstVerified: true,
                employeeCountVerified: true,
                hrDomainVerified: true,
                establishmentVerified: true,
                officeLocationVerified: true
            },
            score: 100,
            badge: 'gold',
            lastAuditedBy: 'Rohan Mehta (Founder)',
            auditNotes: 'Tier-1 verified partner. Admin enabled TPO visibility for campus schedule alignment.'
        },
        poc: {
            name: 'Kavitha Subramanian',
            designation: 'Senior Campus Recruitment Partner',
            phone: '+91 94440 77812',
            email: 'kavitha.s@zohocorp.com',
            whatsapp: '+91 94440 77812',
            linkedin: 'linkedin.com/in/kavitha-subramanian-zoho'
        },
        opening: {
            driveCode: 'GOG-DRV-402',
            roleTitle: 'Member Technical Staff (MTS)',
            department: 'Zoho Creator & Cloud Platform',
            ctcTotalLpa: 12.0,
            ctcBaseLpa: 10.5,
            jobType: 'Full-Time',
            workMode: 'On-site',
            locations: [
                'Chennai',
                'Tenkasi'
            ],
            openPositions: 25,
            minCgpa: 7.0,
            allowedBranches: [
                'CSE',
                'ISE',
                'ECE',
                'EEE'
            ],
            maxBacklogs: 0,
            graduationYear: 2026,
            requiredSkills: [
                'C / C++ / Java',
                'Problem Solving',
                'DBMS',
                'OS'
            ],
            rounds: [
                'GOG Screening Test',
                'C/Java Programming Round',
                'Technical Panel',
                'HR'
            ],
            registrationDeadline: '2026-12-20',
            driveDate: '2026-12-24',
            status: 'Active'
        }
    },
    {
        id: 'drv-403',
        maskedAlias: 'Consumer Lending Tech #GOG-403',
        maskLevel: 0,
        isDisplayedToTpo: false,
        revealOnStudentRegistration: true,
        createdAt: '2026-12-10T14:00:00Z',
        company: {
            legalName: 'Finnovation Tech Solutions Pvt. Ltd.',
            brandName: 'KreditBee',
            sector: 'Digital Lending & Credit',
            website: 'https://kreditbee.in',
            companySize: '1,000–2,000 employees',
            hqCity: 'Bengaluru',
            about: 'Consumer credit and personal finance platform serving young professionals with instant digital underwriting.'
        },
        verification: {
            cin: 'U74999KA2016PTC093104',
            gst: '29AACCF8291E1ZV',
            employeeCount: '1,420 (LinkedIn)',
            employeeSource: 'LinkedIn',
            hrEmail: 'careers@kreditbee.in',
            yearsOfEstablishment: 10,
            realOfficeLocation: '16/3, Adarsh Crystal, Cambridge Layout, Jogupalya, Bengaluru 560008',
            checks: {
                cinVerified: true,
                gstVerified: true,
                employeeCountVerified: true,
                hrDomainVerified: true,
                establishmentVerified: false,
                officeLocationVerified: false
            },
            score: 75,
            badge: 'silver',
            lastAuditedBy: 'Vikramaditya Rao (Placement Head)',
            auditNotes: 'CIN, GST, LinkedIn headcount & domain email verified. Physical office geo-verification pending.'
        },
        poc: {
            name: 'Raghavendra Joshi',
            designation: 'Talent Acquisition Lead',
            phone: '+91 99002 61234',
            email: 'raghav.joshi@kreditbee.in'
        },
        opening: {
            driveCode: 'GOG-DRV-403',
            roleTitle: 'Backend Software Engineer',
            department: 'Risk & Underwriting Engine',
            ctcTotalLpa: 14.2,
            ctcBaseLpa: 12.0,
            jobType: 'Full-Time',
            workMode: 'On-site',
            locations: [
                'Bengaluru'
            ],
            openPositions: 8,
            minCgpa: 7.5,
            allowedBranches: [
                'CSE',
                'ISE'
            ],
            maxBacklogs: 0,
            graduationYear: 2026,
            requiredSkills: [
                'Python / Node.js',
                'PostgreSQL',
                'Redis',
                'Microservices'
            ],
            rounds: [
                'Screening Test',
                'Backend Architecture',
                'Culture Fit'
            ],
            registrationDeadline: '2026-12-26',
            driveDate: '2027-01-03',
            status: 'Upcoming'
        }
    },
    {
        id: 'drv-404',
        maskedAlias: 'Industrial Robotics Startup #GOG-404',
        maskLevel: 0,
        isDisplayedToTpo: false,
        revealOnStudentRegistration: true,
        createdAt: '2026-12-12T16:40:00Z',
        company: {
            legalName: 'Aether Autonomous Systems LLP',
            brandName: 'Aether Robotics',
            sector: 'Hardware & Autonomous Robotics',
            website: 'https://aetherrobotics.example.in',
            companySize: '15–40 employees',
            hqCity: 'Pune',
            about: 'Early-stage warehouse automation startup building AMR navigation stacks and embedded vision modules.'
        },
        verification: {
            cin: 'AAK-8821 (Pending MCA Sync)',
            gst: 'Pending Verification',
            employeeCount: '22 (Self-Declared)',
            employeeSource: 'Self-Declared',
            hrEmail: 'aether.hiring@gmail.com',
            yearsOfEstablishment: 2,
            realOfficeLocation: 'Unit 4, Baner Startup Hub, Pune 411045 (Unverified)',
            checks: {
                cinVerified: false,
                gstVerified: false,
                employeeCountVerified: false,
                hrDomainVerified: false,
                establishmentVerified: true,
                officeLocationVerified: false
            },
            score: 10,
            badge: 'none',
            lastAuditedBy: 'Automated Pre-Screen',
            auditNotes: 'Flagged: Free webmail HR address (gmail.com) and unverified GST/CIN. Requires manual Admin audit before TPO release.'
        },
        poc: {
            name: 'Nikhil Kulkarni',
            designation: 'Co-Founder & CTO',
            phone: '+91 98230 11904',
            email: 'aether.hiring@gmail.com'
        },
        opening: {
            driveCode: 'GOG-DRV-404',
            roleTitle: 'Embedded & ROS2 Engineer',
            department: 'Autonomy Stack',
            ctcTotalLpa: 9.0,
            ctcBaseLpa: 7.8,
            stipendMonthly: 25000,
            jobType: 'Intern + PPO',
            workMode: 'On-site',
            locations: [
                'Pune'
            ],
            openPositions: 4,
            minCgpa: 6.5,
            allowedBranches: [
                'ECE',
                'EEE',
                'MECH',
                'CSE'
            ],
            maxBacklogs: 1,
            graduationYear: 2026,
            requiredSkills: [
                'C++',
                'ROS2',
                'Linux',
                'Embedded Systems'
            ],
            rounds: [
                'Technical Interview',
                'Hardware Assignment'
            ],
            registrationDeadline: '2026-12-28',
            driveDate: '2027-01-06',
            status: 'Upcoming'
        }
    },
    {
        id: 'drv-405',
        maskedAlias: 'Social Commerce Unicorn #GOG-405',
        maskLevel: 0,
        isDisplayedToTpo: false,
        revealOnStudentRegistration: true,
        createdAt: '2026-12-09T10:00:00Z',
        company: {
            legalName: 'Fashnear Technologies Private Limited',
            brandName: 'Meesho',
            sector: 'E-Commerce & Supply Chain',
            website: 'https://meesho.com',
            companySize: '2,000–5,000 employees',
            hqCity: 'Bengaluru',
            about: 'India’s largest social e-commerce platform democratizing internet commerce for small businesses and tier-2/3 consumers.'
        },
        verification: {
            cin: 'U74900KA2015PTC082263',
            gst: '29AACCF6389G1Z2',
            employeeCount: '2,480 (LinkedIn)',
            employeeSource: 'LinkedIn',
            hrEmail: 'campus@meesho.com',
            yearsOfEstablishment: 11,
            realOfficeLocation: '3rd Floor, Wing E, Helios Business Park, Outer Ring Rd, Bellandur, Bengaluru 560103',
            checks: {
                cinVerified: true,
                gstVerified: true,
                employeeCountVerified: true,
                hrDomainVerified: true,
                establishmentVerified: true,
                officeLocationVerified: true
            },
            score: 100,
            badge: 'gold',
            lastAuditedBy: 'Vikramaditya Rao (Placement Head)',
            auditNotes: 'All 6 institutional verification checks passed.'
        },
        poc: {
            name: 'Priyanka Sharma',
            designation: 'Manager — Campus Hiring',
            phone: '+91 96112 33098',
            email: 'priyanka.sharma@meesho.com'
        },
        opening: {
            driveCode: 'GOG-DRV-405',
            roleTitle: 'Associate Data Analyst',
            department: 'Growth & Marketplace Analytics',
            ctcTotalLpa: 16.0,
            ctcBaseLpa: 13.5,
            jobType: 'Full-Time',
            workMode: 'Hybrid',
            locations: [
                'Bengaluru'
            ],
            openPositions: 10,
            minCgpa: 7.5,
            allowedBranches: [
                'CSE',
                'ISE',
                'ECE',
                'AI/ML'
            ],
            maxBacklogs: 0,
            graduationYear: 2026,
            requiredSkills: [
                'SQL',
                'Python',
                'Statistics',
                'A/B Testing'
            ],
            rounds: [
                'GOG Screening Test',
                'SQL Case Study',
                'Analytics Leadership'
            ],
            registrationDeadline: '2026-12-23',
            driveDate: '2026-12-29',
            status: 'Active'
        }
    }
];
const INITIAL_SCREENING_TESTS = [
    {
        id: 'test-401',
        driveId: 'drv-401',
        title: 'Core CS, SQL & API Systems Screening',
        createdByRole: 'company',
        createdByName: 'Siddharth Nair (Company HR)',
        durationMinutes: 15,
        passingPercentage: 60,
        createdAt: '2026-12-08T12:00:00Z',
        questions: [
            {
                id: 'q1',
                topic: 'Distributed Systems',
                prompt: 'Which HTTP status code is most appropriate when an idempotent payment POST request is retried with the same Idempotency-Key while the first request is still processing?',
                options: [
                    '200 OK',
                    '409 Conflict',
                    '404 Not Found',
                    '502 Bad Gateway'
                ],
                correctIndex: 1,
                explanation: '409 Conflict indicates the request conflicts with an in-flight operation using the same Idempotency-Key, preventing duplicate charges.'
            },
            {
                id: 'q2',
                topic: 'Databases',
                prompt: 'In PostgreSQL, which isolation level prevents dirty reads, non-repeatable reads, and phantom reads?',
                options: [
                    'Read Committed',
                    'Repeatable Read',
                    'Serializable',
                    'Read Uncommitted'
                ],
                correctIndex: 2,
                explanation: 'Serializable is the strictest ANSI SQL isolation level in PostgreSQL, guaranteeing execution equivalent to serial transaction order.'
            },
            {
                id: 'q3',
                topic: 'Algorithms',
                prompt: 'What is the worst-case time complexity of looking up a key in a balanced Binary Search Tree (AVL) with n nodes?',
                options: [
                    'O(1)',
                    'O(log n)',
                    'O(n)',
                    'O(n log n)'
                ],
                correctIndex: 1,
                explanation: 'An AVL tree maintains O(log n) height via rotations after insertions/deletions, ensuring O(log n) worst-case lookup.'
            },
            {
                id: 'q4',
                topic: 'Networking',
                prompt: 'Why is TLS termination typically performed at the API Gateway / Load Balancer in high-throughput fintech microservices?',
                options: [
                    'To disable encryption completely',
                    'To offload CPU-intensive handshake cryptography and centralize certificate rotation',
                    'To bypass TCP three-way handshakes',
                    'To store plaintext passwords in browser cookies'
                ],
                correctIndex: 1,
                explanation: 'Terminating TLS at the edge gateway offloads asymmetric handshake CPU overhead from backend services and centralizes SSL/TLS certificate management.'
            }
        ]
    },
    {
        id: 'test-402',
        driveId: 'drv-402',
        title: 'C/Java Fundamentals & DBMS Aptitude',
        createdByRole: 'manager',
        createdByName: 'Sneha Iyer (OM — on behalf of Company)',
        durationMinutes: 12,
        passingPercentage: 60,
        createdAt: '2026-12-07T15:30:00Z',
        questions: [
            {
                id: 'q1',
                topic: 'Data Structures',
                prompt: 'Which data structure is used internally to implement recursion and function call frames?',
                options: [
                    'Queue',
                    'Stack',
                    'Min-Heap',
                    'Trie'
                ],
                correctIndex: 1,
                explanation: 'The call stack follows LIFO (Last-In, First-Out), pushing each active function frame and popping it on return.'
            },
            {
                id: 'q2',
                topic: 'SQL',
                prompt: 'Which SQL clause filters groups created by GROUP BY?',
                options: [
                    'WHERE',
                    'HAVING',
                    'ORDER BY',
                    'DISTINCT'
                ],
                correctIndex: 1,
                explanation: 'WHERE filters individual rows before grouping, whereas HAVING filters aggregated groups after GROUP BY.'
            },
            {
                id: 'q3',
                topic: 'Operating Systems',
                prompt: 'Which scheduling algorithm can cause starvation of long-running processes?',
                options: [
                    'Round Robin',
                    'First-Come, First-Served',
                    'Shortest Job First (SJF)',
                    'FIFO'
                ],
                correctIndex: 2,
                explanation: 'If short jobs keep arriving continuously, SJF keeps preempting or prioritizing them, starving longer processes.'
            }
        ]
    }
];
const INITIAL_APPLICATIONS = [
    {
        id: 'app-1',
        driveId: 'drv-402',
        studentId: 'STU-2026-084',
        studentName: 'Ananya Deshmukh',
        rollNo: '1RV22CS042',
        collegeName: 'RV Institute of Technology & Management',
        branch: 'CSE',
        cgpa: 8.74,
        backlogs: 0,
        graduationYear: 2026,
        email: 'ananya.deshmukh@rvitm.edu.in',
        phone: '+91 97412 88310',
        skills: [
            'TypeScript',
            'React',
            'Node.js',
            'PostgreSQL',
            'DSA'
        ],
        status: 'Screening Passed',
        registeredAt: '2026-12-09T10:15:00Z',
        screeningScore: 100
    },
    {
        id: 'app-2',
        driveId: 'drv-401',
        studentId: 'STU-2026-019',
        studentName: 'Karthikeya Verma',
        rollNo: '1RV22CS078',
        collegeName: 'RV Institute of Technology & Management',
        branch: 'CSE',
        cgpa: 9.12,
        backlogs: 0,
        graduationYear: 2026,
        email: 'karthik.verma@rvitm.edu.in',
        phone: '+91 98451 99201',
        skills: [
            'Go',
            'Docker',
            'PostgreSQL',
            'DSA'
        ],
        status: 'Shortlisted',
        registeredAt: '2026-12-09T11:20:00Z',
        screeningScore: 75
    },
    {
        id: 'app-3',
        driveId: 'drv-401',
        studentId: 'STU-2026-105',
        studentName: 'Rishabh Malhotra',
        rollNo: '1RV22IS031',
        collegeName: 'RV Institute of Technology & Management',
        branch: 'ISE',
        cgpa: 8.15,
        backlogs: 0,
        graduationYear: 2026,
        email: 'rishabh.m@rvitm.edu.in',
        phone: '+91 99162 44120',
        skills: [
            'Java',
            'Spring Boot',
            'MySQL'
        ],
        status: 'Removed by TPO',
        registeredAt: '2026-12-09T14:05:00Z',
        screeningScore: 75,
        removedByTpo: {
            tpoName: 'Dr. Arvind Kulkarni',
            collegeName: 'RV Institute of Technology & Management',
            category: 'Already Placed (Dream Offer)',
            reason: 'Student already accepted Tier-1 Dream Offer (19 LPA) under One-Student-One-Dream-Offer policy.',
            removedAt: '2026-12-11T09:45:00Z'
        }
    },
    {
        id: 'app-4',
        driveId: 'drv-402',
        studentId: 'STU-2026-118',
        studentName: 'Meghna Nair',
        rollNo: '1RV22EC014',
        collegeName: 'RV Institute of Technology & Management',
        branch: 'ECE',
        cgpa: 8.42,
        backlogs: 0,
        graduationYear: 2026,
        email: 'meghna.nair@rvitm.edu.in',
        phone: '+91 98860 32145',
        skills: [
            'C++',
            'Java',
            'SQL',
            'Embedded C'
        ],
        status: 'Interviewing',
        registeredAt: '2026-12-08T16:00:00Z',
        screeningScore: 100
    },
    {
        id: 'app-5',
        driveId: 'drv-405',
        studentId: 'STU-2026-203',
        studentName: 'Devansh Agrawal',
        rollNo: '1RV22CS029',
        collegeName: 'RV Institute of Technology & Management',
        branch: 'CSE',
        cgpa: 8.95,
        backlogs: 0,
        graduationYear: 2026,
        email: 'devansh.a@rvitm.edu.in',
        phone: '+91 97400 66120',
        skills: [
            'Python',
            'SQL',
            'Pandas',
            'Statistics'
        ],
        status: 'Offered',
        registeredAt: '2026-12-10T09:00:00Z',
        screeningScore: 92
    },
    {
        id: 'app-6',
        driveId: 'drv-401',
        studentId: 'STU-2026-301',
        studentName: 'Shreya Hegde',
        rollNo: '1BM22CS054',
        collegeName: 'BMS College of Engineering',
        branch: 'CSE',
        cgpa: 9.05,
        backlogs: 0,
        graduationYear: 2026,
        email: 'shreya.h@bmsce.ac.in',
        phone: '+91 98455 11209',
        skills: [
            'Go',
            'PostgreSQL',
            'DSA',
            'System Design'
        ],
        status: 'Offered',
        registeredAt: '2026-12-10T11:30:00Z',
        screeningScore: 95
    },
    {
        id: 'app-7',
        driveId: 'drv-402',
        studentId: 'STU-2026-302',
        studentName: 'Aditya Kulkarni',
        rollNo: '1BM22IS019',
        collegeName: 'BMS College of Engineering',
        branch: 'ISE',
        cgpa: 8.30,
        backlogs: 0,
        graduationYear: 2026,
        email: 'aditya.k@bmsce.ac.in',
        phone: '+91 98862 44019',
        skills: [
            'Java',
            'DBMS',
            'C++'
        ],
        status: 'Shortlisted',
        registeredAt: '2026-12-11T10:00:00Z',
        screeningScore: 84
    },
    {
        id: 'app-8',
        driveId: 'drv-405',
        studentId: 'STU-2026-401',
        studentName: 'Pranav Joshi',
        rollNo: '1MS22CS088',
        collegeName: 'MS Ramaiah Institute of Technology',
        branch: 'CSE',
        cgpa: 8.68,
        backlogs: 0,
        graduationYear: 2026,
        email: 'pranav.j@msrit.edu',
        phone: '+91 99004 22198',
        skills: [
            'SQL',
            'Python',
            'Statistics'
        ],
        status: 'Offered',
        registeredAt: '2026-12-11T14:20:00Z',
        screeningScore: 88
    },
    {
        id: 'app-9',
        driveId: 'drv-403',
        studentId: 'STU-2026-501',
        studentName: 'Ishaan Bhat',
        rollNo: 'PES1UG22CS112',
        collegeName: 'PES University',
        branch: 'CSE',
        cgpa: 9.21,
        backlogs: 0,
        graduationYear: 2026,
        email: 'ishaan.b@pes.edu',
        phone: '+91 97415 99812',
        skills: [
            'Node.js',
            'Redis',
            'PostgreSQL',
            'Microservices'
        ],
        status: 'Interviewing',
        registeredAt: '2026-12-12T09:15:00Z',
        screeningScore: 90
    }
];
const INITIAL_AUDIT_LOGS = [
    {
        id: 'log-1',
        timestamp: '2026-12-11T09:45:00Z',
        actorRole: 'tpo',
        actorName: 'Dr. Arvind Kulkarni (TPO)',
        action: 'Removed Student from Drive',
        target: 'Rishabh Malhotra · GOG-DRV-401',
        details: 'Reason: Student already accepted Tier-1 Dream Offer (19 LPA) under One-Student-One-Dream-Offer policy.'
    },
    {
        id: 'log-2',
        timestamp: '2026-12-08T12:15:00Z',
        actorRole: 'admin',
        actorName: 'Vikramaditya Rao (Placement Head)',
        action: 'Assigned Gold Verification Badge',
        target: 'Razorpay Software Private Limited',
        details: 'Verified all 6 checks: CIN, GST, LinkedIn/EPFO Headcount, HR Domain, 12 Yrs Est., Real Office Location.'
    },
    {
        id: 'log-3',
        timestamp: '2026-12-07T15:30:00Z',
        actorRole: 'manager',
        actorName: 'Sneha Iyer (OM)',
        action: 'Created Screening Test on Behalf of Company',
        target: 'GOG-DRV-402 (Zoho Corp)',
        details: 'Published 3-question C/Java & DBMS screening assessment (12 mins, 60% cutoff).'
    },
    {
        id: 'log-4',
        timestamp: '2026-12-06T11:30:00Z',
        actorRole: 'admin',
        actorName: 'Rohan Mehta (Founder)',
        action: 'Enabled TPO Visibility',
        target: 'GOG-DRV-402 (Zoho Corp)',
        details: 'Unmasked company name for college TPOs; student pre-registration masking remains active.'
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/services/api.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "loadLocalFallback",
    ()=>loadLocalFallback,
    "portalApi",
    ()=>portalApi,
    "saveLocalFallback",
    ()=>saveLocalFallback
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seedData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/seedData.ts [app-client] (ecmascript)");
;
const FALLBACK_STORAGE_KEY = 'gog_aegis_portal_v3';
async function fetchWithTimeout(url, options = {}, timeoutMs = 1800) {
    const controller = new AbortController();
    const timer = setTimeout(()=>controller.abort(), timeoutMs);
    try {
        return await fetch(url, {
            ...options,
            signal: controller.signal
        });
    } finally{
        clearTimeout(timer);
    }
}
function loadLocalFallback() {
    try {
        const raw = localStorage.getItem(FALLBACK_STORAGE_KEY);
        if (raw) return JSON.parse(raw);
    } catch  {
    // ignore
    }
    return {
        drives: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seedData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_DRIVES"],
        applications: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seedData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_APPLICATIONS"],
        screeningTests: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seedData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_SCREENING_TESTS"],
        tpoProfile: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seedData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_TPO_PROFILE"],
        auditLogs: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seedData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_AUDIT_LOGS"],
        colleges: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seedData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PARTNER_COLLEGES"],
        users: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seedData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SEEDED_USER_ACCOUNTS"],
        batches: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seedData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_BATCHES"],
        studentRoster: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seedData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_STUDENT_ROSTER"]
    };
}
function saveLocalFallback(payload) {
    try {
        localStorage.setItem(FALLBACK_STORAGE_KEY, JSON.stringify(payload));
    } catch  {
    // ignore
    }
}
const portalApi = {
    async bootstrap () {
        try {
            const res = await fetchWithTimeout('/api/bootstrap');
            if (!res.ok) throw new Error('API error');
            const data = await res.json();
            saveLocalFallback(data);
            return {
                data,
                backendOnline: true
            };
        } catch  {
            return {
                data: loadLocalFallback(),
                backendOnline: false
            };
        }
    },
    async reset () {
        try {
            const res = await fetchWithTimeout('/api/reset', {
                method: 'POST'
            });
            if (!res.ok) throw new Error('API error');
            const data = await res.json();
            saveLocalFallback(data);
            return {
                data,
                backendOnline: true
            };
        } catch  {
            localStorage.removeItem(FALLBACK_STORAGE_KEY);
            const fresh = {
                drives: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seedData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_DRIVES"],
                applications: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seedData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_APPLICATIONS"],
                screeningTests: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seedData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_SCREENING_TESTS"],
                tpoProfile: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seedData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_TPO_PROFILE"],
                auditLogs: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seedData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_AUDIT_LOGS"]
            };
            saveLocalFallback(fresh);
            return {
                data: fresh,
                backendOnline: false
            };
        }
    },
    async createDrive (drive, auditLog) {
        try {
            const res = await fetchWithTimeout('/api/drives', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    drive,
                    auditLog
                })
            });
            return res.ok;
        } catch  {
            return false;
        }
    },
    async toggleDriveVisibility (driveId, isDisplayedToTpo, auditLog) {
        try {
            const res = await fetchWithTimeout(`/api/drives/${driveId}/visibility`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    isDisplayedToTpo,
                    auditLog
                })
            });
            return res.ok;
        } catch  {
            return false;
        }
    },
    async updateDriveVerification (driveId, verification, auditLog) {
        try {
            const res = await fetchWithTimeout(`/api/drives/${driveId}/verification`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    verification,
                    auditLog
                })
            });
            return res.ok;
        } catch  {
            return false;
        }
    },
    async updateOpeningStatus (driveId, status, auditLog) {
        try {
            const res = await fetchWithTimeout(`/api/drives/${driveId}/opening-status`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    status,
                    auditLog
                })
            });
            return res.ok;
        } catch  {
            return false;
        }
    },
    async updateCompanyPoC (driveId, poc, auditLog) {
        try {
            const res = await fetchWithTimeout(`/api/drives/${driveId}/poc`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    poc,
                    auditLog
                })
            });
            return res.ok;
        } catch  {
            return false;
        }
    },
    async registerStudent (application, auditLog) {
        try {
            const res = await fetchWithTimeout('/api/applications', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    application,
                    auditLog
                })
            });
            return res.ok;
        } catch  {
            return false;
        }
    },
    async updateApplicationStatus (appId, status, screeningScore, auditLog) {
        try {
            const res = await fetchWithTimeout(`/api/applications/${appId}/status`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    status,
                    screeningScore,
                    auditLog
                })
            });
            return res.ok;
        } catch  {
            return false;
        }
    },
    async tpoRemoveStudent (appId, removedByTpo, auditLog) {
        try {
            const res = await fetchWithTimeout(`/api/applications/${appId}/tpo-remove`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    removedByTpo,
                    auditLog
                })
            });
            return res.ok;
        } catch  {
            return false;
        }
    },
    async saveScreeningTest (test, auditLog) {
        try {
            const res = await fetchWithTimeout('/api/tests', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    test,
                    auditLog
                })
            });
            return res.ok;
        } catch  {
            return false;
        }
    },
    async updateTpoProfile (tpoProfile, auditLog) {
        try {
            const res = await fetchWithTimeout('/api/tpo-profile', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    tpoProfile,
                    auditLog
                })
            });
            return res.ok;
        } catch  {
            return false;
        }
    },
    async createCollegeAndTpo (college, user, auditLog) {
        try {
            const res = await fetchWithTimeout('/api/colleges', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    college,
                    user,
                    auditLog
                })
            });
            return res.ok;
        } catch  {
            return false;
        }
    },
    async addStudentsToRoster (students, auditLog) {
        try {
            const res = await fetchWithTimeout('/api/students', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    students,
                    auditLog
                })
            });
            return res.ok;
        } catch  {
            return false;
        }
    },
    async createBatch (batch, auditLog) {
        try {
            const res = await fetchWithTimeout('/api/batches', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    batch,
                    auditLog
                })
            });
            return res.ok;
        } catch  {
            return false;
        }
    },
    async updateBatchStatus (batchId, status) {
        try {
            const res = await fetchWithTimeout('/api/batches', {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    batchId,
                    status
                })
            });
            return res.ok;
        } catch  {
            return false;
        }
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/utils/visibility.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "canViewCompanyPoC",
    ()=>canViewCompanyPoC,
    "computeVerificationScore",
    ()=>computeVerificationScore,
    "exportToCsv",
    ()=>exportToCsv,
    "formatDateShort",
    ()=>formatDateShort,
    "getDisplayCompanyName",
    ()=>getDisplayCompanyName,
    "isCompanyNameVisible",
    ()=>isCompanyNameVisible
]);
function computeVerificationScore(checks) {
    let score = 0;
    if (checks.cinVerified) score += 25;
    if (checks.gstVerified) score += 20;
    if (checks.employeeCountVerified) score += 15;
    if (checks.hrDomainVerified) score += 15;
    if (checks.establishmentVerified) score += 10;
    if (checks.officeLocationVerified) score += 15;
    const mandatoryFourPassed = checks.cinVerified && checks.gstVerified && checks.hrDomainVerified && checks.officeLocationVerified;
    let recommendedBadge = 'none';
    if (score >= 85 && mandatoryFourPassed) {
        recommendedBadge = 'gold';
    } else if (score >= 60) {
        recommendedBadge = 'silver';
    }
    return {
        score,
        recommendedBadge
    };
}
function isCompanyNameVisible(drive, role, applications, currentStudentId) {
    if (role === 'admin') {
        return {
            visible: true,
            reason: 'Admin Full Access'
        };
    }
    if (role === 'manager') {
        return {
            visible: true,
            reason: 'Manager Operations Access'
        };
    }
    if (role === 'company') {
        return {
            visible: true,
            reason: 'Employer Self-Service'
        };
    }
    const studentRegistered = applications.some((app)=>app.driveId === drive.id && app.studentId === currentStudentId);
    if (role === 'student') {
        if (studentRegistered && (drive.maskLevel >= 2 || drive.revealOnStudentRegistration)) {
            return {
                visible: true,
                reason: 'Revealed Post-Registration (Level 2)'
            };
        }
        return {
            visible: false,
            reason: 'Masked until you register for this drive'
        };
    }
    // TPO Role (Level 1+ or student registered)
    if (drive.isDisplayedToTpo || drive.maskLevel >= 1) {
        return {
            visible: true,
            reason: `Displayed to TPO by Admin (Level ${drive.maskLevel || 1})`
        };
    }
    const anyStudentRegistered = applications.some((app)=>app.driveId === drive.id);
    if (drive.revealOnStudentRegistration && anyStudentRegistered) {
        return {
            visible: true,
            reason: 'Revealed after Student Registration'
        };
    }
    return {
        visible: false,
        reason: 'Level 0 Masked by GoG Admin until TPO reveal or student registration'
    };
}
function canViewCompanyPoC(role) {
    return role === 'admin' || role === 'company';
}
function getDisplayCompanyName(drive, role, applications, currentStudentId) {
    const { visible } = isCompanyNameVisible(drive, role, applications, currentStudentId);
    return visible ? drive.company.brandName : drive.maskedAlias;
}
function formatDateShort(isoOrDate) {
    const d = new Date(isoOrDate);
    if (Number.isNaN(d.getTime())) return isoOrDate;
    return d.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
}
function exportToCsv(filename, headers, rows) {
    const escapeCell = (val)=>{
        const s = String(val ?? '');
        if (s.includes(',') || s.includes('"') || s.includes('\n')) {
            return `"${s.replace(/"/g, '""')}"`;
        }
        return s;
    };
    const csv = [
        headers.map(escapeCell).join(','),
        ...rows.map((r)=>r.map(escapeCell).join(','))
    ].join('\n');
    const blob = new Blob([
        csv
    ], {
        type: 'text/csv;charset=utf-8;'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_0laaafzkv-hdz._.js.map