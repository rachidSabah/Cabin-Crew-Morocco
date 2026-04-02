import ogImage from "@/assets/og-image.png";

export const siteConfig = {
  name: "Cabin Crew Morocco",
  description:
    "Your gateway to an exciting career in aviation. Explore cabin crew opportunities, training resources, and everything you need to know about working as flight attendant in Morocco.",
  url: "https://astro-blog-starter-template.rachidelsabah.workers.dev",
  lang: "en",
  locale: "en_US",
  author: "Rachid Sabah",
  twitter: "@rachidSabah",
  ogImage: ogImage,
  socialLinks: {
    twitter: "https://twitter.com",
    github: "https://github.com/rachidSabah/Cabin-Crew-Morocco",
    discord: "https://discord.com",
  },
  navLinks: [
    { text: "Home", href: "/" },
    { text: "About", href: "/about" },
    { text: "Services", href: "/services" },
    { text: "Blog", href: "/blog" },
    { text: "Contact", href: "/contact" },
  ],
};
