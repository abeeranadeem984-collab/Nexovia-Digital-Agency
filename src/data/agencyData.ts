import { Course, PortfolioItem, Testimonial, FAQItem } from '../types';
import abeeraPortrait from '../assets/images/abeera_nadeem_bajwa_1785834732951.jpg';

export const COMPANY_INFO = {
  name: 'Nexovia Digital',
  tagline: 'Professional Digital Services + Practical Digital Courses',
  owner: 'Abeera Nadeem Bajwa',
  ownerLocation: 'Sialkot, Punjab, Pakistan',
  ownerImage: abeeraPortrait,
  title: 'Founder & Managing Director',
  email: 'abeeranadeem984@gmail.com',
  phone: '+92 347 6811866',
  phoneClean: '923476811866',
  whatsappClean: '923476811866',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61576040694277',
  linkedinUrl: 'https://www.linkedin.com/in/abeera-nadeem-34a016377/',
  location: 'Sialkot, Punjab, Pakistan',
  establishedYear: '2023',
  founderBio: 'Abeera Nadeem Bajwa is a digital entrepreneur from Sialkot, Punjab, Pakistan. She founded Nexovia Digital with a vision to build an all-in-one ecosystem for digital growth, practical online skill learning, and professional agency solutions.',
  platformPillars: [
    {
      title: 'Digital Services for Clients',
      desc: 'Delivering end-to-end digital marketing, Meta & Google ads management, website development, branding, video editing, and AI solutions for modern businesses.',
      icon: 'Briefcase'
    },
    {
      title: 'Nexovia Digital Academy',
      desc: 'Offering structured 1-month courses in Meta Ads, SEO, Graphic Design, Web Development, and Freelancing to help individuals develop practical digital skills.',
      icon: 'GraduationCap'
    },
    {
      title: '1-on-1 Mentorship & Career Support',
      desc: 'Providing live Q&A mentorship, freelance client acquisition training, and hands-on portfolio projects.',
      icon: 'BookOpen'
    }
  ],
  mission: 'To empower individuals with practical digital skills, deliver high-converting marketing solutions for business clients, and build a trusted digital growth agency.',
  vision: "To position Nexovia Digital as a premier digital agency and practical learning ecosystem, connecting talent, client innovation, and modern digital strategies.",
  aboutText: 'Nexovia Digital is a digital agency and learning platform focused on helping businesses strengthen their online presence while helping individuals develop practical digital skills.',
  coreValues: [
    { title: 'Practical Solutions', desc: 'Real-world digital strategies engineered for measurable business and career growth.' },
    { title: 'Professional Approach', desc: 'Clear deliverables, transparent timelines, and dedicated client & student support.' },
    { title: 'Skill-Focused Learning', desc: 'Hands-on curriculum structured to build job-ready and freelance-ready skills fast.' },
    { title: 'Responsive Communication', desc: 'Direct WhatsApp and email communication ensuring questions get answered quickly.' }
  ],
  whyChooseUs: [
    { title: 'Practical Digital Solutions', desc: 'Custom strategies built around your specific business goals, not generic templates.' },
    { title: 'Professional Service Approach', desc: 'Transparent communication, reliable project execution, and structured workflows.' },
    { title: 'Skill-Focused Learning', desc: 'Hands-on project work, live exercises, and practical real-world training.' },
    { title: 'Modern Digital Strategies', desc: 'Up-to-date Meta Ads, SEO algorithms, AI tools, and full-stack web technologies.' },
    { title: 'Responsive Communication', desc: 'Direct communication via WhatsApp at +92 347 6811866 with prompt assistance.' },
    { title: 'Business & Career Growth Focus', desc: 'Designed to help businesses expand market reach and individuals launch rewarding careers.' }
  ],
  whatYouCanExpect: [
    { title: 'Clear Communication', desc: 'Open, transparent, and prompt updates at every stage of the project or course.' },
    { title: 'Professional Delivery', desc: 'High standards of code quality, creative design, and ad campaign execution.' },
    { title: 'Practical Learning', desc: 'No fluff — only actionable, applicable skills that translate to real online success.' },
    { title: 'Transparent Process', desc: 'No hidden fees or unrealistic promises; straightforward guidance you can trust.' }
  ],
  stats: [
    { label: 'Successful Students & Clients', value: '500+' },
    { label: 'Satisfaction Rate', value: '99%' },
    { label: 'Ad Revenue Generated', value: '$2.5M+' },
    { label: 'Active Retainers & Projects', value: '85+' }
  ]
};

