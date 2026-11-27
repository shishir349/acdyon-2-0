// Source: Florida Coastal University's programme pages, brochures and doctorate admissions page.
// Check with: node --experimental-strip-types scripts/check-doctoral-programs.mjs
// (type-only imports here, so that Node can load this file directly)
import type { Card, Program, Spec } from "./program-types";

const images = "/images/site/doctoral/florida-coastal";
const logo = { src: "/images/site/university/florida-coastal.webp", width: 491, height: 240, alt: "Florida Coastal University logo" };
const careersImage = { src: `${images}/careers.webp`, width: 499, height: 362, alt: "A team working together around a table" };

// ---------- shared by every FCU doctorate ----------

const scholarships = { title: "Scholarships & payment support", items: ["Merit scholarships", "Instalment plans", "Employer support"] };
const perCredit = "USD 108 (approx.)";
const total = "USD 6,500 (approx.)";
const feeNote = "Estimate based on 60 credit hours. Final cost may vary with dissertation duration. A non-refundable application fee also applies.";
const feeItems = [
  { label: "Total estimated tuition", value: total },
  { label: "Per credit hour", value: perCredit },
];

const quickFacts = (...middle: { label: string; value: string }[]) => [
  { label: "Country", value: "United States" },
  { label: "Delivery", value: "100% Online" },
  { label: "Credits", value: "60 Credit Hours" },
  ...middle,
  { label: "Intakes", value: "Jan, May, Sep" },
  { label: "Admissions", value: "Rolling" },
  { label: "Per Credit", value: perCredit },
  { label: "Total Tuition", value: total },
];

const gpa: Card = { title: "GPA", desc: "Typically 3.0 on a 4.0 scale. A lower GPA may be considered where the rest of the profile is strong." };
const english: Card = { title: "English", desc: "TOEFL iBT 80, IELTS 6.5 or Duolingo 100. A letter confirming English-medium study or a university interview may be accepted instead." };
const entry = (field: string, experience: string): Card[] => [
  { title: "Academic", desc: `A Master's degree from an accredited institution. ${field} is preferred; other disciplines are accepted.` },
  gpa,
  { title: "Experience", desc: experience },
  english,
];
const leadershipExperience = "At least 3 years of full-time professional experience, with a preference for 7 years in a managerial or leadership role.";

const documents = [
  "Online application form",
  "Official transcripts (degrees from outside the US need a credential evaluation)",
  "Personal statement or essay",
  "Two to three letters of recommendation",
  "Up-to-date résumé",
  "Interview, if requested",
  "Non-refundable application fee (waivers may be available)",
];

const directEntry =
  "Applicants without a Master's may be considered for direct admission with a recognised Bachelor's degree, all other doctoral requirements and proof of graduate-level ability, such as professional certifications, senior experience, published work, graduate coursework or a portfolio.";

const applySteps: Card[] = [
  { title: "Admissions follow-up", desc: "An admissions officer answers questions and guides you through the first requirements." },
  { title: "Submit application", desc: "Send the application form, transcripts and proof of English proficiency." },
  { title: "Eligibility review", desc: "The committee checks qualifications, experience and supporting documents." },
  { title: "Academic decision", desc: "The academic team approves, waitlists or declines. Declined applicants may appeal." },
  { title: "Notification", desc: "You receive the decision by email, with next steps if accepted." },
  { title: "Enrolment", desc: "Sign the enrolment agreement and pay the deposit, typically applied to first-semester tuition." },
];

const why: Program["why"] = {
  intro: "An online university based in Jacksonville, Florida.",
  cards: [
    { icon: "shield", title: "State Licensed", desc: "Provisionally licensed by the Florida Commission for Independent Education. Licensure does not constitute institutional accreditation." },
    { icon: "wallet", title: "Affordable Tuition", desc: "Designed for ambitious professionals. Merit scholarships, instalment plans and employer support available." },
    { icon: "scale", title: "Work-Life-Study Balance", desc: "Learn at your own pace from anywhere in the world." },
    { icon: "briefcase", title: "Job-Aligned Curriculum", desc: "Built for practical impact and career transformation." },
    { icon: "globe", title: "Global Network Access", desc: "Connect with peers, alumni and faculty across industries." },
  ],
};

