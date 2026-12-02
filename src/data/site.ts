export type NavLink = {
  label: string;
  href: string;
};

export type Cta = {
  label: string;
  href: string;
  variant: "primary" | "secondary";
};

export const site = {
  name: "RayCharge",
  legalName: "RayCharge",
  logo: "/assets/images/raycharge-logo.png",
  logoAlt: "RayCharge Technologies",
  email: "raychargetechnologies@gmail.com",
  phone: "+234 (0) 816 600 1972",
  phoneHref: "tel:+2348166001972",
  whatsappHref:
    "https://wa.me/2348166001972?text=Hello%20RayCharge%20Team%2C%20I%20would%20like%20to%20discuss%20a%20software%20system%20for%20our%20operations.",
  address: "Central Business District, FCT Abuja, Nigeria",
  hours: "Monday to Friday, 8:00 AM – 5:30 PM WAT",
  year: 2026,
};

export const primaryActions: Cta[] = [
  { label: "Explore our services", href: "/services", variant: "secondary" },
  { label: "Discuss your project", href: "/contact", variant: "primary" },
];

export const navigation = {
  links: [
    { label: "About", href: "/about" },
    { label: "Insights", href: "/insights" },
    { label: "Products", href: "/products" },
    { label: "Industry", href: "/industry" },
  ] satisfies NavLink[],
};

export const footer = {
  columns: [
    {
      title: "Services",
      links: [
        { label: "AI Automation", href: "/services" },
        { label: "Custom Software", href: "/services" },
        { label: "AI Agents & Chatbots", href: "/services" },
        { label: "Web Development", href: "/services" },
        { label: "API Integrations", href: "/services" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Our Process", href: "/#process" },
        { label: "Case Studies", href: "/#projects" },
        { label: "Careers", href: "/careers" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Blog & Insights", href: "/insights" },
        { label: "FAQs", href: "/#faq" },
        { label: "Documentation", href: "/documentation" },
        { label: "Help Center", href: "/help" },
      ],
    },
  ],
  connect: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/raycharge-technologies" },
    { label: "X / Twitter", href: "https://x.com/RayCharge_Tech" },
    { label: "WhatsApp", href: site.whatsappHref },
    { label: "Email Us", href: `mailto:${site.email}` },
  ] satisfies NavLink[],
  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ] satisfies NavLink[],
  copyright: `© ${site.year} RayCharge. All rights reserved.`,
};
