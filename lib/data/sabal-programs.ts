// Source: Sabal University's programme pages, admission requirements page, staff page and
// 2026–2027 Academic Catalog. Course codes follow the website (the catalog repeats one code).
// Check with: node --experimental-strip-types scripts/check-doctoral-programs.mjs
import type { Course, CurriculumBlock, Program, Spec } from "./program-types";

const images = "/images/site/doctoral/sabal";
const catalog = "/brochures/degrees/sabal-academic-catalog-2026-2027.pdf";

const courses = (title: string, rows: [code: string, name: string, credits?: number][]): CurriculumBlock => {
  const list: Course[] = rows.map(([code, name, credits = 3]) => ({ code, title: name, credits }));
  return { credits: list.reduce((sum, c) => sum + c.credits, 0), title, courses: list };
};

const dissertation = courses("Dissertation", [
  ["DIS9800", "Dissertation I: Proposal Development", 4],
  ["DIS9810", "Dissertation II: Theoretical Framework and Methodology Development", 4],
  ["DIS9820", "Dissertation III: Data Collection and Analysis", 4],
  ["DIS9830", "Dissertation IV: Dissertation Writing and Defence", 6],
]);

// Same for the DBA and the Ed.D.
const shared = {
  university: "Sabal University",
  logo: { src: "/images/site/university/sabal.webp", width: 600, height: 211, alt: "Sabal University logo" },
  logoPlate: "dark" as const,
  downloadLabel: "Download Academic Catalog",
  documentName: "Academic Catalog",
  aboutImage: { src: `${images}/classroom.webp`, width: 800, height: 533, alt: "A class listening to a presentation" },
  factsNote: "Programmes are offered in English or Spanish. Completing a programme in a language other than English may reduce employability where English is required.",
  people: {
    eyebrow: "University",
    title: "University Leadership",
    intro: "Sabal does not publish which faculty members teach each programme.",
    list: [
      { name: "Rene Aguirre Bracho, PhD", role: "President & Chancellor", photo: `${images}/leader-aguirre.webp` },
      { name: "Milagros Huaman Castro, PhD", role: "Chief of Academic Affairs", photo: `${images}/leader-huaman.webp` },
    ],
    others: {
      title: "University faculty",
      names: [
        "Angel Nava, PhD", "Bertha Silva Narvaste, PhD", "Carmen Vazquez, PhD", "Elsa Mora, PhD", "Emilia Marquez, PhD", "Grace Aquino, M.Sc.",
        "Jean Wong, PhD", "Jinett Matheus, PhD", "Juan Carlos Mavo, PhD", "Marco A. Gamez, M.Sc.", "Maria Gisela Escobar, PhD", "Marianela Luzardo, PhD",
        "Mario Molero, M.Sc.", "Maritza Torres, PhD", "Ovelio Hernandez, PhD", "Patricia Guillen, PhD", "Pavel Cendros, PhD", "Rafael Osorio, M.Sc.",
        "Reinaldo Mayol, M.Sc.", "Sabrina Gonzalez, PhD", "Solbey Morillo, PhD", "Wileidys Artigas, PhD", "Yrene Uribe Hernandez, PhD",
      ],
    },
  },
  entry: [
    { title: "Academic", desc: "A completed Master's degree, with official transcripts from that programme. Doctoral programmes do not accept transfer credits." },
    { title: "Experience", desc: "At least 4 years of verifiable professional business experience." },
    { title: "English", desc: "TOEFL iBT 71+, IELTS 6.0+, Duolingo 100+ or PTE Academic 50+. Waivers apply, for example for U.S. college English composition or U.S. and Canadian (except Quebec) high school study." },
    { title: "Spanish", desc: "For programmes in Spanish, an institutional language assessment may be required if you cannot show college-level Spanish." },
  ],
  documents: [
    "Official Master's transcripts",
    "Government-issued photo identification",
    "Essay on how a doctorate supports your professional and career goals",
    "Certified English translation of any document not in English",
    "NACES or AICE credential evaluation for transcripts not in English",
    "Application fee",
  ],
  applySteps: [
    { title: "Submit your application", desc: "Choose your programme and complete the online form." },
    { title: "Talk with an advisor", desc: "Admissions reviews your background and explains the documents you need." },
    { title: "Send your documents", desc: "Degree, identification, transcripts and language proof, with certified translations where needed." },
    { title: "Register for your semester", desc: "Enrol during the registration period and start at the beginning of the semester." },
  ],
  why: {
    intro: "A private university in Doral, Florida.",
    cards: [
      { icon: "shield" as const, title: "State Licensed", desc: "Licensed by the Florida Commission for Independent Education, Florida Department of Education, License #11494." },
      { icon: "languages" as const, title: "English or Spanish", desc: "Programmes are delivered in both languages." },
      { icon: "laptop" as const, title: "Online Study", desc: "Courses run online across the year's three semesters." },
      { icon: "users" as const, title: "Working Professionals", desc: "More than 50 certified professors, most of them also working in their fields." },
    ],
  },
};

