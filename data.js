/**
 * Jayate Associates — Seed Data & localStorage Persistence Layer
 * Civil Advocate's Law Office, Jayanagar, Bengaluru
 */

const STORAGE_KEYS = {
  FILES: 'jayate_associates_files_v1',
  BOOKINGS: 'jayate_associates_bookings_v1',
  INQUIRIES: 'jayate_associates_inquiries_v1',
  ADMIN_AUTH: 'jayate_associates_admin_auth_v1'
};

const INSTITUTIONS = [
  { name: 'LICHFL (LIC Housing Finance Ltd.)', short: 'LICHFL', category: 'Housing Finance' },
  { name: 'SBI (State Bank of India)', short: 'SBI', category: 'Public Sector Bank' },
  { name: 'Canara Bank', short: 'Canara Bank', category: 'Public Sector Bank' },
  { name: 'CanFin Homes', short: 'CanFin Homes', category: 'Housing Finance' },
  { name: 'HDFC', short: 'HDFC', category: 'Private Sector Bank' },
  { name: 'Bajaj Housing Finance', short: 'Bajaj Housing Finance', category: 'Housing Finance' },
  { name: 'Adani Green', short: 'Adani Green', category: 'Corporate & Energy' },
  { name: 'Adani Constructions', short: 'Adani Constructions', category: 'Infrastructure' },
  { name: 'Kundar Constructions', short: 'Kundar Constructions', category: 'Real Estate & Construction' },
  { name: 'Karnataka Bank', short: 'Karnataka Bank', category: 'Private Sector Bank' },
  { name: 'Bank of Maharashtra', short: 'Bank of Maharashtra', category: 'Public Sector Bank' },
  { name: 'ICICI Bank', short: 'ICICI Bank', category: 'Private Sector Bank' }
];

const INSTITUTION_NAMES = INSTITUTIONS.map(i => i.name);

const ASSOCIATES = [
  { id: 'Associate 1 - Karthik', name: 'Karthik M.', role: 'Senior Associate — Banking & LSR', focus: 'Housing Finance Opinions & JDA Vetting' },
  { id: 'Associate 2 - Priya', name: 'Priya S.', role: 'Senior Associate — Title Scrutiny', focus: 'Nationalized Bank LSRs & Revenue Audits' },
  { id: 'Associate 3 - Naveen', name: 'Naveen K.', role: 'Associate — Registrations & MODT', focus: 'Sub-Registrar Representation & Mortgages' },
  { id: 'Associate 4 - Sneha', name: 'Sneha R.', role: 'Associate — Retail Banking Panel', focus: 'Apartment Title Chain & RERA Scrutiny' },
  { id: 'Associate 5 - Rahul', name: 'Rahul V.', role: 'Associate — Property Documentation', focus: 'Sale Deeds, BDA & BBMP Khata Verification' },
  { id: 'Associate 6 - Divya', name: 'Divya N.', role: 'Associate — HFC & Credit Compliance', focus: 'Encumbrance Verification & Disbursement Clearance' },
  { id: 'Associate 7 - Manoj', name: 'Manoj B.', role: 'Senior Associate — Corporate Land', focus: 'Renewable Energy Parcels & PTCL Verification' },
  { id: 'Associate 8 - Ananya', name: 'Ananya G.', role: 'Associate — Infrastructure Due Diligence', focus: 'DC Conversion, BIAPPA & Land Acquisition' }
];

const FILE_STAGES = [
  'Documents Received',
  'Title Verification in Progress',
  'Drafting Legal Opinion',
  'Ready for Registration',
  'Completed'
];

const WORK_TYPES = [
  'Bank Legal Opinion (LSR)',
  'Title Scrutiny & LSR',
  'Corporate Land Due Diligence',
  'Sale Deed & JDA Documentation',
  'Mortgage & MODT Registration',
  'Civil Litigation & Property Documentation'
];

const TIME_SLOTS = [
  '10:30 AM – 11:15 AM',
  '11:30 AM – 12:15 PM',
  '12:30 PM – 01:15 PM',
  '02:30 PM – 03:15 PM',
  '03:30 PM – 04:15 PM',
  '04:30 PM – 05:15 PM',
  '05:30 PM – 06:15 PM'
];