const capstone = "The programme also features a 3-credit capstone project on a real-world problem.";

// ---------- DBA ----------

const dbaBase = "/doctoral-programs/dba/florida-coastal-university";

const dbaSpecs = [
  {
    slug: "finance",
    label: "Finance",
    courseLabel: "Finance",
    tagline: "Earn your finance doctorate online. Designed for executive-level leadership and research.",
    overview:
      "A 60-credit, fully online, research-driven terminal degree for senior executives, thought leaders and scholars who want to connect advanced research with real-world business practice.",
    focus:
      "The Finance route centres on strategic innovation, organisational transformation, advanced analytics and evidence-based decision-making, so that you can generate new knowledge, influence policy and lead high-impact change.",
    careers: {
      intro: "Advanced research expertise and strategic financial leadership for senior roles across global financial institutions, corporations, consulting firms and academia.",
      roles: [
        "Chief Financial Officer / C-Suite Financial Executive",
        "Senior Financial Strategy or Risk Management Consultant",
        "Business School Faculty or Academic Researcher in Finance",
        "Corporate Policy and Financial Strategy Advisor",
      ],
    },
  },
  {
    slug: "information-technology",
    label: "Information Technology",
    courseLabel: "Information Technology",
    tagline: "Earn your IT doctorate online. Designed for senior business and technology leaders.",
    overview:
      "A 60-credit, fully online, research-driven terminal degree for senior executives, technology leaders and scholar-practitioners who want to connect advanced research with real-world IT practice.",
    focus:
      "The Information Technology route centres on digital transformation, IT governance, enterprise architecture, cybersecurity strategy, emerging technologies and data-driven decision-making, so that you can shape technology policy and align business goals with innovation.",
    careers: {
      intro: "Advanced research expertise and strategic technology leadership for senior roles across global corporations, technology firms, consulting practices and academia.",
      roles: [
        "Chief Information Officer / Chief Technology Officer",
        "Senior IT Strategy, Digital Transformation or Cybersecurity Consultant",
        "Business School Faculty or Academic Researcher in IT and Emerging Technologies",
        "Enterprise Architecture and IT Governance Advisor",
        "Director of Data Analytics, Innovation or IT Programme Management",
      ],
    },
  },
  {
    slug: "management",
    label: "Management",
    courseLabel: "General Management",
    tagline: "Earn your management doctorate online. Designed for executive leadership and consulting careers.",
    overview:
      "A 60-credit, fully online, research-driven terminal degree for senior executives, organisational strategists and scholar-practitioners who want to connect advanced research with real-world management practice.",
    focus:
      "The Management route centres on strategic management, organisational leadership, corporate governance, change management, global business strategy and evidence-based decision-making, so that you can influence organisational policy and drive growth across industries.",
    careers: {
      intro: "Advanced research expertise and strategic management capability for senior roles across multinational corporations, consulting firms, public sector organisations and academia.",
      roles: [
        "Chief Executive Officer / C-Suite Organisational Leader",
        "Senior Strategy, Change Management or Leadership Development Consultant",
        "Business School Faculty or Academic Researcher in Management and Leadership",
        "Corporate Policy, Governance and Strategic Planning Advisor",
        "Director of Global Operations, Organisational Development or Business Strategy",
      ],
    },
  },
  {
    slug: "marketing",
    label: "Marketing",
    courseLabel: "Marketing",
    tagline: "Earn your marketing doctorate online. Focused on strategy, analytics and applied research.",
    overview:
      "A 60-credit, fully online, research-driven terminal degree for senior executives, thought leaders and scholars who want to connect advanced research with real-world business practice.",
    focus:
      "The Marketing route centres on strategic marketing innovation, organisational transformation, advanced consumer analytics and evidence-based decision-making, so that you can generate new knowledge, influence policy and lead high-impact change.",
    careers: {
      intro: "Advanced research expertise and strategic marketing leadership for senior roles across global corporations, consulting firms, brand-driven industries and academia.",
      roles: [
        "Chief Marketing Officer / C-Suite Marketing Executive",
        "Senior Brand Strategy or Marketing Analytics Consultant",
        "Business School Faculty or Academic Researcher in Marketing",
        "Corporate Policy and Marketing Strategy Advisor",
        "Director of Consumer Insights, Digital Strategy or Global Brand Management",
      ],
    },
  },
];

