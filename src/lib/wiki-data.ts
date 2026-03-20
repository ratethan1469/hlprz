import type { StateCode } from "./states";

/* ──────────────────────────────────────────────────────────
   HCBS Waiver Waitlist Data (by state)
   Sources: Kaiser Family Foundation, state DD/ID agency sites.
   Real numbers change often—these are representative
   estimates. The app notes "verify with your state."
   ────────────────────────────────────────────────────────── */

export interface WaitlistEntry {
  state: StateCode;
  waiverName: string;
  estimatedWait: string;
  enrolledApprox: string;
  waitlistApprox: string;
  lastUpdated: string;
  contactUrl: string;
}

export const waitlistData: WaitlistEntry[] = [
  { state: "AL", waiverName: "Living at Home Waiver", estimatedWait: "3–5 years", enrolledApprox: "~4,200", waitlistApprox: "~2,800", lastUpdated: "2025", contactUrl: "https://medicaid.alabama.gov" },
  { state: "AK", waiverName: "Intellectual & Developmental Disabilities", estimatedWait: "1–2 years", enrolledApprox: "~1,900", waitlistApprox: "~400", lastUpdated: "2025", contactUrl: "https://health.alaska.gov/dsds" },
  { state: "AZ", waiverName: "Arizona Long Term Care System (ALTCS)", estimatedWait: "No formal waitlist", enrolledApprox: "~60,000", waitlistApprox: "N/A", lastUpdated: "2025", contactUrl: "https://www.azahcccs.gov/AHCCCS/Initiatives/ALTCS/" },
  { state: "AR", waiverName: "Community & Employment Supports", estimatedWait: "2–4 years", enrolledApprox: "~5,500", waitlistApprox: "~3,000", lastUpdated: "2025", contactUrl: "https://humanservices.arkansas.gov/divisions/developmental-disabilities/" },
  { state: "CA", waiverName: "HCBS Waiver (Regional Centers)", estimatedWait: "Under 1 year for most", enrolledApprox: "~370,000", waitlistApprox: "Minimal", lastUpdated: "2025", contactUrl: "https://www.dds.ca.gov/" },
  { state: "CO", waiverName: "Supported Living Services (SLS)", estimatedWait: "5–10+ years", enrolledApprox: "~5,600", waitlistApprox: "~3,200", lastUpdated: "2025", contactUrl: "https://hcpf.colorado.gov/home-and-community-based-services-waivers" },
  { state: "CT", waiverName: "Individual & Family Support", estimatedWait: "2–5 years", enrolledApprox: "~8,600", waitlistApprox: "~1,800", lastUpdated: "2025", contactUrl: "https://portal.ct.gov/dds" },
  { state: "DE", waiverName: "DDDS Lifespan Waiver", estimatedWait: "1–3 years", enrolledApprox: "~2,400", waitlistApprox: "~600", lastUpdated: "2025", contactUrl: "https://dhss.delaware.gov/dhss/ddds/" },
  { state: "DC", waiverName: "IDD Waiver", estimatedWait: "Under 1 year", enrolledApprox: "~2,100", waitlistApprox: "~200", lastUpdated: "2025", contactUrl: "https://dds.dc.gov/" },
  { state: "FL", waiverName: "iBudget Florida", estimatedWait: "8–15+ years", enrolledApprox: "~35,000", waitlistApprox: "~22,000", lastUpdated: "2025", contactUrl: "https://apd.myflorida.com/" },
  { state: "GA", waiverName: "NOW/COMP Waivers", estimatedWait: "5–10+ years", enrolledApprox: "~11,500", waitlistApprox: "~7,500", lastUpdated: "2025", contactUrl: "https://dbhdd.georgia.gov/" },
  { state: "HI", waiverName: "Intellectual/Developmental Disabilities", estimatedWait: "1–3 years", enrolledApprox: "~2,900", waitlistApprox: "~500", lastUpdated: "2025", contactUrl: "https://health.hawaii.gov/ddd/" },
  { state: "ID", waiverName: "DD Community Supports", estimatedWait: "Under 1 year", enrolledApprox: "~4,100", waitlistApprox: "Minimal", lastUpdated: "2025", contactUrl: "https://healthandwelfare.idaho.gov/" },
  { state: "IL", waiverName: "Adults with DD (CILA)", estimatedWait: "5–10+ years", enrolledApprox: "~25,000", waitlistApprox: "~18,000", lastUpdated: "2025", contactUrl: "https://www.dhs.state.il.us/page.aspx?item=29737" },
  { state: "IN", waiverName: "Community Integration & Habilitation", estimatedWait: "3–7 years", enrolledApprox: "~14,000", waitlistApprox: "~4,500", lastUpdated: "2025", contactUrl: "https://www.in.gov/fssa/ddrs/" },
  { state: "IA", waiverName: "ID Waiver", estimatedWait: "Under 1 year", enrolledApprox: "~13,500", waitlistApprox: "Minimal", lastUpdated: "2025", contactUrl: "https://dhs.iowa.gov/ime/members/medicaid-a-to-z/hcbs" },
  { state: "KS", waiverName: "IDD Waiver", estimatedWait: "3–8 years", enrolledApprox: "~8,700", waitlistApprox: "~4,200", lastUpdated: "2025", contactUrl: "https://www.kdads.ks.gov/" },
  { state: "KY", waiverName: "Supports for Community Living", estimatedWait: "3–6 years", enrolledApprox: "~4,500", waitlistApprox: "~2,800", lastUpdated: "2025", contactUrl: "https://dbhdid.ky.gov/" },
  { state: "LA", waiverName: "New Opportunities Waiver (NOW)", estimatedWait: "5–12+ years", enrolledApprox: "~8,200", waitlistApprox: "~12,000", lastUpdated: "2025", contactUrl: "https://ldh.la.gov/page/home-and-community-based-services" },
  { state: "ME", waiverName: "Section 21/29 Waivers", estimatedWait: "1–3 years", enrolledApprox: "~4,800", waitlistApprox: "~1,200", lastUpdated: "2025", contactUrl: "https://www.maine.gov/dhhs/oads/" },
  { state: "MD", waiverName: "Community Pathways / Community Supports", estimatedWait: "3–7 years", enrolledApprox: "~20,000", waitlistApprox: "~4,000", lastUpdated: "2025", contactUrl: "https://dda.health.maryland.gov/" },
  { state: "MA", waiverName: "Adult Residential & Day Supports", estimatedWait: "2–5 years", enrolledApprox: "~36,000", waitlistApprox: "~4,500", lastUpdated: "2025", contactUrl: "https://www.mass.gov/orgs/department-of-developmental-services" },
  { state: "MI", waiverName: "Habilitation Supports Waiver", estimatedWait: "Under 1 year", enrolledApprox: "~55,000", waitlistApprox: "Minimal", lastUpdated: "2025", contactUrl: "https://www.michigan.gov/mdhhs/assistance-programs/medicaid/hcbs" },
  { state: "MN", waiverName: "DD Waiver / Brain Injury Waiver", estimatedWait: "Under 1 year", enrolledApprox: "~50,000", waitlistApprox: "Minimal", lastUpdated: "2025", contactUrl: "https://mn.gov/dhs/people-we-serve/people-with-disabilities/" },
  { state: "MS", waiverName: "ID/DD Waiver", estimatedWait: "3–6 years", enrolledApprox: "~4,000", waitlistApprox: "~3,200", lastUpdated: "2025", contactUrl: "https://medicaid.ms.gov/" },
  { state: "MO", waiverName: "Partnership for Hope Waiver", estimatedWait: "1–3 years", enrolledApprox: "~14,000", waitlistApprox: "~2,500", lastUpdated: "2025", contactUrl: "https://dmh.mo.gov/dev-disabilities" },
  { state: "MT", waiverName: "Comprehensive & Supports DD Waiver", estimatedWait: "1–3 years", enrolledApprox: "~3,200", waitlistApprox: "~700", lastUpdated: "2025", contactUrl: "https://dphhs.mt.gov/DSDP/DDP" },
  { state: "NE", waiverName: "DD Adult Day & Residential", estimatedWait: "2–5 years", enrolledApprox: "~5,500", waitlistApprox: "~2,300", lastUpdated: "2025", contactUrl: "https://dhhs.ne.gov/Pages/DD-Services.aspx" },
  { state: "NV", waiverName: "HCBS Waiver for Persons with ID", estimatedWait: "2–4 years", enrolledApprox: "~3,500", waitlistApprox: "~1,500", lastUpdated: "2025", contactUrl: "https://adsd.nv.gov/" },
  { state: "NH", waiverName: "DD Waiver", estimatedWait: "1–2 years", enrolledApprox: "~4,100", waitlistApprox: "~600", lastUpdated: "2025", contactUrl: "https://www.dhhs.nh.gov/programs-services/disability/developmental-services" },
  { state: "NJ", waiverName: "Supports Program / Community Care", estimatedWait: "3–7 years", enrolledApprox: "~18,000", waitlistApprox: "~9,000", lastUpdated: "2025", contactUrl: "https://www.nj.gov/humanservices/ddd/" },
  { state: "NM", waiverName: "DD Waiver / Mi Via", estimatedWait: "2–6 years", enrolledApprox: "~5,000", waitlistApprox: "~6,200", lastUpdated: "2025", contactUrl: "https://www.nmhealth.org/about/ddsd/" },
  { state: "NY", waiverName: "OPWDD HCBS Waiver", estimatedWait: "Under 1 year", enrolledApprox: "~100,000+", waitlistApprox: "Minimal", lastUpdated: "2025", contactUrl: "https://opwdd.ny.gov/" },
  { state: "NC", waiverName: "Innovations Waiver", estimatedWait: "5–10+ years", enrolledApprox: "~12,000", waitlistApprox: "~15,000", lastUpdated: "2025", contactUrl: "https://www.ncdhhs.gov/divisions/mental-health-developmental-disabilities-and-substance-use-services" },
  { state: "ND", waiverName: "Traditional/DD HCBS", estimatedWait: "Under 1 year", enrolledApprox: "~5,500", waitlistApprox: "Minimal", lastUpdated: "2025", contactUrl: "https://www.nd.gov/dhs/services/disabilities/" },
  { state: "OH", waiverName: "Individual Options / Level One", estimatedWait: "3–8 years", enrolledApprox: "~42,000", waitlistApprox: "~25,000", lastUpdated: "2025", contactUrl: "https://dodd.ohio.gov/" },
  { state: "OK", waiverName: "In-Home Supports / Community Waiver", estimatedWait: "2–5 years", enrolledApprox: "~6,700", waitlistApprox: "~5,100", lastUpdated: "2025", contactUrl: "https://oklahoma.gov/ohca.html" },
  { state: "OR", waiverName: "K Plan / DD Services", estimatedWait: "Under 1 year", enrolledApprox: "~28,000", waitlistApprox: "Minimal", lastUpdated: "2025", contactUrl: "https://www.oregon.gov/odhs/developmental-disabilities" },
  { state: "PA", waiverName: "Consolidated & Person/Family Directed", estimatedWait: "2–5 years", enrolledApprox: "~52,000", waitlistApprox: "~13,000", lastUpdated: "2025", contactUrl: "https://www.dhs.pa.gov/Services/Disabilities-Aging/Pages/default.aspx" },
  { state: "RI", waiverName: "DD Waiver / Personal Choice", estimatedWait: "Under 1 year", enrolledApprox: "~4,200", waitlistApprox: "Minimal", lastUpdated: "2025", contactUrl: "https://bhddh.ri.gov/" },
  { state: "SC", waiverName: "ID/RD Waiver", estimatedWait: "5–10+ years", enrolledApprox: "~6,000", waitlistApprox: "~8,500", lastUpdated: "2025", contactUrl: "https://ddsn.sc.gov/" },
  { state: "SD", waiverName: "CHOICES Waiver", estimatedWait: "1–2 years", enrolledApprox: "~2,500", waitlistApprox: "~400", lastUpdated: "2025", contactUrl: "https://dhs.sd.gov/developmentaldisabilities/" },
  { state: "TN", waiverName: "ECF CHOICES", estimatedWait: "2–4 years", enrolledApprox: "~14,000", waitlistApprox: "~5,000", lastUpdated: "2025", contactUrl: "https://www.tn.gov/didd.html" },
  { state: "TX", waiverName: "HCS / CLASS / DBMD Waivers", estimatedWait: "10–15+ years", enrolledApprox: "~30,000", waitlistApprox: "~100,000+", lastUpdated: "2025", contactUrl: "https://www.hhs.texas.gov/services/disability/intellectual-or-developmental-disabilities-idd-long-term-care" },
  { state: "UT", waiverName: "Community Supports Waiver", estimatedWait: "2–5 years", enrolledApprox: "~5,800", waitlistApprox: "~2,400", lastUpdated: "2025", contactUrl: "https://dspd.utah.gov/" },
  { state: "VT", waiverName: "Developmental Services", estimatedWait: "Under 1 year", enrolledApprox: "~3,600", waitlistApprox: "Minimal", lastUpdated: "2025", contactUrl: "https://ddsd.vermont.gov/" },
  { state: "VA", waiverName: "DD Waivers (CL, FIS, BI)", estimatedWait: "5–12+ years", enrolledApprox: "~12,000", waitlistApprox: "~14,000", lastUpdated: "2025", contactUrl: "https://dbhds.virginia.gov/" },
  { state: "WA", waiverName: "Individual & Family Services / Basic Plus", estimatedWait: "Under 1 year for basic", enrolledApprox: "~48,000", waitlistApprox: "~1,500", lastUpdated: "2025", contactUrl: "https://www.dshs.wa.gov/dda" },
  { state: "WV", waiverName: "IDD Waiver", estimatedWait: "1–3 years", enrolledApprox: "~5,200", waitlistApprox: "~1,100", lastUpdated: "2025", contactUrl: "https://dhhr.wv.gov/bms/hcbs/Pages/default.aspx" },
  { state: "WI", waiverName: "IRIS / Family Care", estimatedWait: "Under 1 year", enrolledApprox: "~53,000", waitlistApprox: "Minimal", lastUpdated: "2025", contactUrl: "https://www.dhs.wisconsin.gov/familycare/" },
  { state: "WY", waiverName: "Comprehensive & Supports DD Waivers", estimatedWait: "1–3 years", enrolledApprox: "~1,800", waitlistApprox: "~300", lastUpdated: "2025", contactUrl: "https://health.wyo.gov/behavioralhealth/dd/" },
];

