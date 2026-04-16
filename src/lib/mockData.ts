// ─── Mock Data for Privileging Prototype ───

export interface Facility {
  id: string
  name: string
  type: 'Ambulatory Surgical Center' | 'Hospital' | 'Outpatient'
  city: string
  state: string
  date: string
  timeRange: string
  or: string
  days: string
  specialties: string[]
  equipment: string[]
  status: 'in-network' | 'expedite' | 'pending'
}

export interface Credential {
  name: string
  detail: string
  expires?: string
  status: 'current' | 'expiring-soon' | 'expired' | 'missing'
}

export interface FacilityPrivilege {
  facility: string
  location: string
  status: 'Privileged' | 'Pending Review' | 'Temp Available (24hr)' | 'Denied'
  type: 'Full' | 'Temp (24hr)' | '—'
}

export interface PrivilegeRequest {
  id: string
  providerName: string
  providerInitials: string
  specialty: string
  date: string
  timeRange: string
  or: string
  credentialCount: string
  credentialTotal: string
  countdownHours: number
  countdownMinutes: number
  countdownSeconds: number
  status: 'Pending Review' | 'Approved' | 'Denied'
  providerCredentials: { name: string; verified: boolean }[]
  facilityRequirements: { name: string }[]
  alerts: string[]
}

export interface MyRequest {
  id: string
  facility: string
  block: string
  submittedDate: string
  countdown: string
  badges: string[]
  alert?: string
  status: 'Submitted' | 'Approved' | 'Denied' | 'Expired'
}

export const marketplaceFacilities: Facility[] = [
  {
    id: '1',
    name: 'Peachtree Surgical Center',
    type: 'Ambulatory Surgical Center',
    city: 'Atlanta',
    state: 'GA',
    date: 'Apr 20, 2026',
    timeRange: '07:30 AM - 11:30 AM',
    or: 'OR 02',
    days: 'Mon - Fri',
    specialties: ['Orthopaedic Surgery', 'Sports Medicine'],
    equipment: ['C-Arm', 'Arthroscopy Tower'],
    status: 'in-network',
  },
  {
    id: '2',
    name: 'Saint Jude Medical Center',
    type: 'Hospital',
    city: 'Sandy Springs',
    state: 'GA',
    date: 'Apr 21, 2026',
    timeRange: '08:00 AM - 12:00 PM',
    or: 'OR 05',
    days: 'Mon - Fri',
    specialties: ['Orthopaedic Surgery', 'General Surgery'],
    equipment: ['C-Arm', 'Robot (Mako)'],
    status: 'expedite',
  },
  {
    id: '3',
    name: 'Northside Ambulatory Surgery',
    type: 'Ambulatory Surgical Center',
    city: 'Roswell',
    state: 'GA',
    date: 'Apr 22, 2026',
    timeRange: '10:00 AM - 02:00 PM',
    or: 'OR 01',
    days: 'Mon - Sat',
    specialties: ['Orthopaedic Surgery', 'Spine'],
    equipment: ['C-Arm', 'Fluoroscopy'],
    status: 'expedite',
  },
  {
    id: '4',
    name: 'Emory Midtown Surgical Pavilion',
    type: 'Hospital',
    city: 'Atlanta',
    state: 'GA',
    date: 'Apr 23, 2026',
    timeRange: '06:30 AM - 10:30 AM',
    or: 'OR 08',
    days: 'Mon - Fri',
    specialties: ['Orthopaedic Surgery', 'Trauma'],
    equipment: ['C-Arm', 'Fluoroscopy', 'Robot (Mako)'],
    status: 'in-network',
  },
  {
    id: '5',
    name: 'WellStar Kennestone Surgery Center',
    type: 'Ambulatory Surgical Center',
    city: 'Marietta',
    state: 'GA',
    date: 'Apr 24, 2026',
    timeRange: '09:00 AM - 01:00 PM',
    or: 'OR 03',
    days: 'Mon - Fri',
    specialties: ['Orthopaedic Surgery', 'Joint Replacement'],
    equipment: ['C-Arm', 'Robot (Mako)'],
    status: 'in-network',
  },
  {
    id: '6',
    name: 'Piedmont Atlanta Outpatient Center',
    type: 'Outpatient',
    city: 'Buckhead',
    state: 'GA',
    date: 'Apr 25, 2026',
    timeRange: '07:00 AM - 11:00 AM',
    or: 'OR 02',
    days: 'Mon - Fri',
    specialties: ['Orthopaedic Surgery', 'Hand Surgery'],
    equipment: ['C-Arm', 'Micro Instruments'],
    status: 'expedite',
  },
]

