import Link from "next/link";
import { catalog, productsPage } from "@/data/products";

export function ProductsView() {
  return (
    <main>
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
        <h1 className="max-w-3xl font-headline-lg text-4xl leading-tight text-[#0A1A5C] md:text-5xl">{productsPage.title}</h1>
        <p className="mt-5 max-w-2xl font-body-md text-lg leading-relaxed text-on-surface-variant">{productsPage.body}</p>
        <div className="mt-12 flex flex-col gap-6">
          {catalog.map((product) => (
            <article className="rounded-3xl bg-white p-6 shadow-[0_12px_32px_-16px_rgba(10,26,92,0.18)] md:p-10" id={product.id} key={product.id}>
              <p className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">{product.audience}</p>
              <p className="mt-2 inline-flex rounded-full bg-[#eef3fb] px-3 py-1 font-label-sm text-label-sm font-semibold text-primary-container">
                {product.status}
              </p>
              <h2 className="mt-4 font-headline-lg text-3xl text-[#0A1A5C]">{product.name}</h2>
              <p className="mt-3 max-w-2xl font-body-md text-body-md leading-relaxed text-on-surface-variant">{product.body}</p>
              <ul className="mt-6 grid gap-4 md:grid-cols-3">
                {product.features.map((feature) => (
                  <li key={feature.title}>
                    <h3 className="font-title-md text-title-md text-[#0A1A5C]">{feature.title}</h3>
                    <p className="mt-2 font-body-sm text-body-sm leading-relaxed text-on-surface-variant">{feature.body}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link className="inline-flex min-h-12 items-center rounded-full bg-primary-container px-6 font-label-lg text-label-lg font-semibold text-white" href={product.primary.href}>
                  {product.primary.label}
                </Link>
                <Link className="inline-flex min-h-12 items-center rounded-full border border-primary-container px-6 font-label-lg text-label-lg font-semibold text-primary-container" href={product.secondary.href}>
                  {product.secondary.label}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="px-5 pb-16 md:px-8 lg:pb-24">
        <div className="mx-auto max-w-7xl rounded-[32px] bg-[#0A1A5C] px-6 py-14 text-white md:px-12">
          <h2 className="max-w-2xl font-headline-lg text-3xl md:text-4xl">{productsPage.closing.title}</h2>
          <p className="mt-4 max-w-2xl font-body-md text-body-md text-white/80">{productsPage.closing.body}</p>
          <Link className="mt-8 inline-flex min-h-12 items-center rounded-full bg-white px-6 font-label-lg text-label-lg font-semibold text-[#0A1A5C]" href="/contact#discovery">
            Discuss a custom system
          </Link>
        </div>
      </section>
    </main>
  );
}
