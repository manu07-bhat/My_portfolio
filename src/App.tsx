import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ShieldCheck,
  Layers,
  Workflow,
  Database,
  Sun,
  Moon,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  Plus,
  Compass,
  FileCheck2,
  Terminal,
  Award
} from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] selection:bg-[var(--seal)] selection:text-white transition-colors duration-300">

      {/* 1. NAVBAR */}
      <header className="sticky top-0 z-50 h-20 bg-[var(--background)]/90 backdrop-blur-md border-b border-[var(--border)] transition-colors duration-300">
        <div className="max-w-[1200px] mx-auto h-full px-6 md:px-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <svg width="28" height="28" viewBox="0 0 100 100" className="stroke-[var(--foreground)] fill-none">
              <circle cx="50" cy="50" r="44" strokeWidth="3" />
              <circle cx="50" cy="50" r="34" strokeWidth="1.5" strokeDasharray="3 3" />
              <path d="M50 22 L50 78 M22 50 L78 50" strokeWidth="1.5" />
              <circle cx="50" cy="50" r="8" fill="var(--seal)" stroke="none" />
            </svg>
            <div>
              <span className="font-serif text-lg tracking-tight font-bold block leading-none">
                MANOJ A <span className="text-[var(--seal)]">·</span> QA
              </span>
              <span className="font-mono text-[11px] tracking-widest text-[var(--muted-foreground)] uppercase">
                QA & Test Automation
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 font-mono text-[13px] tracking-wider uppercase text-[var(--muted-foreground)]">
            <a href="#services" className="hover:text-[var(--foreground)] transition-colors">Services</a>
            <a href="#workflow" className="hover:text-[var(--foreground)] transition-colors">Process</a>
            <a href="#fees" className="hover:text-[var(--foreground)] transition-colors">Deliverables</a>
            <a href="#about" className="hover:text-[var(--foreground)] transition-colors">About</a>
            <a href="#contact" className="hover:text-[var(--foreground)] transition-colors">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:border-[var(--seal)] transition-all cursor-pointer"
              title="Toggle theme"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={17} className="text-amber-400" /> : <Moon size={17} />}
            </button>

            <a
              href="mailto:manubhat701@gmail.com"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[var(--primary)] text-[var(--primary-foreground)] font-mono text-[12px] uppercase tracking-wider border border-[var(--primary)] hover:opacity-90 transition-opacity"
            >
              Consult QA Expert
            </a>
          </div>
        </div>
      </header>

      {/* 2. HERO */}
      <section className="relative py-16 md:py-24 border-b border-[var(--border)] document-ruled margin-line overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, staggerChildren: 0.1 }}
            className="md:col-span-7 z-10"
          >
            <div className="inline-block font-mono text-[12px] uppercase tracking-[0.1em] text-[var(--seal)] font-medium mb-4">
              QA TEST ENGINEER · BENGALURU & REMOTE
            </div>

            <h1 className="font-serif text-[clamp(40px,5vw,76px)] leading-[1.05] tracking-[-0.015em] font-normal mb-6 text-[var(--foreground)]">
              Scalable automation, rigorous testing, and <em className="italic font-serif">defect-free</em> releases.
            </h1>

            <p className="font-sans font-light text-[17px] leading-[1.75] text-[var(--muted-foreground)] max-w-xl mb-8">
              Specialized test automation engineer with 3.9+ years of experience delivering robust Playwright, TypeScript, and API testing architectures. Measurably reducing regression test cycles by 20% while elevating digital release reliability.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a
                href="#contact"
                className="px-6 py-3.5 bg-[var(--primary)] text-[var(--primary-foreground)] font-mono text-[12px] tracking-wider uppercase border border-[var(--primary)] hover:bg-transparent hover:text-[var(--foreground)] transition-all"
              >
                Book a Consultation
              </a>
              <a
                href="#fees"
                className="px-6 py-3.5 bg-transparent text-[var(--foreground)] font-mono text-[12px] tracking-wider uppercase border border-[var(--border)] hover:border-[var(--foreground)] transition-all"
              >
                View Core Competencies
              </a>
            </div>

            <div className="pt-6 border-t border-[var(--border)] flex flex-wrap gap-8 font-mono text-[12px] tracking-widest text-[var(--muted-foreground)] uppercase">
              <div><strong className="text-[var(--foreground)]">3.9+ YEARS</strong> EXP</div>
              <div><strong className="text-[var(--foreground)]">80+ SCENARIOS</strong> AUTOMATED</div>
              <div><strong className="text-[var(--foreground)]">-20% REGRESSION</strong> TIME</div>
            </div>
          </motion.div>

          {/* Rotating Seal (Effect 1) */}
          <div className="md:col-span-5 flex justify-center items-center relative py-6 md:py-0">
            <div className="relative w-[320px] h-[320px] md:w-[420px] md:h-[420px] flex items-center justify-center">
              <svg
                viewBox="0 0 400 400"
                className="w-full h-full stroke-[var(--foreground)] fill-none spin-slow"
              >
                <circle cx="200" cy="200" r="190" strokeWidth="1.5" />
                <circle cx="200" cy="200" r="150" strokeWidth="1" strokeDasharray="4 4" />
                <circle cx="200" cy="200" r="110" strokeWidth="1.5" />

                {/* Circular Text Path */}
                <path
                  id="sealTextPath"
                  d="M 200, 200 m -130, 0 a 130,130 0 1,1 260,0 a 130,130 0 1,1 -260,0"
                  fill="none"
                />
                <text className="font-mono text-[11.5px] uppercase tracking-[0.22em] fill-[var(--foreground)] stroke-none font-medium">
                  <textPath href="#sealTextPath" startOffset="0%">
                    MANOJ A · QA AUTOMATION ENGINEER · QUALITY ASSURED · EST. 2022 ·
                  </textPath>
                </text>
              </svg>

              {/* Center Seal Emblem */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[var(--seal)] font-serif text-3xl font-bold">§</span>
                <span className="font-mono text-[11px] tracking-widest uppercase text-[var(--foreground)] mt-1 font-semibold">
                  AUDITED
                </span>
                <span className="font-mono text-[9px] text-[var(--muted-foreground)] tracking-wider">
                  VERIFIED
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. WHAT WE AUDIT & AUTOMATE (§ 01) */}
      <section id="services" className="py-24 border-b border-[var(--border)] max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="flex items-center gap-4 mb-4">
          <motion.span
            initial={{ scale: 1.6, opacity: 0, rotate: -8 }}
            whileInView={{ scale: 1, opacity: 1, rotate: -3 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
            className="inline-block px-2.5 py-0.5 border border-[var(--seal)] text-[var(--seal)] font-mono text-[13px] font-semibold"
          >
            § 01
          </motion.span>
          <span className="font-mono text-[12px] uppercase tracking-widest text-[var(--muted-foreground)]">Services &amp; Specialisations</span>
        </div>

        <h2 className="font-serif text-[clamp(30px,3.5vw,48px)] font-normal mb-12">
          What we test, automate and <em className="italic font-serif">validate</em>.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: <Terminal className="w-5 h-5 text-[var(--seal)]" />,
              title: "Playwright & TypeScript",
              desc: "Building scalable POM architectures with robust fixtures, parallel execution, and automated cross-browser suites."
            },
            {
              icon: <Layers className="w-5 h-5 text-[var(--seal)]" />,
              title: "API & Payload Testing",
              desc: "Validating microservices, endpoint status codes, headers, and request/response integrity using Postman."
            },
            {
              icon: <Database className="w-5 h-5 text-[var(--seal)]" />,
              title: "SQL & Data Integrity",
              desc: "Executing complex SQL queries to verify database consistency and ensure back-end accuracy across migrations."
            },
            {
              icon: <Workflow className="w-5 h-5 text-[var(--seal)]" />,
              title: "Legacy-to-Modern Migration",
              desc: "Validating smooth application transitions, eliminating regressions, and verifying parity between legacy & modernized stacks."
            },
            {
              icon: <ShieldCheck className="w-5 h-5 text-[var(--seal)]" />,
              title: "Regression & E2E Suites",
              desc: "Comprehensive 80+ automated scenarios ensuring critical functional workflows pass reliably on Chromium, Firefox, and WebKit."
            },
            {
              icon: <Award className="w-5 h-5 text-[var(--seal)]" />,
              title: "AI-Assisted Quality Systems",
              desc: "Leveraging Claude, GitHub Copilot, and LLMs for accelerated test scenario authoring and defect diagnosis."
            }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              className="p-8 border border-[var(--border)] bg-[var(--card)] hover:border-[var(--foreground)] transition-colors duration-200"
            >
              <div className="mb-4">{item.icon}</div>
              <h3 className="font-serif text-xl font-normal mb-2 text-[var(--foreground)]">{item.title}</h3>
              <p className="font-sans font-light text-[15px] leading-relaxed text-[var(--muted-foreground)]">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. HOW IT WORKS (§ 02) */}
      <section id="workflow" className="py-24 border-b border-[var(--border)] max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="flex items-center gap-4 mb-4">
          <motion.span
            initial={{ scale: 1.6, opacity: 0, rotate: -8 }}
            whileInView={{ scale: 1, opacity: 1, rotate: -3 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
            className="inline-block px-2.5 py-0.5 border border-[var(--seal)] text-[var(--seal)] font-mono text-[13px] font-semibold"
          >
            § 02
          </motion.span>
          <span className="font-mono text-[12px] uppercase tracking-widest text-[var(--muted-foreground)]">Quality Methodology</span>
        </div>

        <h2 className="font-serif text-[clamp(30px,3.5vw,48px)] font-normal mb-16">
          The rigorous <em className="italic font-serif">four-stage</em> test cycle.
        </h2>

        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="hidden md:block absolute top-7 left-12 right-12 h-0 border-t-2 border-dotted border-[var(--border)] -z-0" />

          {[
            { step: "01", title: "Analyze Requirements", desc: "Break down functional and business specifications to design precise test cases and test data." },
            { step: "02", title: "Develop Frameworks", desc: "Craft modular, maintainable automation scripts using Page Object Model and parallel workers." },
            { step: "03", title: "Execute & Triage", desc: "Run continuous smoke, regression, and cross-browser tests; identify, track, and log defects in Jira." },
            { step: "04", title: "Release Certification", desc: "Deliver verified sign-offs, execution metrics, and audit documentation for production deployment." }
          ].map((st, i) => (
            <div key={i} className="relative z-10">
              <div className="w-14 h-14 bg-[var(--background)] border border-[var(--border)] flex items-center justify-center font-mono text-[14px] text-[var(--seal)] font-medium mb-6">
                {st.step}
              </div>
              <h3 className="font-serif text-lg font-normal mb-2">{st.title}</h3>
              <p className="font-sans font-light text-[15px] leading-relaxed text-[var(--muted-foreground)]">{st.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. DELIVERABLES & COMPETENCY MATRIX (§ 03) */}
      <section id="fees" className="py-24 border-b border-[var(--border)] document-ruled margin-line">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="flex items-center gap-4 mb-4">
            <motion.span
              initial={{ scale: 1.6, opacity: 0, rotate: -8 }}
              whileInView={{ scale: 1, opacity: 1, rotate: -3 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className="inline-block px-2.5 py-0.5 border border-[var(--seal)] text-[var(--seal)] font-mono text-[13px] font-semibold"
            >
              § 03
            </motion.span>
            <span className="font-mono text-[12px] uppercase tracking-widest text-[var(--muted-foreground)]">Execution Matrix</span>
          </div>

          <h2 className="font-serif text-[clamp(30px,3.5vw,48px)] font-normal mb-12">
            Proven competencies, <em className="italic font-serif">clear</em> deliverables.
          </h2>

          <div className="border border-[var(--border)] bg-[var(--background)] overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--border)] font-mono text-[12px] uppercase tracking-wider text-[var(--muted-foreground)] bg-[var(--card)]">
                  <th className="py-4 px-6">Domain / Capability</th>
                  <th className="py-4 px-6">Detailed Implementation &amp; Scope</th>
                  <th className="py-4 px-6 text-right">Standard Metric</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)] font-sans text-[15px]">
                {[
                  {
                    domain: "Playwright Automation Suite",
                    scope: "End-to-end regression frameworks in TypeScript with custom fixtures & reporters",
                    fee: "80+ Scenarios"
                  },
                  {
                    domain: "Postman API Test Collections",
                    scope: "Automated endpoint validation, payload assertions, and environment chaining",
                    fee: "100% Endpoints"
                  },
                  {
                    domain: "Execution Speed Optimization",
                    scope: "Parallel browser threads and modular Page Object Model architecture",
                    fee: "-20% Cycle Time"
                  },
                  {
                    domain: "Defect Management & Jira",
                    scope: "Defect triaging, sprint retrospectives, root-cause documentation, and re-testing",
                    fee: "Zero Critical"
                  },
                  {
                    domain: "Database Quality Assurance",
                    scope: "Schema validation, SQL consistency checks, and migration testing",
                    fee: "Verified SQL"
                  },
                  {
                    domain: "Cross-Platform Certification",
                    scope: "Responsive multi-browser compatibility (Chromium, Firefox, and WebKit)",
                    fee: "Full Parity"
                  }
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-[var(--card)]/50 transition-colors">
                    <td className="py-4 px-6 font-medium text-[var(--foreground)]">{row.domain}</td>
                    <td className="py-4 px-6 text-[var(--muted-foreground)] font-light">{row.scope}</td>
                    <td className="py-4 px-6 text-right font-mono text-[13px] text-[var(--seal)] font-semibold">{row.fee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="font-mono text-[12px] text-[var(--muted-foreground)] mt-6">
            Note: All testing artifacts include comprehensive Jira documentation, trace logs, CI/CD pipeline compatibility, and actionable sprint reporting.
          </p>
        </div>
      </section>

      {/* 6. AGILE COMMITMENT / REMOTE CAPABILITY */}
      <section className="py-24 border-b border-[var(--border)] max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5">
            <div className="p-8 border border-[var(--border)] bg-[var(--card)] text-center relative overflow-hidden">
              <div className="w-20 h-20 mx-auto rounded-full border-2 border-[var(--seal)] flex items-center justify-center mb-6">
                <Compass className="w-10 h-10 text-[var(--seal)]" />
              </div>
              <h3 className="font-serif text-2xl font-normal mb-3">Agile &amp; Cross-Functional</h3>
              <p className="font-sans font-light text-[15px] text-[var(--muted-foreground)]">
                Active collaborator in Sprint Planning, Daily Scrums, Defect Triage, and Retrospectives across global timezones.
              </p>
            </div>
          </div>

          <div className="md:col-span-7">
            <h2 className="font-serif text-[clamp(28px,3vw,42px)] font-normal mb-6">
              Engineering quality directly into <em className="italic font-serif">your workflow</em>.
            </h2>
            <p className="font-sans font-light text-[17px] leading-[1.75] text-[var(--muted-foreground)] mb-6">
              Whether integrating with fast-paced sprint teams at Version 1, Infosys, or high-growth tech firms, I provide seamless automated verification that catches regressions long before they reach production.
            </p>
            <a
              href="mailto:manubhat701@gmail.com"
              className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-wider text-[var(--seal)] hover:underline"
            >
              Inquire about project onboarding <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* 7. ABOUT THE ENGINEER */}
      <section id="about" className="py-24 border-b border-[var(--border)] max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-4 flex justify-center">
            <div className="w-56 h-72 border-2 border-[var(--foreground)] rounded-[50%] p-2 relative flex items-center justify-center bg-[var(--card)]">
              <div className="w-full h-full rounded-[50%] border border-[var(--border)] flex flex-col items-center justify-center p-4 text-center">
                <FileCheck2 className="w-12 h-12 text-[var(--seal)] mb-3" />
                <span className="font-serif text-xl font-bold">MANOJ A</span>
                <span className="font-mono text-[10px] text-[var(--muted-foreground)] tracking-widest uppercase mt-1">MCA Graduate</span>
                <span className="font-mono text-[10px] text-[var(--seal)] tracking-widest uppercase mt-1">Certified Pro</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-8">
            <h2 className="font-serif text-[clamp(28px,3.2vw,44px)] font-normal mb-6">
              Manoj A, <em className="italic font-serif">QA Test Engineer</em>.
            </h2>
            <p className="font-sans font-light text-[17px] leading-[1.75] text-[var(--muted-foreground)] mb-6">
              With a Master of Computer Applications (MCA) from NIE Institute of Technology and over 3.9 years of testing excellence across Infosys, Version 1, and Nexshore, I specialize in eliminating human error through rigorous automated test frameworks. Fluent in English, Kannada, and Hindi.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[var(--border)] font-mono text-[11px] tracking-wider uppercase text-[var(--foreground)]">
              <div className="p-3 border border-[var(--border)] bg-[var(--card)]">
                <span className="text-[var(--seal)] block">EDUCATION</span>
                MCA (7.70 CGPA)
              </div>
              <div className="p-3 border border-[var(--border)] bg-[var(--card)]">
                <span className="text-[var(--seal)] block">ANTHROPIC</span>
                Claude Certified
              </div>
              <div className="p-3 border border-[var(--border)] bg-[var(--card)]">
                <span className="text-[var(--seal)] block">MICROSOFT</span>
                Copilot Applications
              </div>
              <div className="p-3 border border-[var(--border)] bg-[var(--card)]">
                <span className="text-[var(--seal)] block">METHODOLOGY</span>
                Agile &amp; Scrum
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. COMMON QUESTIONS */}
      <section className="py-24 border-b border-[var(--border)] max-w-[1200px] mx-auto px-6 md:px-10">
        <h2 className="font-serif text-[clamp(28px,3.2vw,44px)] font-normal mb-12">
          Frequently asked <em className="italic font-serif">questions</em>.
        </h2>

        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {[
            {
              q: "What is your primary test automation stack?",
              a: "My primary framework is built on Playwright with TypeScript and Java, utilizing the Page Object Model (POM), data-driven testing, custom fixtures, and TestComplete for enterprise web applications."
            },
            {
              q: "How do you achieve a 20% regression time reduction?",
              a: "By decomposing monolithic test runs into parallelized worker threads, isolating flaky selectors, employing reusable utility functions, and automating high-value smoke and regression suites."
            },
            {
              q: "What is your experience with API and Database verification?",
              a: "Extensive hands-on testing with Postman for REST endpoints (headers, status codes, JSON payload integrity) coupled with SQL querying for database state verification."
            },
            {
              q: "Are you available for contract, remote, or full-time roles?",
              a: "Yes. I am based in Bengaluru and available for both remote and on-site engineering engagements."
            }
          ].map((item, idx) => (
            <details key={idx} className="group py-6 cursor-pointer">
              <summary className="flex items-center justify-between list-none font-serif text-xl font-normal text-[var(--foreground)]">
                <span>{item.q}</span>
                <span className="plus-icon ml-4 transition-transform duration-200 text-[var(--seal)]">
                  <Plus size={20} />
                </span>
              </summary>
              <p className="font-sans font-light text-[16px] leading-relaxed text-[var(--muted-foreground)] mt-4 max-w-2xl">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* 9. CONTACT PANEL */}
      <section id="contact" className="py-20 bg-[var(--primary)] text-[var(--primary-foreground)]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-7">
              <div className="font-mono text-[12px] uppercase tracking-[0.15em] text-[var(--seal)] font-semibold mb-3">
                DIRECT INQUIRY
              </div>
              <h2 className="font-serif text-[clamp(32px,3.8vw,52px)] font-normal mb-6 text-[var(--primary-foreground)]">
                Schedule a QA consultation.
              </h2>
              <p className="font-sans font-light text-[17px] text-[var(--primary-foreground)]/80 max-w-lg mb-8 leading-relaxed">
                Connect directly for automation consulting, regression suite buildouts, and test engineering engagements.
              </p>
              <div className="font-mono text-[12px] tracking-wider text-[var(--seal)] uppercase">
                Direct Response · Same-day consultation
              </div>
            </div>

            <div className="md:col-span-5 bg-[var(--background)] text-[var(--foreground)] p-8 border border-[var(--border)]">
              <div className="space-y-6 font-mono text-[13px]">
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-[var(--seal)]" />
                  <span>+91 7019693132</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-[var(--seal)]" />
                  <a href="mailto:manubhat701@gmail.com" className="hover:underline">
                    manubhat701@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={16} className="text-[var(--seal)]" />
                  <span>Bengaluru, Karnataka, India</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={16} className="text-[var(--seal)]" />
                  <span>Mon – Fri 9am – 6pm IST</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[var(--border)]">
                <a
                  href="mailto:manubhat701@gmail.com"
                  className="block w-full py-3 text-center bg-[var(--primary)] text-[var(--primary-foreground)] font-mono text-[12px] uppercase tracking-wider hover:opacity-90 transition-opacity"
                >
                  Send Email Dispatch
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="py-12 border-t border-[var(--border)] bg-[var(--background)] transition-colors duration-300">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-[12px] text-[var(--muted-foreground)]">
          <div className="flex flex-wrap gap-6 uppercase tracking-wider">
            <a href="#services" className="hover:text-[var(--foreground)]">Services</a>
            <a href="#fees" className="hover:text-[var(--foreground)]">Matrix</a>
            <a href="#about" className="hover:text-[var(--foreground)]">About</a>
            <a href="#contact" className="hover:text-[var(--foreground)]">Contact</a>
          </div>

          <div className="text-center md:text-right">
            <span>Manoj A · QA Automation Engineer · GitHub: manoj-bhat007</span>
            <div className="mt-1 text-[11px] text-[var(--muted-foreground)]/80">
              © 2026 Manoj A · QA Engineering Portfolio
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
