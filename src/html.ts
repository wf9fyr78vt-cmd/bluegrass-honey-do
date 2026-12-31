import {
  BACKGROUND_CHECKED,
  BIO,
  BRAND,
  DOES_NOT_DO,
  FAQ_CHARGE_TO_LOOK,
  FAQ_HOW_TO_PAY,
  FORM_ENDPOINT,
  HERO_HEADLINE,
  HERO_SUBLINE,
  HOURS,
  INSURED,
  META_DESCRIPTION,
  META_TITLE,
  OWNER_FULL_NAME,
  OWNER_NAME,
  OWNER_PHOTO,
  OWNER_PHOTO_ALT,
  PHONE,
  PRICING,
  PROMISES,
  SERVICE_AREAS,
  SERVICES,
  SITE_URL,
} from "./config.ts";
import { escapeHtml, escapeJson } from "./escape.ts";
import { iconSvg } from "./icons.ts";
import { phoneTelHref } from "./phone.ts";
import { hasPublishedPrices, pricingLines } from "./pricing.ts";
import { absoluteUrl, localBusinessSchema } from "./schema.ts";

function promiseItems(): { title: string; detail: string }[] {
  const items: { title: string; detail: string }[] = [...PROMISES];
  if (BACKGROUND_CHECKED) {
    items.push({
      title: "Background check",
      detail: "A background check has been completed.",
    });
  }
  if (INSURED) {
    items.push({
      title: "Insured",
      detail: "The work is covered by insurance.",
    });
  }
  return items;
}

function photoBlock(): string {
  if (OWNER_PHOTO) {
    return `<img class="portrait-photo" src="${escapeHtml(OWNER_PHOTO)}" alt="${escapeHtml(OWNER_PHOTO_ALT)}" width="480" height="560" />`;
  }

  return `<div class="portrait-placeholder" role="img" aria-label="Placeholder for a real photo of ${escapeHtml(OWNER_NAME)}. Replace this with a photo.">
      <div class="portrait-mark" aria-hidden="true">${iconSvg("home", "icon icon-lg")}</div>
      <p class="placeholder-kicker">Photo placeholder</p>
      <p class="placeholder-title">A real photo of ${escapeHtml(OWNER_NAME)} will go here</p>
      <p class="placeholder-help">This space is reserved for a picture of ${escapeHtml(OWNER_NAME)}, the person who will come to your home.</p>
    </div>`;
}

function townOptions(): string {
  const options = SERVICE_AREAS.map(
    (town) => `<option value="${escapeHtml(town)}">${escapeHtml(town)}</option>`,
  ).join("");
  return `${options}<option value="Nearby">Nearby / another town</option>`;
}

function faqItems(): { q: string; a: string }[] {
  return [
    { q: "Do you charge to come look?", a: FAQ_CHARGE_TO_LOOK },
    {
      q: "Can my son or daughter book for me?",
      a: "Yes. A family member can call or send a request. Dylan is happy to have them on the phone, too.",
    },
    {
      q: "Do I have to be home?",
      a: "It is best if you are home, or a family member is there. If you cannot be home, call and talk it through with Dylan first.",
    },
    { q: "How do I pay?", a: FAQ_HOW_TO_PAY },
  ];
}