export const fcuDba: Program = {
  university: "Florida Coastal University",
  degree: "DBA",
  basePath: dbaBase,
  logo,
  logoPlate: "light",
  downloadLabel: "Download Brochure",
  highlights: {
    intro: "A research-driven online doctorate for senior professionals, entrepreneurs, consultants and executives.",
    items: [
      { icon: "clock", title: "Study Your Way", desc: "Full-time or part-time study." },
      { icon: "laptop", title: "100% Online", desc: "Synchronous and asynchronous classes." },
      { icon: "user", title: "1:1 Dissertation Mentorship", desc: "A mentor and seminar-based guidance through the dissertation phase." },
      { icon: "briefcase", title: "Practitioner-Based Curriculum", desc: "Built for practical impact and career transformation." },
      { icon: "target", title: "Industry-Aligned Specialisations", desc: "Finance, Information Technology, Management or Marketing." },
      { icon: "book", title: "Industry-Relevant Dissertation", desc: "Research with direct relevance to your industry." },
      { icon: "users", title: "Real-World Leadership Challenges", desc: "Curriculum grounded in the problems leaders actually face." },
      { icon: "globe", title: "Global Access", desc: "Flexible scheduling from anywhere in the world." },
    ],
  },
  aboutTitle: "Applied Research For Executive Impact",
  aboutImage: { src: `${images}/about.webp`, width: 362, height: 413, alt: "Two professionals reviewing a document" },
  whyChoose: [
    "Applied business research focus",
    "100% online for working executives",
    "Research mentorship and faculty support",
    "Dissertation aligned with professional goals",
    "High-impact curriculum with practical return",
  ],
  outcomes: [
    "Conduct original, applied research that addresses critical industry issues",
    "Integrate business theory with practice to drive strategic innovation",
    "Communicate complex concepts to academic, executive and practitioner audiences",
    "Lead transformational change across organisations",
    "Demonstrate ethical leadership and data-informed decision-making",
    "Design business models or frameworks that impact public policy, corporate strategy or social good",
    "Publish or present findings through academic and professional platforms",
  ],
  curriculumIntro: `Core study, specialisation courses and dissertation research. ${capstone}`,
  research: [
    { title: "Proposal Development", desc: "Define the research problem and present a detailed plan." },
    { title: "Seminar Series", desc: "Peer review, faculty feedback and iterative development." },
    { title: "Dissertation", desc: "Solve a real-world business problem, then defend your findings before a dissertation committee." },
    { title: "Publication", desc: "You are encouraged to publish in academic or practitioner journals." },
  ],
  people: {
    eyebrow: "Faculty",
    title: "Meet the Academic Coaches",
    intro: "Courses are taught by U.S. faculty and global business professionals.",
    list: [
      {
        name: "Mr. Anthony Wallace",
        role: "Higher Education Leader · Doctoral Candidate",
        photo: `${images}/coach-wallace.webp`,
        bio: "20+ years in higher education leadership and instruction. With degrees in Management and Leadership and a doctoral pursuit in progress, he focuses on inclusive education, learner support and institutional growth.",
      },
      {
        name: "Dr. Brittany Piferrer",
        role: "DBA · Business & Curriculum Development",
        photo: `${images}/coach-piferrer.webp`,
        bio: "DBA and MBA with 16 years of teaching across K–12 and higher education. Specialises in business, curriculum development, technology integration and inclusive, student-centred teaching.",
      },
      {
        name: "Dr. Terri Richards",
        role: "PhD · Leadership & Management",
        photo: `${images}/coach-richards.webp`,
        bio: "PhD in Organisations and Management with 20+ years in higher education. Former Dean and Director of Doctoral Programmes, published author and IT leader teaching leadership, HR, organisational behaviour and management.",
      },
      {
        name: "Dr. Alex Yousefi",
        role: "PhD · Higher Education Expert",
        photo: `${images}/coach-yousefi.webp`,
        bio: "Experience across education and industry, spanning Business Administration, Management Information Systems, Mechanical Engineering and Human Resource Management.",
      },
    ],
  },
  careersImage,
  entry: entry("Business or a related field", "At least 3 years of full-time professional work experience preferred, showing career growth and leadership potential."),
  documents,
  directEntry,
  applySteps,
  skills: ["Strategic Management", "Financial & Data Analysis", "Digital Marketing & Branding", "Project Leadership & Innovation", "Technology Integration", "Data-Driven Institutional Leadership", "Research & Technical Communication", "Innovation & Design Thinking"],
  tools: ["NVivo / ATLAS.ti (qualitative analysis)", "SPSS / R / Python", "Project management platforms", "AI and analytics dashboards", "Executive presentation tools", "Learning management systems"],
  why,
  faqs: [
    { q: "Can I publish my research?", a: "Yes. Learners are encouraged to present at conferences and publish in academic or professional journals." },
    { q: "Will I need to take the GRE or GMAT?", a: "No. Standardised tests are optional and not required for admission." },
    { q: "Can I complete this while working full-time?", a: "Yes. The programme is designed for working professionals and executives." },
    { q: "What support will I receive for my dissertation?", a: "You are matched with a mentor and receive seminar-based guidance throughout the dissertation phase." },
  ],
  explore: { href: "/doctoral-programs/dba", label: "Explore All DBA Programmes" },
  specs: dbaSpecs.map(({ courseLabel, ...s }): Spec => ({
    ...s,
    name: s.label,
    degreeName: `${s.label} DBA`,
    choiceName: `the DBA in ${s.label}`,
    leadName: `Florida Coastal University DBA – ${s.label}`,
    metaTitle: `DBA in ${s.label} | Florida Coastal University`,
    h1: `Doctor of Business Administration – ${s.label}`,
    hero: { src: `${images}/${s.slug}.webp`, width: 630, height: 596, alt: `Professionals studying for the DBA in ${s.label}` },
    quickFacts: quickFacts({ label: "Study Mode", value: "Full or Part-Time" }),
    curriculum: [
      { credits: 30, title: "Core Courses" },
      { credits: 18, title: `${courseLabel} Courses` },
      { credits: 12, title: "Dissertation Research" },
    ],
    fee: { items: feeItems, note: feeNote, support: scholarships },
    brochure: `/brochures/degrees/fcu-dba-${s.slug}.pdf`,
    brochureLabel: `Download ${s.label} Brochure`,
  })),
};

