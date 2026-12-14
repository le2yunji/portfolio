import { useState } from "react";

import { ArrowUpRight } from "./arrow-up-right";

export function SiteFooter() {
  const [copied, setCopied] = useState(false);
  const email = "le2yunji@gmail.com";

  const copyEmail = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <footer className="bg-[#171816] text-white" id="about">
      <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">
              Get in touch
            </p>
            <h2 className="text-[clamp(3.2rem,7vw,6.5rem)] font-semibold leading-none tracking-[-0.055em]">
              Contact
            </h2>
          </div>
          <div className="flex flex-col justify-end border-t border-white/20 lg:border-t-0">
            <div className="grid grid-cols-[88px_minmax(0,1fr)_auto] items-center border-b border-white/15 py-4">
              <span className="font-mono text-[10px] tracking-[0.1em] text-white/35">
                EMAIL
              </span>
              <a
                aria-label="이메일"
                className="min-w-0 truncate text-base font-medium transition-colors hover:text-[#7fa4ff]"
                href={`mailto:${email}`}
              >
                {email}
              </a>
              <button
                aria-label="이메일 주소 복사"
                className="ml-4 shrink-0 rounded-full border border-white/20 px-3 py-1.5 text-[10px] font-semibold tracking-[0.08em] text-white/60 transition-colors hover:border-white/50 hover:text-white"
                onClick={copyEmail}
                type="button"
              >
                {copied ? "복사됨" : "복사"}
              </button>
            </div>
            <a
              aria-label="GitHub"
              className="group grid grid-cols-[88px_1fr_auto] items-center border-b border-white/15 py-4 transition-colors hover:text-[#7fa4ff]"
              href="https://github.com/le2yunji"
              rel="noreferrer"
              target="_blank"
            >
              <span className="font-mono text-[10px] tracking-[0.1em] text-white/35">
                GITHUB
              </span>
              <span className="text-base font-medium">github.com/le2yunji</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <a
              aria-label="블로그"
              className="group grid grid-cols-[88px_1fr_auto] items-center border-b border-white/15 py-4 transition-colors hover:text-[#7fa4ff]"
              href="https://velog.io/@leeyunji00/posts"
              rel="noreferrer"
              target="_blank"
            >
              <span className="font-mono text-[10px] tracking-[0.1em] text-white/35">
                BLOG
              </span>
              <span className="text-base font-medium">velog.io/@leeyunji00</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </div>
        </div>
        <p className="mt-24 border-t border-white/10 pt-7 text-[11px] text-white/35">
          © 2026 YUNJI LEE. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}
