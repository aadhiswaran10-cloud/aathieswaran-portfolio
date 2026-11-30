
import './App.css'

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <h2>AATHI<span>.</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="intro">
            WELCOME TO MY PORTFOLIO
          </p>

          <h1>
            Hi, I'm <span>Aathieswaran S</span>
          </h1>

          <h2>Aspiring Data Analyst</h2>

          <p className="description">
            Turning raw data into meaningful insights.
            Passionate about SQL, Excel and Power BI.
          </p>

          <a href="#projects" className="hero-button">
            Explore My Work →
          </a>
        </div>

        <div className="hero-visual">
          <div className="orb">DATA</div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about" id="about">
        <div className="section-heading">
          <p>GET TO KNOW ME</p>
          <h2>About <span>Me</span></h2>
        </div>

        <div className="about-content">
          <div className="about-card">
            <h3>Who Am I?</h3>

            <p>
              I am Aathieswaran S, an MCA student and
              aspiring Data Analyst. I am passionate
              about working with data, discovering
              meaningful insights and solving real-world
              problems through data analysis.
            </p>

            <p>
              My interests include SQL, Microsoft Excel,
              Power BI and Python. I continuously work
              on improving my analytical and technical skills.
            </p>
          </div>

          <div className="education-card">
            <h3>Education</h3>

            <div className="education-item">
              <span>2025 – 2027</span>
              <h4>Master of Computer Applications</h4>
              <p>CMS College of Science and Commerce</p>
              <small>Currently Pursuing</small>
            </div>

            <div className="education-item">
              <span>2022 – 2025</span>
              <h4>B.Sc. Data Analytics</h4>
              <p>Kongunadu Arts and Science College</p>
              <small>Completed</small>
            </div>
          </div>
        </div>
      </section>

{/* SKILLS SECTION */}
<section className="skills" id="skills">
  <div className="section-heading">
    <p>MY EXPERTISE</p>
    <h2>Technical <span>Skills</span></h2>
  </div>

  <div className="skills-grid">

    <div className="skill-card">
      <div className="skill-icon">SQL</div>
      <h3>SQL</h3>
      <p>Database Management</p>
    </div>

    <div className="skill-card">
      <div className="skill-icon">EX</div>
      <h3>Excel</h3>
      <p>Data Cleaning & Analysis</p>
    </div>

    <div className="skill-card">
      <div className="skill-icon">BI</div>
      <h3>Power BI</h3>
      <p>Data Visualization</p>
    </div>

    <div className="skill-card">
      <div className="skill-icon">PY</div>
      <h3>Python</h3>
      <p>Data Analysis</p>
    </div>

  </div>
</section>

<div className="project-card">
  <div className="project-number">01</div>
  <h3>Retail Sales Analysis</h3>
  <p>
    Analyzed retail sales, profit, product
    performance and regional trends using
    Excel and Power BI.
  </p>
  <div className="project-tags">
    <span>Excel</span>
    <span>Power BI</span>
    <span>PivotTables</span>
  </div>
</div>

<div className="project-card">
  <div className="project-number">02</div>
  <h3>HR Employee Analytics</h3>
  <p>
    Analyzed employee headcount, department
    distribution, salary and attrition trends
    using Excel and Power BI.
  </p>
  <div className="project-tags">
    <span>Excel</span>
    <span>Power BI</span>
    <span>HR Analytics</span>
  </div>
</div>

<div className="project-card">
  <div className="project-number">03</div>
  <h3>E-commerce Analytics</h3>
  <p>
    Analyzed online sales, customer behavior,
    payment methods and product performance
    using Excel and Power BI.
  </p>
  <div className="project-tags">
    <span>Excel</span>
    <span>Power BI</span>
    <span>Sales Analysis</span>
  </div>
</div>

{/* CONTACT SECTION */}
<section className="contact" id="contact">

  <div className="section-heading">
    <p>LET'S CONNECT</p>
    <h2>Contact <span>Me</span></h2>
  </div>

  <div className="contact-content">
    <h3>Let's work together</h3>

    <p>
      I'm looking for opportunities to learn,
      grow and contribute as a Data Analyst.
      Feel free to contact me.
    </p>

    <a
      href="mailto:aathieswaranselvaraj@gmail.com"
      className="contact-button"
    >
      Email Me →
    </a>

    <div className="contact-details">
      <p>
        <strong>Email:</strong>
        aathieswaranselvaraj@gmail.com
      </p>

      <p>
        <strong>Mobile:</strong>
        +91 6380382651
      </p>

      <p>
        <strong>Location:</strong>
        pattukkottai, Tamil Nadu
      </p>
    </div>
  </div>

</section>

<footer className="footer">
  <p>© 2026 Aathieswaran | Data Analyst Portfolio</p>

  <div className="footer-links">
    <a
      href="https://github.com/YOUR-GITHUB-USERNAME"
      target="_blank"
      rel="noreferrer"
    >
      GitHub
    </a>

    <a
      href="www.linkedin.com/in/aathieswaran-s-2a639043aD"
      target="_blank"
      rel="noreferrer"
    >
      LinkedIn
    </a>
  </div>
</footer>

    </div>
  )
}

export default App
