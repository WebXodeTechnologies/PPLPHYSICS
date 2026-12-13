import { SITE_CONFIG } from "@/config/site";
import { buildAboutJsonLd } from "./about-journey-data";

interface AboutSeoSchemaProps {
  readonly siteUrl?: string;
}

export function AboutSeoSchema({
  siteUrl = SITE_CONFIG.url || "https://pplphysics.com",
}: AboutSeoSchemaProps) {
  const schemaData = buildAboutJsonLd(siteUrl);
  const safeJson = JSON.stringify(schemaData).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJson }}
    />
  );
}
