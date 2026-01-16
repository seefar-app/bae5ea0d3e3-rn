import { create } from 'zustand';
import { Job, Application, Message, Conversation, Notification, Filter, User, JobSeeker, Recruiter } from '@/types';

interface AppState {
  // Jobs
  jobs: Job[];
  featuredJobs: Job[];
  savedJobs: string[];
  currentJob: Job | null;
  jobFilters: Filter;
  
  // Applications
  applications: Application[];
  currentApplication: Application | null;
  
  // Messages
  conversations: Conversation[];
  messages: Record<string, Message[]>;
  currentConversation: Conversation | null;
  
  // Notifications
  notifications: Notification[];
  unreadNotificationCount: number;
  
  // Candidates (for recruiters)
  candidates: (User & { profile: JobSeeker })[];
  savedCandidates: string[];
  
  // UI State
  isLoading: boolean;
  searchQuery: string;
  
  // Actions
  setJobs: (jobs: Job[]) => void;
  setCurrentJob: (job: Job | null) => void;
  toggleSaveJob: (jobId: string) => void;
  setJobFilters: (filters: Filter) => void;
  applyToJob: (jobId: string, coverLetter?: string) => Promise<boolean>;
  
  setApplications: (applications: Application[]) => void;
  updateApplicationStatus: (id: string, status: Application['status']) => void;
  
  setConversations: (conversations: Conversation[]) => void;
  setCurrentConversation: (conversation: Conversation | null) => void;
  sendMessage: (conversationId: string, text: string) => void;
  markConversationAsRead: (conversationId: string) => void;
  
  setNotifications: (notifications: Notification[]) => void;
  markNotificationAsRead: (id: string) => void;
  
  setCandidates: (candidates: (User & { profile: JobSeeker })[]) => void;
  toggleSaveCandidate: (candidateId: string) => void;
  
  setSearchQuery: (query: string) => void;
  setLoading: (loading: boolean) => void;
  
  // Initialize mock data
  initializeMockData: () => void;
}

// Mock recruiters for jobs
const mockRecruiters: Recruiter[] = [
  {
    userId: 'rec-001',
    companyName: 'InnovateTech Solutions',
    companyLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200',
    companySize: '51-200',
    industry: 'Technology',
    bio: 'Leading software development company',
    websiteUrl: 'https://innovatetech.com',
    location: 'New York, NY',
    verificationStatus: 'verified',
    foundedYear: 2018,
  },
  {
    userId: 'rec-002',
    companyName: 'DataFlow Analytics',
    companyLogo: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=200',
    companySize: '201-500',
    industry: 'Data Science',
    bio: 'AI-powered analytics platform',
    websiteUrl: 'https://dataflow.io',
    location: 'San Francisco, CA',
    verificationStatus: 'verified',
    foundedYear: 2016,
  },
  {
    userId: 'rec-003',
    companyName: 'CloudNine Systems',
    companyLogo: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=200',
    companySize: '11-50',
    industry: 'Cloud Computing',
    bio: 'Next-gen cloud infrastructure',
    websiteUrl: 'https://cloudnine.tech',
    location: 'Seattle, WA',
    verificationStatus: 'verified',
    foundedYear: 2020,
  },
  {
    userId: 'rec-004',
    companyName: 'FinTech Pro',
    companyLogo: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=200',
    companySize: '500+',
    industry: 'Finance',
    bio: 'Revolutionizing digital payments',
    websiteUrl: 'https://fintechpro.com',
    location: 'Boston, MA',
    verificationStatus: 'verified',
    foundedYear: 2015,
  },
];

