import {
    Award,
    BookOpen,
    Cpu,
    Github,
    Layers,
    Linkedin,
    Mail,
    Rocket,
    Send,
    Users
} from 'lucide-react';

// --- Custom Components & Data ---

// New Modular Blueprint Color Palette
const PRIMARY_ACCENT = 'rose-500'; // Bright Coral for accents
const TEXT_COLOR = 'gray-100'; // Crisp white for main text
const BG_COLOR = 'gray-900'; // Deep background
const CARD_BG = 'gray-800'; // Card background

const AwezData = {
  name: "Awez Ahmed Khan",
  title: "Cloud Engineer | DevOps Specialist",
  certs: ["OCI Foundations Associate Certified", "ODP Foundations Associate Certified"],
  experience: {
    company: "JKMK Solutions Inc, Hyderabad, India",
    role: "Cloud Engineer",
    duration: "May 2024 – October 2025",
    bullets: [
      "Engineered multi-cloud infrastructure (AWS, Azure) using Terraform to ensure secure and consistent deployment across Development, QA, and Production environments.",
      "Automated configuration management using Ansible and Puppet to standardize server setups and streamline application deployment efficiently.",
      "Maintained and secured container orchestration platforms by managing Kubernetes environments, network policies, and ingress resources for development teams.",
      "Enhanced system observability through the implementation of monitoring stacks like Prometheus and Grafana, setting up alerts and custom metrics for proactive issue resolution.",
      "Ensured business continuity and stability by automating EC2 backups (AWS Backup) and streamlining server management via AWS SSM Agent.",
      "Established robust network connectivity by configuring VPN peering and Site-to-Site VPNs, enabling secure traffic flow and multi-cloud integration.",
      "Provided timely operational support by resolving incident tickets and managing change requests within the ServiceNow platform.",
    ],
  },
  skills: {
    CloudPlatforms: ["AWS", "OCI", "Azure"],
    InfraAutomation: ["Terraform", "Ansible", "Puppet", "Docker", "Kubernetes", "Python", "Bash", "CloudFormation"],
    CICD: ["Jenkins", "GitLab CI", "GitHub Actions", "Argo CD"],
    Monitoring: ["Prometheus", "Grafana", "Splunk", "CloudWatch", "Datadog"],
    WebStack: ["MERN (Reacts, MongoDB)", "Tomcat", "Apache", "Nginx"],
  },
  softSkills: [
    "Agile & Scrum Methodologies", 
    "ServiceNow Ticketing Management", 
    "Knowledge Base Documentation (Confluence, SharePoint)", 
    "Cross-Functional Collaboration",
    "Incident Resolution",
  ],
  projects: [
    {
      title: "Terraform AWS Automation",
      description: "Implemented custom Terraform modules for Security Groups, VPCs, Subnets, EC2, and EBS volumes, automating the creation of production-ready cloud environments.",
      tech: "Terraform, AWS, Bash, JSON",
      link: "https://github.com/Awez123?tab=repositories", // Using GitHub URL
    },
    {
      title: "ELK Stack on Kubernetes",
      description: "Deployed Elasticsearch, Logstash, and Kibana (ELK) using Helm charts on Kubernetes, secured with SSL/Kubernetes Secrets, improving log management and system stability.",
      tech: "Kubernetes, Helm, ELK Stack, SSL",
      link: "https://github.com/Awez123?tab=repositories", // Using GitHub URL
    },
    {
      title: "Grafana and Prometheus Monitoring",
      description: "Configured centralized monitoring with Prometheus/Grafana on AWS EC2, implementing dynamic dashboards and alerting rules for timely anomaly detection across various environments.",
      tech: "Prometheus, Grafana, AWS EC2, SMTP",
      link: "https://github.com/Awez123?tab=repositories", // Using GitHub URL
    },
    {
      title: "ChatNow Website (MERN)",
      description: "A real-time communication platform built with the MERN stack (React, Node.js, Express, MongoDB) featuring secure JWT authentication and Socket.IO for instant messaging.",
      tech: "React.js, Node.js, Socket.IO, JWT, MongoDB",
      link: "https://github.com/Awez123?tab=repositories", // Using GitHub URL
    },
  ],
  creative: [
    { name: "Android Game Development", tech: "Godot Engine", icon: "🎮" },
    { name: "2D Animations", tech: "Creative Software", icon: "🎬" },
    { name: "Fitness & Well-being", tech: "Swimming, Workout", icon: "💪" },
  ],
  links: {
    email: "awezkhan786jb@gmail.com",
    linkedin: "https://www.linkedin.com/in/awez-a-khan-4758721b1",
    github: "https://github.com/Awez123?tab=repositories",
  }
};

// --- Sub Components ---

const Pill = ({ text, colorClass = 'bg-gray-700 text-gray-300' }) => (
  <span className={`inline-block ${colorClass} px-3 py-1 rounded-full text-xs font-mono transition duration-300 hover:scale-105`}>
    {text}
  </span>
);

