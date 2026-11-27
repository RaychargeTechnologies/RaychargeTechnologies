import Link from "next/link";
import { about, team } from "@/data/about";
import { site } from "@/data/site";

export function AboutView() {
  return (
    <main>
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
        <p className="font-label-md text-label-md font-semibold uppercase tracking-wider text-primary-container">{about.eyebrow}</p>
        <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="font-display-hero text-4xl leading-tight tracking-tight text-[#0A1A5C] md:text-display-hero">{about.title}</h1>
            <p className="mt-5 max-w-2xl font-body-md text-lg leading-relaxed text-on-surface-variant">{about.body}</p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-[0_12px_32px_-16px_rgba(10,26,92,0.2)] lg:col-span-4">
            <p className="font-title-md text-title-md text-[#0A1A5C]">Abuja systems foundry</p>
            <p className="mt-2 font-body-sm text-body-sm leading-relaxed text-on-surface-variant">
              Software engineered for national realities, including sites that lose power or signal.
            </p>
          </div>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {about.proof.map((item) => (
            <article className="rounded-3xl bg-white p-6 shadow-[0_12px_32px_-18px_rgba(10,26,92,0.2)]" key={item.title}>
              <div className="flex items-center justify-between">
                <p className="font-label-sm text-label-sm uppercase tracking-wider text-outline">{item.label}</p>
                <span className="material-symbols-outlined text-primary-container">{item.icon}</span>
              </div>
              <h2 className="mt-4 font-title-md text-title-md text-[#0A1A5C]">{item.title}</h2>
              <p className="mt-2 font-body-sm text-body-sm leading-relaxed text-on-surface-variant">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#f4f7fc]">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <p className="font-label-md text-label-md font-semibold uppercase tracking-wider text-primary-container">{about.principles.eyebrow}</p>
          <h2 className="mt-3 max-w-3xl font-headline-lg text-3xl text-[#0A1A5C] md:text-4xl">{about.principles.title}</h2>
          <p className="mt-4 max-w-2xl font-body-md text-body-md text-on-surface-variant">{about.principles.body}</p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {about.principles.items.map((item) => (
              <article className="rounded-3xl bg-white p-6" key={item.title}>
                <span className="material-symbols-outlined text-primary-container">{item.icon}</span>
                <h3 className="mt-4 font-title-md text-title-md text-[#0A1A5C]">{item.title}</h3>
                <p className="mt-3 font-body-sm text-body-sm leading-relaxed text-on-surface-variant">{item.body}</p>
                <p className="mt-5 rounded-xl bg-[#f4f7fc] px-3 py-2 font-label-sm text-label-sm text-on-surface">{item.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-label-md text-label-md font-semibold uppercase tracking-wider text-primary-container">{about.team.eyebrow}</p>
            <h2 className="mt-3 font-headline-lg text-3xl text-[#0A1A5C] md:text-4xl">{about.team.title}</h2>
            <p className="mt-3 font-body-md text-body-md text-on-surface-variant">{about.team.body}</p>
          </div>
          <p className="font-label-md text-label-md text-on-surface-variant">{about.team.location}</p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {team.map((person) => (
            <article className="flex flex-col rounded-3xl bg-white p-6 shadow-[0_12px_32px_-18px_rgba(10,26,92,0.2)]" key={person.name}>
              <div className={`relative mb-5 aspect-[4/3] overflow-hidden rounded-2xl ${person.image.frame}`}>
                <img alt={person.image.alt} className={`h-full w-full ${person.image.fit}`} src={person.image.src} />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/30 to-transparent" />
                <p className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 font-label-sm text-label-sm font-semibold text-on-surface">
                  {person.badge}
                </p>
              </div>
              <h3 className="font-title-md text-title-md text-[#0A1A5C]">{person.name}</h3>
              <p className="mt-1 font-label-md text-label-md font-semibold text-primary">{person.role}</p>
              <p className="mt-3 font-body-sm text-body-sm leading-relaxed text-on-surface-variant">{person.quote}</p>
              <p className="mt-5 flex items-center justify-between rounded-xl bg-[#f4f7fc] px-4 py-3 font-label-sm text-label-sm">
                <span className="uppercase tracking-wider text-outline">Focus</span>
                <span className="text-on-surface">{person.focus}</span>
              </p>
            </article>
          ))}
          <article className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#eef3fb] to-[#d8e2ff] p-6">
            <div>
              <span className="material-symbols-outlined text-primary-container">{about.cadence.icon}</span>
              <h3 className="mt-4 font-title-md text-title-md text-[#0A1A5C]">{about.cadence.title}</h3>
              <p className="mt-3 font-body-sm text-body-sm leading-relaxed text-on-surface-variant">{about.cadence.body}</p>
            </div>
            <ul className="mt-6 space-y-2">
              {about.cadence.points.map((point) => (
                <li className="font-label-sm text-label-sm text-on-surface" key={point}>
                  {point}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="px-5 pb-16 md:px-8 lg:pb-24">
        <div className="mx-auto max-w-7xl rounded-[32px] bg-gradient-to-r from-[#0A1A5C] via-[#0B63C5] to-[#19B4DB] px-6 py-14 text-center text-white md:px-12">
          <p className="font-label-sm text-label-sm uppercase tracking-widest text-white/80">{about.closing.eyebrow}</p>
          <h2 className="mx-auto mt-3 max-w-2xl font-headline-lg text-3xl md:text-4xl">{about.closing.title}</h2>
          <p className="mx-auto mt-4 max-w-xl font-body-md text-body-md text-white/85">{about.closing.body}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 font-label-lg text-label-lg font-semibold text-[#0A1A5C]" href="/contact#discovery">
              Book a discovery call
            </Link>
            <a
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 bg-white/10 px-6 font-label-lg text-label-lg font-semibold text-white"
              href={site.whatsappHref}
              rel="noopener noreferrer"
              target="_blank"
            >
              Message on WhatsApp
            </a>
          </div>
          <p className="mt-6 font-label-sm text-label-sm text-white/75">{about.closing.note}</p>
        </div>
      </section>
    </main>
  );
}
