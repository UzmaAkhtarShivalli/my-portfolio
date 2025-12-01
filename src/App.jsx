// App.jsx
// Personalized React portfolio for Uzma Akhtar
// Paste into src/App.jsx of a Vite (recommended) or Create React App project.
// React 18+ functional components.

import React, { useEffect, useState } from 'react';

export default function App() {
  useInjectStyles();

  const [menuOpen, setMenuOpen] = useState(false);

  const projects = [
    {
      id: 1,
      title: 'Emereo — Admin Management System',
      description: 'Developed REST APIs for admin management with JWT authentication, bcrypt encryption, and MySQL integration. Implemented CRUD operations and token-based auth flows.',
      tags: ['Node.js', 'Express', 'MySQL', 'JWT'],
      url: '#'
    },
    {
      id: 2,
      title: 'Toxic Comment Detection',
      description: 'Built a real-time web demo using Streamlit to classify toxic vs non-toxic comments using TF-IDF and Logistic Regression / SVM.',
      tags: ['Python', 'NLP', 'Machine Learning'],
      url: '#'
    },
    {
      id: 3,
      title: 'Gallary — AWS S3 Multiple Upload',
      description: 'Created an Express backend to upload multiple files to S3 using signed URLs, stored image URLs in MySQL, and implemented a gallery UI.',
      tags: ['AWS S3', 'Express', 'MySQL'],
      url: '#'
    }
  ];

  return (
    <div className="site-root">
      <header className="header">
        <div className="brand">Uzma Akhtar</div>
        <nav className={`nav ${menuOpen ? 'open' : ''}`}>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#resume" onClick={() => setMenuOpen(false)}>Resume</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <button className="menu-btn" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle menu">☰</button>
      </header>

      <main>
        <section className="hero" id="home">
          <h1>Hi — I’m <span>Uzma</span></h1>
          <p>Frontend developer focused on React.js, building responsive, accessible and maintainable web apps. I enjoy turning UI designs into fast, polished user experiences.</p>
          <div className="cta-row">
            <a className="btn" href="#projects">See Projects</a>
            <a className="outline" href="#contact">Hire Me</a>
          </div>
        </section>

        <section className="card" id="about">
          <h2>About</h2>
          <p>I am Uzma Akhtar — a React frontend developer. I have built CRUD APIs, worked with MySQL, worked on file uploads to S3, and created ML demo apps. I prefer clear, simple code and easy-to-use UIs.</p>
          <ul>
            <li>Email: <a href="mailto:uzzuakhtar@gmail.com">uzzuakhtar@gmail.com</a></li>
            <li>Phone: 6304654308</li>
            <li>Location: India</li>
            <li>Open to: Frontend / React roles</li>
          </ul>
        </section>

        <section className="card" id="resume">
          <h2>Resume (summary)</h2>
          <h3>Experience</h3>
          <ul>
            <li><strong>Emereo</strong> — Developed Admin Management APIs (Node.js, Express, MySQL). Implemented JWT authentication and bcrypt password hashing. Created controllers and models for admin CRUD operations.</li>
            <li><strong>Codegnan</strong> — Internship (MERN stack domain). Worked on React + Node projects and learned full-stack workflows.</li>
            <li><strong>Codefacts</strong> — Internship. Gained practical experience building features and collaborating in a small team.</li>
            <li><strong>IFB</strong> — Telecaller. Handled customer calls and data entry.</li>
            <li><strong>Ayyappa Agencies</strong> — Led the calling team: managed Excel data, assigned tasks, and ensured targets were met.</li>
          </ul>

          <h3>Education & Training</h3>
          <ul>
            <li>Relevant training & internships in frontend development, MERN stack and web deployment.</li>
          </ul>

          <h3>Tools & Technologies</h3>
          <p>React.js, JavaScript (ES6+), HTML5, CSS3, Node.js, Express, MySQL, AWS S3, Git, Vite, Postman, PHPMyAdmin (for DB), bcrypt, JWT.</p>
        </section>

        <section className="card" id="projects">
          <h2>Projects</h2>
          <div className="project-grid">
            {projects.map(p => (
              <article className="project" key={p.id}>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="tags">{p.tags.map(t => <span key={t} className="tag">{t}</span>)}</div>
                <a className="link" href={p.url}>View</a>
              </article>
            ))}
          </div>
        </section>

        <section className="card" id="skills">
          <h2>Skills</h2>
          <div className="skills-grid">
            <Skill name="React.js" level={90} />
            <Skill name="HTML & CSS" level={95} />
            <Skill name="JavaScript (ES6+)" level={85} />
            <Skill name="Node.js / Express" level={75} />
            <Skill name="MySQL" level={80} />
          </div>
        </section>

        <section className="card" id="contact">
          <h2>Contact</h2>
          <ContactForm />
          <p style={{marginTop:12}}>Or email me at <a href="mailto:uzzuakhtar@gmail.com">uzzuakhtar@gmail.com</a></p>
        </section>
      </main>

      <footer className="footer">
        <small>© {new Date().getFullYear()} Uzma Akhtar — Built with React</small>
        <div className="socials">
          <a href="https://github.com/YourGithubId" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/YourLinkedIn/" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </footer>
    </div>
  );
}

