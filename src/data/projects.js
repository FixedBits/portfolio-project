// Image imports for each project
import crmDashboardPage from "../images/crm-dashboard-page.png";
import financialTrackerPage from "../images/financial-tracker.png";
import reactQaKnowledgeBasePage from "../images/react-qa-app.png";
import uiShowcasePage from "../images/ui-showcase-content.png";
import todoAppPage from "../images/todo-app.png";
import portfolioProjectPage from "../images/portfolio-hero.png";

// Each project has a "featured" flag used to split them into the "Projects"and "Also built" sections
const projects = [
  {
    id: 1,
    featured: true,
    image: crmDashboardPage,
    title: "CRM Client Dashboard",
    description: "Multi-page client dashboard with charts, activity feed, client records, and reports, including add, edit, and delete.",
    tags: ["React", "React Router", "Vite", "Recharts", "localStorage"],
    liveDemo: "https://fixedbits.github.io/client-dashboard/",
    sourceCode: "https://github.com/FixedBits/client-dashboard",
  },
  {
    id: 2,
    featured: true,
    image: financialTrackerPage,
    title: "Financial Tracker",
    description: "Track income and expenses with filters, editing, and saved data that stays after a refresh. You can choose the Expense or Income button, then enter the amount with the keyboard or your phone's keypad.",
    tags: ["React", "localStorage"],
    liveDemo: "https://fixedbits.github.io/financial-tracker/",
    sourceCode: "https://github.com/FixedBits/financial-tracker",
  },
  {
    id: 3,
    featured: true,
    image: reactQaKnowledgeBasePage,
    title: "React Q&A Knowledge Base",
    description: "Searchable question and answer cards covering React concepts, with live filtering.",
    tags: ["React", "Vite"],
    liveDemo: "https://fixedbits.github.io/react-qa-knowledge-base/",
    sourceCode: "https://github.com/FixedBits/react-qa-knowledge-base",
  },
  {
    id: 4,
    featured: false,
    image: portfolioProjectPage,
    title: "Portfolio Project",
    description: "My personal portfolio site, built to show my web projects in one place. Responsive layout from phone to desktop, with React and Tailwind CSS.",
    tags: ["React", "Tailwind CSS", "Vite"],
    liveDemo: "https://fixedbits.github.io/portfolio-project/",
    sourceCode: "https://github.com/FixedBits/portfolio-project",
  },
  {
    id: 5,
    featured: false,
    image: uiShowcasePage,
    title: "UI Showcase",
    description: "Component showcase in plain HTML, CSS, and JavaScript, with an accessible modal and scroll-in animations.",
    tags: ["HTML", "CSS", "JavaScript"],
    liveDemo: "https://fixedbits.github.io/ui-showcase/",
    sourceCode: "https://github.com/FixedBits/ui-showcase",
  },
  {
    id: 6,
    featured: false,
    image: todoAppPage,
    title: "Todo App",
    description: "A fundamentals project built with plain HTML, CSS, and JavaScript, saving tasks in local storage.",
    tags: ["HTML", "CSS", "JavaScript", "localStorage"],
    liveDemo: "https://fixedbits.github.io/local-to-do-list/",
    sourceCode: "https://github.com/FixedBits/local-to-do-list",
  },
];
export default projects;