const mockJobs: Job[] = [
  {
    id: 'job-001',
    recruiterId: 'rec-001',
    recruiter: mockRecruiters[0],
    title: 'Senior React Developer',
    description: 'We are looking for an experienced React developer to join our frontend team. You will be responsible for building high-performance web applications using React, TypeScript, and modern frontend technologies.\n\nAs a Senior React Developer, you will:\n• Lead the development of our customer-facing web applications\n• Mentor junior developers and conduct code reviews\n• Collaborate with designers and backend engineers\n• Optimize application performance and user experience',
    requirements: ['5+ years React experience', 'TypeScript proficiency', 'State management (Redux/Zustand)', 'Testing (Jest, RTL)', 'CI/CD experience'],
    benefits: ['Competitive salary', 'Remote work', 'Health insurance', 'Stock options', '401k matching', 'Unlimited PTO'],
    location: 'New York, NY',
    isRemote: true,
    salaryMin: 150000,
    salaryMax: 200000,
    currency: 'USD',
    industry: 'Technology',
    experienceLevel: 'senior',
    jobType: 'full_time',
    skills: ['React', 'TypeScript', 'Node.js', 'GraphQL', 'AWS'],
    applicantCount: 45,
    viewCount: 1250,
    createdAt: new Date('2024-11-20'),
    expiresAt: new Date('2025-01-20'),
    status: 'active',
    isFeatured: true,
  },
  {
    id: 'job-002',
    recruiterId: 'rec-002',
    recruiter: mockRecruiters[1],
    title: 'Machine Learning Engineer',
    description: 'Join our AI team to build cutting-edge machine learning models. You will work on natural language processing, computer vision, and predictive analytics projects.\n\nResponsibilities:\n• Design and implement ML pipelines\n• Train and deploy models at scale\n• Research and implement state-of-the-art algorithms\n• Collaborate with data scientists and engineers',
    requirements: ['MS/PhD in CS or related field', 'Python expertise', 'TensorFlow/PyTorch', 'Cloud ML platforms', 'Research experience'],
    benefits: ['$180k-$250k base', 'Research budget', 'Conference attendance', 'Equity package', 'Flexible hours'],
    location: 'San Francisco, CA',
    isRemote: false,
    salaryMin: 180000,
    salaryMax: 250000,
    currency: 'USD',
    industry: 'Technology',
    experienceLevel: 'senior',
    jobType: 'full_time',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'NLP', 'Computer Vision', 'MLOps'],
    applicantCount: 89,
    viewCount: 2340,
    createdAt: new Date('2024-11-18'),
    expiresAt: new Date('2025-01-18'),
    status: 'active',
    isFeatured: true,
  },
  {
    id: 'job-003',
    recruiterId: 'rec-003',
    recruiter: mockRecruiters[2],
    title: 'DevOps Engineer',
    description: 'We need a skilled DevOps engineer to help us scale our cloud infrastructure. You will work with Kubernetes, Terraform, and AWS services.\n\nWhat you will do:\n• Build and maintain CI/CD pipelines\n• Manage Kubernetes clusters\n• Implement infrastructure as code\n• Monitor and optimize system performance',
    requirements: ['3+ years DevOps experience', 'Kubernetes certification preferred', 'AWS/GCP expertise', 'Terraform/Ansible', 'Scripting (Python/Bash)'],
    benefits: ['Remote-first culture', 'Learning stipend', 'Home office budget', 'Quarterly bonuses'],
    location: 'Seattle, WA',
    isRemote: true,
    salaryMin: 130000,
    salaryMax: 180000,
    currency: 'USD',
    industry: 'Technology',
    experienceLevel: 'mid',
    jobType: 'full_time',
    skills: ['Kubernetes', 'AWS', 'Terraform', 'Docker', 'CI/CD', 'Python'],
    applicantCount: 67,
    viewCount: 890,
    createdAt: new Date('2024-11-22'),
    expiresAt: new Date('2025-01-22'),
    status: 'active',
    isFeatured: false,
  },
  {
    id: 'job-004',
    recruiterId: 'rec-004',
    recruiter: mockRecruiters[3],
    title: 'Product Manager - Payments',
    description: 'Lead product strategy for our payment processing platform. You will define the roadmap, work with engineering teams, and drive product growth.\n\nKey responsibilities:\n• Define product vision and strategy\n• Prioritize features based on customer needs\n• Analyze market trends and competition\n• Drive cross-functional collaboration',
    requirements: ['5+ years PM experience', 'Fintech background', 'Data-driven decision making', 'Technical understanding', 'Excellent communication'],
    benefits: ['Base + bonus', 'Equity', 'Premium healthcare', 'Parental leave', 'Gym membership'],
    location: 'Boston, MA',
    isRemote: false,
    salaryMin: 160000,
    salaryMax: 220000,
    currency: 'USD',
    industry: 'Finance',
    experienceLevel: 'senior',
    jobType: 'full_time',
    skills: ['Product Management', 'Fintech', 'Agile', 'Data Analysis', 'Strategy'],
    applicantCount: 34,
    viewCount: 567,
    createdAt: new Date('2024-11-25'),
    expiresAt: new Date('2025-01-25'),
    status: 'active',
    isFeatured: true,
  },
  {
    id: 'job-005',
    recruiterId: 'rec-001',
    recruiter: mockRecruiters[0],
    title: 'UX Designer',
    description: 'Create beautiful, intuitive user experiences for our suite of products. You will work closely with product and engineering teams.\n\nYou will:\n• Conduct user research and usability testing\n• Create wireframes, prototypes, and high-fidelity designs\n• Develop and maintain design systems\n• Advocate for user-centered design',
    requirements: ['4+ years UX experience', 'Figma expertise', 'Portfolio required', 'User research skills', 'Design systems experience'],
    benefits: ['Creative environment', 'Design tools budget', 'Remote flexibility', 'Professional development'],
    location: 'New York, NY',
    isRemote: true,
    salaryMin: 120000,
    salaryMax: 160000,
    currency: 'USD',
    industry: 'Technology',
    experienceLevel: 'mid',
    jobType: 'full_time',
    skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems', 'Interaction Design'],
    applicantCount: 78,
    viewCount: 1120,
    createdAt: new Date('2024-11-21'),
    expiresAt: new Date('2025-01-21'),
    status: 'active',
    isFeatured: false,
  },
  {
    id: 'job-006',
    recruiterId: 'rec-002',
    recruiter: mockRecruiters[1],
    title: 'Data Engineer',
    description: 'Build robust data pipelines and infrastructure to support our analytics platform.\n\nResponsibilities:\n• Design and implement data pipelines\n• Optimize data warehouse performance\n• Ensure data quality and governance\n• Support data science team needs',
    requirements: ['3+ years data engineering', 'SQL mastery', 'Python/Scala', 'Spark/Flink experience', 'Cloud data platforms'],
    benefits: ['Competitive pay', 'Annual bonus', 'Learning budget', 'Remote options'],
    location: 'San Francisco, CA',
    isRemote: true,
    salaryMin: 140000,
    salaryMax: 190000,
    currency: 'USD',
    industry: 'Technology',
    experienceLevel: 'mid',
    jobType: 'full_time',
    skills: ['Python', 'SQL', 'Spark', 'Airflow', 'Snowflake', 'AWS'],
    applicantCount: 56,
    viewCount: 780,
    createdAt: new Date('2024-11-23'),
    expiresAt: new Date('2025-01-23'),
    status: 'active',
    isFeatured: false,
  },
];

