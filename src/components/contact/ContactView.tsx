import { InquiryForm } from "@/components/site/InquiryForm";
import { contactPage } from "@/data/contact";
import { site } from "@/data/site";

export function ContactView() {
  return (
    <main>
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-20">
        <p className="font-label-md text-label-md font-semibold uppercase tracking-wider text-primary-container">{contactPage.eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-headline-lg text-4xl leading-tight text-[#0A1A5C] md:text-5xl">{contactPage.title}</h1>
        <p className="mt-5 max-w-2xl font-body-md text-lg leading-relaxed text-on-surface-variant">{contactPage.body}</p>
      </section>

      <section className="bg-[#f4f7fc]">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 md:px-8 lg:grid-cols-12">
          <div className="rounded-3xl bg-white p-6 shadow-[0_12px_32px_-16px_rgba(10,26,92,0.16)] lg:col-span-7 lg:p-8">
            <p className="font-label-sm text-label-sm uppercase tracking-wider text-outline">{contactPage.form.eyebrow}</p>
            <h2 className="mt-2 font-headline-lg text-2xl text-[#0A1A5C]">{contactPage.form.title}</h2>
            <p className="mt-2 font-body-sm text-body-sm text-on-surface-variant">{contactPage.form.body}</p>
            <div className="mt-6">
              <InquiryForm
                domains={contactPage.form.domains}
                fields={[
                  { name: "name", label: "Your name", hint: "Required", placeholder: "e.g. Aliyu Danladi or Chidinma Eze", required: true },
                  { name: "business", label: "Business or institution", hint: "Required", placeholder: "e.g. Grand Agro Farms or Apex Academy", required: true },
                  { name: "contact", label: "Phone or direct email", hint: "Direct callback", placeholder: "e.g. +234 803 000 0000 or name@company.ng", required: true, wide: true },
                  {
                    name: "problem",
                    label: "What’s the problem you want solved?",
                    hint: "Plain English",
                    placeholder: "Describe how you currently track records, where information gets lost, or what tasks consume too much time.",
                    required: true,
                    type: "textarea",
                  },
                ]}
                id="discovery"
                submitLabel={contactPage.form.submit}
                success={contactPage.form.success}
              />
            </div>
            <p className="mt-6 font-body-sm text-body-sm text-on-surface-variant">
              {contactPage.form.nda}{" "}
              <a className="font-semibold text-primary" href={`mailto:${site.email}?subject=Direct%20NDA%20Request`}>
                Request a formal NDA
              </a>
            </p>
            <p className="mt-2 font-label-sm text-label-sm text-outline">{contactPage.form.confidential}</p>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-5">
            <article className="rounded-3xl bg-gradient-to-br from-[#0A1A5C] to-[#0B63C5] p-6 text-white">
              <p className="font-label-sm text-label-sm uppercase tracking-wider text-[#19B4DB]">{contactPage.channels.whatsapp.badge}</p>
              <h2 className="mt-3 font-title-md text-title-md">{contactPage.channels.whatsapp.title}</h2>
              <p className="mt-2 font-body-sm text-body-sm text-white/80">{contactPage.channels.whatsapp.body}</p>
              <p className="mt-4 font-headline-lg text-2xl">{site.phone}</p>
              <a className="mt-5 inline-flex min-h-12 items-center rounded-full bg-white px-6 font-label-lg text-label-lg font-semibold text-[#0A1A5C]" href={site.whatsappHref} rel="noopener noreferrer" target="_blank">
                Chat on WhatsApp
              </a>
            </article>
            <article className="rounded-3xl bg-white p-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-title-md text-title-md text-[#0A1A5C]">{contactPage.channels.call.title}</h2>
                <span className="rounded-full bg-[#eef3fb] px-2 py-1 font-label-sm text-label-sm text-primary">{contactPage.channels.call.duration}</span>
              </div>
              <p className="mt-2 font-body-sm text-body-sm text-on-surface-variant">{contactPage.channels.call.body}</p>
              <a className="mt-4 inline-flex min-h-11 items-center rounded-full bg-[#eef3fb] px-5 font-label-lg text-label-lg font-semibold text-primary" href="#discovery">
                Schedule on this page
              </a>
            </article>
            <div className="grid gap-4 sm:grid-cols-2">
              <article className="rounded-3xl bg-white p-5">
                <h2 className="font-label-md text-label-md font-semibold text-[#0A1A5C]">Phone</h2>
                <a className="mt-2 block font-body-sm text-body-sm text-primary" href={site.phoneHref}>
                  {site.phone}
                </a>
                <p className="mt-2 font-label-sm text-label-sm text-on-surface-variant">{site.hours}</p>
              </article>
              <article className="rounded-3xl bg-white p-5">
                <h2 className="font-label-md text-label-md font-semibold text-[#0A1A5C]">Email</h2>
                <a className="mt-2 block font-body-sm text-body-sm text-primary" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
                <p className="mt-2 font-label-sm text-label-sm text-on-surface-variant">Send briefs, registers, or tender packets.</p>
              </article>
            </div>
            <article className="rounded-3xl bg-white p-5">
              <h2 className="font-label-md text-label-md font-semibold text-[#0A1A5C]">Abuja office</h2>
              <p className="mt-2 font-body-sm text-body-sm text-on-surface-variant">{site.address}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
        <h2 className="font-headline-lg text-3xl text-[#0A1A5C]">{contactPage.steps.title}</h2>
        <p className="mt-4 max-w-2xl font-body-md text-body-md text-on-surface-variant">{contactPage.steps.body}</p>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {contactPage.steps.items.map((step, index) => (
            <li className="rounded-3xl bg-[#f4f7fc] p-6" key={step.title}>
              <span className="font-label-md text-label-md font-semibold text-primary-container">0{index + 1}</span>
              <h3 className="mt-3 font-title-md text-title-md text-[#0A1A5C]">{step.title}</h3>
              <p className="mt-3 font-body-sm text-body-sm leading-relaxed text-on-surface-variant">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
