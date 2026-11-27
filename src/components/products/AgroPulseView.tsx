import Link from "next/link";
import { InquiryForm } from "@/components/site/InquiryForm";
import { agropulsePage } from "@/data/products";
import { site } from "@/data/site";

export function AgroPulseView() {
  return (
    <main>
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
        <p className="font-label-md text-label-md font-semibold uppercase tracking-wider text-primary-container">AgroPulse</p>
        <h1 className="mt-3 max-w-3xl font-headline-lg text-4xl leading-tight text-[#0A1A5C] md:text-5xl">{agropulsePage.title}</h1>
        <p className="mt-5 max-w-2xl font-body-md text-lg leading-relaxed text-on-surface-variant">{agropulsePage.body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="inline-flex min-h-12 items-center rounded-full bg-primary-container px-6 font-label-lg text-label-lg font-semibold text-white" href="#walkthrough">
            Request a walkthrough
          </a>
          <Link className="inline-flex min-h-12 items-center rounded-full border border-primary-container px-6 font-label-lg text-label-lg font-semibold text-primary-container" href="/products">
            All products
          </Link>
        </div>
        <p className="mt-6 font-label-sm text-label-sm text-on-surface-variant">{agropulsePage.location}</p>
      </section>

      <section className="bg-[#f4f7fc]">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 md:px-8 lg:grid-cols-2 lg:py-24">
          <div>
            <h2 className="font-headline-lg text-3xl text-[#0A1A5C]">{agropulsePage.problem.title}</h2>
            <p className="mt-4 font-body-md text-body-md leading-relaxed text-on-surface-variant">{agropulsePage.problem.body}</p>
            <ul className="mt-6 space-y-3">
              {agropulsePage.problem.notes.map((note) => (
                <li className="rounded-2xl bg-white px-4 py-3 font-body-sm text-body-sm text-on-surface" key={note}>
                  {note}
                </li>
              ))}
            </ul>
          </div>
          <ul className="space-y-3 self-end">
            {agropulsePage.problem.outcomes.map((item) => (
              <li className="rounded-2xl bg-[#0A1A5C] px-4 py-3 font-body-sm text-body-sm text-white" key={item}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
        <h2 className="font-headline-lg text-3xl text-[#0A1A5C]">{agropulsePage.pillars.title}</h2>
        <p className="mt-4 max-w-2xl font-body-md text-body-md text-on-surface-variant">{agropulsePage.pillars.body}</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {agropulsePage.pillars.items.map((item) => (
            <article className="rounded-3xl bg-white p-6 shadow-[0_12px_32px_-18px_rgba(10,26,92,0.2)]" key={item.title}>
              <h3 className="font-title-md text-title-md text-[#0A1A5C]">{item.title}</h3>
              <p className="mt-3 font-body-sm text-body-sm leading-relaxed text-on-surface-variant">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#f4f7fc]">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <h2 className="font-headline-lg text-3xl text-[#0A1A5C]">{agropulsePage.stages.title}</h2>
          <p className="mt-4 max-w-2xl font-body-md text-body-md text-on-surface-variant">{agropulsePage.stages.body}</p>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {agropulsePage.stages.items.map((stage) => (
              <article className="rounded-3xl bg-white p-6" key={stage.title}>
                <h3 className="font-title-md text-title-md text-[#0A1A5C]">{stage.title}</h3>
                <p className="mt-3 font-body-sm text-body-sm leading-relaxed text-on-surface-variant">{stage.body}</p>
                <ul className="mt-4 space-y-2">
                  {stage.points.map((point) => (
                    <li className="font-label-sm text-label-sm text-on-surface" key={point}>
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="rounded-3xl bg-[#0A1A5C] p-8 text-white md:p-12">
          <h2 className="font-headline-lg text-3xl">{agropulsePage.offline.title}</h2>
          <p className="mt-4 max-w-2xl font-body-md text-body-md text-white/80">{agropulsePage.offline.body}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 pb-16 md:px-8 lg:grid-cols-2 lg:pb-24" id="walkthrough">
        <div>
          <h2 className="font-headline-lg text-3xl text-[#0A1A5C]">{agropulsePage.form.title}</h2>
          <p className="mt-4 font-body-md text-body-md leading-relaxed text-on-surface-variant">{agropulsePage.form.body}</p>
          <a className="mt-6 inline-flex font-label-lg text-label-lg font-semibold text-primary-container" href={site.whatsappHref} rel="noopener noreferrer" target="_blank">
            WhatsApp the systems desk
          </a>
        </div>
        <InquiryForm
          fields={[
            { name: "name", label: "Your full name", placeholder: "e.g. Ibrahim Abubakar", required: true },
            { name: "phone", label: "Phone number (WhatsApp)", placeholder: "+234 801 234 5678", type: "tel", required: true },
            { name: "location", label: "Farm location", placeholder: "e.g. Kaduna or the Keffi corridor", required: true, wide: true },
            { name: "flock", label: "Flock or farm type", type: "select", options: agropulsePage.form.flockTypes, required: true },
          ]}
          replaceOnSuccess
          submitLabel={agropulsePage.form.submit}
          success={agropulsePage.form.success}
          successTitle={agropulsePage.form.successTitle}
        />
      </section>
    </main>
  );
}
