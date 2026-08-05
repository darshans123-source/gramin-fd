export type ComplaintStatus = 'Submitted' | 'Verified' | 'Assigned' | 'In Progress' | 'Resolved' | 'Rejected';

export type PriorityLevel = 'Low' | 'Medium' | 'High' | 'Emergency';

export type GovernanceRole = 
  | 'citizen' 
  | 'field_worker' 
  | 'village_secretary' 
  | 'pdo' 
  | 'gp_admin' 
  | 'taluk_officer' 
  | 'district_officer' 
  | 'state_admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: GovernanceRole;
  rationCard?: string;
  aadhaarLast4?: string;
  gramPanchayat: string;
  district: string;
  village: string;
  avatar?: string;
  token?: string;
}

export interface DocumentItem {
  id: string;
  title: string;
  category: 'Property & Tax' | 'Certificates' | 'GP Sanctions' | 'Schemes & Welfare' | 'Minutes & Resolutions' | 'General';
  fileSize: string;
  fileType: 'PDF' | 'DOCX' | 'JPG' | 'PNG';
  uploadedDate: string;
  uploadedBy: string;
  fileUrl: string;
  version: string;
  gramPanchayat: string;
  description?: string;
}

export interface LocationHierarchy {
  state: string;
  district: string;
  taluk: string;
  hobli?: string;
  gramPanchayat: string;
  village: string;
  ward?: string;
  pincode?: string;
  landmark?: string;
  lat?: number;
  lng?: number;
  gpsAccuracy?: number;
}

export interface ComplaintComment {
  id: string;
  author: string;
  role: string;
  text: string;
  timestamp: string;
  avatar?: string;
}

export interface AssignedWorker {
  id: string;
  name: string;
  designation: string;
  department: string;
  phone: string;
  avatar?: string;
}

export interface Complaint {
  id: string;
  title: string;
  category: string;
  status: ComplaintStatus;
  priority: PriorityLevel;
  progress: number;
  date: string;
  updatedAt: string;
  description: string;
  location: LocationHierarchy;
  beforeImage?: string;
  afterImage?: string;
  assignedWorker?: AssignedWorker;
  citizenName?: string;
  citizenPhone?: string;
  comments: ComplaintComment[];
  feedback?: {
    rating: number;
    comment: string;
    date: string;
  };
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  category: 'Gram Sabha' | 'Maintenance' | 'Emergency' | 'Scheme' | 'General';
  date: string;
  author: string;
  urgent?: boolean;
}

export interface Contact {
  id: string;
  name: string;
  number: string;
  category: 'Health' | 'Police' | 'Fire' | 'Electricity' | 'Water' | 'Government' | 'Disaster';
  designation?: string;
  availableHours?: string;
}

export interface Scheme {
  id: string;
  title: string;
  department: string;
  description: string;
  eligibility: string[];
  benefits: string;
  applyLink?: string;
  icon?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'complaint' | 'announcement' | 'alert' | 'system';
  read: boolean;
  link?: string;
}

export interface VillageLayerPin {
  id: string;
  name: string;
  type: 'school' | 'phc' | 'gp_office' | 'water_tank' | 'borewell' | 'street_light' | 'bus_stop' | 'temple' | 'lake' | 'anganwadi';
  lat: number;
  lng: number;
  status?: string;
  details?: string;
}

export interface IndianLanguage {
  code: string;
  name: string;
  nativeName: string;
}