const SEED_FILES = [
  {
    id: 'file-101',
    fileNumber: 'LICHFL-2026-104',
    institution: 'LICHFL (LIC Housing Finance Ltd.)',
    branch: 'Jayanagar Area Office',
    clientName: 'Ramesh Kulkarni',
    workType: 'Bank Legal Opinion (LSR)',
    status: 'Drafting Legal Opinion',
    assignedTo: 'Associate 1 - Karthik',
    lastUpdated: '2026-12-07',
    publicRemarks: 'Parent sale deeds and 30-year Encumbrance Certificate verified. Final Legal Scrutiny Report is under senior review by Advocate Aswath B.'
  },
  {
    id: 'file-102',
    fileNumber: 'SBI-2026-208',
    institution: 'SBI (State Bank of India)',
    branch: 'RACPC Koramangala',
    clientName: 'Meenakshi Sundaram',
    workType: 'Title Scrutiny & LSR',
    status: 'Title Verification in Progress',
    assignedTo: 'Associate 2 - Priya',
    lastUpdated: '2026-12-08',
    publicRemarks: 'Title chain traced from 1998. Awaiting certified copy of BBMP A-Khata extract and latest tax paid receipt from applicant.'
  },
  {
    id: 'file-103',
    fileNumber: 'CAN-2026-119',
    institution: 'Canara Bank',
    branch: 'Basavanagudi Branch',
    clientName: 'Srinivas Rao & Co.',
    workType: 'Mortgage & MODT Registration',
    status: 'Ready for Registration',
    assignedTo: 'Associate 3 - Naveen',
    lastUpdated: '2026-12-08',
    publicRemarks: 'Legal clearance issued. MODT draft approved by branch; execution slot scheduled at Basavanagudi Sub-Registrar Office.'
  },
  {
    id: 'file-104',
    fileNumber: 'CFH-2026-302',
    institution: 'CanFin Homes',
    branch: 'Jayanagar 4th Block Branch',
    clientName: 'Deepak & Kavitha Nair',
    workType: 'Bank Legal Opinion (LSR)',
    status: 'Completed',
    assignedTo: 'Associate 4 - Sneha',
    lastUpdated: '2026-12-05',
    publicRemarks: 'Clear and marketable title opinion delivered to branch credit desk along with vetted disbursement document checklist.'
  },
  {
    id: 'file-105',
    fileNumber: 'HDFC-2026-415',
    institution: 'HDFC',
    branch: 'Kasturba Road Regional Hub',
    clientName: 'Arvind Deshpande',
    workType: 'Title Scrutiny & LSR',
    status: 'Documents Received',
    assignedTo: 'Associate 5 - Rahul',
    lastUpdated: '2026-12-08',
    publicRemarks: 'Initial docket containing BDA allotment letter, possession certificate, and prior sale deeds logged for preliminary scrutiny.'
  },
  {
    id: 'file-106',
    fileNumber: 'BHF-2026-227',
    institution: 'Bajaj Housing Finance',
    branch: 'Indiranagar Branch',
    clientName: 'Neha Agarwal',
    workType: 'Bank Legal Opinion (LSR)',
    status: 'Title Verification in Progress',
    assignedTo: 'Associate 6 - Divya',
    lastUpdated: '2026-12-06',
    publicRemarks: 'Verifying Karnataka RERA registration compliance, Occupancy Certificate, and undivided share (UDS) conveyance records.'
  },
  {
    id: 'file-107',
    fileNumber: 'ADG-2026-501',
    institution: 'Adani Green',
    branch: 'Pavagada Solar Park Site, Tumakuru',
    clientName: 'Adani Green Energy — Phase IV Parcel B',
    workType: 'Corporate Land Due Diligence',
    status: 'Drafting Legal Opinion',
    assignedTo: 'Associate 7 - Manoj',
    lastUpdated: '2026-12-07',
    publicRemarks: 'RTC, mutation extracts (MR), and PTCL non-alienation verification completed across 14 survey numbers. Consolidating comprehensive title report.'
  },
  {
    id: 'file-108',
    fileNumber: 'ADC-2026-518',
    institution: 'Adani Constructions',
    branch: 'Devanahalli Logistics Corridor',
    clientName: 'Adani Constructions — North Bengaluru Hub',
    workType: 'Corporate Land Due Diligence',
    status: 'Title Verification in Progress',
    assignedTo: 'Associate 8 - Ananya',
    lastUpdated: '2026-12-06',
    publicRemarks: 'Reviewing DC conversion orders, BIAPPA layout approvals, and 35-year genealogical title trace for contiguous land parcels.'
  },
  {
    id: 'file-109',
    fileNumber: 'KDR-2026-311',
    institution: 'Kundar Constructions',
    branch: 'JP Nagar 7th Phase Project',
    clientName: 'Kundar Enclave Residential JDA',
    workType: 'Sale Deed & JDA Documentation',
    status: 'Ready for Registration',
    assignedTo: 'Associate 1 - Karthik',
    lastUpdated: '2026-12-07',
    publicRemarks: 'Joint Development Agreement and General Power of Attorney vetted and approved by landowners; ready for stamp duty remittance and registration.'
  },
  {
    id: 'file-110',
    fileNumber: 'KBL-2026-142',
    institution: 'Karnataka Bank',
    branch: 'Banashankari 2nd Stage Branch',
    clientName: 'Prashanth Shetty',
    workType: 'Bank Legal Opinion (LSR)',
    status: 'Completed',
    assignedTo: 'Associate 2 - Priya',
    lastUpdated: '2026-12-04',
    publicRemarks: 'Title scrutiny concluded with clear marketable title. Original signed Legal Opinion handed over to branch credit officer.'
  },
  {
    id: 'file-111',
    fileNumber: 'BOM-2026-264',
    institution: 'Bank of Maharashtra',
    branch: 'Malleswaram Branch',
    clientName: 'Lakshmi Narasimha Enterprises',
    workType: 'Mortgage & MODT Registration',
    status: 'Documents Received',
    assignedTo: 'Associate 3 - Naveen',
    lastUpdated: '2026-12-08',
    publicRemarks: 'Commercial collateral title docket received from Malleswaram branch. Fresh Encumbrance Certificate search initiated.'
  },
  {
    id: 'file-112',
    fileNumber: 'ICICI-2026-389',
    institution: 'ICICI Bank',
    branch: 'MG Road Mortgage Centre',
    clientName: 'Vikramaditya Hegde',
    workType: 'Title Scrutiny & LSR',
    status: 'Drafting Legal Opinion',
    assignedTo: 'Associate 4 - Sneha',
    lastUpdated: '2026-12-07',
    publicRemarks: 'Chain of title from 1994 verified with nil encumbrances. Final Legal Scrutiny Report is being formatted for panel submission.'
  }
];

