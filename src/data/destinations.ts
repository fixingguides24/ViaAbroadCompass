export interface BaselineDocItem {
  id: string;
  label: string;
  content: string;
}

export interface BaselineNepalData {
  title: string;
  intro: string;
  items: BaselineDocItem[];
}

export interface ProcessAndCostSection {
  title: string;
  stepsHeading: string;
  steps: string[];
  costsHeading: string;
  costs: string[];
}

export interface StandardSection {
  title: string;
  items: string[];
}

export interface CountrySnapshotMetric {
  label: string;
  value: string;
  note: string;
  targetTab: SectionTabId;
}

export interface CountryDestination {
  id: string;
  index: string;
  navName: string;
  title: string;
  visaPathway: string;
  regionLabel: string;
  snapshot: CountrySnapshotMetric[];
  section1: StandardSection;
  section2: StandardSection;
  section3: StandardSection;
  section4: StandardSection;
  section5: ProcessAndCostSection;
}

export type SectionTabId = 'all' | '1' | '2' | '3' | '4' | '5';

export const SECTION_TABS: { id: SectionTabId; label: string; shortLabel: string }[] = [
  { id: 'all', label: 'All 5 Sections', shortLabel: 'All 5 Sections' },
  { id: '1', label: '1. Academic Qualification & Docs', shortLabel: '1. Academic' },
  { id: '2', label: '2. Financial Docs & Requirements', shortLabel: '2. Financial' },
  { id: '3', label: '3. Government-Issued Docs', shortLabel: '3. Government' },
  { id: '4', label: '4. Docs to Be Made', shortLabel: '4. Docs to Make' },
  { id: '5', label: '5. Process Flow & Cost', shortLabel: '5. Process & Cost' },
];

export const BASELINE_NEPAL_DATA: BaselineNepalData = {
  title: 'Baseline Nepal-Side Documents Common to Almost All Destinations',
  intro:
    'Before diving into each country, nearly every application from Nepal (except India) requires these standard local documents:',
  items: [
    {
      id: 'government-issued',
      label: 'Government-Issued (Nepal)',
      content:
        'Valid Nepali Machine-Readable/e-Passport (at least 6–12 months beyond intended stay), Nepali Citizenship Certificate (translated & notarized), **No Objection Certificate (NOC)** from MoEST (NPR 2,000, except India), Ward Office **Relationship Certificate** (*Nata Pramanit*), **Annual Income Verification**, and **Tax Clearance Certificate** (*Kar Chuktani*).',
    },
    {
      id: 'docs-to-make',
      label: 'Documents to Be Made',
      content:
        "Statement of Purpose (SOP) / Motivation Letter, CV/Resume, Academic Letters of Recommendation (LORs), Sponsor's Affidavit of Support, and Property Valuation Report (where required).",
    },
  ],
};