export const providerCredentials: Credential[] = [
  {
    name: 'Board Certification',
    detail: 'American Board of Orthopaedic Surgery',
    expires: '06/30/2028',
    status: 'current',
  },
  {
    name: 'State Medical License',
    detail: 'MD-2024-88912',
    expires: '12/15/2027',
    status: 'current',
  },
  {
    name: 'DEA Registration',
    detail: 'AO1234567',
    status: 'current',
  },
  {
    name: 'Certificate of Insurance',
    detail: 'MedPro Group — $1M / $3M',
    expires: '04/18/2026',
    status: 'expiring-soon',
  },
]

export const facilityPrivileges: FacilityPrivilege[] = [
  { facility: 'Peachtree Surgical Center', location: 'Atlanta, GA', status: 'Privileged', type: 'Full' },
  { facility: 'Emory Midtown Surgical Pavilion', location: 'Atlanta, GA', status: 'Privileged', type: 'Full' },
  { facility: 'Saint Jude Medical Center', location: 'Sandy Springs, GA', status: 'Pending Review', type: 'Temp (24hr)' },
  { facility: 'Northside Ambulatory Surgery', location: 'Roswell, GA', status: 'Temp Available (24hr)', type: '—' },
  { facility: 'WellStar Kennestone Surgery Center', location: 'Marietta, GA', status: 'Privileged', type: 'Full' },
  { facility: 'Piedmont Atlanta Outpatient Center', location: 'Buckhead, GA', status: 'Temp Available (24hr)', type: '—' },
]

export const privilegeRequests: PrivilegeRequest[] = [
  {
    id: 'PR-001',
    providerName: 'Ikemefuna Onyekwelu, MD',
    providerInitials: 'IO',
    specialty: 'Orthopaedic Surgery',
    date: '04/21/2026',
    timeRange: '08:00 AM - 12:00 PM',
    or: 'OR 05',
    credentialCount: '8',
    credentialTotal: '9',
    countdownHours: 24,
    countdownMinutes: 54,
    countdownSeconds: 59,
    status: 'Pending Review',
    providerCredentials: [
      { name: 'NPDB', verified: true },
      { name: 'Board Cert', verified: true },
      { name: 'License', verified: true },
      { name: 'COI', verified: false },
    ],
    facilityRequirements: [
      { name: 'NPDB Clear' },
      { name: 'Board Certified' },
      { name: 'Licensed in GA' },
      { name: 'COI $1M/$3M' },
    ],
    alerts: ['Expires 04/18 — renewal uploaded, pending verification'],
  },
  {
    id: 'PR-002',
    providerName: 'Sarah Mitchell, DO',
    providerInitials: 'SM',
    specialty: 'General Surgery',
    date: '04/22/2026',
    timeRange: '10:00 AM - 02:00 PM',
    or: 'OR 03',
    credentialCount: '9',
    credentialTotal: '9',
    countdownHours: 20,
    countdownMinutes: 39,
    countdownSeconds: 59,
    status: 'Pending Review',
    providerCredentials: [
      { name: 'NPDB', verified: true },
      { name: 'Board Cert', verified: true },
      { name: 'License', verified: true },
      { name: 'COI', verified: true },
    ],
    facilityRequirements: [
      { name: 'NPDB Clear' },
      { name: 'Board Certified' },
      { name: 'Licensed in GA' },
      { name: 'COI $1M/$3M' },
    ],
    alerts: [],
  },
]

export const myRequests: MyRequest[] = [
  {
    id: 'PR-001',
    facility: 'Saint Jude Medical Center',
    block: 'BLK-002',
    submittedDate: 'Apr 16, 2026 at 2:30 PM',
    countdown: '24:53:13',
    badges: ['Credentials Synced', 'NPDB Verified', 'Documents Complete', 'E-Signed'],
    alert: 'COI expires 04/18 — renewal uploaded, pending verification.',
    status: 'Submitted',
  },
]
