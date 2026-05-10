import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Education", "Contact"];

const SKILLS = [
  { name: "HTML", icon: "ti-brand-html5", color: "#e34c26" },
  { name: "CSS & Tailwind", icon: "ti-brand-css3", color: "#264de4" },
  { name: "JavaScript", icon: "ti-brand-javascript", color: "#f7df1e" },
  { name: "React", icon: "ti-brand-react", color: "#61dafb" },
  { name: "Node.js", icon: "ti-brand-nodejs", color: "#3c873a" },
  { name: "Express", icon: "ti-server", color: "#00d4aa" },
  { name: "MongoDB", icon: "ti-database", color: "#4db33d" },
  { name: "Python", icon: "ti-brand-python", color: "#ffd43b" },
  { name: "Java", icon: "ti-coffee", color: "#f89820" },
  { name: "Git & Linux", icon: "ti-brand-git", color: "#f1502f" },
  { name: "Machine Learning", icon: "ti-brain", color: "#a78bfa" },
  { name: "SQA / Testing", icon: "ti-checkup-list", color: "#34d399" },
];

const PROJECTS = [
  {
    title: "Rickshaw Booking Web App",
    desc: "A web-based rickshaw booking system that allows users to request rides, manage bookings, and view real-time availability through a simple, responsive interface.",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    github: "https://github.com/Muttakin18/Rickshaw-Booking%20Web-app.git",
    icon: "ti-taxi",
    color: "#f59e0b",
  },
  {
    title: "MRT App",
    desc: "A web application for Dhaka MRT that enables users to buy tickets, view train schedules, track train locations, and manage their travel dashboard seamlessly.",
    tech: ["React", "MongoDB", "Payment Integration", "Auth"],
    github: "https://github.com/Muttakin18/MRT_APP.git",
    icon: "ti-train",
    color: "#3b82f6",
  },
  {
    title: "Helmet Detection AI",
    desc: "An AI-powered helmet detection system that uses computer vision to identify riders without helmets in real time for improved road safety monitoring.",
    tech: ["Python", "Computer Vision", "Machine Learning"],
    github: "https://github.com/Muttakin18/Helmet_Detection_AI.git",
    icon: "ti-helmet",
    color: "#a78bfa",
  },
  {
    title: "Class Routine App",
    desc: "A Java-based desktop application with a GUI interface that allows students to create, view, and manage their class routines efficiently.",
    tech: ["Java", "GUI", "Desktop App"],
    github: "https://github.com/Muttakin18/ClassRoutineApp.git",
    icon: "ti-calendar-event",
    color: "#34d399",
  },
  {
    title: "Hospital Management System",
    desc: "A simulated hospital network in Cisco Packet Tracer demonstrating hierarchical design, VLANs, routing, security, and secure HQ-Branch connectivity.",
    tech: ["Cisco Packet Tracer", "Networking", "VLANs"],
    github: "https://github.com/Muttakin18/Hospital-Management-System.git",
    icon: "ti-building-hospital",
    color: "#f87171",
  },
];

