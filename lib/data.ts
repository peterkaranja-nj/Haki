export interface Guide {
  id: string; slug: string; title: string; subtitle: string;
  pillar: 'housing' | 'work' | 'consumer';
  readTime: string; sections: number; updatedDate: string; refCode: string;
  description: string; tags: string[];
}

export interface LegalAidOrg {
  id: string; name: string; type: string; county: string[];
  specialisation: string[]; phone: string; whatsapp?: string;
  hours: string; cost: 'free' | 'subsidised' | 'paid'; address: string;
  description: string;
}

export interface LetterTemplate {
  id: string; name: string; pillar: string;
  description: string; fields: LetterField[];
}

export interface LetterField {
  id: string; label: string; type: 'text' | 'textarea' | 'date' | 'select';
  placeholder?: string; options?: string[]; required: boolean;
}

export const GUIDES: Guide[] = [
  {
    id: 'g1', slug: 'eviction-tenancy', title: 'Eviction & Tenancy Rights',
    subtitle: 'What your landlord can and cannot do under Kenyan law',
    pillar: 'housing', readTime: '8 min', sections: 6, updatedDate: 'March 2024',
    refCode: '#012', description: 'A definitive procedural guide for tenants facing eviction or harassment. Based on the Landlord and Tenant (Shops, Hotels and Catering Establishments) Act and the Rent Restriction Act.',
    tags: ['Eviction', 'Notice period', 'Rent Tribunal', 'Deposits'],
  },
  {
    id: 'g2', slug: 'rent-increases', title: 'Rent Increases & Deposits',
    subtitle: 'Legal limits on rent hikes and what landlords can deduct',
    pillar: 'housing', readTime: '5 min', sections: 4, updatedDate: 'January 2024',
    refCode: '#013', description: 'When a landlord can increase rent, how much notice is required, and what they can lawfully deduct from your deposit at the end of a tenancy.',
    tags: ['Rent increase', 'Deposits', 'Deductions', 'NHIF'],
  },
  {
    id: 'g3', slug: 'unfair-dismissal', title: 'Unfair Dismissal & Redundancy',
    subtitle: 'Your rights when an employer ends your employment',
    pillar: 'work', readTime: '9 min', sections: 5, updatedDate: 'April 2024',
    refCode: '#021', description: 'Under the Employment Act 2007, employees have strong protections against arbitrary termination. This guide explains valid grounds, notice requirements, and how to file a claim with the ELRC.',
    tags: ['Dismissal', 'Redundancy', 'ELRC', 'Severance', 'Notice'],
  },
  {
    id: 'g4', slug: 'minimum-wage', title: 'Minimum Wage & Leave Entitlements',
    subtitle: '2024 gazetted rates and statutory leave rights',
    pillar: 'work', readTime: '6 min', sections: 4, updatedDate: 'May 2024',
    refCode: '#022', description: 'Kenya\'s gazetted minimum wages by sector and region, annual leave, sick leave, maternity and paternity leave entitlements under the Employment Act 2007.',
    tags: ['Minimum wage', 'Annual leave', 'Sick leave', 'Maternity'],
  },
  {
    id: 'g5', slug: 'consumer-refunds', title: 'Returns, Refunds & Warranties',
    subtitle: 'What businesses must do when a product fails',
    pillar: 'consumer', readTime: '5 min', sections: 4, updatedDate: 'February 2024',
    refCode: '#031', description: 'Under the Consumer Protection Act 2012, you have the right to a refund, repair, or replacement for defective goods. This guide explains your rights and how to enforce them.',
    tags: ['Refunds', 'Warranty', 'Returns', 'CAK', 'Consumer Protection Act'],
  },
  {
    id: 'g6', slug: 'mobile-loan-rights', title: 'Mobile Credit & Loan Rights',
    subtitle: 'Protecting yourself from predatory digital lenders',
    pillar: 'consumer', readTime: '7 min', sections: 5, updatedDate: 'April 2024',
    refCode: '#032', description: 'Your rights under the Central Bank of Kenya regulations on digital credit providers, CRB listing disputes, and how to file complaints against platforms like M-Shwari, Tala, and Branch.',
    tags: ['Mobile loans', 'CRB', 'Digital credit', 'CBK', 'M-Shwari'],
  },
]