const mockCandidates: (User & { profile: JobSeeker })[] = [
  {
    id: 'js-002',
    name: 'Emily Chen',
    email: 'emily.chen@email.com',
    phone: '+1 555-0234',
    role: 'jobSeeker',
    avatar: 'https://randomuser.me/api/portraits/women/28.jpg',
    createdAt: new Date('2024-02-10'),
    isVerified: true,
    profile: {
      userId: 'js-002',
      headline: 'Full Stack Engineer | React & Node.js',
      bio: 'Experienced full stack developer passionate about building scalable applications. Strong background in JavaScript ecosystem and cloud technologies.',
      skills: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'AWS', 'Docker'],
      experience: [
        {
          id: 'exp-1',
          company: 'WebFlow Inc.',
          position: 'Full Stack Engineer',
          startDate: '2021-01',
          endDate: null,
          isCurrent: true,
          description: 'Building and maintaining core platform features.',
          location: 'Remote',
        },
      ],
      education: [
        {
          id: 'edu-1',
          institution: 'MIT',
          degree: 'Bachelor of Science',
          field: 'Computer Science',
          startDate: '2016-09',
          endDate: '2020-05',
          isCurrent: false,
        },
      ],
      resumeUrl: 'https://example.com/resume.pdf',
      location: 'Boston, MA',
      expectedSalary: { min: 140000, max: 180000, currency: 'USD' },
      industry: 'Technology',
      portfolioLinks: ['https://github.com/emilychen'],
      availability: 'two_weeks',
      jobType: ['full_time', 'remote'],
    },
  },
  {
    id: 'js-003',
    name: 'Marcus Williams',
    email: 'marcus.w@email.com',
    phone: '+1 555-0345',
    role: 'jobSeeker',
    avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    createdAt: new Date('2024-01-25'),
    isVerified: true,
    profile: {
      userId: 'js-003',
      headline: 'Senior Backend Developer | Python & Go',
      bio: 'Backend specialist with 7+ years of experience. Expert in building high-performance APIs and microservices.',
      skills: ['Python', 'Go', 'PostgreSQL', 'Redis', 'gRPC', 'Kubernetes'],
      experience: [
        {
          id: 'exp-1',
          company: 'ScaleUp Tech',
          position: 'Senior Backend Developer',
          startDate: '2020-06',
          endDate: null,
          isCurrent: true,
          description: 'Leading backend architecture for fintech platform.',
          location: 'Chicago, IL',
        },
      ],
      education: [
        {
          id: 'edu-1',
          institution: 'Northwestern University',
          degree: 'Master of Science',
          field: 'Computer Engineering',
          startDate: '2014-09',
          endDate: '2016-05',
          isCurrent: false,
        },
      ],
      resumeUrl: 'https://example.com/resume.pdf',
      location: 'Chicago, IL',
      expectedSalary: { min: 160000, max: 210000, currency: 'USD' },
      industry: 'Technology',
      portfolioLinks: ['https://github.com/marcusw'],
      availability: 'immediate',
      jobType: ['full_time'],
    },
  },
  {
    id: 'js-004',
    name: 'Sophia Rodriguez',
    email: 'sophia.r@email.com',
    phone: '+1 555-0456',
    role: 'jobSeeker',
    avatar: 'https://randomuser.me/api/portraits/women/52.jpg',
    createdAt: new Date('2024-03-05'),
    isVerified: true,
    profile: {
      userId: 'js-004',
      headline: 'UX/UI Designer | Design Systems Expert',
      bio: 'Creative designer with a passion for building beautiful, user-centered interfaces. Experienced in design systems and accessibility.',
      skills: ['Figma', 'Sketch', 'Adobe XD', 'Prototyping', 'User Research', 'Design Systems'],
      experience: [
        {
          id: 'exp-1',
          company: 'DesignStudio',
          position: 'Senior UX Designer',
          startDate: '2019-03',
          endDate: null,
          isCurrent: true,
          description: 'Leading design initiatives for enterprise clients.',
          location: 'Los Angeles, CA',
        },
      ],
      education: [
        {
          id: 'edu-1',
          institution: 'ArtCenter College of Design',
          degree: 'Bachelor of Fine Arts',
          field: 'Interaction Design',
          startDate: '2014-09',
          endDate: '2018-05',
          isCurrent: false,
        },
      ],
      resumeUrl: 'https://example.com/resume.pdf',
      location: 'Los Angeles, CA',
      expectedSalary: { min: 130000, max: 170000, currency: 'USD' },
      industry: 'Design',
      portfolioLinks: ['https://dribbble.com/sophiar', 'https://behance.net/sophiar'],
      availability: 'one_month',
      jobType: ['full_time', 'contract', 'remote'],
    },
  },
  {
    id: 'js-005',
    name: 'David Kim',
    email: 'david.kim@email.com',
    phone: '+1 555-0567',
    role: 'jobSeeker',
    avatar: 'https://randomuser.me/api/portraits/men/67.jpg',
    createdAt: new Date('2024-02-28'),
    isVerified: true,
    profile: {
      userId: 'js-005',
      headline: 'Data Scientist | ML & AI Specialist',
      bio: 'Data scientist with expertise in machine learning and deep learning. Published researcher with industry experience.',
      skills: ['Python', 'TensorFlow', 'PyTorch', 'SQL', 'Spark', 'NLP', 'Computer Vision'],
      experience: [
        {
          id: 'exp-1',
          company: 'AI Research Lab',
          position: 'Data Scientist',
          startDate: '2021-08',
          endDate: null,
          isCurrent: true,
          description: 'Developing ML models for healthcare applications.',
          location: 'Seattle, WA',
        },
      ],
      education: [
        {
          id: 'edu-1',
          institution: 'University of Washington',
          degree: 'PhD',
          field: 'Machine Learning',
          startDate: '2017-09',
          endDate: '2021-06',
          isCurrent: false,
        },
      ],
      resumeUrl: 'https://example.com/resume.pdf',
      location: 'Seattle, WA',
      expectedSalary: { min: 180000, max: 240000, currency: 'USD' },
      industry: 'Technology',
      portfolioLinks: ['https://github.com/davidkim'],
      availability: 'negotiable',
      jobType: ['full_time', 'remote'],
    },
  },
];

