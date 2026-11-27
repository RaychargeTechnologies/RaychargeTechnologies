"use client";

import { useState } from "react";
import { CtaGroup } from "@/components/site/CtaGroup";
import { servicesPage } from "@/data/services";

export function ServicesView() {
  const [active, setActive] = useState(servicesPage.sectors[0].id);
  const sector = servicesPage.sectors.find((item) => item.id === active) ?? servicesPage.sectors[0];

  return (
    <main>
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
        <h1 className="max-w-3xl font-headline-lg text-4xl leading-tight text-[#0A1A5C] md:text-5xl">{servicesPage.title}</h1>
        <p className="mt-5 max-w-2xl font-body-md text-lg leading-relaxed text-on-surface-variant">{servicesPage.body}</p>
      </section>

      <section className="bg-[#f4f7fc]">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <h2 className="font-headline-lg text-3xl text-[#0A1A5C] md:text-4xl">{servicesPage.capabilitiesIntro}</h2>
          <p className="mt-4 max-w-2xl font-body-md text-body-md text-on-surface-variant">{servicesPage.capabilitiesBody}</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {servicesPage.capabilities.map((item) => (
              <article className="rounded-3xl bg-white p-6" key={item.title}>
                <h3 className="font-title-md text-title-md text-[#0A1A5C]">{item.title}</h3>
                <p className="mt-3 font-body-sm text-body-sm leading-relaxed text-on-surface-variant">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
        <h2 className="font-headline-lg text-3xl text-[#0A1A5C] md:text-4xl">{servicesPage.sectorsIntro}</h2>
        <p className="mt-4 max-w-2xl font-body-md text-body-md text-on-surface-variant">{servicesPage.sectorsBody}</p>
        <div className="mt-8 flex flex-wrap gap-2">
          {servicesPage.sectors.map((item) => (
            <button
              className={`min-h-11 rounded-full px-5 font-label-lg text-label-lg ${item.id === sector.id ? "bg-primary-container text-white" : "bg-[#eef3fb] text-on-surface"}`}
              key={item.id}
              onClick={() => setActive(item.id)}
              type="button"
            >
              {item.label}
            </button>
          ))}
        </div>
        <article className="mt-6 grid gap-8 rounded-3xl bg-white p-6 shadow-[0_12px_32px_-16px_rgba(10,26,92,0.18)] lg:grid-cols-2 lg:p-10">
          <div>
            <h3 className="font-headline-lg text-2xl text-[#0A1A5C]">{sector.title}</h3>
            <p className="mt-3 font-body-md text-body-md leading-relaxed text-on-surface-variant">{sector.body}</p>
            <ul className="mt-6 space-y-3">
              {sector.points.map((point) => (
                <li className="font-body-sm text-body-sm text-on-surface" key={point}>
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-end rounded-2xl bg-[#0A1A5C] p-6 text-white">
            <p className="font-label-sm text-label-sm uppercase tracking-wider text-[#19B4DB]">{sector.example}</p>
            <p className="mt-2 font-title-md text-title-md">{sector.exampleDetail}</p>
          </div>
        </article>
      </section>

      <section className="bg-[#f4f7fc]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-16 md:px-8 lg:grid-cols-2 lg:py-24">
          <div>
            <h2 className="font-headline-lg text-3xl text-[#0A1A5C]">{servicesPage.topology.title}</h2>
            <p className="mt-4 font-body-md text-body-md leading-relaxed text-on-surface-variant">{servicesPage.topology.body}</p>
          </div>
          <img alt={servicesPage.topology.image.alt} className="w-full rounded-3xl bg-white object-contain" src={servicesPage.topology.image.src} />
        </div>
      </section>

      <section className="px-5 py-16 md:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl rounded-[32px] bg-gradient-to-r from-[#0A1A5C] via-[#0B63C5] to-[#19B4DB] px-6 py-14 text-white md:px-12">
          <h2 className="max-w-2xl font-headline-lg text-3xl md:text-4xl">{servicesPage.closing.title}</h2>
          <p className="mt-4 max-w-2xl font-body-md text-body-md text-white/85">{servicesPage.closing.body}</p>
          <CtaGroup className="mt-8" tone="onDark" />
        </div>
      </section>
    </main>
  );
}
