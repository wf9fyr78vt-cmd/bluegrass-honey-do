# Bluegrass Honey-Do

A simple website for Bluegrass Honey-Do, an owner-operated handyman service in Lexington, Kentucky.

Dylan Balentine does the work himself, evenings and weekends.

## Edit the site

Almost every public detail lives in [`src/config.ts`](src/config.ts):

- phone number
- hours
- pricing
- towns served
- form endpoint
- photo path
- background-check and insurance flags (both off until those are actually done)

Leave a pricing number as `null` to keep “Call for a free quote.”
Leave `FORM_ENDPOINT` empty to thank people and ask them to call.

### Add Dylan’s photo

1. Put the picture in `public/`, for example `public/dylan.jpg`.
2. Set `OWNER_PHOTO` in `src/config.ts` to `"/dylan.jpg"`.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm test
npm run build
```

The built site is in `dist/`.

For GitHub Pages, including `https://wf9fyr78vt-cmd.github.io/bluegrass-honey-do/` and the custom domain, build with relative asset paths:

```bash
npm run build:pages
```