/* ──────────────────────────────────────────────────────────
   Direct Directory: ABLE Program Coordinators by State
   ────────────────────────────────────────────────────────── */

export interface DirectoryEntry {
  state: StateCode;
  programName: string;
  contactName: string | null;
  email: string | null;
  phone: string | null;
  websiteUrl: string;
}

export const directoryData: DirectoryEntry[] = [
  { state: "AL", programName: "ABLE Alabama (Bama ABLE)", contactName: "State Treasurer's Office", email: "able@treasury.alabama.gov", phone: "(334) 242-7500", websiteUrl: "https://treasury.alabama.gov/able/" },
  { state: "AK", programName: "Alaska ABLE", contactName: "Alaska ABLE Plan", email: null, phone: "(800) 770-2253", websiteUrl: "https://savewithable.com/ak/home.html" },
  { state: "AZ", programName: "AZ ABLE", contactName: "AZ529/ABLE Administrator", email: "azable@az529.gov", phone: "(602) 542-7529", websiteUrl: "https://az529.gov/azable/" },
  { state: "AR", programName: "Arkansas ABLE", contactName: "Treasurer of State", email: null, phone: "(501) 682-5888", websiteUrl: "https://savewithable.com/ar/home.html" },
  { state: "CA", programName: "CalABLE", contactName: "CalABLE Program", email: "info@calable.ca.gov", phone: "(833) 225-2253", websiteUrl: "https://www.calable.ca.gov/" },
  { state: "CO", programName: "Colorado ABLE", contactName: "Colorado ABLE Savings Program", email: "info@coloradoable.com", phone: "(800) 620-2253", websiteUrl: "https://www.coloradoable.com/" },
  { state: "CT", programName: "ABLE CT", contactName: "Office of the Treasurer", email: "ablect@ct.gov", phone: "(860) 702-3000", websiteUrl: "https://www.ableact.com/ct/" },
  { state: "DE", programName: "STABLE Delaware", contactName: "Office of the State Treasurer", email: null, phone: "(800) 439-1653", websiteUrl: "https://www.stableaccount.com/de/" },
  { state: "DC", programName: "DC ABLE", contactName: "DC Office of Finance & Treasury", email: null, phone: "(844) 463-2225", websiteUrl: "https://savewithable.com/dc/home.html" },
  { state: "FL", programName: "ABLE United", contactName: "ABLE United Program", email: "info@ableunited.com", phone: "(888) 524-2253", websiteUrl: "https://www.ableunited.com/" },
  { state: "GA", programName: "Georgia STABLE", contactName: "Georgia ABLE Program", email: null, phone: "(800) 439-1653", websiteUrl: "https://www.stableaccount.com/ga/" },
  { state: "HI", programName: "Hawaii ABLE", contactName: "Hawaii ABLE Savings", email: null, phone: "(844) 463-2225", websiteUrl: "https://savewithable.com/hi/home.html" },
  { state: "ID", programName: "Idaho ABLE", contactName: "Idaho ABLE Plan", email: null, phone: "(844) 463-2225", websiteUrl: "https://savewithable.com/id/home.html" },
  { state: "IL", programName: "Illinois ABLE", contactName: "Illinois Treasurer's Office", email: "able@illinoistreasurer.gov", phone: "(888) 609-8080", websiteUrl: "https://www.illinoisable.com/" },
  { state: "IN", programName: "INvestABLE Indiana", contactName: "INvestABLE Program", email: "info@investableindiana.org", phone: "(866) 400-2253", websiteUrl: "https://www.investableindiana.org/" },
  { state: "IA", programName: "IAble", contactName: "Iowa Treasurer of State", email: "iable@iowatreasurer.gov", phone: "(888) 609-8910", websiteUrl: "https://iable.gov/" },
  { state: "KS", programName: "Kansas ABLE", contactName: "Kansas State Treasurer", email: "able@treasurer.ks.gov", phone: "(888) 609-8914", websiteUrl: "https://kansasable.gov/" },
  { state: "KY", programName: "STABLE Kentucky", contactName: "Kentucky ABLE Program", email: null, phone: "(800) 439-1653", websiteUrl: "https://www.stableaccount.com/ky/" },
  { state: "LA", programName: "Louisiana ABLE", contactName: "Louisiana ABLE Accounts", email: null, phone: "(800) 259-5626", websiteUrl: "https://savewithable.com/la/home.html" },
  { state: "ME", programName: "Maine ABLE", contactName: "Maine ABLE Plan", email: null, phone: "(844) 463-2225", websiteUrl: "https://savewithable.com/me/home.html" },
  { state: "MD", programName: "Maryland ABLE", contactName: "Maryland 529 / ABLE", email: "mdable@maryland529.com", phone: "(855) 572-2253", websiteUrl: "https://maryland529.com/maryland-able" },
  { state: "MA", programName: "Attainable", contactName: "Massachusetts ABLE Coordinator", email: "attainable@state.ma.us", phone: "(888) 609-8917", websiteUrl: "https://attainable.com/" },
  { state: "MI", programName: "MiABLE", contactName: "MiABLE Program", email: "info@miable.org", phone: "(844) 656-2253", websiteUrl: "https://www.miable.org/" },
  { state: "MN", programName: "Minnesota ABLE", contactName: "MN ABLE Plan", email: "able@mnplan.org", phone: "(844) 463-2225", websiteUrl: "https://savewithable.com/mn/home.html" },
  { state: "MS", programName: "Mississippi ABLE", contactName: "State Treasurer", email: null, phone: "(800) 439-1653", websiteUrl: "https://www.stableaccount.com/ms/" },
  { state: "MO", programName: "MO ABLE", contactName: "Missouri ABLE Program", email: "moable@treasurer.mo.gov", phone: "(888) 609-3297", websiteUrl: "https://moable.com/" },
  { state: "MT", programName: "Montana ABLE", contactName: "Montana ABLE Plan", email: null, phone: "(800) 770-2253", websiteUrl: "https://savewithable.com/mt/home.html" },
  { state: "NE", programName: "Enable Savings", contactName: "Nebraska State Treasurer", email: "enable@nebraska.gov", phone: "(888) 380-2253", websiteUrl: "https://www.enablesavings.com/" },
  { state: "NV", programName: "Nevada ABLE", contactName: "Nevada Treasurer", email: null, phone: "(844) 463-2225", websiteUrl: "https://savewithable.com/nv/home.html" },
  { state: "NH", programName: "New Hampshire ABLE", contactName: "NH Treasury", email: null, phone: "(844) 463-2225", websiteUrl: "https://savewithable.com/nh/home.html" },
  { state: "NJ", programName: "NJ ABLE", contactName: "NJ ABLE Program", email: "njable@nj.gov", phone: "(800) 439-1653", websiteUrl: "https://www.savewithable.com/njable/home.html" },
  { state: "NM", programName: "New Mexico ABLE", contactName: "NM ABLE Plan", email: null, phone: "(844) 463-2225", websiteUrl: "https://savewithable.com/nm/home.html" },
  { state: "NY", programName: "NY ABLE", contactName: "NY ABLE Program", email: "nyable@osc.ny.gov", phone: "(855) 772-2253", websiteUrl: "https://www.mynyable.org/" },
  { state: "NC", programName: "NC ABLE", contactName: "North Carolina ABLE", email: "ncable@nctreasurer.com", phone: "(888) 609-8919", websiteUrl: "https://www.ncable.org/" },
  { state: "ND", programName: "North Dakota ABLE", contactName: "ND ABLE Plan", email: null, phone: "(844) 463-2225", websiteUrl: "https://savewithable.com/nd/home.html" },
  { state: "OH", programName: "STABLE Account (Ohio)", contactName: "Ohio STABLE Program", email: "stable@tos.ohio.gov", phone: "(800) 439-1653", websiteUrl: "https://www.stableaccount.com/" },
  { state: "OK", programName: "Oklahoma ABLE", contactName: "ABLE Savings Plan", email: null, phone: "(844) 463-2225", websiteUrl: "https://savewithable.com/ok/home.html" },
  { state: "OR", programName: "Oregon ABLE Savings", contactName: "Oregon ABLE Program", email: "oregonable@state.or.us", phone: "(888) 609-8920", websiteUrl: "https://oregonablesavings.com/" },
  { state: "PA", programName: "PA ABLE", contactName: "Pennsylvania Treasury", email: "paable@patreasury.gov", phone: "(855) 529-2253", websiteUrl: "https://www.paable.gov/" },
  { state: "RI", programName: "Rhode Island ABLE", contactName: "RI Treasury", email: null, phone: "(844) 463-2225", websiteUrl: "https://savewithable.com/ri/home.html" },
  { state: "SC", programName: "Palmetto ABLE Savings", contactName: "SC Treasurer", email: "palmetto@sto.sc.gov", phone: "(800) 439-1653", websiteUrl: "https://www.palmettosavings.com/able/" },
  { state: "SD", programName: "South Dakota ABLE", contactName: "SD ABLE Plan", email: null, phone: "(844) 463-2225", websiteUrl: "https://savewithable.com/sd/home.html" },
  { state: "TN", programName: "ABLE TN", contactName: "Tennessee Treasury", email: "abletn@treasury.tn.gov", phone: "(844) 223-2253", websiteUrl: "https://abletn.gov/" },
  { state: "TX", programName: "Texas ABLE", contactName: "Texas Comptroller", email: "texasable@cpa.texas.gov", phone: "(844) 463-2225", websiteUrl: "https://www.texasable.org/" },
  { state: "UT", programName: "Utah ABLE", contactName: "Utah ABLE Plan", email: null, phone: "(800) 418-2551", websiteUrl: "https://my529.org/able/" },
  { state: "VT", programName: "Vermont ABLE", contactName: "VT Treasurer", email: null, phone: "(844) 463-2225", websiteUrl: "https://savewithable.com/vt/home.html" },
  { state: "VA", programName: "ABLEnow", contactName: "Virginia529 / ABLEnow", email: "ablenow@virginia529.com", phone: "(844) 462-2536", websiteUrl: "https://www.ablenow.com/" },
  { state: "WA", programName: "Washington State ABLE", contactName: "WA ABLE Plan", email: null, phone: "(844) 463-2225", websiteUrl: "https://savewithable.com/wa/home.html" },
  { state: "WV", programName: "STABLE West Virginia", contactName: "WV Treasurer", email: null, phone: "(800) 439-1653", websiteUrl: "https://www.stableaccount.com/wv/" },
  { state: "WI", programName: "Wisconsin ABLE", contactName: "WI ABLE Plan", email: null, phone: "(844) 463-2225", websiteUrl: "https://savewithable.com/wi/home.html" },
  { state: "WY", programName: "Wyoming ABLE", contactName: "WY State Treasurer", email: null, phone: "(844) 463-2225", websiteUrl: "https://savewithable.com/wy/home.html" },
];