const mockApplications: Application[] = [
  {
    id: 'app-001',
    jobId: 'job-001',
    job: mockJobs[0],
    jobSeekerId: 'js-001',
    recruiterId: 'rec-001',
    status: 'shortlisted',
    appliedAt: new Date('2024-11-22'),
    updatedAt: new Date('2024-11-25'),
    recruiterNote: 'Strong React experience, schedule interview.',
    interviewDate: new Date('2024-12-05'),
    coverLetter: 'I am excited to apply for this position...',
  },
  {
    id: 'app-002',
    jobId: 'job-002',
    job: mockJobs[1],
    jobSeekerId: 'js-001',
    recruiterId: 'rec-002',
    status: 'viewed',
    appliedAt: new Date('2024-11-23'),
    updatedAt: new Date('2024-11-24'),
    recruiterNote: null,
    interviewDate: null,
    coverLetter: null,
  },
  {
    id: 'app-003',
    jobId: 'job-005',
    job: mockJobs[4],
    jobSeekerId: 'js-001',
    recruiterId: 'rec-001',
    status: 'applied',
    appliedAt: new Date('2024-11-26'),
    updatedAt: new Date('2024-11-26'),
    recruiterNote: null,
    interviewDate: null,
    coverLetter: 'As a passionate designer...',
  },
];

