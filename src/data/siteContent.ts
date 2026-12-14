export const academyInfo = {
  name: 'Jawed Habib Academy',
  locationShort: 'Gomti Nagar, Lucknow',
  locationFull:
    '1/33 Vijay Khand, Ujariyaon Mod, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
  address:
    '1/33 Vijay Khand, Ujariyaon Mod, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
  phones: ['+91-9918800719', '05224077083'],
  email: 'walkinfresh@gmail.com',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=1%2F33+Vijay+Khand+Ujariyaon+Mod+Gomti+Nagar+Lucknow+Uttar+Pradesh+226010',
  verifiedTagline:
    'Discover the art of beauty, creativity and professional learning. A place where passion meets the craft of transformation.',
  contactNotice:
    'Visit our Gomti Nagar campus or reach us via phone and email for batch counselling and admissions.',
};

export interface EducationalArticle {
  slug: string;
  tag: string;
  title: string;
  excerpt: string;
  readTime: string;
  keyPoints: string[];
}

export const educationalArticles: EducationalArticle[] = [
  {
    slug: 'sectioning-and-posture',
    tag: 'Hair Craft',
    title: 'Why Clean Sectioning Defines Every Precision Haircut',
    excerpt:
      'Before speed comes control: understanding how balanced parting, elevation awareness, and relaxed posture build consistent studio results.',
    readTime: 'Craft Note · Hair',
    keyPoints: [
      'Clean partings prevent uneven weight distribution before a single cut is made.',
      'Consistent comb tension keeps guide lines clear and repeatable.',
      'Ergonomic body positioning supports steady shear work across full sessions.',
    ],
  },
  {
    slug: 'skin-prep-for-bridal-looks',
    tag: 'Makeup Study',
    title: 'Skin Preparation Before Long-Wear Bridal Makeup',
    excerpt:
      'Luminous, breathable coverage begins long before foundation. Thoughtful hydration and gentle prep keep texture refined under studio and event lighting.',
    readTime: 'Craft Note · Makeup',
    keyPoints: [
      'Assess dry zones and oil-prone areas separately during consultation.',
      'Allow lightweight hydration time to settle so base layers stay smooth.',
      'Build thin, controlled layers rather than masking natural skin movement.',
    ],
  },
  {
    slug: 'salon-hygiene-and-tool-care',
    tag: 'Studio Discipline',
    title: 'Workstation Hygiene & Tool Care as Professional Craft',
    excerpt:
      'Technical talent shines brightest in an organized, sanitized studio. Daily brush, comb, and surface discipline builds immediate client trust.',
    readTime: 'Craft Note · Studio',
    keyPoints: [
      'Separate clean and used brushes, combs, and shears at every station.',
      'Inspect and sanitize tools between every demonstration and practice turn.',
      'Keep products labeled, capped, and arranged for calm, unhurried workflow.',
    ],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const academyFaqs: FaqItem[] = [
  {
    question: 'Where is Jawed Habib Academy located in Lucknow?',
    answer:
      'Jawed Habib Academy is located at 1/33 Vijay Khand, Ujariyaon Mod, Gomti Nagar, Lucknow, Uttar Pradesh 226010. You can also call +91-9918800719 or 05224077083, or submit an admission enquiry.',
  },
  {
    question: 'Which beauty education disciplines can I explore at the academy?',
    answer:
      'You can enquire across Hair Design & Styling, Makeup Artistry, Beauty & Skin Aesthetics, and Nail Art & Extensions. Specific active batches and module availability are confirmed during counselling.',
  },
  {
    question: 'Is practical hands-on training part of the learning approach?',
    answer:
      'Yes. Our learning philosophy pairs foundational theory and consultation awareness with structured demonstrations and regular studio practice.',
  },
  {
    question: 'How do I check course fees, duration, and upcoming batch dates?',
    answer:
      'Because batch schedules and module options vary by track, fee details, durations, and enrollment dates are shared directly upon submitting an admission enquiry.',
  },
  {
    question: 'Do I need prior salon experience before joining?',
    answer:
      'Foundational tracks are structured to introduce core tools, sectioning, hygiene, and technique step by step. Speak with the academy team to find the track best suited to your starting point.',
  },
];
