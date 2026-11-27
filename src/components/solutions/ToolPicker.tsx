"use client";

import { useState } from "react";
import Link from "next/link";
import { solutionsPage } from "@/data/solutions";

export function ToolPicker() {
  const [active, setActive] = useState(solutionsPage.tools.items[0].name);
  const tool = solutionsPage.tools.items.find((item) => item.name === active) ?? solutionsPage.tools.items[0];

  return (
    <div className="rounded-3xl bg-white p-6 shadow-[0_12px_32px_-16px_rgba(10,26,92,0.18)]">
      <div className="flex flex-wrap gap-2 rounded-full bg-[#eef3fb] p-1">
        {solutionsPage.tools.items.map((item) => (
          <button
            className={`min-h-10 flex-1 rounded-full px-3 font-label-sm text-label-sm font-semibold ${item.name === tool.name ? "bg-white text-primary shadow-sm" : "text-on-surface-variant"}`}
            key={item.name}
            onClick={() => setActive(item.name)}
            type="button"
          >
            {item.name}
          </button>
        ))}
      </div>
      <h3 className="mt-5 font-title-md text-title-md text-[#0A1A5C]">{tool.title}</h3>
      <p className="mt-2 font-body-sm text-body-sm text-on-surface-variant">{tool.body}</p>
      <dl className="mt-4 space-y-2 rounded-2xl bg-[#f4f7fc] p-4">
        {tool.example.map(([label, value]) => (
          <div className="flex items-center justify-between gap-4 font-label-sm text-label-sm" key={label}>
            <dt className="text-on-surface-variant">{label}</dt>
            <dd className="font-semibold text-on-surface">{value}</dd>
          </div>
        ))}
      </dl>
      <Link className="mt-5 inline-flex min-h-11 items-center rounded-full bg-primary-container px-5 font-label-md text-label-md font-semibold text-white" href="/contact">
        Talk through this tool
      </Link>
    </div>
  );
}
