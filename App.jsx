import { useState, useEffect, useRef } from "react";

const STARS = Array.from({ length: 180 }, (_, i) => ({
  id: i,
  top: Math.random() * 100,
  left: Math.random() * 100,
  size: Math.random() * 2.5 + 0.5,
  delay: Math.random() * 5,
  duration: Math.random() * 3 + 2,
}));

const NEBULA_ORBS = [
  { top: "10%", left: "5%", w: 400, h: 400, color: "#59529C", opacity: 0.18 },
  { top: "30%", left: "60%", w: 500, h: 500, color: "#DEBEEF", opacity: 0.10 },
  { top: "60%", left: "20%", w: 350, h: 350, color: "#C6DECF", opacity: 0.10 },
  { top: "75%", left: "70%", w: 450, h: 450, color: "#59529C", opacity: 0.14 },
];

const LOGO_URL =
  "https://blogger.googleusercontent.com/img/a/AVvXsEhqb8_Nj8jhUbPLVUDfJsDNhIdl5p_IhznpO0etI8O_1XT6IN8lrDy2qjzGu0FRfa4pZqMBZ0r58X5qe7PiFYNuVklIYLouqoz4ukvoy0UP3UP8i1JCycLzl092BW2YMKwPRdatpWMa1gekxa6ewH0Z6kGY_ZND02lpAqhyIzcSgQ-QRLC2LJZgtKXzzXC1";

const PROJECT_IMG =
  "https://blogger.googleusercontent.com/img/a/AVvXsEhvkXa1zfBTv9X6Qtq371AJSrv_JIVBn2PVRPNQ5E0VCogjvgg25OeQBsKNub1jzd04b5CPZc1JEpDxESLLXzzvstIArolecO_yxuJhNiNQP04klsK4HA1HTl_T6nw4GjpsyvSEY6yI6UqDCNiz1QMge5RgFNh89rLSu0yD73Go9iwSz696-dMrnO2jpG-y";

const SERVICES = [
  {
    icon: "🌐",
    title: "Web Development",
    desc: "We build modern, responsive, and high-performance websites that reflect your brand and drive results. Our team leverages the latest technologies and trends to create secure and scalable web solutions for all devices.",
  },
  {
    icon: "📱",
    title: "Mobile App Development",
    desc: "We develop user-friendly and efficient mobile applications for Android and iOS platforms. Our fresh approach ensures intuitive design, smooth performance, and engaging user experiences.",
  },
  {
    icon: "🎨",
    title: "UI/UX Design",
    desc: "Our creative team focuses on designing visually appealing and user-centric interfaces. With a strong understanding of modern design trends, we deliver intuitive and interactive experiences.",
  },
  {
    icon: "☁️",
    title: "Cloud Solutions",
    desc: "We provide reliable cloud-based services to enhance scalability, security, and efficiency. Our team ensures smooth deployment and management to support your business growth.",
  },
  {
    icon: "🔧",
    title: "Software Maintenance",
    desc: "We offer continuous support and maintenance to keep your systems updated and secure. Our proactive approach ensures optimal performance and quick issue resolution.",
  },
];

const NAV_LINKS = ["About", "Services", "Projects", "Contact"];

function Stars() {
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
      {STARS.map((s) => (
        <div
          key={s.id}
          style={{
            position: "absolute",
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            borderRadius: "50%",
            background: "#fff",
            opacity: 0.85,
            animation: `twinkle ${s.duration}s ${s.delay}s infinite alternate ease-in-out`,
          }}
        />
      ))}
    </div>
  );
}

function NebulaOrbs() {
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      {NEBULA_ORBS.map((orb, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: orb.top,
            left: orb.left,
            width: orb.w,
            height: orb.h,
            borderRadius: "50%",
            background: orb.color,
            opacity: orb.opacity,
            filter: "blur(90px)",
            transform: "translate(-50%,-50%)",
          }}
        />
      ))}
    </div>
  );
}

