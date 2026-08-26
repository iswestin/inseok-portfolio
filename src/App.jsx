import { useEffect, useRef, useState } from "react";

const ASSETS = {
  resume: "/assets/Inseok_Seo_Resume_2026.pdf",
  policyPdf: "/assets/PolicyMakers.pdf",
  corporatePdf: "/assets/Corporations.pdf",
  publicPdf: "/assets/General Public.pdf",
  strategyPdf: "/assets/Policy Deliverable.pdf",

  video1: "/assets/SFV.MOV",
  video2: "/assets/SFV2.MOV",
};

const projectVideos = [
  {
    title: "Food Choices & Rainforest Loss",
    description: "How food-system demand connects everyday consumption to land-use pressure in the Amazon.",
    src: ASSETS.video1,
  },
  {
    title: "Biodiversity Loss & Irreversibility",
    description: "Why species loss and ecosystem change become harder to reverse over time.",
    src: ASSETS.video2,
  },
];

const CASE_STUDY_HASH = "#case-study/";

function projectIdFromHash() {
  if (typeof window === "undefined" || !window.location.hash.startsWith(CASE_STUDY_HASH)) {
    return null;
  }

  const projectId = window.location.hash.slice(CASE_STUDY_HASH.length);
  return Object.prototype.hasOwnProperty.call(caseStudies, projectId) ? projectId : null;
}

const projects = [
  {
    title: "GrapeCrave Business Plan",
    category: "Business & Strategy",
    summary:
      "Modeled pricing, revenue projections, and funding logic for a simulated premium culinary wine concept.",
    tags: ["Product Strategy", "Financial Modeling", "Go-to-Market"],
    caseStudy: "grapecrave",
    highlight: "Course Simulation",
    format: "Academic Venture Simulation",
  },
  {
    title: "Cement Price Growth Analysis",
    category: "Data & Analytics",
    summary:
      "Used Python and OLS diagnostics to identify significant economic and seasonal drivers of cement price growth.",
    tags: ["Python", "Regression", "Data Visualization"],
    caseStudy: "cement",
    highlight: "Econometrics",
    format: "Academic Econometrics Project",
  },
  {
    title: "Climate Economics Modeling",
    category: "Data & Analytics",
    summary:
      "Modeled climate damages and SCC outcomes through Excel-based scenario and sensitivity analysis.",
    tags: ["Excel Modeling", "Scenario Analysis", "SCC"],
    caseStudy: "climate",
    highlight: "Excel Modeling",
    format: "Climate Economics Modeling Exercise",
  },
  {
    title: "Napa Valley Supply Chain Analysis",
    category: "Business & Strategy",
    summary:
      "Assessed how climate risk, high fixed costs, and DTC strategy shape winery resilience.",
    tags: ["Supply Chain", "Climate Risk", "Sustainability"],
    caseStudy: "napa",
    format: "Academic Supply Chain Analysis",
  },
  {
    title: "L.A. Green New Deal Transportation Policy",
    category: "Climate & Environmental Research",
    summary:
      "Evaluated bus electrification benefits alongside cost, infrastructure, and accessibility constraints.",
    tags: ["Policy Analysis", "Urban Mobility", "Decarbonization"],
    caseStudy: "laPolicy",
    format: "Team Policy Analysis",
  },
  {
    title: "Roadside Pollution & Urban Tree Health",
    category: "Climate & Environmental Research",
    summary:
      "Designed a field study testing whether roadside pollution exposure is associated with poorer tree condition.",
    tags: ["Research Design", "Urban Ecology", "Literature Synthesis"],
    caseStudy: "urbanTrees",
    format: "Independent Research Proposal",
  },
];

const capabilities = [
  {
    emoji: "📊",
    title: "Data & Analytics",
    detail: "Python, OLS diagnostics, Excel scenario modeling, sensitivity analysis",
    evidence: ["Cement Price Growth", "Climate Economics Modeling"],
  },
  {
    emoji: "💼",
    title: "Business & Strategy",
    detail: "Pricing, revenue forecasting, financial framing, supply-chain resilience",
    evidence: ["GrapeCrave", "Napa Valley"],
  },
  {
    emoji: "🌿",
    title: "Climate & Sustainability",
    detail: "Land-use systems, SCC valuation, decarbonization, green infrastructure",
    evidence: ["NASA Earth Science", "L.A. Transportation"],
  },
  {
    emoji: "📚",
    title: "Research & Communication",
    detail: "Evidence synthesis, stakeholder framing, field study design, visual outputs",
    evidence: ["NASA Earth Science", "Roadside Pollution"],
  },
];

