import { create } from 'zustand';
import { User, UserRole, JobSeeker, Recruiter } from '@/types';

interface AuthState {
  user: User | null;
  jobSeekerProfile: JobSeeker | null;
  recruiterProfile: Recruiter | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isOnboarded: boolean;
  selectedRole: UserRole | null;
  
  // Actions
  setUser: (user: User | null) => void;
  setJobSeekerProfile: (profile: JobSeeker | null) => void;
  setRecruiterProfile: (profile: Recruiter | null) => void;
  setSelectedRole: (role: UserRole) => void;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (data: SignupData) => Promise<boolean>;
  logout: () => void;
  completeProfile: (data: ProfileData) => Promise<boolean>;
  setOnboarded: (value: boolean) => void;
}

interface SignupData {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: UserRole;
}

interface ProfileData {
  headline?: string;
  bio?: string;
  skills?: string[];
  location?: string;
  expectedSalary?: { min: number; max: number; currency: string };
  industry?: string;
  companyName?: string;
  companySize?: string;
  websiteUrl?: string;
}

// Mock user data
const mockJobSeeker: User = {
  id: 'js-001',
  name: 'Alex Johnson',
  email: 'alex.johnson@email.com',
  phone: '+1 555-0123',
  role: 'jobSeeker',
  avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  createdAt: new Date('2024-01-15'),
  isVerified: true,
};

const mockJobSeekerProfile: JobSeeker = {
  userId: 'js-001',
  headline: 'Senior Full Stack Developer',
  bio: 'Passionate developer with 5+ years of experience building scalable web applications. Specialized in React, Node.js, and cloud technologies.',
  skills: ['React', 'Node.js', 'TypeScript', 'AWS', 'PostgreSQL', 'GraphQL', 'Docker', 'Kubernetes'],
  experience: [
    {
      id: 'exp-1',
      company: 'TechCorp Inc.',
      position: 'Senior Software Engineer',
      startDate: '2022-03',
      endDate: null,
      isCurrent: true,
      description: 'Leading frontend development team, building scalable React applications.',
      location: 'San Francisco, CA',
    },
    {
      id: 'exp-2',
      company: 'StartupXYZ',
      position: 'Full Stack Developer',
      startDate: '2019-06',
      endDate: '2022-02',
      isCurrent: false,
      description: 'Built end-to-end features for a SaaS platform serving 10k+ users.',
      location: 'Remote',
    },
  ],
  education: [
    {
      id: 'edu-1',
      institution: 'Stanford University',
      degree: 'Bachelor of Science',
      field: 'Computer Science',
      startDate: '2015-09',
      endDate: '2019-05',
      isCurrent: false,
    },
  ],
  resumeUrl: 'https://example.com/resume.pdf',
  location: 'San Francisco, CA',
  expectedSalary: { min: 150000, max: 200000, currency: 'USD' },
  industry: 'Technology',
  portfolioLinks: ['https://github.com/alexj', 'https://alexjohnson.dev'],
  availability: 'two_weeks',
  jobType: ['full_time', 'remote'],
};

const mockRecruiter: User = {
  id: 'rec-001',
  name: 'Sarah Mitchell',
  email: 'sarah@innovatetech.com',
  phone: '+1 555-0456',
  role: 'recruiter',
  avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
  createdAt: new Date('2023-09-20'),
  isVerified: true,
};

const mockRecruiterProfile: Recruiter = {
  userId: 'rec-001',
  companyName: 'InnovateTech Solutions',
  companyLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200',
  companySize: '51-200',
  industry: 'Technology',
  bio: 'InnovateTech Solutions is a leading software development company focused on building cutting-edge AI and machine learning solutions for enterprise clients.',
  websiteUrl: 'https://innovatetech.com',
  location: 'New York, NY',
  verificationStatus: 'verified',
  foundedYear: 2018,
};

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  jobSeekerProfile: null,
  recruiterProfile: null,
  isAuthenticated: false,
  isLoading: false,
  isOnboarded: false,
  selectedRole: null,

  setUser: (user) => set({ user, isAuthenticated: !!user }),
  
  setJobSeekerProfile: (profile) => set({ jobSeekerProfile: profile }),
  
  setRecruiterProfile: (profile) => set({ recruiterProfile: profile }),
  
  setSelectedRole: (role) => set({ selectedRole: role }),

  login: async (email: string, password: string) => {
    set({ isLoading: true });
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    const { selectedRole } = get();
    
    if (selectedRole === 'jobSeeker') {
      set({
        user: mockJobSeeker,
        jobSeekerProfile: mockJobSeekerProfile,
        isAuthenticated: true,
        isLoading: false,
        isOnboarded: true,
      });
    } else {
      set({
        user: mockRecruiter,
        recruiterProfile: mockRecruiterProfile,
        isAuthenticated: true,
        isLoading: false,
        isOnboarded: true,
      });
    }
    
    return true;
  },

  signup: async (data: SignupData) => {
    set({ isLoading: true });
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: data.name,
      email: data.email,
      phone: data.phone,
      role: data.role,
      avatar: data.role === 'jobSeeker' 
        ? 'https://randomuser.me/api/portraits/men/75.jpg'
        : 'https://randomuser.me/api/portraits/women/68.jpg',
      createdAt: new Date(),
      isVerified: false,
    };
    
    set({
      user: newUser,
      isAuthenticated: true,
      isLoading: false,
      isOnboarded: false,
    });
    
    return true;
  },

  logout: () => {
    set({
      user: null,
      jobSeekerProfile: null,
      recruiterProfile: null,
      isAuthenticated: false,
      isOnboarded: false,
      selectedRole: null,
    });
  },

  completeProfile: async (data: ProfileData) => {
    set({ isLoading: true });
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    const { user } = get();
    
    if (user?.role === 'jobSeeker') {
      const profile: JobSeeker = {
        userId: user.id,
        headline: data.headline || '',
        bio: data.bio || '',
        skills: data.skills || [],
        experience: [],
        education: [],
        resumeUrl: null,
        location: data.location || '',
        expectedSalary: data.expectedSalary || { min: 0, max: 0, currency: 'USD' },
        industry: data.industry || '',
        portfolioLinks: [],
        availability: 'negotiable',
        jobType: ['full_time'],
      };
      set({ jobSeekerProfile: profile, isOnboarded: true, isLoading: false });
    } else {
      const profile: Recruiter = {
        userId: user!.id,
        companyName: data.companyName || '',
        companyLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200',
        companySize: (data.companySize as Recruiter['companySize']) || '1-10',
        industry: data.industry || '',
        bio: data.bio || '',
        websiteUrl: data.websiteUrl || '',
        location: data.location || '',
        verificationStatus: 'pending',
        foundedYear: new Date().getFullYear(),
      };
      set({ recruiterProfile: profile, isOnboarded: true, isLoading: false });
    }
    
    return true;
  },

  setOnboarded: (value) => set({ isOnboarded: value }),
}));