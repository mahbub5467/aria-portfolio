"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  BookOpen,
  GraduationCap,
  Award,
  FileText,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Sun,
  Moon,
  Menu,
  X,
  Check,
  Copy,
  Printer,
  Sparkles,
  Calculator,
  Laptop,
  FlaskConical,
  Languages,
  Users,
  ClipboardCheck,
  HeartHandshake,
  Briefcase,
  Calendar,
  ChevronRight,
  Send,
  Building2,
  Globe,
  Quote,
  Clock,
  Target,
  MessageCircle,
  ArrowUp,
  Loader2,
} from "lucide-react";

// ============================================================================
// TYPES
// ============================================================================
type SubjectCategory = "All" | "Mathematics" | "ICT" | "Science" | "English";
type JourneyTab = "experience" | "education" | "activities";
type SubjectModalTab = "approach" | "lesson";

interface SampleLesson {
  topic: string;
  duration: string;
  objective: string;
  steps: { phase: string; time: string; detail: string }[];
}

interface SubjectCard {
  id: string;
  subject: Exclude<SubjectCategory, "All">;
  tagline: string;
  level: string;
  focusAreas: string[];
  methodology: string;
  assessmentApproach: string;
  classroomHighlight: string;
  sampleLesson: SampleLesson;
}

interface Publication {
  id: string;
  venue: string;
  badge: string;
  year: string;
  title: string;
  doi?: string;
  summary: string;
  citation: string;
  highlights: string[];
  primaryUrl: string;
  primaryLabel: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
}

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialType: string;
  description: string;
  skillsCovered: string[];
}

// ============================================================================
// STATIC PHOTO CONFIG — Place your image at: public/images/aria-portrait.jpg
// ============================================================================
const PORTRAIT_IMAGE = "/images/aria-portrait.jpg";

// ============================================================================
// DATA — VERIFIED CREDENTIALS FOR ARIA TASNIM MRIDULA
// ============================================================================
const PROFILE = {
  name: "Aria Tasnim Mridula",
  role: "Assistant Teacher",
  institution: "Daffodil University School and College (DUSC)",
  subjects: ["Mathematics", "ICT", "Science", "English"],
  location: "Uttara Sector 9, Dhaka, Bangladesh",
  phone: "01797175966",
  whatsappNumber: "8801797175966",
  email: "ariatasnim95@gmail.com",
  github: "https://github.com/lazykid100",
  githubLabel: "github.com/lazykid100",
  academicYear: "Academic Portfolio · 2026–2027",
  motto: "Dedicated to clear concepts, confident learners, and joyful classrooms.",
  summary:
    "Assistant Teacher at Daffodil University School and College, teaching four subjects: Mathematics, ICT, Science and English. A CSE graduate (CGPA 3.5/4.00) with GPA 5.00 in both SSC and HSC, currently pursuing a B.Ed. Combines strong subject knowledge, research experience and technology skills to make lessons clear and engaging. Committed to building a long-term career in education and helping every student learn with confidence.",
};

const NAV_SECTIONS = [
  { id: "philosophy", label: "Philosophy" },
  { id: "teaching", label: "Subjects" },
  { id: "journey", label: "Journey" },
  { id: "competencies", label: "Competencies" },
  { id: "credentials", label: "Publications" },
  { id: "contact", label: "Contact" },
];

const DIRECTORY_ITEMS = [
  { num: "01", title: "Teaching Philosophy & Vision", href: "#philosophy" },
  { num: "02", title: "Subjects & Classroom Practice", href: "#teaching" },
  { num: "03", title: "Experience, Education & Clubs", href: "#journey" },
  { num: "04", title: "Core Competencies & Skills", href: "#competencies" },
  { num: "05", title: "Publications & Certifications", href: "#credentials" },
  { num: "06", title: "School & Guardian Contact", href: "#contact" },
];

const TEACHING_WORKFLOW = [
  {
    step: "01",
    title: "Structured Lesson Planning",
    desc: "Curriculum-aligned lesson outlines with clear objectives before every class.",
  },
  {
    step: "02",
    title: "Visual Concept Clarity",
    desc: "Step-by-step board explanations, diagrams, and ICT demonstrations.",
  },
  {
    step: "03",
    title: "Care for Weaker Students",
    desc: "Patient revision, extra drills, and confidence-building mentoring.",
  },
  {
    step: "04",
    title: "Assessment & Guardian Feedback",
    desc: "Fair exam evaluation, progress tracking, and constructive parent updates.",
  },
];

const SUBJECT_PRACTICE: SubjectCard[] = [
  {
    id: "math",
    subject: "Mathematics",
    tagline: "Step-by-step problem solving & logical confidence",
    level: "Core Academic Subject · DUSC",
    focusAreas: [
      "Foundational arithmetic & algebra clarity",
      "Visual geometry & real-world word problems",
      "Targeted drills for students needing extra support",
    ],
    methodology:
      "Breaks complex mathematical problems into small, approachable steps using board demonstrations, everyday examples, and guided practice worksheets so students overcome math anxiety.",
    assessmentApproach:
      "Structured class tests, formative quick-checks, careful exam script evaluation, and constructive one-on-one feedback to track measurable progress.",
    classroomHighlight:
      "Supports weaker learners with patient revision techniques that contributed directly to noticeable improvement in students' examination results.",
    sampleLesson: {
      topic: "Solving Word Problems with Linear Equations",
      duration: "40 Minutes",
      objective:
        "Translate everyday numerical scenarios into simple algebraic equations and solve them step-by-step without guessing.",
      steps: [
        {
          phase: "Warm-Up",
          time: "5 min",
          detail:
            "Quick mental-math recap linking real-life shopping totals to unknown values.",
        },
        {
          phase: "Board Concept",
          time: "12 min",
          detail:
            "Highlight key cue words ('more than', 'twice', 'remaining') and write one guided equation together.",
        },
        {
          phase: "Guided Practice",
          time: "15 min",
          detail:
            "Students solve 3 progressive problems while weaker learners receive individual desk-side guidance.",
        },
        {
          phase: "Exit Check",
          time: "8 min",
          detail:
            "One 2-minute mini check problem + review of common mistakes before assigning short homework.",
        },
      ],
    },
  },
  {
    id: "ict",
    subject: "ICT",
    tagline: "Practical digital literacy backed by a CSE background",
    level: "Technology & Computing · DUSC",
    focusAreas: [
      "Computer fundamentals & digital safety",
      "Office productivity (MS Office, Google Sheets)",
      "Logical thinking, networking basics & modern tech",
    ],
    methodology:
      "Leverages real Computer Science & Engineering training to turn textbook ICT concepts into clear, hands-on demonstrations rather than rote memorization.",
    assessmentApproach:
      "Concept-based question papers, practical skill checks, and structured documentation exercises aligned with curriculum objectives.",
    classroomHighlight:
      "Bridges classroom ICT lessons with real-world technology exposure gained through CSE study, machine learning training, and bank networking experience.",
    sampleLesson: {
      topic: "How Computer Networks & the Internet Connect Us",
      duration: "40 Minutes",
      objective:
        "Explain routers, IP addresses, and safe internet habits using simple visual analogies students can relate to.",
      steps: [
        {
          phase: "Hook",
          time: "5 min",
          detail:
            "Compare sending a message online to mailing a letter with a home address (IP address).",
        },
        {
          phase: "Visual Diagram",
          time: "13 min",
          detail:
            "Draw a simple home-to-school network flow (Device → Router → ISP → Server) on the board.",
        },
        {
          phase: "Interactive Activity",
          time: "14 min",
          detail:
            "Pair exercise identifying LAN vs. WAN examples and spotting safe vs. unsafe links.",
        },
        {
          phase: "Recap & Q&A",
          time: "8 min",
          detail:
            "Oral quick-fire quiz reinforcing 5 essential terms and digital citizenship rules.",
        },
      ],
    },
  },
  {
    id: "science",
    subject: "Science",
    tagline: "Curiosity-driven explanations of the natural world",
    level: "General & Applied Science · DUSC",
    focusAreas: [
      "Concept clarity in physics, chemistry & biology basics",
      "Diagram-led visual teaching & observation skills",
      "Connecting scientific rules to daily life",
    ],
    methodology:
      "Encourages students to ask 'why' and 'how' through clear concept explanations, structured diagrams, and relatable examples that build genuine scientific curiosity.",
    assessmentApproach:
      "Balanced creative & conceptual question paper setting, detailed script grading, and regular progress review with both students and guardians.",
    classroomHighlight:
      "Maintains an attentive, disciplined, and welcoming classroom atmosphere where every student feels comfortable raising questions.",
    sampleLesson: {
      topic: "States of Matter & Everyday Energy Changes",
      duration: "40 Minutes",
      objective:
        "Distinguish solids, liquids, and gases by particle arrangement and explain melting, evaporation, and condensation.",
      steps: [
        {
          phase: "Observation",
          time: "6 min",
          detail:
            "Discuss familiar examples: ice melting in a glass and steam rising from a kettle.",
        },
        {
          phase: "Diagram Walk-Through",
          time: "14 min",
          detail:
            "Draw particle spacing diagrams for solid, liquid, and gas alongside temperature arrows.",
        },
        {
          phase: "Concept Check",
          time: "12 min",
          detail:
            "Students classify 8 real-world phenomena in notebooks and explain 'why' in one sentence.",
        },
        {
          phase: "Wrap-Up",
          time: "8 min",
          detail:
            "Clarify misconceptions and preview creative exam-style short questions.",
        },
      ],
    },
  },
  {
    id: "english",
    subject: "English",
    tagline: "Clear communication, reading fluency & expression",
    level: "Language & Communication · DUSC",
    focusAreas: [
      "Grammar accuracy & structured writing practice",
      "Reading comprehension & vocabulary building",
      "Spoken confidence & English Club engagement",
    ],
    methodology:
      "Combines clear bilingual guidance (English & Bangla) with student-centred reading, writing, and interactive speaking exercises to build lasting language fluency.",
    assessmentApproach:
      "Thoughtful composition feedback, spelling and grammar progress tracking, and supportive mentoring during both regular lessons and club sessions.",
    classroomHighlight:
      "Actively contributes to DUSC's English Club alongside regular classroom teaching to nurture confident young speakers.",
    sampleLesson: {
      topic: "Building Clear Paragraphs with Correct Tense Flow",
      duration: "40 Minutes",
      objective:
        "Write a well-structured 6-sentence paragraph with a clear topic sentence, supporting details, and consistent tense.",
      steps: [
        {
          phase: "Reading Model",
          time: "7 min",
          detail:
            "Read a short engaging passage aloud and underline verbs to spot tense consistency.",
        },
        {
          phase: "Structure Frame",
          time: "10 min",
          detail:
            "Introduce the 3-part paragraph frame: Topic Idea → 3–4 Supporting Lines → Closing Thought.",
        },
        {
          phase: "Writing & Speaking",
          time: "16 min",
          detail:
            "Students draft a short paragraph on a familiar topic; 3 volunteers read aloud for gentle encouragement.",
        },
        {
          phase: "Feedback",
          time: "7 min",
          detail:
            "Highlight strong vocabulary choices and review 2 common grammar patterns.",
        },
      ],
    },
  },
];