// ---------- DCS ----------

const dcsBase = "/doctoral-programs/dcs/florida-coastal-university";

const dcsSpecs = [
  {
    slug: "artificial-intelligence",
    label: "Artificial Intelligence",
    tagline: "Earn your AI doctorate online. Build expertise in machine learning, deep learning, language processing and AI systems with faculty mentorship.",
    overview:
      "A 60-credit, fully online, research-driven terminal degree for AI researchers, senior executives and innovators who want to connect advanced AI research with high-impact real-world applications.",
    focus:
      "The Artificial Intelligence route centres on deep learning, neural networks, reinforcement learning and human-centred AI, so that you can develop new models, influence AI policy and lead global work in automation and intelligent systems.",
    careers: {
      intro: "Advanced research expertise and AI leadership for senior roles across AI research labs, technology firms, robotics companies and academia.",
      roles: [
        "AI Research Scientist / AI Systems Architect",
        "Chief AI Officer / VP of AI Strategy",
        "Business School Faculty or Academic Researcher in AI",
        "Corporate AI Ethics and Policy Advisor",
        "Director of Machine Learning, Robotics or Cognitive Computing",
      ],
    },
    dissertation: ["Identify a real-world AI problem", "Conduct advanced AI-focused research", "Propose innovative AI models and solutions"],
  },
  {
    slug: "cybersecurity",
    label: "Cybersecurity",
    tagline: "Earn your cybersecurity doctorate online. Build advanced skills in security and risk management.",
    overview:
      "A 60-credit, fully online, research-driven terminal degree for senior cybersecurity strategists, researchers and scholar-practitioners who combine advanced research with real-world security innovation.",
    focus:
      "The Cybersecurity route centres on advanced threat intelligence, cryptography, cloud security and evidence-based risk management, so that you can create new security frameworks, influence policy and lead critical infrastructure protection.",
    careers: {
      intro: "Advanced research expertise and cybersecurity leadership for senior roles across global organisations, defence and academia.",
      roles: [
        "Chief Information Security Officer / VP of Cybersecurity",
        "Cybersecurity Research Scientist / Cyber Defence Consultant",
        "Business School Faculty or Academic Researcher in Cybersecurity",
        "Cyber Policy, Risk and Compliance Advisor",
      ],
    },
    dissertation: ["Identify a real-world cybersecurity challenge", "Conduct applied research on security frameworks", "Propose innovative security strategies and technologies"],
  },
  {
    slug: "data-science",
    label: "Data Science",
    tagline: "Advance your career with an online data science doctorate, research-focused and designed for professionals worldwide.",
    overview:
      "A 60-credit, fully online, research-driven terminal degree for senior data science leaders, innovators and scholar-practitioners who want to connect advanced research with complex data-driven solutions.",
    focus:
      "The Data Science route centres on big data analytics, machine learning, statistical modelling and evidence-based decision-making, so that you can generate new insights, influence policy and lead organisational innovation.",
    careers: {
      intro: "Advanced research expertise and strategic data leadership for senior roles across global corporations, research institutions and academia.",
      roles: [
        "Chief Data Officer / VP of Data Strategy",
        "Senior Data Scientist / Machine Learning Consultant",
        "Business School Faculty or Academic Researcher in Data Science",
        "Corporate Data Governance and Analytics Advisor",
        "Director of Data Engineering, AI or Predictive Modelling",
      ],
    },
    dissertation: ["Identify a real-world data science challenge", "Conduct applied, research-driven analysis", "Propose innovative algorithmic and data-driven solutions"],
  },
  {
    slug: "internet-of-things",
    label: "Internet of Things (IoT)",
    tagline: "Earn your IoT doctorate online and apply advanced research to connected systems.",
    overview:
      "A 60-credit, fully online, research-driven terminal degree for IoT architects, strategists and scholars who want to connect advanced IoT research with global digital transformation.",
    focus:
      "The Internet of Things route centres on smart systems, IoT security, edge computing and data-driven device networks, so that you can create new architectures, influence IoT standards and lead innovation for smart cities, healthcare and industry.",
    careers: {
      intro: "Advanced research expertise and IoT leadership for senior roles across industries.",
      roles: [
        "IoT Solutions Architect / IoT Systems Director",
        "Chief IoT Officer / VP of IoT Innovation",
        "Business School Faculty or Academic Researcher in IoT",
        "IoT Cybersecurity and Policy Advisor",
        "Director of Smart Cities, Industrial IoT or Edge Computing Programmes",
      ],
    },
    dissertation: ["Identify a real-world IoT challenge", "Conduct applied IoT research", "Propose innovative IoT frameworks and architectures"],
  },
];