const SectionTitle = ({ icon: Icon, title, id }) => (
  <div id={id} className="pt-16 -mt-16 mb-8">
    <h2 className="text-3xl font-bold flex items-center text-white relative group">
      <div className={`h-1 w-6 mr-3 bg-rose-500 transition-all duration-300 group-hover:w-10`}></div>
      {title}
      {Icon && <Icon className={`h-6 w-6 ml-3 text-rose-500`} />}
    </h2>
  </div>
);

const ProjectCard = ({ project }) => (
  <a 
    href={project.link}
    target="_blank"
    rel="noopener noreferrer"
    className={`block p-6 bg-gray-800 rounded-lg shadow-2xl transition duration-500 
                hover:shadow-[0_0_20px_0_rgba(244,63,94,0.4)] 
                border-t-4 border-gray-700 hover:border-rose-500 transform hover:-translate-y-1`}
    aria-label={`View project: ${project.title}`}
  >
    <div className={`flex items-center mb-3 text-rose-500`}>
      <Rocket className="h-6 w-6" />
      <h3 className="ml-3 text-xl font-bold text-white">{project.title}</h3>
    </div>
    <p className="text-gray-300 mb-4">{project.description}</p>
    <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-700">
      <Pill text={project.tech} colorClass="bg-gray-700 text-rose-400" />
    </div>
  </a>
);

// --- Fixed Side Navigation (Simulated) ---
const SideNav = ({ links, socialLinks }) => (
  // Positioning fixed to right-4. hidden lg:block ensures it's desktop-only.
  <nav className="fixed right-4 top-1/2 transform -translate-y-1/2 hidden lg:block z-50">
    {/* FIX: Increased space-y to 12 (3rem) for maximum, fixed vertical separation */}
    <div className="flex flex-col items-center space-y-12"> 
      {links.map(({ href, label }) => (
        <a 
          key={href} 
          href={href} 
          // whitespace-nowrap prevents line breaks inside the rotated link
          className="text-gray-400 hover:text-rose-500 transition duration-300 rotate-90 text-sm font-mono tracking-widest p-2 whitespace-nowrap"
          aria-label={label}
        >
          {label.toUpperCase()}
        </a>
      ))}
      <div className="w-px h-16 bg-gray-700"></div>
    </div>
  </nav>
);

