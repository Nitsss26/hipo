(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return["[project]/src/data/seedData.ts [app-client] (ecmascript)",((__turbopack_context__) => {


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
        status: 'Active',
        permissions: {
            canAddStudents: true,
            canRemoveStudents: true,
            canVerifyBacklogs: true,
            canRequestUnmask: true,
            canViewUnmaskedCompanies: true,
            canExportReports: true
        }
    },
    {
        id: 'usr-manager',
        name: 'Sneha Iyer',
        email: 'manager@gog.edu',
        password: 'password123',
        role: 'manager',
        subRole: 'Head of Institute',
        status: 'Active',
        assignedColleges: [
            'ACROPOLIS',
            'CDGI',
            'SVVV',
            'MGI'
        ],
        permissions: {
            canAddStudents: true,
            canRemoveStudents: true,
            canVerifyBacklogs: true,
            canRequestUnmask: true,
            canViewUnmaskedCompanies: true,
            canExportReports: true
        }
    },
    {
        id: 'usr-manager-2',
        name: 'Arjun Nair',
        email: 'arjun.ad@gog.edu',
        password: 'password123',
        role: 'manager',
        subRole: 'Head of Institute',
        status: 'Active',
        assignedColleges: [
            'SGSU',
            'OU',
            'SAGE-IND',
            'BGI'
        ],
        permissions: {
            canAddStudents: true,
            canRemoveStudents: true,
            canVerifyBacklogs: true,
            canRequestUnmask: true,
            canViewUnmaskedCompanies: true,
            canExportReports: true
        }
    },
    {
        id: 'usr-om-1',
        name: 'Rohan Joshi',
        email: 'rohan.om@gog.edu',
        password: 'password123',
        role: 'manager',
        subRole: 'Operation Manager',
        status: 'Active',
        collegeCode: 'ACROPOLIS',
        assignedColleges: [
            'ACROPOLIS'
        ],
        permissions: {
            canAddStudents: true,
            canRemoveStudents: false,
            canVerifyBacklogs: true,
            canRequestUnmask: false,
            canViewUnmaskedCompanies: false,
            canExportReports: true
        }
    },
    {
        id: 'usr-om-2',
        name: 'Meera Kulkarni',
        email: 'meera.om@gog.edu',
        password: 'password123',
        role: 'manager',
        subRole: 'Operation Manager',
        status: 'Active',
        collegeCode: 'ACROPOLIS',
        assignedColleges: [
            'ACROPOLIS'
        ],
        permissions: {
            canAddStudents: true,
            canRemoveStudents: false,
            canVerifyBacklogs: true,
            canRequestUnmask: false,
            canViewUnmaskedCompanies: false,
            canExportReports: true
        }
    },
    {
        id: 'usr-tpo-1',
        name: 'Dr. Arvind Kulkarni',
        email: 'tpo@acropolis.in',
        password: 'password123',
        role: 'tpo',
        subRole: 'Lead TPO',
        status: 'Active',
        collegeCode: 'ACROPOLIS',
        assignedColleges: [
            'ACROPOLIS'
        ],
        permissions: {
            canAddStudents: true,
            canRemoveStudents: true,
            canVerifyBacklogs: true,
            canRequestUnmask: true,
            canViewUnmaskedCompanies: false,
            canExportReports: true
        }
    },
    {
        id: 'usr-tpo-1b',
        name: 'Prof. Nikhil Tiwari',
        email: 'tpo.coord@acropolis.in',
        password: 'password123',
        role: 'tpo',
        subRole: 'Assistant TPO',
        status: 'Active',
        collegeCode: 'ACROPOLIS',
        assignedColleges: [
            'ACROPOLIS'
        ],
        permissions: {
            canAddStudents: true,
            canRemoveStudents: false,
            canVerifyBacklogs: true,
            canRequestUnmask: true,
            canViewUnmaskedCompanies: false,
            canExportReports: false
        }
    },
    {
        id: 'usr-tpo-2',
        name: 'Prof. Nandini Deshpande',
        email: 'placements@cdgi.edu.in',
        password: 'password123',
        role: 'tpo',
        subRole: 'Lead TPO',
        status: 'Active',
        collegeCode: 'CDGI',
        assignedColleges: [
            'CDGI'
        ],
        permissions: {
            canAddStudents: true,
            canRemoveStudents: true,
            canVerifyBacklogs: true,
            canRequestUnmask: true,
            canViewUnmaskedCompanies: false,
            canExportReports: true
        }
    },
    {
        id: 'usr-tpo-2b',
        name: 'Dr. Praveen Sharma',
        email: 'tpo.tech@cdgi.edu.in',
        password: 'password123',
        role: 'tpo',
        subRole: 'Department TPO',
        status: 'Active',
        collegeCode: 'CDGI',
        assignedColleges: [
            'CDGI'
        ],
        permissions: {
            canAddStudents: true,
            canRemoveStudents: true,
            canVerifyBacklogs: true,
            canRequestUnmask: true,
            canViewUnmaskedCompanies: false,
            canExportReports: true
        }
    },
    {
        id: 'usr-student',
        name: 'Ananya Deshmukh',
        email: 'ananya.deshmukh@acropolis.in',
        password: 'password123',
        role: 'student',
        status: 'Active',
        collegeCode: 'ACROPOLIS'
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
        batchName: 'Batch 1 · Indore & Bhopal Pool (Dec)',
        targetColleges: [
            'ACROPOLIS',
            'CDGI',
            'SVVV',
            'MGI'
        ],
        driveDate: '2026-12-27',
        maxSeats: 160,
        status: 'Ongoing'
    },
    {
        id: 'batch-2',
        driveId: 'drv-401',
        batchName: 'Batch 2 · Central India Cohort (Jan)',
        targetColleges: [
            'SGSU',
            'OU',
            'SAGE-IND',
            'BGI'
        ],
        driveDate: '2027-01-08',
        maxSeats: 180,
        status: 'Scheduled'
    },
    {
        id: 'batch-3',
        driveId: 'drv-402',
        batchName: 'Zoho Campus Drive · Cohort A',
        targetColleges: [
            'ACROPOLIS',
            'CDGI',
            'OU',
            'BGI'
        ],
        driveDate: '2026-12-24',
        maxSeats: 220,
        status: 'Ongoing'
    }
];
const INITIAL_STUDENT_ROSTER = [
    {
        id: 'ros-1',
        collegeCode: 'ACROPOLIS',
        collegeName: 'Acropolis Institute of Technology & Research',
        rollNo: '0827CS221042',
        name: 'Ananya Deshmukh',
        fatherName: 'Rajesh Deshmukh',
        branch: 'CSE',
        semester: 7,
        cgpa: 8.74,
        hasActiveBacklogs: false,
        backlogs: 0,
        backlogVerifiedByTpo: true,
        backlogVerifiedByName: 'Dr. Arvind Kulkarni',
        graduationYear: 2026,
        email: 'ananya.deshmukh@acropolis.in',
        phone: '+91 97412 88310',
        skills: [
            'TypeScript',
            'React',
            'Node.js',
            'PostgreSQL',
            'DSA'
        ],
        marksheet10Name: 'Ananya_10th_CBSE.pdf',
        marksheet12Name: 'Ananya_12th_CBSE.pdf',
        lastSemResultName: 'Ananya_Sem6_RGPV.pdf'
    },
    {
        id: 'ros-2',
        collegeCode: 'ACROPOLIS',
        collegeName: 'Acropolis Institute of Technology & Research',
        rollNo: '0827CS221078',
        name: 'Karthikeya Verma',
        fatherName: 'Suresh Verma',
        branch: 'CSE',
        semester: 7,
        cgpa: 9.12,
        hasActiveBacklogs: false,
        backlogs: 0,
        backlogVerifiedByTpo: true,
        backlogVerifiedByName: 'Dr. Arvind Kulkarni',
        graduationYear: 2026,
        email: 'karthik.verma@acropolis.in',
        phone: '+91 98451 99201',
        skills: [
            'Go',
            'Docker',
            'PostgreSQL',
            'DSA'
        ],
        marksheet10Name: 'Karthik_10th.pdf',
        marksheet12Name: 'Karthik_12th.pdf',
        lastSemResultName: 'Karthik_Sem6.pdf'
    },
    {
        id: 'ros-3',
        collegeCode: 'ACROPOLIS',
        collegeName: 'Acropolis Institute of Technology & Research',
        rollNo: '0827IT221031',
        name: 'Rishabh Malhotra',
        fatherName: 'Sanjay Malhotra',
        branch: 'IT',
        semester: 7,
        cgpa: 8.15,
        hasActiveBacklogs: true,
        backlogs: 1,
        backlogVerifiedByTpo: false,
        graduationYear: 2026,
        email: 'rishabh.m@acropolis.in',
        phone: '+91 99162 44120',
        skills: [
            'Java',
            'Spring Boot',
            'MySQL'
        ],
        marksheet10Name: 'Rishabh_10th.pdf',
        marksheet12Name: 'Rishabh_12th.pdf',
        lastSemResultName: 'Rishabh_Sem6.pdf'
    },
    {
        id: 'ros-4',
        collegeCode: 'CDGI',
        collegeName: 'Chameli Devi Group of Institutions',
        rollNo: '0832CS221054',
        name: 'Shreya Hegde',
        fatherName: 'Mahesh Hegde',
        branch: 'CSE',
        semester: 7,
        cgpa: 9.05,
        hasActiveBacklogs: false,
        backlogs: 0,
        backlogVerifiedByTpo: true,
        backlogVerifiedByName: 'Prof. Nandini Deshpande',
        graduationYear: 2026,
        email: 'shreya.h@cdgi.edu.in',
        phone: '+91 98455 11209',
        skills: [
            'Go',
            'PostgreSQL',
            'DSA',
            'System Design'
        ]
    },
    {
        id: 'ros-5',
        collegeCode: 'SVVV',
        collegeName: 'Shri Vaishnav Vidyapeeth Vishwavidyalaya',
        rollNo: '22100BTCSE014',
        name: 'Meghna Nair',
        fatherName: 'Gopal Nair',
        branch: 'CSE',
        semester: 7,
        cgpa: 8.42,
        hasActiveBacklogs: false,
        backlogs: 0,
        backlogVerifiedByTpo: true,
        backlogVerifiedByName: 'Dr. Rajeshwar Rao',
        graduationYear: 2026,
        email: 'meghna.nair@svvv.edu.in',
        phone: '+91 98860 32145',
        skills: [
            'C++',
            'Java',
            'SQL',
            'Embedded C'
        ]
    },
    {
        id: 'ros-6',
        collegeCode: 'SGSU',
        collegeName: 'SCOPE Global Skills University',
        rollNo: '22SGSUCS011',
        name: 'Aarav Chaturvedi',
        fatherName: 'Manish Chaturvedi',
        branch: 'CSE',
        semester: 7,
        cgpa: 8.91,
        hasActiveBacklogs: false,
        backlogs: 0,
        backlogVerifiedByTpo: true,
        backlogVerifiedByName: 'Prof. Vivek Dubey',
        graduationYear: 2026,
        email: 'aarav.c@sgsuniversity.ac.in',
        phone: '+91 98931 10294',
        skills: [
            'Java',
            'Spring Boot',
            'React',
            'SQL'
        ]
    },
    {
        id: 'ros-7',
        collegeCode: 'SGSU',
        collegeName: 'SCOPE Global Skills University',
        rollNo: '22SGSUIT027',
        name: 'Priyanshi Dubey',
        fatherName: 'Ramesh Dubey',
        branch: 'IT',
        semester: 7,
        cgpa: 8.46,
        hasActiveBacklogs: false,
        backlogs: 0,
        backlogVerifiedByTpo: true,
        backlogVerifiedByName: 'Prof. Vivek Dubey',
        graduationYear: 2026,
        email: 'priyanshi.d@sgsuniversity.ac.in',
        phone: '+91 98932 55410',
        skills: [
            'Python',
            'Django',
            'PostgreSQL',
            'AWS'
        ]
    },
    {
        id: 'ros-8',
        collegeCode: 'SGSU',
        collegeName: 'SCOPE Global Skills University',
        rollNo: '22SGSUEC042',
        name: 'Harshit Rajput',
        fatherName: 'Vikram Rajput',
        branch: 'ECE',
        semester: 7,
        cgpa: 7.82,
        hasActiveBacklogs: true,
        backlogs: 1,
        backlogVerifiedByTpo: false,
        graduationYear: 2026,
        email: 'harshit.r@sgsuniversity.ac.in',
        phone: '+91 98933 77812',
        skills: [
            'C',
            'Embedded Systems',
            'SQL'
        ]
    },
    {
        id: 'ros-9',
        collegeCode: 'SGSU',
        collegeName: 'SCOPE Global Skills University',
        rollNo: '22SGCS041',
        name: 'Tanvi Saxena',
        fatherName: 'Alok Saxena',
        branch: 'CSE',
        semester: 7,
        cgpa: 8.61,
        hasActiveBacklogs: false,
        backlogs: 0,
        backlogVerifiedByTpo: true,
        backlogVerifiedByName: 'Prof. Vivek Dubey',
        graduationYear: 2026,
        email: 'tanvi.s@sgsuniversity.ac.in',
        phone: '+91 98931 22410',
        skills: [
            'React',
            'Java',
            'SQL'
        ]
    },
    {
        id: 'ros-10',
        collegeCode: 'MGI',
        collegeName: 'Malwa Group of Institutions',
        rollNo: '22MGICS027',
        name: 'Niharika Chouhan',
        fatherName: 'Devendra Chouhan',
        branch: 'CSE',
        semester: 7,
        cgpa: 8.18,
        hasActiveBacklogs: false,
        backlogs: 0,
        backlogVerifiedByTpo: true,
        backlogVerifiedByName: 'Dr. S. K. Sharma',
        graduationYear: 2026,
        email: 'niharika.c@malwa.edu.in',
        phone: '+91 97419 11022',
        skills: [
            'Java',
            'SQL',
            'HTML/CSS'
        ]
    },
    {
        id: 'ros-11',
        collegeCode: 'SAGE-IND',
        collegeName: 'SAGE University Indore',
        rollNo: '22SAGECS019',
        name: 'Harshvardhan Patel',
        fatherName: 'Pankaj Patel',
        branch: 'CSE',
        semester: 7,
        cgpa: 8.48,
        hasActiveBacklogs: false,
        backlogs: 0,
        backlogVerifiedByTpo: true,
        backlogVerifiedByName: 'Prof. Anjali Tiwari',
        graduationYear: 2026,
        email: 'harsh.p@sageuniversity.in',
        phone: '+91 99812 33091',
        skills: [
            'Python',
            'Django',
            'PostgreSQL'
        ]
    }
];
const INITIAL_UNMASK_REQUESTS = [
    {
        id: 'unmask-1',
        driveId: 'drv-403',
        driveCode: 'GOG-DRV-403',
        requestedBy: 'Sneha Iyer (Head of Institute)',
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
        message: 'Sneha Iyer (Head of Institute) requested Level 1 TPO reveal for GOG-DRV-403.',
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
    collegeName: 'Acropolis Institute of Technology & Research',
    collegeCode: 'ACROPOLIS',
    collegeLogoColor: '#1E3A8A',
    logoUrl: '/colleges/acropolis.png',
    email: 'tpo@acropolis.in',
    phone: '+91 98260 22190',
    city: 'Indore'
};
const PARTNER_COLLEGES = [
    INITIAL_TPO_PROFILE,
    {
        tpoName: 'Prof. Nandini Deshpande',
        designation: 'Head — Career & Placements',
        collegeName: 'Chameli Devi Group of Institutions',
        collegeCode: 'CDGI',
        collegeLogoColor: '#B91C1C',
        logoUrl: '/colleges/cdgi.jpg',
        email: 'placements@cdgi.edu.in',
        phone: '+91 98262 77310',
        city: 'Indore'
    },
    {
        tpoName: 'Dr. Rajeshwar Rao',
        designation: 'Director — Corporate Relations',
        collegeName: 'Shri Vaishnav Vidyapeeth Vishwavidyalaya',
        collegeCode: 'SVVV',
        collegeLogoColor: '#0284C7',
        logoUrl: '/colleges/svvv.png',
        email: 'tpo@svvv.edu.in',
        phone: '+91 99001 55420',
        city: 'Indore'
    },
    {
        tpoName: 'Ms. Kavya Srinivasan',
        designation: 'Training & Placement Officer',
        collegeName: 'Malwa Group of Institutes',
        collegeCode: 'MGI',
        collegeLogoColor: '#DC2626',
        logoUrl: '/colleges/mgi.png',
        email: 'tpo@malwa.edu.in',
        phone: '+91 97410 33890',
        city: 'Indore'
    },
    {
        tpoName: 'Prof. Vivek Dubey',
        designation: 'Head — Skill & Placement Cell',
        collegeName: 'SCOPE Global Skills University',
        collegeCode: 'SGSU',
        collegeLogoColor: '#4F46E5',
        logoUrl: '/colleges/sgsu.png',
        email: 'placements@sgsuniversity.ac.in',
        phone: '+91 98930 44120',
        city: 'Bhopal'
    },
    {
        tpoName: 'Dr. Anjali Tiwari',
        designation: 'Dean — Corporate Placements',
        collegeName: 'Oriental University',
        collegeCode: 'OU',
        collegeLogoColor: '#1D4ED8',
        logoUrl: '/colleges/oriental.png',
        email: 'tpo@orientaluniversity.in',
        phone: '+91 98270 11223',
        city: 'Indore'
    },
    {
        tpoName: 'Prof. Siddharth Jain',
        designation: 'Director — Placements',
        collegeName: 'SAGE University Indore',
        collegeCode: 'SAGE-IND',
        collegeLogoColor: '#991B1B',
        logoUrl: '/colleges/sage-indore.png',
        email: 'placements@sageuniversity.in',
        phone: '+91 99810 77889',
        city: 'Indore'
    },
    {
        tpoName: 'Dr. Manish Verma',
        designation: 'Chief Placement Officer',
        collegeName: 'Bansal Group of Institutes',
        collegeCode: 'BGI',
        collegeLogoColor: '#0F172A',
        logoUrl: '/colleges/bgi.png',
        email: 'tpo@bgibhopal.com',
        phone: '+91 98265 55441',
        city: 'Bhopal'
    }
];
const CURRENT_STUDENT_PROFILE = {
    id: 'STU-2026-084',
    name: 'Ananya Deshmukh',
    fatherName: 'Rajesh Deshmukh',
    rollNo: '0827CS221042',
    collegeName: 'Acropolis Institute of Technology & Research',
    collegeCode: 'ACROPOLIS',
    branch: 'CSE',
    semester: 7,
    cgpa: 8.74,
    hasActiveBacklogs: false,
    backlogs: 0,
    backlogVerifiedByTpo: true,
    backlogVerifiedByName: 'Dr. Arvind Kulkarni',
    graduationYear: 2026,
    email: 'ananya.deshmukh@acropolis.in',
    phone: '+91 97412 88310',
    resumeUrl: 'https://resume.gog.edu/ananya-deshmukh-2026.pdf',
    passportPhotoName: 'ananya_passport_photo.jpg',
    marksheet10Name: 'Ananya_10th_Marksheet.pdf',
    marksheet12Name: 'Ananya_12th_Marksheet.pdf',
    lastSemResultName: 'Ananya_Sem6_ResultSheet.pdf',
    profileCompleteness: 96,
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
        visibleToManager: false,
        visibleToOm: false,
        isDisplayedToTpo: false,
        revealOnStudentRegistration: true,
        approvalStatus: 'Approved',
        tpoApproved: true,
        submittedByRole: 'admin',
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
        visibleToManager: false,
        visibleToOm: false,
        isDisplayedToTpo: false,
        revealOnStudentRegistration: true,
        approvalStatus: 'Pending',
        tpoApproved: false,
        submittedByRole: 'company',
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
        sharedWithStudents: true,
        scoresPublished: false,
        scheduledDate: new Date().toISOString().slice(0, 10),
        scheduledTime: '02:00 PM IST',
        isProctored: true,
        proctoringMode: 'AI Webcam + Tab-Lock + Fullscreen Proctored',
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
        sharedWithStudents: true,
        scoresPublished: false,
        scheduledDate: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
        scheduledTime: '11:00 AM IST',
        isProctored: true,
        proctoringMode: 'Tab-Lock + Fullscreen Proctored',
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
        fatherName: 'Rajesh Deshmukh',
        rollNo: '0827CS221042',
        collegeName: 'Acropolis Institute of Technology & Research',
        branch: 'CSE',
        semester: 7,
        cgpa: 8.74,
        hasActiveBacklogs: false,
        backlogs: 0,
        backlogVerifiedByTpo: true,
        graduationYear: 2026,
        email: 'ananya.deshmukh@acropolis.in',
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
        fatherName: 'Suresh Verma',
        rollNo: '0827CS221078',
        collegeName: 'Acropolis Institute of Technology & Research',
        branch: 'CSE',
        semester: 7,
        cgpa: 9.12,
        hasActiveBacklogs: false,
        backlogs: 0,
        backlogVerifiedByTpo: true,
        graduationYear: 2026,
        email: 'karthik.verma@acropolis.in',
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
        fatherName: 'Sanjay Malhotra',
        rollNo: '0827IT221031',
        collegeName: 'Acropolis Institute of Technology & Research',
        branch: 'IT',
        semester: 7,
        cgpa: 8.15,
        hasActiveBacklogs: true,
        backlogs: 1,
        backlogVerifiedByTpo: false,
        graduationYear: 2026,
        email: 'rishabh.m@acropolis.in',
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
            collegeName: 'Acropolis Institute of Technology & Research',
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
        rollNo: '22100BTCSE014',
        collegeName: 'Shri Vaishnav Vidyapeeth Vishwavidyalaya',
        branch: 'CSE',
        cgpa: 8.42,
        backlogs: 0,
        backlogVerifiedByTpo: true,
        graduationYear: 2026,
        email: 'meghna.nair@svvv.edu.in',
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
        rollNo: '0827CS221029',
        collegeName: 'Acropolis Institute of Technology & Research',
        branch: 'CSE',
        cgpa: 8.95,
        backlogs: 0,
        backlogVerifiedByTpo: true,
        graduationYear: 2026,
        email: 'devansh.a@acropolis.in',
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
        rollNo: '0832CS221054',
        collegeName: 'Chameli Devi Group of Institutions',
        branch: 'CSE',
        cgpa: 9.05,
        backlogs: 0,
        backlogVerifiedByTpo: true,
        graduationYear: 2026,
        email: 'shreya.h@cdgi.edu.in',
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
        rollNo: '0832IT221019',
        collegeName: 'Chameli Devi Group of Institutions',
        branch: 'IT',
        cgpa: 8.30,
        backlogs: 0,
        backlogVerifiedByTpo: true,
        graduationYear: 2026,
        email: 'aditya.k@cdgi.edu.in',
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
        rollNo: '22OUCS088',
        collegeName: 'Oriental University',
        branch: 'CSE',
        cgpa: 8.68,
        backlogs: 0,
        backlogVerifiedByTpo: true,
        graduationYear: 2026,
        email: 'pranav.j@orientaluniversity.in',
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
        rollNo: '22BGICS112',
        collegeName: 'Bansal Group of Institutes',
        branch: 'CSE',
        cgpa: 9.21,
        backlogs: 0,
        backlogVerifiedByTpo: true,
        graduationYear: 2026,
        email: 'ishaan.b@bgibhopal.com',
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
    },
    {
        id: 'app-10',
        driveId: 'drv-402',
        studentId: 'STU-2026-601',
        studentName: 'Tanvi Saxena',
        rollNo: '22SGCS041',
        collegeName: 'SCOPE Global Skills University',
        branch: 'CSE',
        cgpa: 8.61,
        backlogs: 0,
        backlogVerifiedByTpo: true,
        graduationYear: 2026,
        email: 'tanvi.s@sgsuniversity.ac.in',
        phone: '+91 98931 22410',
        skills: [
            'React',
            'Java',
            'SQL'
        ],
        status: 'Offered',
        registeredAt: '2026-12-12T11:10:00Z',
        screeningScore: 91
    },
    {
        id: 'app-11',
        driveId: 'drv-401',
        studentId: 'STU-2026-701',
        studentName: 'Harshvardhan Patel',
        rollNo: '22SAGECS019',
        collegeName: 'SAGE University Indore',
        branch: 'CSE',
        cgpa: 8.48,
        backlogs: 0,
        backlogVerifiedByTpo: true,
        graduationYear: 2026,
        email: 'harsh.p@sageuniversity.in',
        phone: '+91 99812 33091',
        skills: [
            'Python',
            'Django',
            'PostgreSQL'
        ],
        status: 'Shortlisted',
        registeredAt: '2026-12-12T13:40:00Z',
        screeningScore: 86
    },
    {
        id: 'app-12',
        driveId: 'drv-402',
        studentId: 'STU-2026-801',
        studentName: 'Niharika Chouhan',
        rollNo: '22MGICS027',
        collegeName: 'Malwa Group of Institutes',
        branch: 'CSE',
        cgpa: 8.18,
        backlogs: 0,
        backlogVerifiedByTpo: true,
        graduationYear: 2026,
        email: 'niharika.c@malwa.edu.in',
        phone: '+91 97419 11022',
        skills: [
            'Java',
            'SQL',
            'HTML/CSS'
        ],
        status: 'Screening Passed',
        registeredAt: '2026-12-13T10:00:00Z',
        screeningScore: 82
    },
    {
        id: 'app-13',
        driveId: 'drv-401',
        studentId: 'STU-2026-602',
        studentName: 'Aarav Chaturvedi',
        fatherName: 'Manish Chaturvedi',
        rollNo: '22SGSUCS011',
        collegeName: 'SCOPE Global Skills University',
        branch: 'CSE',
        semester: 7,
        cgpa: 8.91,
        hasActiveBacklogs: false,
        backlogs: 0,
        backlogVerifiedByTpo: true,
        graduationYear: 2026,
        email: 'aarav.c@sgsuniversity.ac.in',
        phone: '+91 98931 10294',
        skills: [
            'Java',
            'Spring Boot',
            'React',
            'SQL'
        ],
        status: 'Shortlisted',
        registeredAt: '2026-12-13T10:30:00Z',
        screeningScore: 88,
        proctoringViolations: 0
    },
    {
        id: 'app-14',
        driveId: 'drv-402',
        studentId: 'STU-2026-603',
        studentName: 'Priyanshi Dubey',
        fatherName: 'Ramesh Dubey',
        rollNo: '22SGSUIT027',
        collegeName: 'SCOPE Global Skills University',
        branch: 'IT',
        semester: 7,
        cgpa: 8.46,
        hasActiveBacklogs: false,
        backlogs: 0,
        backlogVerifiedByTpo: true,
        graduationYear: 2026,
        email: 'priyanshi.d@sgsuniversity.ac.in',
        phone: '+91 98932 55410',
        skills: [
            'Python',
            'Django',
            'PostgreSQL',
            'AWS'
        ],
        status: 'Screening Passed',
        registeredAt: '2026-12-13T11:15:00Z',
        screeningScore: 78,
        proctoringViolations: 1,
        voiceWarnings: 1,
        violationLogs: [
            '11:24:10 AM: High voice/noise detected (65 dB > 62 dB limit)'
        ]
    },
    {
        id: 'app-15',
        driveId: 'drv-401',
        studentId: 'STU-2026-604',
        studentName: 'Harshit Rajput',
        fatherName: 'Vikram Rajput',
        rollNo: '22SGSUEC042',
        collegeName: 'SCOPE Global Skills University',
        branch: 'ECE',
        semester: 7,
        cgpa: 7.82,
        hasActiveBacklogs: true,
        backlogs: 1,
        backlogVerifiedByTpo: false,
        graduationYear: 2026,
        email: 'harshit.r@sgsuniversity.ac.in',
        phone: '+91 98933 77812',
        skills: [
            'C',
            'Embedded Systems',
            'SQL'
        ],
        status: 'Registered',
        registeredAt: '2026-12-13T12:00:00Z'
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
        actorName: 'Sneha Iyer (Head of Institute)',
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
    async updateApplicationStatus (appId, status, screeningScore, auditLog, proctoring) {
        try {
            const res = await fetchWithTimeout(`/api/applications/${appId}/status`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    status,
                    screeningScore,
                    auditLog,
                    ...proctoring ? {
                        proctoringViolations: proctoring.totalViolations,
                        tabWarnings: proctoring.tabWarnings,
                        voiceWarnings: proctoring.voiceWarnings,
                        fullscreenWarnings: proctoring.fullscreenWarnings,
                        violationLogs: proctoring.violationLogs
                    } : {}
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
    "canViewFullCorporateDetails",
    ()=>canViewFullCorporateDetails,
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
function isCompanyNameVisible(drive, role, applications, currentStudentId, subRole) {
    if (role === 'admin') {
        return {
            visible: true,
            reason: 'Admin Full Access'
        };
    }
    if (role === 'manager') {
        const isOm = subRole === 'OM' || subRole === 'Operation Manager';
        if (isOm) {
            if (drive.visibleToOm === true) {
                return {
                    visible: true,
                    reason: 'Admin Granted Operation Manager Visibility'
                };
            }
            return {
                visible: false,
                reason: 'Level 0 Masked · Restricted by Admin for Operation Manager'
            };
        }
        if (drive.visibleToManager === true) {
            return {
                visible: true,
                reason: 'Admin Granted Head of Institute Visibility'
            };
        }
        return {
            visible: false,
            reason: 'Level 0 Masked · Restricted by Admin for Head of Institute'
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
    return role === 'admin';
}
function canViewFullCorporateDetails(drive, role, subRole) {
    if (role === 'admin' || role === 'company') return true;
    if (role === 'student') return false;
    if (drive.maskLevel < 3) return false;
    if (role === 'tpo') return drive.isDisplayedToTpo;
    if (role === 'manager') {
        const isOm = subRole === 'OM' || subRole === 'Operation Manager';
        return isOm ? drive.visibleToOm === true : drive.visibleToManager === true;
    }
    return false;
}
function getDisplayCompanyName(drive, role, applications, currentStudentId, subRole) {
    const { visible } = isCompanyNameVisible(drive, role, applications, currentStudentId, subRole);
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
})]})(),"[project]/src/App.tsx [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

var e = new Error("Could not parse module '[project]/src/App.tsx'\n\nExpected a semicolon");
e.code = 'MODULE_UNPARSABLE';
throw e;
}),"[project]/src/App.tsx [app-client] (ecmascript, next/dynamic entry)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/App.tsx [app-client] (ecmascript)"));
})]);

//# sourceMappingURL=src_0bhg58gjsfko0._.js.map