const quickFacts = [
  { label: "Country", value: "United States" },
  { label: "Format", value: "Online" },
  { label: "Credits", value: "60 Credit Hours" },
  { label: "Programme Length", value: "24 Months (max. 36)" },
  { label: "Language", value: "English or Spanish" },
  { label: "Intakes", value: "Fall, Spring, Summer" },
  { label: "Per Credit", value: "USD 250" },
  { label: "Application Fee", value: "USD 150" },
];

const fee: Spec["fee"] = {
  items: [
    { label: "Tuition per credit hour", value: "USD 250" },
    { label: "60 credits × USD 250, before fees and textbooks", value: "USD 15,000" },
    { label: "Application fee (non-refundable under the refund policy)", value: "USD 150" },
    { label: "Textbooks for graduate programmes (bought separately)", value: "About USD 1,200–1,700" },
  ],
  note: "Rates from the 2026–2027 Academic Catalog. Other university fees apply and tuition is subject to change.",
  support: {
    title: "Payment options",
    items: [
      "Pay in full when you sign the enrolment agreement",
      "Pay the application fee at signing and the balance before the start date",
      "Pay the application fee at signing and the balance by payment plan before graduation",
    ],
  },
};

const brochure = { brochure: catalog, brochureLabel: "Download Academic Catalog" };

// ---------- DBA ----------

const theory = courses("Theory and Fundamentals", [
  ["BUS8000", "High-Impact Project and Innovation Strategy"],
  ["BUS8100", "Intellectual Property and Patent Management"],
  ["BUS8300", "Seminar on Global Business Environments"],
  ["BUS8500", "Strategic Management for Project Leaders"],
  ["BUS8600", "Executive Leadership and Organisational Innovation"],
  ["BUS8700", "Leadership Ethics and Corporate Social Responsibility"],
]);
const research = courses("Research Methodology", [
  ["RES8800", "Advanced Applied Research Methods"],
  ["RES8810", "Advanced Quantitative Research Design"],
  ["RES8820", "Advanced Probability and Statistical Analysis"],
  ["RES8830", "Operations Research and System Optimisation"],
]);

const concentrations = [
  {
    slug: "strategic-leadership",
    label: "Strategic Leadership and Change",
    focus: "The Strategic Leadership and Change concentration covers transformation management, competitive advantage and the human dynamics of systemic change.",
    block: courses("Strategic Leadership and Change", [
      ["LED9100", "Corporate Strategy, Innovation, and Competitive Advantage"],
      ["LED9200", "Leadership for Transformation and Systemic Change Management"],
      ["LED9300", "Advanced Talent Management and Strategic Compensation"],
      ["LED9400", "Negotiation, Power, and Influence in Complex Organisations"],
    ]),
  },
  {
    slug: "technological-innovation",
    label: "Technological Innovation for Project Management",
    focus: "The Technological Innovation for Project Management concentration uses applied science and advanced data analytics to improve project performance and agility.",
    block: courses("Technological Innovation for Project Management", [
      ["MAN9100", "Data Mining and Business Application"],
      ["MAN9200", "Data Governance & Monetisation Strategies"],
      ["MAN9300", "Agile Team Management and Organisational Agility"],
      ["MAN9400", "Technological Innovation for Project Management"],
    ]),
  },
];

