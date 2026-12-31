/**
 * Bluegrass Honey-Do — edit this file to update the website.
 *
 * After you change a value, save and rebuild (or refresh the preview).
 * Leave a pricing number as `null` to hide that line.
 * Leave FORM_ENDPOINT empty to show a thank-you that asks people to call.
 */

export const BRAND = "Bluegrass Honey-Do";

/** Display phone. Placeholder until the real number is ready. */
export const PHONE = "(859) 000-0000";

export const OWNER_NAME = "Dylan";

/** Used in page copy and search listings. */
export const OWNER_FULL_NAME = "Dylan Balentine";

/**
 * Live site address, with https and no trailing slash.
 * Intended domain: bluegrasshoneydo.com (not purchased yet).
 * Example after it is live: "https://bluegrasshoneydo.com"
 * Leave empty until the site is published.
 */
export const SITE_URL = "";

/**
 * Where the request form should send messages.
 * Example: "https://formspree.io/f/your-form-id"
 * Leave empty to skip sending and show a friendly "please call" thank-you.
 */
export const FORM_ENDPOINT = "";

export const HOURS = "Evenings & weekends";

/**
 * Set to true only after a background check is actually done.
 * The site will not mention a background check while this is false.
 */
export const BACKGROUND_CHECKED = false;

/**
 * Set to true only after insurance is actually in place.
 * The site will not mention insurance while this is false.
 */
export const INSURED = false;

/**
 * Pricing shown on the site. Use `null` until a real number is set.
 * If every number is null, the site says "Call for a free quote".
 *
 * Placeholders (not live prices):
 *   smallJobsFrom: 75
 *   hourly: 60
 *   seniorDiscountPercent: 10
 */
export const PRICING = {
  smallJobsFrom: null as number | null,
  hourly: null as number | null,
  seniorDiscountPercent: null as number | null,
  fallback: "Call for a free quote",
};

export const SERVICE_AREAS = [
  "Lexington",
  "Fayette County",
  "Nicholasville",
  "Georgetown",
  "Versailles",
  "Winchester",
  "Paris",
  "Richmond",
] as const;

/**
 * Path to Dylan's photo, starting with /.
 * 1. Put the photo in the `public` folder, for example `public/dylan.jpg`
 * 2. Set this to "/dylan.jpg"
 * Leave empty to keep the clearly marked placeholder.
 */
export const OWNER_PHOTO = "";

export const OWNER_PHOTO_ALT =
  "Dylan Balentine, owner of Bluegrass Honey-Do in Lexington, Kentucky";

export const BIO =
  "Dylan is a local Lexington dad. He does the work himself, evenings and weekends. He is careful and respectful in your home — the kind of help you would want for your own parent.";

export const HERO_HEADLINE = "Your honey-do list, handled with care";

export const HERO_SUBLINE =
  "Friendly help around the house for Lexington seniors and busy families. Dylan does the work himself, evenings and weekends.";

export const META_TITLE = "Handyman Lexington KY | Bluegrass Honey-Do";

export const META_DESCRIPTION =
  "Friendly honey-do help in Lexington, KY. Bluegrass Honey-Do handles small jobs around the house for seniors and busy families. Dylan does the work himself, evenings and weekends. Call or send a request.";

/** FAQ answers you may want to edit. */
export const FAQ_CHARGE_TO_LOOK =
  "There is no charge to call and talk through the job. If Dylan needs to see it in person, he will tell you that first.";

export const FAQ_HOW_TO_PAY =
  "You pay when the job is finished and you are happy with the work. Dylan will tell you the price before he starts.";

export const SERVICES = [
  {
    id: "hanging",
    title: "Hanging pictures, mirrors & shelves",
    detail: "Secure, level, and placed where you want them.",
  },
  {
    id: "tv",
    title: "TV mounting",
    detail: "Mount the TV so it is safe, level, and easy to see.",
  },
  {
    id: "painting",
    title: "Painting",
    detail: "Rooms, touch-ups, and doors.",
  },
  {
    id: "moving",
    title: "Moving & rearranging furniture",
    detail: "Heavy items moved carefully, without the strain.",
  },
  {
    id: "repairs",
    title: "Small repairs",
    detail: "Doors, drawers, cabinets, caulking, and weatherstripping.",
  },
  {
    id: "assembly",
    title: "Assembling furniture",
    detail: "Boxes opened, pieces put together, packing cleared away.",
  },
  {
    id: "lights",
    title: "Hard-to-reach bulbs & smoke detector batteries",
    detail: "Safe help with the jobs that need a steady ladder.",
  },
  {
    id: "yard",
    title: "Yard help",
    detail: "Leaves, small cleanup, and gutters on a single-story home.",
  },
  {
    id: "seasonal",
    title: "Seasonal help",
    detail: "Hanging holiday lights and putting on AC unit covers.",
  },
  {
    id: "honeydo",
    title: "Honey-do lists",
    detail: "The small jobs around the house that keep getting put off.",
  },
] as const;

export const DOES_NOT_DO = [
  "Licensed electrical wiring",
  "Plumbing",
  "Gas work",
  "Roofing",
  "Big remodels",
] as const;

export const PROMISES = [
  {
    title: "Shows up on time",
    detail: "If something changes, Dylan will let you know.",
  },
  {
    title: "Calls ahead",
    detail: "A quick call before he arrives, so you are not left waiting.",
  },
  {
    title: "Upfront price before starting",
    detail: "You hear the price first, and the work starts only when you agree.",
  },
  {
    title: "Cleans up after",
    detail: "The work area is left tidy when the job is done.",
  },
  {
    title: "Respectful of your home",
    detail: "Shoes, furniture, and quiet matter. Your home is treated with care.",
  },
  {
    title: "Happy to have a family member on the phone",
    detail: "A son, daughter, or friend can listen in while the work is planned.",
  },
] as const;
