import NextImage from "next/image";
import wideLogoSrc from "@/assets/logo.svg";
import squareLogoSrc from "@/assets/square-logo.png";
import { Divider } from "@/components/atoms/divider/divider";

type FooterLink = {
  label: string;
  href: string;
};

type FooterSection = {
  title: string;
  links: FooterLink[];
};

const footerSections: FooterSection[] = [
  {
    title: "About",
    links: [
      { label: "About Deld", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
      { label: "Investor Relations", href: "#" },
      { label: "Trust & Safety", href: "#" },
      { label: "Content Guidelines", href: "#" },
      { label: "Accessibility Statement", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Ad Choices", href: "#" },
      { label: "Your Privacy Choices", href: "#" }
    ]
  },
  {
    title: "Discover",
    links: [
      { label: "Deld Project Cost Guides", href: "#" },
      { label: "Collections", href: "#" },
      { label: "Talk", href: "#" },
      { label: "Events", href: "#" },
      { label: "Deld Blog", href: "#" },
      { label: "Support", href: "#" },
      { label: "Deld Mobile", href: "#" },
      { label: "Developers", href: "#" },
      { label: "RSS", href: "#" }
    ]
  },
  {
    title: "Deld for Business",
    links: [
      { label: "Deld for Business", href: "#" },
      { label: "Business Owner Login", href: "#" },
      { label: "Claim your Business Page", href: "#" },
      { label: "Advertise on Deld", href: "#" },
      { label: "Deld for Restaurant Owners", href: "#" },
      { label: "Deld Guest Manager", href: "#" },
      { label: "Business Resources", href: "#" },
      { label: "Business Support", href: "#" },
      { label: "Marketing & Advertising Agencies", href: "#" },
      { label: "Deld Data for B2B", href: "#" },
      { label: "Deld Data for B2C", href: "#" },
      { label: "Agentic AI", href: "#" }
    ]
  },
  {
    title: "RepairPal",
    links: [
      { label: "RepairPal Home", href: "#" },
      { label: "Auto Repair Near Me", href: "#" },
      { label: "Car Repair Estimates", href: "#" },
      { label: "Auto Safety Recalls", href: "#" },
      { label: "Symptom Guides", href: "#" },
      { label: "Common Problems", href: "#" }
    ]
  }
];

const languagesAndCitiesSections: FooterSection[] = [
  {
    title: "Languages",
    links: [{ label: "English", href: "#" }]
  },
  {
    title: "Cities",
    links: [{ label: "Explore a City", href: "#" }]
  }
];

function Footer() {
  return (
    <footer className="bg-[rgb(247,247,247)] px-10 py-16" data-testid="main-footer">
      <div className="mx-auto max-w-screen-2xl">
        <div className="flex justify-between gap-8">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-secondary text-foreground mb-2 text-base font-bold">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-secondary-foreground text-sm font-bold">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="space-y-8">
            {languagesAndCitiesSections.map((section) => (
              <div key={section.title}>
                <h3 className="font-secondary text-foreground mb-2 text-base font-bold">{section.title}</h3>
                <ul className="space-y-4">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="text-sm font-medium text-sky-800">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Divider className="mt-12 mb-8 border-b-[2px]" />

        <div className="text-secondary-foreground flex items-center text-xs font-medium">
          <p className="mr-0.5">Copyright © 2004–{new Date().getFullYear()} Deld Inc. Deld, Elite Squad,</p>
          <NextImage src={wideLogoSrc} height={19} className="inline" alt="Wide logo" />
          <span className="mr-0.5">,</span>
          <NextImage src={squareLogoSrc} height={15} className="mr-0.5 mb-0.5 inline" alt="Small logo" />{" "}
          <p className="mr-2">and related marks are registered trademarks of Deld.</p>
          <a href="#" className="font-semibold text-sky-800">
            Some Data By Acxiom
          </a>
        </div>
      </div>
    </footer>
  );
}

export { Footer };
