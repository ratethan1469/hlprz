export interface QuestionOption {
  id: string;
  label: string;
  description?: string;
}

export interface QuestionStep {
  id: string;
  title: string;
  subtitle: string;
  type: "single" | "multi" | "select";
  options: QuestionOption[];
  required?: boolean;
}

export const questionnaireSteps: QuestionStep[] = [
  {
    id: "relationship",
    title: "First, tell us about you",
    subtitle: "Who are you in relation to the person with special needs?",
    type: "single",
    required: true,
    options: [
      { id: "parent", label: "Parent", description: "Mom, dad, step-parent, adoptive parent" },
      { id: "grandparent", label: "Grandparent" },
      { id: "sibling", label: "Sibling" },
      { id: "spouse", label: "Spouse or partner" },
      { id: "caregiver", label: "Caregiver", description: "Non-family caregiver" },
      { id: "self", label: "Self-advocate", description: "I have a disability myself" },
      { id: "professional", label: "Professional", description: "Social worker, advocate, case manager" },
    ],
  },
  {
    id: "age_range",
    title: "How old is your loved one?",
    subtitle: "This shapes which programs, transitions, and legal steps matter most right now.",
    type: "single",
    required: true,
    options: [
      { id: "0-2", label: "Under 3", description: "Early intervention" },
      { id: "3-5", label: "3 to 5", description: "Preschool / early childhood" },
      { id: "6-12", label: "6 to 12", description: "School age" },
      { id: "13-17", label: "13 to 17", description: "Adolescent" },
      { id: "18-21", label: "18 to 21", description: "Transition to adulthood" },
      { id: "22-30", label: "22 to 30", description: "Young adult" },
      { id: "31-45", label: "31 to 45" },
      { id: "46-64", label: "46 to 64" },
      { id: "65+", label: "65 or older" },
    ],
  },
  {
    id: "conditions",
    title: "What conditions apply?",
    subtitle: "Select all that apply. This helps us tailor recommendations to your situation.",
    type: "multi",
    options: [
      { id: "autism", label: "Autism spectrum" },
      { id: "down-syndrome", label: "Down syndrome" },
      { id: "cerebral-palsy", label: "Cerebral palsy" },
      { id: "intellectual", label: "Intellectual disability" },
      { id: "physical", label: "Physical disability" },
      { id: "mental-health", label: "Mental health condition" },
      { id: "sensory", label: "Sensory disability", description: "Deaf, blind, or deaf-blind" },
      { id: "tbi", label: "Traumatic brain injury" },
      { id: "developmental-other", label: "Other developmental disability" },
      { id: "other", label: "Other / prefer not to say" },
    ],
  },
  {
    id: "current_benefits",
    title: "What benefits do they currently receive?",
    subtitle: "Select all that apply. Not sure? That's okay — we'll help you figure it out.",
    type: "multi",
    options: [
      { id: "ssi", label: "SSI", description: "Supplemental Security Income" },
      { id: "ssdi", label: "SSDI", description: "Social Security Disability Insurance" },
      { id: "medicaid", label: "Medicaid" },
      { id: "medicare", label: "Medicare" },
      { id: "snap", label: "SNAP", description: "Food stamps" },
      { id: "housing", label: "Housing voucher", description: "Section 8 or similar" },
      { id: "hcbs", label: "HCBS waiver services", description: "Home and community-based services" },
      { id: "able", label: "ABLE account" },
      { id: "none", label: "None of the above" },
      { id: "unsure", label: "Not sure" },
    ],
  },
  {
    id: "planning_status",
    title: "What planning have you already done?",
    subtitle: "This helps us know where you are on the journey. No judgment — most families are just getting started.",
    type: "multi",
    options: [
      { id: "special-needs-trust", label: "Special needs trust", description: "First-party or third-party" },
      { id: "will", label: "Will or estate plan" },
      { id: "guardianship", label: "Guardianship or conservatorship" },
      { id: "power-of-attorney", label: "Power of attorney" },
      { id: "letter-of-intent", label: "Letter of Intent", description: "Document with routines, needs, and wishes" },
      { id: "future-team", label: "Named a future support team", description: "People who step in when you can't" },
      { id: "life-insurance", label: "Life insurance for trust funding" },
      { id: "nothing-yet", label: "Haven't started yet", description: "That's completely okay" },
      { id: "unsure-planning", label: "Not sure what I have" },
    ],
  },
  {
    id: "concerns",
    title: "What keeps you up at night?",
    subtitle: "Pick everything that resonates. There are no wrong answers.",
    type: "multi",
    required: true,
    options: [
      { id: "when-im-gone", label: "What happens when I'm gone", description: "The big one" },
      { id: "losing-benefits", label: "Losing benefits by saving or earning too much" },
      { id: "qualify", label: "Not knowing what we qualify for" },
      { id: "future-housing", label: "Where my loved one will live" },
      { id: "future-team", label: "Who will take care of them" },
      { id: "daily-costs", label: "Affording day-to-day care" },
      { id: "legal-protection", label: "Getting the right legal protections in place" },
      { id: "transition", label: "Transition to adulthood", description: "School ending, aging out of services" },
      { id: "employment", label: "Finding meaningful work for my loved one" },
      { id: "overwhelmed", label: "I'm overwhelmed and don't know where to start" },
    ],
  },
  {
    id: "state",
    title: "What state do you live in?",
    subtitle: "Programs, waitlists, and legal requirements vary by state. We'll find what applies to you.",
    type: "select",
    required: true,
    options: [],
  },
];

export type QuestionnaireAnswers = Record<string, string | string[]>;
