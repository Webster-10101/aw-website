import type { MetadataRoute } from "next";

const SITE_URL = "https://alistairwebster.com";
const PATHS = ["/", "/coaching", "/speak-up", "/about", "/ffg", "/projects", "/web-design", "/speaker-quiz", "/contact", "/stories/tom", "/terms", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: `${SITE_URL}${path}` }));
}
