import { AsciiWave } from "../ascii-wave/ascii-wave.component";
import { SITE_FOOTER_CONFIG as C } from "./site-footer.config";

/** Type in an empty black sky, one wave under it. The crest climbs past the rule. */
export function SiteFooter() {
  return (
    <footer className="site-footer relative z-10 flex min-h-svh flex-col overflow-hidden pt-[14svh]">
      <div className="relative z-10 px-6 md:px-10">
        <p className="font-display text-[1.75rem] font-medium leading-none tracking-[-0.04em] text-white">
          {C.name}
          <sup className="ml-1.5 align-super text-[0.5em] leading-none tracking-[-0.02em] text-white/65">{C.region}</sup>
        </p>
        <p className="mt-6 text-lg leading-[1.5] text-white/65 md:text-xl">
          {C.tagline}{" "}
          <a
            href={C.author.href}
            target="_blank"
            rel="noreferrer"
            className="text-white underline decoration-white/40 underline-offset-4 transition-colors duration-300 hover:decoration-white"
          >
            {C.author.label}
          </a>
        </p>
      </div>
      <div className="relative mx-6 mt-12 border-t border-white/15 pt-5 md:mx-10">
        <p className="text-base text-white/65">{C.legal}</p>
      </div>
      <div className="mt-auto pt-10 md:pt-6">
        <AsciiWave />
      </div>
    </footer>
  );
}