export const fcuDcs: Program = {
  university: "Florida Coastal University",
  degree: "DCS",
  basePath: dcsBase,
  logo,
  logoPlate: "light",
  downloadLabel: "Download Brochure",
  highlights: {
    intro: "A practice-based online research doctorate for senior IT professionals, technology founders and academic innovators.",
    items: [
      { icon: "clock", title: "3-Year Programme", desc: "60 credit hours." },
      { icon: "laptop", title: "100% Online", desc: "Study from anywhere, with research supervision." },
      { icon: "target", title: "Domain-Focused Specialisations", desc: "AI, Cybersecurity, Data Science or Internet of Things." },
      { icon: "book", title: "Applied Dissertation", desc: "Research with direct industry relevance." },
      { icon: "globe", title: "Global Research Networks", desc: "Access research communities beyond your own organisation." },
      { icon: "user", title: "Personalised Mentorship", desc: "Guidance from research faculty." },
      { icon: "users", title: "Real-World Leadership Challenges", desc: "Curriculum grounded in the problems technology leaders face." },
      { icon: "scale", title: "Flexible Scheduling", desc: "Fit doctoral study around your work." },
    ],
  },
  aboutTitle: "Research That Moves Technology Forward",
  aboutImage: { src: `${images}/dcs-about.webp`, width: 362, height: 388, alt: "Professionals working on laptops" },
  whyChoose: [
    "Applied technology research focus",
    "100% online for working professionals",
    "Mentorship from research-oriented faculty",
    "Dissertation relevant to real-world technology challenges",
    "High-impact curriculum with global relevance",
  ],
  outcomes: [
    "Conduct independent, original research in high-demand technology areas",
    "Apply AI, data science and IoT methods to real-world problems",
    "Publish in peer-reviewed journals or present at global conferences",
    "Lead strategic digital transformation initiatives",
    "Align ethical leadership with innovation and social impact",
    "Design secure, scalable technology solutions in fast-moving industries",
  ],
  curriculumIntro: `Research methodology, specialisation courses and a 12-credit dissertation with a publication requirement. ${capstone}`,
  research: [
    { title: "Proposal Development", desc: "Define and scope your research with faculty guidance." },
    { title: "Seminar Series", desc: "Peer review, progress monitoring and publication planning." },
    { title: "Dissertation", desc: "Solve a real-world technology challenge in your field, then defend your findings before a dissertation committee." },
    { title: "Publication", desc: "Submit to a peer-reviewed academic or industry journal." },
  ],
  people: {
    eyebrow: "Faculty",
    title: "Meet the Academic Coaches",
    intro: "The programme is led by researchers and scholars in computing and emerging technologies.",
    list: [
      {
        name: "Dr. Ernest Bonat",
        role: "PhD, Computer Software Engineering · AI & Data Science",
        photo: `${images}/coach-bonat.webp`,
        bio: "28+ years in software engineering and education. A leader in AI, machine learning and programming, currently leading Data Science at George Fox University and running Python communities in Oregon.",
      },
      {
        name: "Dr. Toni Farley",
        role: "PhD, Computer Science · AI & Big Data",
        photo: `${images}/coach-farley.webp`,
        bio: "AI and language processing expert with 20+ years in academia and industry. With a PhD and postdoctoral work in molecular medicine, leads innovation in cloud systems, cybersecurity and research mentorship.",
      },
    ],
  },
  careersImage,
  entry: entry("Computer Science or a related field", leadershipExperience),
  documents,
  directEntry,
  applySteps,
  skills: ["Applied AI & Deep Learning", "Cybersecurity Risk & Governance", "IoT & Smart System Design", "Quantum & Cognitive Computing", "Scholarly Publishing & Technical Writing", "Data-Driven Institutional Leadership", "Research & Technical Communication", "Innovation & Design Thinking"],
  tools: ["TensorFlow", "PyTorch", "Python", "MATLAB", "Docker", "Kubernetes", "NVivo", "SIEM tools", "Blockchain frameworks"],
  why,
  faqs: [
    { q: "Who is the DCS programme ideal for?", a: "Senior IT professionals, technology entrepreneurs, R&D managers and academic leaders." },
    { q: "Can I work full-time while studying?", a: "Yes. The flexible online format is designed for working professionals." },
    { q: "Is a standardised test required?", a: "No GRE or GMAT is required." },
    { q: "Will I be supported in my dissertation?", a: "Yes. Dedicated one-to-one faculty mentorship is provided." },
    { q: "Can international learners apply?", a: "Yes. The programme is 100% online and open to learners worldwide." },
  ],
  explore: { href: "/doctoral-programs", label: "Explore Doctoral Programmes" },
  specs: dcsSpecs.map((s): Spec => {
    const kit = s.slug === "internet-of-things";
    return {
      ...s,
      name: s.label,
      degreeName: `${s.label} DCS`,
      choiceName: `the DCS in ${s.label}`,
      leadName: `Florida Coastal University DCS – ${s.label}`,
      metaTitle: `DCS in ${s.label} | Florida Coastal University`,
      h1: `Doctor of Computer Science – ${s.label}`,
      // FCU uses one photo for all four DCS specialisations
      hero: { src: `${images}/dcs.webp`, width: 771, height: 729, alt: "A learner reviewing data on a transparent screen" },
      quickFacts: quickFacts({ label: "Programme Length", value: "3 Years" }),
      curriculum: [
        { credits: 30, title: "Core Courses" },
        { credits: 18, title: `${kit ? "IoT" : s.label} Specialisation Courses` },
        { credits: 12, title: "Dissertation Research" },
      ],
      fee: {
        items: kit ? [...feeItems, { label: "IoT hardware kit (bought separately)", value: "About USD 327" }] : feeItems,
        note: kit ? `${feeNote} IoT learners must also buy a hardware kit.` : feeNote,
        support: scholarships,
      },
      brochure: `/brochures/degrees/fcu-dcs-${s.slug}.pdf`,
      brochureLabel: `Download ${s.label} Brochure`,
    };
  }),
};

