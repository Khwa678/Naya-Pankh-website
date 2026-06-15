export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface VolunteerApplication {
  id: string;
  name: string;
  email: string;
  phone: string;
  skills: string[];
  availability: 'weekdays' | 'weekends' | 'flexible';
  motivation: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}

export interface InternshipApplication {
  id: string;
  internshipId: string;
  title: string;
  name: string;
  email: string;
  phone: string;
  education: string;
  resumeFileName: string;
  resumeUrl: string; // Base64 or mock local path to simulation file
  status: 'applied' | 'reviewing' | 'shortlisted' | 'rejected' | 'offered';
  createdAt: string;
}

export interface InternshipListing {
  id: string;
  title: string;
  department: string;
  duration: string; // e.g. "2 Months", "6 Months"
  type: 'remote' | 'onsite' | 'hybrid';
  description: string;
  requirements: string[];
  responsibilities: string[];
  openings: number;
}

export interface FundraiserEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  image: string;
  category: 'education' | 'environment' | 'empowerment' | 'welfare';
  capacity: number;
  registeredCount: number;
  tags: string[];
}

export interface EventRegistration {
  id: string;
  eventId: string;
  eventTitle: string;
  name: string;
  email: string;
  phone: string;
  tickets: number;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  image: string;
  author: string;
  category: 'Education' | 'Women Empowerment' | 'Environment' | 'Health & Welfare' | 'Inside NayePankh';
  tags: string[];
  readTime: string;
  publishedAt: string;
  likes: number;
  comments: Array<{
    author: string;
    content: string;
    date: string;
  }>;
}

export interface DonationRecord {
  id: string;
  donorName: string;
  donorEmail: string;
  amount: number;
  program: 'education' | 'women_empowerment' | 'environment' | 'general';
  paymentMethod: string;
  status: 'success' | 'failed';
  date: string;
  isAnonymous: boolean;
  message?: string;
}

export interface FeedbackMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'unread' | 'read' | 'replied';
  createdAt: string;
}

export interface NewsletterSubscriber {
  email: string;
  subscribedAt: string;
}

export interface AppStatistics {
  livesImpacted: number;
  volunteersMobilized: number;
  mealsServed: number;
  treesPlanted: number;
}

export interface VolunteerLog {
  id: string;
  email: string;
  activityName: string;
  date: string;
  hours: number;
  category: string;
  status: 'approved' | 'pending' | 'rejected';
}

export interface VolunteerBadge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  unlocked: boolean;
  requirementText: string;
  awardedAt?: string;
}
