import { useState } from 'react'
import './App.css'

const info = {
  name: 'Jericho Santur',
  role: 'Entry-Level Web Developer',
  email: 'jerichos.santur.contact@gmail.com',
  phone: '09098901209',
  github: 'https://github.com/jerichosantur',
  linkedin: 'https://www.linkedin.com/in/jericho-santur-565338407',
  facebook: 'https://facebook.com/jericho.santur.2024',
}

const logo = (path) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}`

const skills = [
  { name: 'HTML', icon: logo('html5/html5-original.svg') },
  { name: 'CSS', icon: logo('css3/css3-original.svg') },
  { name: 'JavaScript', icon: logo('javascript/javascript-original.svg') },
  { name: 'React', icon: logo('react/react-original.svg') },
  { name: 'Git', icon: logo('git/git-original.svg') },
  { name: 'GitHub', icon: logo('github/github-original.svg') },
  { name: 'Vite', icon: logo('vitejs/vitejs-original.svg') },
  { name: 'VS Code', icon: logo('vscode/vscode-original.svg') },
  { name: 'Responsive Design', icon: null },
]

const projects = [
  {
    title: 'Sample Profile Card',
    text: 'A responsive personal card built with HTML and CSS.',
    image: '/profile-card.png',
    demo: '/projects/profile-card/index.html',
    source: '',
    tags: ['HTML', 'CSS'],
  },
  {
    title: 'Sample Restaurant Menu Website',
    text: 'A responsive restaurant website with a food menu, ordering, a delivery map and an invoice.',
    image: '/restaurant.png',
    demo: '/projects/restaurant/index.html',
    source: '',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
]

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const responsiveIcon = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="#0284c7"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="4" width="14" height="10" rx="1.5" />
    <line x1="6" y1="18" x2="12" y2="18" />
    <line x1="9" y1="14" x2="9" y2="18" />
    <rect x="15" y="9" width="7" height="11" rx="1.5" />
  </svg>
)

const icons = {
  email: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <polyline points="3,7 12,13 21,7" />
    </svg>
  ),
  phone: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  ),
}

const contacts = [
  {
    key: 'email',
    label: 'Email',
    hint: 'Send an email',
    href: `mailto:${info.email}`,
    external: false,
    show: info.email,
  },
  {
    key: 'phone',
    label: 'Phone',
    hint: 'Give me a call',
    href: `tel:${info.phone}`,
    external: false,
    show: info.phone,
  },
  {
    key: 'github',
    label: 'GitHub',
    hint: 'View repositories',
    href: info.github,
    external: true,
    show: info.github,
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    hint: 'Professional profile',
    href: info.linkedin,
    external: true,
    show: info.linkedin,
  },
  {
    key: 'facebook',
    label: 'Facebook',
    hint: 'Personal profile',
    href: info.facebook,
    external: true,
    show: info.facebook,
  },
].filter((c) => c.show)

function App() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <nav className="nav">
        <a href="#top" className="logo">
          JS<span>.</span>
        </a>
        <button
          type="button"
          className={`menu-btn ${open ? 'is-open' : ''}`}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <ul className={open ? 'open' : ''}>
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main id="top">
        <header className="hero">
          <div className="hero-inner">
            <img src="/profile.jpg" alt={info.name} className="avatar" />
            <h1>{info.name}</h1>
            <h2>{info.role}</h2>
            <p className="lead">
              Building responsive, user-friendly websites using HTML, CSS,
              JavaScript and React.
            </p>
            <div className="buttons">
              <a href="#projects" className="btn primary">
                View Projects
              </a>
              <a href="/resume.pdf" download className="btn">
                Download Resume
              </a>
              {info.github && (
                <a
                  href={info.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn"
                >
                  GitHub
                </a>
              )}
            </div>
          </div>
        </header>

        <section id="about" className="band">
          <div className="wrap">
            <h2 className="title">About Me</h2>
            <p className="about-text">
              I'm a 4th Year BSIT student passionate about web development. I
              enjoy building responsive websites and exploring modern web
              technologies, and I keep improving through personal projects. I'm
              looking for an entry-level web developer role where I can grow and
              contribute to real projects.
            </p>
            <div className="edu">
              <h3>Education</h3>
              <p className="edu-main">
                Bachelor of Science in Information Technology
              </p>
              <p className="muted">STI College San Jose del Monte</p>
              <p className="muted">2023 - Present</p>
            </div>
          </div>
        </section>

        <section id="skills" className="band alt">
          <div className="wrap">
            <h2 className="title">Skills</h2>
            <ul className="skills">
              {skills.map((s) => (
                <li key={s.name}>
                  {s.icon ? (
                    <img src={s.icon} alt="" className="skill-icon" />
                  ) : (
                    <span className="skill-icon">{responsiveIcon}</span>
                  )}
                  {s.name}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="projects" className="band">
          <div className="wrap">
            <h2 className="title">Sample Projects</h2>
            <div className="projects">
              {projects.map((p) => (
                <article key={p.title} className="card">
                  <img src={p.image} alt={p.title} />
                  <div className="card-body">
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                    <div className="tags">
                      {p.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <div className="card-actions">
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="btn primary small"
                      >
                        Live Demo
                      </a>
                      {p.source && (
                        <a
                          href={p.source}
                          target="_blank"
                          rel="noreferrer"
                          className="btn outline small"
                        >
                          <span className="btn-ico">{icons.github}</span>
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="band alt">
          <div className="wrap">
            <h2 className="title">Contact</h2>
            <p className="about-text">Want to work together? Get in touch.</p>
            <ul className="contact-list">
              {contacts.map((c) => (
                <li key={c.key}>
                  <a
                    href={c.href}
                    className="contact-link"
                    {...(c.external
                      ? { target: '_blank', rel: 'noreferrer' }
                      : {})}
                  >
                    <span className={`contact-icon ${c.key}`}>
                      {icons[c.key]}
                    </span>
                    <span className="contact-text">
                      <strong>{c.label}</strong>
                      <small>{c.hint}</small>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} {info.name}
      </footer>
    </>
  )
}

export default App