
import {
  Mail,
  BriefcaseBusiness,
  MessageCircle,
  Camera
} from "lucide-react";
import "./index.css";

function App() {
  return (
    <div className="app">
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      <nav className="navbar">
  <div className="brand">
    <img
  src="/logo.png"
  alt="Rathan Studios"
  className="logo-img"
/>
    <span>Rathan Studios</span>
  </div>

  <div className="nav-links">
    <a href="#about">About</a>
    <a href="#founder">Founder</a>
    <a href="#services">Services</a>
    <a href="#showreel">Showreel</a>
    <a href="#contact">Contact</a>
  </div>
</nav>

      <section className="hero split-hero">
        <div className="hero-content">
          <p className="eyebrow">Creative Media & Digital Production</p>

          <h1>
            Transforming Ideas Into
            <span> Visual Experiences</span>
          </h1>

          <p className="hero-desc">
            We create bold designs, cinematic visuals, motion graphics,
            branding, and AI-powered creative content for modern brands and
            creators.
          </p>

          <div className="buttons">
  <a className="primary" href="#showreel">View Showreel</a>
  <a className="secondary" href="#contact">Let's work together</a>
</div>
        </div>

        <div className="hero-visual">
          <div className="project-card card-one">
            <span>01</span>
            <h3>Brand Identity</h3>
            <p>Logos, visuals and complete creative direction.</p>
          </div>

          <div className="project-card card-two">
            <span>02</span>
            <h3>Motion Graphics</h3>
            <p>Reels, promos and animated digital content.</p>
          </div>

          <div className="project-card card-three">
            <span>03</span>
            <h3>AI Visuals</h3>
            <p>Modern concepts powered by creative technology.</p>
          </div>
        </div>
      </section>
      <section className="marquee-section">
  <div className="marquee">
    <span>VIDEOGRAPHY</span>
    <span>VIDEO EDITING</span>
    <span>MOTION GRAPHICS</span>
    <span>GRAPHIC DESIGN</span>
    <span>AI VISUALS</span>
    <span>BRANDING</span>
    <span>CREATIVE MEDIA</span>
  </div>
</section>

      <section id="about" className="section glass-section">
        <p className="eyebrow">About</p>
        <h2>About Rathan Studios</h2>
        <p>
          Rathan Studios is a creative media and digital production studio
          specializing in branding, motion graphics, visual storytelling,
          AI-powered content creation and digital experiences.
        </p>
      </section>
      <section id="founder" className="section founder-section">

  <div className="founder-image">
    <img src="/founder.jpg" alt="Vishnu Rathan" />
  </div>

  <div className="founder-content">

  <p className="eyebrow">Founder</p>

  <h2>Vishnu Rathan</h2>

  <h4>Founder • Creative Director • Visual Storyteller</h4>

  <p>
    Vishnu Rathan is the founder of Rathan Studios, a creative media
    studio focused on videography, video editing, motion graphics,
    graphic design, branding, and AI-powered visual storytelling.
    He combines traditional storytelling with modern creative
    technologies to deliver impactful visual experiences.
  </p>

  <p>
    His vision for Rathan Studios is to build a next-generation
    creative studio that helps brands, creators, organizations,
    and businesses communicate their stories through powerful
    visuals and innovative digital experiences.
  </p>
    

  <div className="skills-tags">
    <span>Videography</span>
    <span>Video Editing</span>
    <span>Motion Graphics</span>
    <span>Graphic Design</span>
    <span>Branding</span>
    <span>AI Visuals</span>
    <span>Creative Direction</span>
    <span>Content Production</span>
  </div>

  <blockquote className="founder-quote">
    "Every brand has a story. Our job is to make it unforgettable."
  </blockquote>

</div>

</section>
<section className="section stats-section">

  <div className="stat-card">
    <h3>20+</h3>
    <p>Video Productions</p>
  </div>

  <div className="stat-card">
    <h3>50+</h3>
    <p>Creative Concepts</p>
  </div>

  <div className="stat-card">
    <h3>100+</h3>
    <p>Design Assets</p>
  </div>

  <div className="stat-card">
    <h3>6+</h3>
    <p>Creative Services</p>
  </div>

</section>
      <section id="services" className="section">
        <p className="eyebrow">Services</p>
        <h2>What We Do</h2>

        <div className="services-grid">
          <div className="service-card">
            <h3>Branding</h3>
            <p>Identity systems, logos, and visual direction.</p>
          </div>

          <div className="service-card">
            <h3>Motion Graphics</h3>
            <p>Reels, promos, intros, and animated content.</p>
          </div>

          <div className="service-card">
            <h3>Graphic Design</h3>
            <p>Posters, campaigns, thumbnails, and social media creatives.</p>
          </div>

          <div className="service-card">
            <h3>AI Visuals</h3>
            <p>Creative concepts, posters, and campaign visuals powered by AI.</p>
          </div>
        </div>
      </section>

      <section id="showreel" className="section">
  <p className="eyebrow">Showreel</p>
  <h2>Featured Projects</h2>

  <div className="portfolio-grid">
    <div className="portfolio-card image-card">
      <img src="/portfolio/kalaignar.jpg" alt="Kalaignar Campaign" />
      <div className="portfolio-overlay">
        <span>Motion Graphics</span>
        <h3>Kalaignar Tribute Campaign</h3>
      </div>
    </div>

    <div className="portfolio-card image-card">
      <img src="/portfolio/jeyachandran.jpg" alt="Jeyachandran Ad" />
      <div className="portfolio-overlay">
        <span>Advertisement</span>
        <h3>Jeyachandran Ad</h3>
      </div>
    </div>

    <div className="portfolio-card image-card">
      <img src="/portfolio/videography.jpg" alt="Videography Showcase" />
      <div className="portfolio-overlay">
        <span>Production</span>
        <h3>Videography Showcase</h3>
      </div>
    </div>

    <div className="portfolio-card image-card">
      <img src="/portfolio/design.jpg" alt="Design Showcase" />
      <div className="portfolio-overlay">
        <span>Design</span>
        <h3>Creative Design Collection</h3>
      </div>
    </div>
  </div>
</section>
<section id="clients" className="section clients-section">
  <p className="eyebrow">Collaborations</p>
  <h2>Worked With</h2>

  <div className="client-grid">
    <div className="client-card">
      <img src="/clients/360studios.png" alt="360 Studios" />
    </div>

    <div className="client-card">
      <img src="/clients/penandpaper.png" alt="Pen & Paper" />
    </div>

    <div className="client-card">
      <img src="/clients/jeyachandran.png" alt="Jeyachandran Textiles" />
    </div>
  </div>
</section>

      <section id="contact" className="section glass-section contact-section">
        <p className="eyebrow">Contact</p>
        <h2>Let's Create Something Great</h2>
        <p>
          Available for branding, motion graphics, design and digital media
          projects.
        </p>

        <div className="contact-links">

  <a
    href="mailto:rathanstudios.media@gmail.com"
    target="_blank"
    rel="noopener noreferrer"
  >
    <Mail size={18} />
    <span>Email</span>
  </a>

  <a
    href="https://www.instagram.com/vishnurathanoffl?igsh=OWt6MzV0cDl0aXQ4"
    target="_blank"
    rel="noopener noreferrer"
  >
    <Camera size={18} />
    <span>Instagram</span>
  </a>

  <a
    href="https://www.linkedin.com/company/rathan-studios"
    target="_blank"
    rel="noopener noreferrer"
  >
    <BriefcaseBusiness size={18} />
    <span>LinkedIn</span>
  </a>

  <a
    href="https://wa.me/916374114505"
    target="_blank"
    rel="noopener noreferrer"
  >
    <MessageCircle size={18} />
    <span>WhatsApp</span>
  </a>

</div>
      </section>

      <footer>
        <p>© 2026 Rathan Studios. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;