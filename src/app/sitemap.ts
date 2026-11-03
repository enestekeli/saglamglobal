import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { countries } from "@/data/countries";
import { articles } from "@/data/articles";

/**
 * Statik sayfalar ve hizmet rotaları için son değişiklik tarihi.
 * Sabit tutulur çünkü prerender sırasında argümansız new Date() kullanılamaz.
 * İçerik (hizmet metinleri, yasal sayfalar, ana sayfa) güncellendiğinde bu
 * tarihi ELLE ilerletin; ülke ve rehber yazıları kendi updatedAt alanını kullanır.
 */
const LAST_MODIFIED = new Date("2026-10-01");

type StaticRoute = {
  path: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
  priority: number;
};

const staticRoutes: StaticRoute[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/hizmetler", changeFrequency: "monthly", priority: 0.9 },
  { path: "/ulkeler", changeFrequency: "monthly", priority: 0.9 },
  { path: "/hakkimizda", changeFrequency: "yearly", priority: 0.6 },
  { path: "/iletisim", changeFrequency: "yearly", priority: 0.7 },
  { path: "/on-degerlendirme", changeFrequency: "yearly", priority: 0.9 },
  { path: "/rehber", changeFrequency: "weekly", priority: 0.8 },
  { path: "/kvkk", changeFrequency: "yearly", priority: 0.2 },
  { path: "/gizlilik", changeFrequency: "yearly", priority: 0.2 },
  { path: "/cerez-politikasi", changeFrequency: "yearly", priority: 0.2 },
  { path: "/sozlesme", changeFrequency: "yearly", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;

  const statics: MetadataRoute.Sitemap = staticRoutes.map((r) => ({
    url: `${base}${r.path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${base}/hizmetler/${s.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const countryRoutes: MetadataRoute.Sitemap = countries.map((c) => ({
    url: `${base}/ulkeler/${c.slug}`,
    lastModified: new Date(c.updatedAt),
    changeFrequency: "monthly",
    priority: c.popular ? 0.8 : 0.7,
  }));

  const articleRoutes: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${base}/rehber/${a.slug}`,
    lastModified: new Date(a.updatedAt),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...statics, ...serviceRoutes, ...countryRoutes, ...articleRoutes];
}
