import Link from "next/link";
import { ToolPicker } from "@/components/solutions/ToolPicker";
import { site } from "@/data/site";
import { solutionsPage } from "@/data/solutions";

export function SolutionsView() {
  return (
    <main>
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
        <h1 className="max-w-3xl font-headline-lg text-4xl leading-tight text-[#0A1A5C] md:text-5xl">{solutionsPage.title}</h1>
        <p className="mt-5 max-w-2xl font-body-md text-lg leading-relaxed text-on-surface-variant">{solutionsPage.body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link className="inline-flex min-h-12 items-center rounded-full bg-primary-container px-6 font-label-lg text-label-lg font-semibold text-white" href="/contact">
            Start a project
          </Link>
          <Link className="inline-flex min-h-12 items-center rounded-full border border-primary-container px-6 font-label-lg text-label-lg font-semibold text-primary-container" href="/products">
            Explore ready tools
          </Link>
        </div>
      </section>

      <section className="bg-[#f4f7fc]">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <h2 className="font-headline-lg text-3xl text-[#0A1A5C]">{solutionsPage.industries.title}</h2>
          <p className="mt-4 max-w-2xl font-body-md text-body-md text-on-surface-variant">{solutionsPage.industries.body}</p>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {solutionsPage.industries.items.map((item) => (
              <Link className="overflow-hidden rounded-3xl bg-white shadow-[0_12px_32px_-16px_rgba(10,26,92,0.18)]" href={item.href} key={item.title}>
                <img alt="" className="h-44 w-full object-cover" src={item.image} />
                <div className="p-6">
                  <h3 className="font-title-md text-title-md text-[#0A1A5C]">{item.title}</h3>
                  <p className="mt-3 font-body-sm text-body-sm leading-relaxed text-on-surface-variant">{item.body}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-start gap-8 px-5 py-16 md:px-8 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="font-label-md text-label-md font-semibold uppercase tracking-wider text-primary-container">{solutionsPage.tools.eyebrow}</p>
          <h2 className="mt-3 font-headline-lg text-3xl text-[#0A1A5C]">{solutionsPage.tools.title}</h2>
          <p className="mt-4 font-body-md text-body-md text-on-surface-variant">{solutionsPage.tools.body}</p>
        </div>
        <ToolPicker />
      </section>

      <section className="bg-[#f4f7fc]">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <p className="font-label-md text-label-md font-semibold uppercase tracking-wider text-primary-container">{solutionsPage.method.eyebrow}</p>
          <h2 className="mt-3 font-headline-lg text-3xl text-[#0A1A5C]">{solutionsPage.method.title}</h2>
          <p className="mt-4 max-w-2xl font-body-md text-body-md text-on-surface-variant">{solutionsPage.method.body}</p>
          <ol className="mt-10 grid gap-4 lg:grid-cols-3">
            {solutionsPage.method.steps.map((step, index) => (
              <li className="rounded-3xl bg-white p-6" key={step.title}>
                <span className="font-label-md text-label-md font-semibold text-[#19B4DB]">0{index + 1}</span>
                <h3 className="mt-3 font-title-md text-title-md text-[#0A1A5C]">{step.title}</h3>
                <p className="mt-3 font-body-sm text-body-sm leading-relaxed text-on-surface-variant">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl rounded-[32px] bg-gradient-to-r from-[#0A1A5C] via-[#0B63C5] to-[#19B4DB] px-6 py-14 text-white md:px-12">
          <h2 className="max-w-2xl font-headline-lg text-3xl md:text-4xl">{solutionsPage.closing.title}</h2>
          <p className="mt-4 max-w-2xl font-body-md text-body-md text-white/85">{solutionsPage.closing.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="inline-flex min-h-12 items-center rounded-full bg-white px-6 font-label-lg text-label-lg font-semibold text-[#0A1A5C]" href="/contact#discovery">
              Schedule an engineering review
            </Link>
            <a className="inline-flex min-h-12 items-center rounded-full border border-white/40 px-6 font-label-lg text-label-lg font-semibold" href={site.whatsappHref} rel="noopener noreferrer" target="_blank">
              WhatsApp
            </a>
          </div>
          <p className="mt-6 font-label-sm text-label-sm text-white/75">
            {site.phone} · {site.address}
          </p>
        </div>
      </section>
    </main>
  );
}