const SEED_BOOKINGS = [
  {
    id: 'JA-APT-2026-101',
    fullName: 'Suresh Babu N.',
    phone: '+91 98450 32184',
    email: 'suresh.babu@canfinagent.in',
    institution: 'CanFin Homes',
    branch: 'Jayanagar 4th Block',
    mode: 'Offline Office Visit at Jayanagar',
    date: '2026-12-09',
    timeSlot: '11:30 AM – 12:15 PM',
    description: 'Clarification on prior partition deed chain and khata amalgamation requirement for a residential housing loan file.',
    status: 'Confirmed',
    createdAt: '2026-12-07'
  },
  {
    id: 'JA-APT-2026-102',
    fullName: 'Rohan Deshmukh',
    phone: '+91 99001 77421',
    email: 'rohan.deshmukh@adanigreen.example.com',
    institution: 'Adani Green',
    branch: 'Land Acquisition Desk — Karnataka',
    mode: 'Online Video/Call',
    date: '2026-12-10',
    timeSlot: '03:30 PM – 04:15 PM',
    description: 'Initial scoping discussion for land title due diligence across 85 acres in Chitradurga district for upcoming renewable project.',
    status: 'Pending',
    createdAt: '2026-12-08'
  },
  {
    id: 'JA-APT-2026-103',
    fullName: 'Anitha Venkataraman',
    phone: '+91 97412 58903',
    email: 'anitha.v@gmail.com',
    institution: 'Individual / Other',
    branch: 'Jayanagar',
    mode: 'Offline Office Visit at Jayanagar',
    date: '2026-12-09',
    timeSlot: '04:30 PM – 05:15 PM',
    description: 'Independent legal opinion and sale deed drafting prior to purchasing a residential site in JP Nagar 5th Phase.',
    status: 'Pending',
    createdAt: '2026-12-08'
  }
];

const SEED_INQUIRIES = [
  {
    id: 'INQ-2026-01',
    name: 'Mahesh Gowda',
    email: 'mahesh.gowda@kundarconstructions.example.com',
    phone: '+91 98802 14560',
    subject: 'Schedule for Sale Deed Execution — JP Nagar Site',
    message: 'Requesting confirmation of required stamp duty challan documents ahead of Friday sub-registrar appointment.',
    createdAt: '2026-12-07'
  }
];