export const TRUST_BADGES = [
  {
    title: 'Verified Agency',
    description: 'Officially registered digital marketing agency & academy based in Sialkot, Pakistan',
    icon: 'ShieldCheck',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Transparent Process',
    description: 'Clear communication, ethical practices, and straightforward project roadmaps',
    icon: 'Lock',
    color: 'from-emerald-500 to-teal-500'
  },
  {
    title: 'Professional Delivery',
    description: 'Dedicated support & rigorous quality standards across all deliverables',
    icon: 'Award',
    color: 'from-amber-500 to-orange-500'
  },
  {
    title: 'Responsive Communication',
    description: 'Direct WhatsApp assistance at +92 347 6811866 for prompt student and client support',
    icon: 'Zap',
    color: 'from-purple-500 to-indigo-500'
  },
  {
    title: 'Practical Digital Strategies',
    description: 'Engineered for measurable performance, qualified leads, and career growth',
    icon: 'TrendingUp',
    color: 'from-sky-500 to-blue-600'
  },
  {
    title: 'Premium Quality Design',
    description: 'Modern UI/UX, responsive layouts, creative branding, and engaging video production',
    icon: 'Sparkles',
    color: 'from-rose-500 to-pink-500'
  }
];

export const COURSES_DATA: Course[] = [
  {
    id: 'gohighlevel-crm-mastery',
    name: 'GoHighLevel & CRM Mastery',
    subtitle: 'Master CRM, Marketing Automation & Client Management with GoHighLevel.',
    category: 'CRM & Automation',
    duration: '1 Month',
    certificate: true,
    instructor: 'Beenish',
    instructorRole: 'GoHighLevel & CRM Trainer',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
    price: 40,
    pricePKR: 'PKR 10,000',
    originalPricePKR: 'PKR 20,000',
    level: 'Beginner to Advanced',
    isPremium: false,
    badge: 'Practical Online Training',
    description: 'Learn how to use GoHighLevel and CRM systems to manage leads, customers, sales pipelines, appointments, marketing automation, and client communication. This practical course is suitable for beginners, freelancers, digital marketers, business owners, and agency professionals.',
    highlights: [
      'CRM Fundamentals',
      'GoHighLevel Introduction',
      'Lead Management',
      'Sales Pipeline Management',
      'Funnels, Forms & Surveys',
      'Appointment Booking',
      'Email & SMS Automation',
      'Workflows & Automations',
      'Client Management & Agency Setup',
      'Practical Projects'
    ],
    syllabus: [
      'CRM Fundamentals & GoHighLevel Introduction',
      'Lead & Contact Management, Custom Fields & Smart Lists',
      'Sales Pipeline Management & Deal Tracking Stages',
      'High-Converting Funnels, Landing Pages & Website Builders',
      'Custom Lead Forms, Surveys & Interactive Widgets',
      'Automated Appointment Booking & Calendar Integrations',
      'Email & SMS Marketing Automation Sequences',
      'Advanced Workflows, Triggers & Multi-Branch Automations',
      'Client Management, Sub-Accounts & Agency Setup',
      'Practical Projects & Hands-On Portfolio Work',
      'Professional Certificate & 1-on-1 Mentorship Included'
    ],
    targetStudents: [
      'Beginners',
      'Freelancers',
      'Digital Marketers',
      'Social Media Managers',
      'Business Owners',
      'Agency Owners',
      'Students who want to learn CRM and marketing automation'
    ]
  },
  {
    id: 'social-media-marketing',
    name: 'Social Media Marketing',
    subtitle: 'Practical SMM, Content Strategy, Page Growth & Meta Ads Training',
    category: 'Marketing',
    duration: '25 Days',
    certificate: true,
    instructor: 'Muhammad Gulam',
    instructorRole: 'Social Media Strategist & Marketing Specialist',
    image: 'https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&w=800&q=80',
    price: 25,
    pricePKR: 'PKR 5,000',
    originalPricePKR: 'PKR 10,000',
    level: 'Beginner to Advanced',
    isPremium: false,
    badge: 'Practical Skill Course',
    description: 'Practical training on Social Media Marketing covering Facebook, Instagram, TikTok, and LinkedIn. Learn organic audience growth, viral content strategy, Reels creation, Meta Ads basics, client hunting, and monetizing your SMM skills with personalized mentorship and verified certificate.',
    highlights: [
      'Practical Social Media Marketing Training',
      'Facebook & Instagram Page Setup & Growth',
      'Content Planning, Reels & Carousels Strategy',
      'Meta Business Suite & Targeted Ad Campaigns',
      'Hashtag Research & Algorithm Optimization',
      'Foreign Client Hunting & Proposal Writing',
      'Dedicated 1-on-1 Mentorship & WhatsApp Support',
      'Professional Verified Certificate Included'
    ],
    syllabus: [
      'Social Media Marketing Fundamentals & Platform Overview',
      'Professional Business Profile Optimization (FB, Insta, LinkedIn)',
      'Viral Content Strategy: Graphics, Reels & Video Hooks',
      'Content Calendar Creation, Copywriting & Scheduling',
      'Meta Ads Manager Setup, Targeting & Campaign Budgeting',
      'Audience Engagement, DM Automation & Community Management',
      'Finding International Clients & Pitching SMM Retainers',
      'Direct 1-on-1 Mentorship via WhatsApp',
      'Professional Verified Certificate Included'
    ],
    targetStudents: [
      'Students & Beginners',
      'Aspiring Social Media Managers (SMM)',
      'Freelancers & Virtual Assistants',
      'Content Creators & Influencers',
      'Business Owners wanting social media growth'
    ]
  },
  {
    id: 'ebay-selling-ecommerce',
    name: 'eBay',
    subtitle: 'Practical eBay Freelancing, Selling & Store Management Training',
    category: 'E-Commerce',
    duration: '2 Months',
    certificate: true,
    instructor: 'Abeera Nadeem Bajwa',
    instructorRole: 'E-Commerce Specialist',
    image: 'https://images.unsplash.com/photo-1556742049-0a670f4a4591?auto=format&fit=crop&w=800&q=80',
    price: 40,
    pricePKR: 'PKR 10,000',
    originalPricePKR: 'PKR 20,000',
    level: 'Beginner to Advanced',
    isPremium: true,
    badge: 'Practical Selling Training',
    description: 'Comprehensive practical eBay selling and virtual assistant training. Learn eBay account setup and verification, international product hunting, listing SEO, foreign client handling, order fulfillment, selling strategies, and earning as an eBay seller with full mentorship and professional certification.',
    highlights: [
      'Practical eBay Selling Training',
      'eBay Account Setup & Verification Guidance',
      'International Product Research & High-Margin Hunting',
      'High-Converting Product Listings & SEO Titles',
      'Selling & Pricing Strategies for Maximum Margins',
      'Order Management, Packaging & Shipping Guidance',
      'Client Acquisition for eBay VA Projects',
      'Dedicated 1-on-1 Mentorship & WhatsApp Support',
      'Professional Verified Certificate Included'
    ],
    syllabus: [
      'Practical eBay Selling Fundamentals',
      'eBay Business Account Creation & Verification Guidance',
      'International Product Research & High-Margin Hunting',
      'Optimized Item Titles, Descriptions & Listing SEO',
      'Winning Pricing Strategies & Profit Margin Calculations',
      'Order Management, Worldwide Shipping & Tracking Solutions',
      'Customer Support, Resolving Cases & Top Rated Status',
      'Finding High-Ticket eBay VA Clients',
      'Dedicated 1-on-1 Mentorship & Lifetime WhatsApp Support',
      'Professional Certificate Included'
    ],
    targetStudents: [
      'Beginners & Students',
      'Aspiring E-Commerce Sellers',
      'Virtual Assistants (VA)',
      'Freelancers looking for eBay projects',
      'Business Owners'
    ]
  },
  {
    id: 'full-stack-web-development',
    name: 'Full Stack Web Development',
    subtitle: 'Practical Frontend & Backend Web Development with React, Node.js & Databases',
    category: 'Development',
    duration: '1 Month',
    certificate: true,
    instructor: 'Mehak',
    instructorRole: 'Full Stack Web Developer',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    price: 25,
    pricePKR: 'PKR 5,000',
    originalPricePKR: 'PKR 10,000',
    level: 'Beginner to Advanced',
    isPremium: false,
    badge: 'Practical Skill Course',
    description: 'Master complete Full Stack Web Development from interactive frontend user interfaces to robust backend server logic and databases. Learn HTML5, CSS3, JavaScript (ES6+), React.js, Node.js, Express, databases, REST APIs, Git, and full-stack deployment with real projects and dedicated 1-on-1 mentorship.',
    highlights: [
      'HTML5, Modern CSS3 & Responsive UI Design',
      'Modern JavaScript ES6+ & DOM Operations',
      'React.js Components, State Management & Hooks',
      'Node.js & Express Backend REST API Architecture',
      'Database Operations & Dynamic Data Integration',
      'Git Version Control & Full Stack Cloud Deployment',
      'Direct Instructor Mentorship via WhatsApp',
      'Professional Verified Certificate Included'
    ],
    syllabus: [
      'Web Fundamentals: Semantic HTML5, CSS3 & Flexbox/Grid',
      'JavaScript ES6+: Async/Await, Fetch API & Modern Syntax',
      'React.js: Components, State, Hooks & Tailwind Integration',
      'Backend Architecture: Node.js & Express.js Servers',
      'Database Modeling, CRUD Operations & RESTful Endpoints',
      'Client-Server Integration, Form Handling & State Flow',
      'Deployment on Cloud Platforms, Git Workflows & Final Project',
      'Professional Certificate Included',
      'Direct Instructor Mentorship via WhatsApp'
    ],
    targetStudents: [
      'Students & Beginners wanting to become Full Stack Developers',
      'Frontend Devs looking to learn Backend & Databases',
      'Freelancers building modern dynamic web applications',
      'Computer Science students seeking practical coding experience'
    ]
  },
  {
    id: 'graphic-designing',
    name: 'Graphic Design',
    subtitle: 'Adobe Photoshop, Illustrator, Visual Branding & Commercial Creatives',
    category: 'Design',
    duration: '25 Days',
    certificate: true,
    instructor: 'Aysha Mehmood',
    instructorRole: 'Graphic Designer & Visual Artist',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80',
    price: 25,
    pricePKR: 'PKR 5,000',
    originalPricePKR: 'PKR 10,000',
    level: 'Beginner to Advanced',
    isPremium: false,
    badge: 'Practical Skill Course',
    description: 'Master professional graphic design principles, Adobe Photoshop & Illustrator, visual branding assets, advertising creatives, photo manipulation, and commercial typography with practical hands-on mentorship.',
    highlights: [
      'Adobe Photoshop & Illustrator Mastery',
      'Social Media Creatives & Ad Banners',
      'Logo Design, Brand Identity & Color Theory',
      'Commercial Photo Manipulation & Retouching',
      'Client Design Portfolio & Mentorship'
    ],
    syllabus: [
      'Design Fundamentals: Color Theory, Grid & Typography',
      'Adobe Photoshop: Photo Editing, Retouching & Mockups',
      'Adobe Illustrator: Vector Illustration, Icons & Logos',
      'High-Converting Social Media Creatives & Ad Banners',
      'Client Branding Guidelines & Print Asset Preparation',
      'Professional Certificate Included',
      'Direct Instructor Mentorship via WhatsApp'
    ],
    targetStudents: [
      'Beginners & Aspiring Graphic Designers',
      'Social Media Managers wanting custom graphics',
      'Content Creators & Freelancers'
    ]
  },
  {
    id: 'canva-designing',
    name: 'Canva Designing',
    subtitle: 'Social Media Carousels, Brand Kits, Presentation Decks & Commercial Visuals',
    category: 'Design',
    duration: '1 Month',
    certificate: true,
    instructor: 'Meesha Shehzad',
    instructorRole: 'Canva & Visual Brand Designer',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    price: 25,
    pricePKR: 'PKR 5,000',
    originalPricePKR: 'PKR 10,000',
    level: 'Beginner to Advanced',
    isPremium: false,
    badge: 'Practical Skill Course',
    description: 'Master Canva to create commercial social media carousels, business logos, advertising banners, brand identity kits, and client presentation decks with practical guidance.',
    highlights: [
      'Canva Commercial Design Tools',
      'High-Converting Social Media Carousels',
      'Brand Kits, Color Palettes & Logo Design',
      'Client Presentation Decks & eBooks',
      'Design Portfolio & Mentorship'
    ],
    syllabus: [
      'Canva Architecture & Typography Pairing',
      'High-Converting Social Media Posts & Carousels',
      'Brand Kit Creation, Color Schemes & Logos',
      'Short Video, Reel & Animated Story Templates',
      'Client Presentation Decks, PDFs & Print Assets',
      'Professional Certificate Included',
      'Direct Instructor Mentorship via WhatsApp'
    ],
    targetStudents: [
      'Students & Beginners',
      'Social Media Managers & Marketers',
      'Content Creators & Small Business Owners'
    ]
  },
  {
    id: 'pdf-designing-formatting',
    name: 'PDF Formatting & Designing',
    subtitle: 'eBooks, Interactive Fillable Forms, Corporate Profiles & Lead Magnets',
    category: 'Design',
    duration: '1 Month',
    certificate: true,
    instructor: 'Meesha Shehzad',
    instructorRole: 'Document Specialist & Layout Designer',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80',
    price: 25,
    pricePKR: 'PKR 5,000',
    originalPricePKR: 'PKR 10,000',
    level: 'Beginner to Advanced',
    isPremium: false,
    badge: 'Practical Skill Course',
    description: 'Learn professional digital PDF formatting, eBook layout design, interactive fillable forms, lead magnet documents, company profiles, and corporate catalogs with step-by-step training.',
    highlights: [
      'eBook & Lead Magnet Document Design',
      'Interactive Fillable PDF Forms & Checklists',
      'Corporate Catalog & Broadsheet Layouts',
      'Print & Web Compressed PDF Standards',
      'Client Document Formatting Guidance'
    ],
    syllabus: [
      'Typography, Grid Systems & Visual Hierarchy',
      'High-Converting Lead Magnet & eBook Layouts',
      'Interactive Forms, Checkboxes & Clickable Links',
      'Corporate Annual Reports, Catalogs & Profiles',
      'Export Standards (Print Ready vs Web Compressed)',
      'Professional Certificate Included',
      'Direct Instructor Mentorship via WhatsApp'
    ],
    targetStudents: [
      'Students & Virtual Assistants',
      'Content Creators & Publishers',
      'Document Editors & Designers'
    ]
  },
  {
    id: 'youtube-channel-growth',
    name: 'YouTube Channel Creation',
    subtitle: 'Niche Research, AI Scripting, High-CTR Thumbnails, SEO & Channel Growth',
    category: 'Content',
    duration: '25 Days',
    certificate: true,
    instructor: 'Abeera Nadeem Bajwa',
    instructorRole: 'Digital Content Specialist',
    image: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=800&q=80',
    price: 25,
    pricePKR: 'PKR 5,000',
    originalPricePKR: 'PKR 10,000',
    level: 'Beginner to Advanced',
    isPremium: false,
    badge: 'Practical Skill Course',
    description: 'Complete practical roadmap to launch, manage, and scale high-yielding YouTube channels with niche selection, AI scriptwriting, viral thumbnail design, SEO tags, and channel monetization guidance.',
    highlights: [
      'Profitable Niche Selection & Channel Setup',
      'Scriptwriting & AI Voiceover Workflows',
      'High-CTR Thumbnail Design & Typography',
      'Video SEO, Tags & Algorithm Optimization',
      'Monetization Strategies & Growth Roadmap'
    ],
    syllabus: [
      'High-CPM Niche Selection & Competitor Research',
      'AI Scriptwriting, Storyboarding & Voiceover Tools',
      'Thumbnails That Drive High Click-Through Rates (CTR)',
      'YouTube SEO: Keywords, Titles, Descriptions & Tags',
      'Channel Monetization, Sponsorships & Affiliate Revenue',
      'Professional Certificate Included',
      'Direct Instructor Mentorship via WhatsApp'
    ],
    targetStudents: [
      'Beginners wanting to start YouTube channels',
      'Content Creators & Video Editors',
      'Students looking for online earning through YouTube'
    ]
  }
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: 'proj-1',
    title: 'E-Commerce Fashion Brand Meta Ads Scaling',
    category: 'Ads & Growth',
    client: 'Luxe Attire Co.',
    results: '4.8x ROAS ($140K Revenue in 60 Days)',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
    tags: ['Meta Ads', 'Pixel Tracking', 'Custom Lookalikes', 'CRO'],
    summary: 'Restructured Facebook & Instagram ad account funnels using dynamic video creatives and retargeting sequences.',
    challenge: 'High customer acquisition cost and low ROAS (under 1.5x) on cold audience campaigns.',
    solution: 'Designed multi-tier TOF/MOF/BOF funnel with custom UGC video creatives and interest targeting.'
  },
  {
    id: 'proj-2',
    title: 'SaaS Platform Technical SEO & Organic Traffic Boost',
    category: 'Social Media',
    client: 'CloudFlow Tech',
    results: '+320% Organic Traffic Growth',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    tags: ['SEO Audit', 'On-Page SEO', 'Technical SEO', 'Content Strategy'],
    summary: 'Comprehensive site audit, page speed optimization, and schema markup integration.',
    challenge: 'Stagnant search engine impressions and poor indexation across product features.',
    solution: 'Fixed crawl errors, restructured site hierarchy, and produced keyword-targeted technical guides.'
  },
  {
    id: 'proj-3',
    title: 'Full Custom Web Application & Booking Portal',
    category: 'Web Development',
    client: 'Nexus Global Logistics',
    results: '100/100 Lighthouse Performance Score',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    summary: 'Full-stack web application featuring instant lead calculator, dynamic tracking, and client portal.',
    challenge: 'Legacy website took 6+ seconds to load and failed on mobile viewports.',
    solution: 'Built a custom React web app with zero layout shift and instant search capabilities.'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'test-1',
    clientName: 'Muhammad Hamza',
    role: 'Digital Marketing Student',
    company: 'Nexovia Academy Graduate',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    content: 'Enrolling in the Meta Ads & Digital Marketing course at Nexovia Digital was the best decision of my career! Abeera Ma’am explains every concept with practical client account examples. I got my first freelancing client within 3 weeks!',
    rating: 5,
    results: 'Earned First $500 Freelance Client'
  },
  {
    id: 'test-2',
    clientName: 'Usman Chaudhry',
    role: 'E-Commerce Store Owner',
    company: 'Sialkot Apparel Co.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    content: 'Nexovia Digital managed our Meta and Google ads campaigns. Their team restructured our funnels and achieved a 4.2x ROAS in our first month. Highly recommended agency in Pakistan!',
    rating: 5,
    results: '4.2x ROAS Achieved'
  },
  {
    id: 'test-3',
    clientName: 'Fatima Malik',
    role: 'SEO & Content Student',
    company: 'Nexovia Academy Graduate',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    content: 'The 1-month SEO course was packed with real-world technical training. The live assignments and instructor support helped me rank my blog on Google’s first page. Thank you Nexovia Digital!',
    rating: 5,
    results: '#1 Google Page Ranking'
  },
  {
    id: 'test-4',
    clientName: 'Zainab Ahmed',
    role: 'Graphic Design Student',
    company: 'Professional Freelance Designer',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    content: 'I learned Photoshop, Illustrator, and Canva from scratch. The practical assignments gave me the confidence to launch my design career. The lifetime recordings and mentor support are super helpful!',
    rating: 5,
    results: 'Top-Rated Freelance Designer'
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What is the duration of Nexovia Academy courses?',
    answer: 'Our professional skills courses range from 25 Days to 2 Months depending on the subject depth (such as 25 Days for Graphic Design, Social Media Marketing & YouTube, 1 Month for Full Stack Web Dev, GHL, Canva & PDF Formatting, and 2 Months for eBay). They are designed as fast-track, practical programs with live classes and hands-on guidance.',
    category: 'Courses'
  },
  {
    id: 'faq-2',
    question: 'Will I receive a professional certificate upon course completion?',
    answer: 'Yes! Every student who successfully completes their course modules and practical assignments receives an official, verifiable Nexovia Academy Certificate of Completion.',
    category: 'Courses'
  },
  {
    id: 'faq-3',
    question: 'How do I enroll in a course?',
    answer: 'You can enroll directly by clicking "Enroll Now" on any course card to submit your registration form, or contacting us directly on WhatsApp at +92 347 6811866 for instant enrollment assistance.',
    category: 'Courses'
  },
  {
    id: 'faq-4',
    question: 'What payment methods are accepted?',
    answer: 'We accept local online bank transfers, EasyPaisa, JazzCash, as well as international payment methods for global clients and students.',
    category: 'Billing'
  },
  {
    id: 'faq-5',
    question: 'Are the classes conducted online?',
    answer: 'Yes, 100% of our classes are held online. Students receive access to live interactive sessions, Q&A support, and lifetime access to course recordings.',
    category: 'Courses'
  },
  {
    id: 'faq-7',
    question: 'How quickly does Nexovia Digital support respond?',
    answer: 'We provide 24/7 direct student and client support. You can reach our team via WhatsApp, email, or our website contact form for prompt assistance.',
    category: 'General'
  }
];

export const FAQS_DATA = FAQ_DATA;

export const CLIENT_LOGOS = [
  { name: 'Sialkot Apparel', logoText: 'Sialkot Apparel Co.' },
  { name: 'Luxe Attire', logoText: 'Luxe Attire' },
  { name: 'Nexus Logistics', logoText: 'Nexus Logistics' },
  { name: 'CloudFlow Tech', logoText: 'CloudFlow Tech' },
  { name: 'ProActive Fitness', logoText: 'ProActive Fitness' }
];
