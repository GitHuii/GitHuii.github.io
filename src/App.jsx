import {
  ArrowUpRight,
  Mail,
  Menu,
  Moon,
  Send,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Suspense, lazy, useEffect, useState } from "react";
import {
  achievements,
  contactLinks,
  experience,
  metrics,
  navItems,
  profile,
  projects,
  showcase,
  skills,
} from "./data/portfolio";

const AiBackground = lazy(() => import("./components/AiBackground"));

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function useActiveSection(items) {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const ids = ["hero", ...items.map((item) => item.href.replace("#", ""))];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          setActive(visible.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [items]);

  return active;
}

function useDarkMode() {
  const [dark, setDark] = useState(() => {
    if (typeof window === "undefined") return false;
    const saved = window.localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    return saved ? saved === "dark" : prefersDark;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    window.localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return [dark, setDark];
}

function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="fixed inset-0 z-[100] grid place-items-center bg-white text-slate-950 dark:bg-slate-950 dark:text-white"
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-3 rounded-full border border-slate-200/80 bg-white/80 px-5 py-3 shadow-2xl shadow-slate-200/60 backdrop-blur-xl dark:border-white/10 dark:bg-white/10 dark:shadow-black/30"
          >
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
              className="grid size-7 place-items-center rounded-full bg-slate-950 text-white dark:bg-white dark:text-slate-950"
            >
              <Sparkles size={15} />
            </motion.span>
            <span className="text-sm font-medium tracking-tight">Loading portfolio</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Navbar({ dark, setDark }) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(navItems);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/70 bg-white/75 px-4 py-3 shadow-sm shadow-slate-200/70 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/70 dark:shadow-black/20">
        <a href="#hero" className="flex items-center gap-3" aria-label={`${profile.name} home`}>
          <span className="grid size-9 place-items-center rounded-full bg-slate-950 text-sm font-semibold text-white dark:bg-white dark:text-slate-950">
            H
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-slate-950 dark:text-white sm:block">
            {profile.name}
          </span>
        </a>

        <div className="hidden items-center gap-1 rounded-full bg-slate-100/80 p-1 dark:bg-white/10 lg:flex">
          {navItems.map((item) => {
            const id = item.href.replace("#", "");
            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-medium transition",
                  active === id
                    ? "bg-white text-slate-950 shadow-sm dark:bg-white dark:text-slate-950"
                    : "text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white",
                )}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDark((value) => !value)}
            className="grid size-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-950 dark:border-white/10 dark:bg-white/10 dark:text-slate-200 dark:hover:text-white"
            aria-label="Toggle dark mode"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="grid size-10 place-items-center rounded-full bg-slate-950 text-white transition hover:-translate-y-0.5 dark:bg-white dark:text-slate-950 lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mx-auto mt-3 max-w-7xl rounded-lg border border-white/70 bg-white/90 p-3 shadow-xl shadow-slate-200/60 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/90 dark:shadow-black/30 lg:hidden"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function MagneticHeroCard() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 120, damping: 18 });
  const springY = useSpring(y, { stiffness: 120, damping: 18 });
  const rotateX = useTransform(springY, [-40, 40], [5, -5]);
  const rotateY = useTransform(springX, [-40, 40], [-5, 5]);

  function handleMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - rect.width / 2);
    y.set(event.clientY - rect.top - rect.height / 2);
  }

  return (
    <motion.div
      style={{ rotateX, rotateY }}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className="relative mx-auto mt-12 max-w-md rounded-lg border border-slate-200/80 bg-slate-950 p-5 text-white shadow-2xl shadow-slate-200/70 backdrop-blur-2xl dark:border-white/10 dark:shadow-black/30 lg:mt-0"
    >
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-sky-100">
          AI Systems Profile
        </span>
        <span className="flex gap-1.5">
          <span className="size-2 rounded-full bg-emerald-400" />
          <span className="size-2 rounded-full bg-sky-400" />
          <span className="size-2 rounded-full bg-violet-400" />
        </span>
      </div>
      <div className="mt-8 space-y-4">
        {[
          ["Backend", "ASP.NET Core, REST APIs, JWT"],
          ["NLP", "PhoBERT, mBERT, XLM-RoBERTa"],
          ["Data", "SQL Server, MySQL, EF"],
        ].map(([label, value], index) => (
          <motion.div
            key={label}
            initial={{ width: "62%" }}
            animate={{ width: ["62%", "100%", "78%"] }}
            transition={{ delay: index * 0.25, duration: 3, repeat: Infinity, repeatType: "mirror" }}
            className="rounded-lg border border-white/10 bg-white/[0.06] p-4"
          >
            <p className="text-xs uppercase tracking-[0.22em] text-slate-400">{label}</p>
            <p className="mt-2 text-sm font-medium text-white">{value}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function Section({ id, eyebrow, title, description, children, className }) {
  return (
    <section id={id} className={cn("scroll-mt-28 px-4 py-20 sm:px-6 lg:py-28", className)}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.18 }}
        variants={stagger}
        className="mx-auto max-w-7xl"
      >
        <motion.div variants={fadeUp} className="mb-10 max-w-3xl lg:mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-sky-600 dark:text-sky-300">
            {eyebrow}
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          {description && (
            <p className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
              {description}
            </p>
          )}
        </motion.div>
        {children}
      </motion.div>
    </section>
  );
}

function ButtonLink({ href, children, variant = "primary" }) {
  return (
    <motion.a
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition focus:outline-none focus:ring-4 focus:ring-sky-500/20",
        variant === "primary"
          ? "bg-slate-950 text-white shadow-lg shadow-slate-300/60 hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:shadow-black/30"
          : "border border-slate-200 bg-white/70 text-slate-800 backdrop-blur-xl hover:border-slate-300 hover:bg-white dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/15",
      )}
    >
      {children}
    </motion.a>
  );
}

