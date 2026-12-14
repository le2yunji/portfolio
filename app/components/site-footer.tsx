import { ArrowUpRight } from "./arrow-up-right";

export function SiteFooter() {
  return (
    <footer className="bg-[#171816] text-white" id="about">
      <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">
              Get in touch
            </p>
            <h2 className="text-[clamp(3.2rem,7vw,6.5rem)] font-semibold leading-none tracking-[-0.055em]">
              연락
            </h2>
          </div>
          <div className="flex flex-col justify-end border-t border-white/20 lg:border-t-0">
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
          </div>
        </div>
        <p className="mt-24 border-t border-white/10 pt-7 text-[11px] text-white/35">
          © 2026 YUNJI LEE. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}
