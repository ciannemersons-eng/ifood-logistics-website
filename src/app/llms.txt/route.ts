import { getLandingPageContent, getSiteSettings } from "@/lib/getPageData";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.ifoodlogistics.com";

export const revalidate = 300;

const oneLine = (text: string) => text.replace(/\s+/g, " ").trim();