export function renderPage(): string {
  const tel = phoneTelHref(PHONE);
  const phone = escapeHtml(PHONE);
  const brand = escapeHtml(BRAND);
  const owner = escapeHtml(OWNER_NAME);
  const hours = escapeHtml(HOURS);
  const areas = SERVICE_AREAS.map((area) => escapeHtml(area));
  const canonical = SITE_URL ? absoluteUrl("/") : "";
  const ogImage = SITE_URL ? absoluteUrl("/og.png") : "/og.png";
  const prices = pricingLines(PRICING);
  const publishedPrices = hasPublishedPrices(PRICING);

  const promiseHtml = promiseItems()
    .map(
      (item) => `<li class="promise-card">
        <span class="promise-icon">${iconSvg("check")}</span>
        <div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.detail)}</p>
        </div>
      </li>`,
    )
    .join("");

  const serviceHtml = SERVICES.map(
    (service) => `<li class="service-card">
        <span class="service-icon">${iconSvg(service.id)}</span>
        <h3>${escapeHtml(service.title)}</h3>
        <p>${escapeHtml(service.detail)}</p>
      </li>`,
  ).join("");

  const skipHtml = DOES_NOT_DO.map(
    (item) => `<li>${escapeHtml(item)}</li>`,
  ).join("");

  const priceHtml = prices
    .map((line) => `<li>${escapeHtml(line)}</li>`)
    .join("");

  const areaHtml = areas.map((area) => `<li>${area}</li>`).join("");

  const faqHtml = faqItems()
    .map(
      (item, index) => `<details class="faq-item"${index === 0 ? " open" : ""}>
        <summary>${escapeHtml(item.q)}</summary>
        <p>${escapeHtml(item.a)}</p>
      </details>`,
    )
    .join("");

  const formAction = FORM_ENDPOINT
    ? ` action="${escapeHtml(FORM_ENDPOINT)}" method="post"`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(META_TITLE)}</title>
    <meta name="description" content="${escapeHtml(META_DESCRIPTION)}" />
    <meta name="theme-color" content="#3F5E48" />
    <meta name="geo.region" content="US-KY" />
    <meta name="geo.placename" content="Lexington" />
    ${canonical ? `<link rel="canonical" href="${escapeHtml(canonical)}" />` : ""}
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="apple-touch-icon" href="/favicon.svg" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:site_name" content="${brand}" />
    <meta property="og:title" content="${escapeHtml(META_TITLE)}" />
    <meta property="og:description" content="${escapeHtml(META_DESCRIPTION)}" />
    ${canonical ? `<meta property="og:url" content="${escapeHtml(canonical)}" />` : ""}
    <meta property="og:image" content="${escapeHtml(ogImage)}" />
    <meta property="og:image:alt" content="${brand} — friendly honey-do help in Lexington, Kentucky" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(META_TITLE)}" />
    <meta name="twitter:description" content="${escapeHtml(META_DESCRIPTION)}" />
    <meta name="twitter:image" content="${escapeHtml(ogImage)}" />
    <link rel="stylesheet" href="/src/styles.css" />
    <script type="application/ld+json">${escapeJson(localBusinessSchema())}</script>
  </head>
  <body>
    <a class="skip-link" href="#main">Skip to main content</a>

    <header class="site-header">
      <div class="wrap header-inner">
        <a class="brand" href="#top">
          <span class="brand-mark" aria-hidden="true">${iconSvg("home")}</span>
          <span class="brand-text">
            <span class="brand-name">${brand}</span>
            <span class="brand-place">Lexington, Kentucky</span>
          </span>
        </a>
        <a class="btn btn-call header-call" href="${tel}">
          ${iconSvg("phone", "icon icon-btn")}
          Call ${phone}
        </a>
      </div>
    </header>

    <main id="main">
      <section class="hero" id="top" aria-labelledby="hero-heading">
        <div class="wrap hero-grid">
          <div class="hero-copy">
            <p class="eyebrow">Owner-operated · ${hours}</p>
            <h1 id="hero-heading">${escapeHtml(HERO_HEADLINE)}</h1>
            <p class="lede">${escapeHtml(HERO_SUBLINE)}</p>
            <div class="hero-actions">
              <a class="btn btn-call btn-lg" href="${tel}">
                ${iconSvg("phone", "icon icon-btn")}
                Call ${phone}
              </a>
              <a class="btn btn-secondary btn-lg" href="#request">Request help</a>
            </div>
            <p class="hero-note">Calling is the fastest way to reach ${owner}. You can also send a short request below.</p>
          </div>
          <aside class="hero-card" aria-label="A few things to know">
            <p class="hero-card-kicker">A neighbor you can call</p>
            <ul class="hero-points">
              <li>${iconSvg("home")} ${owner} does the work himself</li>
              <li>${iconSvg("clock")} ${hours}</li>
              <li>${iconSvg("check")} Clear price before any work starts</li>
              <li>${iconSvg("phone")} Glad to talk with family, too</li>
            </ul>
          </aside>
        </div>
      </section>

      <section class="section" id="meet" aria-labelledby="meet-heading">
        <div class="wrap meet-grid">
          <div class="meet-photo">${photoBlock()}</div>
          <div>
            <p class="eyebrow">Meet ${owner}</p>
            <h2 id="meet-heading">${escapeHtml(OWNER_FULL_NAME)}, your Lexington handyman</h2>
            <p>${escapeHtml(BIO)}</p>
            <p>This is a small, local service. You talk with ${owner}, and ${owner} is the one who comes to the house.</p>
          </div>
        </div>
      </section>

      <section class="section section-sage" id="promise" aria-labelledby="promise-heading">
        <div class="wrap">
          <p class="eyebrow">Our promise</p>
          <h2 id="promise-heading">Kind, clear, and careful in your home</h2>
          <p class="section-intro">Trust matters, especially if you live alone or you are booking help for a parent. Here is what you can expect.</p>
          <ul class="promise-grid">${promiseHtml}</ul>
        </div>
      </section>

      <section class="section" id="help" aria-labelledby="help-heading">
        <div class="wrap">
          <p class="eyebrow">What I can help with</p>
          <h2 id="help-heading">Everyday jobs around the house</h2>
          <p class="section-intro">Small jobs, done with care. If you are not sure, call and ask.</p>
          <ul class="service-grid">${serviceHtml}</ul>
        </div>
      </section>

      <section class="section" id="limits" aria-labelledby="limits-heading">
        <div class="wrap limits-card">
          <p class="eyebrow">What I don't do</p>
          <h2 id="limits-heading">Some jobs need a licensed specialist</h2>
          <p>For safety, ${owner} does not take on:</p>
          <ul class="plain-list">${skipHtml}</ul>
          <p>If your job needs one of these, he will happily point you to a pro.</p>
        </div>
      </section>

      <section class="section section-cream" id="how" aria-labelledby="how-heading">
        <div class="wrap">
          <p class="eyebrow">How it works</p>
          <h2 id="how-heading">Three simple steps</h2>
          <ol class="steps">
            <li>
              <span class="step-num" aria-hidden="true">1</span>
              <h3>Call or send a request</h3>
              <p>Tell ${owner} what you need. A family member can do this for you.</p>
            </li>
            <li>
              <span class="step-num" aria-hidden="true">2</span>
              <h3>Agree on a time and a clear price</h3>
              <p>You will know when he is coming and what the job will cost.</p>
            </li>
            <li>
              <span class="step-num" aria-hidden="true">3</span>
              <h3>Job done, tidy, you pay when happy</h3>
              <p>The work is finished, the area is cleaned up, and you pay when you are satisfied.</p>
            </li>
          </ol>
        </div>
      </section>

      <section class="section" id="pricing" aria-labelledby="pricing-heading">
        <div class="wrap pricing-card">
          <p class="eyebrow">Pricing</p>
          <h2 id="pricing-heading">Simple, upfront pricing</h2>
          <ul class="price-list">${priceHtml}</ul>
          ${
            publishedPrices
              ? `<p>Every job is a little different. ${owner} will give you a clear price before starting.</p>`
              : `<p>Every job is a little different. Call ${owner} and he will talk it through with you — no pressure.</p>`
          }
          <a class="btn btn-call" href="${tel}">Call ${phone}</a>
        </div>
      </section>

      <section class="section section-sage" id="areas" aria-labelledby="areas-heading">
        <div class="wrap">
          <p class="eyebrow">Areas served</p>
          <h2 id="areas-heading">Lexington, Fayette County, and nearby towns</h2>
          <p class="section-intro">If you live a little farther out, call and ask. ${owner} will tell you honestly if he can help.</p>
          <ul class="area-list">${areaHtml}</ul>
        </div>
      </section>

      <section class="section" id="request" aria-labelledby="request-heading">
        <div class="wrap request-grid">
          <div>
            <p class="eyebrow">Request help</p>
            <h2 id="request-heading">Tell ${owner} what you need</h2>
            <p>Share a few details and a good number to call. Please do not include medical details, account numbers, or other private information.</p>
            <p>Prefer to talk? Call <a href="${tel}">${phone}</a>. ${hours}.</p>
          </div>
          <form class="request-form" id="request-form"${formAction} novalidate>
            <div class="hp" aria-hidden="true">
              <label for="company">Company</label>
              <input id="company" name="company" type="text" tabindex="-1" autocomplete="off" />
            </div>
            <div class="field">
              <label for="name">Your name <span class="req">(required)</span></label>
              <input id="name" name="name" type="text" autocomplete="name" required maxlength="80" />
            </div>
            <div class="field">
              <label for="phone">Phone number <span class="req">(required)</span></label>
              <input id="phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required maxlength="30" />
            </div>
            <div class="field">
              <label for="best-time">Best time to call</label>
              <select id="best-time" name="bestTime">
                <option value="">Choose a time</option>
                <option value="Weekday evening">Weekday evening</option>
                <option value="Weekend morning">Weekend morning</option>
                <option value="Weekend afternoon">Weekend afternoon</option>
                <option value="Weekend evening">Weekend evening</option>
                <option value="Anytime">Anytime</option>
              </select>
            </div>
            <div class="field">
              <label for="town">Town <span class="req">(required)</span></label>
              <select id="town" name="town" required>
                <option value="">Choose a town</option>
                ${townOptions()}
              </select>
            </div>
            <div class="field">
              <label for="need">What do you need? <span class="req">(required)</span></label>
              <textarea id="need" name="need" rows="5" required maxlength="1000" placeholder="For example: hang two pictures, or change smoke detector batteries."></textarea>
            </div>
            <div class="field field-check">
              <input id="family" name="bookingForFamily" type="checkbox" value="yes" />
              <label for="family">I'm booking for a family member</label>
            </div>
            <p class="form-error" id="form-error" hidden></p>
            <button class="btn btn-call btn-lg btn-block" type="submit">Send request</button>
            <p class="form-fineprint">This form asks only for a name, phone number, town, and a short note about the job.</p>
          </form>
          <div class="thanks-card" id="form-thanks" hidden tabindex="-1">
            <h3>Thank you</h3>
            <p id="thanks-copy"></p>
            <a class="btn btn-call btn-lg" href="${tel}">Call ${phone}</a>
          </div>
        </div>
      </section>

      <section class="section section-cream" id="faq" aria-labelledby="faq-heading">
        <div class="wrap">
          <p class="eyebrow">FAQ</p>
          <h2 id="faq-heading">Common questions</h2>
          <div class="faq-list">${faqHtml}</div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="wrap footer-grid">
        <div>
          <p class="footer-brand">${brand}</p>
          <p>${escapeHtml(OWNER_FULL_NAME)} · Lexington, Kentucky</p>
        </div>
        <div>
          <p class="footer-label">Phone</p>
          <p><a href="${tel}">${phone}</a></p>
        </div>
        <div>
          <p class="footer-label">Hours</p>
          <p>${hours}</p>
        </div>
        <div>
          <p class="footer-label">Service area</p>
          <p>${areas.join(", ")}</p>
        </div>
      </div>
    </footer>

    <div class="call-bar" role="region" aria-label="Call ${owner}">
      <a class="btn btn-call btn-lg btn-block" href="${tel}">
        ${iconSvg("phone", "icon icon-btn")}
        Call ${owner} · ${phone}
      </a>
    </div>

    <script type="module" src="/src/main.ts"></script>
  </body>
</html>`;
}
