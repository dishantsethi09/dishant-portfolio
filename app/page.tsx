const skills = [
  "Next.js",
  "React.js",
  "TypeScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Python",
  "REST APIs",
  "RBAC Auth",
  "Tailwind CSS",
  "Vercel",
  "GitHub",
];

const projectPoints = [
  "Built separate Student and Organizer portals for college events.",
  "Implemented RBAC authentication using Clerk.",
  "Designed scalable MongoDB Atlas schemas.",
  "Integrated Cloudinary for media hosting.",
  "Deployed with CI/CD on Vercel.",
  "Added real-time capacity tracking and automated organizer verification.",
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <nav className="navbar">
          <a href="#home" className="brand">
            <span className="brand-badge">DS / LAB</span>
            <span>
              <strong>Dishant Sethi</strong>
              <small>full-stack • AI & data science</small>
            </span>
          </a>

          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#skills">Skills</a>
            <a href="#work">Work</a>
            <a href="#contact" className="nav-yellow">
              Get in touch
            </a>
          </div>
        </nav>
      </header>

      <section id="home" className="hero page-section">
        <div className="hero-left card big-card">
          <div className="tags">
            <span className="tag purple">Full-Stack Developer</span>
            <span className="tag yellow">Mumbai, India</span>
            <span className="tag green">AI & Data Science</span>
          </div>

          <h1>I build clean web apps that feel fast, useful, and ready to ship.</h1>

          <p>
            I’m a Computer Science undergraduate specializing in Artificial Intelligence & Data
            Science, focused on building full-stack applications, backend systems, and data-driven
            products with real-world impact.
          </p>

          <p>
            I work mainly with Next.js, React, TypeScript, Node.js, Express.js, MongoDB, Python,
            REST APIs, authentication systems, and modern web tools.
          </p>

          <div className="hero-buttons">
            <a href="#work" className="button yellow-button">
              View My Work
            </a>
            <a href="#contact" className="button white-button">
              Contact Me
            </a>
          </div>

          <div className="stats">
            <div>
              <strong>9.0</strong>
              <span>CGPA</span>
            </div>
            <div>
              <strong>FestX</strong>
              <span>Featured Project</span>
            </div>
            <div>
              <strong>Intern</strong>
              <span>Open to Roles</span>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="profile-card card">
            <div className="avatar">DS</div>
            <h2>Dishant Sethi</h2>
            <p>Software Engineer Intern Candidate</p>
          </div>

          <div className="proof-card card">
            <h3>What I can build</h3>
            <div className="proof-item">
              <span>🚀</span>
              <p>Full-stack platforms with real users and deployment-ready structure.</p>
            </div>
            <div className="proof-item">
              <span>⚙️</span>
              <p>APIs, authentication, database schemas, and backend workflows.</p>
            </div>
            <div className="proof-item">
              <span>🤝</span>
              <p>Clean documentation, collaboration, and maintainable project structure.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="page-section">
        <div className="section-heading">
          <span>Skills</span>
          <h2>Tools I use to build products.</h2>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card card" key={skill}>
              <div className="skill-icon">✦</div>
              <h3>{skill}</h3>
            </div>
          ))}
        </div>
      </section>

      <section id="work" className="page-section">
        <div className="section-heading">
          <span>Featured Work</span>
          <h2>FestX — College Event Management System.</h2>
        </div>

        <div className="work-grid">
          <div className="project-main card purple-card">
            <span>Full-Stack Developer</span>
            <h3>A dual-portal platform for students and organizers.</h3>
            <p>
              Built using Next.js, React.js, Tailwind CSS, TypeScript, Node.js, Express.js,
              MongoDB Atlas, Clerk, Cloudinary, and Vercel.
            </p>

            <div className="tech-list">
              <span>Next.js</span>
              <span>React</span>
              <span>TypeScript</span>
              <span>Node.js</span>
              <span>MongoDB</span>
              <span>Vercel</span>
            </div>
          </div>

          <div className="project-points card">
            {projectPoints.map((point, index) => (
              <div className="point" key={point}>
                <span>{index + 1}</span>
                <p>{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="page-section">
        <div className="section-heading">
          <span>About</span>
          <h2>Education, leadership, and focus.</h2>
        </div>

        <div className="about-grid">
          <div className="info-card card">
            <div>🎓</div>
            <h3>Education</h3>
            <p>
              B.E. in Computer Science — Artificial Intelligence & Data Science at Rajiv Gandhi
              Institute of Technology, Mumbai. 2nd Year, CGPA 9.0.
            </p>
          </div>

          <div className="info-card card">
            <div>🏆</div>
            <h3>Currently Exploring</h3>
            <p>
              Data structures, backend systems, databases, machine learning fundamentals, system
              design, and AI-powered applications.
            </p>
          </div>

          <div className="info-card card">
            <div>🌊</div>
            <h3>Volunteering</h3>
            <p>
              Volunteer at Jallosh Beach Clean-up Drives, supporting logistics, participant
              onboarding, collaboration, and sustainability efforts.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="page-section contact-section">
        <div className="contact-card card">
          <span>Contact</span>
          <h2>Open to internships, collaborations, and impactful product work.</h2>

          <div className="contact-buttons">
            <a href="mailto:dishantsethi21@gmail.com">Email ↗</a>
            <a href="https://github.com/dishantsethi09" target="_blank">
              GitHub ↗
            </a>
            <a href="https://www.linkedin.com/in/dishant-sethi-764548287" target="_blank">
              LinkedIn ↗
            </a>
          </div>
        </div>

        <footer>© 2026 Dishant Sethi — Built with Next.js</footer>
      </section>
    </main>
  );
}