export default function OrbyteTech() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const sectionRefs = {
    About: useRef(null),
    Services: useRef(null),
    Projects: useRef(null),
    Contact: useRef(null),
  };

  const scrollTo = (section) => {
    sectionRefs[section]?.current?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 100;
      for (const key of NAV_LINKS) {
        const el = sectionRefs[key]?.current;
        if (el && scrollY >= el.offsetTop && scrollY < el.offsetTop + el.offsetHeight) {
          setActiveSection(key);
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(160deg, #0a0820 0%, #0e1330 40%, #02273A 100%)", fontFamily: "'Segoe UI', sans-serif", color: "#FDFAF1", overflowX: "hidden", position: "relative" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;800&family=Sora:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes twinkle { from { opacity: 0.3; transform: scale(0.8); } to { opacity: 1; transform: scale(1.3); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes float { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-12px); } }
        @keyframes orbit { from { transform: rotate(0deg) translateX(90px) rotate(0deg); } to { transform: rotate(360deg) translateX(90px) rotate(-360deg); } }
        @keyframes pulse-ring { 0% { transform: scale(1); opacity: 0.5; } 100% { transform: scale(1.6); opacity: 0; } }
        @keyframes shimmer { 0%,100% { opacity: 0.6; } 50% { opacity: 1; } }
        .nav-link {
          color: #FADFD2cc;
          background: none;
          border: none;
          font-family: 'Sora', sans-serif;
          font-size: 0.95rem;
          font-weight: 500;
          cursor: pointer;
          padding: 8px 16px;
          border-radius: 20px;
          transition: all 0.3s;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        .nav-link:hover, .nav-link.active {
          color: #C6DECF;
          background: rgba(198,222,207,0.1);
          box-shadow: 0 0 12px rgba(198,222,207,0.2);
        }
        .burger-btn {
          display: none;
          background: none;
          border: 2px solid rgba(250,223,210,0.4);
          border-radius: 8px;
          padding: 8px 10px;
          cursor: pointer;
          flex-direction: column;
          gap: 5px;
        }
        .burger-btn span {
          display: block;
          width: 22px;
          height: 2px;
          background: #FADFD2;
          border-radius: 2px;
          transition: all 0.3s;
        }
        .service-card {
          background: linear-gradient(135deg, rgba(89,82,156,0.15) 0%, rgba(2,39,58,0.4) 100%);
          border: 1px solid rgba(198,222,207,0.15);
          border-radius: 20px;
          padding: 32px 28px;
          transition: all 0.4s ease;
          backdrop-filter: blur(10px);
          cursor: default;
          animation: fadeUp 0.6s ease both;
        }
        .service-card:hover {
          transform: translateY(-8px);
          border-color: rgba(198,222,207,0.4);
          background: linear-gradient(135deg, rgba(89,82,156,0.25) 0%, rgba(2,39,58,0.6) 100%);
          box-shadow: 0 20px 50px rgba(89,82,156,0.3);
        }
        .project-card {
          background: linear-gradient(135deg, rgba(89,82,156,0.2) 0%, rgba(2,39,58,0.5) 100%);
          border: 1px solid rgba(222,190,239,0.2);
          border-radius: 24px;
          overflow: hidden;
          transition: all 0.4s;
          backdrop-filter: blur(10px);
          max-width: 700px;
          margin: 0 auto;
        }
        .project-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 30px 60px rgba(89,82,156,0.35);
          border-color: rgba(222,190,239,0.5);
        }
        .cta-btn {
          display: inline-block;
          padding: 14px 36px;
          border-radius: 40px;
          font-family: 'Orbitron', monospace;
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          cursor: pointer;
          border: none;
          transition: all 0.3s;
          text-decoration: none;
        }
        .cta-primary {
          background: linear-gradient(135deg, #59529C, #DEBEEF);
          color: #0a0820;
          box-shadow: 0 8px 30px rgba(89,82,156,0.5);
        }
        .cta-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 40px rgba(89,82,156,0.7);
        }
        .cta-outline {
          background: transparent;
          color: #C6DECF;
          border: 2px solid rgba(198,222,207,0.5);
        }
        .cta-outline:hover {
          background: rgba(198,222,207,0.1);
          border-color: #C6DECF;
          transform: translateY(-2px);
        }
        .contact-input {
          width: 100%;
          padding: 14px 18px;
          background: rgba(89,82,156,0.1);
          border: 1px solid rgba(198,222,207,0.2);
          border-radius: 12px;
          color: #FDFAF1;
          font-family: 'Sora', sans-serif;
          font-size: 0.95rem;
          outline: none;
          transition: border 0.3s;
        }
        .contact-input:focus {
          border-color: rgba(198,222,207,0.6);
          background: rgba(89,82,156,0.2);
        }
        .contact-input::placeholder { color: rgba(253,250,241,0.4); }
        .section-label {
          font-family: 'Orbitron', monospace;
          font-size: 0.7rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #C6DECF;
          margin-bottom: 12px;
          opacity: 0.8;
        }
        .section-title {
          font-family: 'Orbitron', monospace;
          font-size: clamp(1.8rem, 4vw, 3rem);
          font-weight: 800;
          background: linear-gradient(135deg, #FDFAF1 0%, #DEBEEF 50%, #C6DECF 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 16px;
        }
        .divider {
          width: 60px;
          height: 3px;
          background: linear-gradient(90deg, #59529C, #C6DECF);
          border-radius: 2px;
          margin: 0 auto 48px;
        }
        @media (max-width: 768px) {
          .burger-btn { display: flex; }
          .desktop-nav { display: none !important; }
          .mobile-nav {
            position: absolute;
            top: 100%;
            left: 0; right: 0;
            background: rgba(10,8,32,0.98);
            backdrop-filter: blur(20px);
            border-bottom: 1px solid rgba(198,222,207,0.15);
            padding: 16px;
            display: flex;
            flex-direction: column;
            gap: 8px;
            z-index: 100;
          }
          .services-grid { grid-template-columns: 1fr !important; }
          .hero-orb-area { display: none; }
        }
      `}</style>

      <Stars />
      <NebulaOrbs />

      {/* NAVBAR */}
      <nav style={{ position: "sticky", top: 0, zIndex: 50, backdropFilter: "blur(20px)", background: "rgba(10,8,32,0.7)", borderBottom: "1px solid rgba(198,222,207,0.1)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", height: 70, position: "relative" }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
            <img src={LOGO_URL} alt="ORBYTE Logo" style={{ height: 48, width: 48, objectFit: "contain", borderRadius: 10 }} />
          </div>

          {/* Company Name - Center */}
          <div style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", textAlign: "center" }}>
            <span style={{ fontFamily: "'Orbitron', monospace", fontWeight: 800, fontSize: "clamp(0.9rem, 2vw, 1.2rem)", background: "linear-gradient(135deg, #FDFAF1, #DEBEEF, #C6DECF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", letterSpacing: "0.08em", whiteSpace: "nowrap" }}>
              ORBYTE Technologies
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="desktop-nav" style={{ marginLeft: "auto", display: "flex", gap: 4 }}>
            {NAV_LINKS.map((link) => (
              <button key={link} className={`nav-link${activeSection === link ? " active" : ""}`} onClick={() => scrollTo(link)}>
                {link}
              </button>
            ))}
          </div>

          {/* Burger */}
          <button className="burger-btn" style={{ marginLeft: "auto" }} onClick={() => setMenuOpen(!menuOpen)}>
            <span style={menuOpen ? { transform: "rotate(45deg) translate(5px,5px)" } : {}} />
            <span style={menuOpen ? { opacity: 0 } : {}} />
            <span style={menuOpen ? { transform: "rotate(-45deg) translate(5px,-5px)" } : {}} />
          </button>

          {/* Mobile Menu */}
          {menuOpen && (
            <div className="mobile-nav">
              {NAV_LINKS.map((link) => (
                <button key={link} className="nav-link" onClick={() => scrollTo(link)} style={{ textAlign: "left", width: "100%" }}>
                  {link}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* HERO */}
      <section style={{ minHeight: "92vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", zIndex: 1, padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 60 }}>
          <div style={{ maxWidth: 580, animation: "fadeUp 0.9s ease both" }}>
            <div style={{ display: "inline-block", padding: "6px 18px", borderRadius: 30, background: "rgba(89,82,156,0.25)", border: "1px solid rgba(89,82,156,0.5)", marginBottom: 24 }}>
              <span style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.65rem", letterSpacing: "0.2em", color: "#DEBEEF", textTransform: "uppercase" }}>✦ Innovate · Build · Elevate</span>
            </div>
            <h1 style={{ fontFamily: "'Orbitron', monospace", fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3.8rem)", lineHeight: 1.15, marginBottom: 24 }}>
              <span style={{ background: "linear-gradient(135deg, #FDFAF1 30%, #FADFD2 70%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Powering</span>
              <br />
              <span style={{ background: "linear-gradient(135deg, #DEBEEF, #59529C)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Digital Futures</span>
            </h1>
            <p style={{ fontFamily: "'Sora', sans-serif", fontSize: "1.05rem", lineHeight: 1.7, color: "rgba(253,250,241,0.7)", marginBottom: 36, maxWidth: 480 }}>
              At ORBYTE Technologies, we transform ideas into powerful digital solutions—blending fresh talent, modern tech, and creative thinking to build what matters.
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <button className="cta-btn cta-primary" onClick={() => scrollTo("Services")}>Explore Services</button>
              <button className="cta-btn cta-outline" onClick={() => scrollTo("Contact")}>Get In Touch</button>
            </div>
          </div>

          {/* Orbital visual */}
          <div className="hero-orb-area" style={{ position: "relative", width: 280, height: 280, flexShrink: 0, animation: "float 6s ease-in-out infinite" }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle, rgba(89,82,156,0.6) 0%, rgba(2,39,58,0.2) 70%)", boxShadow: "0 0 60px rgba(89,82,156,0.5), inset 0 0 60px rgba(198,222,207,0.1)" }} />
            <div style={{ position: "absolute", inset: -30, borderRadius: "50%", border: "1px solid rgba(198,222,207,0.15)" }} />
            <div style={{ position: "absolute", inset: -60, borderRadius: "50%", border: "1px solid rgba(89,82,156,0.1)" }} />
            <img src={LOGO_URL} alt="ORBYTE" style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 100, height: 100, objectFit: "contain" }} />
            {/* Orbiting dot */}
            <div style={{ position: "absolute", top: "50%", left: "50%", width: 0, height: 0 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#C6DECF", boxShadow: "0 0 12px #C6DECF", animation: "orbit 4s linear infinite", marginLeft: -5, marginTop: -5 }} />
            </div>
            <div style={{ position: "absolute", top: "50%", left: "50%", width: 0, height: 0 }}>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#DEBEEF", boxShadow: "0 0 10px #DEBEEF", animation: "orbit 7s linear infinite reverse", marginLeft: -3.5, marginTop: -3.5 }} />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section ref={sectionRefs.About} id="About" style={{ position: "relative", zIndex: 1, padding: "100px 24px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <p className="section-label">Who We Are</p>
          <h2 className="section-title">About ORBYTE Technologies</h2>
          <div className="divider" />
          <div style={{ background: "linear-gradient(135deg, rgba(89,82,156,0.12), rgba(2,39,58,0.4))", border: "1px solid rgba(198,222,207,0.12)", borderRadius: 28, padding: "48px 40px", backdropFilter: "blur(10px)", textAlign: "left" }}>
            {[
              "At ORBYTE Technologies, we are passionate about transforming ideas into powerful digital solutions. As a dynamic team driven by fresh talent, we bring new perspectives, creativity, and modern technological expertise to every project we undertake.",
              "We specialize in delivering high-quality, scalable, and innovative software tailored to meet the evolving needs of modern businesses. Founded with a vision to empower organizations through technology, our team combines enthusiasm, continuous learning, and strategic thinking to build solutions that deliver real results.",
              "From web and mobile application development to custom software and cloud-based systems, we ensure every project is crafted with precision, performance, and the latest industry trends in mind.",
              "Being a team of passionate freshers, we are highly adaptable, dedicated, and committed to exceeding client expectations through innovation, transparency, and consistent support.",
              "Our goal is not just to develop software, but to create impactful solutions that help businesses grow, compete, and succeed in the digital world.",
            ].map((p, i) => (
              <p key={i} style={{ fontFamily: "'Sora', sans-serif", fontSize: "1rem", lineHeight: 1.8, color: "rgba(253,250,241,0.75)", marginBottom: i < 4 ? 20 : 0 }}>{p}</p>
            ))}
            <div style={{ marginTop: 32, paddingTop: 28, borderTop: "1px solid rgba(198,222,207,0.15)", textAlign: "center" }}>
              <p style={{ fontFamily: "'Orbitron', monospace", fontSize: "1rem", fontWeight: 600, background: "linear-gradient(135deg, #DEBEEF, #C6DECF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", letterSpacing: "0.05em" }}>
                At ORBYTE Technologies, fresh ideas meet excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section ref={sectionRefs.Services} id="Services" style={{ position: "relative", zIndex: 1, padding: "100px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center" }}>
            <p className="section-label">What We Do</p>
            <h2 className="section-title">Our Services</h2>
            <div className="divider" />
            <p style={{ fontFamily: "'Sora', sans-serif", fontSize: "1rem", color: "rgba(253,250,241,0.6)", maxWidth: 600, margin: "0 auto 56px", lineHeight: 1.7 }}>
              End-to-end digital solutions powered by a young and energetic team committed to innovation and continuous improvement.
            </p>
          </div>
          <div className="services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {SERVICES.map((s, i) => (
              <div key={i} className="service-card" style={{ animationDelay: `${i * 0.1}s` }}>
                <div style={{ fontSize: "2.2rem", marginBottom: 16 }}>{s.icon}</div>
                <h3 style={{ fontFamily: "'Orbitron', monospace", fontWeight: 700, fontSize: "1rem", color: "#DEBEEF", marginBottom: 12, letterSpacing: "0.04em" }}>{s.title}</h3>
                <p style={{ fontFamily: "'Sora', sans-serif", fontSize: "0.9rem", lineHeight: 1.7, color: "rgba(253,250,241,0.65)" }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section ref={sectionRefs.Projects} id="Projects" style={{ position: "relative", zIndex: 1, padding: "100px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center" }}>
            <p className="section-label">Our Work</p>
            <h2 className="section-title">Projects</h2>
            <div className="divider" />
          </div>
          <div className="project-card">
            <div style={{ position: "relative", overflow: "hidden" }}>
              <img src={PROJECT_IMG} alt="Gem Ventures" style={{ width: "100%", height: 300, objectFit: "cover", display: "block", filter: "brightness(0.9)" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 50%, rgba(2,39,58,0.95) 100%)" }} />
              <div style={{ position: "absolute", bottom: 20, left: 24, right: 24 }}>
                <span style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.65rem", letterSpacing: "0.2em", color: "#C6DECF", textTransform: "uppercase", background: "rgba(198,222,207,0.15)", padding: "4px 12px", borderRadius: 20, border: "1px solid rgba(198,222,207,0.3)" }}>Web Development</span>
              </div>
            </div>
            <div style={{ padding: "32px 36px 36px" }}>
              <h3 style={{ fontFamily: "'Orbitron', monospace", fontWeight: 700, fontSize: "1.25rem", color: "#FDFAF1", marginBottom: 12, letterSpacing: "0.04em" }}>Gem Ventures</h3>
              <p style={{ fontFamily: "'Sora', sans-serif", fontSize: "0.95rem", lineHeight: 1.7, color: "rgba(253,250,241,0.7)", marginBottom: 24 }}>
                Developed a modern and responsive business website for Gem Ventures, showcasing their services and real estate offerings. Focused on clean UI, smooth navigation, and optimized performance to enhance user experience.
              </p>
              <a href="https://www-gemventures.vercel.app" target="_blank" rel="noopener noreferrer" className="cta-btn cta-primary" style={{ fontSize: "0.78rem" }}>
                View Live Site ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section ref={sectionRefs.Contact} id="Contact" style={{ position: "relative", zIndex: 1, padding: "100px 24px 120px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", textAlign: "center" }}>
          <p className="section-label">Get In Touch</p>
          <h2 className="section-title">Contact Us</h2>
          <div className="divider" />
          <p style={{ fontFamily: "'Sora', sans-serif", fontSize: "1rem", color: "rgba(253,250,241,0.6)", marginBottom: 48, lineHeight: 1.7 }}>
            Ready to launch your next digital project? We'd love to hear from you.
          </p>

          {/* Contact Info Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20, marginBottom: 48 }}>
            {/* Phone */}
            <a href="tel:8610905049" style={{ textDecoration: "none" }}>
              <div style={{ background: "linear-gradient(135deg, rgba(89,82,156,0.2), rgba(2,39,58,0.5))", border: "1px solid rgba(198,222,207,0.15)", borderRadius: 20, padding: "28px 24px", backdropFilter: "blur(10px)", transition: "all 0.3s", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(198,222,207,0.45)"; e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = "0 20px 40px rgba(89,82,156,0.3)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(198,222,207,0.15)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{ width: 52, height: 52, borderRadius: "50%", background: "linear-gradient(135deg, #59529C, #DEBEEF)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 24px rgba(89,82,156,0.5)", flexShrink: 0 }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.21 2.2z" fill="#0a0820"/>
                  </svg>
                </div>
                <div>
                  <p style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.65rem", letterSpacing: "0.2em", color: "#C6DECF", textTransform: "uppercase", marginBottom: 6, opacity: 0.8 }}>Phone</p>
                  <p style={{ fontFamily: "'Sora', sans-serif", fontSize: "1rem", fontWeight: 600, color: "#FDFAF1", letterSpacing: "0.05em" }}>+91 86109 05049</p>
                </div>
              </div>
            </a>

            {/* Email */}
            <a href="mailto:orbytetechnology1@gmail.com" style={{ textDecoration: "none" }}>
              <div style={{ background: "linear-gradient(135deg, rgba(89,82,156,0.2), rgba(2,39,58,0.5))", border: "1px solid rgba(198,222,207,0.15)", borderRadius: 20, padding: "28px 24px", backdropFilter: "blur(10px)", transition: "all 0.3s", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(222,190,239,0.45)"; e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = "0 20px 40px rgba(89,82,156,0.3)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(198,222,207,0.15)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{ width: 52, height: 52, borderRadius: "50%", background: "linear-gradient(135deg, #DEBEEF, #59529C)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 24px rgba(222,190,239,0.4)", flexShrink: 0 }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="#0a0820"/>
                  </svg>
                </div>
                <div>
                  <p style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.65rem", letterSpacing: "0.2em", color: "#DEBEEF", textTransform: "uppercase", marginBottom: 6, opacity: 0.8 }}>Email</p>
                  <p style={{ fontFamily: "'Sora', sans-serif", fontSize: "0.85rem", fontWeight: 600, color: "#FDFAF1", wordBreak: "break-all" }}>orbytetechnology1@gmail.com</p>
                </div>
              </div>
            </a>

            {/* Location */}
            <a href="https://maps.google.com/?q=Tiruchirappalli,Tamil+Nadu,India" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
              <div style={{ background: "linear-gradient(135deg, rgba(89,82,156,0.2), rgba(2,39,58,0.5))", border: "1px solid rgba(198,222,207,0.15)", borderRadius: 20, padding: "28px 24px", backdropFilter: "blur(10px)", transition: "all 0.3s", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(198,222,207,0.45)"; e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = "0 20px 40px rgba(89,82,156,0.3)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(198,222,207,0.15)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{ width: 52, height: 52, borderRadius: "50%", background: "linear-gradient(135deg, #C6DECF, #59529C)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 24px rgba(198,222,207,0.35)", flexShrink: 0 }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" fill="#0a0820"/>
                  </svg>
                </div>
                <div>
                  <p style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.65rem", letterSpacing: "0.2em", color: "#C6DECF", textTransform: "uppercase", marginBottom: 6, opacity: 0.8 }}>Location</p>
                  <p style={{ fontFamily: "'Sora', sans-serif", fontSize: "0.95rem", fontWeight: 600, color: "#FDFAF1" }}>Tiruchirappalli</p>
                  <p style={{ fontFamily: "'Sora', sans-serif", fontSize: "0.8rem", color: "rgba(253,250,241,0.55)", marginTop: 2 }}>Tamil Nadu, India</p>
                </div>
              </div>
            </a>
          </div>

          {/* Contact Form */}
          <div style={{ background: "linear-gradient(135deg, rgba(89,82,156,0.15), rgba(2,39,58,0.5))", border: "1px solid rgba(198,222,207,0.15)", borderRadius: 28, padding: "44px 40px", backdropFilter: "blur(10px)" }}>
            <p style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.75rem", letterSpacing: "0.2em", color: "#DEBEEF", textTransform: "uppercase", marginBottom: 28, opacity: 0.9 }}>✦ Send Us a Message</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <input className="contact-input" type="text" placeholder="Your Name" />
              <input className="contact-input" type="email" placeholder="Your Email" />
              <input className="contact-input" type="text" placeholder="Subject" />
              <textarea className="contact-input" rows={5} placeholder="Your Message" style={{ resize: "vertical" }} />
              <button className="cta-btn cta-primary" style={{ width: "100%", marginTop: 8 }}>
                Send Message ✦
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ position: "relative", zIndex: 1, borderTop: "1px solid rgba(198,222,207,0.1)", padding: "32px 24px", textAlign: "center" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 12 }}>
          <img src={LOGO_URL} alt="ORBYTE" style={{ height: 28, width: 28, objectFit: "contain" }} />
          <span style={{ fontFamily: "'Orbitron', monospace", fontWeight: 700, fontSize: "0.85rem", color: "#DEBEEF", letterSpacing: "0.08em" }}>ORBYTE Technologies</span>
        </div>
        <p style={{ fontFamily: "'Sora', sans-serif", fontSize: "0.8rem", color: "rgba(253,250,241,0.35)", letterSpacing: "0.05em" }}>
          © 2025 ORBYTE Technologies. All rights reserved. · Fresh ideas meet excellence.
        </p>
      </footer>
    </div>
  );
}
