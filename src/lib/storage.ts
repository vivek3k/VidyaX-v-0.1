import { User, SkillExchangeRequest, JobPosting, JobApplication, Feedback, Connection, LearningProgress, StartupNote } from './types';

const STORAGE_KEYS = {
  USERS: 'vidyax_users',
  CURRENT_USER: 'vidyax_current_user',
  SKILL_REQUESTS: 'vidyax_skill_requests',
  JOB_POSTINGS: 'vidyax_job_postings',
  JOB_APPLICATIONS: 'vidyax_job_applications',
  FEEDBACK: 'vidyax_feedback',
  CONNECTIONS: 'vidyax_connections',
  LEARNING_PROGRESS: 'vidyax_learning_progress',
  STARTUP_NOTES: 'vidyax_startup_notes',
};

// Users
export const getUsers = (): User[] => {
  const users = localStorage.getItem(STORAGE_KEYS.USERS);
  return users ? JSON.parse(users) : [];
};

export const saveUser = (user: User): void => {
  const users = getUsers();
  users.push(user);
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
};

export const updateUser = (userId: string, updates: Partial<User>): void => {
  const users = getUsers();
  const index = users.findIndex(u => u.id === userId);
  if (index !== -1) {
    users[index] = { ...users[index], ...updates };
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }
};

export const getUserById = (userId: string): User | undefined => {
  return getUsers().find(u => u.id === userId);
};

// Current User Session
export const getCurrentUser = (): User | null => {
  const user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return user ? JSON.parse(user) : null;
};

export const setCurrentUser = (user: User | null): void => {
  if (user) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }
};

// Skill Exchange Requests
export const getSkillRequests = (): SkillExchangeRequest[] => {
  const requests = localStorage.getItem(STORAGE_KEYS.SKILL_REQUESTS);
  return requests ? JSON.parse(requests) : [];
};

export const saveSkillRequest = (request: SkillExchangeRequest): void => {
  const requests = getSkillRequests();
  requests.push(request);
  localStorage.setItem(STORAGE_KEYS.SKILL_REQUESTS, JSON.stringify(requests));
};

export const updateSkillRequest = (requestId: string, updates: Partial<SkillExchangeRequest>): void => {
  const requests = getSkillRequests();
  const index = requests.findIndex(r => r.id === requestId);
  if (index !== -1) {
    requests[index] = { ...requests[index], ...updates };
    localStorage.setItem(STORAGE_KEYS.SKILL_REQUESTS, JSON.stringify(requests));
  }
};

// Job Postings
export const getJobPostings = (): JobPosting[] => {
  const jobs = localStorage.getItem(STORAGE_KEYS.JOB_POSTINGS);
  return jobs ? JSON.parse(jobs) : [];
};

export const saveJobPosting = (job: JobPosting): void => {
  const jobs = getJobPostings();
  jobs.push(job);
  localStorage.setItem(STORAGE_KEYS.JOB_POSTINGS, JSON.stringify(jobs));
};

// Job Applications
export const getJobApplications = (): JobApplication[] => {
  const applications = localStorage.getItem(STORAGE_KEYS.JOB_APPLICATIONS);
  return applications ? JSON.parse(applications) : [];
};

export const saveJobApplication = (application: JobApplication): void => {
  const applications = getJobApplications();
  applications.push(application);
  localStorage.setItem(STORAGE_KEYS.JOB_APPLICATIONS, JSON.stringify(applications));
};

export const updateJobApplication = (appId: string, updates: Partial<JobApplication>): void => {
  const applications = getJobApplications();
  const index = applications.findIndex(a => a.id === appId);
  if (index !== -1) {
    applications[index] = { ...applications[index], ...updates };
    localStorage.setItem(STORAGE_KEYS.JOB_APPLICATIONS, JSON.stringify(applications));
  }
};

// Feedback
export const getFeedback = (): Feedback[] => {
  const feedback = localStorage.getItem(STORAGE_KEYS.FEEDBACK);
  return feedback ? JSON.parse(feedback) : [];
};

export const saveFeedback = (feedback: Feedback): void => {
  const allFeedback = getFeedback();
  allFeedback.push(feedback);
  localStorage.setItem(STORAGE_KEYS.FEEDBACK, JSON.stringify(allFeedback));
};

// Connections
export const getConnections = (): Connection[] => {
  const connections = localStorage.getItem(STORAGE_KEYS.CONNECTIONS);
  return connections ? JSON.parse(connections) : [];
};

export const saveConnection = (connection: Connection): void => {
  const connections = getConnections();
  connections.push(connection);
  localStorage.setItem(STORAGE_KEYS.CONNECTIONS, JSON.stringify(connections));
};

export const updateConnection = (connectionId: string, updates: Partial<Connection>): void => {
  const connections = getConnections();
  const index = connections.findIndex(c => c.id === connectionId);
  if (index !== -1) {
    connections[index] = { ...connections[index], ...updates };
    localStorage.setItem(STORAGE_KEYS.CONNECTIONS, JSON.stringify(connections));
  }
};

// Learning Progress
export const getLearningProgress = (userId: string): LearningProgress[] => {
  const progress = localStorage.getItem(STORAGE_KEYS.LEARNING_PROGRESS);
  const allProgress: LearningProgress[] = progress ? JSON.parse(progress) : [];
  return allProgress.filter(p => p.userId === userId);
};

export const saveLearningProgress = (progress: LearningProgress): void => {
  const allProgress = localStorage.getItem(STORAGE_KEYS.LEARNING_PROGRESS);
  const progressArray: LearningProgress[] = allProgress ? JSON.parse(allProgress) : [];
  const existingIndex = progressArray.findIndex(p => p.userId === progress.userId && p.skill === progress.skill);
  
  if (existingIndex !== -1) {
    progressArray[existingIndex] = progress;
  } else {
    progressArray.push(progress);
  }
  
  localStorage.setItem(STORAGE_KEYS.LEARNING_PROGRESS, JSON.stringify(progressArray));
};

// Startup Notes
export const getStartupNotes = (startupUserId: string): StartupNote[] => {
  const notes = localStorage.getItem(STORAGE_KEYS.STARTUP_NOTES);
  const allNotes: StartupNote[] = notes ? JSON.parse(notes) : [];
  return allNotes.filter(n => n.startupUserId === startupUserId);
};

export const saveStartupNote = (note: StartupNote): void => {
  const notes = getStartupNotes(note.startupUserId);
  const existingIndex = notes.findIndex(n => n.targetUserId === note.targetUserId && n.startupUserId === note.startupUserId);
  
  const allNotes = localStorage.getItem(STORAGE_KEYS.STARTUP_NOTES);
  const allNotesArray: StartupNote[] = allNotes ? JSON.parse(allNotes) : [];
  
  if (existingIndex !== -1) {
    const globalIndex = allNotesArray.findIndex(n => n.id === notes[existingIndex].id);
    allNotesArray[globalIndex] = note;
  } else {
    allNotesArray.push(note);
  }
  
  localStorage.setItem(STORAGE_KEYS.STARTUP_NOTES, JSON.stringify(allNotesArray));
};

export const deleteUser = (userId: string): void => {
  const users = getUsers().filter(u => u.id !== userId);
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
};