export const DESTINATIONS: CountryDestination[] = [
  {
    id: 'australia',
    index: '01',
    navName: 'Australia',
    title: 'Australia',
    visaPathway: 'Student Visa – Subclass 500',
    regionLabel: 'Oceania',
    snapshot: [
      { label: '12-Month Living Floor', value: 'AUD 29,710', note: 'Main applicant + AUD 2,500 travel', targetTab: '2' },
      { label: 'Visa Charge (Subclass 500)', value: 'AUD 2,500', note: 'Effective 1 July 2026', targetTab: '5' },
      { label: 'Nepal MoEST NOC', value: 'Required (NPR 2,000)', note: 'Required before remittance & visa', targetTab: '3' },
      { label: 'Core Anchor Docs', value: 'CoE & OSHC', note: 'CRICOS provider + GS Statement', targetTab: '4' },
    ],
    section1: {
      title: '1. Academic Qualification and Documents',
      items: [
        "**Academic level:** Completion of NEB +2 / Grade 12 (typically minimum 55%–60% or GPA 2.4+) for Bachelor's; completion of a recognized 3- or 4-year Bachelor's degree (typically 55%–60%+) for Master's.",
        "**English proficiency:** IELTS Academic (typically 6.0 overall with no band below 5.5 for Bachelor's; 6.5 overall with no band below 6.0 for Master's), PTE Academic, or TOEFL iBT as required by the CRICOS-registered provider and DHA rules.",
        "**Required academic records:** SEE/SLC mark sheet, character, and provisional/grade certificates; +2/Grade 12 transcript, provisional, character, and migration certificates; Bachelor's transcript, provisional/degree, character, and migration certificates (if applying for Master's).",
        "**Equivalency:** CDC (Curriculum Development Centre) equivalency certificate if any prior qualification was completed outside Nepal's standard board.",
      ],
    },
    section2: {
      title: '2. Financial Documents and Requirements',
      items: [
        '**12-month living cost floor:** **AUD 29,710** for the main applicant, plus **AUD 10,394** for a spouse/de facto partner and **AUD 4,892** per dependent child (plus AUD 13,000–13,502/year schooling if school-aged children accompany).',
        '**Tuition & travel calculation:** Must also show 12 months of unpaid tuition fees (or full tuition if the course is under 12 months) plus travel costs (~**AUD 2,500** for applicants from Nepal).',
        '**Annual income option (alternative):** Personal annual income evidence of at least **AUD 87,856** (no family members) or **AUD 102,500** (with family members).',
        '**Accepted proof:** Official bank balance certificates and transaction statements from "A"-class banks showing gradual accumulation and explained large deposits, fixed deposits, or an official education loan sanction/disbursement letter from an approved financial institution, paired with sponsor income and tax proof.',
      ],
    },
    section3: {
      title: '3. Government-Issued Documents',
      items: [
        '**Nepal civil & tax records:** Valid Nepali passport, Nepali Citizenship Certificate (with certified English translation), Ward Office Relationship Certificate (*Nata Pramanit*), Annual Income Verification, and Tax Clearance Certificate (*Kar Chuktani*).',
        "**MoEST NOC:** No Objection Certificate from Nepal's Ministry of Education, Science and Technology (required before remitting tuition/living funds abroad and for visa processing).",
        '**Australian immigration & health:** **Confirmation of Enrolment (CoE)** for every course on the visa application, Immigration Medical Examination via an approved panel physician in Nepal, and Police Clearance Certificate (if requested).',
      ],
    },
    section4: {
      title: '4. Documents That Needs to Be Made',
      items: [
        "**Genuine Student (GS) Statement:** Written responses addressing DHA's GS questions (why you chose the course/provider, value of the course to your future, your current circumstances, and why Australia over other options).",
        "**Financial & sponsorship pack:** Sponsor's Affidavit of Financial Support, proof of relationship and past support history, CA/certified property valuation report, and sponsor tax/business/employment proofs.",
        '**Health insurance:** **Overseas Student Health Cover (OSHC)** policy covering the entire intended visa duration.',
      ],
    },
    section5: {
      title: '5. Process Flow and Cost',
      stepsHeading: 'Step-by-step flow:',
      steps: [
        'Take English test (IELTS/PTE/TOEFL) and select a CRICOS-registered institution.',
        "Submit academic and financial documents for an Offer Letter and pass the institution's GS/financial assessment.",
        'Pay tuition deposit and OSHC to receive your **CoE**.',
        "Apply online for Nepal's **NOC** (`noc.moest.gov.np`).",
        'Lodge Subclass 500 visa application online via ImmiAccount and pay the visa charge.',
        'Complete biometrics at VFS Global Kathmandu and medical exam with an approved panel doctor.',
        'Await visa decision and book travel.',
      ],
      costsHeading: 'Key costs:',
      costs: [
        'Subclass 500 visa fee: **AUD 2,500** (main applicant; effective 1 July 2026).',
        'Nepal NOC fee: **NPR 2,000**.',
        'VFS biometrics & medical exam: roughly **NPR 15,000–25,000** combined.',
        'Tuition & OSHC: varies by institution and course (typically AUD 18,000–35,000+/year tuition plus OSHC).',
      ],
    },
  },
  {
    id: 'canada',
    index: '02',
    navName: 'Canada',
    title: 'Canada',
    visaPathway: 'Study Permit',
    regionLabel: 'North America',
    snapshot: [
      { label: 'Living Floor (Outside QC)', value: 'CAD 23,448', note: 'From 1 September 2026 (1 person)', targetTab: '2' },
      { label: 'Permit + Biometrics', value: 'CAD 235', note: 'CAD 150 permit + CAD 85 biometrics', targetTab: '5' },
      { label: 'Nepal MoEST NOC', value: 'Required (NPR 2,000)', note: 'noc.moest.gov.np', targetTab: '3' },
      { label: 'Core Anchor Docs', value: 'LOA & PAL/TAL', note: 'DLI offer + provincial attestation', targetTab: '3' },
    ],
    section1: {
      title: '1. Academic Qualification and Documents',
      items: [
        "**Academic level:** NEB +2 / Grade 12 (typically 60%+ / GPA 2.6+) for diploma or Bachelor's programs; recognized Bachelor's degree (typically 60%–65%+) for postgraduate diplomas or Master's degrees.",
        '**English proficiency:** IELTS Academic, PTE Academic, or TOEFL iBT meeting the Designated Learning Institution (DLI) and SDS/non-SDS admission standards (commonly IELTS 6.0–6.5 overall with no band below 6.0).',
        "**Required academic records:** SEE/SLC and +2/Grade 12 transcripts, provisional, character, and migration certificates; Bachelor's transcript, provisional/degree, character, and migration certificates (for Master's/PG programs).",
      ],
    },
    section2: {
      title: '2. Financial Documents and Requirements',
      items: [
        '**Living cost floor (from 1 September 2026):** **CAD 23,448** for 1 person outside Quebec, **CAD 29,192** for 2 people, **CAD 35,888** for 3 people, up to **CAD 62,054** for 7 people (+CAD 6,318 for each additional family member).',
        '**Additional funds required:** Must also prove funds for **first-year tuition fees** and **round-trip transportation** for yourself and accompanying family members, plus a credible financial plan for remaining study years.',
        '**Accepted proof:** Past 6 months of bank statements showing source of funds, tuition/housing payment receipts, education loan documents, scholarship/government funding letters, sponsor employment/income/tax records, or a Canadian GIC.',
      ],
    },
    section3: {
      title: '3. Government-Issued Documents',
      items: [
        '**Provincial/Territorial Attestation Letter (PAL/TAL):** Mandatory attestation letter from the province/territory for most study permit applicants (verify exemptions for specific levels/categories on IRCC).',
        '**Nepal civil, tax & NOC records:** Valid Nepali passport, Citizenship Certificate (translated), Ward Relationship Certificate, Annual Income Certificate, Tax Clearance Certificate, and Nepal MoEST **NOC**.',
        '**Medical & police:** Immigration Medical Examination (upfront or upon IRCC request) with an IRCC-approved panel physician and Police Clearance Certificate (where required).',
      ],
    },
    section4: {
      title: '4. Documents That Needs to Be Made',
      items: [
        '**Letter of Explanation / Study Plan:** Detailed statement explaining your academic background, why you selected the DLI and program, career prospects in Nepal, and compliance with study permit conditions.',
        '**Sponsor & asset pack:** Sponsor support letter detailing relationship, occupation, dependents, and committed amount, plus asset/net-worth valuation and English translations of all non-English/non-French documents.',
      ],
    },
    section5: {
      title: '5. Process Flow and Cost',
      stepsHeading: 'Step-by-step flow:',
      steps: [
        'Complete English test and apply to a Canadian **DLI**.',
        'Receive Letter of Acceptance (LOA) and pay required deposit to obtain your **PAL/TAL**.',
        'Obtain Nepal **NOC** (`noc.moest.gov.np`).',
        'Assemble 6-month financial and sponsor proof and submit your Study Permit application online via the IRCC portal.',
        'Pay biometrics fee, complete biometrics at VFS Global Kathmandu, and finish medical/PCC steps as instructed.',
        'Submit passport for counterfoil/visa stamping upon approval.',
      ],
      costsHeading: 'Key costs:',
      costs: [
        'Study permit + biometrics fees: **CAD 150** (study permit) + **CAD 85** (biometrics) = **CAD 235** (~NPR 23,500).',
        'Nepal NOC fee: **NPR 2,000**.',
        'Medical exam & VFS service charges: roughly **NPR 15,000–25,000** combined.',
        'Tuition & living funds: varies by institution and province.',
      ],
    },
  },
  {
    id: 'denmark',
    index: '03',
    navName: 'Denmark',
    title: 'Denmark',
    visaPathway: 'Student Residence Permit – ST1',
    regionLabel: 'Nordic Europe',
    snapshot: [
      { label: 'Living Cost Benchmark', value: 'DKK 7,426/mo', note: 'Up to 12 mos = DKK 89,112 (own name)', targetTab: '2' },
      { label: 'SIRI Permit Fee', value: 'DKK 3,060', note: '~NPR 60,000 + VFS service fee', targetTab: '5' },
      { label: 'Nepal MoEST NOC', value: 'Required (NPR 2,000)', note: 'For foreign exchange & visa file', targetTab: '3' },
      { label: 'Core Anchor Docs', value: 'ST1 Part 1 & 2', note: 'Institution + student form & Case ID', targetTab: '4' },
    ],
    section1: {
      title: '1. Academic Qualification and Documents',
      items: [
        "**Academic level:** NEB +2 / Grade 12 (commonly 60%–70%+ with strict prerequisite subject alignment) for AP Degree or Bachelor's; relevant Bachelor's degree with sufficient ECTS-equivalent credits for Master's.",
        '**English proficiency:** IELTS Academic (typically 6.0–6.5), TOEFL iBT, or equivalent accepted by the Danish higher education institution.',
        "**Required academic records:** SEE and +2 transcripts/certificates; Bachelor's transcript, degree/provisional certificate, and **detailed course descriptions/syllabi** (often required by Danish universities to verify academic level and credit match).",
      ],
    },
    section2: {
      title: '2. Financial Documents and Requirements',
      items: [
        '**Living cost benchmark:** **DKK 7,426/month** (up to 12 months = **DKK 89,112**), unless you already have paid accommodation/board covering part of that amount.',
        "**Account ownership rule:** Under Danish Agency for International Recruitment and Integration (SIRI) rules, bank statements (issued within 30 days of submission) **must be in the applicant's own name**—relying solely on a parent's account without transferring funds to the student's account does not satisfy self-support.",
      ],
    },
    section3: {
      title: '3. Government-Issued Documents',
      items: [
        '**Civil & education records:** Valid Nepali passport, Birth/Relationship Certificate (translated & verified), and Nepal MoEST **NOC** (required for foreign exchange/remittance and visa file).',
        '**Police clearance:** Nepali Police Clearance Certificate if requested during assessment.',
      ],
    },
    section4: {
      title: '4. Documents That Needs to Be Made',
      items: [
        '**ST1 Application Form:** Completed in two parts—**Part 1** filled by the Danish educational institution and **Part 2** filled and signed by the student.',
        '**Motivation & CV:** Program-specific Motivation Letter and structured CV.',
        '**Travel/medical coverage:** Travel medical insurance covering arrival in Denmark until you receive your Danish CPR number and public health coverage.',
      ],
    },
    section5: {
      title: '5. Process Flow and Cost',
      stepsHeading: 'Step-by-step flow:',
      steps: [
        'Apply to a Danish university/academy and receive an admission offer.',
        'Pay first-semester/annual tuition fee as instructed by the institution.',
        'Create a **Case Order ID** on the SIRI portal and pay the SIRI permit fee.',
        'Complete **ST1 Part 2** online and obtain **NOC** in Nepal (`noc.moest.gov.np`).',
        'Book an appointment at **VFS Global Kathmandu** to submit supporting documents, verify passport, and record biometrics.',
        'Receive residence permit decision and travel to Denmark.',
      ],
      costsHeading: 'Key costs:',
      costs: [
        'SIRI residence permit fee: **DKK 3,060** (~NPR 60,000), plus VFS Global service fee.',
        'Nepal NOC fee: **NPR 2,000**.',
        'Tuition fees: varies by program/university (often DKK 45,000–135,000+/year for non-EU/EEA students).',
      ],
    },
  },
  {
    id: 'finland',
    index: '04',
    navName: 'Finland',
    title: 'Finland',
    visaPathway: 'Residence Permit for Studies',
    regionLabel: 'Nordic Europe',
    snapshot: [
      { label: 'Liquid Living Funds', value: 'EUR 9,600/yr', note: 'EUR 800/mo in student own account', targetTab: '2' },
      { label: 'Migri Online Fee', value: 'EUR 600', note: '~NPR 89,000 + VFS appointment fee', targetTab: '5' },
      { label: 'Nepal MoEST NOC', value: 'Required (NPR 2,000)', note: 'Paired with MOFA if required', targetTab: '3' },
      { label: 'Core Anchor Docs', value: 'Health Insurance', note: 'EUR 120,000 (<2 yrs) / EUR 40,000 (2+ yrs)', targetTab: '4' },
    ],
    section1: {
      title: '1. Academic Qualification and Documents',
      items: [
        "**Academic level:** NEB +2 / Grade 12 (typically 60%+ / GPA 2.5+) for Bachelor's; relevant Bachelor's degree for Master's.",
        '**Entrance & English tests:** Many Finnish universities/UAS programs require passing an online entrance exam, SAT, or interview in addition to English proficiency (IELTS Academic, PTE Academic, or TOEFL iBT).',
        "**Required academic records:** SEE and +2 transcripts and passing/character certificates; Bachelor's transcript and degree/provisional certificate (for Master's).",
      ],
    },
    section2: {
      title: '2. Financial Documents and Requirements',
      items: [
        "**Living cost requirement:** **EUR 800/month** (**EUR 9,600/year**) liquid in the **student's own bank account** at the time of application, **plus** unpaid first-year tuition fees (after deducting any scholarship).",
        "**Source of funds:** Recent bank statement (in the student's name) showing the funds are available and traceable to a legitimate source (such as documented family savings/transfers or sponsor income/tax records).",
      ],
    },
    section3: {
      title: '3. Government-Issued Documents',
      items: [
        '**Civil & NOC records:** Valid Nepali passport, Relationship/Birth Certificate, Sponsor Income & Tax Clearance certificates (to substantiate source of funds transferred to you), and Nepal MoEST **NOC**.',
        '**Attestations:** Ministry of Foreign Affairs (MOFA) / legalizations if required by your admitting university.',
      ],
    },
    section4: {
      title: '4. Documents That Needs to Be Made',
      items: [
        '**Private health insurance policy:** Mandatory for study residence permits in Finland—must provide **at least EUR 120,000** in medical treatment coverage if your study duration is under 2 years, or **at least EUR 40,000** if 2 years or longer, with a deductible of no more than EUR 300.',
        '**Application essays & CV:** Motivation letter/SOP and CV required during admission/permit stages.',
      ],
    },
    section5: {
      title: '5. Process Flow and Cost',
      stepsHeading: 'Step-by-step flow:',
      steps: [
        'Apply via Studyinfo.fi / university portal and complete entrance exam/interview if required.',
        'Accept offer and pay first-year tuition (unless covered by scholarship/waiver).',
        'Ensure **EUR 9,600+** is in your personal bank account and purchase compliant **health insurance**.',
        'Apply for Nepal **NOC** (`noc.moest.gov.np`).',
        'Submit residence permit application online via **Enter Finland** and pay the processing fee.',
        'Complete identity verification/biometrics at the designated VFS/mission appointment and await the residence permit card.',
      ],
      costsHeading: 'Key costs:',
      costs: [
        'Migri online permit fee: **EUR 600** (~NPR 89,000; paper application is higher), plus VFS fee.',
        'Health insurance: varies by coverage length and insurer (~EUR 200–400+/year).',
        'Nepal NOC fee: **NPR 2,000**.',
        'Tuition fees: varies by institution and scholarship (often EUR 7,000–20,000+/year).',
      ],
    },
  },
  {
    id: 'india',
    index: '05',
    navName: 'India',
    title: 'India',
    visaPathway: 'Open-Border Academic Admission',
    regionLabel: 'South Asia',
    snapshot: [
      { label: 'Minimum Bank Balance', value: 'No Fixed Floor', note: 'Pay tuition & hostel directly', targetTab: '2' },
      { label: 'Visa Fee', value: 'NPR 0', note: 'Open-border entry for Nepali citizens', targetTab: '5' },
      { label: 'Nepal MoEST NOC', value: 'Usually Not Needed', note: 'NPR 0 standard (NPR 2,000 if regulated)', targetTab: '3' },
      { label: 'Core Anchor Docs', value: 'Original Migration', note: 'Passport or Citizenship + NEET (MBBS)', targetTab: '1' },
    ],
    section1: {
      title: '1. Academic Qualification and Documents',
      items: [
        "**Academic level:** NEB +2 / Grade 12 (commonly 45%–55%+ depending on program; +2 Science with PCB and qualifying **NEET** required for MBBS/BDS); recognized Bachelor's degree (commonly 50%–55%+) for Master's.",
        '**English proficiency:** No separate IELTS/TOEFL test required for Nepali citizens.',
        "**Required academic records:** SEE/SLC and +2/Grade 12 mark sheets, character, and provisional certificates, plus **original Migration Certificate** (essential for university enrollment/registration); Bachelor's documents for Master's.",
      ],
    },
    section2: {
      title: '2. Financial Documents and Requirements',
      items: [
        '**Bank balance rule:** **No fixed minimum bank balance** is required for Nepali citizens applying to Indian universities.',
        '**Fee payment:** You pay admission, semester/annual tuition, and hostel/mess fees directly to the institution (or follow ICCR / Study in India scholarship rules if awarded).',
      ],
    },
    section3: {
      title: '3. Government-Issued Documents',
      items: [
        '**Identity & travel:** Valid Nepali Passport **or** Nepali Citizenship Certificate (both are accepted under Nepal–India open-border arrangements).',
        '**NOC status:** Generally **not required** for routine university admissions in India; obtain MoEST NOC only if transferring regulated funds through Nepali banks under NRB rules or if required by a specific regulated body.',
      ],
    },
    section4: {
      title: '4. Documents That Needs to Be Made',
      items: [
        '**Admission & hostel forms:** Completed university/ICCR/Study in India application forms and passport-size photographs.',
        '**Medical & equivalency (if applicable):** Medical fitness certificate required by many colleges/hostels, and equivalence verification if requested by the specific Indian university.',
      ],
    },
    section5: {
      title: '5. Process Flow and Cost',
      stepsHeading: 'Step-by-step flow:',
      steps: [
        'Shortlist UGC/AICTE/NMC-recognized universities or scholarship portals (ICCR / Study in India).',
        'Submit academic documents and entrance exam scores (such as NEET/CUET/university tests where applicable).',
        'Receive Offer/Admission Letter and pay initial admission/tuition fees.',
        'Travel to India and complete physical document verification, registration, and hostel check-in.',
      ],
      costsHeading: 'Key costs:',
      costs: [
        'Visa fee: **NPR 0** (no visa required for Nepali citizens).',
        'NOC fee: **NPR 0** for standard admissions (NPR 2,000 only if applying for an NOC).',
        'Tuition & living costs: varies widely by course and city (from budget public/state programs to private degrees and medical courses).',
      ],
    },
  },
  {
    id: 'japan',
    index: '06',
    navName: 'Japan',
    title: 'Japan',
    visaPathway: 'Student Visa via Certificate of Eligibility – COE',
    regionLabel: 'East Asia',
    snapshot: [
      { label: 'Financial Capacity', value: 'JPY 2M – 3M', note: '~NPR 18–27 lakh liquid bank funds', targetTab: '2' },
      { label: 'Visa + VFS Fee', value: 'NPR 16,320', note: 'COE JPY 0; VFS revised June 2026', targetTab: '5' },
      { label: 'Nepal MoEST NOC', value: 'Required (NPR 2,000)', note: 'Only country eligible for language NOC', targetTab: '3' },
      { label: 'Core Anchor Docs', value: 'COE & A1 Japanese', note: 'ISA 2026 A1 standard + 45×35mm photo', targetTab: '1' },
    ],
    section1: {
      title: '1. Academic Qualification and Documents',
      items: [
        "**Academic level:** Completion of 12 years of schooling (NEB +2 / Grade 12 pass) for Japanese language school, vocational (*Senmon*), or Bachelor's degree; Bachelor's degree for Master's.",
        '**Language requirement:** Under updated 2026 Immigration Services Agency (ISA) standards for language schools, applicants must demonstrate **A1-level Japanese** through an accepted test (such as JLPT N5, JFT-Basic A1, NAT-TEST 5Q, or equivalent listed by the school/VFS) or a recorded school interview—a 150-hour study certificate alone is no longer enough. Degree courses require higher Japanese (e.g., JLPT N2/N1) or English test scores as specified by the institution.',
        "**Required academic records:** SEE and +2 transcripts/certificates (and Bachelor's documents if applicable), translated and verified as instructed by the school.",
      ],
    },
    section2: {
      title: '2. Financial Documents and Requirements',
      items: [
        '**Financial capacity:** Typically requires showing **JPY 2,000,000 – 3,000,000** (~NPR 18–27 lakh) in liquid bank funds to cover first-year tuition and living expenses, with clear proof of how the funds were earned and accumulated.',
        "**Sponsor income & tax proof:** Sponsor's bank balance certificate, bank statements, occupation/business proof, and multi-year income/tax documents matching the declared income.",
      ],
    },
    section3: {
      title: '3. Government-Issued Documents',
      items: [
        "**Certificate of Eligibility (COE):** Applied for on your behalf by the Japanese school with Japan's ISA and issued as a digital/physical COE (valid for 3 months from issuance; entry into Japan must occur before expiry).",
        '**Nepal civil, tax & NOC records:** Valid Nepali passport (with blank visa pages), Citizenship Certificate, Ward Relationship Certificate, Birth Certificate, sponsor citizenship/tax/income documents, and Nepal MoEST **NOC** (Japan is the **only country** eligible for a standalone language-course NOC).',
      ],
    },
    section4: {
      title: '4. Documents That Needs to Be Made',
      items: [
        '**Study plan / Reason for Study:** Detailed essay in your own words explaining why you want to study in Japan and your post-study plan, translated into Japanese.',
        "**Guarantor & financial forms:** Sponsor's letter of financial support/guarantee, school application forms, and certified Japanese translations of required Nepali/English documents.",
        '**Visa photo:** **45 mm × 35 mm** full-face photo on a white background, taken within the last 6 months.',
      ],
    },
    section5: {
      title: '5. Process Flow and Cost',
      stepsHeading: 'Step-by-step flow:',
      steps: [
        'Pass A1/required language assessment or school interview and submit application documents to the Japanese school.',
        'School submits your **COE** application to Japanese Immigration (typically takes 1–3 months).',
        'Once COE is approved, pay required tuition (often 6–12 months) and obtain Nepal **NOC** (`noc.moest.gov.np`).',
        'Submit visa application with original/valid COE and supporting documents at the **Japan Visa Application Centre (VFS Global Kathmandu)**.',
        'Collect passport with visa (~6 working days standard processing if no extra checks) and enter Japan before COE expiry.',
      ],
      costsHeading: 'Key costs:',
      costs: [
        'COE application to Japanese Immigration: **JPY 0** (free).',
        'Visa + VFS Global Kathmandu fee: **NPR 16,320** (NPR 13,890 visa fee + NPR 2,430 VFS fee, revised June 2026).',
        'Nepal NOC fee: **NPR 2,000**.',
        'Tuition & translations: varies by school/city (typically NPR 7–12+ lakh/year tuition plus document translation/remittance charges).',
      ],
    },
  },
  {
    id: 'south-korea',
    index: '07',
    navName: 'South Korea',
    title: 'South Korea',
    visaPathway: 'D-2 Degree Visa / D-4 Language Visa',
    regionLabel: 'East Asia',
    snapshot: [
      { label: 'Bank Balance Benchmark', value: 'USD 10K+ / 20K+', note: 'D-4 (~13.5–15L) / D-2 (~27–34L NPR)', targetTab: '2' },
      { label: 'Visa + KVAC Fee', value: 'NPR 11,300', note: 'NPR 9,300 visa + NPR 2,000 KVAC', targetTab: '5' },
      { label: 'Nepal MoEST NOC', value: 'Required (NPR 2,000)', note: 'Plus NEB, MOFA & Embassy verification', targetTab: '3' },
      { label: 'Core Anchor Docs', value: 'COA & TB Report', note: 'Designated hospital + 35×45mm photo', targetTab: '3' },
    ],
    section1: {
      title: '1. Academic Qualification and Documents',
      items: [
        "**Academic level:** NEB +2 / Grade 12 (commonly 55%–65%+ / GPA 2.6+) for D-4 Korean language or D-2 Bachelor's programs; Bachelor's degree (commonly 60%–65%+) for D-2 Master's programs.",
        '**Language proficiency:** IELTS (commonly 5.5–6.5) or TOPIK (commonly Level 3+) for D-2 degree tracks depending on English/Korean medium; D-4 language tracks often do not mandate a prior language score upfront, though individual universities set their own admission rules.',
        "**Required academic records:** SEE and +2 transcripts, provisional, character, and migration certificates (plus Bachelor's documents for Master's), verified through NEB/CTEVT, attested by Nepal MOFA, and **verified by the Embassy of the Republic of Korea in Nepal** (or apostilled if completed outside Nepal).",
      ],
    },
    section2: {
      title: '2. Financial Documents and Requirements',
      items: [
        '**Bank balance benchmark:** Typically **USD 10,000+** (~NPR 13.5–15 lakh) for D-4 language programs and **USD 20,000+** (~NPR 27–34 lakh) for D-2 degree programs, depending on university and embassy guidance.',
        '**Bank statement & hold rules:** Bank balance certificate and **6-month bank transaction statement** from an accepted bank showing clean funding sources, plus tuition payment proof / scholarship letter where applicable.',
      ],
    },
    section3: {
      title: '3. Government-Issued Documents',
      items: [
        '**Embassy-verified & civil documents:** Valid Nepali Machine-Readable Passport (at least 6 months validity), embassy-verified academic documents, Ward Relationship & Birth Certificates, sponsor citizenship/income/tax documents (translated into English and notarized with Nepali originals), and Nepal MoEST **NOC**.',
        '**TB medical report:** **Tuberculosis (TB) medical examination report** issued by an embassy-designated hospital in Nepal (such as Patan Hospital, Civil Service Hospital, Korea Nepal Friendship Hospital, or Sukraraj Tropical and Infectious Disease Hospital).',
      ],
    },
    section4: {
      title: '4. Documents That Needs to Be Made',
      items: [
        "**Study plan & sponsorship:** Study Plan / Personal Statement, Sponsor's Financial Affidavit, and notarized English translations of all Nepali civil/academic documents.",
        '**Visa form & photos:** Completed visa application form and passport-size photos (**35 mm × 45 mm**) meeting embassy specifications.',
      ],
    },
    section5: {
      title: '5. Process Flow and Cost',
      stepsHeading: 'Step-by-step flow:',
      steps: [
        'Complete required academic verifications (NEB/MOFA and Korean Embassy verification).',
        'Apply to a South Korean university, complete any interview, pay tuition, and receive the **Certificate of Admission (COA)**.',
        'Complete the **TB medical test** at a designated hospital and obtain Nepal **NOC** (`noc.moest.gov.np`).',
        'Prepare 6-month financial statements and notarized translations, then submit the D-2/D-4 visa application through the designated channel/KVAC in Kathmandu.',
        'Collect visa upon approval and apply for your Alien Registration Card (ARC) in Korea after arrival.',
      ],
      costsHeading: 'Key costs:',
      costs: [
        'Single-entry visa + KVAC fee: **NPR 11,300** (NPR 9,300 visa fee + NPR 2,000 KVAC fee).',
        'Nepal NOC fee: **NPR 2,000**.',
        'Document verification, translations & TB medical: roughly **NPR 10,000–20,000+** depending on document count.',
        'Tuition: varies by university and program (often NPR 4–12+ lakh/year).',
      ],
    },
  },
  {
    id: 'uae',
    index: '08',
    navName: 'United Arab Emirates (UAE / Dubai)',
    title: 'United Arab Emirates / Dubai',
    visaPathway: 'University-Sponsored Student Residence Visa',
    regionLabel: 'Middle East',
    snapshot: [
      { label: 'Bank Benchmark', value: 'AED 15K – 30K+', note: '~NPR 5.5–11 lakh if requested', targetTab: '2' },
      { label: 'Visa, EID & Medical', value: 'AED 2,000–4,200', note: '~NPR 75K–1.55L + refundable deposit', targetTab: '5' },
      { label: 'Nepal MoEST NOC', value: 'CAA-Accredited Only', note: 'Federal CAA accreditation mandatory', targetTab: '3' },
      { label: 'Core Anchor Docs', value: 'MOFA & UAE Attest.', note: 'Entry Permit + Dubai Medical & EID', targetTab: '1' },
    ],
    section1: {
      title: '1. Academic Qualification and Documents',
      items: [
        "**Academic level:** NEB +2 / Grade 12 (commonly 50%–60%+) for Bachelor's; recognized Bachelor's degree (commonly 55%–60%+) for Master's.",
        '**English proficiency:** IELTS Academic (commonly 5.5–6.5) or TOEFL/EmSAT/university English test; many Dubai campuses waive external tests if prior study meets their medium-of-instruction criteria.',
        "**Required academic records:** SEE and +2 transcripts/certificates (and Bachelor's documents for Master's), attested by **Nepal MOFA and the UAE Embassy / VFS UAE Attestation Centre in Kathmandu** (plus equivalence if required by UAE authorities).",
      ],
    },
    section2: {
      title: '2. Financial Documents and Requirements',
      items: [
        '**Bank balance & deposits:** Lower upfront bank-balance hurdles than Western countries—typically **AED 15,000 – 30,000+** (~NPR 5.5–11 lakh) in recent bank statements if requested by the institution or immigration, alongside first tuition installment payment and a refundable visa security deposit.',
      ],
    },
    section3: {
      title: '3. Government-Issued Documents',
      items: [
        "**MoEST NOC & CAA accreditation rule:** Valid Nepali passport (at least 6 months validity) and Nepal MoEST **NOC**. **Crucial rule:** Nepal's Ministry of Education restricts NOCs in the UAE to institutions accredited by the federal **Commission for Academic Accreditation (CAA)**—confirm federal CAA accreditation before applying for an NOC.",
        '**UAE residency & health:** Entry Permit sponsored by the university via GDRFA/ICP, followed after arrival in Dubai by a **UAE Medical Fitness Test** and **Emirates ID** biometrics for the student residence visa.',
      ],
    },
    section4: {
      title: '4. Documents That Needs to Be Made',
      items: [
        '**Visa & sponsorship paperwork:** Completed university student visa sponsorship forms, passport photos (white background), UAE-valid health insurance policy, and accommodation/flight details.',
        '**Attested translations:** Certified English/Arabic translations of any documents not already in English/Arabic.',
      ],
    },
    section5: {
      title: '5. Process Flow and Cost',
      stepsHeading: 'Step-by-step flow:',
      steps: [
        'Confirm the Dubai university/college holds **CAA** accreditation and apply for admission.',
        'Attest academic certificates via **Nepal MOFA** and **UAE Embassy / VFS Attestation** in Kathmandu.',
        'Pay tuition deposit and visa processing/security deposit, then obtain Nepal **NOC** (`noc.moest.gov.np`).',
        'University applies for your UAE **Entry Permit**; travel to Dubai once issued.',
        'Complete UAE **Medical Fitness Test** and **Emirates ID** biometrics in Dubai to finalize your Student Residence Visa.',
      ],
      costsHeading: 'Key costs:',
      costs: [
        'Nepal NOC fee: **NPR 2,000**.',
        'UAE visa, medical, Emirates ID & insurance: typically **AED 2,000 – 4,200** (~NPR 75,000–1.55 lakh), plus a refundable deposit (often AED 1,000–2,500).',
        'Tuition: varies widely by institution and degree level (often AED 25,000–120,000+/year).',
      ],
    },
  },
  {
    id: 'uk',
    index: '09',
    navName: 'United Kingdom (UK)',
    title: 'United Kingdom',
    visaPathway: 'UK Student Visa',
    regionLabel: 'Europe',
    snapshot: [
      { label: 'Maintenance (9 Mos)', value: '£1,529 / £1,171', note: 'London / Outside; rises 30 Nov 2026', targetTab: '2' },
      { label: 'Visa Fee + IHS', value: '£558 + £1,035/yr', note: '£776/yr IHS if under 18 at application', targetTab: '5' },
      { label: 'Nepal MoEST NOC', value: 'Required (NPR 2,000)', note: 'Plus 28-day consecutive bank hold', targetTab: '3' },
      { label: 'Core Anchor Docs', value: 'CAS & IOM TB Test', note: 'SELT UKVI test + VFS biometrics', targetTab: '3' },
    ],
    section1: {
      title: '1. Academic Qualification and Documents',
      items: [
        "**Academic level:** NEB +2 / Grade 12 (commonly 60%–65%+) for Bachelor's or International Foundation Year; recognized Bachelor's degree (commonly 55%–60%+) for Master's.",
        '**English proficiency:** SELT test (such as IELTS for UKVI or PTE Academic UKVI) meeting UKVI and university thresholds, or an accepted university English assessment/MOI waiver where permitted.',
        "**Required academic records:** SEE and +2 transcripts, provisional, character, and migration certificates; Bachelor's transcript, provisional/degree, character, and migration certificates (for Master's).",
      ],
    },
    section2: {
      title: '2. Financial Documents and Requirements',
      items: [
        '**Maintenance (living cost) funds:** Must show **£1,529/month** for courses in London (up to 9 months = **£13,761**) or **£1,171/month** for courses outside London (up to 9 months = **£10,539**), **increasing on 30 November 2026** to **£1,570/month** (London) and **£1,203/month** (outside London), **plus** any remaining unpaid first-year tuition fees shown on your CAS.',
        "**28-day rule:** The full required amount must be held continuously for at least **28 consecutive days**, ending no more than **31 days** before the online visa application date, in an approved bank account (your own or a parent's).",
      ],
    },
    section3: {
      title: '3. Government-Issued Documents',
      items: [
        '**Confirmation of Acceptance for Studies (CAS):** Unique CAS reference number issued by your licensed UK Student sponsor university after you meet offer and deposit conditions.',
        "**Nepal civil, TB & NOC records:** Valid Nepali passport, **TB Test Certificate** from an IOM-approved clinic in Kathmandu (valid 6 months), Birth/Relationship Certificate (if relying on parents' bank funds), and Nepal MoEST **NOC**.",
      ],
    },
    section4: {
      title: '4. Documents That Needs to Be Made',
      items: [
        '**Personal statement & academic docs:** Statement of Purpose / Personal Statement, CV, and Letters of Recommendation required for admission/CAS.',
        "**Parental consent (if using parents' funds):** Signed letter from parent(s) confirming relationship and permission to use the funds for your UK studies, along with evidence of the relationship.",
      ],
    },
    section5: {
      title: '5. Process Flow and Cost',
      stepsHeading: 'Step-by-step flow:',
      steps: [
        'Complete English test and apply to a licensed UK Student sponsor institution.',
        'Complete university pre-CAS credibility/interview checks and pay tuition deposit to receive your **CAS**.',
        'Hold required funds for **28 consecutive days** and complete your **IOM TB test** in Kathmandu.',
        'Obtain Nepal **NOC** (`noc.moest.gov.np`).',
        'Submit online application on GOV.UK and pay the **Visa Application Fee** and **Immigration Health Surcharge (IHS)** upfront.',
        'Attend your appointment at **VFS Global Kathmandu** for biometrics and document submission/scanning, then await visa decision.',
      ],
      costsHeading: 'Key costs:',
      costs: [
        'UK Student Visa fee: **£558** (~NPR 97,000).',
        '**Immigration Health Surcharge (IHS):** **£1,035/year** for standard adult applicants (**£776/year** for applicants under 18 at application), paid upfront for the full visa duration.',
        'Nepal NOC fee: **NPR 2,000**.',
        'TB test & VFS charges: roughly **NPR 10,000–20,000+** combined.',
        'Tuition: varies by university and course (typically £12,000–25,000+/year).',
      ],
    },
  },
  {
    id: 'usa',
    index: '10',
    navName: 'United States of America (USA)',
    title: 'United States of America',
    visaPathway: 'F-1 Student Visa',
    regionLabel: 'North America',
    snapshot: [
      { label: '1-Year Liquid Proof', value: 'Form I-20 Total', note: 'Commonly USD 35,000–55,000+ pre-aid', targetTab: '2' },
      { label: 'SEVIS + MRV Fees', value: 'USD 350 + 185', note: 'Verify USD 250 Visa Integrity Fee', targetTab: '5' },
      { label: 'Nepal MoEST NOC', value: 'Required (NPR 2,000)', note: 'For tuition transfer / travel', targetTab: '3' },
      { label: 'Core Anchor Docs', value: 'Form I-20 & DS-160', note: 'SEVP school + Kathmandu interview', targetTab: '4' },
    ],
    section1: {
      title: '1. Academic Qualification and Documents',
      items: [
        "**Academic level:** NEB +2 / Grade 12 (commonly GPA 2.5–3.0+) for Bachelor's; 4-year Bachelor's degree (16 years of education; commonly GPA 2.75–3.0+) for Master's.",
        '**Admissions & English tests:** IELTS, TOEFL iBT, PTE Academic, or Duolingo English Test (plus SAT/ACT or GRE/GMAT where required or helpful for scholarships).',
        "**Required academic records:** SEE and +2 transcripts, provisional, character, and migration certificates; Bachelor's transcript, provisional/degree, character, and migration certificates (for Master's).",
      ],
    },
    section2: {
      title: '2. Financial Documents and Requirements',
      items: [
        '**1-year total cost proof:** Must demonstrate liquid funds covering at least the **first-year tuition, living expenses, and insurance** listed on your **Form I-20** (commonly USD 35,000–55,000+ unless reduced by scholarships/assistantships), plus a credible plan for subsequent years.',
        '**Accepted proof:** Official bank balance certificate and statements, scholarship/assistantship award letters, education loan sanction/disbursement letters, and sponsor income/tax/asset records.',
      ],
    },
    section3: {
      title: '3. Government-Issued Documents',
      items: [
        '**Form I-20:** Issued by a SEVP-certified US school after admission and financial verification (must be signed and match your passport details).',
        '**Nepal civil & NOC records:** Valid Nepali passport (generally 6+ months beyond intended stay), Citizenship Certificate, Ward Relationship Certificate, Annual Income Verification, Tax Clearance Certificate, and Nepal MoEST **NOC** (typically obtained once ready to remit/travel).',
      ],
    },
    section4: {
      title: '4. Documents That Needs to Be Made',
      items: [
        '**Visa & admission forms:** Completed **DS-160** online nonimmigrant visa application (including all social media accounts/handles used over the past 5 years), SOP/essays, CV, LORs, and school Financial Affidavit of Support.',
        '**Fee receipts:** **SEVIS I-901** payment receipt and **MRV** visa fee payment receipt/appointment confirmation.',
      ],
    },
    section5: {
      title: '5. Process Flow and Cost',
      stepsHeading: 'Step-by-step flow:',
      steps: [
        'Take required tests and apply to SEVP-certified US institutions.',
        'Receive admission, submit financial documents, and get **Form I-20**.',
        'Pay the **SEVIS I-901 fee** online (`FMJfee.com`) or via an authorized Nepali bank.',
        'Complete **DS-160**, pay the **MRV visa fee**, and schedule your **F-1 visa interview at the U.S. Embassy in Kathmandu**.',
        'Attend the in-person interview with Form I-20, fee receipts, and academic/financial documents; obtain Nepal **NOC** (`noc.moest.gov.np`) for tuition transfer/travel.',
      ],
      costsHeading: 'Key costs:',
      costs: [
        '**SEVIS I-901 fee:** **USD 350** (~NPR 47,500).',
        '**MRV visa application fee:** **USD 185** (~NPR 25,000).',
        '**Visa Integrity Fee (if applicable):** Statutory minimum **USD 250** under US law—verify whether collection is active at issuance before paying.',
        'Nepal NOC fee: **NPR 2,000**.',
        'Tuition: varies widely by university and scholarships/aid.',
      ],
    },
  },
];