const DUSC_RESPONSIBILITIES = [
  "Teach four core subjects: Mathematics, ICT, Science, and English.",
  "Prepare structured, curriculum-aligned lesson plans for clear delivery.",
  "Set examination question papers and carefully evaluate answer scripts.",
  "Carry out full class teacher responsibilities, attendance, and record keeping.",
  "Contributed to measurable improvement in students' academic results.",
  "Hold active responsibilities in DUSC's Sports Club and English Club.",
];

const COMPETENCIES = [
  {
    category: "Classroom",
    icon: "users",
    items: [
      "Classroom management",
      "Student engagement",
      "Maintaining discipline",
    ],
  },
  {
    category: "Planning & Teaching",
    icon: "book",
    items: [
      "Lesson planning",
      "Clear explanation of concepts",
      "Student-centred teaching",
      "ICT-based teaching",
    ],
  },
  {
    category: "Assessment",
    icon: "clipboard",
    items: [
      "Question paper setting",
      "Answer script evaluation",
      "Tracking student progress",
      "Constructive feedback",
    ],
  },
  {
    category: "Student Support",
    icon: "heart",
    items: [
      "Support for weaker students",
      "Motivation and mentoring",
      "Confidence building",
    ],
  },
  {
    category: "Professional Skills",
    icon: "award",
    items: [
      "Communication with students & guardians",
      "Record keeping",
      "Time management & teamwork",
    ],
  },
];

const SKILLS_GROUPS = [
  {
    label: "Teaching Subjects",
    items: ["Mathematics", "ICT", "Science", "English"],
  },
  {
    label: "Digital & Office Skills",
    items: [
      "MS Office",
      "Google Sheets",
      "Documentation & Reporting",
      "Data Entry",
    ],
  },
  {
    label: "Computer Science",
    items: [
      "Java",
      "Basic Python",
      "Machine Learning",
      "Networking",
      "Linux & Windows",
    ],
  },
  {
    label: "Languages of Instruction",
    items: ["English (High Proficiency)", "Bangla (High Proficiency)"],
  },
];

const PUBLICATIONS: Publication[] = [
  {
    id: "springer-dental",
    venue: "Springer · Journal of Robotic Surgery",
    badge: "Springer Published",
    year: "2025",
    title:
      "Robotics, Artificial Intelligence, and Computer Vision in Dental Implant Surgery",
    summary:
      "Explores AI-driven planning, computer vision, and robotic assistance in implant dentistry, synthesizing technological workflows and clinical advances.",
    citation:
      "Mridula, A. T., et al. (2025). Robotics, Artificial Intelligence, and Computer Vision in Dental Implant Surgery. Journal of Robotic Surgery, Springer. https://link.springer.com/article/10.1007/s11701-025-02984-0",
    highlights: [
      "Published in Springer's peer-reviewed Journal of Robotic Surgery.",
      "Examines AI-assisted preoperative planning, real-time computer vision guidance, and robotic precision in dental implantology.",
      "Demonstrates strong academic writing, literature synthesis, and analytical rigor.",
    ],
    primaryUrl: "https://link.springer.com/article/10.1007/s11701-025-02984-0",
    primaryLabel: "Read on Springer",
  },
  {
    id: "ieee-underwater",
    venue: "IEEE Xplore · 28th ICCIT 2025",
    badge: "IEEE Xplore Published",
    year: "2025",
    title:
      "Underwater Image Reconstruction Using a Swin Transformer-Based Generator and PatchGAN Discriminator",
    doi: "10.1109/ICCIT68739.2025.11491261",
    summary:
      "Proposes a Swin Transformer-based generative adversarial network with a PatchGAN discriminator for underwater image restoration, achieving 24.76 dB PSNR and 0.89 SSIM on the EUVP dataset.",
    citation:
      "Mridula, A. T., et al. (2025). Underwater Image Reconstruction Using a Swin Transformer-Based Generator and PatchGAN Discriminator. 28th International Conference on Computer and Information Technology (ICCIT), IEEE Xplore. DOI: 10.1109/ICCIT68739.2025.11491261",
    highlights: [
      "Officially published in IEEE Xplore (28th International Conference on Computer and Information Technology, ICCIT 2025).",
      "Achieved strong quantitative restoration performance: 24.76 dB PSNR and 0.89 SSIM on the EUVP benchmark dataset.",
      "Combines hierarchical Swin Transformer representation with adversarial PatchGAN refinement.",
    ],
    primaryUrl: "https://ieeexplore.ieee.org/document/11491261",
    primaryLabel: "Read on IEEE Xplore",
    secondaryUrl: "https://arxiv.org/abs/2512.05866",
    secondaryLabel: "arXiv Preprint",
  },
];

const CERTIFICATES: Certificate[] = [
  {
    id: "networking-coursera",
    title: "Networking Fundamentals",
    issuer: "Coursera",
    date: "November 2024 – January 2025",
    credentialType: "Online Professional Course",
    description:
      "Comprehensive training in core networking architecture, protocols, routing concepts, and network troubleshooting fundamentals.",
    skillsCovered: [
      "Network Architecture",
      "TCP/IP & Protocols",
      "Troubleshooting",
      "Infrastructure Basics",
    ],
  },
  {
    id: "datascience-math",
    title: "Data Science Math Skills",
    issuer: "Coursera",
    date: "November – December 2024",
    credentialType: "Online Professional Course",
    description:
      "Focused foundation in mathematical reasoning for data science, including set theory, functions, probability, and quantitative problem solving.",
    skillsCovered: [
      "Mathematical Reasoning",
      "Probability & Statistics",
      "Functions & Graphs",
      "Quantitative Literacy",
    ],
  },
  {
    id: "ml-iubat",
    title: "Machine Learning (3 Months)",
    issuer:
      "International University of Business Agriculture and Technology (IUBAT)",
    date: "2025",
    credentialType: "Academic Intensive Training",
    description:
      "Three-month structured university training covering supervised and unsupervised learning concepts, Python workflows, and applied model evaluation.",
    skillsCovered: [
      "Machine Learning",
      "Python Basics",
      "Model Evaluation",
      "Applied AI Concepts",
    ],
  },
];