const SocialLinks = ({ links }) => (
  <div className="fixed bottom-0 left-10 hidden lg:block z-50">
    <div className="flex flex-col items-center space-y-6">
      <a href={links.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-rose-500 transition duration-300" aria-label="GitHub Profile">
        <Github className="h-6 w-6" />
      </a>
      <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-rose-500 transition duration-300" aria-label="LinkedIn Profile">
        <Linkedin className="h-6 w-6" />
      </a>
      <a href={`mailto:${links.email}`} className="text-gray-400 hover:text-rose-500 transition duration-300" aria-label="Send Email">
        <Mail className="h-6 w-6" />
      </a>
      <div className="w-px h-16 bg-gray-700"></div>
    </div>
  </div>
);


// --- Main App Component ---

const App = () => {
  
  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#experience', label: 'Experience' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
  ];

  return (
    <div className="min-h-screen bg-gray-900 font-sans text-gray-100 transition-colors duration-500">
      <style>{`
        /* Custom scrollbar for aesthetic */
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-thumb { background: #F77066; border-radius: 10px; } /* Coral */
        ::-webkit-scrollbar-track { background: #1F2937; } /* Dark Gray */
      `}</style>
      
      {/* Side Navigation */}
      <SideNav links={navLinks} socialLinks={AwezData.links} />
      <SocialLinks links={AwezData.links} />

      {/* Main Content Area */}
      {/* FIX: Increased right padding to lg:pr-32 (8rem) to create stable buffer space for the side navigation */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-10 lg:pl-20 lg:pr-32">
        
        {/* 1. Hero Section (High Impact) */}
        <section id="about" className="min-h-screen flex flex-col justify-center">
          <p className="text-lg font-mono text-rose-500 mb-4 animate-fadeIn">Hi, my name is</p>
          <h1 className="text-6xl sm:text-8xl font-extrabold text-white leading-none mb-4">
            {AwezData.name}.
          </h1>
          {/* UPDATED H2 */}
          <h2 className="text-4xl sm:text-6xl font-extrabold text-gray-400 mb-6">
            I Automate and Secure the Cloud.
          </h2>
          {/* UPDATED PARAGRAPH */}
          <p className="max-w-lg text-lg text-gray-400 mb-8">
            I'm a Cloud and DevOps expert who focuses on stability and speed. I take complex multi-cloud environments (AWS, Azure) and use automation tools like **Terraform, Kubernetes, and Ansible** to build them securely and make them easy to manage. I also bring creative problem-solving from game development to my engineering work.
          </p>

          <div className="flex flex-wrap gap-3">
             {AwezData.certs.map((cert, index) => (
              <span key={index} className="flex items-center px-4 py-2 text-sm bg-rose-700/30 text-rose-200 rounded-full border border-rose-500/50 hover:bg-rose-700 transition duration-300">
                <Award className="h-4 w-4 mr-2" />
                {cert}
              </span>
            ))}
          </div>

          <a
            href={`mailto:${AwezData.links.email}`}
            className="mt-12 inline-flex items-center px-8 py-3 text-lg font-mono font-bold text-rose-500 border border-rose-500 rounded-lg 
                       transition duration-500 hover:bg-rose-500 hover:text-gray-900 transform hover:scale-105"
          >
            <Send className="h-5 w-5 mr-3" />
            Contact Me 
          </a>
        </section>

        {/* 2. Experience Section */}
        <section id="experience" className="py-20">
          <SectionTitle icon={Layers} title="Professional Experience" id="experience" />
          <div className={`p-8 bg-gray-800 rounded-xl border border-gray-700 shadow-xl`}>
            <p className="text-sm font-mono text-gray-400 mb-1">{AwezData.experience.duration}</p>
            <h3 className="text-2xl font-semibold text-white">{AwezData.experience.role}</h3>
            <p className={`text-lg italic text-rose-500 mb-6`}>{AwezData.experience.company}</p>
            <ul className="space-y-4 list-none p-0">
              {AwezData.experience.bullets.map((bullet, index) => (
                <li key={index} className="flex items-start text-gray-300">
                  <span className={`text-rose-500 mr-3 mt-1 inline-block text-lg font-bold`}>&gt;</span>
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. Skills Section (Technical & Soft) */}
        <section id="skills" className="py-20 grid md:grid-cols-2 gap-10">
          
          {/* Technical Stack */}
          <div>
            <SectionTitle icon={Cpu} title="Technical Blueprint" />
            {Object.entries(AwezData.skills).map(([category, skills], index) => (
              <div key={index} className={`mb-6 p-4 bg-gray-800 rounded-lg border-l-4 border-rose-500`}>
                <h4 className="text-lg font-semibold mb-3 text-white">
                  {category.replace(/([A-Z])/g, ' $1').trim()}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, sIndex) => (
                    <Pill key={sIndex} text={skill} colorClass="bg-gray-700 text-gray-300" />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Soft Skills */}
          <div>
            <SectionTitle icon={Users} title="Collaboration Protocol" />
            <div className={`p-4 bg-gray-800 rounded-lg border-l-4 border-rose-500`}>
              <h4 className="text-lg font-semibold mb-3 text-white">Management & Communication</h4>
              <ul className="space-y-2 list-none p-0">
                {AwezData.softSkills.map((skill, index) => (
                  <li key={index} className="flex items-start text-gray-300">
                    <span className={`text-rose-500 mr-3 mt-1 inline-block text-lg`}>+</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. Projects Section */}
        <section id="projects" className="py-20">
          <SectionTitle icon={Rocket} title="Key Projects & Deployments" />
          <div className="grid md:grid-cols-2 gap-8">
            {AwezData.projects.map((project, index) => (
              <ProjectCard key={index} project={project} />
            ))}
          </div>
        </section>

        {/* 5. Creative Corner */}
        <section id="creative" className="py-20">
          <SectionTitle icon={BookOpen} title="Creative Terminal" />
          <p className="text-gray-400 mb-6 max-w-xl">
            My background in Godot game development and 2D animation informs my ability to handle complex system interactions and precise configuration—skills directly applicable to rigorous Cloud Engineering.
          </p>
          <div className="flex flex-wrap gap-4">
            {AwezData.creative.map((item, index) => (
              <div key={index} className={`flex items-center p-4 bg-gray-800 rounded-lg shadow-md border border-gray-700 transform hover:scale-105 transition duration-300`}>
                <span className={`text-2xl mr-3 text-rose-500 transition-transform duration-300`}>{item.icon}</span>
                <div>
                  <h4 className="font-semibold text-white">{item.name}</h4>
                  <p className={`text-sm text-gray-400`}>{item.tech}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Contact/CTA Section (Mobile Friendly) */}
        <section className="text-center py-20 lg:hidden">
          <SectionTitle icon={Mail} title="Connect" />
          <div className="flex justify-center gap-8 mt-8">
            <a href={AwezData.links.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-rose-500 transition duration-300">
              <Github className="h-8 w-8" />
            </a>
            <a href={AwezData.links.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-rose-500 transition duration-300">
              <Linkedin className="h-8 w-8" />
            </a>
            <a href={`mailto:${AwezData.links.email}`} className="text-gray-400 hover:text-rose-500 transition duration-300">
              <Mail className="h-8 w-8" />
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className={`py-6 border-t border-gray-700 text-center text-gray-500 text-sm bg-gray-900/50`}>
        Awez Ahmed Khan | Built with React & The Modular Blueprint Theme
      </footer>
    </div>
  );
};

export default App;