import { legalPages, topics } from "@/lib/content";

const baseUrl = "https://www.consicred.com.br";

export default function sitemap() {
  const lastModified = new Date();

  const staticRoutes = ["", "/contato", "/chat", "/produtos", "/institucional", "/legal"];

  const topicRoutes = Object.keys(topics).map((slug) => `/${slug}`);
  const legalRoutes = Object.keys(legalPages).map((slug) => `/${slug}`);

  return [...staticRoutes, ...topicRoutes, ...legalRoutes].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