// ============================================================================
// REUSABLE SCROLL REVEAL WRAPPER (Zero extra dependencies)
// ============================================================================
function Reveal({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      className={`scroll-mt-24 transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
    >
      {children}
    </section>
  );
}

// ============================================================================
// DECORATIVE & BRAND SVG COMPONENTS
// ============================================================================
function GithubIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function BotanicalCorner({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 90 90"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6 84V14C6 9.58 9.58 6 14 6H84"
        stroke="#C46D45"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M14 78V20C14 16.69 16.69 14 20 14H78"
        stroke="#D4A253"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <path
        d="M22 22C28 16 37 16 42 20C36 25 28 27 22 22Z"
        fill="#D4A253"
        fillOpacity="0.65"
      />
      <path
        d="M22 22C16 28 16 37 20 42C25 36 27 28 22 22Z"
        fill="#C46D45"
        fillOpacity="0.55"
      />
      <circle cx="22" cy="22" r="2.5" fill="#1B365D" />
    </svg>
  );
}

function ClassroomIllustration() {
  return (
    <svg
      viewBox="0 0 360 230"
      fill="none"
      className="mx-auto w-full max-w-[340px]"
      role="img"
      aria-label="Illustration of stacked textbooks, a glowing lightbulb, a classroom globe, a diploma scroll, and a pencil"
    >
      <path
        d="M55 198C55 110 110 42 180 42C250 42 305 110 305 198H55Z"
        fill="#F4E7CE"
        className="dark:fill-[#1D2B42]"
      />
      <path
        d="M95 72L98 80L106 83L98 86L95 94L92 86L84 83L92 80L95 72Z"
        fill="#D4A253"
      />
      <circle cx="268" cy="76" r="3.5" fill="#C46D45" />
      <circle
        cx="76"
        cy="118"
        r="2.5"
        fill="#23423A"
        className="dark:fill-[#7FC4B0]"
      />
      <g>
        <circle cx="180" cy="78" r="26" fill="#F8DF9C" fillOpacity="0.55" />
        <path
          d="M167 76C167 68.8 172.8 63 180 63C187.2 63 193 68.8 193 76C193 80.8 190.4 84.8 186.6 87.2L185.5 93H174.5L173.4 87.2C169.6 84.8 167 80.8 167 76Z"
          fill="#FCE59B"
          stroke="#1B365D"
          strokeWidth="2"
        />
        <path
          d="M175 93H185M176 97H184M177 82C177 79 180 77 180 74C180 77 183 79 183 82"
          stroke="#1B365D"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M180 51V56M158 63L162 66M202 63L198 66M153 78H158M202 78H207"
          stroke="#D4A253"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
      <g>
        <circle
          cx="256"
          cy="142"
          r="25"
          fill="#8EC3B9"
          stroke="#1B365D"
          strokeWidth="2"
        />
        <path
          d="M242 132C247 128 254 130 256 136C258 140 264 138 268 144C266 151 258 156 250 153C245 150 247 142 242 139V132Z"
          fill="#5B9279"
        />
        <path
          d="M236 122C248 111 268 113 277 126C286 139 282 158 269 167C257 175 242 173 233 163"
          stroke="#C46D45"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M256 171V192M240 192H272"
          stroke="#1B365D"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>
      <g>
        <rect
          x="104"
          y="174"
          width="112"
          height="22"
          rx="4"
          fill="#1B365D"
          stroke="#10233E"
          strokeWidth="2"
        />
        <rect x="112" y="179" width="96" height="12" rx="2" fill="#FAF6EE" />
        <rect
          x="114"
          y="153"
          width="104"
          height="21"
          rx="4"
          fill="#C46D45"
          stroke="#1B365D"
          strokeWidth="2"
        />
        <line
          x1="126"
          y1="163.5"
          x2="204"
          y2="163.5"
          stroke="#FAF6EE"
          strokeWidth="2"
        />
        <rect
          x="122"
          y="133"
          width="90"
          height="20"
          rx="4"
          fill="#23423A"
          stroke="#1B365D"
          strokeWidth="2"
        />
        <path d="M196 133V158L191 154L186 158V133H196Z" fill="#D4A253" />
        <rect
          x="84"
          y="128"
          width="22"
          height="68"
          rx="4"
          transform="rotate(-8 84 128)"
          fill="#D4A253"
          stroke="#1B365D"
          strokeWidth="2"
        />
      </g>
      <g>
        <rect
          x="198"
          y="186"
          width="66"
          height="16"
          rx="8"
          transform="rotate(-10 198 186)"
          fill="#FFFDF8"
          stroke="#1B365D"
          strokeWidth="2"
        />
        <rect
          x="227"
          y="181"
          width="9"
          height="18"
          transform="rotate(-10 227 181)"
          fill="#C46D45"
        />
      </g>
      <g>
        <rect
          x="96"
          y="204"
          width="74"
          height="8"
          rx="2"
          fill="#E9B949"
          stroke="#1B365D"
          strokeWidth="1.6"
        />
        <polygon
          points="170,204 182,208 170,212"
          fill="#FAF6EE"
          stroke="#1B365D"
          strokeWidth="1.5"
        />
        <polygon points="178,206.7 182,208 178,209.3" fill="#1B365D" />
      </g>
      <line
        x1="44"
        y1="198"
        x2="316"
        y2="198"
        stroke="#1B365D"
        strokeWidth="2"
        strokeLinecap="round"
        className="dark:stroke-[#D4A253]"
      />
    </svg>
  );
}

// ============================================================================
// MAIN PORTFOLIO PAGE
// ============================================================================
export default function HomePage() {
  // Theme, scroll progress & navigation state
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("philosophy");
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Static photo fallback state (Hero & Navbar only)
  const [photoLoadError, setPhotoLoadError] = useState(false);

  // Interactive section & modal states
  const [selectedSubject, setSelectedSubject] = useState<SubjectCategory>("All");
  const [activeSubjectModal, setActiveSubjectModal] =
    useState<SubjectCard | null>(null);
  const [subjectModalTab, setSubjectModalTab] =
    useState<SubjectModalTab>("approach");
  const [journeyTab, setJourneyTab] = useState<JourneyTab>("experience");
  const [activePubModal, setActivePubModal] = useState<Publication | null>(null);
  const [activeCertModal, setActiveCertModal] = useState<Certificate | null>(
    null
  );
  const [cvModalOpen, setCvModalOpen] = useState(false);

  // Copy & Direct Email Contact Form states
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [contactForm, setContactForm] = useState({
    name: "",
    role: "Guardian / Parent",
    email: "",
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Initialize theme on client mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("aria-portfolio-theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  // Scroll Progress Bar, Scroll-Spy & Back-to-Top listener
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setScrollProgress(pct);
      setShowBackToTop(scrollTop > 480);

      let current = "philosophy";
      for (const sec of NAV_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = sec.id;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close open modals on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveSubjectModal(null);
        setActivePubModal(null);
        setActiveCertModal(null);
        setCvModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleTheme = () => {
    const next = !darkMode;
    setDarkMode(next);
    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("aria-portfolio-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("aria-portfolio-theme", "light");
    }
  };

  const handleCopy = (label: string, text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2200);
  };

  const openSubjectModal = (card: SubjectCard, initialTab: SubjectModalTab) => {
    setActiveSubjectModal(card);
    setSubjectModalTab(initialTab);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.message.trim()) return;

    setIsSending(true);
    setFormError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactForm),
      });

      const data = await res.json();

      if (!res.ok) {
        setFormError(data.error || "Message pathano jayni. Abar try korun.");
        return;
      }

      setFormSubmitted(true);
      setContactForm({
        name: "",
        role: "Guardian / Parent",
        email: "",
        message: "",
      });
    } catch {
      setFormError(
        "Network error hoyeche. Internet connection check kore abar try korun."
      );
    } finally {
      setIsSending(false);
    }
  };

  const whatsappLink = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(
    "Assalamu Alaikum Ma'am, I viewed your Teacher Portfolio and would like to connect regarding an academic matter."
  )}`;

  const filteredSubjects =
    selectedSubject === "All"
      ? SUBJECT_PRACTICE
      : SUBJECT_PRACTICE.filter((item) => item.subject === selectedSubject);

  const renderSubjectIcon = (subject: Exclude<SubjectCategory, "All">) => {
    switch (subject) {
      case "Mathematics":
        return <Calculator className="h-5 w-5" />;
      case "ICT":
        return <Laptop className="h-5 w-5" />;
      case "Science":
        return <FlaskConical className="h-5 w-5" />;
      case "English":
        return <Languages className="h-5 w-5" />;
    }
  };

  const renderCompetencyIcon = (icon: string) => {
    switch (icon) {
      case "users":
        return <Users className="h-5 w-5 text-[#C46D45]" />;
      case "book":
        return (
          <BookOpen className="h-5 w-5 text-[#23423A] dark:text-[#7FC4B0]" />
        );
      case "clipboard":
        return (
          <ClipboardCheck className="h-5 w-5 text-[#1B365D] dark:text-[#D4A253]" />
        );
      case "heart":
        return <HeartHandshake className="h-5 w-5 text-[#C46D45]" />;
      default:
        return <Award className="h-5 w-5 text-[#D4A253]" />;
    }
  };

  return (
    <div className="min-h-screen text-[#1B365D] transition-colors duration-300 dark:text-[#F4EFE6]">
      {/* ====================================================================
          STICKY EDITORIAL NAVBAR + READING PROGRESS BAR
      ==================================================================== */}
      <header className="no-print sticky top-0 z-40 border-b border-[#D4A253]/35 bg-[#FAF6EE]/92 backdrop-blur-md dark:border-[#D4A253]/20 dark:bg-[#0F1724]/92">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          {/* Brand + Static Mini Avatar */}
          <a href="#top" className="group flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-[#D4A253] bg-[#1B365D] text-[#FAF6EE] shadow-sm">
              {!photoLoadError ? (
                <img
                  src={PORTRAIT_IMAGE}
                  alt={PROFILE.name}
                  onError={() => setPhotoLoadError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <span className="font-editorial text-sm font-bold tracking-wider">
                  AT
                </span>
              )}
            </div>
            <div>
              <p className="font-editorial text-base font-bold leading-tight text-[#1B365D] dark:text-[#FAF6EE]">
                Aria Tasnim Mridula
              </p>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C46D45] dark:text-[#D4A253]">
                Educator Portfolio
              </p>
            </div>
          </a>

          {/* Desktop Navigation with Active Scroll-Spy Underline */}
          <nav className="hidden items-center gap-5 text-sm font-medium md:flex">
            {NAV_SECTIONS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative py-1 transition-colors ${
                    isActive
                      ? "font-semibold text-[#C46D45] dark:text-[#D4A253]"
                      : "text-[#1B365D]/80 hover:text-[#C46D45] dark:text-[#F4EFE6]/80 dark:hover:text-[#D4A253]"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#C46D45] transition-transform duration-300 dark:bg-[#D4A253] ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCvModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1B365D] px-3.5 py-2 text-xs font-semibold text-[#FAF6EE] shadow-sm transition hover:bg-[#23423A] dark:bg-[#D4A253] dark:text-[#0F1724] dark:hover:bg-[#E4B86B]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Printable CV</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle light and dark theme"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4A253]/50 bg-[#FFFDF8] text-[#1B365D] transition hover:border-[#C46D45] dark:bg-[#162032] dark:text-[#D4A253]"
            >
              {darkMode ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle mobile menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4A253]/50 bg-[#FFFDF8] text-[#1B365D] md:hidden dark:bg-[#162032] dark:text-[#FAF6EE]"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#D4A253]/30 bg-[#FFFDF8] px-4 py-4 md:hidden dark:bg-[#131D2E]">
            <div className="grid grid-cols-2 gap-2">
              {DIRECTORY_ITEMS.map((item) => (
                <a
                  key={item.num}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 rounded-lg border border-[#D4A253]/30 px-3 py-2 text-xs font-semibold text-[#1B365D] hover:bg-[#FAF6EE] dark:text-[#F4EFE6] dark:hover:bg-[#1C2A40]"
                >
                  <span className="text-[#C46D45]">{item.num}</span>
                  <span className="truncate">{item.title}</span>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Honey-Gold Reading Progress Bar */}
        <div className="h-[2.5px] w-full bg-[#D4A253]/15">
          <div
            className="h-full bg-gradient-to-r from-[#C46D45] via-[#D4A253] to-[#23423A] transition-[width] duration-150 ease-out dark:to-[#7FC4B0]"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      <main
        id="top"
        className="mx-auto max-w-6xl space-y-16 px-4 py-8 sm:px-6 sm:py-12"
      >
        {/* ====================================================================
            HERO — CLASSIC TEACHER PORTFOLIO COVER
        ==================================================================== */}
        <section className="relative overflow-hidden rounded-3xl border-2 border-[#1B365D]/85 bg-[#FFFDF8] p-3 shadow-[0_20px_55px_-24px_rgba(27,54,93,0.35)] dark:border-[#D4A253]/50 dark:bg-[#151F30]">
          <div className="relative rounded-2xl border border-[#D4A253]/70 px-5 py-8 sm:px-10 sm:py-12">
            {/* Botanical Corners */}
            <BotanicalCorner className="pointer-events-none absolute left-2 top-2 h-14 w-14 opacity-85 sm:h-16 sm:w-16" />
            <BotanicalCorner className="pointer-events-none absolute right-2 top-2 h-14 w-14 -scale-x-100 opacity-85 sm:h-16 sm:w-16" />
            <BotanicalCorner className="pointer-events-none absolute bottom-2 left-2 h-14 w-14 -scale-y-100 opacity-85 sm:h-16 sm:w-16" />
            <BotanicalCorner className="pointer-events-none absolute bottom-2 right-2 h-14 w-14 -scale-x-100 -scale-y-100 opacity-85 sm:h-16 sm:w-16" />

            {/* Top Academic Banner */}
            <div className="text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D4A253]/60 bg-[#FAF6EE] px-4 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#C46D45] dark:bg-[#1D2B42] dark:text-[#E5B869]">
                <GraduationCap className="h-3.5 w-3.5" />
                {PROFILE.academicYear}
              </span>
            </div>

            {/* Hero Grid: Identity + Static Educator Portrait */}
            <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
              {/* Left Column — Educator Identity */}
              <div className="text-center lg:col-span-7 lg:text-left">
                <p className="text-xs font-bold uppercase tracking-[0.26em] text-[#23423A] dark:text-[#7FC4B0]">
                  Teacher Portfolio · Teaching &amp; Academic Record
                </p>

                <h1 className="font-editorial mt-3 text-4xl font-extrabold tracking-tight text-[#1B365D] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08] dark:text-[#FAF6EE]">
                  {PROFILE.name}
                </h1>

                <p className="mt-3 text-base font-semibold text-[#C46D45] sm:text-lg dark:text-[#E5B869]">
                  {PROFILE.role} · {PROFILE.institution}
                </p>

                {/* Subject Bookmark Pills */}
                <div className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
                  {PROFILE.subjects.map((subj) => (
                    <a
                      key={subj}
                      href="#teaching"
                      onClick={() =>
                        setSelectedSubject(subj as SubjectCategory)
                      }
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#1B365D]/20 bg-[#FAF6EE] px-3.5 py-1.5 text-xs font-semibold text-[#1B365D] transition hover:border-[#C46D45] hover:bg-[#1B365D] hover:text-[#FAF6EE] dark:border-[#D4A253]/35 dark:bg-[#1C2A40] dark:text-[#FAF6EE] dark:hover:bg-[#D4A253] dark:hover:text-[#0F1724]"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-[#C46D45] dark:text-[#D4A253]" />
                      {subj}
                    </a>
                  ))}
                </div>

                {/* Handwritten Motto */}
                <p className="font-handwritten mt-6 text-2xl leading-snug text-[#23423A] sm:text-[1.75rem] dark:text-[#9FD6C6]">
                  &ldquo;{PROFILE.motto}&rdquo;
                </p>

                {/* Key Credential Chips */}
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { value: "4 Subjects", label: "Math · ICT · Sci · Eng" },
                    { value: "B.Ed.", label: "Ongoing (BOU, TTC)" },
                    { value: "3.50 / 4.00", label: "BSc CSE · IUBAT" },
                    { value: "GPA 5.00", label: "SSC & HSC Science" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-[#D4A253]/45 bg-[#FAF6EE]/85 p-3 text-center transition hover:border-[#C46D45] dark:border-[#D4A253]/25 dark:bg-[#1B283D]"
                    >
                      <p className="font-editorial text-base font-bold text-[#1B365D] dark:text-[#FAF6EE]">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-[11px] font-medium text-[#1B365D]/70 dark:text-[#F4EFE6]/70">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Primary CTA Row */}
                <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
                  <button
                    type="button"
                    onClick={() => setCvModalOpen(true)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#1B365D] px-6 py-3 text-sm font-semibold text-[#FAF6EE] shadow-md transition hover:-translate-y-0.5 hover:bg-[#23423A] dark:bg-[#D4A253] dark:text-[#0F1724] dark:hover:bg-[#E7BD72]"
                  >
                    <Printer className="h-4 w-4" />
                    View &amp; Print CV
                  </button>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[#1B365D] px-5 py-3 text-sm font-semibold text-[#1B365D] transition hover:-translate-y-0.5 hover:bg-[#1B365D] hover:text-[#FAF6EE] dark:border-[#D4A253] dark:text-[#FAF6EE] dark:hover:bg-[#D4A253] dark:hover:text-[#0F1724]"
                  >
                    <Mail className="h-4 w-4" />
                    Contact
                  </a>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#23423A]/35 bg-[#23423A]/10 px-5 py-3 text-sm font-semibold text-[#23423A] transition hover:-translate-y-0.5 hover:bg-[#23423A] hover:text-[#FAF6EE] dark:border-[#7FC4B0]/40 dark:bg-[#7FC4B0]/10 dark:text-[#9FD6C6] dark:hover:bg-[#7FC4B0] dark:hover:text-[#0F1724]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>
              </div>

              {/* Right Column — Static Educator Portrait Frame */}
              <div className="flex flex-col items-center lg:col-span-5">
                <div className="relative w-full max-w-[295px]">
                  <div className="overflow-hidden rounded-t-[140px] rounded-b-2xl border-4 border-[#1B365D] bg-[#FAF6EE] p-2 shadow-xl dark:border-[#D4A253] dark:bg-[#1A263A]">
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[130px] rounded-b-xl border border-[#D4A253]/70 bg-gradient-to-b from-[#F4E9D4] to-[#E9D8B8] dark:from-[#1E2E47] dark:to-[#131E30]">
                      {!photoLoadError ? (
                        <img
                          src={PORTRAIT_IMAGE}
                          alt="Aria Tasnim Mridula — Assistant Teacher at DUSC"
                          onError={() => setPhotoLoadError(true)}
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-full flex-col items-center justify-center px-6 text-center">
                          <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#D4A253] bg-[#1B365D] text-[#FAF6EE] shadow-md dark:bg-[#23423A]">
                            <span className="font-editorial text-3xl font-bold tracking-wider">
                              AT
                            </span>
                          </div>
                          <p className="font-editorial mt-4 text-base font-bold text-[#1B365D] dark:text-[#FAF6EE]">
                            {PROFILE.name}
                          </p>
                          <p className="mt-1 text-xs text-[#1B365D]/70 dark:text-[#F4EFE6]/70">
                            Place portrait at{" "}
                            <code className="rounded bg-[#1B365D]/10 px-1 py-0.5 text-[10px] dark:bg-[#FAF6EE]/10">
                              public/images/aria-portrait.jpg
                            </code>
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Pinned Educator Nameplate */}
                  <div className="relative z-10 mx-auto -mt-4 w-max rounded-full border-2 border-[#D4A253] bg-[#1B365D] px-4 py-1.5 text-center shadow-md dark:bg-[#23423A]">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FAF6EE]">
                      Assistant Teacher · DUSC
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Numbered 01–06 Portfolio Cover Directory */}
            <div className="mt-10 border-t border-[#D4A253]/45 pt-7">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {DIRECTORY_ITEMS.map((item) => (
                  <a
                    key={item.num}
                    href={item.href}
                    className="group flex items-center justify-between rounded-xl border border-[#D4A253]/35 bg-[#FAF6EE]/75 px-4 py-3 transition hover:border-[#C46D45] hover:bg-[#FAF6EE] dark:bg-[#1A263A]/80 dark:hover:border-[#D4A253]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-editorial flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#C46D45]/15 text-xs font-bold text-[#C46D45] dark:bg-[#D4A253]/20 dark:text-[#E5B869]">
                        {item.num}
                      </span>
                      <span className="text-sm font-semibold text-[#1B365D] dark:text-[#FAF6EE]">
                        {item.title}
                      </span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-[#C46D45] transition-transform group-hover:translate-x-1 dark:text-[#D4A253]" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 01 — TEACHING PHILOSOPHY & 4-STEP METHODOLOGY
        ==================================================================== */}
        <Reveal id="philosophy">
          <div className="mb-6 flex items-center gap-3">
            <span className="font-editorial rounded-lg bg-[#C46D45] px-3 py-1 text-sm font-bold text-[#FAF6EE]">
              01
            </span>
            <div>
              <h2 className="font-editorial text-2xl font-bold text-[#1B365D] sm:text-3xl dark:text-[#FAF6EE]">
                Teaching Philosophy &amp; Educator Vision
              </h2>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#C46D45] dark:text-[#D4A253]">
                Student-Centred Pedagogy · Concept Clarity · Long-Term Commitment
              </p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Chalkboard Philosophy Card with Handwritten Signature */}
            <div className="chalkboard-surface relative flex flex-col justify-between overflow-hidden rounded-3xl border-4 border-[#8B5E3C] bg-[#23423A] p-7 text-[#FAF6EE] shadow-lg sm:p-9 lg:col-span-7">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E9C478]">
                  <Sparkles className="h-4 w-4" />
                  Classroom Chalkboard Note
                </div>

                <p className="font-handwritten mt-4 text-2xl leading-snug text-[#FAF6EE] sm:text-3xl">
                  &ldquo;Every student can succeed when complex ideas are broken
                  down with patience, clarity, and encouragement.&rdquo;
                </p>

                <p className="mt-5 text-sm leading-relaxed text-[#FAF6EE]/90 sm:text-[15px]">
                  {PROFILE.summary}
                </p>
              </div>

              <div className="mt-6">
                <div className="grid gap-3 border-t border-[#FAF6EE]/15 pt-5 sm:grid-cols-3">
                  {[
                    {
                      title: "Clear Concepts",
                      desc: "Visual, step-by-step teaching over rote memorization.",
                    },
                    {
                      title: "ICT-Enabled",
                      desc: "Integrating CSE knowledge & digital tools into lessons.",
                    },
                    {
                      title: "Inclusive Support",
                      desc: "Dedicated mentoring for students who need extra care.",
                    },
                  ].map((pillar) => (
                    <div
                      key={pillar.title}
                      className="rounded-xl border border-[#FAF6EE]/10 bg-[#18312B]/80 p-3.5"
                    >
                      <p className="font-editorial text-sm font-bold text-[#E9C478]">
                        {pillar.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#FAF6EE]/80">
                        {pillar.desc}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Stylized Handwritten Educator Signature */}
                <div className="mt-5 flex items-center justify-end gap-3 border-t border-dashed border-[#FAF6EE]/15 pt-4">
                  <div className="text-right">
                    <p className="font-handwritten text-2xl leading-none text-[#E9C478]">
                      — {PROFILE.name}
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#FAF6EE]/65">
                      Assistant Teacher · DUSC
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Classroom Illustration + Educator Snapshot */}
            <div className="flex flex-col justify-between rounded-3xl border border-[#D4A253]/55 bg-[#FFFDF8] p-6 shadow-sm lg:col-span-5 dark:border-[#D4A253]/30 dark:bg-[#151F30]">
              <ClassroomIllustration />
              <div className="mt-4 rounded-2xl border border-[#D4A253]/40 bg-[#FAF6EE] p-4 dark:bg-[#1B283D]">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C46D45] dark:text-[#D4A253]">
                  Educator Profile at a Glance
                </p>
                <ul className="mt-2.5 space-y-2 text-xs text-[#1B365D]/85 dark:text-[#F4EFE6]/85">
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#23423A] dark:text-[#7FC4B0]" />
                    <span>
                      <strong>Current Role:</strong> Assistant Teacher at DUSC
                      (Sep 2026 – Present)
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#23423A] dark:text-[#7FC4B0]" />
                    <span>
                      <strong>Academic Pedigree:</strong> B.Ed. (Ongoing), BSc
                      in CSE (CGPA 3.5/4.00), GPA 5.00 in SSC &amp; HSC
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#23423A] dark:text-[#7FC4B0]" />
                    <span>
                      <strong>Published Scholar:</strong> Springer &amp; IEEE
                      Xplore co-author
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 4-Step Teaching Methodology Stepper */}
          <div className="mt-6 rounded-3xl border border-[#D4A253]/50 bg-[#FFFDF8] p-6 shadow-sm dark:border-[#D4A253]/25 dark:bg-[#151F30]">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C46D45] dark:text-[#D4A253]">
              How Every Lesson Unfolds
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TEACHING_WORKFLOW.map((item, idx) => (
                <div
                  key={item.step}
                  className="relative rounded-2xl border border-[#D4A253]/35 bg-[#FAF6EE]/80 p-4 dark:bg-[#1B283D]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-editorial text-lg font-extrabold text-[#C46D45] dark:text-[#E5B869]">
                      {item.step}
                    </span>
                    {idx < TEACHING_WORKFLOW.length - 1 && (
                      <ChevronRight className="hidden h-4 w-4 text-[#D4A253] lg:block" />
                    )}
                  </div>
                  <h3 className="font-editorial mt-2 text-sm font-bold text-[#1B365D] dark:text-[#FAF6EE]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#1B365D]/75 dark:text-[#F4EFE6]/75">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* ====================================================================
            SECTION 02 — SUBJECTS & CLASSROOM PRACTICE (+ SAMPLE LESSON PLANS)
        ==================================================================== */}
        <Reveal id="teaching">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="flex items-center gap-3">
              <span className="font-editorial rounded-lg bg-[#C46D45] px-3 py-1 text-sm font-bold text-[#FAF6EE]">
                02
              </span>
              <div>
                <h2 className="font-editorial text-2xl font-bold text-[#1B365D] sm:text-3xl dark:text-[#FAF6EE]">
                  Subjects &amp; Classroom Practice
                </h2>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#C46D45] dark:text-[#D4A253]">
                  Four Core Subjects &amp; Sample Lesson Plans at DUSC
                </p>
              </div>
            </div>

            {/* Subject Filter Pills */}
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  "All",
                  "Mathematics",
                  "ICT",
                  "Science",
                  "English",
                ] as SubjectCategory[]
              ).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelectedSubject(tab)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    selectedSubject === tab
                      ? "bg-[#1B365D] text-[#FAF6EE] shadow-sm dark:bg-[#D4A253] dark:text-[#0F1724]"
                      : "border border-[#D4A253]/50 bg-[#FFFDF8] text-[#1B365D] hover:border-[#C46D45] dark:bg-[#151F30] dark:text-[#FAF6EE]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Notebook-style Subject Cards */}
          <div className="grid gap-5 md:grid-cols-2">
            {filteredSubjects.map((item) => (
              <div
                key={item.id}
                className="notebook-lines group flex flex-col justify-between rounded-2xl border border-[#D4A253]/55 bg-[#FFFDF8] p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#C46D45] hover:shadow-md dark:border-[#D4A253]/30 dark:bg-[#151F30]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1B365D] text-[#FAF6EE] dark:bg-[#D4A253] dark:text-[#0F1724]">
                        {renderSubjectIcon(item.subject)}
                      </div>
                      <div>
                        <h3 className="font-editorial text-xl font-bold text-[#1B365D] dark:text-[#FAF6EE]">
                          {item.subject}
                        </h3>
                        <p className="text-xs font-medium text-[#C46D45] dark:text-[#E5B869]">
                          {item.level}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full border border-[#23423A]/25 bg-[#23423A]/8 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#23423A] dark:border-[#7FC4B0]/30 dark:bg-[#7FC4B0]/10 dark:text-[#9FD6C6]">
                      Lesson Plan
                    </span>
                  </div>

                  <p className="mt-4 text-sm font-semibold text-[#23423A] dark:text-[#9FD6C6]">
                    {item.tagline}
                  </p>

                  <ul className="mt-3 space-y-1.5 text-sm text-[#1B365D]/85 dark:text-[#F4EFE6]/85">
                    {item.focusAreas.map((focus) => (
                      <li key={focus} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C46D45]" />
                        <span>{focus}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#D4A253]/35 pt-4">
                  <button
                    type="button"
                    onClick={() => openSubjectModal(item, "approach")}
                    className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#1B365D] transition hover:text-[#C46D45] dark:text-[#D4A253]"
                  >
                    Teaching Approach
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openSubjectModal(item, "lesson")}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#23423A]/25 bg-[#FAF6EE] px-3 py-1.5 text-xs font-semibold text-[#23423A] transition hover:bg-[#23423A] hover:text-[#FAF6EE] dark:border-[#7FC4B0]/30 dark:bg-[#1B283D] dark:text-[#9FD6C6] dark:hover:bg-[#7FC4B0] dark:hover:text-[#0F1724]"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Sample Lesson Plan
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Daily DUSC Responsibilities Strip */}
          <div className="mt-6 rounded-2xl border border-[#23423A]/25 bg-[#FFFDF8] p-6 dark:border-[#D4A253]/25 dark:bg-[#151F30]">
            <h3 className="font-editorial text-lg font-bold text-[#1B365D] dark:text-[#FAF6EE]">
              Key Classroom &amp; School Responsibilities at DUSC
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {DUSC_RESPONSIBILITIES.map((resp) => (
                <div
                  key={resp}
                  className="flex items-start gap-2.5 rounded-xl bg-[#FAF6EE] p-3.5 text-xs font-medium leading-relaxed text-[#1B365D]/90 dark:bg-[#1B283D] dark:text-[#F4EFE6]/90"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#23423A] dark:text-[#7FC4B0]" />
                  <span>{resp}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* ====================================================================
            SECTION 03 — EXPERIENCE, EDUCATION & CLUB ACTIVITIES
        ==================================================================== */}
        <Reveal id="journey">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="flex items-center gap-3">
              <span className="font-editorial rounded-lg bg-[#C46D45] px-3 py-1 text-sm font-bold text-[#FAF6EE]">
                03
              </span>
              <div>
                <h2 className="font-editorial text-2xl font-bold text-[#1B365D] sm:text-3xl dark:text-[#FAF6EE]">
                  Experience, Education &amp; Activities
                </h2>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#C46D45] dark:text-[#D4A253]">
                  Academic Journey &amp; Professional Milestones
                </p>
              </div>
            </div>

            {/* Journey Tabs */}
            <div className="inline-flex rounded-full border border-[#D4A253]/55 bg-[#FFFDF8] p-1 dark:bg-[#151F30]">
              {[
                { id: "experience", label: "Experience" },
                { id: "education", label: "Education" },
                { id: "activities", label: "Clubs & Activities" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setJourneyTab(t.id as JourneyTab)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    journeyTab === t.id
                      ? "bg-[#1B365D] text-[#FAF6EE] dark:bg-[#D4A253] dark:text-[#0F1724]"
                      : "text-[#1B365D]/75 hover:text-[#C46D45] dark:text-[#F4EFE6]/75"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab 1: Experience */}
          {journeyTab === "experience" && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-[#D4A253]/45 border-l-4 border-l-[#23423A] bg-[#FFFDF8] p-6 shadow-sm dark:border-l-[#7FC4B0] dark:bg-[#151F30]">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#23423A]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#23423A] dark:bg-[#7FC4B0]/15 dark:text-[#7FC4B0]">
                      <GraduationCap className="h-3.5 w-3.5" />
                      Teaching Experience
                    </span>
                    <h3 className="font-editorial mt-2 text-xl font-bold text-[#1B365D] dark:text-[#FAF6EE]">
                      Assistant Teacher
                    </h3>
                    <p className="text-sm font-semibold text-[#C46D45] dark:text-[#E5B869]">
                      Daffodil University School and College (DUSC)
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A253]/50 bg-[#FAF6EE] px-3.5 py-1 text-xs font-semibold text-[#1B365D] dark:bg-[#1B283D] dark:text-[#FAF6EE]">
                    <Calendar className="h-3.5 w-3.5 text-[#C46D45]" />
                    September 2026 – Present
                  </span>
                </div>

                <ul className="mt-4 grid gap-2 text-sm text-[#1B365D]/85 sm:grid-cols-2 dark:text-[#F4EFE6]/85">
                  {DUSC_RESPONSIBILITIES.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#23423A] dark:bg-[#7FC4B0]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#D4A253]/45 border-l-4 border-l-[#C46D45] bg-[#FFFDF8] p-6 shadow-sm dark:bg-[#151F30]">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C46D45]/12 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#C46D45] dark:text-[#E5B869]">
                      <Briefcase className="h-3.5 w-3.5" />
                      Industry &amp; IT Experience
                    </span>
                    <h3 className="font-editorial mt-2 text-xl font-bold text-[#1B365D] dark:text-[#FAF6EE]">
                      Network Engineering Intern
                    </h3>
                    <p className="text-sm font-semibold text-[#1B365D]/80 dark:text-[#F4EFE6]/80">
                      United Commercial Bank PLC · Gulshan, Dhaka
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A253]/50 bg-[#FAF6EE] px-3.5 py-1 text-xs font-semibold text-[#1B365D] dark:bg-[#1B283D] dark:text-[#FAF6EE]">
                    <Calendar className="h-3.5 w-3.5 text-[#C46D45]" />
                    November 2025 – February 2026
                  </span>
                </div>

                <ul className="mt-4 space-y-2 text-sm text-[#1B365D]/85 dark:text-[#F4EFE6]/85">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C46D45]" />
                    <span>
                      Managed the internal ticketing system and supported
                      operational issue handling.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C46D45]" />
                    <span>
                      Worked on network management and troubleshooting across
                      enterprise workflows.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C46D45]" />
                    <span>
                      Gained practical exposure to internet infrastructure and
                      basic network security.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* Tab 2: Education */}
          {journeyTab === "education" && (
            <div className="grid gap-4 md:grid-cols-2">
              {[
                {
                  degree: "Bachelor of Education (B.Ed.)",
                  status: "Ongoing",
                  institution:
                    "Bangladesh Open University (BOU), Teachers’ Training College (TTC)",
                  grade: "Professional Teaching Qualification",
                  highlight: true,
                },
                {
                  degree: "BSc in Computer Science and Engineering",
                  status: "2026",
                  institution:
                    "International University of Business Agriculture and Technology (IUBAT)",
                  grade: "CGPA: 3.5 / 4.00",
                  highlight: true,
                },
                {
                  degree: "Higher Secondary Certificate (Science)",
                  status: "2020",
                  institution: "Milestone College",
                  grade: "GPA: 5.00 / 5.00",
                  highlight: false,
                },
                {
                  degree: "Secondary School Certificate (Science)",
                  status: "2018",
                  institution: "Bepza Public School and College",
                  grade: "GPA: 5.00 / 5.00",
                  highlight: false,
                },
              ].map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-2xl border border-[#D4A253]/55 bg-[#FFFDF8] p-6 shadow-sm dark:border-[#D4A253]/30 dark:bg-[#151F30]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                        edu.highlight
                          ? "bg-[#23423A] text-[#FAF6EE] dark:bg-[#D4A253] dark:text-[#0F1724]"
                          : "border border-[#D4A253]/50 bg-[#FAF6EE] text-[#C46D45] dark:bg-[#1B283D] dark:text-[#E5B869]"
                      }`}
                    >
                      {edu.status}
                    </span>
                    <span className="text-xs font-bold text-[#1B365D] dark:text-[#D4A253]">
                      {edu.grade}
                    </span>
                  </div>
                  <h3 className="font-editorial mt-3 text-lg font-bold text-[#1B365D] dark:text-[#FAF6EE]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1.5 flex items-start gap-2 text-sm text-[#1B365D]/80 dark:text-[#F4EFE6]/80">
                    <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C46D45]" />
                    <span>{edu.institution}</span>
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Tab 3: Clubs & Activities */}
          {journeyTab === "activities" && (
            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-[#D4A253]/55 bg-[#FFFDF8] p-6 dark:bg-[#151F30]">
                <h3 className="font-editorial text-lg font-bold text-[#1B365D] dark:text-[#FAF6EE]">
                  Co-Curricular School Leadership (DUSC)
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#1B365D]/85 dark:text-[#F4EFE6]/85">
                  Actively holds responsibilities in the school&apos;s{" "}
                  <strong>Sports Club</strong> and <strong>English Club</strong>
                  , helping students build teamwork, communication confidence,
                  and healthy school spirit beyond the regular classroom.
                </p>
              </div>
              <div className="rounded-2xl border border-[#D4A253]/55 bg-[#FFFDF8] p-6 dark:bg-[#151F30]">
                <h3 className="font-editorial text-lg font-bold text-[#1B365D] dark:text-[#FAF6EE]">
                  University Clubs &amp; Volunteering
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm text-[#1B365D]/85 dark:text-[#F4EFE6]/85">
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C46D45]" />
                    <span>
                      Participated in university technology clubs and group
                      projects in networking, software development, and IT
                      operations.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C46D45]" />
                    <span>
                      Volunteered in academic and IT-related programs.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </Reveal>

        {/* ====================================================================
            SECTION 04 — CORE TEACHING COMPETENCIES & SKILLS
        ==================================================================== */}
        <Reveal id="competencies">
          <div className="mb-6 flex items-center gap-3">
            <span className="font-editorial rounded-lg bg-[#C46D45] px-3 py-1 text-sm font-bold text-[#FAF6EE]">
              04
            </span>
            <div>
              <h2 className="font-editorial text-2xl font-bold text-[#1B365D] sm:text-3xl dark:text-[#FAF6EE]">
                Core Teaching Competencies &amp; Skills
              </h2>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#C46D45] dark:text-[#D4A253]">
                Pedagogical Strengths · Digital Fluency · Bilingual Instruction
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COMPETENCIES.map((comp) => (
              <div
                key={comp.category}
                className="rounded-2xl border border-[#D4A253]/50 bg-[#FFFDF8] p-5 shadow-sm transition hover:border-[#C46D45] dark:border-[#D4A253]/25 dark:bg-[#151F30]"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF6EE] dark:bg-[#1B283D]">
                    {renderCompetencyIcon(comp.icon)}
                  </div>
                  <h3 className="font-editorial text-base font-bold text-[#1B365D] dark:text-[#FAF6EE]">
                    {comp.category}
                  </h3>
                </div>
                <ul className="mt-3.5 space-y-2 text-sm text-[#1B365D]/85 dark:text-[#F4EFE6]/85">
                  {comp.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#23423A] dark:text-[#7FC4B0]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {SKILLS_GROUPS.map((group) => (
              <div
                key={group.label}
                className="rounded-2xl border border-[#D4A253]/45 bg-[#FFFDF8] p-5 dark:border-[#D4A253]/25 dark:bg-[#151F30]"
              >
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C46D45] dark:text-[#D4A253]">
                  {group.label}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#1B365D]/15 bg-[#FAF6EE] px-3 py-1 text-xs font-semibold text-[#1B365D] dark:border-[#D4A253]/30 dark:bg-[#1B283D] dark:text-[#FAF6EE]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* ====================================================================
            SECTION 05 — PUBLICATIONS (+ CITATION COPY) & CERTIFICATIONS
        ==================================================================== */}
        <Reveal id="credentials">
          <div className="mb-6 flex items-center gap-3">
            <span className="font-editorial rounded-lg bg-[#C46D45] px-3 py-1 text-sm font-bold text-[#FAF6EE]">
              05
            </span>
            <div>
              <h2 className="font-editorial text-2xl font-bold text-[#1B365D] sm:text-3xl dark:text-[#FAF6EE]">
                Research Publications &amp; Certifications
              </h2>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#C46D45] dark:text-[#D4A253]">
                Springer &amp; IEEE Xplore Published Author · Continuous
                Professional Learning
              </p>
            </div>
          </div>

          {/* Publications */}
          <div className="grid gap-5 lg:grid-cols-2">
            {PUBLICATIONS.map((pub) => (
              <div
                key={pub.id}
                className="flex flex-col justify-between rounded-2xl border border-[#D4A253]/55 bg-[#FFFDF8] p-6 shadow-sm transition hover:border-[#C46D45] dark:border-[#D4A253]/30 dark:bg-[#151F30]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#1B365D] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FAF6EE] dark:bg-[#D4A253] dark:text-[#0F1724]">
                      {pub.badge}
                    </span>
                    <span className="text-xs font-semibold text-[#C46D45] dark:text-[#E5B869]">
                      {pub.venue}
                    </span>
                  </div>

                  <h3 className="font-editorial mt-3 text-lg font-bold leading-snug text-[#1B365D] dark:text-[#FAF6EE]">
                    {pub.title}
                  </h3>

                  {pub.doi && (
                    <p className="mt-1.5 font-mono text-xs text-[#1B365D]/65 dark:text-[#F4EFE6]/65">
                      DOI: {pub.doi}
                    </p>
                  )}

                  <p className="mt-3 text-sm leading-relaxed text-[#1B365D]/85 dark:text-[#F4EFE6]/85">
                    {pub.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#D4A253]/35 pt-4">
                  <a
                    href={pub.primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#23423A] px-4 py-2 text-xs font-semibold text-[#FAF6EE] transition hover:bg-[#1B365D] dark:bg-[#D4A253] dark:text-[#0F1724]"
                  >
                    {pub.primaryLabel}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  {pub.secondaryUrl && pub.secondaryLabel && (
                    <a
                      href={pub.secondaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A253]/60 px-3.5 py-2 text-xs font-semibold text-[#1B365D] transition hover:border-[#C46D45] dark:text-[#FAF6EE]"
                    >
                      {pub.secondaryLabel}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => handleCopy(`cite-${pub.id}`, pub.citation)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A253]/50 bg-[#FAF6EE] px-3 py-2 text-xs font-semibold text-[#1B365D] transition hover:border-[#C46D45] dark:bg-[#1B283D] dark:text-[#FAF6EE]"
                  >
                    {copiedField === `cite-${pub.id}` ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#23423A] dark:text-[#7FC4B0]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Quote className="h-3.5 w-3.5 text-[#C46D45]" />
                        Cite
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setActivePubModal(pub)}
                    className="ml-auto text-xs font-bold text-[#C46D45] hover:underline dark:text-[#E5B869]"
                  >
                    Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Training & Certifications Framed Cards */}
          <div className="mt-6">
            <h3 className="font-editorial mb-4 text-lg font-bold text-[#1B365D] dark:text-[#FAF6EE]">
              Training &amp; Certifications
            </h3>
            <div className="grid gap-4 md:grid-cols-3">
              {CERTIFICATES.map((cert) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => setActiveCertModal(cert)}
                  className="group rounded-2xl border-2 border-[#D4A253]/60 bg-[#FFFDF8] p-5 text-left transition hover:-translate-y-0.5 hover:border-[#C46D45] hover:shadow-md dark:border-[#D4A253]/30 dark:bg-[#151F30]"
                >
                  <div className="flex items-center justify-between">
                    <Award className="h-6 w-6 text-[#D4A253]" />
                    <span className="text-[11px] font-semibold text-[#C46D45] dark:text-[#E5B869]">
                      {cert.date}
                    </span>
                  </div>
                  <h4 className="font-editorial mt-3 text-base font-bold text-[#1B365D] group-hover:text-[#C46D45] dark:text-[#FAF6EE] dark:group-hover:text-[#D4A253]">
                    {cert.title}
                  </h4>
                  <p className="mt-1 text-xs font-medium text-[#1B365D]/75 dark:text-[#F4EFE6]/75">
                    {cert.issuer}
                  </p>
                  <p className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#23423A] dark:text-[#7FC4B0]">
                    Inspect Credential <ChevronRight className="h-3.5 w-3.5" />
                  </p>
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* ====================================================================
            SECTION 06 — SCHOOL, GUARDIAN CONTACT & DIRECT EMAIL SMTP
        ==================================================================== */}
        <Reveal id="contact">
          <div className="mb-6 flex items-center gap-3">
            <span className="font-editorial rounded-lg bg-[#C46D45] px-3 py-1 text-sm font-bold text-[#FAF6EE]">
              06
            </span>
            <div>
              <h2 className="font-editorial text-2xl font-bold text-[#1B365D] sm:text-3xl dark:text-[#FAF6EE]">
                School, Academic &amp; Guardian Contact
              </h2>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#C46D45] dark:text-[#D4A253]">
                Connect for Teaching Inquiries, Academic Collaborations &amp;
                Student Support
              </p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Contact Cards */}
            <div className="space-y-4 lg:col-span-5">
              {/* WhatsApp Direct Highlight Card */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl border-2 border-[#23423A]/35 bg-[#23423A] p-4 text-[#FAF6EE] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#1B365D] dark:border-[#7FC4B0]/35"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF6EE]/15 text-[#E9C478]">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#E9C478]">
                      Quick Message
                    </p>
                    <p className="text-sm font-semibold">
                      Chat on WhatsApp ({PROFILE.phone})
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#E9C478] transition-transform group-hover:translate-x-0.5" />
              </a>

              {/* Email Card */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#D4A253]/50 bg-[#FFFDF8] p-4 dark:bg-[#151F30]">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF6EE] text-[#C46D45] dark:bg-[#1B283D]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#1B365D]/60 dark:text-[#F4EFE6]/60">
                      Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate text-sm font-semibold text-[#1B365D] hover:text-[#C46D45] dark:text-[#FAF6EE]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("email", PROFILE.email)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#D4A253]/50 px-2.5 py-1.5 text-xs font-semibold text-[#1B365D] hover:bg-[#FAF6EE] dark:text-[#FAF6EE] dark:hover:bg-[#1B283D]"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#23423A] dark:text-[#7FC4B0]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* Phone Card */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#D4A253]/50 bg-[#FFFDF8] p-4 dark:bg-[#151F30]">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF6EE] text-[#23423A] dark:bg-[#1B283D] dark:text-[#7FC4B0]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#1B365D]/60 dark:text-[#F4EFE6]/60">
                      Phone
                    </p>
                    <a
                      href={`tel:${PROFILE.phone}`}
                      className="text-sm font-semibold text-[#1B365D] hover:text-[#C46D45] dark:text-[#FAF6EE]"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("phone", PROFILE.phone)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#D4A253]/50 px-2.5 py-1.5 text-xs font-semibold text-[#1B365D] hover:bg-[#FAF6EE] dark:text-[#FAF6EE] dark:hover:bg-[#1B283D]"
                >
                  {copiedField === "phone" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#23423A] dark:text-[#7FC4B0]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* Location & GitHub */}
              <div className="space-y-3 rounded-2xl border border-[#D4A253]/50 bg-[#FFFDF8] p-4 dark:bg-[#151F30]">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF6EE] text-[#1B365D] dark:bg-[#1B283D] dark:text-[#D4A253]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#1B365D]/60 dark:text-[#F4EFE6]/60">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-[#1B365D] dark:text-[#FAF6EE]">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 border-t border-[#D4A253]/25 pt-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF6EE] text-[#1B365D] dark:bg-[#1B283D] dark:text-[#D4A253]">
                    <GithubIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#1B365D]/60 dark:text-[#F4EFE6]/60">
                      GitHub Profile
                    </p>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#C46D45] hover:underline dark:text-[#E5B869]"
                    >
                      {PROFILE.githubLabel}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Gmail SMTP Inquiry Form (/api/contact) */}
            <div className="rounded-2xl border border-[#D4A253]/55 bg-[#FFFDF8] p-6 shadow-sm lg:col-span-7 dark:bg-[#151F30]">
              {formSubmitted ? (
                <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#23423A]/15 text-[#23423A] dark:bg-[#7FC4B0]/20 dark:text-[#7FC4B0]">
                    <Check className="h-7 w-7" />
                  </div>
                  <h3 className="font-editorial mt-4 text-xl font-bold text-[#1B365D] dark:text-[#FAF6EE]">
                    Message Sent Successfully!
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-[#1B365D]/80 dark:text-[#F4EFE6]/80">
                    Thank you for reaching out. Your inquiry has been delivered
                    directly to{" "}
                    <span className="font-semibold text-[#C46D45] dark:text-[#E5B869]">
                      {PROFILE.email}
                    </span>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormError(null);
                    }}
                    className="mt-5 rounded-full bg-[#1B365D] px-5 py-2 text-xs font-semibold text-[#FAF6EE] transition hover:bg-[#23423A] dark:bg-[#D4A253] dark:text-[#0F1724]"
                  >
                    Write Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#1B365D]/75 dark:text-[#F4EFE6]/75">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        disabled={isSending}
                        value={contactForm.name}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            name: e.target.value,
                          })
                        }
                        placeholder="e.g., Principal / Guardian Name"
                        className="mt-1.5 w-full rounded-xl border border-[#D4A253]/50 bg-[#FAF6EE] px-3.5 py-2.5 text-sm text-[#1B365D] focus:border-[#C46D45] focus:outline-none disabled:opacity-60 dark:bg-[#1B283D] dark:text-[#FAF6EE]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#1B365D]/75 dark:text-[#F4EFE6]/75">
                        Inquiry Type
                      </label>
                      <select
                        disabled={isSending}
                        value={contactForm.role}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            role: e.target.value,
                          })
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#D4A253]/50 bg-[#FAF6EE] px-3.5 py-2.5 text-sm text-[#1B365D] focus:border-[#C46D45] focus:outline-none disabled:opacity-60 dark:bg-[#1B283D] dark:text-[#FAF6EE]"
                      >
                        <option>Guardian / Parent</option>
                        <option>School / Institution</option>
                        <option>Academic / Research Collaborator</option>
                        <option>General Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#1B365D]/75 dark:text-[#F4EFE6]/75">
                      Email Address
                    </label>
                    <input
                      type="email"
                      disabled={isSending}
                      value={contactForm.email}
                      onChange={(e) =>
                        setContactForm({
                          ...contactForm,
                          email: e.target.value,
                        })
                      }
                      placeholder="your.email@example.com"
                      className="mt-1.5 w-full rounded-xl border border-[#D4A253]/50 bg-[#FAF6EE] px-3.5 py-2.5 text-sm text-[#1B365D] focus:border-[#C46D45] focus:outline-none disabled:opacity-60 dark:bg-[#1B283D] dark:text-[#FAF6EE]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#1B365D]/75 dark:text-[#F4EFE6]/75">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      disabled={isSending}
                      value={contactForm.message}
                      onChange={(e) =>
                        setContactForm({
                          ...contactForm,
                          message: e.target.value,
                        })
                      }
                      placeholder="Write your message regarding academic matters, teaching collaboration, or student support..."
                      className="mt-1.5 w-full rounded-xl border border-[#D4A253]/50 bg-[#FAF6EE] px-3.5 py-2.5 text-sm text-[#1B365D] focus:border-[#C46D45] focus:outline-none disabled:opacity-60 dark:bg-[#1B283D] dark:text-[#FAF6EE]"
                    />
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700 dark:border-red-500/40 dark:bg-red-950/40 dark:text-red-300"
                    >
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSending}
                    className="inline-flex items-center gap-2 rounded-full bg-[#1B365D] px-6 py-2.5 text-sm font-semibold text-[#FAF6EE] shadow-sm transition hover:bg-[#23423A] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#D4A253] dark:text-[#0F1724] dark:hover:bg-[#E7BD72]"
                  >
                    {isSending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Inquiry
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </main>

      {/* ====================================================================
          FOOTER
      ==================================================================== */}
      <footer className="no-print mt-12 border-t border-[#D4A253]/40 bg-[#FFFDF8] py-8 text-center dark:bg-[#121B2B]">
        <div className="mx-auto max-w-6xl px-4">
          <p className="font-editorial text-lg font-bold text-[#1B365D] dark:text-[#FAF6EE]">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-xs font-medium text-[#C46D45] dark:text-[#D4A253]">
            Assistant Teacher · Mathematics · ICT · Science · English · DUSC
          </p>
          <p className="mt-3 text-xs text-[#1B365D]/60 dark:text-[#F4EFE6]/60">
            © 2026 {PROFILE.name}. Academic &amp; Teaching Portfolio.
          </p>
        </div>
      </footer>

      {/* Floating Back-to-Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll back to top"
          className="no-print fixed bottom-5 right-5 z-30 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#D4A253] bg-[#1B365D] text-[#FAF6EE] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#23423A] dark:bg-[#D4A253] dark:text-[#0F1724]"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      {/* ====================================================================
          MODAL 1: SUBJECT PRACTICE + SAMPLE LESSON PLAN
      ==================================================================== */}
      {activeSubjectModal && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#0F1724]/70 p-4 backdrop-blur-sm"
          onClick={() => setActiveSubjectModal(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border-2 border-[#D4A253] bg-[#FFFDF8] p-6 shadow-2xl dark:bg-[#151F30]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#C46D45] dark:text-[#D4A253]">
                  {activeSubjectModal.level}
                </span>
                <h3 className="font-editorial mt-1 text-2xl font-bold text-[#1B365D] dark:text-[#FAF6EE]">
                  {activeSubjectModal.subject}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveSubjectModal(null)}
                className="rounded-full p-1.5 text-[#1B365D] hover:bg-[#FAF6EE] dark:text-[#FAF6EE] dark:hover:bg-[#1B283D]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Sub-Tabs: Teaching Approach vs Sample Lesson Plan */}
            <div className="mt-4 inline-flex rounded-full border border-[#D4A253]/50 bg-[#FAF6EE] p-1 dark:bg-[#1B283D]">
              <button
                type="button"
                onClick={() => setSubjectModalTab("approach")}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  subjectModalTab === "approach"
                    ? "bg-[#1B365D] text-[#FAF6EE] dark:bg-[#D4A253] dark:text-[#0F1724]"
                    : "text-[#1B365D]/75 dark:text-[#F4EFE6]/75"
                }`}
              >
                Teaching Approach
              </button>
              <button
                type="button"
                onClick={() => setSubjectModalTab("lesson")}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  subjectModalTab === "lesson"
                    ? "bg-[#23423A] text-[#FAF6EE] dark:bg-[#D4A253] dark:text-[#0F1724]"
                    : "text-[#1B365D]/75 dark:text-[#F4EFE6]/75"
                }`}
              >
                Sample Lesson Plan
              </button>
            </div>

            {subjectModalTab === "approach" ? (
              <div className="mt-5 space-y-4 text-sm text-[#1B365D]/90 dark:text-[#F4EFE6]/90">
                <div className="rounded-xl bg-[#FAF6EE] p-4 dark:bg-[#1B283D]">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#23423A] dark:text-[#7FC4B0]">
                    Classroom Methodology
                  </p>
                  <p className="mt-1.5 leading-relaxed">
                    {activeSubjectModal.methodology}
                  </p>
                </div>
                <div className="rounded-xl bg-[#FAF6EE] p-4 dark:bg-[#1B283D]">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#C46D45] dark:text-[#E5B869]">
                    Assessment &amp; Feedback
                  </p>
                  <p className="mt-1.5 leading-relaxed">
                    {activeSubjectModal.assessmentApproach}
                  </p>
                </div>
                <div className="rounded-xl border border-[#D4A253]/50 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#1B365D] dark:text-[#D4A253]">
                    Classroom Impact
                  </p>
                  <p className="mt-1.5 leading-relaxed">
                    {activeSubjectModal.classroomHighlight}
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-5 space-y-4 text-sm text-[#1B365D]/90 dark:text-[#F4EFE6]/90">
                <div className="rounded-xl border border-[#D4A253]/50 bg-[#FAF6EE] p-4 dark:bg-[#1B283D]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C46D45] dark:text-[#E5B869]">
                      <Target className="h-3.5 w-3.5" />
                      Sample Lesson Outline
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#1B365D]/10 px-2.5 py-0.5 text-xs font-semibold text-[#1B365D] dark:bg-[#D4A253]/20 dark:text-[#FAF6EE]">
                      <Clock className="h-3 w-3" />
                      {activeSubjectModal.sampleLesson.duration}
                    </span>
                  </div>
                  <h4 className="font-editorial mt-2 text-base font-bold text-[#1B365D] dark:text-[#FAF6EE]">
                    {activeSubjectModal.sampleLesson.topic}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#1B365D]/80 dark:text-[#F4EFE6]/80">
                    <strong>Learning Objective:</strong>{" "}
                    {activeSubjectModal.sampleLesson.objective}
                  </p>
                </div>

                <div className="space-y-2.5">
                  {activeSubjectModal.sampleLesson.steps.map((s, idx) => (
                    <div
                      key={s.phase}
                      className="flex gap-3 rounded-xl border border-[#D4A253]/35 bg-[#FFFDF8] p-3.5 dark:bg-[#1B283D]/70"
                    >
                      <span className="font-editorial flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#23423A] text-xs font-bold text-[#FAF6EE] dark:bg-[#D4A253] dark:text-[#0F1724]">
                        {idx + 1}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-xs font-bold text-[#1B365D] dark:text-[#FAF6EE]">
                            {s.phase}
                          </p>
                          <span className="text-[11px] font-semibold text-[#C46D45] dark:text-[#E5B869]">
                            · {s.time}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#1B365D]/80 dark:text-[#F4EFE6]/80">
                          {s.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL 2: PUBLICATION DETAIL
      ==================================================================== */}
      {activePubModal && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#0F1724]/70 p-4 backdrop-blur-sm"
          onClick={() => setActivePubModal(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border-2 border-[#D4A253] bg-[#FFFDF8] p-6 shadow-2xl dark:bg-[#151F30]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <span className="rounded-full bg-[#1B365D] px-3 py-1 text-xs font-bold text-[#FAF6EE] dark:bg-[#D4A253] dark:text-[#0F1724]">
                {activePubModal.venue}
              </span>
              <button
                type="button"
                onClick={() => setActivePubModal(null)}
                className="rounded-full p-1.5 text-[#1B365D] hover:bg-[#FAF6EE] dark:text-[#FAF6EE]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <h3 className="font-editorial mt-3 text-xl font-bold leading-snug text-[#1B365D] dark:text-[#FAF6EE]">
              {activePubModal.title}
            </h3>

            {activePubModal.doi && (
              <p className="mt-1 font-mono text-xs text-[#C46D45] dark:text-[#E5B869]">
                DOI: {activePubModal.doi}
              </p>
            )}

            <p className="mt-3 text-sm leading-relaxed text-[#1B365D]/85 dark:text-[#F4EFE6]/85">
              {activePubModal.summary}
            </p>

            <ul className="mt-4 space-y-2 rounded-xl bg-[#FAF6EE] p-4 text-sm text-[#1B365D]/90 dark:bg-[#1B283D] dark:text-[#F4EFE6]/90">
              {activePubModal.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#23423A] dark:text-[#7FC4B0]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 rounded-xl border border-[#D4A253]/40 bg-[#FAF6EE]/60 p-3.5 text-xs dark:bg-[#1B283D]/60">
              <p className="font-bold uppercase tracking-wider text-[#C46D45] dark:text-[#E5B869]">
                APA Citation
              </p>
              <p className="mt-1 leading-relaxed text-[#1B365D]/80 dark:text-[#F4EFE6]/80">
                {activePubModal.citation}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={activePubModal.primaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1B365D] px-5 py-2.5 text-xs font-semibold text-[#FAF6EE] dark:bg-[#D4A253] dark:text-[#0F1724]"
              >
                <Globe className="h-3.5 w-3.5" />
                {activePubModal.primaryLabel}
              </a>
              {activePubModal.secondaryUrl && activePubModal.secondaryLabel && (
                <a
                  href={activePubModal.secondaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A253] px-4 py-2.5 text-xs font-semibold text-[#1B365D] dark:text-[#FAF6EE]"
                >
                  {activePubModal.secondaryLabel}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    `modal-cite-${activePubModal.id}`,
                    activePubModal.citation
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A253]/60 px-4 py-2.5 text-xs font-semibold text-[#1B365D] dark:text-[#FAF6EE]"
              >
                {copiedField === `modal-cite-${activePubModal.id}` ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#23423A] dark:text-[#7FC4B0]" />
                    Citation Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Citation
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL 3: FRAMED CERTIFICATE VIEWER
      ==================================================================== */}
      {activeCertModal && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#0F1724]/70 p-4 backdrop-blur-sm"
          onClick={() => setActiveCertModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border-4 border-[#1B365D] bg-[#FFFDF8] p-3 shadow-2xl dark:border-[#D4A253] dark:bg-[#151F30]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative rounded-2xl border border-[#D4A253] p-6 text-center">
              <button
                type="button"
                onClick={() => setActiveCertModal(null)}
                className="absolute right-3 top-3 rounded-full p-1.5 text-[#1B365D] hover:bg-[#FAF6EE] dark:text-[#FAF6EE]"
              >
                <X className="h-5 w-5" />
              </button>

              <Award className="mx-auto h-11 w-11 text-[#D4A253]" />
              <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#C46D45]">
                {activeCertModal.credentialType}
              </p>
              <h3 className="font-editorial mt-2 text-2xl font-bold text-[#1B365D] dark:text-[#FAF6EE]">
                {activeCertModal.title}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[#23423A] dark:text-[#7FC4B0]">
                {activeCertModal.issuer}
              </p>
              <p className="mt-1 text-xs text-[#1B365D]/65 dark:text-[#F4EFE6]/65">
                Completed: {activeCertModal.date}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#1B365D]/85 dark:text-[#F4EFE6]/85">
                {activeCertModal.description}
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {activeCertModal.skillsCovered.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-[#D4A253]/40 bg-[#FAF6EE] px-3 py-1 text-xs font-semibold text-[#1B365D] dark:bg-[#1B283D] dark:text-[#FAF6EE]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL 4: PRINTABLE ATS-STYLE CV MODAL (TEXT-ONLY / NO PHOTO)
      ==================================================================== */}
      {cvModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1724]/75 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setCvModalOpen(false)}
        >
          <div
            className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white text-gray-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Toolbar (Hidden when printing) */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-[#FAF6EE] px-5 py-3">
              <span className="font-editorial text-base font-bold text-[#1B365D]">
                Curriculum Vitae — {PROFILE.name}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1B365D] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#23423A]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={() => setCvModalOpen(false)}
                  className="rounded-full p-1.5 text-gray-600 hover:bg-gray-200"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Printable CV Body */}
            <div
              id="printable-cv"
              className="space-y-5 overflow-y-auto bg-white p-6 text-[13px] leading-relaxed text-gray-900 sm:p-10"
            >
              <div className="border-b-2 border-[#1B365D] pb-4">
                <h1 className="font-editorial text-2xl font-bold text-[#1B365D]">
                  {PROFILE.name}
                </h1>
                <p className="mt-0.5 text-sm font-semibold text-gray-700">
                  Assistant Teacher | Mathematics · ICT · Science · English
                </p>
                <p className="mt-1.5 text-xs text-gray-600">
                  {PROFILE.location} | {PROFILE.phone} | {PROFILE.email} |{" "}
                  {PROFILE.githubLabel}
                </p>
              </div>

              <div>
                <h2 className="border-b border-gray-300 pb-1 text-xs font-bold uppercase tracking-wider text-[#1B365D]">
                  Professional Summary
                </h2>
                <p className="mt-2 text-gray-800">{PROFILE.summary}</p>
              </div>

              <div>
                <h2 className="border-b border-gray-300 pb-1 text-xs font-bold uppercase tracking-wider text-[#1B365D]">
                  Teaching Experience
                </h2>
                <div className="mt-2">
                  <div className="flex flex-wrap justify-between font-semibold">
                    <span>
                      Assistant Teacher, Daffodil University School and College
                      (DUSC)
                    </span>
                    <span className="text-gray-600">
                      September 2026 – Present
                    </span>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5 text-gray-800">
                    {DUSC_RESPONSIBILITIES.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="border-b border-gray-300 pb-1 text-xs font-bold uppercase tracking-wider text-[#1B365D]">
                  Education
                </h2>
                <ul className="mt-2 space-y-1.5 text-gray-800">
                  <li>
                    <strong>Bachelor of Education (B.Ed.)</strong>, Ongoing —
                    Bangladesh Open University (BOU), Teachers’ Training College
                    (TTC)
                  </li>
                  <li>
                    <strong>BSc in Computer Science and Engineering</strong>,
                    2026 — International University of Business Agriculture and
                    Technology (IUBAT) | CGPA: 3.5/4.00
                  </li>
                  <li>
                    <strong>Higher Secondary Certificate (Science)</strong>,
                    2020 — Milestone College | GPA: 5.00/5.00
                  </li>
                  <li>
                    <strong>Secondary School Certificate (Science)</strong>,
                    2018 — Bepza Public School and College | GPA: 5.00/5.00
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="border-b border-gray-300 pb-1 text-xs font-bold uppercase tracking-wider text-[#1B365D]">
                  Core Teaching Competencies
                </h2>
                <ul className="mt-2 space-y-1 text-gray-800">
                  {COMPETENCIES.map((c) => (
                    <li key={c.category}>
                      <strong>{c.category}:</strong> {c.items.join(", ")}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="border-b border-gray-300 pb-1 text-xs font-bold uppercase tracking-wider text-[#1B365D]">
                  Skills &amp; Languages
                </h2>
                <ul className="mt-2 space-y-1 text-gray-800">
                  {SKILLS_GROUPS.map((g) => (
                    <li key={g.label}>
                      <strong>{g.label}:</strong> {g.items.join(", ")}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="border-b border-gray-300 pb-1 text-xs font-bold uppercase tracking-wider text-[#1B365D]">
                  Other Experience
                </h2>
                <div className="mt-2">
                  <div className="flex flex-wrap justify-between font-semibold">
                    <span>
                      Network Engineering Intern, United Commercial Bank PLC,
                      Gulshan, Dhaka
                    </span>
                    <span className="text-gray-600">
                      November 2025 – February 2026
                    </span>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5 text-gray-800">
                    <li>
                      Managed the internal ticketing system and supported
                      operational issue handling.
                    </li>
                    <li>
                      Worked on network management and troubleshooting.
                    </li>
                    <li>
                      Gained practical exposure to internet infrastructure and
                      basic network security.
                    </li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="border-b border-gray-300 pb-1 text-xs font-bold uppercase tracking-wider text-[#1B365D]">
                  Publications
                </h2>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-gray-800">
                  <li>
                    <strong>
                      Robotics, Artificial Intelligence, and Computer Vision in
                      Dental Implant Surgery.
                    </strong>{" "}
                    Springer.{" "}
                    <span className="text-gray-600">
                      https://link.springer.com/article/10.1007/s11701-025-02984-0
                    </span>
                  </li>
                  <li>
                    <strong>
                      Underwater Image Reconstruction Using a Swin
                      Transformer-Based Generator and PatchGAN Discriminator.
                    </strong>{" "}
                    IEEE Xplore (28th ICCIT 2025). DOI:
                    10.1109/ICCIT68739.2025.11491261.{" "}
                    <span className="text-gray-600">
                      https://ieeexplore.ieee.org/document/11491261
                    </span>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="border-b border-gray-300 pb-1 text-xs font-bold uppercase tracking-wider text-[#1B365D]">
                  Training &amp; Certifications
                </h2>
                <ul className="mt-2 list-disc space-y-0.5 pl-5 text-gray-800">
                  {CERTIFICATES.map((cert) => (
                    <li key={cert.id}>
                      {cert.title}, {cert.issuer} ({cert.date})
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="border-b border-gray-300 pb-1 text-xs font-bold uppercase tracking-wider text-[#1B365D]">
                  Activities
                </h2>
                <ul className="mt-2 list-disc space-y-0.5 pl-5 text-gray-800">
                  <li>
                    Participated in university technology clubs and group
                    projects in networking, software development, and IT
                    operations.
                  </li>
                  <li>Volunteered in academic and IT-related programs.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}