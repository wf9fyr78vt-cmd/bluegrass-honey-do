import {
  BRAND,
  HOURS,
  META_DESCRIPTION,
  OWNER_FULL_NAME,
  PHONE,
  SERVICE_AREAS,
  SITE_URL,
} from "./config.ts";
import { phoneE164 } from "./phone.ts";

export function absoluteUrl(path = "/"): string {
  const base = SITE_URL.replace(/\/$/, "");
  if (!base) return path;
  if (path === "/") return `${base}/`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function localBusinessSchema(): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
    name: BRAND,
    description: META_DESCRIPTION,
    telephone: phoneE164(PHONE),
    areaServed: SERVICE_AREAS.map((name) => ({
      "@type": name === "Fayette County" ? "AdministrativeArea" : "City",
      name: name === "Fayette County" ? "Fayette County, Kentucky" : `${name}, Kentucky`,
    })),
    founder: {
      "@type": "Person",
      name: OWNER_FULL_NAME,
    },
    knowsAbout: [
      "Handyman services",
      "TV mounting",
      "Furniture assembly",
      "Small home repairs",
    ],
    slogan: "Your honey-do list, handled with care",
    additionalProperty: {
      "@type": "PropertyValue",
      name: "Hours",
      value: HOURS,
    },
  };

  if (SITE_URL) {
    schema.url = absoluteUrl("/");
    schema.image = absoluteUrl("/og.png");
  }

  return schema;
}