function Skill({ name, level }) {
  return (
    <div className="skill">
      <div className="skill-head">
        <strong>{name}</strong>
        <span>{level}%</span>
      </div>
      <div className="bar">
        <div className="bar-fill" style={{width: `${level}%`}} />
      </div>
    </div>
  );
}

function ContactForm() {
  const [state, setState] = useState({ name: '', email: '', message: '', sent: false });

  function handleChange(e) {
    setState(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setState(prev => ({ ...prev, sent: true }));
    setTimeout(() => setState({ name: '', email: '', message: '', sent: false }), 2500);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Name
        <input name="name" value={state.name} onChange={handleChange} required />
      </label>
      <label>
        Email
        <input name="email" type="email" value={state.email} onChange={handleChange} required />
      </label>
      <label>
        Message
        <textarea name="message" value={state.message} onChange={handleChange} rows={4} required />
      </label>
      <div style={{display:'flex',gap:8,alignItems:'center'}}>
        <button className="btn" type="submit">Send</button>
        {state.sent && <span className="sent">Message sent ✓</span>}
      </div>
    </form>
  );
}

// inject styles so the file runs standalone
function useInjectStyles() {
  useEffect(() => {
    const id = 'portfolio-app-styles';
    if (document.getElementById(id)) return;
    const style = document.createElement('style');
    style.id = id;
    style.innerHTML = `
      :root{--bg:#0f1724;--card:#0b1220;--muted:#94a3b8;--accent:#7c3aed;--glass: rgba(255,255,255,0.04)}
      html,body,#root{height:100%;}
      body{font-family:Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; margin:0; background:linear-gradient(180deg,#071027 0%, #031027 100%); color:#e6eef8}
      .site-root{max-width:1060px;margin:24px auto;padding:16px}
      .header{display:flex;align-items:center;justify-content:space-between;padding:8px 12px}
      .brand{font-weight:700;font-size:20px}
      .nav{display:flex;gap:12px}
      .nav a{color:var(--muted);text-decoration:none;font-size:14px}
      .menu-btn{display:none;background:none;border:1px solid rgba(255,255,255,0.06);padding:6px;border-radius:6px;color:var(--muted)}
      .hero{padding:36px 18px;border-radius:12px;margin:12px 0;background:linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));box-shadow:0 4px 20px rgba(2,6,23,0.6)}
      .hero h1{font-size:32px;margin:0}
      .hero h1 span{color:var(--accent)}
      .hero p{color:var(--muted);max-width:720px}
      .cta-row{margin-top:16px;display:flex;gap:8px}
      .btn{background:var(--accent);border:none;padding:10px 14px;border-radius:8px;color:white;text-decoration:none;cursor:pointer}
      .outline{background:transparent;border:1px solid rgba(255,255,255,0.08);padding:10px 14px;border-radius:8px;color:var(--muted);text-decoration:none}
      .card{background:var(--glass);padding:18px;border-radius:10px;margin:18px 0}
      .project-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}
      .project{padding:12px;border-radius:8px;background:rgba(255,255,255,0.02)}
      .project h3{margin:0 0 6px 0}
      .tags{margin-top:8px}
      .tag{display:inline-block;padding:6px 8px;margin-right:6px;border-radius:999px;font-size:12px;background:rgba(255,255,255,0.03);color:var(--muted)}
      .link{display:inline-block;margin-top:10px;color:var(--accent);text-decoration:none}
      .skills-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}
      .skill-head{display:flex;justify-content:space-between}
      .bar{height:10px;background:rgba(255,255,255,0.03);border-radius:999px;margin-top:6px}
      .bar-fill{height:100%;background:linear-gradient(90deg,var(--accent),#5b21b6);border-radius:999px}
      .contact-form{display:flex;flex-direction:column;gap:8px;max-width:560px}
      label{display:flex;flex-direction:column;font-size:13px;color:var(--muted)}
      input,textarea{background:transparent;border:1px solid rgba(255,255,255,0.06);padding:8px;border-radius:6px;color:inherit}
      .sent{color:#10b981}
      .footer{display:flex;justify-content:space-between;align-items:center;padding:12px 0;color:var(--muted);font-size:13px}
      .socials a{margin-left:12px;color:var(--muted);text-decoration:none}

      @media (max-width:720px){
        .menu-btn{display:block}
        .nav{position:fixed;right:12px;top:56px;background:linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));backdrop-filter:blur(6px);padding:8px;border-radius:10px;flex-direction:column;display:none}
        .nav.open{display:flex}
      }
    `;
    document.head.appendChild(style);
  }, []);
}
