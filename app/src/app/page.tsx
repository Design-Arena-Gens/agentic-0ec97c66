import Link from "next/link";

const metrics = [
  { value: "28%", label: "Average throughput lift" },
  { value: "14 mo", label: "Typical payback period" },
  { value: "45+", label: "Plants modernized since 2019" },
];

const services = [
  {
    title: "Automation Opportunity Scan",
    description:
      "Fast diagnostic of bottlenecks, manual workarounds, and downtime hotspots tailored to mid-market plants.",
    bullets: [
      "Walkthrough & data capture in under 3 weeks",
      "Live downtime heat-map & ROI forecasting",
      "Prioritized automation backlog with CapEx roadmap",
    ],
  },
  {
    title: "Implementation & Integration",
    description:
      "From controls engineering to robotics deployment, we orchestrate turnkey installs without interrupting production.",
    bullets: [
      "Vendor-neutral PLC & MES integration",
      "Full FAT/SAT & operator training playbook",
      "24/7 remote monitoring & escalation workflows",
    ],
  },
  {
    title: "Continuous Improvement Program",
    description:
      "Embedded specialists keep the wins compounding with iterative kaizen sprints and predictive maintenance.",
    bullets: [
      "Monthly optimization sprints with KPI reviews",
      "Automated anomaly alerts and digital gemba boards",
      "Quarterly ROI reporting for leadership",
    ],
  },
];

const process = [
  {
    title: "Discover & Model",
    description:
      "We combine floor walks with sensor snapshots and schedule data to create a digital twin of the current state.",
    artifacts: ["Baseline throughput model", "Downtime taxonomy", "Automation ROI stack"],
  },
  {
    title: "Pilot & Integrate",
    description:
      "By piloting in a constrained cell, we de-risk rollout while wiring controls, robotics, and MES together.",
    artifacts: ["Pilot acceptance scorecard", "Operator enablement toolkit", "Real-time control dashboards"],
  },
  {
    title: "Scale & Sustain",
    description:
      "We expand the automation blueprint one value stream at a time, keeping teams aligned around shared metrics.",
    artifacts: ["Continuous improvement cadence", "Executive ROI pack", "Predictive maintenance routines"],
  },
];

const testimonials = [
  {
    name: "Maria Chen",
    role: "COO, Lakeside Plastics",
    quote:
      "FactoryPulse helped us automate a manual tray-loading line without shutting down production. We now ship 19% more units with the same headcount.",
    result: "19% throughput increase in 10 weeks",
  },
  {
    name: "Ethan Walsh",
    role: "President, Walsh Tool & Die",
    quote:
      "Their team translated our operator tribal knowledge into reliable automation. Downtime alerts now hit our phones before the line stalls.",
    result: "27% scrap reduction & instant alerting",
  },
];

const capabilities = [
  {
    title: "Manufacturing Systems",
    points: [
      "PLC upgrades (Siemens, Allen-Bradley, Mitsubishi)",
      "SCADA & MES integration with ERP hand-offs",
      "Vision systems for inline QC inspection",
    ],
  },
  {
    title: "Smart Factory Layer",
    points: [
      "Industrial IoT sensor networking",
      "Predictive maintenance models & alerting",
      "Unified production dashboards & mobile ops apps",
    ],
  },
  {
    title: "Change Enablement",
    points: [
      "Operator onboarding & skills matrix tracking",
      "Maintenance team upskilling & SOP updates",
      "Executive reporting aligned to plant KPIs",
    ],
  },
];

