export interface FederalRule {
  id: string;
  title: string;
  source: string;
  sourceUrl: string;
  sections: { heading: string; body: string }[];
}

export const federalRules: FederalRule[] = [
  {
    id: "ssi",
    title: "Supplemental Security Income (SSI)",
    source: "Social Security Administration",
    sourceUrl: "https://www.ssa.gov/ssi",
    sections: [
      {
        heading: "What it is",
        body: "Monthly cash payments for people who are disabled, blind, or 65+ and have very limited income and resources. Children with disabilities can also qualify.",
      },
      {
        heading: "Income limits",
        body: "The federal benefit rate (FBR) for 2025 is $967/month for an individual and $1,450/month for a couple. Some states add a supplement on top. Not all income counts—SSA excludes the first $20 of most income and the first $65 of earned income, then reduces your check by $1 for every $2 earned after that.",
      },
      {
        heading: "Asset limits",
        body: "Countable resources must be below $2,000 for an individual or $3,000 for a couple. Your home, one vehicle, and household goods generally don't count. ABLE account balances up to $100,000 and properly structured special needs trusts also don't count.",
      },
      {
        heading: "How to apply",
        body: "Apply at your local Social Security office, call 1-800-772-1213 (TTY 1-800-325-0778), or start online at ssa.gov. Bring medical records, proof of income, and bank statements.",
      },
    ],
  },
  {
    id: "ssdi",
    title: "Social Security Disability Insurance (SSDI)",
    source: "Social Security Administration",
    sourceUrl: "https://www.ssa.gov/disability",
    sections: [
      {
        heading: "What it is",
        body: "Monthly benefits for workers who paid Social Security taxes and can no longer work due to a disability. Adult children disabled before age 22 may qualify on a parent's record.",
      },
      {
        heading: "Substantial Gainful Activity (SGA)",
        body: "In 2025, earning more than $1,620/month (or $2,700 if blind) generally means SSA considers you able to do substantial work. During a Trial Work Period you can earn more and still keep benefits for up to 9 months.",
      },
      {
        heading: "No asset limit",
        body: "Unlike SSI, SSDI has no limit on savings or resources. Eligibility is based on your work history and medical condition, not your bank balance.",
      },
      {
        heading: "Medicare after 24 months",
        body: "After receiving SSDI for 24 months, you automatically enroll in Medicare. This is separate from Medicaid (which is income-based).",
      },
    ],
  },
  {
    id: "irs-tax-credits",
    title: "IRS Tax Credits & Deductions for Disabilities",
    source: "Internal Revenue Service",
    sourceUrl: "https://www.irs.gov/credits-deductions-for-individuals",
    sections: [
      {
        heading: "Child Tax Credit",
        body: "Up to $2,000 per qualifying child under 17. There is no age limit if your dependent is permanently and totally disabled. Up to $1,700 may be refundable as the Additional Child Tax Credit even if you owe no tax.",
      },
      {
        heading: "Earned Income Tax Credit (EITC)",
        body: "A refundable credit for low-to-moderate income workers. With three or more children, the max is about $7,830 (2024 tax year). Having a child with a disability does not change the credit amount, but it can extend eligibility if the child lives with you and doesn't file a joint return.",
      },
      {
        heading: "Credit for Other Dependents",
        body: "If your disabled dependent is 17 or older (or doesn't qualify for the Child Tax Credit), you may claim a $500 nonrefundable credit per dependent.",
      },
      {
        heading: "Medical expense deduction",
        body: "You can deduct unreimbursed medical expenses that exceed 7.5% of your adjusted gross income. For disabilities, this can include therapy, special equipment, home modifications, and certain travel costs for medical care.",
      },
      {
        heading: "ABLE account tax benefits",
        body: "Contributions to an ABLE account are not federally tax-deductible, but earnings grow tax-free and withdrawals for qualified disability expenses are not taxed. Some states offer a state tax deduction for contributions.",
      },
    ],
  },
  {
    id: "able-federal",
    title: "ABLE Accounts — Federal Rules",
    source: "ABLE National Resource Center",
    sourceUrl: "https://www.ablenrc.org",
    sections: [
      {
        heading: "Who qualifies",
        body: "Anyone whose significant disability began before age 26 (raised from 26 to 46 starting in 2026 under the ABLE Age Adjustment Act). You must be receiving SSI or SSDI, or be able to self-certify that you meet Social Security's disability criteria.",
      },
      {
        heading: "Contribution limits",
        body: "Total annual contributions from all sources cannot exceed the federal gift tax exclusion ($18,000 in 2024). ABLE-to-work participants who don't have an employer retirement plan can contribute an additional amount up to the federal poverty level for a one-person household.",
      },
      {
        heading: "How it protects benefits",
        body: "The first $100,000 in an ABLE account is excluded from SSI's $2,000 asset limit. If your ABLE balance exceeds $100,000, SSI payments are suspended (not terminated)—they restart when the balance drops. ABLE funds do not count for Medicaid eligibility regardless of the balance.",
      },
      {
        heading: "Qualified disability expenses",
        body: "Education, housing, transportation, health and wellness, assistive technology, employment support, financial management, legal fees, funeral/burial, and basic living expenses. The definition is broad—most disability-related costs qualify.",
      },
    ],
  },
  {
    id: "medicaid",
    title: "Medicaid & Disability",
    source: "Centers for Medicare & Medicaid Services",
    sourceUrl: "https://www.medicaid.gov",
    sections: [
      {
        heading: "What it covers",
        body: "Health coverage for low-income individuals. For people with disabilities, Medicaid often covers services that Medicare and private insurance don't: personal care aides, home modifications, day programs, and Home and Community-Based Services (HCBS) waiver programs.",
      },
      {
        heading: "Eligibility",
        body: "Rules vary by state. Most SSI recipients automatically get Medicaid. Many states have expanded Medicaid to cover adults up to 138% of the federal poverty level. Some states have special Medicaid buy-in programs that let people with disabilities work and keep Medicaid.",
      },
      {
        heading: "HCBS Waivers",
        body: "State-run programs that pay for care at home or in the community instead of institutions. Services vary but can include personal care, respite, supported employment, home modifications, and specialized therapies. Most have waiting lists—apply as early as possible.",
      },
      {
        heading: "Protecting Medicaid while saving",
        body: "ABLE accounts (any balance) and special needs trusts do not count toward Medicaid eligibility. This means you can save for your loved one's future without risking their health coverage.",
      },
    ],
  },
  {
    id: "special-needs-trusts",
    title: "Special Needs Trusts",
    source: "Social Security Administration / Legal",
    sourceUrl: "https://www.ssa.gov/ssi/spotlights/spot-trusts.htm",
    sections: [
      {
        heading: "What they are",
        body: "A legal arrangement where a trustee holds and manages money for a person with a disability. Properly drafted, the trust's assets don't count for SSI or Medicaid, so the person keeps their benefits.",
      },
      {
        heading: "First-party (self-settled) trusts",
        body: "Funded with the disabled person's own money (inheritance, lawsuit settlement, back pay). Must be set up before age 65. When the person passes away, the state must be repaid for Medicaid costs from remaining funds.",
      },
      {
        heading: "Third-party trusts",
        body: "Funded by someone else (parent, grandparent, etc.). No age limit. No Medicaid payback requirement. Remaining funds go to whomever the trust names. This is the most common type for family planning.",
      },
      {
        heading: "Pooled trusts",
        body: "Run by nonprofits. Accounts are pooled for investment but tracked separately. Good for people who don't have enough money to justify a standalone trust. Often have lower setup costs.",
      },
    ],
  },
];