/* ──────────────────────────────────────────────────────────
   Eligibility Quiz: question tree
   ────────────────────────────────────────────────────────── */

export interface QuizOption {
  label: string;
  value: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  helpText?: string;
  options: QuizOption[];
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: "onset",
    question: "When did the disability or symptoms first appear?",
    helpText: "This affects eligibility for certain federal programs.",
    options: [
      { label: "Before age 46", value: "before46" },
      { label: "Age 46 or later", value: "46orLater" },
    ],
  },
  {
    id: "income",
    question: "Is the household gross monthly income below $2,000 for an individual (or $3,000 for a couple)?",
    helpText: "Approximate SSI/Medicaid threshold for 2025. Exact limits vary by state.",
    options: [
      { label: "Yes, below that", value: "low" },
      { label: "No, above that", value: "higher" },
      { label: "Not sure", value: "unsure" },
    ],
  },
  {
    id: "workHistory",
    question: "Has the person worked and paid Social Security taxes for at least 5 of the last 10 years?",
    helpText: "Work credits determine SSDI eligibility. Younger people may need fewer credits.",
    options: [
      { label: "Yes", value: "yes" },
      { label: "No or very little", value: "no" },
      { label: "Not sure", value: "unsure" },
    ],
  },
];

export interface QuizResult {
  program: string;
  why: string;
  nextStep: string;
}