const StorageService = {
  init() {
    if (!localStorage.getItem(STORAGE_KEYS.FILES)) {
      localStorage.setItem(STORAGE_KEYS.FILES, JSON.stringify(SEED_FILES));
    }
    if (!localStorage.getItem(STORAGE_KEYS.BOOKINGS)) {
      localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(SEED_BOOKINGS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.INQUIRIES)) {
      localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(SEED_INQUIRIES));
    }
  },

  resetDemoData() {
    localStorage.setItem(STORAGE_KEYS.FILES, JSON.stringify(SEED_FILES));
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(SEED_BOOKINGS));
    localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(SEED_INQUIRIES));
  },

  getFiles() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.FILES)) || [];
    } catch {
      return [...SEED_FILES];
    }
  },

  saveFiles(files) {
    localStorage.setItem(STORAGE_KEYS.FILES, JSON.stringify(files));
  },

  addFile(fileData) {
    const files = this.getFiles();
    const today = new Date().toISOString().split('T')[0];
    const newFile = {
      id: 'file-' + Date.now(),
      fileNumber: fileData.fileNumber.trim().toUpperCase(),
      institution: fileData.institution,
      branch: fileData.branch.trim(),
      clientName: fileData.clientName.trim(),
      workType: fileData.workType,
      status: fileData.status || 'Documents Received',
      assignedTo: fileData.assignedTo || ASSOCIATES[0].id,
      lastUpdated: today,
      publicRemarks: fileData.publicRemarks.trim() || 'File registered at Jayate Associates office. Assigned for initial document review.'
    };
    files.unshift(newFile);
    this.saveFiles(files);
    return newFile;
  },

  updateFile(fileId, patch) {
    const files = this.getFiles();
    const idx = files.findIndex(f => f.id === fileId);
    if (idx === -1) return null;
    const today = new Date().toISOString().split('T')[0];
    files[idx] = {
      ...files[idx],
      ...patch,
      lastUpdated: today
    };
    this.saveFiles(files);
    return files[idx];
  },

  getBookings() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKINGS)) || [];
    } catch {
      return [...SEED_BOOKINGS];
    }
  },

  saveBookings(bookings) {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
  },

  addBooking(bookingData) {
    const bookings = this.getBookings();
    const today = new Date().toISOString().split('T')[0];
    const seq = 101 + bookings.length;
    const newBooking = {
      id: `JA-APT-2026-${seq}`,
      fullName: bookingData.fullName.trim(),
      phone: bookingData.phone.trim(),
      email: bookingData.email.trim(),
      institution: bookingData.institution,
      branch: bookingData.branch.trim() || '—',
      mode: bookingData.mode,
      date: bookingData.date,
      timeSlot: bookingData.timeSlot,
      description: bookingData.description.trim(),
      status: 'Pending',
      createdAt: today
    };
    bookings.unshift(newBooking);
    this.saveBookings(bookings);
    return newBooking;
  },

  updateBookingStatus(bookingId, status) {
    const bookings = this.getBookings();
    const idx = bookings.findIndex(b => b.id === bookingId);
    if (idx === -1) return null;
    bookings[idx].status = status;
    this.saveBookings(bookings);
    return bookings[idx];
  },

  getInquiries() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.INQUIRIES)) || [];
    } catch {
      return [...SEED_INQUIRIES];
    }
  },

  addInquiry(inquiryData) {
    const inquiries = this.getInquiries();
    const today = new Date().toISOString().split('T')[0];
    const newInquiry = {
      id: `INQ-2026-${String(inquiries.length + 1).padStart(2, '0')}`,
      name: inquiryData.name.trim(),
      email: inquiryData.email.trim(),
      phone: inquiryData.phone.trim(),
      subject: inquiryData.subject.trim(),
      message: inquiryData.message.trim(),
      createdAt: today
    };
    inquiries.unshift(newInquiry);
    localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(inquiries));
    return newInquiry;
  },

  isAdminAuthenticated() {
    return sessionStorage.getItem(STORAGE_KEYS.ADMIN_AUTH) === 'true';
  },

  setAdminAuthenticated(val) {
    if (val) {
      sessionStorage.setItem(STORAGE_KEYS.ADMIN_AUTH, 'true');
    } else {
      sessionStorage.removeItem(STORAGE_KEYS.ADMIN_AUTH);
    }
  }
};
