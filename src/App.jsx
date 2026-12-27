import { forwardRef, useEffect, useMemo, useRef, useState } from 'react';
import { Typewriter } from 'react-simple-typewriter';
import { ArrowUp, ChevronDown, FileText } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import Aurora from '@/components/Aurora';
import LiquidNav from '@/components/LiquidNav';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import kickstarter from './assets/kickstarter.png';
import primco from './assets/primco.jpg';
import profile from './assets/profile.jpg';

const WORDS = [
  "Welcome to my portfolio!",
  "My name is Danish",
  "I am a Data/Business Analyst.",
  "I am a problem-solver.",
  "I am a Data Engineer.",
  "I am a designer",
  "I am a techie :).",
];

const SKILL_GROUPS = [
  {
    name: 'Business systems',
    skills: ['Requirements gathering', 'Documentation', 'ServiceNow', 'Application testing', 'Rollout'],
  },
  {
    name: 'Data and reporting',
    skills: ['Data modeling', 'ETL', 'Power BI', 'DAX', 'Power Query', 'Tableau', 'Excel', 'PyTorch'],
  },
  {
    name: 'Databases and cloud',
    skills: ['Oracle SQL', 'MS SQL', 'MySQL', 'Google BigQuery', 'Spark SQL', 'Databricks', 'Azure', 'GCP'],
  },
  {
    name: 'Programming',
    skills: ['Python', 'R', 'Java', 'JavaScript', 'TypeScript', 'C', 'C++', 'HTML', 'CSS', 'React.js', 'Bash', 'PowerShell'],
  },
];
const SKILL_COUNT = SKILL_GROUPS.reduce((total, group) => total + group.skills.length, 0);

const PROJECTS = [
  {
    title: 'Business Systems and Reporting at CNRL',
    date: '2026 – Present',
    image: 'https://upload.wikimedia.org/wikipedia/en/a/a0/Canadian_Natural_Logo.svg',
    logo: true,
    points: [
      <>Delivered a vendor tracking project using Azure Synapse, Oracle SQL and Power BI that <b>identified 800+ inactive vendors</b>, with scope and schedule tracked in ServiceNow tickets.</>,
      <>Built and rolled out <b>20+ ServiceNow catalog items</b>, from planning and testing through support.</>,
      <>Automated <b>15+ reports used by 20+ analysts</b>, building the data models in Oracle SQL and DAX.</>,
      <>Built Power BI dashboards turning operational data into <b>5+ KPIs for 10+ business functions</b>, including oil sands.</>,
      <>Gathered and documented business requirements with stakeholders and analysts, and improved automated workflows with third-party ServiceNow vendors and the Systems Development team.</>,
    ],
  },
  {
    title: 'Open Source Kickstarter Cloud RDBMS',
    date: '2025',
    image: kickstarter,
    logo: true,
    points: [
      <>Diagnosed insights from MySQL queries using Power BI, and Tableau, <b>expediting decision-making by 20% and vastly improving managerial awareness.</b></>,
      <>Analyzed open-source Kickstarter cloud databases with MySQL in Azure Data Studio, extracting and processing critical insights from 25+ large datasets.</>,
      <>Contribution to open source project assisted in identifying and resolving critical security vulnerability, <b>improving software's reliability and directly benefiting 150+ users worldwide.</b></>,
    ],
  },
  {
    title: 'Primco Product Data Pipeline',
    date: '2024',
    image: primco,
    logo: true,
    points: [
      <>Utilised Primco’s consumer database to formulate custom reports displaying customer purchases, order id’s, and date of processed orders.</>,
      <>Developed a custom SQL query to compile numerous data tables and records based on a database consisting of more than <b>350+ Primco customers and relevant orders.</b></>,
      <>Produced reports based on codified fields and conditions found in <b>20+ data tables,</b> eg. product dates, customer credentials, etc.</>,
    ],
  },
  {
    title: 'Self-Checkout Control Software',
    date: '2024',
    image: 'https://images.unsplash.com/photo-1668396292026-4ff360c16355?auto=format&fit=crop&w=800&q=80',
    logo: false,
    points: [
      <>Developed and integrated a Java Swing GUI system supporting user inputs for weighing products, processing multiple payment methods, and <b>simulating barcode and PLU code scanning, improving transaction efficiency by 30%.</b></>,
      <>Engineered a robust software architecture using the façade design pattern and implemented Java Swing, <b>resulting in a 25% enhancement in user interface responsiveness and overall system performance.</b></>,
      <>Encompassed every aspect of engineering industry-grade software, from interpreting given requirements, to UML modelling, to building using Java/Java Swing, and <b>automated testing using JUnit, which tested 40+ usecases and key components of project.</b></>,
    ],
  },
  {
    title: 'Machine Learning Web Translator',
    date: '2024',
    image: 'https://www.mathworks.com/discovery/deep-learning/_jcr_content/thumbnail.adapt.1200.medium.svg/1536792399759.svg',
    logo: false,
    points: [
      <>Implemented Google’s <b>PyTorch T5-Base</b> language model into <b>PyCharm using FastAPI</b>, creating a web server which <b>translates given inputs</b> into multiple chosen languages, and stores results in <b>SQLite table.</b></>,
      <>Tokenizes given language and text into chosen integers for conversion in T5-Base’s neural network, <b>which has roughly 220 million parameters and was pre-trained on 700+ GB of text.</b></>,
      <>Scaled project to have ability to translate <b>25+ languages</b> and optimized to maintain time complexity.</>,
    ],
  },
  {
    title: 'Home Theatre PC Interface',
    date: '2025',
    image: 'https://res.cloudinary.com/control4/image/upload/WWW_Solutions_Home_Theater_2c.jpg',
    logo: false,
    points: [
      <>Engineered a Home Theatre web application integrating React.js, Material UI, and Tailwind CSS, resulting in an <b>improved user interface consistency across 100+ components.</b></>,
      <>Presented software design process and final implementation to industry veterans and received <b>academic recognition.</b></>,
      <>Designed and developed several lo-fi and high-fidelity prototypes by applying <b>task-centred system design principles,</b> leading to a <b>15% improvement in usability testing outcomes</b>.</>,
    ],
  },
];

