// Shape of one doctoral programme page (rendered by components/doctoral/program-page.tsx).

export type Img = { src: string; width: number; height: number; alt: string };
export type Card = { title: string; desc: string };
export type Fact = { label: string; value: string };
export type IconName =
  | "clock" | "laptop" | "user" | "briefcase" | "target" | "book" | "users" | "globe"
  | "shield" | "wallet" | "scale" | "graduation" | "languages";
export type IconCard = Card & { icon: IconName };

export type Course = { code: string; title: string; credits: number };
export type CurriculumBlock = { credits: number; title: string; courses?: Course[] };

export type Spec = {
  slug: string; // "" when the programme has no choice to make
  label: string; // text on the switcher
  name: string; // "Finance" in "Finance Curriculum"
  degreeName: string; // "Finance DBA" in "Finance DBA Tuition"
  choiceName: string; // "the DBA in Finance" in "Why choose the DBA in Finance"
  leadName: string; // saved with each brochure request
  metaTitle: string;
  h1: string;
  tagline: string;
  overview: string;
  focus: string;
  hero: Img;
  quickFacts: Fact[];
  curriculum: CurriculumBlock[];
  dissertation?: string[];
  careers?: { intro: string; roles: string[] };
  fee: { items: Fact[]; note: string; support?: { title: string; items: string[] } };
  brochure: string;
  brochureLabel: string; // button at the bottom of the page
};

export type Program = {
  university: string;
  degree: string; // "DBA", "DCS", "Ed.D."
  basePath: string;
  logo: Img;
  logoPlate: "light" | "dark";
  downloadLabel: string; // button at the top of the page
  choiceLabel?: string; // heading above the switcher
  documentName?: string; // when the download is not a brochure
  highlights?: { intro: string; items: IconCard[] };
  aboutTitle: string;
  aboutImage: Img;
  whyChoose?: string[];
  outcomes: string[];
  notices?: string[];
  factsNote?: string;
  curriculumIntro: string;
  research?: Card[];
  people: {
    eyebrow: string;
    title: string;
    intro: string;
    list: { name: string; role: string; photo: string; bio?: string }[];
    others?: { title: string; names: string[] };
  };
  careersImage?: Img;
  entry: Card[];
  documents: string[];
  directEntry?: string;
  applySteps: Card[];
  skills?: string[];
  tools?: string[];
  why: { intro: string; cards: IconCard[] };
  faqs?: { q: string; a: string }[];
  explore: { href: string; label: string };
  specs: Spec[];
};