export function getQuizResults(answers: Record<string, string>): QuizResult[] {
  const results: QuizResult[] = [];

  if (answers.income === "low" || answers.income === "unsure") {
    results.push({
      program: "Supplemental Security Income (SSI)",
      why: "SSI provides monthly cash for people with limited income and resources who are disabled.",
      nextStep: "Apply at your local Social Security office or at ssa.gov/ssi.",
    });
    results.push({
      program: "Medicaid",
      why: "Low-income individuals with disabilities often qualify for Medicaid, which covers healthcare and can fund HCBS waivers.",
      nextStep: "Apply through your state Medicaid agency or healthcare.gov.",
    });
  }

  if (answers.workHistory === "yes") {
    results.push({
      program: "Social Security Disability Insurance (SSDI)",
      why: "SSDI pays benefits to workers who become disabled and have enough work credits.",
      nextStep: "Apply online at ssa.gov/disability or call 1-800-772-1213.",
    });
  }

  if (answers.onset === "before46") {
    results.push({
      program: "ABLE Account",
      why: "People whose disability began before age 46 can open a tax-advantaged ABLE savings account without losing benefits.",
      nextStep: "Find your state's ABLE program in the Direct Directory on this site.",
    });
  }

  results.push({
    program: "HCBS Waivers (Home & Community-Based Services)",
    why: "Regardless of other eligibility, almost everyone should get on their state's HCBS waiver waitlist as soon as possible—waits can be 10+ years.",
    nextStep: "Check the Waitlist Tracker on this site, then contact your state DD/ID agency.",
  });

  if (answers.income === "low" || answers.income === "unsure") {
    results.push({
      program: "SNAP (Food Stamps)",
      why: "Helps buy food for low-income households. Many disability households qualify.",
      nextStep: "Apply at your local SNAP office or at fns.usda.gov/snap.",
    });
  }

  if (answers.income === "higher" && answers.workHistory === "no") {
    results.push({
      program: "Vocational Rehabilitation (VR)",
      why: "State VR agencies help with job training and placement. No income limit for most services.",
      nextStep: "Contact your state Vocational Rehabilitation agency.",
    });
  }

  return results;
}