const onePagers = [
  {
    audience: "Policy-facing",
    title: "Deforestation Is a Policy Failure, Not an Inevitable Outcome",
    description:
      "Frames Amazon deforestation as a governance and land-use challenge, connecting livestock expansion to climate liability and bioeconomy transition opportunities.",
    contribution:
      "Translated scientific and economic evidence into a policy-facing narrative centered on incentives, emissions responsibility, and transition pathways.",
    pdf: ASSETS.policyPdf,
  },
  {
    audience: "Corporate-facing",
    title: "Your Supply Chain Is Driving Amazon Deforestation",
    description:
      "Connects biodiversity loss to sourcing decisions, traceability, regulatory exposure, and long-term system risk.",
    contribution:
      "Developed audience-specific framing linking environmental evidence to supply-chain accountability.",
    pdf: ASSETS.corporatePdf,
  },
  {
    audience: "Public-facing",
    title: "83 Million Hectares Lost - And Still Growing",
    description:
      "Uses concise evidence and visual storytelling to make the scale and irreversibility of biodiversity loss immediately understandable.",
    contribution:
      "Simplified technical evidence into a direct public-facing message focused on urgency and relevance.",
    pdf: ASSETS.publicPdf,
  },
];

function SectionLabel({ children }) {
  return (
    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
      <span>✦</span>
      {children}
    </div>
  );
}