const mockConversations: Conversation[] = [
  {
    id: 'conv-001',
    participantIds: ['js-001', 'rec-001'],
    participants: [
      {
        id: 'rec-001',
        name: 'Sarah Mitchell',
        email: 'sarah@innovatetech.com',
        phone: '+1 555-0456',
        role: 'recruiter',
        avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        createdAt: new Date(),
        isVerified: true,
      },
    ],
    lastMessage: {
      id: 'msg-003',
      senderId: 'rec-001',
      recipientId: 'js-001',
      conversationId: 'conv-001',
      text: 'Great! Let me know if you have any questions about the interview process.',
      timestamp: new Date('2024-11-26T14:30:00'),
      readAt: null,
      attachments: [],
    },
    lastMessageTime: new Date('2024-11-26T14:30:00'),
    unreadCount: 1,
    jobId: 'job-001',
    job: mockJobs[0],
  },
  {
    id: 'conv-002',
    participantIds: ['js-001', 'rec-002'],
    participants: [
      {
        id: 'rec-002',
        name: 'Michael Lee',
        email: 'michael@dataflow.io',
        phone: '+1 555-0789',
        role: 'recruiter',
        avatar: 'https://randomuser.me/api/portraits/men/55.jpg',
        createdAt: new Date(),
        isVerified: true,
      },
    ],
    lastMessage: {
      id: 'msg-005',
      senderId: 'js-001',
      recipientId: 'rec-002',
      conversationId: 'conv-002',
      text: 'Thank you for reviewing my application!',
      timestamp: new Date('2024-11-25T10:15:00'),
      readAt: new Date('2024-11-25T10:20:00'),
      attachments: [],
    },
    lastMessageTime: new Date('2024-11-25T10:15:00'),
    unreadCount: 0,
    jobId: 'job-002',
    job: mockJobs[1],
  },
];