/* ──────────────────────────────────────────────────────────
   Document Checklists
   ────────────────────────────────────────────────────────── */

export interface ChecklistItem {
  text: string;
  tip?: string;
}

export interface Checklist {
  id: string;
  title: string;
  description: string;
  icon: string;
  items: ChecklistItem[];
}

export const checklists: Checklist[] = [
  {
    id: "able-account",
    title: "Opening an ABLE Account",
    description: "What to bring to the bank or have ready online.",
    icon: "🏦",
    items: [
      { text: "Social Security Number of the beneficiary" },
      { text: "Government-issued photo ID (driver's license, state ID, or passport)" },
      { text: "Proof of disability onset before age 46", tip: "SSI/SSDI award letter, letter from a doctor, or IEP/school records showing diagnosis." },
      { text: "Beneficiary date of birth" },
      { text: "Bank account or routing number for funding", tip: "Some ABLE programs let you fund by check or payroll deduction too." },
      { text: "Contact information (address, email, phone)" },
      { text: "Successor/authorized signer info (optional)", tip: "A parent, guardian, or power of attorney who can manage the account." },
    ],
  },
  {
    id: "ssi-application",
    title: "Applying for SSI",
    description: "Documents for your Social Security office appointment.",
    icon: "📋",
    items: [
      { text: "Social Security card or number" },
      { text: "Birth certificate or other proof of age" },
      { text: "Proof of U.S. citizenship or eligible immigration status" },
      { text: "Medical records and doctor contact info", tip: "Names, addresses, and phone numbers of all doctors, hospitals, and clinics." },
      { text: "List of all medications with dosages" },
      { text: "Most recent tax return (or W-2 / 1099)" },
      { text: "Proof of income (pay stubs, benefit award letters)" },
      { text: "Bank statements (checking, savings, CDs)", tip: "SSI has a $2,000 resource limit ($3,000 for a couple). ABLE accounts are excluded up to $100,000." },
      { text: "Proof of living arrangements (lease, mortgage, bills)" },
      { text: "IEP or school records (for children)" },
      { text: "Worker's comp or other disability benefit info (if any)" },
    ],
  },
  {
    id: "ssdi-application",
    title: "Applying for SSDI",
    description: "Documents for a Social Security Disability Insurance claim.",
    icon: "📄",
    items: [
      { text: "Social Security card or number" },
      { text: "Birth certificate" },
      { text: "Medical records and doctor contact info" },
      { text: "List of all medications with dosages" },
      { text: "Work history for the last 15 years", tip: "Job titles, dates, physical requirements, and pay." },
      { text: "Most recent W-2 or tax return" },
      { text: "Military discharge papers (DD-214), if applicable" },
      { text: "Worker's comp or other disability benefit info" },
    ],
  },
  {
    id: "medicaid-waiver",
    title: "Applying for a Medicaid / HCBS Waiver",
    description: "What your state DD/ID agency will typically request.",
    icon: "🏥",
    items: [
      { text: "Proof of identity (ID, birth certificate)" },
      { text: "Social Security Number" },
      { text: "Proof of state residency (utility bill, lease)" },
      { text: "Proof of income and assets" },
      { text: "Medical or psychological evaluation", tip: "Many states require an assessment using their own form (e.g., SIS, ICAP)." },
      { text: "Diagnosis and treatment records" },
      { text: "Guardianship or POA documents (if applicable)" },
      { text: "Current service plan or IEP (if transitioning from school)" },
      { text: "Immunization records (some waivers require this)" },
    ],
  },
  {
    id: "doctor-visit",
    title: "Doctor Visit for Disability Documentation",
    description: "What to show your doctor when you need strong documentation.",
    icon: "🩺",
    items: [
      { text: "Insurance card and photo ID" },
      { text: "List of all current medications and dosages" },
      { text: "Written summary of daily limitations", tip: "Describe a typical day: what's hard, what you can't do, and how long tasks take." },
      { text: "Previous medical records or diagnostic reports" },
      { text: "Names and dates of past hospitalizations or ER visits" },
      { text: "List of specific questions to ask the doctor", tip: "Ask: \"Can you document that I am unable to perform [specific activity]?\"" },
      { text: "Symptom diary or log (2–4 weeks)", tip: "Track pain levels, seizures, meltdowns, sleep issues, etc. with dates and times." },
      { text: "School IEP or workplace accommodations (if any)" },
    ],
  },
  {
    id: "special-needs-trust",
    title: "Setting Up a Special Needs Trust",
    description: "What your attorney will need to draft the trust.",
    icon: "⚖️",
    items: [
      { text: "Beneficiary's full legal name and date of birth" },
      { text: "Beneficiary's Social Security Number" },
      { text: "Documentation of disability" },
      { text: "Name and contact info of the trustee", tip: "Can be a family member, professional trustee, or pooled trust organization." },
      { text: "Name of a successor trustee" },
      { text: "Inventory of assets to fund the trust" },
      { text: "List of current government benefits received", tip: "SSI, Medicaid, SNAP, etc.—the attorney needs this to avoid disqualifying the beneficiary." },
      { text: "Letter of intent (goals, preferences, routines)", tip: "Not legally binding, but helps future caregivers understand the beneficiary's needs and wishes." },
    ],
  },
];
