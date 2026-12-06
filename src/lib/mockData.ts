import type { Scheme } from "../types/scheme";
import type { CitizenProfile } from "../types/citizen";
import type { CitizenDocument } from "../types/document";
import type { Application } from "../types/application";
import type { Notification } from "../types/notification";

export const mockProfile: CitizenProfile = {
  id: "citizen-001",
  name: "Aarav Patel",
  email: "aarav.patel@gmail.com",
  mobile: "+91 99041 88312",
  age: 19,
  gender: "Male",
  state: "Gujarat",
  district: "Ahmedabad",
  pincode: "380015",
  educationLevel: "Graduate",
  isStudent: true,
  employmentStatus: "Student",
  occupation: "College Student",
  incomeRange: "1–2.5 LPA",
  familySize: 4,
  hasDisability: false,
  category: "SC",
  completionPercentage: 85,
};

// ── Strictly the 3 Official Target Government Schemas ───────────

export const mockSchemes: Scheme[] = [
  {
    id: "nvsp-voter-id",
    name: "NVSP Form 6 — New Voter ID Card Registration",
    department: "Election Commission of India (ECI)",
    ministry: "Ministry of Law and Justice",
    category: "Civic & Identity" as any,
    description:
      "Form 6 application for registration of eligible citizens who have attained 18 years of age. Automatically issues digital e-EPIC card and physical Voter Identity Card.",
    benefits: [
      "Constitutional right to vote in all Indian general & state assembly elections",
      "Official Government photo identity card (e-EPIC)",
      "Valid identity and address proof across all public & private services",
    ],
    eligibilityCriteria: [
      { label: "Age", value: "18 years or above", met: true },
      { label: "Citizenship", value: "Indian Citizen", met: true },
      { label: "Residency", value: "Resident of Assembly Constituency", met: true },
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "10th Board Marksheet / Birth Certificate (Age Proof)",
      "Residential Address Proof",
    ],
    applicationProcess: [
      "Constituency & Electoral Assembly Mapping",
      "Auto-fill applicant details & photo from Aadhaar",
      "Record relative details & contact OTP verification",
      "Submit declaration and transmit to ECI gateway",
      "Receive e-EPIC tracking ID (ECI-VOT-2026-XXXXX)",
    ],
    importantInfo: "All Indian citizens turning 18 on or before the qualifying date can register using Form 6.",
    matchPercentage: 100,
    state: "All India",
    isCentral: true,
    tags: ["voter id", "student", "civic", "election", "18+"],
  },
  {
    id: "nsp-scholarship",
    name: "National Scholarship Portal — Post-Matric Technical Higher Education",
    department: "Ministry of Education / Social Justice",
    ministry: "Ministry of Education",
    category: "Education",
    description:
      "Financial scholarship grant for undergraduate, engineering (B.Tech), and diploma students from SC/ST/OBC/EWS families.",
    benefits: [
      "100% full tuition and institutional fee waiver",
      "Annual maintenance stipend up to Rs. 50,000 directly transferred to bank",
      "Book allowance and technical device subsidy",
    ],
    eligibilityCriteria: [
      { label: "Current Education", value: "Enrolled in Higher Technical Education / B.Tech", met: true },
      { label: "Previous Marks", value: "Minimum 50% in 12th Board", met: true },
      { label: "Family Income", value: "Up to Rs. 2.5 Lakh per annum", met: true },
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "12th Board Marksheet",
      "College Enrollment ID",
      "Caste Certificate",
      "Family Income Certificate",
      "Bank Account Passbook",
    ],
    applicationProcess: [
      "Complete Aadhaar One-Time Registration (OTR)",
      "Match Institute AISHE code and course year",
      "Cross-validate caste and income certificates",
      "Map NPCI Aadhaar-seeded bank account for DBT",
      "Submit to Institute Verification Officer with Reference ID",
    ],
    importantInfo: "Disbursement is processed through Direct Benefit Transfer (DBT) directly into your Aadhaar-linked bank account.",
    matchPercentage: 96,
    state: "All India",
    isCentral: true,
    tags: ["scholarship", "student", "college", "engineering", "btech"],
  },
  {
    id: "pm-kisan",
    name: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",
    department: "Department of Agriculture and Farmers Welfare",
    ministry: "Ministry of Agriculture",
    category: "Agriculture",
    description:
      "Direct income support of Rs. 6,000 per year in three equal 4-monthly installments of Rs. 2,000 each for small and marginal landholding farmer families.",
    benefits: [
      "Rs. 6,000 direct bank transfer per year in 3 installments",
      "Zero middleman DBT straight to Aadhaar-linked bank account",
      "Priority coverage for Kisan Credit Card (KCC) loans",
    ],
    eligibilityCriteria: [
      { label: "Occupation", value: "Farmer / Agricultural Landholder", met: true },
      { label: "Land Holding", value: "Arable landholding in revenue records", met: true },
      { label: "Income Tax", value: "Non-income tax payer in previous assessment year", met: true },
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "Land Record (7/12 Khasra/Khatauni)",
      "Bank Passbook",
    ],
    applicationProcess: [
      "Authenticate farmer identity with Aadhaar e-KYC",
      "Link State Revenue Land Records (Survey / Khasra number)",
      "Verify arable land holding area in hectares",
      "Check income tax and public office exclusion criteria",
      "Map NPCI payment bridge and issue Farmer ID (PMK-AGR-2026-XXXXX)",
    ],
    importantInfo: "Institutional landholders and income tax paying families are excluded.",
    matchPercentage: 98,
    state: "All India",
    isCentral: true,
    tags: ["farmer", "agriculture", "kisan", "dbt"],
  },
];

export const mockDocuments: CitizenDocument[] = [
  {
    id: "doc-001",
    name: "Aadhaar Card",
    type: "Identity Proof",
    uploadDate: "2026-01-15",
    status: "Verified",
    fileSize: "1.2 MB",
    fileType: "PDF",
    issuer: "UIDAI",
  },
  {
    id: "doc-002",
    name: "10th Board Marksheet",
    type: "Education Certificate",
    uploadDate: "2026-02-10",
    status: "Verified",
    fileSize: "2.1 MB",
    fileType: "PDF",
    issuer: "CBSE / State Board",
  },
];

// Clean: Only genuinely submitted applications from MongoDB will be shown
export const mockApplications: Application[] = [];

// Clean: Notifications only trigger on genuine real-time events
export const mockNotifications: Notification[] = [];
