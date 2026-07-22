export type ActiveView = 
  | 'home'
  | 'government'
  | 'education'
  | 'jobs'
  | 'agriculture'
  | 'healthcare'
  | 'finance'
  | 'cybersecurity'
  | 'startup'
  | 'smartcity'
  | 'community'
  | 'transport'
  | 'issues'
  | 'developer'
  | 'dashboard'
  | 'roadmap';

export type SectorId = ActiveView;

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  state: string;
  verified: boolean;
  preferredLanguage: string;
}

export interface SavedItem {
  id: string;
  title: string;
  category: string;
  type: 'Scheme' | 'Job' | 'Service' | 'Hospital' | 'Document';
  savedAt: string;
}


export interface GovernmentScheme {
  id: string;
  name: string;
  ministry: string;
  category: string;
  benefit: string;
  eligibility: string;
  documents: string[];
  applyUrl: string;
  popular?: boolean;
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: 'Full-time' | 'Internship' | 'Freelance' | 'Govt Job';
  skillsRequired: string[];
  matchScore?: number;
}

export interface Hospital {
  id: string;
  name: string;
  city: string;
  type: 'Government' | 'Private' | 'Ayush';
  bedsAvailable: number;
  emergencyAvailable: boolean;
  bloodBank: boolean;
  contact: string;
  rating: number;
}

export interface CropPrice {
  crop: string;
  mandi: string;
  state: string;
  modalPrice: string; // e.g. ₹2,450 / quintal
  change: string; // e.g. +3.5%
  trend: 'up' | 'down' | 'stable';
}

export interface CityMetric {
  city: string;
  aqi: number;
  aqiStatus: 'Good' | 'Moderate' | 'Poor' | 'Unhealthy' | 'Severe';
  trafficCongestion: string;
  temperature: string;
  powerGridStatus: 'Optimal' | 'High Load' | 'Backup Enabled';
  disasterAlert: string | null;
}

export interface PublicIssue {
  id: string;
  title: string;
  category: 'Pothole' | 'Garbage' | 'Water Leakage' | 'Streetlight' | 'Electricity';
  location: string;
  status: 'Pending' | 'In Progress' | 'Resolved';
  priority: 'P1 - Critical' | 'P2 - High' | 'P3 - Medium' | 'P4 - Low';
  createdAt: string;
  upvotes: number;
}

export interface DeveloperApiEndpoint {
  id: string;
  method: 'GET' | 'POST';
  endpoint: string;
  description: string;
  category: string;
  requestBodyExample?: string;
}

export interface UserSavedItem {
  id: string;
  title: string;
  category: string;
  dateAdded: string;
  type: 'Scheme' | 'Job' | 'Course' | 'Hospital' | 'Document';
}