const LINKS = [
  { label: 'LinkedIn', icon: FaLinkedin, href: 'https://www.linkedin.com/in/danish-sharma-05575225a/' },
  { label: 'GitHub', icon: FaGithub, href: 'https://github.com/DanishSh1' },
  { label: 'Resume', icon: FileText, href: 'https://drive.google.com/file/d/1yPKl0uX16FUBB97pYUr4uz6Tk4gSgdOT/view?usp=sharing' },
];

function Links({ className = '' }) {
  return (
    <div className={`flex flex-wrap justify-center gap-3 ${className}`}>
      {LINKS.map(({ label, icon: Icon, href }) => (
        <Button key={label} asChild variant="outline" size="lg" className="h-10 px-4">
          <a href={href} target="_blank" rel="noreferrer">
            <Icon aria-hidden="true" />
            {label}
          </a>
        </Button>
      ))}
    </div>
  );
}

const Section = forwardRef(function Section({ id, title, children }, ref) {
  return (
    <section ref={ref} aria-labelledby={id} className="mx-auto max-w-5xl scroll-mt-24 px-6 py-16">
      {title && <h2 id={id} className="mb-8 text-center text-3xl font-semibold tracking-tight">{title}</h2>}
      {children}
    </section>
  );
});

function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;
  return (
    <Button
      variant="secondary"
      size="icon-lg"
      aria-label="Scroll to top"
      className="fixed right-4 bottom-4 z-20 rounded-full"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <ArrowUp aria-hidden="true" />
    </Button>
  );
}