const mockMessages: Record<string, Message[]> = {
  'conv-001': [
    {
      id: 'msg-001',
      senderId: 'rec-001',
      recipientId: 'js-001',
      conversationId: 'conv-001',
      text: 'Hi Alex! Thank you for applying to the Senior React Developer position. Your profile looks impressive!',
      timestamp: new Date('2024-11-25T09:00:00'),
      readAt: new Date('2024-11-25T09:30:00'),
      attachments: [],
    },
    {
      id: 'msg-002',
      senderId: 'js-001',
      recipientId: 'rec-001',
      conversationId: 'conv-001',
      text: 'Thank you so much! I am very excited about this opportunity. InnovateTech seems like a great company to work for.',
      timestamp: new Date('2024-11-25T10:00:00'),
      readAt: new Date('2024-11-25T10:05:00'),
      attachments: [],
    },
    {
      id: 'msg-003',
      senderId: 'rec-001',
      recipientId: 'js-001',
      conversationId: 'conv-001',
      text: 'Great! Let me know if you have any questions about the interview process.',
      timestamp: new Date('2024-11-26T14:30:00'),
      readAt: null,
      attachments: [],
    },
  ],
  'conv-002': [
    {
      id: 'msg-004',
      senderId: 'rec-002',
      recipientId: 'js-001',
      conversationId: 'conv-002',
      text: 'Hi Alex, I saw your application for the ML Engineer role. Can you tell me more about your experience with deep learning?',
      timestamp: new Date('2024-11-24T15:00:00'),
      readAt: new Date('2024-11-24T16:00:00'),
      attachments: [],
    },
    {
      id: 'msg-005',
      senderId: 'js-001',
      recipientId: 'rec-002',
      conversationId: 'conv-002',
      text: 'Thank you for reviewing my application!',
      timestamp: new Date('2024-11-25T10:15:00'),
      readAt: new Date('2024-11-25T10:20:00'),
      attachments: [],
    },
  ],
};

const mockNotifications: Notification[] = [
  {
    id: 'notif-001',
    userId: 'js-001',
    type: 'status_update',
    title: 'Application Shortlisted',
    body: 'Your application for Senior React Developer at InnovateTech has been shortlisted!',
    data: { applicationId: 'app-001', jobId: 'job-001' },
    readAt: null,
    createdAt: new Date('2024-11-25T12:00:00'),
  },
  {
    id: 'notif-002',
    userId: 'js-001',
    type: 'message',
    title: 'New Message',
    body: 'Sarah Mitchell from InnovateTech sent you a message',
    data: { conversationId: 'conv-001' },
    readAt: null,
    createdAt: new Date('2024-11-26T14:30:00'),
  },
  {
    id: 'notif-003',
    userId: 'js-001',
    type: 'job_match',
    title: 'New Job Match',
    body: 'We found a job that matches your skills: DevOps Engineer at CloudNine',
    data: { jobId: 'job-003' },
    readAt: new Date('2024-11-24T09:00:00'),
    createdAt: new Date('2024-11-23T18:00:00'),
  },
];

