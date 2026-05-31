export const services = [
  {
    icon: "✦",
    title: { pl: "Strony internetowe premium", en: "Premium websites" },
    text: {
      pl: "Responsywne, szybkie i efektowne strony dla nowoczesnych marek.",
      en: "Responsive, fast and impressive websites for modern brands.",
    },
  },
  {
    icon: "◆",
    title: { pl: "Aplikacje webowe", en: "Web applications" },
    text: {
      pl: "Panele, dashboardy, aplikacje SaaS i narzędzia biznesowe.",
      en: "Dashboards, SaaS apps and business tools.",
    },
  },
  {
    icon: "◈",
    title: { pl: "Automatyzacje", en: "Automation" },
    text: {
      pl: "Automatyzujemy procesy, integrujemy API i oszczędzamy Twój czas.",
      en: "We automate processes, integrate APIs and save your time.",
    },
  },
];

export const pricing = [
  {
    name: "Starter",
    price: "2499 zł",
    description: {
      pl: "Landing page, podstawowe SEO, formularz kontaktowy",
      en: "Landing page, basic SEO, contact form",
    },
  },
  {
    name: "Business",
    price: "5999 zł",
    description: {
      pl: "Strona firmowa, animacje, CMS-ready, optymalizacja",
      en: "Company website, animations, CMS-ready structure, optimization",
    },
    featured: true,
  },
  {
    name: "Elite",
    price: "11999 zł",
    description: {
      pl: "Aplikacja webowa, dashboard, integracje, wsparcie",
      en: "Web application, dashboard, integrations, support",
    },
  },
];

export const team = [
  {
    name: "Adam Nowak",
    role: "CEO / Strategia IT",
    bio: {
      pl: "Odpowiada za strategię technologiczną, analizę potrzeb biznesowych i prowadzenie projektów od pomysłu do wdrożenia.",
      en: "Responsible for technology strategy, business needs analysis and leading projects from idea to launch.",
    },
    experience: { pl: "9 lat doświadczenia", en: "9 years of experience" },
    skills: ["Product Strategy", "SaaS", "Cloud", "AI Consulting"],
    links: { linkedin: "#", github: "#", email: "mailto:adam@demoitstudio.pl" },
  },
  {
    name: "Maja Wiśniewska",
    role: "UI/UX Designer",
    bio: {
      pl: "Projektuje luksusowe interfejsy, które łączą elegancki wygląd z intuicyjną ścieżką użytkownika i wysoką konwersją.",
      en: "Designs luxury interfaces that combine elegant visuals with intuitive user journeys and high conversion.",
    },
    experience: { pl: "6 lat doświadczenia", en: "6 years of experience" },
    skills: ["UI Design", "UX Research", "Figma", "Design Systems"],
    links: { linkedin: "#", github: "#", email: "mailto:maja@demoitstudio.pl" },
  },
  {
    name: "Kamil Zieliński",
    role: "Fullstack Developer",
    bio: {
      pl: "Buduje szybkie aplikacje webowe, integracje API i skalowalne architektury oparte o nowoczesny frontend oraz backend.",
      en: "Builds fast web applications, API integrations and scalable architectures based on modern frontend and backend.",
    },
    experience: { pl: "7 lat doświadczenia", en: "7 years of experience" },
    skills: ["React", "Node.js", "REST API", "Performance"],
    links: { linkedin: "#", github: "#", email: "mailto:kamil@demoitstudio.pl" },
  },
];

export const testimonials = [
  {
    text: {
      pl: "Świetny design, szybka realizacja i bardzo profesjonalne podejście.",
      en: "Great design, fast delivery and a very professional approach.",
    },
    author: "Anna, CEO NovaBrand",
  },
  {
    text: {
      pl: "Strona wygląda premium i działa perfekcyjnie na telefonach.",
      en: "The website looks premium and works perfectly on mobile devices.",
    },
    author: "Michał, Founder CloudBox",
  },
  {
    text: {
      pl: "Najlepsza decyzja technologiczna dla naszego biznesu.",
      en: "The best technology decision for our business.",
    },
    author: "Julia, COO FinEdge",
  },
];

export const faqs = [
  {
    question: { pl: "Ile trwa realizacja strony?", en: "How long does website development take?" },
    answer: { pl: "Zazwyczaj od 2 do 6 tygodni, zależnie od zakresu projektu.", en: "Usually from 2 to 6 weeks, depending on project scope." },
  },
  {
    question: { pl: "Czy strona będzie responsywna?", en: "Will the website be responsive?" },
    answer: { pl: "Tak, projekt działa na komputerach, tabletach i telefonach.", en: "Yes, the project works on desktops, tablets and phones." },
  },
  {
    question: { pl: "Czy można dodać CMS?", en: "Can a CMS be added?" },
    answer: { pl: "Tak, projekt można później rozbudować np. o Strapi, Sanity lub WordPress API.", en: "Yes, the project can later be expanded with Strapi, Sanity or WordPress API." },
  },
];

export const stats = [
  { value: 120, suffix: "+", label: { pl: "Projektów", en: "Projects" } },
  { value: 98, suffix: "%", label: { pl: "Satysfakcji", en: "Satisfaction" } },
  { value: 7, suffix: "+", label: { pl: "Lat doświadczenia", en: "Years of experience" } },
];

export const projects = [
  {
    name: "NovaCRM",
    type: { pl: "System CRM dla zespołów sprzedażowych", en: "CRM system for sales teams" },
    description: {
      pl: "Dashboard, pipeline sprzedażowy, automatyzacje follow-up i analityka wyników w czasie rzeczywistym.",
      en: "Dashboard, sales pipeline, follow-up automation and real-time performance analytics.",
    },
    tech: ["React", "Node.js", "PostgreSQL"],
    metric: "+42%",
    metricLabel: { pl: "szybsza obsługa leadów", en: "faster lead handling" },
  },
  {
    name: "FinEdge",
    type: { pl: "Landing premium dla fintechu", en: "Premium landing for fintech" },
    description: {
      pl: "Wysokokonwertująca strona z animacjami, sekcją zaufania, cennikiem i formularzem kwalifikującym leady.",
      en: "High-converting page with animations, trust section, pricing and lead qualification form.",
    },
    tech: ["React", "Bootstrap", "Framer Motion"],
    metric: "98",
    metricLabel: { pl: "wynik Lighthouse", en: "Lighthouse score" },
  },
  {
    name: "CloudBox",
    type: { pl: "Panel SaaS i onboarding", en: "SaaS dashboard and onboarding" },
    description: {
      pl: "Interaktywny panel użytkownika, płatności, onboarding i widoki analityczne dla subskrypcyjnego produktu B2B.",
      en: "Interactive user dashboard, payments, onboarding and analytics screens for a B2B subscription product.",
    },
    tech: ["React", "REST API", "Stripe"],
    metric: "3x",
    metricLabel: { pl: "lepszy onboarding", en: "better onboarding" },
  },
];

export const clients = ["NovaTech", "Cloudify", "DataCore", "PixelLab", "SkySystems", "FinEdge"];