function App() {
  const background = useRef(null);
  const skills = useRef(null);
  const projects = useRef(null);
  const [skillsOpen, setSkillsOpen] = useState(false);

  const nav = useMemo(
    () => [
      { label: 'Background', ref: background },
      { label: 'Skills', ref: skills },
      { label: 'Projects', ref: projects },
    ],
    [],
  );

  const goTo = ({ label, ref }) => {
    if (label === 'Skills') setSkillsOpen(true);
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <LiquidNav items={nav} onSelect={goTo} />

      <main>
        <div className="relative isolate overflow-hidden">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <Aurora colorStops={['#7c5cff', '#2dd4bf', '#7c5cff']} brightness={0.7} speed={0.6} />
          </div>
          <div className="mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center">
            {/* Clear glass ring: it takes its colour from whatever the aurora shines behind it. */}
            <div className="liquid-glass rounded-full p-[9px]">
              <img
                src={profile}
                alt="Danish Profile"
                width="192"
                height="192"
                className="size-48 rounded-full object-cover ring-1 ring-white/25"
              />
            </div>
            <h1 className="mt-8 text-4xl font-bold tracking-tight sm:text-6xl">Danish Sharma</h1>
            <p className="mt-4 min-h-16 font-mono text-lg text-muted-foreground sm:text-xl">
              <Typewriter words={WORDS} typeSpeed={40} deleteSpeed={50} loop={0} />
            </p>
            <Links className="mt-6" />
          </div>
        </div>

        <Section ref={background} id="background-title" title="Background">
          <Card>
            <CardContent className="space-y-6">
              <p className="text-center leading-7 text-muted-foreground [&_b]:font-medium [&_b]:text-foreground">
                I'm a <b>Student, Business Analyst at Canadian Natural Resources Ltd (CNRL)</b>, and I finished my{' '}
                <b>Computer Science degree at the University of Calgary</b> (November 2026). At CNRL, I gather and
                document <b>business requirements and roll out ServiceNow catalog items with Information Systems
                teams and third-party vendors</b>. I also build{' '}
                <b>Power BI reports for business functions, including oil sands</b>. Earlier, I built{' '}
                <b>ETL pipelines</b> at the <b>AI Research School</b> and led data science workshops at the
                University of Calgary. As a <b>data science intern at Primco</b>, I built{' '}
                <b>Power BI and Tableau dashboards that led to 5+ functional changes by senior IT and sales
                teams</b>, and managed database records for 100+ client engagements. I was also commended for my
                attention to detail and for how I communicated with non-technical stakeholders.
              </p>
              <p className="text-center leading-7 text-muted-foreground [&_b]:font-medium [&_b]:text-foreground">
                <b>I'm open to opportunities in business systems analysis, business analytics, data analytics and data
                science.</b> You can reach me through the links at the top of this page.
              </p>
            </CardContent>
          </Card>
        </Section>

        <Section ref={skills} id="skills-title">
          <Card className="py-0">
            <Collapsible open={skillsOpen} onOpenChange={setSkillsOpen}>
              <h2 id="skills-title" className="text-3xl font-semibold tracking-tight">
                <CollapsibleTrigger className="group relative flex w-full cursor-pointer items-center justify-center rounded-xl px-12 py-5 outline-none focus-visible:ring-3 focus-visible:ring-ring/60">
                  Skills ({SKILL_COUNT})
                  <ChevronDown aria-hidden="true" className="absolute right-4 size-6 transition-transform group-data-[state=open]:rotate-180" />
                </CollapsibleTrigger>
              </h2>
              <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down">
                <div className="space-y-10 px-4 pt-2 pb-8">
                  {SKILL_GROUPS.map((group) => (
                    <div key={group.name}>
                      <h3 className="mb-3 text-center text-sm text-muted-foreground">{group.name}</h3>
                      <ul className="mx-auto flex max-w-xl flex-wrap justify-center gap-2">
                        {group.skills.map((skill) => (
                          <li key={skill}>
                            <Badge variant="secondary" className="h-8 px-3 text-sm">{skill}</Badge>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </CollapsibleContent>
            </Collapsible>
          </Card>
        </Section>

        <Section ref={projects} id="projects-title" title="Projects">
          <div className="space-y-6">
            {PROJECTS.map((project) => (
              <Card key={project.title} className="md:flex-row md:items-start md:gap-0">
                <div className="px-4 md:w-64 md:shrink-0">
                  <img
                    src={project.image}
                    alt=""
                    loading="lazy"
                    className={`aspect-video w-full rounded-lg md:aspect-square ${project.logo ? 'bg-white object-contain p-4' : 'object-cover'}`}
                  />
                </div>
                <div className="flex-1 space-y-3">
                  <CardHeader>
                    <CardTitle className="text-xl"><h3>{project.title}</h3></CardTitle>
                    <CardDescription>{project.date}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc space-y-2 pl-5 leading-6 text-muted-foreground marker:text-primary [&_b]:font-medium [&_b]:text-foreground">
                      {project.points.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </Section>
      </main>

      <ScrollToTop />
    </>
  );
}

export default App;
