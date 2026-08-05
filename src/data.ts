import { Complaint, Announcement, Contact, Scheme, NotificationItem, VillageLayerPin, IndianLanguage, DocumentItem } from './types';


export const INDIAN_LANGUAGES: IndianLanguage[] = [
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
  { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ' },
  { code: 'as', name: 'Assamese', nativeName: 'অসমীয়া' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو' },
  { code: 'ne', name: 'Nepali', nativeName: 'नेपाली' },
  { code: 'sd', name: 'Sindhi', nativeName: 'سنڌي' },
  { code: 'ks', name: 'Kashmiri', nativeName: 'कॉशुर' },
  { code: 'kok', name: 'Konkani', nativeName: 'कोंकणी' },
  { code: 'doi', name: 'Dogri', nativeName: 'डोगरी' },
  { code: 'mni', name: 'Manipuri', nativeName: 'ꯃꯩꯇꯩꯂꯣꯟ' },
  { code: 'sat', name: 'Santhali', nativeName: 'ᱥᱟᱱᱛᱟᱲᱤ' },
  { code: 'mai', name: 'Maithili', nativeName: 'मैथिली' },
  { code: 'sa', name: 'Sanskrit', nativeName: 'संस्कृतम्' }
];

export const initialComplaints: Complaint[] = [
  {
    id: 'GR-2026-1001',
    title: 'Main Street Light Power Failure',
    category: 'Street Lights',
    status: 'Resolved',
    priority: 'Medium',
    progress: 100,
    date: '2026-07-18',
    updatedAt: '2026-07-20 14:30',
    description: 'High pressure sodium light fixture on Ward 3 main road post #12 flickering and non-operational.',
    location: {
      state: 'Karnataka',
      district: 'Tumakuru',
      taluk: 'Gubbi',
      gramPanchayat: 'Kotehalli GP',
      village: 'Kotehalli',
      ward: 'Ward 3',
      landmark: 'Near Temple Square',
      lat: 13.3152,
      lng: 76.9421
    },
    beforeImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=800&auto=format&fit=crop',
    assignedWorker: {
      id: 'W-104',
      name: 'Ramesh Kumar',
      designation: 'Senior Lineman',
      department: 'BESCOM / GP Electricals',
      phone: '+91 98450 12345'
    },
    citizenName: 'Arun Kumar',
    citizenPhone: '+91 98765 43210',
    comments: [
      { id: 'c1', author: 'Ramesh Kumar', role: 'Lineman', text: 'Replaced broken capacitor and LED driver on pole #12.', timestamp: '2026-07-19 11:00' },
      { id: 'c2', author: 'Arun Kumar', role: 'Citizen', text: 'Thank you for quick resolution! Street light is functioning properly now.', timestamp: '2026-07-20 09:15' }
    ],
    feedback: {
      rating: 5,
      comment: 'Excellent speed and work quality by Ramesh Kumar!',
      date: '2026-07-20'
    }
  },
  {
    id: 'GR-2026-1002',
    title: 'Drainage Pipe Blockage Near Primary School',
    category: 'Sanitation',
    status: 'In Progress',
    priority: 'High',
    progress: 65,
    date: '2026-07-19',
    updatedAt: '2026-07-21 10:15',
    description: 'Heavy rain debris clogged storm water drain causing standing water overflow near Government Primary School entrance.',
    location: {
      state: 'Karnataka',
      district: 'Tumakuru',
      taluk: 'Gubbi',
      gramPanchayat: 'Kotehalli GP',
      village: 'Kotehalli',
      ward: 'Ward 2',
      landmark: 'Government Primary School',
      lat: 13.3168,
      lng: 76.9455
    },
    beforeImage: 'https://images.unsplash.com/photo-1590059209770-84a16183e8b4?q=80&w=800&auto=format&fit=crop',
    assignedWorker: {
      id: 'W-108',
      name: 'Basavaraju S',
      designation: 'Sanitation Supervisor',
      department: 'GP Sanitation Wing',
      phone: '+91 94480 87654'
    },
    citizenName: 'Sujatha M',
    citizenPhone: '+91 99001 22334',
    comments: [
      { id: 'c3', author: 'Gramin Officer', role: 'GP Admin', text: 'Deputed sanitation crew with excavator pump.', timestamp: '2026-07-19 16:00' },
      { id: 'c4', author: 'Basavaraju S', role: 'Field Worker', text: 'Desilting underway. 70% debris removed.', timestamp: '2026-07-21 09:30' }
    ]
  },
  {
    id: 'GR-2026-1003',
    title: 'Dangerous Pothole on Village Entry Road',
    category: 'Roads',
    status: 'Submitted',
    priority: 'Emergency',
    progress: 10,
    date: '2026-07-20',
    updatedAt: '2026-07-20 18:00',
    description: 'Deep 3-foot wide pothole created by tractor haulage. Risk for two-wheeler commuters at night.',
    location: {
      state: 'Karnataka',
      district: 'Tumakuru',
      taluk: 'Gubbi',
      gramPanchayat: 'Kotehalli GP',
      village: 'Kotehalli',
      ward: 'Ward 1',
      landmark: 'State Highway Junction',
      lat: 13.3120,
      lng: 76.9400
    },
    beforeImage: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=800&auto=format&fit=crop',
    citizenName: 'Prakash Rao',
    citizenPhone: '+91 97412 88990',
    comments: [
      { id: 'c5', author: 'Gramin System', role: 'System', text: 'Complaint logged and routed to PWD & GP Infrastructure Committee.', timestamp: '2026-07-20 18:05' }
    ]
  },
  {
    id: 'GR-2026-1004',
    title: 'Water Pipe Leakage in North Colony',
    category: 'Water Supply',
    status: 'Verified',
    priority: 'High',
    progress: 30,
    date: '2026-07-21',
    updatedAt: '2026-07-21 11:20',
    description: 'Underground 3-inch PVC main water supply pipe burst leaking clean drinking water onto street.',
    location: {
      state: 'Karnataka',
      district: 'Tumakuru',
      taluk: 'Gubbi',
      gramPanchayat: 'Kotehalli GP',
      village: 'Kotehalli',
      ward: 'Ward 4',
      landmark: 'Overhead Tank Lane',
      lat: 13.3185,
      lng: 76.9482
    },
    beforeImage: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?q=80&w=800&auto=format&fit=crop',
    assignedWorker: {
      id: 'W-112',
      name: 'Narayana Swamy',
      designation: 'Jal Jeevan Pump Operator',
      department: 'Rural Water Supply',
      phone: '+91 96112 54321'
    },
    citizenName: 'Lakshmi Devi',
    citizenPhone: '+91 98860 11223',
    comments: [
      { id: 'c6', author: 'Gramin Admin', role: 'GP Admin', text: 'Verified issue. Water valve shut off temporarily to avoid wastage.', timestamp: '2026-07-21 11:25' }
    ]
  }
];

export const announcements: Announcement[] = [
  {
    id: 'A-101',
    title: 'Special Gram Sabha Meeting',
    content: 'All citizens are requested to attend the upcoming Gram Sabha meeting. Agenda: Approval of Rural Housing beneficiaries, Jal Jeevan Mission phase 2 extension, and Lake Rejuvenation DPR.',
    category: 'Gram Sabha',
    date: '2026-10-15',
    author: 'Panchayat Development Officer (PDO)',
    urgent: true
  },
  {
    id: 'A-102',
    title: 'Scheduled Drinking Water Maintenance',
    content: 'Drinking water pipeline maintenance scheduled for 22nd July from 06:00 AM to 02:00 PM. Please store adequate water in advance.',
    category: 'Maintenance',
    date: '2026-07-22',
    author: 'Water Supply Department'
  },
  {
    id: 'A-103',
    title: 'Free Health & Eye Checkup Camp at PHC',
    content: 'Free medical health checkup and cataract screening camp organized at Kotehalli PHC in partnership with District Hospital Tumakuru.',
    category: 'General',
    date: '2026-07-25',
    author: 'PHC Medical Officer'
  }
];

export const emergencyContacts: Contact[] = [
  { id: 'ec1', name: 'PHC Ambulance (24x7)', number: '108', category: 'Health', designation: 'District Emergency Response', availableHours: '24/7' },
  { id: 'ec2', name: 'Police Helpline', number: '112', category: 'Police', designation: 'Integrated Emergency', availableHours: '24/7' },
  { id: 'ec3', name: 'Gubbi Fire & Rescue', number: '101', category: 'Fire', designation: 'Fire Station Command', availableHours: '24/7' },
  { id: 'ec4', name: 'BESCOM Electricity Lineman', number: '+91 98450 12345', category: 'Electricity', designation: 'Ramesh Kumar (Lineman)', availableHours: '08:00 - 20:00' },
  { id: 'ec5', name: 'Gram Panchayat Office (Kotehalli)', number: '0816-224455', category: 'Government', designation: 'PDO Office Desk', availableHours: '09:00 - 17:30' },
  { id: 'ec6', name: 'Water Supply Operator', number: '+91 96112 54321', category: 'Water', designation: 'Narayana Swamy', availableHours: '06:00 - 21:00' }
];

export const governmentSchemes: Scheme[] = [
  {
    id: 'SCH-01',
    title: 'Mahatma Gandhi NREGA (MGNREGA)',
    department: 'Ministry of Rural Development',
    description: 'Guarantees 100 days of wage employment in a financial year to rural households whose adult members volunteer to do unskilled manual work.',
    eligibility: ['Adult member of rural household', 'Willingness to do unskilled labor', 'Job card holder'],
    benefits: '₹349/day guaranteed wage work within 5 km of village',
    applyLink: 'https://nrega.nic.in',
    icon: '🌾'
  },
  {
    id: 'SCH-02',
    title: 'PM-KISAN Samman Nidhi',
    department: 'Department of Agriculture & Farmers Welfare',
    description: 'Income support of ₹6,000 per year in three equal installments directly transferred into bank accounts of landholding farmer families.',
    eligibility: ['Landholding farmer families', 'Valid Aadhaar linked bank account', 'Khabardari land records'],
    benefits: '₹6,000 per year financial assistance',
    applyLink: 'https://pmkisan.gov.in',
    icon: '🚜'
  },
  {
    id: 'SCH-03',
    title: 'Jal Jeevan Mission (Har Ghar Jal)',
    department: 'Ministry of Jal Shakti',
    description: 'Aims to provide Functional Household Tap Connection (FHTC) to every rural household with safe and adequate drinking water.',
    eligibility: ['Rural households without tap water connection'],
    benefits: 'Free piped drinking water tap installation at home',
    applyLink: 'https://jaljeevanmission.gov.in',
    icon: '🚰'
  },
  {
    id: 'SCH-04',
    title: 'Pradhan Mantri Awas Yojana - Gramin (PMAY-G)',
    department: 'Ministry of Rural Development',
    description: 'Financial assistance for construction of pucca house with basic amenities to all kutcha house dwellers in rural areas.',
    eligibility: ['Homeless or families living in kutcha/dilapidated house', 'SECC 2011 priority list'],
    benefits: '₹1,20,000 financial aid + 90 days MGNREGA wages',
    applyLink: 'https://pmayg.nic.in',
    icon: '🏠'
  }
];

export const notificationsList: NotificationItem[] = [
  {
    id: 'n1',
    title: 'Complaint Status Updated',
    message: 'Your complaint "Street Light Repair" (GR-2026-1001) has been marked as RESOLVED.',
    time: '2 hours ago',
    type: 'complaint',
    read: false,
    link: '/track/GR-2026-1001'
  },
  {
    id: 'n2',
    title: 'Urgent Announcement',
    message: 'Scheduled Gram Sabha meeting on Oct 15 at GP Bhavan.',
    time: 'Yesterday',
    type: 'announcement',
    read: false,
    link: '/announcements'
  },
  {
    id: 'n3',
    title: 'Emergency Alert',
    message: 'Heavy rainfall warning issued for Tumakuru District for next 24 hours.',
    time: '1 day ago',
    type: 'alert',
    read: true,
    link: '/emergency'
  }
];

export const villageLayerPins: VillageLayerPin[] = [
  { id: 'pin-1', name: 'Gram Panchayat Office (Kotehalli Bhavan)', type: 'gp_office', lat: 13.3150, lng: 76.9430, status: 'Active', details: 'Working hours: 9 AM - 5 PM' },
  { id: 'pin-2', name: 'Primary Health Centre (PHC)', type: 'phc', lat: 13.3170, lng: 76.9410, status: '24/7 Open', details: 'Doctor & Ambulance available' },
  { id: 'pin-3', name: 'Government Primary School', type: 'school', lat: 13.3165, lng: 76.9455, status: 'Functional', details: 'Class 1 to 7 | Mid-day meals' },
  { id: 'pin-4', name: 'Main Water Overhead Tank', type: 'water_tank', lat: 13.3185, lng: 76.9480, status: 'Operational', details: 'Capacity: 100,000 Liters' },
  { id: 'pin-5', name: 'Community Borewell #4', type: 'borewell', lat: 13.3140, lng: 76.9460, status: 'Operational', details: 'Submersible pump motor' },
  { id: 'pin-6', name: 'Village KSRTC Bus Stop', type: 'bus_stop', lat: 13.3125, lng: 76.9405, status: 'Active', details: 'Buses to Tumakuru & Gubbi every 30 mins' },
  { id: 'pin-7', name: 'Sri Anjaneya Swamy Temple', type: 'temple', lat: 13.3155, lng: 76.9422, status: 'Open', details: 'Village Heritage Site' },
  { id: 'pin-8', name: 'Kotehalli Kere (Lake)', type: 'lake', lat: 13.3195, lng: 76.9415, status: 'Rejuvenated', details: 'Surface area: 12 Acres' },
  { id: 'pin-9', name: 'Anganwadi Centre #2', type: 'anganwadi', lat: 13.3135, lng: 76.9440, status: 'Functional', details: 'Early education & nutrition' }
];

export const initialDocuments: DocumentItem[] = [
  {
    id: 'DOC-2026-001',
    title: 'Gram Swaraj Property e-Khata Certificate Guidelines',
    category: 'Property & Tax',
    fileSize: '1.8 MB',
    fileType: 'PDF',
    uploadedDate: '2026-06-15',
    uploadedBy: 'PDO Office',
    fileUrl: '#',
    version: 'v2.1',
    gramPanchayat: 'Kotehalli GP',
    description: 'Official procedure and required documents for Form 9 and Form 11A e-Khata issue.'
  },
  {
    id: 'DOC-2026-002',
    title: 'Gram Sabha Resolution - Jal Jeevan Mission Phase 2',
    category: 'Minutes & Resolutions',
    fileSize: '3.2 MB',
    fileType: 'PDF',
    uploadedDate: '2026-07-02',
    uploadedBy: 'Village Secretary',
    fileUrl: '#',
    version: 'v1.0',
    gramPanchayat: 'Kotehalli GP',
    description: 'Approved minutes of meeting detailing overhead tank extension and household tap coverage.'
  },
  {
    id: 'DOC-2026-003',
    title: 'Property Tax Slab Rates FY 2026-27',
    category: 'Property & Tax',
    fileSize: '650 KB',
    fileType: 'PDF',
    uploadedDate: '2026-04-01',
    uploadedBy: 'GP Admin',
    fileUrl: '#',
    version: 'v1.0',
    gramPanchayat: 'Kotehalli GP',
    description: 'Schedule of property tax, water tariffs, and commercial shop licenses.'
  },
  {
    id: 'DOC-2026-004',
    title: 'MGNREGA Village Action Plan & Beneficiary List',
    category: 'Schemes & Welfare',
    fileSize: '4.1 MB',
    fileType: 'PDF',
    uploadedDate: '2026-05-10',
    uploadedBy: 'Taluk Panchayat Officer',
    fileUrl: '#',
    version: 'v3.0',
    gramPanchayat: 'Kotehalli GP',
    description: 'Approved rural labor works and lake desilting project allocation list.'
  }
];