const EDUCATION = [
  {
    degree: "B.Sc. in Information & Communication Engineering",
    institution: "Bangladesh University of Professionals (BUP)",
    year: "2026 (Ongoing)",
    result: "CGPA: 3.51 (Up to 7th Semester)",
    icon: "ti-school",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "BAF Shaheen College Dhaka",
    year: "2020",
    result: "GPA: 5.00 / 5.00",
    icon: "ti-certificate",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Adamjee Cantonment Public School",
    year: "2018",
    result: "GPA: 5.00 / 5.00",
    icon: "ti-certificate",
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setMenuOpen(false);
  };

  return (
    <div style={{ background: "#0a0a0f", color: "#e2e8f0", fontFamily: "'Sora', sans-serif", minHeight: "100vh" }}>
      <link href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet" />
      <link href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/dist/tabler-icons.min.css" rel="stylesheet" />

      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::selection { background: #7c3aed44; color: #c4b5fd; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0a0a0f; }
        ::-webkit-scrollbar-thumb { background: #7c3aed; border-radius: 99px; }

        .nav-link {
          background: none; border: none; cursor: pointer;
          color: #94a3b8; font-family: 'Sora', sans-serif;
          font-size: 14px; font-weight: 500; padding: 6px 0;
          transition: color 0.2s; letter-spacing: 0.03em;
        }
        .nav-link:hover, .nav-link.active { color: #c4b5fd; }
        .nav-link.active { border-bottom: 1.5px solid #7c3aed; }

        .skill-chip {
          display: flex; align-items: center; gap: 8px;
          background: #13131a; border: 1px solid #1e1e2e;
          border-radius: 12px; padding: 14px 18px;
          font-size: 14px; font-weight: 500; color: #cbd5e1;
          transition: all 0.25s; cursor: default;
        }
        .skill-chip:hover {
          border-color: #7c3aed66;
          background: #16161f;
          transform: translateY(-3px);
          box-shadow: 0 8px 24px #7c3aed22;
        }

        .project-card {
          background: #0f0f17; border: 1px solid #1e1e2e;
          border-radius: 18px; padding: 28px;
          transition: all 0.3s; display: flex; flex-direction: column; gap: 16px;
        }
        .project-card:hover {
          border-color: #7c3aed55;
          transform: translateY(-6px);
          box-shadow: 0 20px 40px #7c3aed18;
        }

        .tech-tag {
          font-size: 11px; font-weight: 600;
          background: #1a1a2e; color: #a78bfa;
          padding: 4px 10px; border-radius: 99px;
          border: 1px solid #7c3aed33;
          font-family: 'JetBrains Mono', monospace;
          letter-spacing: 0.04em;
        }

        .btn-primary {
          display: inline-flex; align-items: center; gap: 8px;
          background: #7c3aed; color: #fff; border: none;
          border-radius: 10px; padding: 12px 24px;
          font-family: 'Sora', sans-serif; font-size: 14px; font-weight: 600;
          cursor: pointer; text-decoration: none;
          transition: all 0.2s; letter-spacing: 0.02em;
        }
        .btn-primary:hover {
          background: #6d28d9;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px #7c3aed44;
        }

        .btn-outline {
          display: inline-flex; align-items: center; gap: 8px;
          background: transparent; color: #a78bfa;
          border: 1px solid #7c3aed55; border-radius: 10px;
          padding: 12px 24px; font-family: 'Sora', sans-serif;
          font-size: 14px; font-weight: 600; cursor: pointer;
          text-decoration: none; transition: all 0.2s;
        }
        .btn-outline:hover {
          background: #7c3aed11;
          border-color: #7c3aed;
          transform: translateY(-2px);
        }

        .edu-card {
          background: #0f0f17; border: 1px solid #1e1e2e;
          border-radius: 16px; padding: 24px 28px;
          display: flex; align-items: flex-start; gap: 20px;
          transition: all 0.3s;
        }
        .edu-card:hover { border-color: #7c3aed44; transform: translateX(6px); }

        .section-title {
          font-size: 36px; font-weight: 800;
          background: linear-gradient(135deg, #e2e8f0 0%, #a78bfa 100%);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          margin-bottom: 8px;
        }

        .section-sub {
          color: #64748b; font-size: 15px; margin-bottom: 48px;
        }

        .contact-item {
          display: flex; align-items: center; gap: 16px;
          background: #0f0f17; border: 1px solid #1e1e2e;
          border-radius: 14px; padding: 20px 24px; text-decoration: none;
          color: #cbd5e1; transition: all 0.25s;
        }
        .contact-item:hover { border-color: #7c3aed66; transform: translateX(8px); background: #13131f; }

        .hero-glow {
          position: absolute; width: 600px; height: 600px;
          background: radial-gradient(circle, #7c3aed18 0%, transparent 70%);
          border-radius: 50%; pointer-events: none;
          top: 50%; left: 50%; transform: translate(-50%, -50%);
        }

        @media (max-width: 768px) {
          .hero-glow { width: 300px; height: 300px; }
          .desktop-nav { display: none !important; }
          .mobile-nav { display: flex !important; }
        }
        @media (min-width: 769px) {
          .mobile-nav { display: none !important; }
          .hamburger { display: none !important; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "#0a0a0fdd" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid #1e1e2e" : "none",
        transition: "all 0.3s",
        padding: "0 5%",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 18, fontWeight: 600, color: "#a78bfa", letterSpacing: "-0.02em" }}>
            &lt;Muttakin /&gt;
          </span>
          <div className="desktop-nav" style={{ display: "flex", gap: 32 }}>
            {NAV_LINKS.map(l => (
              <button key={l} className={`nav-link ${active === l ? "active" : ""}`} onClick={() => scrollTo(l)}>{l}</button>
            ))}
          </div>
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: "none", border: "none", cursor: "pointer", color: "#a78bfa", fontSize: 24 }}>
            <i className={`ti ${menuOpen ? "ti-x" : "ti-menu-2"}`} />
          </button>
        </div>
        {/* Mobile Menu */}
        {menuOpen && (
          <div className="mobile-nav" style={{
            flexDirection: "column", background: "#0f0f17",
            borderTop: "1px solid #1e1e2e", padding: "16px 5%", gap: 8,
          }}>
            {NAV_LINKS.map(l => (
              <button key={l} className={`nav-link ${active === l ? "active" : ""}`}
                onClick={() => scrollTo(l)} style={{ textAlign: "left", padding: "10px 0", borderBottom: "none" }}>
                {l}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", padding: "100px 5% 60px" }}>
        <div className="hero-glow" />
        {/* Grid lines */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(#1e1e2e22 1px, transparent 1px), linear-gradient(90deg, #1e1e2e22 1px, transparent 1px)", backgroundSize: "60px 60px", pointerEvents: "none" }} />

        <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%", position: "relative" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#1a1a2e", border: "1px solid #7c3aed44", borderRadius: 99, padding: "6px 14px", marginBottom: 28 }}>
            <span style={{ width: 7, height: 7, background: "#34d399", borderRadius: "50%", display: "inline-block", boxShadow: "0 0 8px #34d399" }} />
            <span style={{ fontSize: 12, color: "#94a3b8", fontFamily: "'JetBrains Mono', monospace" }}>Available for internship & jobs</span>
          </div>

          <h1 style={{ fontSize: "clamp(42px, 7vw, 80px)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.03em", marginBottom: 24 }}>
            <span style={{ color: "#e2e8f0" }}>Hi, I'm </span>
            <span style={{ background: "linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Muttakin</span>
            <br />
            <span style={{ color: "#e2e8f0" }}>Mahmud</span>
          </h1>

          <p style={{ fontSize: "clamp(16px, 2vw, 20px)", color: "#94a3b8", maxWidth: 560, lineHeight: 1.7, marginBottom: 36 }}>
            ICT undergraduate & full-stack developer passionate about building intelligent, real-world software. MERN stack · ML · SQA.
          </p>

          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <button className="btn-primary" onClick={() => scrollTo("Projects")}>
              <i className="ti ti-folder-open" /> View Projects
            </button>
            <button className="btn-outline" onClick={() => scrollTo("Contact")}>
              <i className="ti ti-mail" /> Get In Touch
            </button>
          </div>

          <div style={{ display: "flex", gap: 32, marginTop: 56, flexWrap: "wrap" }}>
            {[["5+", "Projects Built"], ["3.51", "CGPA at BUP"], ["Full-Stack", "MERN Developer"]].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontSize: 28, fontWeight: 800, color: "#a78bfa", fontFamily: "'JetBrains Mono', monospace" }}>{n}</div>
                <div style={{ fontSize: 12, color: "#475569", marginTop: 2, letterSpacing: "0.05em", textTransform: "uppercase" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "100px 5%", background: "#0d0d15" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn>
            <p style={{ color: "#7c3aed", fontSize: 13, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12, fontFamily: "'JetBrains Mono', monospace" }}>— About Me</p>
            <h2 className="section-title">Who I Am</h2>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 40, marginTop: 40 }}>
            <FadeIn delay={0.1}>
              <p style={{ color: "#94a3b8", lineHeight: 1.85, fontSize: 15 }}>
                I'm an enthusiastic ICT undergraduate at Bangladesh University of Professionals (BUP) with hands-on experience in modern web development and project management.
              </p>
              <p style={{ color: "#94a3b8", lineHeight: 1.85, fontSize: 15, marginTop: 16 }}>
                Experienced with HTML, CSS, JavaScript, Tailwind CSS, and the MERN stack — I've built real-world systems including a rickshaw booking platform and a Dhaka MRT ticketing system with authentication, dashboards, MongoDB, and payment integration.
              </p>
              <p style={{ color: "#94a3b8", lineHeight: 1.85, fontSize: 15, marginTop: 16 }}>
                I'm also deeply interested in Machine Learning, Software Testing, and Software Quality Assurance. A strong problem-solver eager to contribute to innovative software engineering challenges.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  ["ti-user", "Name", "Muttakin Mahmud"],
                  ["ti-map-pin", "Location", "Mirpur, Dhaka, Bangladesh"],
                  ["ti-mail", "Email", "muttaki181177@gmail.com"],
                  ["ti-phone", "Phone", "+8801791056810"],
                  ["ti-calendar", "Date of Birth", "10 June, 2002"],
                  ["ti-flag", "Nationality", "Bangladeshi"],
                ].map(([icon, label, val]) => (
                  <div key={label} style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "14px 18px", background: "#0f0f17", borderRadius: 12, border: "1px solid #1e1e2e" }}>
                    <i className={`ti ${icon}`} style={{ color: "#7c3aed", fontSize: 18, marginTop: 1, flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: 11, color: "#475569", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>{label}</div>
                      <div style={{ fontSize: 14, color: "#cbd5e1", marginTop: 2 }}>{val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: "100px 5%" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn>
            <p style={{ color: "#7c3aed", fontSize: 13, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12, fontFamily: "'JetBrains Mono', monospace" }}>— Skills</p>
            <h2 className="section-title">Tech Stack</h2>
            <p className="section-sub">Technologies I work with</p>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 14 }}>
            {SKILLS.map((s, i) => (
              <FadeIn key={s.name} delay={i * 0.05}>
                <div className="skill-chip">
                  <i className={`ti ${s.icon}`} style={{ color: s.color, fontSize: 20 }} />
                  <span>{s.name}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ padding: "100px 5%", background: "#0d0d15" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn>
            <p style={{ color: "#7c3aed", fontSize: 13, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12, fontFamily: "'JetBrains Mono', monospace" }}>— Projects</p>
            <h2 className="section-title">What I've Built</h2>
            <p className="section-sub">Real-world projects from concept to deployment</p>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 24 }}>
            {PROJECTS.map((p, i) => (
              <FadeIn key={p.title} delay={i * 0.08}>
                <div className="project-card">
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 48, height: 48, borderRadius: 12, background: p.color + "22", border: `1px solid ${p.color}44`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <i className={`ti ${p.icon}`} style={{ color: p.color, fontSize: 24 }} />
                    </div>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: "#e2e8f0", lineHeight: 1.3 }}>{p.title}</h3>
                  </div>
                  <p style={{ fontSize: 13.5, color: "#64748b", lineHeight: 1.75 }}>{p.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {p.tech.map(t => <span key={t} className="tech-tag">{t}</span>)}
                  </div>
                  <a href={p.github} target="_blank" rel="noopener noreferrer"
                    style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "#a78bfa", fontSize: 13, fontWeight: 600, textDecoration: "none", marginTop: "auto" }}>
                    <i className="ti ti-brand-github" style={{ fontSize: 16 }} /> View on GitHub
                    <i className="ti ti-arrow-up-right" style={{ fontSize: 14 }} />
                  </a>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" style={{ padding: "100px 5%" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn>
            <p style={{ color: "#7c3aed", fontSize: 13, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12, fontFamily: "'JetBrains Mono', monospace" }}>— Education</p>
            <h2 className="section-title">Academic Journey</h2>
            <p className="section-sub">Where I've studied and grown</p>
          </FadeIn>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {EDUCATION.map((e, i) => (
              <FadeIn key={e.degree} delay={i * 0.1}>
                <div className="edu-card">
                  <div style={{ width: 52, height: 52, borderRadius: 12, background: "#1a1a2e", border: "1px solid #7c3aed44", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <i className={`ti ${e.icon}`} style={{ color: "#a78bfa", fontSize: 24 }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: "#e2e8f0", marginBottom: 4 }}>{e.degree}</h3>
                    <p style={{ fontSize: 14, color: "#7c3aed", marginBottom: 6 }}>{e.institution}</p>
                    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                      <span style={{ fontSize: 13, color: "#475569", display: "flex", alignItems: "center", gap: 4 }}>
                        <i className="ti ti-calendar" style={{ fontSize: 14 }} /> {e.year}
                      </span>
                      <span style={{ fontSize: 13, color: "#34d399", display: "flex", alignItems: "center", gap: 4 }}>
                        <i className="ti ti-award" style={{ fontSize: 14 }} /> {e.result}
                      </span>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "100px 5%", background: "#0d0d15" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <FadeIn>
            <p style={{ color: "#7c3aed", fontSize: 13, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12, fontFamily: "'JetBrains Mono', monospace" }}>— Contact</p>
            <h2 className="section-title">Let's Connect</h2>
            <p style={{ color: "#64748b", fontSize: 15, lineHeight: 1.7, marginBottom: 48 }}>
              I'm actively looking for internship and job opportunities. Whether you have a question, an opportunity, or just want to say hi — my inbox is open!
            </p>
          </FadeIn>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { icon: "ti-mail", label: "Email", value: "muttaki181177@gmail.com", href: "mailto:muttaki181177@gmail.com" },
              { icon: "ti-phone", label: "Phone", value: "+8801791056810", href: "tel:+8801791056810" },
              { icon: "ti-brand-github", label: "GitHub", value: "github.com/Muttakin18", href: "https://github.com/Muttakin18" },
              { icon: "ti-map-pin", label: "Location", value: "Mirpur, Dhaka, Bangladesh", href: null },
            ].map((c, i) => (
              <FadeIn key={c.label} delay={i * 0.08}>
                {c.href ? (
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className="contact-item">
                    <div style={{ width: 44, height: 44, borderRadius: 10, background: "#1a1a2e", border: "1px solid #7c3aed44", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <i className={`ti ${c.icon}`} style={{ color: "#a78bfa", fontSize: 20 }} />
                    </div>
                    <div style={{ textAlign: "left" }}>
                      <div style={{ fontSize: 11, color: "#475569", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>{c.label}</div>
                      <div style={{ fontSize: 14, color: "#cbd5e1", marginTop: 2 }}>{c.value}</div>
                    </div>
                    <i className="ti ti-arrow-up-right" style={{ color: "#7c3aed", fontSize: 16, marginLeft: "auto" }} />
                  </a>
                ) : (
                  <div className="contact-item" style={{ cursor: "default" }}>
                    <div style={{ width: 44, height: 44, borderRadius: 10, background: "#1a1a2e", border: "1px solid #7c3aed44", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <i className={`ti ${c.icon}`} style={{ color: "#a78bfa", fontSize: 20 }} />
                    </div>
                    <div style={{ textAlign: "left" }}>
                      <div style={{ fontSize: 11, color: "#475569", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>{c.label}</div>
                      <div style={{ fontSize: 14, color: "#cbd5e1", marginTop: 2 }}>{c.value}</div>
                    </div>
                  </div>
                )}
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "32px 5%", borderTop: "1px solid #1e1e2e", textAlign: "center" }}>
        <p style={{ color: "#334155", fontSize: 13, fontFamily: "'JetBrains Mono', monospace" }}>
          © 2025 <span style={{ color: "#7c3aed" }}>Muttakin Mahmud</span> — Built with React
        </p>
      </footer>
    </div>
  );
}
