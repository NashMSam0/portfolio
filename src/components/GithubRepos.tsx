"use client";

import { useEffect, useState } from "react";
import { Star, ExternalLink } from "lucide-react";
import { GithubIcon } from "./icons";
import { siteConfig } from "@/lib/site";
import type { GithubRepo } from "@/lib/github";

export default function GithubRepos() {
  const username = siteConfig.githubUsername;
  const unconfigured = !username || username === "your-github-username";
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("loading");

  // Subscribe to the GitHub API — setState only inside async callbacks.
  useEffect(() => {
    if (unconfigured) return;
    let alive = true;
    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .then((d) => {
        if (!alive) return;
        setRepos(d);
        setStatus("idle");
      })
      .catch(() => {
        if (alive) setStatus("error");
      });
    return () => {
      alive = false;
    };
  }, [username, unconfigured]);

  if (unconfigured) {
    return (
      <div className="rounded-2xl border border-dashed border-brand-navy/15 bg-white/60 p-6 text-sm text-brand-navy/60">
        <p className="font-semibold text-brand-navy">Connect your GitHub to auto-show repos here</p>
        <p className="mt-1">
          Edit <code className="rounded bg-brand-navy/5 px-1">src/lib/site.ts</code> → set{" "}
          <code className="rounded bg-brand-navy/5 px-1">githubUsername</code> to your handle. Your
          latest 6 repos will appear automatically.
        </p>
        <a
          href={siteConfig.githubUrl}
          className="mt-3 inline-flex items-center gap-2 rounded-full bg-brand-navy px-4 py-2 text-white transition hover:bg-brand-blue"
        >
          <GithubIcon size={15} /> Open GitHub profile
        </a>
      </div>
    );
  }

  if (status === "loading") return <p className="text-sm text-brand-navy/50">Loading GitHub repos…</p>;
  if (status === "error")
    return <p className="text-sm text-brand-navy/50">Couldn&apos;t load GitHub repos right now.</p>;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {repos.map((r) => {
        const live = r.homepage?.trim()
          ? r.homepage.startsWith("http")
            ? r.homepage
            : `https://${r.homepage}`
          : null;
        return (
          <div
            key={r.id}
            className="flex flex-col rounded-2xl border border-brand-navy/10 bg-white/80 p-5 shadow-sm shadow-brand-blue/5 backdrop-blur transition hover:-translate-y-0.5 hover:border-brand-cyan/50 hover:shadow-lg hover:shadow-brand-blue/10"
          >
            <a
              href={r.html_url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-brand-navy transition hover:text-brand-blue"
            >
              <GithubIcon size={16} className="shrink-0 text-brand-navy/45" />
              <span className="truncate font-semibold">{r.name}</span>
            </a>
            <p className="mt-2 line-clamp-2 min-h-10 text-sm text-brand-navy/60">
              {r.description ?? "No description yet."}
            </p>
            <div className="mt-3 flex items-center gap-3 text-xs text-brand-navy/45">
              {r.language && <span className="rounded bg-brand-navy/5 px-2 py-0.5">{r.language}</span>}
              <span className="inline-flex items-center gap-1">
                <Star size={12} /> {r.stargazers_count}
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 pt-1">
              {live && (
                <a
                  href={live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-brand-blue to-brand-purple px-3 py-1.5 text-xs font-semibold text-white shadow-md shadow-brand-blue/20 transition hover:brightness-110"
                >
                  <ExternalLink size={13} /> Live website
                </a>
              )}
              <a
                href={r.html_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-brand-navy/15 px-3 py-1.5 text-xs font-medium text-brand-navy transition hover:border-brand-blue hover:text-brand-blue"
              >
                <GithubIcon size={13} /> Repository
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
}
