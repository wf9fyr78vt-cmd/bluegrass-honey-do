import { describe, expect, it } from "vitest";
import {
  BACKGROUND_CHECKED,
  BRAND,
  FORM_ENDPOINT,
  INSURED,
  PHONE,
  PRICING,
  SERVICE_AREAS,
} from "../src/config.ts";
import { renderPage } from "../src/html.ts";
import { phoneE164, phoneTelHref } from "../src/phone.ts";
import { hasPublishedPrices, pricingLines } from "../src/pricing.ts";
import { localBusinessSchema } from "../src/schema.ts";

describe("phone helpers", () => {
  it("builds a tap-to-call link from the display number", () => {
    expect(phoneTelHref("(859) 000-0000")).toBe("tel:+18590000000");
    expect(phoneE164("(859) 000-0000")).toBe("+18590000000");
  });
});

describe("pricing", () => {
  it("shows the fallback when no prices are set", () => {
    expect(
      pricingLines({
        smallJobsFrom: null,
        hourly: null,
        seniorDiscountPercent: null,
        fallback: "Call for a free quote",
      }),
    ).toEqual(["Call for a free quote"]);
    expect(hasPublishedPrices(PRICING)).toBe(
      PRICING.smallJobsFrom != null ||
        PRICING.hourly != null ||
        PRICING.seniorDiscountPercent != null,
    );
  });

  it("shows configured price lines", () => {
    expect(
      pricingLines({
        smallJobsFrom: 75,
        hourly: 60,
        seniorDiscountPercent: 10,
        fallback: "Call for a free quote",
      }),
    ).toEqual([
      "Small jobs from $75",
      "Hourly $60/hr",
      "Senior discount 10%",
    ]);
  });
});

describe("schema", () => {
  it("describes a local handyman business without a street address", () => {
    const schema = localBusinessSchema();
    const json = JSON.stringify(schema);
    expect(schema["@type"]).toEqual([
      "HomeAndConstructionBusiness",
      "LocalBusiness",
    ]);
    expect(schema.name).toBe(BRAND);
    expect(json).not.toMatch(/streetAddress|postalCode|addressLocality/);
    expect(json).not.toMatch(/aggregateRating|review|ratingValue/);
  });
});

describe("page", () => {
  const html = renderPage();

  it("includes the required sections and contact actions", () => {
    expect(html).toContain(BRAND);
    expect(html).toContain("Your honey-do list, handled with care");
    expect(html).toContain("Friendly help around the house for Lexington seniors and busy families");
    expect(html).not.toMatch(/Kind Hands/i);
    expect(html).toContain(`Call ${PHONE}`);
    expect(html).toContain("Request help");
    expect(html).toContain("Meet Dylan");
    expect(html).toContain("Photo placeholder");
    expect(html).toContain("A real photo of Dylan will go here");
    expect(html).not.toContain("src/config.ts");
    expect(html).toContain("Our promise");
    expect(html).toContain("What I can help with");
    expect(html).toContain("What I don't do");
    expect(html).toContain("How it works");
    expect(html).toContain("Call for a free quote");
    expect(html).toContain("Areas served");
    expect(html).toContain("Request help");
    expect(html).toContain("I'm booking for a family member");
    expect(html).toContain("Do you charge to come look?");
    expect(html).toContain("Can my son or daughter book for me?");
    expect(html).toContain("Do I have to be home?");
    expect(html).toContain("How do I pay?");
    expect(html).toContain('class="call-bar"');
    expect(html).toContain("honey-do help in Lexington");
    expect(html).toContain("Bluegrass Honey-Do");
    for (const area of SERVICE_AREAS) {
      expect(html).toContain(area);
    }
  });

  it("does not invent reviews, credentials, or a street address", () => {
    expect(html).not.toMatch(/testimonial|5-star|years in business|license #|licensed and insured/i);
    expect(html).not.toMatch(/streetAddress/);
    expect(html).toContain("does not take on");
  });

  it("hides background check and insurance unless the flags are on", () => {
    if (!BACKGROUND_CHECKED) {
      expect(html).not.toMatch(/background check/i);
    }
    if (!INSURED) {
      expect(html).not.toMatch(/\binsured\b/i);
    }
  });

  it("keeps the form free of sensitive fields", () => {
    expect(html).toContain('name="name"');
    expect(html).toContain('name="phone"');
    expect(html).toContain('name="bestTime"');
    expect(html).toContain('name="need"');
    expect(html).toContain('name="town"');
    expect(html).not.toMatch(/name="(ssn|social|card|password|email|address)"/i);
    if (!FORM_ENDPOINT) {
      expect(html).not.toMatch(/<form[^>]*action=/);
    }
  });
});
