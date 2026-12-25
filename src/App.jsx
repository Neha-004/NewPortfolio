
import './App.css'

function App() {
  return (
    <div>
      {/* Navigation Bar */}
      <nav className="navbar">
        <h2>Neha<span>.</span></h2>

        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

   
{/* Home Section */}
<section id="home" className="hero">

  <div className="hero-content">
    <p>HELLO, I'M</p>
    <h1>Neha Tomar</h1>
    <h2>Java Full Stack Developer</h2>

    <p>
      I am a passionate developer interested in building
      user-friendly web applications and learning new technologies.
    </p>

    <div className="hero-buttons">
      <a href="#contact" className="btn">Contact Me</a>
      <a href="#projects" className="btn">View My Projects</a>
      <a
        href="/resume/Neha_Tomar_Resume.pdf"
        className="btn"
        download
      >
        Download Resume
      </a>
    </div>

    <div className="social-links">
      <a href="https://github.com/Neha-004" target="_blank" rel="noopener noreferrer">GitHub</a>
      <a href="https://www.linkedin.com/in/neha-tomar-580146224/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <a href="https://leetcode.com/u/neha_tomar789/" target="_blank" rel="noopener noreferrer">LeetCode</a>
    </div>
  </div>

  {/* Profile Photo */}
  <div className="hero-image">
    <img src="src/public/image.png" alt="Neha Tomar" />
  </div>

</section>

      {/* About Section */}
      <section id="about" className="about">
        <h2>About Me</h2>

        <p>
          I am a B.Sc. Data Science graduate from Symbiosis Skills and
          Professional University, Pune. I am interested in Java Full Stack
          Development and enjoy learning programming concepts, developing
          projects, and solving coding problems.
        </p>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <h2>My Skills</h2>

        <p className="section-description">
          Technologies I have learned and am currently exploring.
        </p>

        <div className="skills-container">
          <div className="skill-card">
            <h3>Frontend</h3>
            <p>HTML</p>
            <p>CSS</p>
            <p>React</p>
            <p>JavaScript - Upcoming</p>
          </div>

          <div className="skill-card">
            <h3>Backend</h3>
            <p>Core Java</p>
            <p>Servlets</p>
            <p>JSP</p>
            <p>Spring</p>
            <p>Hibernate</p>
          </div>

          <div className="skill-card">
            <h3>Database</h3>
            <p>SQL</p>
            <p>MySQL</p>
            <p>MongoDB</p>
          </div>
        </div>
      </section>

      
{/* Projects Section */}
<section id="projects" className="projects">
  <h2>My Projects</h2>

  <p className="section-description">
    Some of the projects I have developed while learning and exploring
    software development.
  </p>

  <div className="projects-container">

    {/* Health Prediction App */}
    <div className="project-card">
      <div className="project-icon">🏥</div>

      <h3>Health Prediction App</h3>

      <p>
        A health prediction application that helps users explore
        health-related predictions using machine learning and AI integration.
      </p>

      <div className="project-tech">
        <span>React</span>
        <span>Python</span>
        <span>Flask</span>
        <span>SQLite</span>
      </div>

      <a
        href="https://github.com/Neha-004/health-prediction-app"
        target="_blank"
        rel="noopener noreferrer"
        className="project-btn"
      >
        View on GitHub →
      </a>
    </div>

    {/* CodeSync AI */}
    <div className="project-card">
      <div className="project-icon">💻</div>

      <h3>CodeSync AI</h3>

      <p>
        A collaborative coding platform featuring real-time communication,
        coding rooms, chat and code-sharing functionality.
      </p>

      <div className="project-tech">
        <span>React</span>
        <span>Node.js</span>
        <span>Express</span>
        <span>MongoDB</span>
      </div>

      <a
        href="https://github.com/Neha-004/codesync-ai"
        target="_blank"
        rel="noopener noreferrer"
        className="project-btn"
      >
        View on GitHub →
      </a>
    </div>

    {/* LifeVault */}
    <div className="project-card">
      <div className="project-icon">🔐</div>

      <h3>LifeVault</h3>

      <p>
        A personal digital locker application built using Core Java
        and object-oriented programming concepts.
      </p>

      <div className="project-tech">
        <span>Core Java</span>
        <span>OOP</span>
        <span>Collections</span>
      </div>

      <span className="project-status">GitHub link coming soon</span>
    </div>

  </div>
</section>

      {/* Education Section */}
      <section id="education" className="education">
        <h2>Education</h2>

        <div className="education-card">
          <h3>B.Sc. Data Science</h3>

          <p>
            Symbiosis Skills and Professional University, Pune
          </p>

          <p>Graduation Year: 2025</p>
          <p>CGPA: 8.0</p>
        </div>
      </section>

      
{/* Experience Section */}
<section id="experience" className="experience">
  <h2>Work Experience</h2>

  <p className="section-description">
    My internship experience and professional learning journey.
  </p>

  <div className="experience-container">

    {/* ACPL */}
    <div className="experience-card">
      <div className="experience-icon">💻</div>
      <h3>Full Stack Developer Intern</h3>
      <h4>ACPL</h4>
      <p className="experience-type">Internship</p>

      <p>
        Worked on full-stack development tasks and application
        development, gaining practical exposure to software development.
      </p>
    </div>

    {/* Marva AI */}
    <div className="experience-card">
      <div className="experience-icon">🤖</div>
      <h3>AI/ML Developer Intern</h3>
      <h4>Marva AI</h4>
      <p className="experience-type">Internship</p>

      <p>
        Worked on AI/ML-related tasks involving image generation
        and automation models.
      </p>
    </div>

    {/* A3M NextGen */}
    <div className="experience-card">
      <div className="experience-icon">⚙️</div>
      <h3>Developer Intern</h3>
      <h4>A3M NextGen</h4>
      <p className="experience-type">Internship</p>

      <p>
        Gained practical experience with CDR analysis, REST APIs
        and payment integration.
      </p>
    </div>

  </div>
</section>


      {/* Contact Section */}
      <section id="contact" className="contact">
        <h2>Contact Me</h2>

        <p>Feel free to connect with me.</p>

        <div className="contact-links">
          <a href="mailto:nehatomar8055@gmail.com">
            Email: nehatomar8055@gmail.com
          </a>

          <a href="tel:+918855012681">
            Phone: +91 8855012681
          </a>

          <a
            href="https://github.com/Neha-004"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/neha-tomar-580146224/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://leetcode.com/u/neha_tomar789/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LeetCode
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Neha Tomar. All Rights Reserved.</p>
      </footer>

      {/* Back to Top */}
      <a href="#home" className="back-to-top">
        Back to Top ↑
      </a>
    </div>
  )
}

export default App