function Hero() {
  return (
    <section id="hero" className="relative isolate overflow-hidden px-4 pt-36 sm:px-6 lg:min-h-screen lg:pt-0">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_20%_10%,rgba(125,211,252,0.26),transparent_30%),radial-gradient(circle_at_85%_15%,rgba(196,181,253,0.2),transparent_28%),linear-gradient(180deg,#ffffff_0%,#f8fafc_62%,#eef6ff_100%)] dark:bg-[radial-gradient(circle_at_20%_10%,rgba(56,189,248,0.18),transparent_30%),radial-gradient(circle_at_85%_15%,rgba(129,140,248,0.16),transparent_28%),linear-gradient(180deg,#020617_0%,#0f172a_70%,#111827_100%)]" />
      <div className="absolute inset-0 -z-10 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_82%)]">
        <Suspense fallback={null}>
          <AiBackground />
        </Suspense>
      </div>
      <div className="mx-auto grid max-w-7xl items-center gap-12 pb-20 lg:min-h-screen lg:grid-cols-[1.08fr_0.92fr] lg:pb-0 lg:pt-24">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.div
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/70 px-3 py-2 text-sm font-medium text-slate-700 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/10 dark:text-slate-200"
          >
            <span className="grid size-6 place-items-center rounded-full bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-200">
              <Sparkles size={14} />
            </span>
            {profile.role}
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="max-w-5xl text-5xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-6xl lg:text-7xl"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-3xl text-xl leading-8 text-slate-700 dark:text-slate-200 sm:text-2xl sm:leading-10"
          >
            {profile.headline}
          </motion.p>

          <motion.p variants={fadeUp} className="mt-5 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">
            {profile.bio}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#projects">
              View Projects <ArrowUpRight size={17} />
            </ButtonLink>
            <ButtonLink href={profile.github} variant="secondary">
              <ArrowUpRight size={17} /> GitHub
            </ButtonLink>
            <ButtonLink href={`mailto:${profile.email}`} variant="secondary">
              <Mail size={17} /> Contact
            </ButtonLink>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.18 }}>
          <MagneticHeroCard />
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Backend rigor with AI/NLP curiosity."
      description="I build practical software systems where model output, API design, and data persistence need to work together cleanly."
    >
      <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
        <motion.div variants={fadeUp} className="rounded-lg border border-slate-200/80 bg-white/75 p-7 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06] sm:p-9">
          <p className="text-lg leading-9 text-slate-700 dark:text-slate-200">{profile.bio}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {metrics.map((metric) => (
              <div key={metric.label} className="rounded-lg bg-slate-100/80 p-5 dark:bg-white/10">
                <p className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">{metric.value}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{metric.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div variants={fadeUp} className="rounded-lg border border-slate-200/80 bg-slate-950 p-7 text-white shadow-xl shadow-slate-200/70 dark:border-white/10 dark:shadow-black/20 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-200">Current Focus</p>
          <h3 className="mt-5 text-2xl font-semibold tracking-tight">AI-assisted systems that are useful beyond demos.</h3>
          <p className="mt-5 leading-8 text-slate-300">
            My strongest overlap is backend engineering for intelligent applications: APIs, authentication, databases, and NLP workflows.
          </p>
        </motion.div>
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="A focused stack for intelligent backend products.">
      <motion.div variants={stagger} className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {skills.map(({ title, icon: Icon, items }) => (
          <motion.div
            key={title}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            className="rounded-lg border border-slate-200/80 bg-white/75 p-6 shadow-sm backdrop-blur-xl transition dark:border-white/10 dark:bg-white/[0.06]"
          >
            <div className="grid size-11 place-items-center rounded-lg bg-slate-950 text-white dark:bg-white dark:text-slate-950">
              <Icon size={20} />
            </div>
            <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-950 dark:text-white">{title}</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {items.map((item) => (
                <span key={item} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-slate-200">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Early professional experience with backend delivery.">
      <div className="space-y-5">
        {experience.map(({ company, role, year, icon: Icon, points }) => (
          <motion.article
            key={company}
            variants={fadeUp}
            className="rounded-lg border border-slate-200/80 bg-white/75 p-7 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06] sm:p-8"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-200">
                  <Icon size={22} />
                </span>
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">{company}</h3>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">{role}</p>
                </div>
              </div>
              <span className="w-fit rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 dark:bg-white/10 dark:text-slate-200">
                {year}
              </span>
            </div>
            <div className="mt-7 grid gap-3 md:grid-cols-2">
              {points.map((point) => (
                <p key={point} className="rounded-lg bg-slate-50 p-5 leading-7 text-slate-600 dark:bg-white/10 dark:text-slate-300">
                  {point}
                </p>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Selected engineering work with practical AI and backend depth.">
      <motion.div variants={stagger} className="grid gap-5 lg:grid-cols-3">
        {projects.map(({ title, type, description, tags, href, icon: Icon, featured }) => (
          <motion.a
            key={title}
            variants={fadeUp}
            whileHover={{ y: -7 }}
            href={href}
            target="_blank"
            rel="noreferrer"
            className={cn(
              "group rounded-lg border p-6 shadow-sm backdrop-blur-xl transition focus:outline-none focus:ring-4 focus:ring-sky-500/20",
              featured
                ? "border-slate-300 bg-slate-950 text-white shadow-xl shadow-slate-200/70 dark:border-white/10 dark:shadow-black/20 lg:col-span-1"
                : "border-slate-200/80 bg-white/75 text-slate-950 dark:border-white/10 dark:bg-white/[0.06] dark:text-white",
            )}
          >
            <div className="flex items-start justify-between gap-4">
              <span className={cn("grid size-12 place-items-center rounded-lg", featured ? "bg-white/10 text-sky-200" : "bg-slate-100 text-slate-800 dark:bg-white/10 dark:text-slate-100")}>
                <Icon size={22} />
              </span>
              <ArrowUpRight className="mt-1 opacity-50 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" size={20} />
            </div>
            <p className={cn("mt-6 text-sm font-semibold uppercase tracking-[0.18em]", featured ? "text-sky-200" : "text-sky-600 dark:text-sky-300")}>{type}</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight">{title}</h3>
            <p className={cn("mt-4 leading-7", featured ? "text-slate-300" : "text-slate-600 dark:text-slate-300")}>{description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span key={tag} className={cn("rounded-full px-3 py-1.5 text-xs font-semibold", featured ? "bg-white/10 text-slate-100" : "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200")}>
                  {tag}
                </span>
              ))}
            </div>
          </motion.a>
        ))}
      </motion.div>
    </Section>
  );
}

function AiShowcase() {
  return (
    <Section
      id="ai-showcase"
      eyebrow="AI/NLP Showcase"
      title="Transformer-based Vietnamese NLP, presented with backend discipline."
      description="The showcase emphasizes the engineering layers behind a semantic similarity system: model selection, inference workflows, acceleration, and integration thinking."
      className="bg-slate-50/80 dark:bg-slate-900/30"
    >
      <div className="grid gap-5 md:grid-cols-2">
        {showcase.map(({ title, text, icon: Icon }) => (
          <motion.div
            key={title}
            variants={fadeUp}
            className="rounded-lg border border-slate-200/80 bg-white/75 p-7 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06]"
          >
            <span className="grid size-12 place-items-center rounded-lg bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-200">
              <Icon size={22} />
            </span>
            <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-950 dark:text-white">{title}</h3>
            <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{text}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Achievements() {
  return (
    <Section id="achievements" eyebrow="Achievements" title="Signals of consistency and technical drive.">
      <div className="grid gap-5 md:grid-cols-2">
        {achievements.map(({ title, icon: Icon }) => (
          <motion.div
            key={title}
            variants={fadeUp}
            whileHover={{ y: -5 }}
            className="flex items-center gap-5 rounded-lg border border-slate-200/80 bg-white/75 p-6 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06]"
          >
            <span className="grid size-14 shrink-0 place-items-center rounded-lg bg-slate-950 text-white dark:bg-white dark:text-slate-950">
              <Icon size={24} />
            </span>
            <h3 className="text-xl font-semibold tracking-tight text-slate-950 dark:text-white">{title}</h3>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Open to backend, AI/NLP, and applied engineering opportunities."
      description="For recruiter conversations, collaboration, or project discussion, the fastest path is email or GitHub."
    >
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div variants={fadeUp} className="rounded-lg bg-slate-950 p-8 text-white shadow-xl shadow-slate-200/70 dark:shadow-black/20">
          <h3 className="text-3xl font-semibold tracking-tight">Let’s build useful AI software.</h3>
          <p className="mt-5 leading-8 text-slate-300">
            I bring backend fundamentals, API thinking, and NLP experimentation into systems that are understandable and maintainable.
          </p>
          <ButtonLink href={`mailto:${profile.email}`} variant="secondary">
            <Send size={17} /> Send Email
          </ButtonLink>
        </motion.div>

        <motion.div variants={stagger} className="grid gap-4">
          {contactLinks.map(({ label, value, href, icon: Icon }) => (
            <motion.a
              key={label}
              variants={fadeUp}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              className="group flex items-center justify-between gap-5 rounded-lg border border-slate-200/80 bg-white/75 p-5 shadow-sm backdrop-blur-xl transition hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.06]"
            >
              <span className="flex min-w-0 items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-800 dark:bg-white/10 dark:text-slate-100">
                  <Icon size={21} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                    {label}
                  </span>
                  <span className="mt-1 block truncate text-lg font-semibold tracking-tight text-slate-950 dark:text-white">
                    {value}
                  </span>
                </span>
              </span>
              <ArrowUpRight className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-slate-950 dark:group-hover:text-white" size={20} />
            </motion.a>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="px-4 pb-10 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-slate-200 pt-8 text-sm text-slate-500 dark:border-white/10 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {profile.name}. Built with React, TailwindCSS, and Three.js.</p>
        <a href="#hero" className="font-medium text-slate-700 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">
          Back to top
        </a>
      </div>
    </footer>
  );
}

function App() {
  const [dark, setDark] = useDarkMode();

  return (
    <>
      <LoadingScreen />
      <div className="min-h-screen overflow-hidden bg-white text-slate-950 antialiased selection:bg-sky-200 selection:text-slate-950 dark:bg-slate-950 dark:text-white">
        <Navbar dark={dark} setDark={setDark} />
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <AiShowcase />
          <Achievements />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
