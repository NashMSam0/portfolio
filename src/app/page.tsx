import Link from "next/link";
import { Mail, MapPin, Download, ArrowRight, ShieldCheck, Database, Code2, Phone, MessageCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { siteConfig } from "@/lib/site";
import HomeProjects from "@/components/HomeProjects";
import GithubRepos from "@/components/GithubRepos";
import ProfilePhoto from "@/components/ProfilePhoto";
import ContactForm from "@/components/ContactForm";
import { OwnerOnly } from "@/lib/admin-auth";

function Section({ id, kicker, title, children }: { id: string; kicker: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue">{kicker}</p>
      <h2 className="mt-1 text-2xl font-bold text-brand-navy sm:text-3xl">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-brand-navy/10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_0%,rgba(1,218,218,0.16),transparent),radial-gradient(45%_45%_at_85%_20%,rgba(81,31,250,0.12),transparent)]" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 pt-14 sm:pt-16 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/40 bg-brand-cyan/10 px-3 py-1 text-xs font-medium text-brand-blue">
              <span className="size-2 animate-pulse rounded-full bg-brand-cyan" />
              {siteConfig.availability}
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight text-brand-navy sm:text-5xl">
              Hi, I&apos;m {siteConfig.name}.<br />
              <span className="bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple bg-clip-text text-transparent">
                Secure full-stack developer.
              </span>
            </h1>
            <p className="mt-4 max-w-xl leading-relaxed text-brand-navy/65">
              {siteConfig.tagline}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-blue to-brand-purple px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-blue/25 transition hover:brightness-110"
              >
                View projects <ArrowRight size={15} />
              </a>
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-brand-navy/15 bg-white/70 px-5 py-2.5 text-sm font-medium text-brand-navy transition hover:border-brand-blue hover:text-brand-blue"
              >
                <GithubIcon size={15} /> GitHub
              </a>
              <a
                href={siteConfig.cvUrl}
                className="inline-flex items-center gap-2 rounded-full border border-brand-navy/15 bg-white/70 px-5 py-2.5 text-sm font-medium text-brand-navy transition hover:border-brand-blue hover:text-brand-blue"
              >
                <Download size={15} /> CV
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-brand-navy/55">
              <span className="inline-flex items-center gap-1.5"><MapPin size={14} /> {siteConfig.location}</span>
              <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-1.5 hover:text-brand-blue">
                <Mail size={14} /> {siteConfig.email}
              </a>
              {siteConfig.phones.map((p) => (
                <a key={p.href} href={p.href} className="inline-flex items-center gap-1.5 hover:text-brand-blue">
                  <Phone size={14} /> {p.label}
                </a>
              ))}
            </div>
          </div>

          {/* Brand logo */}
          <div className="relative mx-auto w-full max-w-[360px] justify-self-end lg:mx-0">
            <div className="absolute -inset-4 rounded-[2.25rem] bg-gradient-to-br from-brand-cyan/35 via-brand-blue/20 to-brand-purple/35 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white bg-white/90 p-4 shadow-2xl shadow-brand-blue/10 backdrop-blur">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={siteConfig.logoFull}
                alt={`${siteConfig.brandName} — web, application, software & cybersecurity`}
                className="w-full rounded-2xl"
              />
            </div>
          </div>
        </div>

        {/* Value cards */}
        <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-10">
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { icon: <ShieldCheck size={18} />, t: "Security-first", d: "OWASP-aware coding, auth hardening, input validation." },
              { icon: <Code2 size={18} />, t: "ASP.NET · C# · Python", d: "Back-end APIs plus Angular / JavaScript front-ends." },
              { icon: <Database size={18} />, t: "Databases", d: "SQL modelling, migrations, least-privilege access." },
            ].map((c) => (
              <div
                key={c.t}
                className="flex gap-3 rounded-2xl border border-brand-navy/10 bg-white/75 p-4 shadow-sm shadow-brand-blue/5 backdrop-blur transition hover:border-brand-cyan/40"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-cyan/20 to-brand-blue/15 text-brand-blue">
                  {c.icon}
                </span>
                <div>
                  <p className="font-semibold text-brand-navy">{c.t}</p>
                  <p className="text-sm text-brand-navy/60">{c.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <Section id="about" kicker="About" title="Cybersecurity student, building secure software">
        <div className="grid items-start gap-8 lg:grid-cols-[280px_1fr]">
          <ProfilePhoto />
          <div>
            <p className="max-w-3xl leading-relaxed text-brand-navy/75">{siteConfig.about}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {siteConfig.quickFacts.map(([k, v]) => (
                <div key={k} className="rounded-xl border border-brand-navy/10 bg-white/75 px-4 py-3 shadow-sm shadow-brand-blue/5 backdrop-blur">
                  <p className="text-[11px] uppercase tracking-wider text-brand-navy/45">{k}</p>
                  <p className="mt-0.5 text-sm font-semibold text-brand-navy">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* SKILLS */}
      <Section id="skills" kicker="Skills" title="What I work with">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(siteConfig.skills).map(([group, items]) => (
            <div key={group} className="rounded-2xl border border-brand-navy/10 bg-white/75 p-5 shadow-sm shadow-brand-blue/5 backdrop-blur">
              <h3 className="font-semibold text-brand-blue">{group}</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-brand-navy/70">
                {(items as string[]).map((s) => (
                  <li key={s} className="flex gap-2"><span className="text-brand-cyan">▸</span>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* PROJECTS */}
      <Section id="projects" kicker="Projects" title="Selected work — with live previews & files">
        <HomeProjects />
        <OwnerOnly>
          <p className="mt-4 text-sm text-brand-navy/50">
            Own this site? <Link href="/admin" className="text-brand-blue underline">Add / edit projects here →</Link>
          </p>
        </OwnerOnly>
      </Section>

      {/* GITHUB */}
      <Section id="github" kicker="GitHub" title="Fresh from my repositories">
        <GithubRepos />
      </Section>

      {/* EXPERIENCE */}
      <Section id="experience" kicker="Experience" title="Where I've been">
        <div className="grid gap-4 lg:grid-cols-2">
          {siteConfig.experience.map((e) => (
            <div key={e.title} className="rounded-2xl border border-brand-navy/10 bg-white/75 p-6 shadow-sm shadow-brand-blue/5 backdrop-blur">
              <p className="text-xs font-semibold text-brand-blue">{e.period}</p>
              <h3 className="mt-1 font-semibold text-brand-navy">{e.title}</h3>
              <p className="text-sm text-brand-navy/55">{e.org}</p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-brand-navy/70">
                {e.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" kicker="Contact" title="Contact me at">
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-brand-navy/10 bg-gradient-to-br from-brand-cyan/15 via-white/70 to-brand-purple/15 p-6 shadow-sm shadow-brand-blue/5 backdrop-blur">
            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 rounded-xl border border-white bg-white/80 px-4 py-3 text-brand-navy shadow-sm transition hover:border-brand-cyan/50 hover:text-brand-blue"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-cyan/15 text-brand-blue">
                  <Mail size={16} />
                </span>
                <span className="break-all">{siteConfig.email}</span>
              </a>
              {siteConfig.phones.map((p) => (
                <a
                  key={p.href}
                  href={p.href}
                  className="flex items-center gap-3 rounded-xl border border-white bg-white/80 px-4 py-3 text-brand-navy shadow-sm transition hover:border-brand-cyan/50 hover:text-brand-blue"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-cyan/15 text-brand-blue">
                    <Phone size={16} />
                  </span>
                  {p.label}
                </a>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {siteConfig.phones.map((p) => (
                <a
                  key={p.wa}
                  href={`https://wa.me/${p.wa}?text=${encodeURIComponent("Hi Nyasha, I found your portfolio and would like to get in touch.")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/50 bg-brand-cyan/10 px-4 py-2 text-sm font-medium text-brand-blue transition hover:bg-brand-cyan/20"
                >
                  <MessageCircle size={15} /> WhatsApp {p.label}
                </a>
              ))}
              <a
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-brand-navy/15 bg-white/70 px-4 py-2 text-sm font-medium text-brand-navy transition hover:border-brand-blue hover:text-brand-blue"
              >
                <LinkedinIcon size={15} /> LinkedIn
              </a>
            </div>
          </div>
          <ContactForm />
        </div>
      </Section>
    </main>
  );
}
