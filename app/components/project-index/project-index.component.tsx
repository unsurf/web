"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { DecodePicture } from "../decode-picture/decode-picture.component";
import { PROJECTS, PROJECT_INDEX_CONFIG as C } from "./project-index.config";

type ProjectName = (typeof PROJECTS)[number]["name"];

/** Names on the left, one window on the right that decodes whichever project you point at. */
export function ProjectIndex() {
  const [selected, setSelected] = useState<ProjectName>(PROJECTS[0].name);
  const project = PROJECTS.find((p) => p.name === selected) ?? PROJECTS[0];

  return (
    <section id={C.sectionId} aria-labelledby="work-title" className="px-6 md:px-10">
      <h2 id="work-title" className="sr-only">
        {C.heading}
      </h2>
      <div className="md:grid md:min-h-svh md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center md:gap-14">
        <ul className="flex flex-col gap-14 md:gap-0">
          {PROJECTS.map((p) => (
            <li key={p.name}>
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                data-ripple=""
                data-selected={p.name === selected}
                onPointerEnter={() => setSelected(p.name)}
                onFocus={() => setSelected(p.name)}
                className="group block outline-offset-8 md:py-5"
              >
                <DecodePicture src={p.picture} className="mb-5 aspect-[16/10] w-full border border-white/15 md:hidden" />
                <span className="block font-display text-[clamp(1.9rem,3.9vw,4rem)] font-medium leading-none tracking-[-0.05em] text-white transition-[color,translate] duration-500 ease-[cubic-bezier(.16,1,.3,1)] md:text-white/60 md:group-data-[selected=true]:translate-x-3 md:group-data-[selected=true]:text-white">
                  {p.name}
                </span>
                <span className="mt-3 block text-[17px] leading-6 text-white/65 transition-[translate] duration-500 ease-[cubic-bezier(.16,1,.3,1)] md:group-data-[selected=true]:translate-x-3">
                  {p.blurb}
                  <span className="sr-only"> ({C.externalHint})</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div aria-hidden className="hidden md:block">
          <DecodePicture key={project.name} src={project.picture} className="aspect-[16/10] max-h-[78svh] w-full border border-white/20" />
          <p className="mt-4 flex items-center justify-between text-[17px] text-white/65">
            {new URL(project.href).host}
            <ArrowUpRight strokeWidth={1.5} className="size-5" />
          </p>
        </div>
      </div>
    </section>
  );
}