export const useStore = create<AppState>((set, get) => ({
  // Initial state
  jobs: [],
  featuredJobs: [],
  savedJobs: [],
  currentJob: null,
  jobFilters: {},
  applications: [],
  currentApplication: null,
  conversations: [],
  messages: {},
  currentConversation: null,
  notifications: [],
  unreadNotificationCount: 0,
  candidates: [],
  savedCandidates: [],
  isLoading: false,
  searchQuery: '',

  // Actions
  setJobs: (jobs) => {
    const featuredJobs = jobs.filter((j) => j.isFeatured);
    set({ jobs, featuredJobs });
  },

  setCurrentJob: (job) => set({ currentJob: job }),

  toggleSaveJob: (jobId) => {
    const { savedJobs } = get();
    const newSavedJobs = savedJobs.includes(jobId)
      ? savedJobs.filter((id) => id !== jobId)
      : [...savedJobs, jobId];
    set({ savedJobs: newSavedJobs });
  },

  setJobFilters: (filters) => set({ jobFilters: filters }),

  applyToJob: async (jobId, coverLetter) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const { jobs, applications } = get();
    const job = jobs.find((j) => j.id === jobId);
    if (!job) {
      set({ isLoading: false });
      return false;
    }

    const newApplication: Application = {
      id: `app-${Date.now()}`,
      jobId,
      job,
      jobSeekerId: 'js-001',
      recruiterId: job.recruiterId,
      status: 'applied',
      appliedAt: new Date(),
      updatedAt: new Date(),
      recruiterNote: null,
      interviewDate: null,
      coverLetter: coverLetter || null,
    };

    set({
      applications: [newApplication, ...applications],
      isLoading: false,
    });
    return true;
  },

  setApplications: (applications) => set({ applications }),

  updateApplicationStatus: (id, status) => {
    const { applications } = get();
    const updatedApplications = applications.map((app) =>
      app.id === id ? { ...app, status, updatedAt: new Date() } : app
    );
    set({ applications: updatedApplications });
  },

  setConversations: (conversations) => set({ conversations }),

  setCurrentConversation: (conversation) => set({ currentConversation: conversation }),

  sendMessage: (conversationId, text) => {
    const { messages, conversations } = get();
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      senderId: 'js-001',
      recipientId: 'rec-001',
      conversationId,
      text,
      timestamp: new Date(),
      readAt: null,
      attachments: [],
    };

    const conversationMessages = messages[conversationId] || [];
    const updatedMessages = {
      ...messages,
      [conversationId]: [...conversationMessages, newMessage],
    };

    const updatedConversations = conversations.map((conv) =>
      conv.id === conversationId
        ? { ...conv, lastMessage: newMessage, lastMessageTime: new Date() }
        : conv
    );

    set({ messages: updatedMessages, conversations: updatedConversations });
  },

  markConversationAsRead: (conversationId) => {
    const { conversations } = get();
    const updatedConversations = conversations.map((conv) =>
      conv.id === conversationId ? { ...conv, unreadCount: 0 } : conv
    );
    set({ conversations: updatedConversations });
  },

  setNotifications: (notifications) => {
    const unreadCount = notifications.filter((n) => !n.readAt).length;
    set({ notifications, unreadNotificationCount: unreadCount });
  },

  markNotificationAsRead: (id) => {
    const { notifications } = get();
    const updatedNotifications = notifications.map((notif) =>
      notif.id === id ? { ...notif, readAt: new Date() } : notif
    );
    const unreadCount = updatedNotifications.filter((n) => !n.readAt).length;
    set({ notifications: updatedNotifications, unreadNotificationCount: unreadCount });
  },

  setCandidates: (candidates) => set({ candidates }),

  toggleSaveCandidate: (candidateId) => {
    const { savedCandidates } = get();
    const newSavedCandidates = savedCandidates.includes(candidateId)
      ? savedCandidates.filter((id) => id !== candidateId)
      : [...savedCandidates, candidateId];
    set({ savedCandidates: newSavedCandidates });
  },

  setSearchQuery: (query) => set({ searchQuery: query }),

  setLoading: (loading) => set({ isLoading: loading }),

  initializeMockData: () => {
    set({
      jobs: mockJobs,
      featuredJobs: mockJobs.filter((j) => j.isFeatured),
      applications: mockApplications,
      conversations: mockConversations,
      messages: mockMessages,
      notifications: mockNotifications,
      unreadNotificationCount: mockNotifications.filter((n) => !n.readAt).length,
      candidates: mockCandidates,
    });
  },
}));