"use client";

import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from "react";

export default function Home() {
  const pageRef = useRef<HTMLElement>(null);
  const codePreviewRef = useRef<HTMLElement>(null);
  const [buildStep, setBuildStep] = useState(0);
  const [buildProgress, setBuildProgress] = useState(0);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const revealElements = root.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 },
    );

    revealElements.forEach((element) => observer.observe(element));

    const cursor = root.querySelector<HTMLElement>(".cursor");
    const cursorDot = root.querySelector<HTMLElement>(".cursor-dot");
    let frame = 0;
    let x = -100;
    let y = -100;

    const moveCursor = (event: MouseEvent) => {
      x = event.clientX;
      y = event.clientY;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (cursor) {
          cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        }
        if (cursorDot) {
          cursorDot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        }
        root.style.setProperty("--mouse-x", `${x}px`);
        root.style.setProperty("--mouse-y", `${y}px`);
      });
    };

    window.addEventListener("mousemove", moveCursor);

    const updateBuildStep = () => {
      const stage = codePreviewRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const triggerLine = window.innerHeight * 0.52;
      const usableRange = Math.max(1, rect.height - window.innerHeight * 0.52);
      const progress = Math.max(
        0,
        Math.min(1, (triggerLine - rect.top) / usableRange),
      );
      const nextStep = Math.min(6, Math.floor(progress * 7));
      setBuildStep(nextStep);
      setBuildProgress(progress);
    };

    let scrollFrame = 0;
    const scheduleBuildUpdate = () => {
      cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(updateBuildStep);
    };

    updateBuildStep();
    window.addEventListener("scroll", scheduleBuildUpdate, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("scroll", scheduleBuildUpdate);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(scrollFrame);
    };
  }, []);

  const tiltCard = (event: ReactMouseEvent<HTMLElement>) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--rotate-x", `${y * -7}deg`);
    card.style.setProperty("--rotate-y", `${x * 7}deg`);
  };

  const resetTilt = (event: ReactMouseEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--rotate-x", "0deg");
    event.currentTarget.style.setProperty("--rotate-y", "0deg");
  };

  const buildCode = [
    `class BookingScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {`,
    `    return Scaffold(
      body: BookingView(
        hotel: "Ocean Suite",
        rooms: 2,
        dates: "18 — 21",`,
    `        onConfirm: openPayment,
      ),
    );
  }`,
    `  void openPayment() {
    PaymentGateway.checkout(
      amount: calculateTotal(),
      onSuccess: showConfirmation,
    );
  }`,
  ];

  const fullBuildCode = buildCode.join("\n");
  const visibleCodeLength = Math.floor(fullBuildCode.length * buildProgress);

  return (
    <main className="portfolio-shell" ref={pageRef}>
      <div className="cursor" aria-hidden="true" />
      <div className="cursor-dot" aria-hidden="true" />

      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Back to top">
          NIZX
        </a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a className="nav-contact" href="mailto:nizamji100@gmail.com">
            Contact <span>↗</span>
          </a>
        </div>
      </nav>

      <section id="top" className="hero">
        <p className="eyebrow hero-eyebrow" data-reveal>
          <span className="status-dot" /> Available
          <span className="availability-options">
            Freelance · Part-time · Contract
          </span>
        </p>
        <div className="hero-title" data-reveal>
          <h1>
            Software engineer.
            <br />
            <span>Building what matters.</span>
          </h1>
        </div>
        <div className="hero-footer">
          <div className="hero-profile" data-reveal>
            <strong>Nijamuddin Ansari</strong>
            <p>Web, Android, iOS</p>
            <p>Giridih, India · 3+ years</p>
          </div>
          <a
            className="circle-link"
            href="#work"
            aria-label="Explore selected work"
            data-reveal
          >
            <span>Explore</span>
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <div className="marquee" aria-label="Skills">
        <div className="marquee-track">
          {[0, 1, 2, 3].map((copy) => (
            <div className="marquee-copy" key={copy} aria-hidden={copy !== 0}>
              <span>Web applications</span>
              <b>✦</b>
              <span>Android &amp; iOS apps</span>
              <b>✦</b>
              <span>Booking platforms</span>
              <b>✦</b>
              <span>Secure payments</span>
              <b>✦</b>
              <span>Live tracking</span>
              <b>✦</b>
              <span>Business dashboards</span>
              <b>✦</b>
              <span>Cloud deployment</span>
              <b>✦</b>
            </div>
          ))}
        </div>
      </div>

      <section className="numbers-section" aria-label="Experience highlights">
        {[
          ["3+", "Years of experience"],
          ["6+", "Portfolio projects"],
          ["10+", "Critical feature releases"],
          ["2", "Mobile & web platforms"],
        ].map(([value, label]) => (
          <div className="number-card" data-reveal key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </section>

      <section
        className={`code-preview build-phase-${buildStep}`}
        ref={codePreviewRef}
        aria-label="Code transforming into a mobile application"
      >
        <div className="code-preview-header" data-reveal>
          <p className="eyebrow">NIZXCORE / Live build</p>
          <span>
            0{buildStep + 1} / 07 ·{" "}
            {
              ["Navbar", "Card", "Theme", "Image", "Name", "Details", "Action"][
                buildStep
              ]
            }
          </span>
        </div>
        <div className="code-preview-stage" data-reveal>
          <div className="code-panel">
            <div className="code-panel-bar">
              <span>
                <i />
                <i />
                <i />
              </span>
              <b>booking_screen.dart</b>
            </div>
            <pre aria-label="Flutter code writing as you scroll">
              <code>{fullBuildCode.slice(0, visibleCodeLength)}</code>
            </pre>
            <div className="code-progress">
              <span
                style={{
                  background: `linear-gradient(90deg, var(--accent) ${buildProgress * 100}%, rgba(241,239,232,.12) ${buildProgress * 100}%)`,
                }}
              />
              <b>
                {
                  [
                    "Building navbar",
                    "Creating card",
                    "Applying theme",
                    "Loading image",
                    "Adding name",
                    "Adding stay details",
                    "Adding action",
                  ][buildStep]
                }
              </b>
            </div>
          </div>

          <div className="preview-beam" aria-hidden="true">
            <span />
          </div>

          <div
            className={`phone-preview phone-phase-${buildStep}`}
            aria-label="Mobile app preview"
          >
            <div className="phone-speaker" />
            <div className="phone-screen">
              <div className="phone-status">
                <span>9:41</span>
                <span>● ◔ ▰</span>
              </div>
              {buildStep >= 0 && (
                <div className="phone-appbar phone-ui-item" data-order="1">
                  <span>‹</span>
                  <strong>Stay booking</strong>
                  <span>♡</span>
                </div>
              )}
              {buildStep >= 1 && (
                <div
                  className={`phone-stay-card phone-card-phase-${buildStep}`}
                >
                  {buildStep >= 3 && (
                    <div className="phone-hotel-image">
                      <span className="hotel-image-placeholder" />
                    </div>
                  )}
                  {buildStep >= 4 && (
                    <div className="hotel-name">
                      <strong>Ocean Suite</strong>
                      <span>Kolkata, India</span>
                    </div>
                  )}
                </div>
              )}
              {buildStep >= 5 && (
                <div className="hotel-details phone-ui-item" data-order="6">
                  <div>
                    <span>Check in</span>
                    <strong>18 Oct</strong>
                  </div>
                  <div>
                    <span>Stay</span>
                    <strong>3 nights</strong>
                  </div>
                  <div>
                    <span>Guests</span>
                    <strong>2 adults</strong>
                  </div>
                </div>
              )}
              {buildStep >= 6 && (
                <button
                  type="button"
                  className="phone-primary phone-ui-item"
                  data-order="7"
                >
                  Reserve your stay
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="work-section">
        <div className="section-heading">
          <p className="eyebrow" data-reveal>
            Selected projects
          </p>
          <p className="count">01—06</p>
        </div>
        <div className="project-grid">
          {[
            [
              "01",
              "Kardo",
              "Badminton tournament platform",
              "https://kardo-app.com/",
            ],
            [
              "02",
              "Eisaku",
              "Logistics management system",
              "https://eisaku.co.in/",
            ],
            ["03", "OnHousing", "Multi-service booking app", ""],
            [
              "04",
              "Crosswind",
              "Kids learning platform",
              "https://crosswindeducation.com/",
            ],
            [
              "05",
              "BookingRoute",
              "Hotel booking system",
              "https://bookingroute.com/",
            ],
            [
              "06",
              "Rivago Infotech",
              "Recruitment platform",
              "https://www.rivagoinfotech.com/",
            ],
          ].map(([number, title, category, url]) => (
            <article
              className="project-card"
              key={number}
              data-reveal
              onMouseMove={tiltCard}
              onMouseLeave={resetTilt}
            >
              <div className="project-visual">
                <span className="project-number">{number}</span>
                <div className="project-browser" aria-hidden="true">
                  <div className="browser-bar">
                    <span className="browser-dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="browser-domain">
                      {number === "02"
                        ? "eisaku.co.in"
                        : number === "04"
                          ? "crosswindeducation.com"
                          : number === "06"
                            ? "rivagoinfotech.com"
                            : "nizx.product"}
                    </span>
                  </div>
                  <div className="browser-screen">
                    {number === "02" && (
                      <>
                        <div className="preview-nav">
                          <strong>EISAKU</strong>
                          <span>
                            Services&nbsp;&nbsp; About&nbsp;&nbsp; Contact
                          </span>
                        </div>
                        <div className="preview-copy">
                          <small>LOGISTICS, MADE SIMPLE</small>
                          <strong>
                            Diversified solutions.
                            <br />
                            Simplified logistics.
                          </strong>
                        </div>
                        <span className="preview-cta">Get a quote</span>
                      </>
                    )}
                    {number === "04" && (
                      <>
                        <div className="preview-nav crosswind-nav">
                          <strong>CROSSWIND</strong>
                          <span>
                            Courses&nbsp;&nbsp; Events&nbsp;&nbsp; Franchise
                          </span>
                        </div>
                        <div className="crosswind-preview">
                          <small>LEARN. GROW. EXCEL.</small>
                          <strong>
                            Make every mind
                            <br />a genius.
                          </strong>
                        </div>
                        <div className="preview-course-cards">
                          <i />
                          <i />
                          <i />
                        </div>
                      </>
                    )}
                    {number === "06" && (
                      <>
                        <div className="preview-nav rivago-nav">
                          <strong>RIVAGO</strong>
                          <span>
                            Talent&nbsp;&nbsp; Services&nbsp;&nbsp; Jobs
                          </span>
                        </div>
                        <div className="rivago-preview">
                          <small>GLOBAL TALENT SOLUTIONS</small>
                          <strong>
                            Talent solutions,
                            <br />
                            easily accessible.
                          </strong>
                        </div>
                        <div className="talent-orb">
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                        </div>
                      </>
                    )}
                    {["01", "03", "05"].includes(number) && (
                      <>
                        {number === "01" && (
                          <div className="kardo-preview">
                            <div className="kardo-score">
                              <span>COURT 03 · LIVE</span>
                              <strong>
                                21 <i>:</i> 18
                              </strong>
                              <small>
                                R. KUMAR <b>VS</b> A. SINGH
                              </small>
                            </div>
                            <div className="kardo-court">
                              <span />
                              <i />
                              <b />
                              <em />
                            </div>
                          </div>
                        )}
                        {number === "03" && (
                          <div className="housing-preview">
                            <div className="housing-brand">
                              <strong>OnHousing</strong>
                              <span>One app. Every journey.</span>
                            </div>
                            <div className="housing-photo housing-photo-main">
                              <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M3 20V8l9-5 9 5v12M7 20v-7h10v7M7 13h10M12 3v17" />
                              </svg>
                              <span>Hotel stay</span>
                            </div>
                            <div className="housing-photo housing-photo-cab">
                              <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M5 16l2-6h10l2 6M3 16h18v3H3v-3ZM7 19v2M17 19v2M7 10l2-3h6l2 3" />
                              </svg>
                              <span>Cab</span>
                            </div>
                            <div className="housing-photo housing-photo-bus">
                              <svg viewBox="0 0 24 24" aria-hidden="true">
                                <rect
                                  x="4"
                                  y="3"
                                  width="16"
                                  height="14"
                                  rx="3"
                                />
                                <path d="M4 9h16M9 17v4M15 17v4M7 13h2M15 13h2" />
                              </svg>
                              <span>Bus</span>
                            </div>
                            <div className="housing-service-strip">
                              <span>
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                  <path d="M3 18l6-10 4 6 3-4 5 8H3Z" />
                                </svg>
                                Land
                              </span>
                              <span>
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                  <path d="M4 20V7l8-4 8 4v13M8 20v-6h8v6M8 10h8" />
                                </svg>
                                Hotel
                              </span>
                              <span>
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                  <path d="M5 16l2-6h10l2 6M3 16h18v3H3v-3ZM7 19v2M17 19v2" />
                                </svg>
                                Cab
                              </span>
                              <span>
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                  <path d="M4 9h16l-1 11H5L4 9ZM8 9V6a4 4 0 0 1 8 0v3" />
                                </svg>
                                Shop
                              </span>
                              <span>
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                  <rect
                                    x="4"
                                    y="3"
                                    width="16"
                                    height="14"
                                    rx="3"
                                  />
                                  <path d="M4 9h16M9 17v4M15 17v4" />
                                </svg>
                                Bus
                              </span>
                            </div>
                          </div>
                        )}
                        {number === "05" && (
                          <div className="booking-preview">
                            <div className="booking-topline">
                              <strong>BOOKINGROUTE</strong>
                              <span>☰</span>
                            </div>
                            <div className="booking-destination">
                              <div className="destination-image" />
                              <div className="destination-copy">
                                <small>EXPLORE THE EAST</small>
                                <strong>Bishnupur</strong>
                                <span>Culture · Nature · Heritage</span>
                              </div>
                            </div>
                            <div className="booking-search">
                              <span>Check-in</span>
                              <span>Guests</span>
                              <b>Explore</b>
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
                {url ? (
                  <a
                    className="view-project"
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit live project ↗
                  </a>
                ) : (
                  <span className="view-project">Project case study</span>
                )}
              </div>
              <div className="project-meta">
                <h2>{title}</h2>
                <p>{category}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="services" className="services-section">
        <div className="section-heading">
          <p className="eyebrow" data-reveal>
            What I build
          </p>
          <p className="count">01—04</p>
        </div>
        <div className="services-grid">
          {[
            [
              "01",
              "Web applications",
              "MERN · Next.js · React",
              "Secure dashboards, marketplaces and responsive business platforms built for real users.",
              "01",
            ],
            [
              "02",
              "Mobile applications",
              "Flutter · Android · iOS",
              "Cross-platform apps with clean state management, real-time features and reliable payment flows.",
              "02",
            ],
            [
              "03",
              "API & backend",
              "Node.js · REST · WebSocket",
              "Scalable APIs, role-based access, authentication, database architecture and real-time communication.",
              "03",
            ],
            [
              "04",
              "Cloud & deployment",
              "AWS · VPS · Firebase · NGINX",
              "Server setup, cloud hosting, SSL, CI/CD, monitoring, bug fixing and production maintenance.",
              "04",
            ],
          ].map(([number, title, stack, description, label]) => (
            <article className="service-card" data-reveal key={number}>
              <div className="service-top">
                <span className="service-index" aria-hidden="true">
                  {label}
                </span>
              </div>
              <div
                className={`service-illustration service-illustration-${number}`}
                aria-hidden="true"
              >
                {number === "01" && (
                  <svg viewBox="0 0 180 125" fill="none">
                    <rect x="13" y="12" width="154" height="101" rx="8" />
                    <path d="M13 34H167" />
                    <circle cx="25" cy="23" r="3" />
                    <circle cx="36" cy="23" r="3" />
                    <rect x="25" y="47" width="38" height="52" rx="3" />
                    <rect x="74" y="47" width="80" height="14" rx="3" />
                    <rect x="74" y="71" width="35" height="28" rx="3" />
                    <rect x="119" y="71" width="35" height="28" rx="3" />
                  </svg>
                )}
                {number === "02" && (
                  <svg viewBox="0 0 180 125" fill="none">
                    <rect x="64" y="5" width="52" height="115" rx="10" />
                    <rect x="71" y="17" width="38" height="88" rx="4" />
                    <circle cx="90" cy="111" r="3" />
                    <path d="M82 11H98" />
                    <rect x="79" y="32" width="22" height="22" rx="11" />
                    <path d="M79 66H101M79 76H101M79 86H93" />
                  </svg>
                )}
                {number === "03" && (
                  <svg viewBox="0 0 180 125" fill="none">
                    <rect x="76" y="48" width="28" height="28" rx="5" />
                    <circle cx="27" cy="62" r="14" />
                    <circle cx="153" cy="62" r="14" />
                    <circle cx="90" cy="18" r="14" />
                    <circle cx="90" cy="107" r="14" />
                    <path d="M41 62H76M104 62H139M90 32V48M90 76V93" />
                    <path d="M37 52L66 58M114 66L143 72M82 32L84 48M96 76L98 93" />
                  </svg>
                )}
                {number === "04" && (
                  <svg viewBox="0 0 180 125" fill="none">
                    <path d="M35 88H145V106H35V88Z" />
                    <rect x="47" y="64" width="86" height="24" rx="4" />
                    <rect x="58" y="40" width="64" height="24" rx="4" />
                    <circle cx="90" cy="52" r="6" />
                    <circle cx="64" cy="76" r="4" />
                    <circle cx="116" cy="76" r="4" />
                    <circle cx="90" cy="97" r="4" />
                    <path d="M90 58V64M68 76H112M90 88V93M58 97H82M98 97H122" />
                  </svg>
                )}
              </div>
              <div className="service-content">
                <p className="service-stack">{stack}</p>
                <h2>{title}</h2>
                <p>{description}</p>
                <a href="mailto:nizamji100@gmail.com">
                  Discuss a project <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="about-section">
        <p className="eyebrow" data-reveal>
          About
        </p>
        <div data-reveal>
          <h2>
            I build complete systems, from the first API to the deployed
            product.
          </h2>
          <p className="about-copy">
            I am a Full Stack Developer at Web Idea Solution LLP, where I build
            and maintain scalable web and Android applications. My work spans
            Flutter, the MERN stack, payment gateways, RBAC, real-time systems
            and cloud deployment. I enjoy refactoring complex logic into
            reliable, maintainable code.
          </p>
          <div className="skill-chips" aria-label="Technical skills">
            <span>JavaScript</span>
            <span>TypeScript</span>
            <span>Dart</span>
            <span>React</span>
            <span>Next.js</span>
            <span>Node.js</span>
            <span>Flutter</span>
            <span>MongoDB</span>
            <span>AWS</span>
            <span>Firebase</span>
            <span>Supabase</span>
            <span>PostgreSQL</span>
            <span>Docker</span>
            <span>Redis</span>
            <span>GitHub Actions</span>
            <span>WebSocket</span>
            <span>Stripe</span>
            <span>RazorPay</span>
            <span>NGINX</span>
            <span>Apache</span>
            <span>PM2</span>
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-main" data-reveal>
          <p>Have a project in mind?</p>
          <a className="talk-link" href="mailto:nizamji100@gmail.com">
            Let&apos;s talk <span>↗</span>
          </a>
        </div>
        <div className="social-row" data-reveal aria-label="Social profiles">
          <a
            href="https://www.linkedin.com/in/nijamuddinansari"
            target="_blank"
            rel="noreferrer"
          >
            <span>LinkedIn</span>
            <b>↗</b>
          </a>
          <a
            href="https://github.com/nizxcoder"
            target="_blank"
            rel="noreferrer"
          >
            <span>GitHub</span>
            <b>↗</b>
          </a>
          <a href="https://wa.me/919798425933" target="_blank" rel="noreferrer">
            <span>WhatsApp</span>
            <b>↗</b>
          </a>
          <a href="mailto:nizamji100@gmail.com">
            <span>Email</span>
            <b>↗</b>
          </a>
        </div>
      </footer>
    </main>
  );
}