function Tag({ children }) {
  return (
    <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600">
      {children}
    </span>
  );
}

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-stone-50/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">
        <a href="#home" className="text-sm font-bold tracking-[0.2em] text-slate-900">
          INSEOK SEO
        </a>
        <div className="hidden items-center gap-7 text-sm font-medium text-slate-600 lg:flex">
          <a className="transition hover:text-emerald-800" href="#featured-project">Featured Collaboration</a>
          <a className="transition hover:text-emerald-800" href="#case-studies">Course Projects</a>
          <a className="transition hover:text-emerald-800" href="#capabilities">Skills Applied</a>
          <a className="transition hover:text-emerald-800" href="#contact">Professional Profile</a>
        </div>
        <a
          href={ASSETS.resume}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-emerald-800 hover:text-emerald-900"
        >
          Resume <span>↗</span>
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative scroll-mt-16 overflow-hidden bg-stone-50 pt-16">
      <div className="absolute right-0 top-24 h-[520px] w-[520px] rounded-full bg-emerald-100/50 blur-3xl" />
      <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-emerald-800">
            UC Berkeley · Selected Academic Work
          </p>
          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-tight text-slate-950 sm:text-6xl">
            Academic projects,
            <span className="text-emerald-800"> documented beyond the résumé.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
            A supplementary archive of course projects, research proposals, and collaborative work completed while studying Environmental Economics & Policy at UC Berkeley.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#case-studies"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
            >
              Browse Academic Projects <span>→</span>
            </a>
            <a
              href={ASSETS.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-700 hover:text-emerald-900"
            >
              View Professional Resume <span>↗</span>
            </a>
          </div>
          <div className="mt-12 grid max-w-xl grid-cols-2 gap-x-4 gap-y-5 border-t border-slate-200 pt-6 sm:grid-cols-4">
            {[
              ["Collection", "7 academic projects"],
              ["Project Types", "Course + research"],
              ["Methods", "Python + Excel + OLS"],
              ["Program", "B.S., EEP"],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</p>
                <p className="mt-2 text-sm font-semibold text-slate-800">{value}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[455px]">
          <div className="absolute -left-7 bottom-12 z-10 hidden rounded-2xl border border-white bg-white p-4 shadow-xl md:block">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-50 p-2 text-emerald-900">🛰️</div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Featured Collaboration</p>
                <p className="mt-0.5 text-xs font-semibold text-slate-800">UC Berkeley course project · NASA researchers</p>
              </div>
            </div>
          </div>
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-3 shadow-[0_24px_70px_rgba(15,23,42,0.1)]">
            <div className="relative aspect-[0.77] overflow-hidden rounded-[1.35rem] bg-emerald-950 p-8 text-white">
              <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-emerald-700/40" />
              <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full border-[28px] border-emerald-800/70" />
              <p className="relative text-xs font-semibold uppercase tracking-[0.22em] text-emerald-300">Earth Science · Land Use Systems</p>
              <h2 className="relative mt-9 text-4xl font-semibold leading-tight tracking-tight">Amazon<br />biodiversity<br />translated for<br />action.</h2>
              <div className="relative mt-10 grid grid-cols-3 gap-2 border-t border-emerald-800 pt-5 text-center">
                {["Policy", "Business", "Public"].map((audience) => (
                  <div key={audience} className="rounded-xl bg-emerald-900/70 px-2 py-3 text-xs font-semibold text-emerald-50">{audience}</div>
                ))}
              </div>
              <p className="absolute bottom-7 left-8 text-xs text-emerald-200">Narrative direction · One-pagers · Policy strategy</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function NasaProject() {
  const [open, setOpen] = useState(false);
  return (
    <section id="featured-project" className="scroll-mt-16 bg-white py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionLabel>Featured Academic Collaboration</SectionLabel>
        <div className="grid gap-8 lg:grid-cols-[0.68fr_0.32fr]">
          <div>
            <h2 className="text-4xl font-semibold tracking-tight text-slate-950">
              NASA Earth Science Project
            </h2>
            <p className="mt-3 text-sm font-semibold text-emerald-800">
              UC Berkeley course project with researchers from NASA Ames & JPL · Data Synthesis & Storytelling Lead · Spring 2026
            </p>
            <p className="mt-6 max-w-3xl text-base leading-8 text-slate-600">
              Selected for a competitive five-person course project translating scientific and economic evidence on Amazon biodiversity loss and livestock-driven land-use change into policy, business, and public-facing communication.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {["Narrative Strategy", "Audience One-Pagers", "Policy Framework", "Video Direction"].map((output) => (
                <span key={output} className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">{output}</span>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-stone-50 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Academic Project Context</p>
            <dl className="mt-5 space-y-4 text-sm">
              {[
                ["Project Type", "Collaborative course project"],
                ["Team", "5 students + researchers"],
                ["Term", "Spring 2026"],
                ["Outputs", "One-pagers + strategy + videos"],
                ["My Focus", "Synthesis + storytelling"],
              ].map(([term, desc]) => (
                <div key={term} className="flex justify-between gap-4 border-b border-slate-200 pb-3 last:border-0 last:pb-0">
                  <dt className="font-medium text-slate-400">{term}</dt>
                  <dd className="text-right font-medium text-slate-700">{desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-emerald-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
        >
          {open ? "Close Details" : "View Student Project Deliverables"}
          <span>{open ? "↑" : "↓"}</span>
        </button>

        {open && (
          <div className="mt-14 space-y-16 border-t border-slate-200 pt-14">
            <div className="grid gap-8 lg:grid-cols-[0.42fr_0.58fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">01 · Strategy Foundation</p>
                <h3 className="mt-3 text-2xl font-semibold text-slate-950">Turning evidence into one shared narrative</h3>
              </div>
              <div className="rounded-3xl border border-emerald-100 bg-emerald-50/60 p-7">
                <p className="text-lg leading-8 text-slate-700">
                  “The Amazon's biodiversity crisis is not a distant environmental issue. It is a food system and land-use problem driven by global demand, especially animal agriculture.”
                </p>
                <p className="mt-5 text-sm leading-7 text-slate-600">
                  I developed a storytelling asset handoff to guide narrative structure, key data points, audience relevance, and messaging rules across one-pagers and short-form videos within the student project workflow.
                </p>
              </div>
            </div>

            <div>
              <div className="mb-8 max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">02 · Audience-Specific One-Pagers</p>
                <h3 className="mt-3 text-2xl font-semibold text-slate-950">One issue, translated for three decision contexts</h3>
              </div>
              <div className="grid gap-6 lg:grid-cols-3">
                {onePagers.map((pager) => (
                  <article key={pager.audience} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                    <div className="flex h-24 items-center justify-between border-b border-slate-100 bg-emerald-950 px-6 text-white">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-300">Deliverable</p>
                        <p className="mt-2 text-sm font-semibold">{pager.audience} One-Pager</p>
                      </div>
                      <span className="text-emerald-300">↗</span>
                    </div>
                    <div className="p-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">{pager.audience}</p>
                      <h4 className="mt-3 text-lg font-semibold leading-7 text-slate-900">{pager.title}</h4>
                      <p className="mt-3 text-sm leading-6 text-slate-600">{pager.description}</p>
                      <div className="mt-4 rounded-2xl bg-stone-50 p-4">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">My Contribution</p>
                        <p className="mt-2 text-sm leading-6 text-slate-600">{pager.contribution}</p>
                      </div>
                      <a href={pager.pdf} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:text-emerald-700">
                        Open Deliverable <span>↗</span>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-amber-100 bg-amber-50/70 p-5 text-sm leading-7 text-amber-900">
              Academic context: These materials were developed through a collaborative student-researcher workflow and are presented as student project outputs, not as official NASA policy or implementation.
            </div>

            <div className="grid gap-8 lg:grid-cols-[0.38fr_0.62fr]">
              <div className="rounded-3xl border border-slate-200 p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">03 · Policy Strategy Work</p>
                <h3 className="mt-3 text-2xl font-semibold text-slate-950">Student policy recommendations framework</h3>
                <div className="mt-6 space-y-4">
                  {[
                    "Redirect agricultural credit toward low-carbon livestock practices",
                    "Mandate full-chain supply chain traceability",
                    "Price ecosystem services into land-use incentives",
                  ].map((item, index) => (
                    <div key={item} className="flex gap-4 rounded-2xl bg-stone-50 p-4">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-900 text-xs font-bold text-white">0{index + 1}</span>
                      <p className="text-sm font-medium leading-6 text-slate-700">{item}</p>
                    </div>
                  ))}
                </div>
                <a href={ASSETS.strategyPdf} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:text-emerald-700">
                  View Policy Strategy Document <span>↗</span>
                </a>
              </div>
              <div className="rounded-3xl bg-emerald-950 p-7 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">04 · Short-Form Videos</p>
                <h3 className="mt-3 text-2xl font-semibold">Visual storytelling outputs</h3>
                <p className="mt-3 text-sm leading-7 text-emerald-100">Short-form narratives designed to translate biodiversity evidence into direct, public-facing communication.</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {projectVideos.map((video) => (
                    <article key={video.title} className="overflow-hidden rounded-2xl border border-emerald-800 bg-emerald-900/45">
                      <video
                        className="aspect-video w-full bg-slate-950 object-contain"
                        controls
                        playsInline
                        preload="metadata"
                        aria-label={video.title}
                      >
                        <source src={video.src} />
                        Your browser does not support embedded video. You can still open the source file directly.
                      </video>
                      <div className="p-4">
                        <p className="text-sm font-semibold text-white">{video.title}</p>
                        <p className="mt-2 text-xs leading-5 text-emerald-200">{video.description}</p>
                        <a href={video.src} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-emerald-300 hover:text-white">
                          Open video <span>↗</span>
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

const caseStudies = {
  cement: {
    eyebrow: "Data & Analytics · EEP C118 Group Project",
    title: "Cement Price Growth Analysis",
    questionLabel: "Research Question",
    question: "How do changes in input costs and economic activity affect growth in cement prices, and are there seasonal patterns?",
    overview: "Examined cement price growth through time-series visualization and an OLS model incorporating economic drivers and monthly seasonal controls.",
    contribution: "Analyzed residuals from the final OLS model and interpreted the Durbin–Watson statistic to assess remaining serial correlation.",
    tags: ["Python", "pandas", "statsmodels", "OLS Regression", "Residual Diagnostics"],
    metrics: [["R²", "0.508"], ["Adjusted R²", "0.428"], ["F-Test", "p = 0.0025"], ["Durbin–Watson", "≈ 1.83"]],
    snapshotLabel: "Key Results",
    takeaway: "Oil price growth and industrial production were key economic drivers, while monthly seasonality was jointly significant. Residuals fluctuated around zero with no evidence of strong serial correlation.",
  },
  climate: {
    eyebrow: "Data & Analytics · Climate Economics Modeling Exercise",
    title: "Climate Economics Modeling",
    questionLabel: "Analysis Objective",
    question: "Estimate climate damages and social cost of carbon outcomes under alternative assumptions and uncertainty.",
    overview: "Applied an Excel-based climate economics model linking emissions, atmospheric concentration, warming, marginal damages, and SCC valuation.",
    contribution: "Conducted scenario comparison and sensitivity testing across discount-rate and climate-response assumptions.",
    tags: ["Excel", "Carbon Cycle", "Marginal Damage", "Monte Carlo", "Discounting"],
    metrics: [["Monte Carlo Runs", "1,000"], ["Expected SCC", "$53.27/tCO₂"], ["Monte Carlo Range", "$2.89–$127.24"], ["Discount-Rate Range", "$16.76–$164.96"]],
    snapshotLabel: "Model Outputs",
    statusNote: "All values shown are outputs from an academic course model under stated assumptions, not observed market prices.",
    takeaway: "Course-model outputs demonstrate how uncertainty and discounting can materially change estimated climate damages and carbon valuations.",
  },
  grapecrave: {
    eyebrow: "Business & Strategy · ENVECON 185 Course Simulation",
    title: "GrapeCrave Business Plan",
    questionLabel: "Simulated Business Concept",
    question: "Premium, varietal-specific wines designed for culinary use in professional kitchens and gourmet home cooking.",
    overview: "Developed a course-based venture concept positioned around quality, culinary consistency, and lower waste through kitchen-optimized packaging.",
    contribution: "Developed the financing and budget component, linking pricing, channel assumptions, revenue forecasts, margins, and startup funding needs.",
    tags: ["Pricing Model", "Sales Forecast", "Financial Modeling", "Convertible Note"],
    metrics: [["Year 1 Revenue", "$103.8K"], ["Year 3 Revenue", "$409.5K"], ["Year 3 EBITDA", "-$25.6K"], ["Gross Margin", "≈67%"]],
    snapshotLabel: "Projected Financial Model · Course Simulation",
    statusNote: "All financial figures are projected outputs from an academic course simulation, not realized business performance.",
    takeaway: "The submitted business plan models 1L and 3L bag-in-box formats at $8 and $26.50 retail pricing and proposes a $500K convertible note raise. Figures are projected course-model outputs, not realized results.",
  },
  napa: {
    eyebrow: "Business & Strategy · Course Supply Chain Analysis",
    title: "Napa Valley Supply Chain Analysis",
    questionLabel: "Analysis Focus",
    question: "How can premium wineries remain resilient when high fixed costs and climate-related supply risks increase financial pressure?",
    overview: "Examined Napa Valley's premium wine supply chain through long investment horizons, wildfire and drought exposure, sustainability adaptation, and direct-to-consumer resilience.",
    contributionLabel: "Project Analysis",
    contribution: "Analyzed how fixed-cost structure and climate risks influence investment decisions, risk management, sustainable technology adoption, and DTC channel strategy.",
    tags: ["Supply Chain", "Climate Risk", "DTC Strategy", "Sustainability"],
    metrics: [["Regional Scale", "400+ wineries"], ["Vine Maturity", "3–5 years"], ["Tasting-Room Spend", "~$500/visit"], ["Est. Margin", "15%"]],
    snapshotLabel: "Industry & Analysis Snapshot",
    takeaway: "Premium positioning creates economic strength, but long payback periods and climate exposure intensify vulnerability. Resilience depends on risk management, sustainable investment, and stronger direct customer channels.",
  },
  urbanTrees: {
    eyebrow: "Climate & Environmental Research · Independent Proposal",
    title: "Roadside Pollution & Urban Tree Health",
    questionLabel: "Research Question",
    question: "Do London plane trees closer to major roads accumulate more visible particulate matter and show poorer visible condition?",
    overview: "Designed a field-based study to examine the trade-off between air pollution mitigation and urban tree health using a roadside spatial gradient.",
    contribution: "Developed the research question, literature-based rationale, single-species sampling design, visible PM and condition scoring framework, and site-context controls for an observational field study.",
    tags: ["Research Design", "Urban Ecology", "PM Exposure", "Green Infrastructure"],
    metrics: [["Study Species", "London plane tree"], ["Proposed Sample", "n = 30 trees"], ["Distance Gradient", "3 categories"], ["Outcomes", "PM + condition"]],
    snapshotLabel: "Proposed Study Design",
    statusNote: "This project presents a proposed field-study design. No field results or causal findings are reported.",
    takeaway: "Urban trees can provide air-quality benefits while also experiencing chronic roadside stress. The proposed design evaluates whether proximity to traffic is associated with greater particulate accumulation and lower visible condition, while recording potential confounders such as traffic intensity, pavement adjacency, soil condition, and canopy openness.",
  },
  laPolicy: {
    eyebrow: "Climate Policy · Team Policy Analysis",
    title: "L.A. Green New Deal Transportation Policy",
    questionLabel: "Policy Question",
    question: "Can bus fleet electrification and stronger transit accessibility meaningfully reduce transportation emissions in a car-centered city?",
    overview: "Evaluated L.A.'s transportation decarbonization strategy through electric bus deployment, ridership barriers, emissions benefits, and feasibility.",
    contribution: "Contributed to policy implications and significance, connecting electrification to air quality, mobility equity, and implementation constraints.",
    tags: ["Policy Evaluation", "Emissions", "Equity", "Feasibility"],
    metrics: [["2030 Goal", "100% electric buses"], ["G Line Finding", "~77% reduction"], ["Electric Bus Cost", "~$1M"], ["Core Constraint", "Infrastructure"]],
    snapshotLabel: "Policy Findings",
    takeaway: "Electrification offers measurable local emissions benefits, but broader impact depends on charging infrastructure, investment, service quality, and transit adoption.",
  },
};

function CaseStudyModal({ projectId, onClose }) {
  const study = caseStudies[projectId];
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!study) return undefined;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [onClose, study]);

  if (!study) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/55 px-4 py-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`case-study-title-${projectId}`}
        onClick={(event) => event.stopPropagation()}
        className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[2rem] bg-white shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-6 border-b border-slate-200 bg-white/95 px-7 py-6 backdrop-blur sm:px-9">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">{study.eyebrow}</p>
            <h3 id={`case-study-title-${projectId}`} className="mt-2 text-2xl font-semibold text-slate-950 sm:text-3xl">{study.title}</h3>
          </div>
          <button ref={closeButtonRef} type="button" aria-label="Close case study" onClick={onClose} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 text-xl text-slate-500 transition hover:border-slate-400 hover:text-slate-900">×</button>
        </div>
        <div className="space-y-7 px-7 py-8 sm:px-9">
          <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">{study.questionLabel}</p>
              <p className="mt-3 text-xl leading-8 text-slate-900">{study.question}</p>
              <p className="mt-4 text-sm leading-7 text-slate-600">{study.overview}</p>
            </div>
            <div className="rounded-3xl border border-emerald-100 bg-emerald-50/60 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">{study.contributionLabel || "My Contribution"}</p>
              <p className="mt-4 text-sm leading-7 text-slate-700">{study.contribution}</p>
              <div className="mt-5 flex flex-wrap gap-2">{study.tags.map((item) => <Tag key={item}>{item}</Tag>)}</div>
            </div>
          </div>
          {study.statusNote && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm leading-6 text-amber-950">
              <span className="font-semibold">Academic context:</span> {study.statusNote}
            </div>
          )}
          <div className="rounded-3xl bg-slate-950 p-7 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">{study.snapshotLabel || "Project Snapshot"}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-4">
              {study.metrics.map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">{label}</p>
                  <p className="mt-2 text-lg font-semibold">{value}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm leading-7 text-slate-300">{study.takeaway}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SelectedProjects() {
  const [selectedProject, setSelectedProject] = useState(projectIdFromHash);

  useEffect(() => {
    const syncProjectWithUrl = () => setSelectedProject(projectIdFromHash());
    window.addEventListener("hashchange", syncProjectWithUrl);
    return () => window.removeEventListener("hashchange", syncProjectWithUrl);
  }, []);

  const closeProject = () => {
    setSelectedProject(null);
    if (window.location.hash.startsWith(CASE_STUDY_HASH)) {
      window.history.pushState(null, "", "#case-studies");
    }
  };

  return (
    <section id="case-studies" className="scroll-mt-16 bg-stone-50 py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionLabel>Academic Project Archive</SectionLabel>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
          <h2 className="max-w-xl text-4xl font-semibold tracking-tight text-slate-950">Coursework, models, and research proposals.</h2>
          <p className="max-w-md text-sm leading-7 text-slate-500">Each entry documents the academic context, analytical question, method, individual contribution, and course output. Modeled and proposed results are labeled explicitly.</p>
        </div>
        <div>
          <div className="mb-5 flex items-center gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">Quantitative & Business Coursework</p>
            <div className="h-px flex-1 bg-slate-200" />
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.filter((project) => project.highlight).map((project) => (
              <article key={project.title} className="flex min-h-[300px] flex-col rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">{project.category}</p>
                  <span className="rounded-full bg-emerald-900 px-2.5 py-1 text-[10px] font-semibold uppercase text-white">{project.highlight}</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold leading-7 text-slate-900">{project.title}</h3>
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.13em] text-slate-400">{project.format}</p>
                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">{project.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">{project.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
                <a href={`${CASE_STUDY_HASH}${project.caseStudy}`} onClick={() => setSelectedProject(project.caseStudy)} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-800">
                  View Academic Project <span>→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
        <div className="mt-12">
          <div className="mb-5 flex items-center gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Policy & Research Coursework</p>
            <div className="h-px flex-1 bg-slate-200" />
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.filter((project) => !project.highlight).map((project) => (
              <article key={project.title} className="flex min-h-[286px] flex-col rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">{project.category}</p>
                <h3 className="mt-4 text-xl font-semibold leading-7 text-slate-900">{project.title}</h3>
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.13em] text-slate-400">{project.format}</p>
                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">{project.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">{project.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
                <a href={`${CASE_STUDY_HASH}${project.caseStudy}`} onClick={() => setSelectedProject(project.caseStudy)} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-800">
                  View Academic Project <span>→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
      {selectedProject && <CaseStudyModal projectId={selectedProject} onClose={closeProject} />}
    </section>
  );
}

function Capabilities() {
  return (
    <section id="capabilities" className="scroll-mt-16 bg-white py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionLabel>Skills Applied in Coursework</SectionLabel>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 className="max-w-xl text-4xl font-semibold tracking-tight text-slate-950">Methods used across the project archive.</h2>
          <p className="max-w-md text-sm leading-7 text-slate-500">These skills show how coursework was approached and documented. Professional experience and current responsibilities remain in the résumé.</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((capability) => {
            return (
              <div key={capability.title} className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6">
                <div className="inline-flex w-fit rounded-2xl bg-emerald-50 p-3 text-2xl">{capability.emoji}</div>
                <h3 className="mt-5 text-lg font-semibold text-slate-900">{capability.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">{capability.detail}</p>
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-slate-400">Demonstrated In</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {capability.evidence.map((project) => (
                      <span key={project} className="rounded-full bg-stone-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">{project}</span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 bg-emerald-950 py-20 text-white">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-300">Professional Profile</p>
            <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight">For professional experience, view my résumé.</h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-emerald-100">
              This site documents selected UC Berkeley academic work. My résumé contains current business development, market intelligence, operations, and leadership experience.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={ASSETS.resume} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-50"><span>↗</span> Professional Resume</a>
            <a href="mailto:insfeb01@gmail.com" className="inline-flex items-center gap-2 rounded-full border border-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:border-emerald-400"><span>✉</span> Email</a>
            <a href="https://linkedin.com/in/insseo" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:border-emerald-400"><span>↗</span> LinkedIn</a>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-emerald-900 pt-6 text-xs text-emerald-300">
          <p>© 2026 Inseok Westin Seo</p>
          <p>Selected academic work · UC Berkeley EEP</p>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-stone-50 font-sans text-slate-900 antialiased">
      <Header />
      <main>
        <Hero />
        <NasaProject />
        <SelectedProjects />
        <Capabilities />
        <Contact />
      </main>
    </div>
  );
}
