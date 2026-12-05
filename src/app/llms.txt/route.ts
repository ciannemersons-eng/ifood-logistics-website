import { getLandingPageContent, getSiteSettings } from "@/lib/getPageData";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.ifoodlogistics.com";

export const revalidate = 300;

const oneLine = (text: string) => text.replace(/\s+/g, " ").trim();

function section(visible: boolean | undefined, title: string, lines: string[]) {
  return visible === false || lines.length === 0 ? [] : [`## ${title}`, "", ...lines, ""];
}

export async function GET() {
  const [site, content] = await Promise.all([getSiteSettings(), getLandingPageContent()]);
  const { about, solutions, facility, inventory, industries, process: storageProcess, faq } = content;
  const item = (title: string, description: string) => `- ${oneLine(title)}: ${oneLine(description)}`;

  const body = [
    `# ${site.tradingName}`,
    "",
    `> ${oneLine(site.seo.description)}`,
    "",
    `Operated by ${site.companyLegalName}.`,
    "",
    ...section(about.isVisible, "About", [about.bodyCopy.trim()]),
    ...section(solutions.isVisible, "Solutions", solutions.cards.map((c) => item(c.title, c.description))),
    ...section(facility.isVisible, "Facility", facility.highlights.map((h) => item(h.title, h.description))),
    ...section(inventory.isVisible, "Inventory Management", inventory.benefits.map((b) => `- ${b}`)),
    ...section(industries.isVisible, "Industries Served", industries.industries.map((i) => `- ${i.name}`)),
    ...section(
      storageProcess.isVisible,
      "How It Works",
      storageProcess.steps.map((s) => `${s.stepNumber}. ${oneLine(s.title)}: ${oneLine(s.description)}`),
    ),
    ...section(faq.isVisible, "FAQ", faq.items.flatMap((f) => [`### ${oneLine(f.question)}`, oneLine(f.answer), ""])),
    ...section(true, "Contact", [
      `- Address: ${site.address}`,
      `- Phone: ${site.contactPhone}`,
      `- Email: ${site.contactEmail}`,
      `- [Request a quote](${siteUrl}/#inquiry)`,
    ]),
    ...section(true, "Pages", [
      `- [Home](${siteUrl}/)`,
      `- [Privacy Policy](${siteUrl}/privacy)`,
      `- [Terms of Use](${siteUrl}/terms)`,
    ]),
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
