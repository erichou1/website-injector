"use client";

import Image from "next/image";
import Link from "next/link";
import { Github, ExternalLink } from "lucide-react";
import { CHROME_WEB_STORE_URL, GITHUB_ISSUES_URL, GITHUB_REPO_URL } from "@/lib/site";
import { snapStart } from "@/lib/section-snap";

const FOOTER_LINKS = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#pipeline" },
    { label: "Threat Taxonomy", href: "#taxonomy" },
    { label: "Security Model", href: "#architecture" },
  ],
  Engines: [
    { label: "DOM Engine", href: "#engines" },
    { label: "Clipboard Guard", href: "#engines" },
    { label: "Session Monitor", href: "#engines" },
    { label: "Image Analysis", href: "#engines" },
  ],
  Resources: [
    { label: "Chrome Web Store", href: CHROME_WEB_STORE_URL, external: true },
    { label: "GitHub", href: GITHUB_REPO_URL, external: true },
    { label: "Documentation", href: "#", external: false },
    { label: "Changelog", href: "#", external: false },
    { label: "Issues", href: GITHUB_ISSUES_URL, external: true },
  ],
};

export default function Footer() {
  return (
    <footer className={`border-t border-zinc-800 bg-zinc-950 ${snapStart}`}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Top row */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-md ring-1 ring-zinc-800">
                <Image
                  src="/sentiency-logo.png"
                  alt=""
                  fill
                  className="object-cover"
                  sizes="32px"
                />
              </span>
              <span className="text-[15px] font-semibold tracking-tight text-white">
                Sentiency
              </span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-[280px] mb-6">
              Real-time prompt injection defense. Runs entirely in your browser —
              no backend, no telemetry, no compromise.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={CHROME_WEB_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-zinc-500 hover:text-white text-sm transition-colors border border-zinc-800 hover:border-zinc-600 px-3 py-1.5 rounded"
              >
                Chrome Web Store
              </a>
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                className="flex items-center gap-2 text-zinc-500 hover:text-white text-sm transition-colors border border-zinc-800 hover:border-zinc-600 px-3 py-1.5 rounded"
                rel="noopener noreferrer"
              >
                <Github size={14} />
                GitHub
              </a>
              <span className="text-zinc-700 text-xs font-mono">v1.0.0</span>
            </div>
          </div>

          {/* Link groups */}
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group}>
              <div className="text-zinc-400 text-xs font-semibold uppercase tracking-widest mb-4">
                {group}
              </div>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      target={"external" in link && link.external ? "_blank" : undefined}
                      rel={"external" in link && link.external ? "noopener noreferrer" : undefined}
                      className="text-zinc-500 hover:text-zinc-200 text-sm transition-colors flex items-center gap-1.5 group"
                    >
                      {link.label}
                      {"external" in link && link.external && (
                        <ExternalLink
                          size={11}
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                        />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Tech detail strip */}
        <div className="border-t border-zinc-800/60 pt-8 mb-8">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {[
              "Chrome Manifest V3",
              "React 18",
              "Tailwind CSS 3",
              "Webpack 5",
              "gemini-3.1-flash-lite-preview",
              "Shadow DOM",
              "chrome.storage.local",
            ].map((tech) => (
              <span key={tech} className="text-zinc-700 text-[11px] font-mono">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-zinc-800/60 pt-7">
          <p className="text-zinc-600 text-xs">
            &copy; {new Date().getFullYear()} Sentiency. MIT License.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-zinc-700 text-[11px] font-mono">
              No cookies · No tracking · No telemetry
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