export const LEGAL_AID_ORGS: LegalAidOrg[] = [
  {
    id: 'la1', name: 'Kituo cha Sheria', type: 'NGO',
    county: ['Nairobi', 'Mombasa', 'Nakuru'],
    specialisation: ['Housing', 'Employment', 'Human Rights'],
    phone: '+254 20 387 5787', whatsapp: '+254 722 000 001',
    hours: 'Mon–Fri 8am–5pm', cost: 'free',
    address: 'Gitanga Road, Lavington, Nairobi',
    description: 'Kenya\'s leading legal aid NGO. Provides free legal advice, court representation, and public interest litigation.',
  },
  {
    id: 'la2', name: 'Law Society of Kenya Duty Lawyer Scheme', type: 'Professional body',
    county: ['Nairobi', 'All counties'],
    specialisation: ['All areas', 'Criminal', 'Civil'],
    phone: '+254 20 271 3765', hours: '24 hours (emergency line)',
    cost: 'free', address: 'LSK House, Ngong Road, Nairobi',
    description: 'The LSK duty lawyer scheme provides urgent free legal representation for anyone detained or facing immediate legal action.',
  },
  {
    id: 'la3', name: 'FIDA Kenya', type: 'NGO',
    county: ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru'],
    specialisation: ["Women's rights", 'Family law', 'Gender-based violence'],
    phone: '+254 20 271 3721', whatsapp: '+254 722 000 003',
    hours: 'Mon–Fri 8am–5pm', cost: 'free',
    address: 'Amboseli Road, Lavington, Nairobi',
    description: 'Federation of Women Lawyers in Kenya. Specialises in women\'s rights, family law, and gender-based violence cases.',
  },
  {
    id: 'la4', name: 'Nairobi Legal Aid Centre', type: 'NGO',
    county: ['Nairobi'],
    specialisation: ['Housing', 'Employment', 'Consumer'],
    phone: '+254 20 000 1234', hours: 'Mon–Sat 8am–6pm',
    cost: 'subsidised', address: 'Ronald Ngala Street, CBD, Nairobi',
    description: 'Provides affordable legal advice at sliding-scale fees based on income. Walk-ins welcome during business hours.',
  },
]

export const LETTER_TEMPLATES: LetterTemplate[] = [
  {
    id: 'lt1', name: 'Eviction Dispute Notice', pillar: 'Housing',
    description: 'A formal response to an illegal eviction notice, citing the Landlord and Tenant Act.',
    fields: [
      { id:'tenant_name', label:'Your full name', type:'text', placeholder:'Jane Wanjiku Kamau', required:true },
      { id:'landlord_name', label:'Landlord\'s name', type:'text', placeholder:'Mr. John Otieno', required:true },
      { id:'property_address', label:'Property address', type:'text', placeholder:'House 4B, Hurlingham Gardens, Nairobi', required:true },
      { id:'eviction_date', label:'Date eviction notice received', type:'date', required:true },
      { id:'notice_period', label:'Notice period given', type:'select', options:['Less than 30 days','30 days','No notice'], required:true },
      { id:'grounds', label:'Grounds stated for eviction', type:'textarea', placeholder:'Describe what reason your landlord gave...', required:true },
    ],
  },
  {
    id: 'lt2', name: 'Unfair Dismissal Complaint', pillar: 'Employment',
    description: 'A formal complaint to the Employment and Labour Relations Court under the Employment Act 2007.',
    fields: [
      { id:'employee_name', label:'Your full name', type:'text', placeholder:'John Mwangi Kariuki', required:true },
      { id:'employer_name', label:'Employer / company name', type:'text', placeholder:'ABC Limited', required:true },
      { id:'dismissal_date', label:'Date of dismissal', type:'date', required:true },
      { id:'position', label:'Your job title', type:'text', placeholder:'Sales Manager', required:true },
      { id:'years_worked', label:'Years worked', type:'select', options:['Less than 1 year','1–3 years','3–5 years','5–10 years','Over 10 years'], required:true },
      { id:'reason_given', label:'Reason given by employer', type:'textarea', placeholder:'Describe the reason your employer gave for dismissing you...', required:true },
    ],
  },
  {
    id: 'lt3', name: 'Refund Demand Letter', pillar: 'Consumer',
    description: 'A formal demand for a refund under the Consumer Protection Act 2012.',
    fields: [
      { id:'buyer_name', label:'Your full name', type:'text', placeholder:'Mary Achieng Odhiambo', required:true },
      { id:'seller_name', label:'Seller / business name', type:'text', placeholder:'XYZ Electronics Ltd', required:true },
      { id:'purchase_date', label:'Date of purchase', type:'date', required:true },
      { id:'product', label:'Product or service', type:'text', placeholder:'Samsung TV 55"', required:true },
      { id:'amount', label:'Amount paid (KES)', type:'text', placeholder:'45,000', required:true },
      { id:'defect', label:'Describe the defect or problem', type:'textarea', placeholder:'The TV stopped working after 3 days of use...', required:true },
    ],
  },
]

