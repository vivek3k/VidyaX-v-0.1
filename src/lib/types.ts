export type UserRole = 'skill-exchange' | 'learn-only' | 'startup' | 'admin';

export interface User {
  id: string;
  email: string;
  password: string;
  role: UserRole;
  name: string;
  bio?: string;
  skills?: string[];
  certifications?: string[];
  resumeFileName?: string;
  resumeFileData?: string;
  createdAt: string;
  banned?: boolean;
  rating?: number;
  profileImage?: string;
  verified?: boolean;
  location?: string;
}

export interface SkillExchangeRequest {
  id: string;
  fromUserId: string;
  toUserId: string;
  skill: string;
  message: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  createdAt: string;
  completedAt?: string;
  roomLink?: string;
}

export interface Connection {
  id: string;
  users: [string, string];
  roomLink: string;
  createdAt: string;
  ratings?: {
    [userId: string]: number;
  };
}

export interface LearningProgress {
  userId: string;
  skill: string;
  progress: number;
  lastUpdated: string;
}

export interface StartupNote {
  id: string;
  startupUserId: string;
  targetUserId: string;
  note: string;
  shortlisted: boolean;
  createdAt: string;
}

export interface JobPosting {
  id: string;
  startupUserId: string;
  title: string;
  description: string;
  skillsRequired: string[];
  createdAt: string;
}

export interface JobApplication {
  id: string;
  jobId: string;
  userId: string;
  status: 'pending' | 'shortlisted' | 'rejected';
  createdAt: string;
}

export interface Feedback {
  id: string;
  userId: string;
  targetUserId?: string;
  message: string;
  type: 'feedback' | 'report';
  createdAt: string;
}