export const sabalDba: Program = {
  ...shared,
  degree: "DBA",
  basePath: "/doctoral-programs/dba/sabal-university",
  choiceLabel: "Choose your concentration",
  aboutTitle: "Management Science Meets Innovation",
  outcomes: [
    "Combine strategic management and innovation science to solve complex business challenges, from concept to market",
    "Exercise transformational and ethical leadership that promotes agility, improvement and social responsibility",
    "Evaluate and solve complex managerial problems with evidence-based methods",
    "Design and conduct rigorous applied research using advanced quantitative and statistical models",
    "Use data mining, governance and monetisation for strategic advantage",
    "Lead high-impact, technology-driven projects with Agile frameworks",
    "Analyse global strategy and intellectual property to create sustainable competitive advantage",
    "Turn research findings into executive strategy with measurable impact",
    "Communicate research with executive-level clarity and lead global teams",
  ],
  curriculumIntro: "Theory, research methodology, your chosen concentration and a four-stage dissertation.",
  explore: { href: "/doctoral-programs/dba", label: "Explore All DBA Programmes" },
  specs: concentrations.map(({ block, ...c }): Spec => ({
    ...c,
    ...brochure,
    name: c.label,
    degreeName: "Sabal DBA",
    choiceName: "the Sabal DBA",
    leadName: `Sabal University DBA – ${c.label}`,
    metaTitle: `DBA in ${c.label} | Sabal University`,
    h1: `Doctor of Business Administration – ${c.label}`,
    tagline: "A terminal professional degree for executives, consultants and entrepreneurs who lead organisational transformation and technological innovation.",
    overview:
      "A 60-credit programme that brings together management science, applied research and technological innovation, with an emphasis on evidence-based decisions, ethical leadership and strategic foresight during digital change.",
    hero: { src: `${images}/dba.webp`, width: 540, height: 540, alt: "A business professional using a tablet" },
    quickFacts,
    curriculum: [theory, research, block, dissertation],
    fee,
  })),
};

// ---------- Ed.D. ----------

export const sabalEdd: Program = {
  ...shared,
  degree: "Ed.D.",
  basePath: "/doctoral-programs/edd/sabal-university",
  aboutTitle: "Leadership For Educational Change",
  outcomes: [
    "Apply advanced educational theories, methods and philosophies to improve institutional effectiveness",
    "Exercise strategic and transformational leadership through evidence-based strategies",
    "Advance ethical, equitable and socially just practices that ensure access for all learners",
    "Manage organisational resources and human capital effectively",
    "Design and conduct rigorous educational research with qualitative, quantitative and mixed methods",
    "Use data analysis and technology for strategic decision-making",
    "Resolve conflict and design sustainable solutions to institutional challenges",
    "Communicate and advocate for educational initiatives and policy reform",
    "Turn research and evidence into strategies that improve institutional performance",
  ],
  notices: [
    "This programme will not lead to or qualify students for licensure upon graduation. Transfer or acceptance of credits or the degree is at the discretion of the accepting institution.",
  ],
  curriculumIntro: "Theory, research methodology, one concentration and a four-stage dissertation.",
  explore: { href: "/doctoral-programs", label: "Explore Doctoral Programmes" },
  specs: [
    {
      ...brochure,
      slug: "",
      label: "Ed.D.",
      name: "Ed.D.",
      degreeName: "Ed.D.",
      choiceName: "the Sabal Ed.D.",
      leadName: "Sabal University Ed.D. in Educational Leadership",
      metaTitle: "Ed.D. in Educational Leadership | Sabal University",
      h1: "Doctor of Educational Leadership (Ed.D.)",
      tagline: "A terminal degree in educational leadership for professionals who lead large-scale institutional change and influence policy.",
      overview:
        "A 60-credit programme for education administrators, policy specialists and practitioners who lead change in primary, secondary and higher education, or in education-focused non-profit organisations.",
      focus:
        "The Leadership, Management & Problem-Solving concentration builds skills in organisational management, technological innovation and systemic problem solving.",
      hero: { src: `${images}/edd.webp`, width: 540, height: 540, alt: "An education professional at a desk" },
      quickFacts,
      curriculum: [
        courses("Theory and Fundamentals", [
          ["EDU8000", "Foundations of Educational Theory and Practice"],
          ["EDU8100", "Educational Leadership and Organisational Change"],
          ["EDU8300", "Ethics, Equity, and Social Justice in Education"],
          ["EDU8500", "Global Trends and Policies in Education"],
          ["EDU8600", "Strategic Management in Educational Institutions"],
          ["EDU8700", "Communication and Collaboration in Educational Settings"],
        ]),
        courses("Research Methodology", [
          ["RES8900", "Research Design and Methodology in Education"],
          ["RES8910", "Data Analysis and Interpretation for Educational Research"],
          ["RES8920", "Advanced Qualitative and Quantitative Methods"],
          ["RES8930", "Advanced Seminar in Educational Research"],
        ]),
        courses("Leadership, Management & Problem-Solving", [
          ["EDU9100", "Educational Innovation and Technology Integration"],
          ["EDU9200", "Conflict Resolution and Decision-Making in Educational Contexts"],
          ["EDU9300", "Human Resource Management in Education"],
          ["EDU9400", "Practical Problem-Solving in Educational Leadership"],
        ]),
        dissertation,
      ],
      fee,
    },
  ],
};