// ---------- Ed.D. ----------

export const fcuEdd: Program = {
  university: "Florida Coastal University",
  degree: "Ed.D.",
  basePath: "/doctoral-programs/edd/florida-coastal-university",
  logo,
  logoPlate: "light",
  downloadLabel: "Download Brochure",
  highlights: {
    intro: "A practice-focused online doctorate for higher education leaders, policymakers and scholars.",
    items: [
      { icon: "laptop", title: "Fully Online", desc: "Global access, full-time or part-time." },
      { icon: "graduation", title: "For Education Leaders", desc: "Built for higher education leaders, policymakers and scholars." },
      { icon: "user", title: "1:1 Dissertation Mentorship", desc: "Guidance from U.S. faculty." },
      { icon: "book", title: "Applied Research", desc: "Focused on practical inquiry rather than theory alone." },
      { icon: "target", title: "Relevant Electives", desc: "Choose electives that match your leadership area." },
      { icon: "clock", title: "3-Year Flexible Programme", desc: "Work full-time while you complete it." },
    ],
  },
  aboutTitle: "Lead Change In Education",
  aboutImage: { src: `${images}/edd-about.webp`, width: 362, height: 388, alt: "Two educators standing in front of a whiteboard" },
  whyChoose: [
    "Focused on higher education leadership",
    "100% online and designed for working professionals",
    "Personalised research mentorship",
    "Aligned with real-world educational challenges",
    "Practical curriculum covering policy, leadership and innovation",
  ],
  outcomes: [
    "Lead transformational change in higher education systems",
    "Conduct and apply data-driven, evidence-based research",
    "Develop ethical and inclusive institutional leadership practices",
    "Shape policy and strategy for learner success and innovation",
    "Present and publish findings in academic and practitioner venues",
    "Design and lead strategic initiatives that improve higher education outcomes",
  ],
  curriculumIntro: `Core study, elective courses aligned to your goals and dissertation research. ${capstone}`,
  research: [
    { title: "Proposal Development", desc: "Identify a pressing issue in higher education." },
    { title: "Seminar Series", desc: "Peer feedback and expert mentorship." },
    { title: "Dissertation", desc: "Carry out original, applied research, recommend evidence-based solutions and defend your work before a committee of academic leaders." },
    { title: "Publication", desc: "Submit to a peer-reviewed academic or professional journal." },
  ],
  people: {
    eyebrow: "Faculty",
    title: "Meet the Academic Coaches",
    intro: "The programme is led by faculty with decades of experience in education and leadership.",
    list: [
      {
        name: "Dr. Charles Massimo",
        role: "PhD, Public Administration · Higher Education & Leadership",
        photo: `${images}/coach-massimo.webp`,
        bio: "Public administration scholar and university instructor with over 15 years in higher education, public policy, governance, research and institutional leadership.",
      },
      {
        name: "Dr. Wesley Rangel",
        role: "EdD, Organisational Change & Leadership · PMP",
        photo: `${images}/coach-rangel.webp`,
        bio: "USC graduate and PMP-certified educator with 10+ years of experience. A U.S. Marine veteran who designs leadership and HR courses with a focus on ethics, workforce planning and learner-centred teaching.",
      },
      {
        name: "Dr. Brenda Jack",
        role: "PhD, Leadership · Law & Human Resource Development",
        photo: `${images}/coach-jack.webp`,
        bio: "Legal and HR expert with a PhD in Leadership, a former Crown Counsel and legislative drafter who brings legal precision, advocacy and a passion for justice to teaching.",
      },
    ],
  },
  careersImage,
  entry: entry("Education, leadership or a closely related field", leadershipExperience),
  documents,
  directEntry,
  applySteps,
  skills: ["Academic Governance & Policy Strategy", "Data-Driven Institutional Decision-Making", "Educational Innovation & Change Management", "Strategic Planning & Institutional Effectiveness", "Research Ethics & Dissemination", "Data-Driven Institutional Leadership", "Research & Technical Communication", "Innovation & Design Thinking"],
  tools: ["NVivo / SPSS / Excel for data analysis", "Learning analytics dashboards", "Survey and assessment tools", "Research publication databases", "Project management systems"],
  why,
  faqs: [
    { q: "Is this Ed.D. programme 100% online?", a: "Yes. It is designed for working professionals with global access." },
    { q: "Are specialisations available?", a: "No. Instead, you choose elective courses aligned to your goals." },
    { q: "Is prior teaching experience required?", a: "It is not mandatory, but higher education or administrative experience is preferred." },
    { q: "Do I need a GRE or GMAT?", a: "No. Standardised tests are not required." },
    { q: "Will I receive support for my dissertation?", a: "Yes. Every learner is matched with a faculty mentor for research guidance." },
  ],
  explore: { href: "/doctoral-programs", label: "Explore Doctoral Programmes" },
  specs: [
    {
      slug: "",
      label: "Ed.D.",
      name: "Ed.D.",
      degreeName: "Ed.D.",
      choiceName: "the Ed.D.",
      leadName: "Florida Coastal University Ed.D. in Education Leadership",
      metaTitle: "Ed.D. in Education Leadership | Florida Coastal University",
      h1: "Doctor of Education Leadership (Ed.D.)",
      tagline: "Empowering educators to lead change. Transform higher education through research-informed leadership.",
      overview:
        "A 60-credit, 100% online terminal degree that develops transformative leadership in higher education, for academic administrators, policy advocates and institutional change agents.",
      focus:
        "Focus areas include organisational leadership, higher education policy, curriculum innovation, data-informed decision-making and the ethics of academic leadership.",
      hero: { src: `${images}/edd.webp`, width: 771, height: 729, alt: "Education professionals meeting around a table" },
      quickFacts: quickFacts({ label: "Programme Length", value: "3 Years" }),
      curriculum: [
        { credits: 30, title: "Core Courses" },
        { credits: 18, title: "Elective Courses" },
        { credits: 12, title: "Dissertation Research" },
      ],
      careers: {
        intro: "Advanced academic knowledge, research expertise and executive leadership skills for roles such as these.",
        roles: [
          "Institutional Leadership: Provost, Dean, Department Chair",
          "Educational Policy: Director of Academic Affairs, Policy Analyst",
          "Curriculum Innovation: Director of Academic Programmes, Instructional Leader",
          "Research & Strategy: Institutional Research Director, Assessment Coordinator",
          "Learner Services: Director of Learner Success, VP of Enrolment Management",
          "Higher Education Consulting: Accreditation Specialist, Strategy Consultant",
        ],
      },
      fee: { items: feeItems, note: feeNote, support: scholarships },
      brochure: "/brochures/degrees/fcu-edd.pdf",
      brochureLabel: "Download Ed.D. Brochure",
    },
  ],
};