const partners = ["Lakeside Plastics", "Walsh Tool & Die", "Northline Cabinets", "Summit Parts Co."];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-x-0 top-[-40rem] h-[60rem] bg-[radial-gradient(circle_at_top,rgba(110,171,255,0.25),transparent_65%)]" />
      <header className="relative z-10 border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">FactoryPulse Automation</p>
            <p className="mt-1 text-lg font-semibold tracking-tight text-white">Automation for modern manufacturers</p>
          </div>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
            <Link className="transition hover:text-white" href="#services">
              Services
            </Link>
            <Link className="transition hover:text-white" href="#process">
              Process
            </Link>
            <Link className="transition hover:text-white" href="#case-study">
              Results
            </Link>
            <Link className="transition hover:text-white" href="#contact">
              Contact
            </Link>
          </nav>
          <Link
            href="#contact"
            className="hidden rounded-full bg-sky-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition hover:bg-sky-400 md:inline-flex"
          >
            Book a discovery call
          </Link>
        </div>
      </header>

      <main className="relative z-10">
        <section className="mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 pb-20 pt-24 md:grid-cols-[1.05fr,0.95fr]">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-sm text-slate-300 backdrop-blur">
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              Small & mid-size plants, future-proofed
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-white md:text-6xl">
              Unlock flow with automation engineered for growing manufacturers.
            </h1>
            <p className="max-w-xl text-lg text-slate-300">
              We partner with fabrication, plastics, and industrial assembly teams to replace manual workarounds,
              predict downtime, and scale output without expanding floorspace.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/40 transition hover:bg-sky-400"
              >
                Schedule a plant assessment
              </Link>
              <a
                href="https://cal.com"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40"
              >
                Download the automation playbook
              </a>
            </div>
            <div className="grid gap-6 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:grid-cols-3">
              {metrics.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <p className="text-3xl font-semibold text-white">{metric.value}</p>
                  <p className="text-sm text-slate-400">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-24 -right-10 h-64 w-64 rounded-full bg-sky-500/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-sky-500/20 backdrop-blur">
              <p className="text-xs uppercase tracking-[0.35em] text-sky-300">Live Production Snapshot</p>
              <p className="mt-3 text-2xl font-semibold text-white">Digital twin, human-first insights.</p>
              <p className="mt-4 text-sm text-slate-300">
                Visualize takt time, machine utilization, and downtime causes in a single view. Our analysts translate
                the data into weekly action items your line leads can execute.
              </p>
              <div className="mt-6 grid gap-4">
                <StatCard title="Bottleneck Cell" value="CNC Line 3" delta="+12% vs target" />
                <StatCard title="Planned vs Actual" value="92% adherence" delta="↑ stabilized after robotics pilot" />
                <StatCard title="Downtime Alerts" value="5 events" delta="3 resolved remotely · 2 scheduled" />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-20">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Trusted by manufacturing leaders</p>
          <div className="mt-6 flex flex-wrap items-center gap-6 text-sm font-semibold text-slate-300">
            {partners.map((partner) => (
              <span key={partner} className="rounded-full border border-white/10 px-4 py-1">
                {partner}
              </span>
            ))}
          </div>
        </section>

        <section id="services" className="mx-auto max-w-6xl px-6 pb-24">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">Services</p>
              <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
                Built for the realities of small & mid-market plants.
              </h2>
            </div>
            <p className="max-w-xl text-sm text-slate-300">
              Every engagement is scoped around ROI-positive automation. We take ownership from discovery through
              commissioning, then embed continuous improvement to keep the gains.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="flex h-full flex-col gap-6 rounded-3xl border border-white/10 bg-white/[0.06] p-8 shadow-lg shadow-black/30 transition hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.08]"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-sky-500/20 text-sky-300">
                  <SparkIcon />
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-semibold text-white">{service.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-300">{service.description}</p>
                </div>
                <ul className="mt-auto space-y-2 text-sm text-slate-200">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sky-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="process" className="relative mx-auto max-w-6xl px-6 pb-24">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">Process</p>
              <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
                Proven playbook that keeps production running.
              </h2>
            </div>
            <p className="max-w-xl text-sm text-slate-300">
              From the first plant walk to long-term optimization, our team blends veteran controls engineers,
              industrial IoT specialists, and change leaders to deliver measurable impact.
            </p>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {process.map((phase, index) => (
              <div key={phase.title} className="relative rounded-3xl border border-white/10 bg-white/[0.04] p-8">
                <div className="absolute -top-6 left-8 flex h-12 w-12 items-center justify-center rounded-full bg-sky-500 text-lg font-semibold text-white shadow-lg shadow-sky-500/40">
                  {index + 1}
                </div>
                <div className="mt-6 space-y-4">
                  <h3 className="text-xl font-semibold text-white">{phase.title}</h3>
                  <p className="text-sm text-slate-300">{phase.description}</p>
                  <ul className="space-y-2 text-sm text-slate-200">
                    {phase.artifacts.map((artifact) => (
                      <li key={artifact} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sky-400" />
                        <span>{artifact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="case-study"
          className="relative mx-auto max-w-6xl overflow-hidden rounded-[3rem] border border-white/10 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 px-6 py-20 shadow-2xl shadow-black/30"
        >
          <div className="absolute -top-10 right-10 h-64 w-64 rounded-full bg-sky-500/20 blur-3xl" />
          <div className="relative grid gap-16 md:grid-cols-[1.1fr,0.9fr] md:items-center md:px-10">
            <div className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">Case Study</p>
              <h2 className="text-3xl font-semibold text-white md:text-4xl">
                38% faster changeovers for a precision metal fab shop.
              </h2>
              <p className="text-sm leading-relaxed text-slate-300">
                A family-owned fab shop struggled with bottlenecking presses and manual quality checks. We installed
                adaptive robotics for loading, layered vision inspection, and unified their scheduling data, cutting
                changeovers from 42 minutes to 26 minutes.
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                <CaseMetric label="Changeover time" value="42 → 26 mins" />
                <CaseMetric label="Scrap rate" value="-24%" />
                <CaseMetric label="Payback" value="11 months" />
              </div>
            </div>
            <div className="relative rounded-3xl border border-white/10 bg-white/5 p-10 text-sm text-slate-200 shadow-lg shadow-black/40">
              <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Operator Voice</p>
              <blockquote className="mt-4 text-lg text-white">
                “Swapping dies used to take two mechanics and a supervisor. Now the robotics cell cues the next job while
                the press is still running, and quality flags hit our tablets instantly. We finally have breathing room.”
              </blockquote>
              <p className="mt-6 text-sm font-semibold text-slate-300">Line Supervisor, Midwest Fabrication</p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-24 pt-24">
          <div className="grid gap-8 md:grid-cols-[0.9fr,1.1fr] md:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">Capabilities</p>
              <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
                Technology & change leadership under one roof.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                We speak both the language of controls engineers and plant managers. Our cross-functional squads bring
                the hardware, software, and human enablement needed to deliver sustainable automation wins.
              </p>
            </div>
            <div className="grid gap-6">
              {capabilities.map((capability) => (
                <div key={capability.title} className="rounded-3xl border border-white/10 bg-white/[0.05] p-8">
                  <h3 className="text-xl font-semibold text-white">{capability.title}</h3>
                  <ul className="mt-4 space-y-2 text-sm text-slate-200">
                    {capability.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sky-400" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">Testimonials</p>
              <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
                Trusted implementation partners for operators & leadership.
              </h2>
            </div>
            <p className="max-w-xl text-sm text-slate-300">
              We integrate with your existing teams to transfer knowledge, document standards, and leave automation that
              people can run with confidence.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="flex h-full flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-8">
                <p className="text-lg text-white">“{testimonial.quote}”</p>
                <div className="mt-auto">
                  <p className="text-sm font-semibold text-slate-200">{testimonial.name}</p>
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-500">{testimonial.role}</p>
                  <p className="mt-3 text-sm font-medium text-sky-300">{testimonial.result}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="relative mx-auto mb-24 max-w-5xl overflow-hidden rounded-[3rem] border border-white/10 bg-gradient-to-r from-sky-600 via-sky-500 to-sky-600 px-8 py-16 shadow-2xl shadow-sky-500/40"
        >
          <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-white/20 blur-3xl" />
          <div className="relative z-10 grid gap-10 md:grid-cols-[1fr,0.8fr] md:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/80">Let&apos;s build momentum</p>
              <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
                Book a 30-minute remote walkthrough with our automation leads.
              </h2>
              <p className="mt-4 text-sm text-white/80">
                Share your bottlenecks, get pointed ROI estimates, and walk away with a roadmap tailored to your plant.
              </p>
            </div>
            <div className="space-y-4 rounded-3xl bg-white/10 p-8 text-sm text-white/90 backdrop-blur">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-white/70">Email</p>
                <a href="mailto:hello@factorypulse.io" className="mt-1 block text-lg font-semibold text-white">
                  hello@factorypulse.io
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-white/70">Phone</p>
                <a href="tel:+13125551234" className="mt-1 block text-lg font-semibold text-white">
                  +1 (312) 555-1234
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-white/70">Headquarters</p>
                <p className="mt-1 text-sm">Chicago · Detroit · Remote across North America</p>
              </div>
              <a
                href="https://cal.com"
                className="inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-sky-600 transition hover:bg-slate-100"
              >
                Reserve a discovery call
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-slate-950/80 py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} FactoryPulse Automation. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="#services" className="transition hover:text-white">
              Services
            </Link>
            <Link href="#process" className="transition hover:text-white">
              Process
            </Link>
            <Link href="#case-study" className="transition hover:text-white">
              Results
            </Link>
            <Link href="#contact" className="transition hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function StatCard({ title, value, delta }: { title: string; value: string; delta: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
      <p className="text-xs uppercase tracking-[0.35em] text-slate-500">{title}</p>
      <p className="mt-2 text-lg font-semibold text-white">{value}</p>
      <p className="text-xs text-slate-400">{delta}</p>
    </div>
  );
}

function SparkIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6">
      <path
        fill="currentColor"
        d="M12 2c.4 0 .77.23.93.6l1.72 3.99 4.34.4a1 1 0 0 1 .55 1.76L16.5 11.8l.98 4.22a1 1 0 0 1-1.52 1.05L12 15.5l-3.96 1.57a1 1 0 0 1-1.52-1.05l.98-4.22-3.04-3.03a1 1 0 0 1 .55-1.76l4.34-.4 1.72-3.99A1 1 0 0 1 12 2Z"
      />
    </svg>
  );
}

function CaseMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-white">
      <p className="text-xs uppercase tracking-[0.35em] text-slate-400">{label}</p>
      <p className="mt-2 text-lg font-semibold">{value}</p>
    </div>
  );
}