export const SITUATION_CARDS = [
  {
    id: 's1',
    situation: 'My landlord is threatening to evict me',
    sub: 'Understand your rights and how to respond',
    href: '/guides/housing', pillar: 'housing',
  },
  {
    id: 's2',
    situation: "My employer dismissed me without proper notice",
    sub: 'Know the law and file a complaint',
    href: '/guides/work', pillar: 'work',
  },
  {
    id: 's3',
    situation: 'I bought a product that does not work',
    sub: 'Demand a refund or replacement',
    href: '/guides/consumer', pillar: 'consumer',
  },
]

export const HOUSING_GUIDE_SECTIONS = [
  {
    num: '01', title: 'Legal Notice Requirements',
    content: 'No landlord has the right to evict a tenant without a valid court order or a properly served statutory notice. Verbal communication or WhatsApp messages do not constitute legal notice.',
    infoGrid: [
      { label: 'Notice Period', text: 'Under Kenyan law, a tenant is typically entitled to at least 30 days\' notice for residential properties, though specific lease agreements may vary.' },
      { label: 'Mandatory Delivery', text: 'Notice must be delivered in writing, signed, and clearly state the grounds for termination as per the Act.' },
    ],
    quote: { text: '"A landlord shall not evict a tenant from the premises unless the landlord has given the tenant a notice of not less than one month."', cite: 'Section 4, Landlord and Tenant Act (Cap 301)' },
  },
  {
    num: '02', title: 'The Right to a Fair Hearing',
    content: 'If a tenant contests an eviction notice, the matter must be heard by the Rent Restriction Tribunal or the Business Premises Rent Tribunal.',
    steps: [
      'File a reference with the Tribunal.',
      'Apply for an injunction (Stay of Execution)',
      'Present proof of payment and compliance',
    ],
    image: 'https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=600&q=80',
    imageCaption: '[FIG. 1] THE TRIBUNAL CHAMBERS: PROCEDURAL SETTING',
  },
  {
    num: '03', title: 'Prohibited Acts & Harassment',
    dark: true,
    violations: [
      { icon: '💡', title: 'Utility Cut-offs', desc: 'Disconnection of water or electricity is strictly illegal and punishable by law.' },
      { icon: '🔒', title: 'Lockouts', desc: 'Changing locks or removing doors constitutes illegal entry and violation of privacy.' },
      { icon: '⚠️', title: 'Seizure', desc: 'Taking tenant property requires a licensed auctioneer and a court-sanctioned warrant.' },
    ],
    notice: 'If your landlord cuts off utilities or blocks access, you must file an Affidavit of Complaint immediately at the nearest Rent Tribunal. This is a critical step for legal protection.',
    noticeLabel: 'MANDATORY PROCEDURE',
  },
  {
    num: '04', title: 'Deposit Rights & Deductions',
    content: 'Your landlord may only deduct from your deposit for damage beyond fair wear and tear, unpaid rent, and cleaning costs. They must return the remainder within 30 days of vacating.',
    infoGrid: [
      { label: 'Return Timeline', text: 'The full deposit (less lawful deductions) must be returned within 30 days of the tenant vacating the premises.' },
      { label: 'Burden of Proof', text: 'The landlord must provide itemised receipts for any deductions. Without receipts, the deduction is challengeable.' },
    ],
    quote: { text: '"A security deposit shall not be used as rent for the last months of tenancy without written agreement from both parties."', cite: 'Rent Restriction Act (Cap 296)' },
  },
]
