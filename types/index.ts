export type UserRole = 'jobSeeker' | 'recruiter';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar: string;
  createdAt: Date;
  isVerified: boolean;
}

export interface JobSeeker {
  userId: string;
  headline: string;
  bio: string;
  skills: string[];
  experience: Experience[];
  education: Education[];
  resumeUrl: string | null;
  location: string;
  expectedSalary: {
    min: number;
    max: number;
    currency: string;
  };
  industry: string;
  portfolioLinks: string[];
  availability: 'immediate' | 'two_weeks' | 'one_month' | 'negotiable';
  jobType: ('full_time' | 'part_time' | 'contract' | 'remote')[];
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
  description: string;
  location: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
}

export interface Recruiter {
  userId: string;
  companyName: string;
  companyLogo: string;
  companySize: '1-10' | '11-50' | '51-200' | '201-500' | '500+';
  industry: string;
  bio: string;
  websiteUrl: string;
  location: string;
  verificationStatus: 'pending' | 'verified' | 'rejected';
  foundedYear: number;
}

export interface Job {
  id: string;
  recruiterId: string;
  recruiter?: Recruiter;
  title: string;
  description: string;
  requirements: string[];
  benefits: string[];
  location: string;
  isRemote: boolean;
  salaryMin: number;
  salaryMax: number;
  currency: string;
  industry: string;
  experienceLevel: 'entry' | 'mid' | 'senior' | 'executive';
  jobType: 'full_time' | 'part_time' | 'contract' | 'internship';
  skills: string[];
  applicantCount: number;
  viewCount: number;
  createdAt: Date;
  expiresAt: Date;
  status: 'active' | 'closed' | 'draft';
  isFeatured: boolean;
}

export type ApplicationStatus = 
  | 'applied'
  | 'viewed'
  | 'shortlisted'
  | 'interview_scheduled'
  | 'rejected'
  | 'offered'
  | 'accepted'
  | 'withdrawn';

export interface Application {
  id: string;
  jobId: string;
  job?: Job;
  jobSeekerId: string;
  jobSeeker?: User & { profile: JobSeeker };
  recruiterId: string;
  status: ApplicationStatus;
  appliedAt: Date;
  updatedAt: Date;
  recruiterNote: string | null;
  interviewDate: Date | null;
  coverLetter: string | null;
}

export interface Message {
  id: string;
  senderId: string;
  recipientId: string;
  conversationId: string;
  text: string;
  timestamp: Date;
  readAt: Date | null;
  attachments: Attachment[];
}

export interface Attachment {
  id: string;
  type: 'image' | 'document' | 'resume';
  url: string;
  name: string;
  size: number;
}

export interface Conversation {
  id: string;
  participantIds: string[];
  participants: User[];
  lastMessage: Message | null;
  lastMessageTime: Date;
  unreadCount: number;
  jobId?: string;
  job?: Job;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'application' | 'message' | 'status_update' | 'job_match' | 'reminder';
  title: string;
  body: string;
  data: Record<string, any>;
  readAt: Date | null;
  createdAt: Date;
}

export interface Filter {
  location?: string;
  industry?: string;
  experienceLevel?: string[];
  jobType?: string[];
  salaryMin?: number;
  salaryMax?: number;
  skills?: string[];
  isRemote?: boolean;
}